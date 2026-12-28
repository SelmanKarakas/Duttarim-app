import ScoreVersions from '../../www/score-versions.js';

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 32 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders },
  });
}

function corsHeaders(request, env) {
  const origin = request.headers.get("origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((item) => item.trim());
  const isAllowed = allowed.some((item) => origin === item || origin.startsWith(`${item}:`));
  return isAllowed
    ? {
        "access-control-allow-origin": origin,
        "access-control-allow-headers": "authorization, content-type",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        vary: "Origin",
      }
    : {};
}

async function secretsEqual(left, right) {
  const encoder = new TextEncoder();
  const [a, b] = [encoder.encode(left || ""), encoder.encode(right || "")];
  if (a.byteLength !== b.byteLength) return false;
  return crypto.subtle.timingSafeEqual(a, b);
}

async function authorised(request, env) {
  if (typeof env.ADMIN_TOKEN !== "string" || !env.ADMIN_TOKEN) return false;
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return false;
  return secretsEqual(token, env.ADMIN_TOKEN);
}

function safeId(value) {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function validateCatalog(catalog) {
  if (!Array.isArray(catalog) || catalog.length > 500) throw new Error("Geçersiz nota listesi");
  ScoreVersions.validate(catalog);
  const ids = new Set();
  for (const song of catalog) {
    if (!song || !safeId(song.id) || ids.has(song.id)) throw new Error("Geçersiz veya yinelenen nota kimliği");
    if (!song.title || typeof song.title.latin !== "string" || !song.title.latin.trim()) throw new Error("Nota adı eksik");
    if (song.difficulty !== undefined && !["beginner", "intermediate", "advanced"].includes(song.difficulty)) throw new Error("Geçersiz seviye");
    if (song.tuning !== undefined && !["normal", "big"].includes(song.tuning)) throw new Error("Geçersiz düzen");
    for (const key of ["simplePages", "notationPages", "darkNotationPages"]) {
      if (key === "darkNotationPages" && song[key] === undefined) continue;
      if (!Array.isArray(song[key]) || song[key].some((path) => typeof path !== "string" || !/^songs\/[a-zA-Z0-9._-]+$/.test(path))) {
        throw new Error("Geçersiz nota sayfası yolu");
      }
    }
    ids.add(song.id);
  }
}

function decodeBase64(data) {
  const clean = data.includes(",") ? data.slice(data.indexOf(",") + 1) : data;
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function validateFiles(files) {
  if (!Array.isArray(files) || files.length > 40) throw new Error("Çok fazla dosya seçildi");
  let total = 0;
  return files.map((file) => {
    if (!file || !/^songs\/[a-zA-Z0-9._-]+$/.test(file.path) || !ALLOWED_IMAGE_TYPES.has(file.type)) throw new Error("Geçersiz resim dosyası");
    const bytes = decodeBase64(file.base64 || "");
    if (!bytes.byteLength || bytes.byteLength > MAX_FILE_BYTES) throw new Error("Bir resim en fazla 8 MB olabilir");
    total += bytes.byteLength;
    if (total > MAX_TOTAL_BYTES) throw new Error("Toplam yükleme en fazla 32 MB olabilir");
    return { path: `content/${file.path}`, bytes };
  });
}

async function github(env, path, init = {}) {
  const response = await fetch(`https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "x-github-api-version": "2022-11-28",
      "user-agent": "duttarim-content-api",
      ...(init.headers || {}),
    },
  });
  if (!response.ok) {
    const message = (await response.json().catch(() => ({}))).message || `GitHub ${response.status}`;
    throw new Error(message);
  }
  return response.json();
}

async function createBlob(env, content, encoding) {
  const result = await github(env, "/git/blobs", {
    method: "POST",
    body: JSON.stringify({ content, encoding }),
  });
  return result.sha;
}

function bytesToBase64(bytes) {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

/* The catalog as it is on the branch right now, read through the API (never the Pages CDN). */
async function readCatalog(env, commitSha) {
  const file = await github(env, `/contents/content/songs.json?ref=${commitSha}`);
  const text = new TextDecoder().decode(decodeBase64((file.content || "").replace(/\s/g, "")));
  const catalog = JSON.parse(text);
  if (!Array.isArray(catalog)) throw new Error("Sunucudaki nota listesi bozuk");
  return catalog;
}

class PublishError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

/*
 * Apply one change to the current catalog. The app sends only the song it
 * edits, so publishing from a stale copy can never drop other songs.
 */
function applyChange(catalog, payload) {
  if (payload.op === "remove") {
    if (!safeId(payload.id)) throw new PublishError("Geçersiz nota kimliği");
    if (!catalog.some((song) => song.id === payload.id)) throw new PublishError("Bu nota katalogda yok", 404);
    return catalog.filter((song) => song.id !== payload.id);
  }
  if (payload.op === "upsert") {
    const song = payload.song;
    if (!song || !safeId(song.id)) throw new PublishError("Geçersiz nota kimliği");
    if (!Array.isArray(song.notationPages) || !song.notationPages.length) throw new PublishError("En az bir nota sayfası gereklidir");
    if (!Array.isArray(song.simplePages)) song.simplePages = [];
    const exists = catalog.some((item) => item.id === song.id);
    if (payload.mode === "create" && exists) throw new PublishError("Bu isimde bir nota zaten var", 409);
    if (payload.mode === "update" && !exists) throw new PublishError("Düzenlenen nota artık katalogda yok", 409);
    return exists ? catalog.map((item) => (item.id === song.id ? song : item)) : [...catalog, song];
  }
  throw new PublishError("Bu uygulama sürümü eski. Yayın için uygulamayı güncelleyin.", 426);
}

async function publish(env, payload) {
  const files = validateFiles(payload.files || []);
  const branch = env.GITHUB_BRANCH || "main";
  const message = typeof payload.message === "string" && payload.message ? payload.message.slice(0, 200) : "Update Duttarim catalog";

  // Image blobs do not depend on the parent commit, so they are created once.
  const imageEntries = [];
  for (const file of files) {
    imageEntries.push({ path: file.path, mode: "100644", type: "blob", sha: await createBlob(env, bytesToBase64(file.bytes), "base64") });
  }

  // Retry when another publish lands between reading the branch and moving it.
  for (let attempt = 1; ; attempt += 1) {
    const ref = await github(env, `/git/ref/heads/${encodeURIComponent(branch)}`);
    const parent = await github(env, `/git/commits/${ref.object.sha}`);
    const catalog = applyChange(await readCatalog(env, ref.object.sha), payload);
    validateCatalog(catalog);

    const catalogText = `${JSON.stringify(catalog, null, 2)}\n`;
    const entries = [...imageEntries, { path: "content/songs.json", mode: "100644", type: "blob", sha: await createBlob(env, catalogText, "utf-8") }];
    const tree = await github(env, "/git/trees", {
      method: "POST",
      body: JSON.stringify({ base_tree: parent.tree.sha, tree: entries }),
    });
    const commit = await github(env, "/git/commits", {
      method: "POST",
      body: JSON.stringify({ message, tree: tree.sha, parents: [ref.object.sha] }),
    });
    try {
      await github(env, `/git/refs/heads/${encodeURIComponent(branch)}`, {
        method: "PATCH",
        body: JSON.stringify({ sha: commit.sha, force: false }),
      });
      return { sha: commit.sha, catalog };
    } catch (error) {
      const conflict = /fast.?forward|422/i.test(error.message || "");
      if (!conflict) throw error;
      if (attempt >= 3) throw new PublishError("Katalog aynı anda değişti, lütfen tekrar deneyin", 409);
    }
  }
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") return json({ ok: true }, 200, cors);
    if (url.pathname !== "/publish" || request.method !== "POST") return json({ error: "Bulunamadı" }, 404, cors);
    if (!(await authorised(request, env))) return json({ error: "Yetkisiz erişim" }, 401, cors);

    try {
      const contentLength = Number(request.headers.get("content-length") || 0);
      if (contentLength > 45 * 1024 * 1024) return json({ error: "Yükleme çok büyük" }, 413, cors);
      const payload = await request.json();
      const { sha, catalog } = await publish(env, payload);
      console.log(JSON.stringify({ event: "catalog_published", sha, op: payload.op, songCount: catalog.length }));
      return json({ ok: true, sha, catalog }, 200, cors);
    } catch (error) {
      console.error(JSON.stringify({ event: "publish_failed", message: error.message }));
      return json({ error: error.message || "Yayın başarısız" }, error.status || 400, cors);
    }
  },
};
