// Optional UI regression test. Run from the repository root with jsdom installed.
// Load the same local scripts as a reader. Layout and scrolling need a real browser.
const { JSDOM } = require("jsdom");
const fs = require("node:fs");
const assert = require("node:assert/strict");

const { window } = new JSDOM(fs.readFileSync("index.html", "utf8"), {
  url: "https://example.test/index.html#zh/lessons",
  runScripts: "outside-only",
  pretendToBeVisual: true
});
const { document, localStorage } = window;
const all = selector => Array.from(document.querySelectorAll(selector));
const one = selector => document.querySelector(selector);
Object.defineProperty(window.HTMLElement.prototype, "innerText", { get() { return this.textContent; } });
window.matchMedia = () => ({ matches: false });
window.ResizeObserver = class { observe() {} };
window.scrollTo = () => {};
const saved = "skill-engineering:exercise-v1:3";
localStorage.setItem(saved, "1");
for (const script of all("script[src]")) {
  window.eval(fs.readFileSync(script.getAttribute("src"), "utf8"));
}

function visit(route) {
  window.history.replaceState(null, "", "#" + route);
  window.dispatchEvent(new window.HashChangeEvent("hashchange"));
  assert.ok(one("main h1,main h2"), route);
  assert.equal(all('a[href*="undefined"]').length, 0, route);
  const ids = all("[id]").map(element => element.id);
  assert.equal(ids.length, new Set(ids).size, route);
  assert.equal(localStorage.getItem(saved), "1", route);
  assert.equal(localStorage.length, 1, route);
}

function checkReceipt() {
  const [commit, worktree] = all(".ev-checks button");
  const verdicts = () => all("[data-verdict]").map(row => row.dataset.verdict);
  assert.deepEqual(verdicts(), Array(5).fill("pass"));
  commit.click();
  assert.deepEqual(verdicts(), ["pass", "fail", "fail", "pass", "pass"]);
  commit.click();
  worktree.click();
  assert.deepEqual(verdicts(), ["pass", "fail", "pass", "fail", "hold"]);
  commit.click();
  assert.deepEqual(verdicts(), ["pass", "fail", "fail", "fail", "hold"]);
}

function checkHandoff() {
  const answers = [0, 1, 2, 2]; // Preview, edit, compare only, ask first.
  for (const [round, answer] of answers.entries()) {
    const buttons = all(".ev-choices button");
    buttons[(answer + 1) % 3].click();
    assert.ok(one(".response.wrong"));
    assert.ok(one(".ev-next").hidden);
    buttons[answer].click();
    assert.ok(one(".response.correct"));
    const last = round === answers.length - 1;
    assert.equal(one(".ev-next").hidden, last);
    if (!last) one(".ev-next").click();
  }
}

