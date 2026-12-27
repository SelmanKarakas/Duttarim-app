// Worker publish flow against a fake GitHub API: merge, conflicts, retries.
import assert from "node:assert/strict";
import { timingSafeEqual } from "node:crypto";
import worker from "../worker/src/index.js";

// Cloudflare Workers provide this; Node keeps it in node:crypto.
crypto.subtle.timingSafeEqual ??= (a, b) => timingSafeEqual(a, b);

const env = { ADMIN_TOKEN: "test-token", GITHUB_TOKEN: "gh", GITHUB_OWNER: "o", GITHUB_REPO: "r", GITHUB_BRANCH: "main", ALLOWED_ORIGINS: "https://localhost" };
const song = (id, extra = {}) => ({ id, title: { latin: id }, simplePages: [], notationPages: [`songs/${id}.png`], ...extra });

function fakeGitHub(initialCatalog, { conflicts = 0 } = {}) {
  const state = { catalog: initialCatalog, head: "c0", commits: 0, blobs: {}, pendingConflicts: conflicts, writtenCatalog: null };
  globalThis.fetch = async (url, init = {}) => {
    const path = new URL(url).pathname.replace("/repos/o/r", "") + new URL(url).search;
    const body = init.body ? JSON.parse(init.body) : null;
    const ok = (data) => new Response(JSON.stringify(data), { status: 200 });
    if (path.startsWith("/git/ref/heads/")) return ok({ object: { sha: state.head } });
    if (path.startsWith("/git/commits/")) return ok({ tree: { sha: "t-" + state.head } });
    if (path.startsWith("/contents/content/songs.json")) {
      return ok({ content: Buffer.from(JSON.stringify(state.catalog)).toString("base64") });
    }
    if (path === "/git/blobs") {
      const sha = "b" + Object.keys(state.blobs).length;
      state.blobs[sha] = body;
      return ok({ sha });
    }
    if (path === "/git/trees") {
      const catalogEntry = body.tree.find((e) => e.path === "content/songs.json");
      state.lastTree = body.tree;
      state.pendingCatalog = JSON.parse(state.blobs[catalogEntry.sha].content);
      return ok({ sha: "tree" });
    }
    if (path === "/git/commits") return ok({ sha: "c" + ++state.commits });
    if (path.startsWith("/git/refs/heads/")) {
      if (state.pendingConflicts > 0) {
        state.pendingConflicts -= 1;
        // Someone else published meanwhile: their song is now in the catalog.
        state.catalog = [...state.catalog, song("other-" + state.pendingConflicts)];
        state.head = "c-other-" + state.pendingConflicts;
        return new Response(JSON.stringify({ message: "Update is not a fast forward" }), { status: 422 });
      }
      state.catalog = state.pendingCatalog;
      state.head = body.sha;
      return ok({});
    }
    throw new Error("unexpected " + path);
  };
  return state;
}

async function publish(payload, token = "test-token") {
  const response = await worker.fetch(
    new Request("https://w/publish", {
      method: "POST",
      headers: { authorization: "Bearer " + token, "content-type": "application/json", origin: "https://localhost" },
      body: JSON.stringify(payload),
    }),
    env,
  );
  return { status: response.status, body: await response.json() };
}

const png = "data:image/png;base64," + Buffer.from([137, 80, 78, 71, 1, 2, 3]).toString("base64");

// 1. A create keeps every song already on the server, even ones the app never saw.
let gh = fakeGitHub([song("a"), song("b"), song("c")]);
let res = await publish({ op: "upsert", mode: "create", song: song("d"), files: [{ path: "songs/d.png", type: "image/png", base64: png }] });
assert.equal(res.status, 200, JSON.stringify(res.body));
assert.deepEqual(gh.catalog.map((s) => s.id), ["a", "b", "c", "d"]);
assert.deepEqual(res.body.catalog.map((s) => s.id), ["a", "b", "c", "d"]);
assert(gh.lastTree.some((e) => e.path === "content/songs/d.png"));

// 2. Update replaces only that song.
res = await publish({ op: "upsert", mode: "update", song: song("b", { tempo: 120 }) });
assert.equal(res.status, 200);
assert.equal(gh.catalog.find((s) => s.id === "b").tempo, 120);
assert.equal(gh.catalog.length, 4);

// 3. Duplicate create and update of a missing song are refused.
assert.equal((await publish({ op: "upsert", mode: "create", song: song("a") })).status, 409);
assert.equal((await publish({ op: "upsert", mode: "update", song: song("zzz") })).status, 409);

// 4. Songs without score pages are refused.
assert.equal((await publish({ op: "upsert", mode: "create", song: song("e", { notationPages: [] }) })).status, 400);

// 5. Remove takes out one song only.
res = await publish({ op: "remove", id: "c" });
assert.equal(res.status, 200);
assert.deepEqual(gh.catalog.map((s) => s.id), ["a", "b", "d"]);

// 6. The old full-catalog request can no longer overwrite the server.
res = await publish({ catalog: [song("only")], files: [] });
assert.equal(res.status, 426);
assert.equal(gh.catalog.length, 3);

// 7. A concurrent publish is merged, not lost: the request retries on the new head.
gh = fakeGitHub([song("a")], { conflicts: 1 });
res = await publish({ op: "upsert", mode: "create", song: song("mine") });
assert.equal(res.status, 200, JSON.stringify(res.body));
assert.deepEqual(gh.catalog.map((s) => s.id).sort(), ["a", "mine", "other-0"]);

// 8. Persistent conflicts give a clear error instead of overwriting.
gh = fakeGitHub([song("a")], { conflicts: 5 });
res = await publish({ op: "upsert", mode: "create", song: song("x") });
assert.equal(res.status, 409);

// 9. Wrong token.
assert.equal((await publish({ op: "remove", id: "a" }, "wrong")).status, 401);

console.log("PASS: worker merges single-song changes, refuses duplicates/legacy overwrites, retries concurrent publishes.");
