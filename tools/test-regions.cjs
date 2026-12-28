// Region-limited songs: hidden where the device's country matches, shown elsewhere.
const fs = require("fs"), http = require("http"), path = require("path"), assert = require("assert");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const ScoreVersions = require("../www/score-versions.js");
const root = path.resolve(__dirname, "../www");

// Catalog validation
assert.throws(() => ScoreVersions.validate([{ id: "a", hiddenRegions: ["cn"] }]), /ülke kodu/);
assert.throws(() => ScoreVersions.validate([{ id: "a", hiddenRegions: ["CN", "CN"] }]), /ülke kodu/);
assert.throws(() => ScoreVersions.validate([{ id: "a", hiddenRegions: "CN" }]), /ülke kodu/);
ScoreVersions.validate([{ id: "a", hiddenRegions: ["CN", "HK"] }]);

const catalog = [
  { id: "open", category: "piece", title: { latin: "Everywhere" }, simplePages: [], notationPages: ["dutar-head.png"] },
  { id: "limited", category: "piece", title: { latin: "Not in China" }, simplePages: [], notationPages: ["dutar-head.png"], hiddenRegions: ["CN"] },
];

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  try {
    const file = path.join(root, url === "/" ? "index.html" : url);
    let data = fs.readFileSync(file);
    if (file.endsWith("app.js"))
      data = Buffer.from(data.toString().replace("})();", "window.testApp={showPanel,openSong,set songs(v){songsData=v},renderSongs};})();"));
    res.setHeader("Content-Type", file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : file.endsWith(".png") ? "image/png" : "text/html");
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end();
  }
});

async function libraryIds(browser, { platform, region, timezoneId }) {
  const context = await browser.newContext({ viewport: { width: 412, height: 915 }, timezoneId: timezoneId || "Europe/Istanbul", reducedMotion: "reduce" });
  await context.route("https://**", (route) => route.abort());
  await context.addInitScript(
    ({ platform, region }) => {
      localStorage.setItem("onboardingDone", "1");
      window.Capacitor = {
        getPlatform: () => platform,
        Plugins: {
          DutarTuner: {
            checkPermissions: async () => ({ microphone: "denied" }),
            requestPermissions: async () => ({ microphone: "denied" }),
            getRegion: async () => region,
            setAppearance: async () => {},
            setNoteDetailOrientation: async () => {},
            addListener: async () => ({ remove: async () => {} }),
          },
          App: { addListener: async () => ({ remove: async () => {} }) },
        },
      };
    },
    { platform, region },
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:" + server.address().port);
  await page.waitForFunction(() => window.testApp);
  await page.evaluate((songs) => {
    testApp.songs = songs;
    testApp.showPanel("songs");
    testApp.renderSongs();
  }, catalog);
  await page.waitForTimeout(150);
  await page.evaluate(() => testApp.renderSongs());
  const text = await page.locator("#songList").innerText();
  assert.deepEqual(errors, []);
  await context.close();
  return ["Everywhere", "Not in China"].filter((title) => text.includes(title));
}

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    assert.deepEqual(await libraryIds(browser, { platform: "android", region: { sim: "TR", network: "TR" } }), ["Everywhere", "Not in China"]);
    assert.deepEqual(await libraryIds(browser, { platform: "android", region: { sim: "CN", network: "CN" } }), ["Everywhere"]);
    assert.deepEqual(await libraryIds(browser, { platform: "android", region: { sim: "TR", network: "CN" } }), ["Everywhere"]);
    assert.deepEqual(await libraryIds(browser, { platform: "ios", region: { storefront: "CHN" } }), ["Everywhere"]);
    assert.deepEqual(await libraryIds(browser, { platform: "ios", region: { storefront: "TUR" } }), ["Everywhere", "Not in China"]);
    assert.deepEqual(await libraryIds(browser, { platform: "ios", region: {}, timezoneId: "Asia/Urumqi" }), ["Everywhere"]);
    console.log("PASS: songs with hiddenRegions are hidden by App Store country, SIM/network country or China time zone, and shown elsewhere.");
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
  server.close();
});