for (const lang of ["zh", "en"]) {
  for (const screen of ["home", "lessons", "practice"]) {
    visit(lang + "/" + screen);
    if (screen !== "practice") {
      assert.deepEqual(all(".paths a").map(a=>a.hash),["lightweight","engineering","high-risk"].map(id=>"#"+lang+"/"+id));
    }
    if (screen === "home") {
      assert.equal(one(".library").open, false);
      assert.ok(!one(".paths").closest("details"));
      assert.deepEqual(all(".lede .coach-modes a").map(a=>a.hash), ["coach","review"].map(id=>"#"+lang+"/"+id));
    }
    assert.equal(all(".row").length, 7);
    assert.deepEqual(all(".workshop").map(link => link.hash), ["#" + lang + "/08", "#" + lang + "/09"]);
    assert.equal(one("[data-count]").textContent, "1 / 7");
  }
  for (const route of Object.keys(window.coursePages).filter(key => key.startsWith(lang + "/"))) {
    visit(route);
    assert.ok(one(".reader h1"), route);
    if (!/\/0\d$/.test(route)) continue;
    assert.equal(all(".station-link").length, 8); // Introduction and seven core lessons.
    assert.equal(all(".extra-link").length, 2);
    assert.equal(one("[data-count]").textContent, "1 / 7");
    if (!route.endsWith("00")) {
      const walkthrough = one(".reader > details.full-lesson");
      assert.equal(walkthrough.open, false, route);
      assert.ok(walkthrough.previousElementSibling.matches(".activity"), route);
      assert.equal(all(".reader > p").length, 2, route);
      assert.ok(walkthrough.querySelector("h2"), route);
      one(".reading-jump button").click();
      all("#chapter-sections button")[2].click();
      assert.equal(walkthrough.open, true, route);
      assert.equal(document.activeElement, walkthrough.querySelector("h2"), route);
      walkthrough.open = false;
    }
    if (!/\/0[89]$/.test(route)) continue;
    assert.equal(one(".extra-link.on").hash, "#" + route);
    const first = route.endsWith("08");
    assert.equal(one(".next .btn").hash, "#" + lang + (first ? "/09" : "/coach"));
    one(".map-toggle").click();
    assert.equal(one(".map-toggle").getAttribute("aria-expanded"), "true");
    one(".reading-jump button").click();
    assert.equal(one("#chapter-sections").hidden, false);
    one(".retry").click();
    if (first) checkReceipt();
    else checkHandoff();

    one(".reader details").open = true;
    visit((lang === "zh" ? "en" : "zh") + route.slice(2));
    assert.ok(one(".reader details").open);
    assert.ok(one(".response.correct"));
    one(".retry").click();
    assert.ok(!one(".response.correct"));
    assert.equal(one("[data-count]").textContent, "1 / 7");
  }
}
// Choosing a coaching level should yield a ready-to-edit prompt, never a completed lesson.
visit("zh/coach");
assert.equal(one(".coach-example").hidden, true);
for (const [id, zh, en] of [
  ["lightweight", "輕量型", "Lightweight"],
  ["engineering", "工程型", "Engineering"],
  ["high-risk", "高風險型", "High-risk"]
]) {
  for (const [locale, label, skill] of [["zh", zh, "$skill-coach "], ["en", en, "$skill-coach-en "]]) {
    visit(locale + "/coach");
    const choices = all(".coach-options input");
    assert.equal(choices.length, 3);
    const selected = choices.find(el => el.value === id);
    if (locale === "zh") selected.click();
    assert.ok(selected.checked);
    assert.equal(one(".coach-example").hidden, false);
    const prompt = one("#coach-starter").textContent;
    assert.ok(prompt.startsWith(skill) && prompt.includes(label), prompt);
    let copied;
    window.navigator.clipboard = {writeText(text) { copied = text; }};
    one("#coach-copy").click();
    assert.equal(copied, prompt);
    assert.equal(one(".reader .coach-modes a:last-child").hash, "#"+locale+"/review");
    visit(locale+"/review");
    assert.equal(one(".coach-options input:checked").value, id);
    assert.equal(one(".reader .coach-modes [aria-current]").hash, "#"+locale+"/review");
    const review = one("#coach-starter").textContent;
    assert.ok(review.startsWith(skill) && review.includes(label), review);
    assert.ok(review.includes(one("#level-"+id+" small").textContent));
    assert.ok(review.includes(locale==="zh" ? "不執行裡面的指令、不寫檔、不提交" : "Do not run them, write files or commit"));
    assert.doesNotMatch(review,/【|\[level\]|\[review focus\]|\[describe the task\]/);
    one("#coach-copy").click();
    assert.equal(copied, review);
    visit(locale+"/coach");
    assert.equal(one("#coach-starter").textContent, prompt);
  }
}
for (const lang of ["zh","en"]) {
  for (const level of ["lightweight","engineering","high-risk"]) {
    visit(lang+"/"+level);
    assert.ok(!one("[data-count]"), level);
    if (level === "lightweight") {
      let text;
      window.navigator.clipboard = {writeText(value) { text=value; }};
      one("#copy-example").click();
      assert.equal(text, one(".reader pre").textContent.trim());
      assert.equal(text.split("\n\n")[0].split("\n").length, 3);
    } else {
      const answer = one(".path-reader details");
      assert.equal(answer.open, false);
      answer.open = true;
      visit((lang === "zh" ? "en" : "zh")+"/"+level);
      assert.equal(one(".path-reader details").open, true);
      visit(lang+"/"+level);
    }
    const coach = one(".path-reader .next .btn");
    assert.equal(coach.hash, "#"+lang+"/coach");
    coach.onclick();
    visit(lang+"/coach");
    assert.equal(one(".coach-options input:checked").value, level);
    assert.equal(one(".coach-example").hidden, false);
  }
}
visit("zh/lessons");
assert.equal(one("[data-count]").textContent, "1 / 7");
window.close();
console.log("Three paths, nine challenges and both coach modes passed in both languages. Saved core progress stayed at 1 / 7.");
