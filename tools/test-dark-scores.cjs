// Dark-theme scores: dark pages in dark theme when a piece has them, normal pages otherwise.
const fs = require("fs"), http = require("http"), path = require("path"), assert = require("assert");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const ScoreVersions = require("../www/score-versions.js");
const root = path.resolve(__dirname, "../www");

assert.throws(() => ScoreVersions.validate([{ id: "a", darkNotationPages: "x.png" }]), /Koyu tema/);
assert.throws(() => ScoreVersions.validate([{ id: "a", darkNotationPages: [""] }]), /Koyu tema/);
ScoreVersions.validate([{ id: "a", darkNotationPages: ["songs/a_koyu_1.png"] }]);

const catalog = [
  { id: "both", category: "piece", title: { latin: "Both" }, simplePages: [], notationPages: ["dutar-head.png"], darkNotationPages: ["TamDuttar.png"] },
  { id: "light-only", category: "piece", title: { latin: "Light only" }, simplePages: [], notationPages: ["dutar-head.png"] },
];

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  try {
    const file = path.join(root, url === "/" ? "index.html" : url);
    let data = fs.readFileSync(file);
    if (file.endsWith("app.js"))
      data = Buffer.from(data.toString().replace("})();", "window.testApp={showPanel,openSong,set songs(v){songsData=v}};})();"));
    res.setHeader("Content-Type", file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : file.endsWith(".png") ? "image/png" : "text/html");
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end();
  }
});

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 412, height: 915 }, reducedMotion: "reduce" });
    await context.route("https://**", (route) => route.abort());
    await context.addInitScript(() => localStorage.setItem("onboardingDone", "1"));
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("http://127.0.0.1:" + server.address().port);
    await page.waitForFunction(() => window.testApp);
    const shown = async () => {
      await page.waitForFunction(() => document.querySelector("#notationSheet img.song-score-image, #notationSheet img"));
      return page.evaluate(() => document.querySelector("#notationSheet img").getAttribute("src").split("/").pop());
    };
    await page.evaluate((songs) => {
      DuttarTheme.apply("light");
      testApp.songs = songs;
      testApp.showPanel("songs");
      testApp.openSong("both");
    }, catalog);
    assert.equal(await shown(), "dutar-head.png", "light theme shows the normal pages");
    await page.evaluate(() => DuttarTheme.apply("dark"));
    await page.waitForFunction(() => document.querySelector("#notationSheet img")?.getAttribute("src").endsWith("TamDuttar.png"));
    assert.equal(await shown(), "TamDuttar.png", "dark theme switches to the dark pages");
    assert.equal(await page.locator("#notationSheet").evaluate((e) => e.classList.contains("dark-score")), true, "dark pages sit on the dark sheet");
    await page.evaluate(() => DuttarTheme.apply("light"));
    await page.waitForFunction(() => document.querySelector("#notationSheet img")?.getAttribute("src").endsWith("dutar-head.png"));
    await page.evaluate(() => {
      DuttarTheme.apply("dark");
      testApp.openSong("light-only");
    });
    await page.waitForTimeout(200);
    assert.equal(await shown(), "dutar-head.png", "dark theme falls back to normal pages when there are no dark ones");
    assert.deepEqual(errors, []);
    await context.close();
    console.log("PASS: dark pages in dark theme, live switch while open, fallback to normal pages.");
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
  server.close();
});
