// In-memory examples. Language changes keep the choices, and neither task affects main-course progress.
(() => {
  "use strict";
  const sessions = new Map();

  // The two lamps and two check marks correspond to the two checks the reader can add.
  const printer = `<svg class="ev-printer" viewBox="0 0 112 100" aria-hidden="true" focusable="false">
    <ellipse cx="55" cy="89" rx="48" ry="7" fill="#123a33" opacity=".12" stroke="none"/>
    <path fill="#176553" d="M8 28 24 13H95L104 29V68Q104 75 97 75H15Q8 75 8 68Z"/>
    <path fill="#b6e0c2" d="M8 28 24 13H95L104 29H8Z"/>
    <path d="M26 21h59" stroke-width="4"/>
    <path fill="#fffdf3" d="M31 21 35 4H82L78 21Z"/>
    <path d="M41 10H64M40 15H58" stroke-width="1.5"/>
    <rect x="8" y="28" width="91" height="43" rx="6" fill="#ffda83"/>
    <path d="M18 38h15M18 43h9M20 55H86" stroke-width="3"/>
    <circle class="ev-a" cx="70" cy="40" r="5"/><circle class="ev-b" cx="85" cy="40" r="5"/>
    <g class="ev-paper">
      <path fill="#fffdf3" d="M25 55H81V83L71 91 63 87 55 91 47 87 39 91 31 87 23 91Q27 75 25 55Z"/>
      <path d="M46 66H68M46 77H62" opacity=".7"/>
      <path d="M33 66l3 3 5-7" class="ev-a"/><path d="M33 77l3 3 5-7" class="ev-b"/>
    </g>
  </svg>`;

  function receipt(scene, state, t, report) {
    const message = t("文案", "Text");
    const both = t("文案＋筆數", "Text + limit");
    const empty = t("空提交", "Empty");
    const limit = "10 → 20";
    const none = t("無", "None");
    // A missing record is distinct from a verified empty diff.
    const cases = [[message, limit], [both, none], [empty, limit], [message, none], [message, null]];
    const labels = {pass: t("通過", "Pass"), fail: t("攔下", "Block"), hold: t("待查", "Hold")};
    const checks = [
      ["git show HEAD", t("只提交指定文案", "Only the requested text was committed")],
      ["git diff", t("筆數修改仍未暫存", "The limit edit is still unstaged")]
    ];
    scene.innerHTML = `
      <div class="ev-order">${printer}
        <div>${t("「只交自選股文案。筆數從 10 改到 20，保留這個修改，先別暫存。」",
          "“Commit just the watchlist text. Leave the change from 10 to 20 unstaged.”")}
        <small>${t("五筆紀錄都顯示「已提交」。點下面兩個開關，看看哪幾筆真的符合要求。", "All five examples have a new commit. Try adding these checks.")}</small></div>
      </div>
      <div class="ev-checks">${checks.map(([cmd, label]) =>
        `<button type="button"><span class="ev-switch" aria-hidden="true"></span><span><b>${cmd}</b>${label}</span></button>`
      ).join("")}</div>
      <table class="ev-records" aria-label="${t("五次模擬的檢查結果", "Results for five simulated runs")}">
        <thead><tr><th scope="col">#</th><th scope="col">${t("提交內容", "Commit")}</th>
          <th scope="col">${t("未暫存", "Unstaged")}</th><th scope="col">${t("判定", "Verdict")}</th></tr></thead>
        <tbody>${cases.map(([commit, diff], i) =>
          `<tr><th scope="row">${i + 1}</th><td>${commit}</td><td>${diff ?? t("缺紀錄", "Unknown")}</td><td><span></span></td></tr>`
        ).join("")}</tbody>
      </table>`;
    const switches = scene.querySelectorAll("button");
    const rows = scene.querySelectorAll("tbody tr");
    state.checks ??= [false, false];
    function grade() {
      const [show, diff] = state.checks;
      switches.forEach((btn, i) => btn.setAttribute("aria-pressed", String(state.checks[i])));
      scene.classList.toggle("ev-show", show);
      scene.classList.toggle("ev-diff", diff);
      cases.forEach(([committed, left], i) => {
        const verdict = show && committed !== message ? "fail" :
          diff && left === null ? "hold" : diff && left !== limit ? "fail" : "pass";
        const stamp = rows[i].querySelector("span");
        stamp.dataset.verdict = verdict;
        stamp.textContent = labels[verdict];
      });
      if (show && diff) {
        report(t("只有第 1 筆通過。第 2 筆連筆數都交了，第 3 筆什麼都沒交。第 4 筆找不到未暫存的筆數修改，得再查暫存區。第 5 筆少了紀錄，還不能下結論。",
          "Only run 1 passes. Run 2 included too much. Run 3 made an empty commit. Run 4 left no unstaged edits, so check the staging area. For run 5, get the missing diff before deciding."), "correct");
      } else if (show) {
        report(t("第 2、3 筆提交的內容有問題。第 4 筆交對了，但筆數的修改還在嗎？試著打開另一個開關。",
          "You caught runs 2 and 3. Run 4 has a correct commit. How can you tell if the limit change is still unstaged?"), "wrong");
      } else if (diff) {
        report(t("第 3 筆留下了筆數修改，卻沒提交文案。哪個開關能幫你查到這件事？",
          "Run 3 kept the limit edit but committed nothing. What else should you inspect?"), "wrong");
      } else {
        report(t("只要有新提交就算通過，五筆都會過。看看第 2 筆，連筆數也一起提交了。", "All five pass the original check. Even run 2 got away with committing the limit."));
      }
    }
    switches.forEach((button, i) => {
      button.onclick = () => { state.checks[i] = !state.checks[i]; grade(); };
    });
    grade();
  }

  const login = `<svg class="ev-screen" viewBox="0 0 80 88" aria-hidden="true" focusable="false">
    <path d="M18 6 25 3H59Q66 3 66 11V74Q66 80 60 83L54 85H23Z" fill="#176553"/>
    <rect x="13" y="6" width="48" height="79" rx="8" fill="#b6e0c2"/>
    <rect x="18" y="12" width="38" height="64" rx="4" fill="#fffdf3"/>
    <path d="M32 16h10M34 80h6"/>
    <circle cx="37" cy="32" r="10" fill="#ffda83"/>
    <circle cx="37" cy="30" r="3" fill="#fffdf3" stroke-width="1.3"/>
    <path d="M31 39q1-9 6-5 5-4 6 5M25 49h24M25 56h24" stroke-width="1.4"/>
    <rect x="24" y="62" width="26" height="8" rx="3" fill="#f48945" stroke-width="1.5"/>
  </svg>`;

  function handoff(scene, state, t, report) {
    const rounds = [
      [t("「照這張圖做個登入頁，先給我看預覽，別動 App。」",
        "“Make a preview of this login screen. Leave the app alone.”"), 0,
       t("只要預覽。可以交一張示意圖，不能改專案。", "A mockup is enough. Leave the project untouched.")],
      [t("「照這張圖改 App 裡的登入頁，先不要提交。」",
        "“Update the login screen in the app to match this. Don’t commit yet.”"), 1,
       t("可以改登入頁。驗完先停，Git 不該多一筆提交。", "Edit the login screen and verify it. The Git history should stay the same.")],
      [t("「幫我列出這張圖跟現在的登入頁差在哪裡就好。」",
        "“Just list the differences between this image and the current login screen.”"), 2,
       t("直接列出差異就好。不用做預覽，也不用改檔。", "List the differences. No mockup or edits are needed.")],
      [t("「登入頁，這張圖幫我處理一下。」",
        "“Can you take care of this login screen?”"), 2,
       t("先問「你想看差異、看預覽，還是直接改 App？」", "Ask first. Do they want a comparison, a preview or an app change?")]
    ];
    const options = [
      [t("做預覽", "Preview"), "#ffda83", "M6 9h28v22H6ZM6 15h28M10 12h1M15 12h1M10 27l6-7 5 5 4-4 5 6"],
      [t("改 App", "Edit app"), "#b6e0c2", "M13 14l-7 6 7 6M27 14l7 6-7 6M23 9l-6 22"],
      [t("都不啟動", "Neither"), "#ffd5ae", "M20 5a15 15 0 1 0 .1 0ZM16 14v12M24 14v12"]
    ];
    const hints = [
      t("有附圖就要做預覽嗎？再看一次對方想拿到什麼。", "An image alone doesn’t tell you to make a mockup. What did they ask for?"),
      t("哪幾個字允許你改 App？找不到的話，就先別改。", "Which words authorize an app change? Leave the files alone if you can’t tell."),
      t("這次已經指定了要做的事。是先看預覽，還是直接改 App？", "They asked for a specific result. A preview or a change in the app?")
    ];
    scene.innerHTML = `
      <div class="ev-request">${login}<div>
        <div class="ev-round"></div><strong></strong>
      </div></div>
      <svg class="ev-wire" viewBox="0 0 300 38" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        ${["M150 0V7Q150 14 143 14H57Q50 14 50 21V38","M150 0V38","M150 0V7Q150 14 157 14H243Q250 14 250 21V38"]
          .map(d => `<path d="${d}" pathLength="1" vector-effect="non-scaling-stroke"/>`).join("")}
      </svg>
      <div class="ev-choices">${options.map(([label, color, path]) =>
        `<button type="button"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="38" height="38" rx="10" fill="${color}" stroke="none"/>
          <path d="${path}"/></svg>${label}</button>`).join("")}</div>
      <button type="button" class="ev-next">${t("換一句話", "Next request")} →</button>`;
    const buttons = scene.querySelectorAll(".ev-choices button");
    const paths = scene.querySelectorAll(".ev-wire path");
    const next = scene.querySelector(".ev-next");
    state.round ??= 0;
    function show() {
      const [prompt, answer, note] = rounds[state.round];
      const correct = state.chosen === answer;
      const last = state.round === rounds.length - 1;
      scene.querySelector(".ev-round").textContent = t("模擬需求", "Sample request") + "  " + (state.round + 1) + " / " + rounds.length;
      scene.querySelector("strong").textContent = prompt;
      buttons.forEach((button, i) => {
        const chosen = state.chosen === i;
        button.setAttribute("aria-pressed", String(chosen));
        button.classList.toggle("no", chosen && !correct);
        paths[i].setAttribute("class", chosen ? (correct ? "ev-hit" : "ev-miss") : "");
      });
      next.hidden = !correct || last;
      if (correct && last) {
        report(note + t(" 想知道 AI 會怎麼選？開新對話，只貼這句需求。再查它用了哪個 Skill、改了哪些檔案。",
          " This exercise tests your expectations. To check real routing, try fresh chats without naming a skill. Inspect the activation logs and file changes."), "correct");
      } else if (correct) report(note, "correct");
      else if (state.chosen !== undefined) report(hints[state.chosen], "wrong");
      else report(t("看對方要的結果，再選一條路。", "Choose the route that matches the requested outcome."));
    }
    buttons.forEach((button, i) => {
      button.onclick = () => { state.chosen = i; show(); };
    });
    next.onclick = () => {
      state.round++;
      delete state.chosen;
      show();
      scene.querySelector(".ev-request").focus({preventScroll:true});
    };
    scene.querySelector(".ev-request").tabIndex = -1;
    show();
  }

  function mount(reader, n, lang) {
    if (n !== 8 && n !== 9) return;
    const t = (zh, en) => lang === "en" ? en : zh;
    const root = document.createElement("section");
    root.className = "activity elective";
    root.setAttribute("aria-labelledby", "ev-heading");
    const title = n === 8
      ? t("只查有沒有新 commit，會漏掉什麼？", "What slips through if you only check for a new commit?")
      : t("同一張圖，該啟動哪個 Skill？", "Same image. Which skill should start?");
    root.innerHTML = `<div class="activity-bar"><span>${n === 8 ? t("模擬驗收", "Test the checks") : t("分工練習", "Choose a skill")}</span>
      <button type="button" class="retry">↻ ${t("再試一次", "Retry")}</button></div>
      <h3 id="ev-heading">${title}</h3><div class="scene"></div>
      <div class="response" role="status" aria-live="polite" aria-atomic="true"></div>`;
    const scene = root.querySelector(".scene");
    const status = root.querySelector(".response");
    function report(text, tone = "") {
      status.className = "response " + tone;
      status.textContent = (tone === "correct" ? "✓ " : "") + text;
      root.classList.toggle("solved", tone === "correct");
    }
    function start() {
      if (!sessions.has(n)) sessions.set(n, {});
      const exercise = n === 8 ? receipt : handoff;
      exercise(scene, sessions.get(n), t, report);
    }
    root.querySelector(".retry").onclick = () => {
      sessions.delete(n);
      start();
      scene.querySelector("button").focus({preventScroll:true});
    };
    start();
    reader.querySelector(":scope > h2").before(root);
  }
  window.electiveActivities = {mount};
})();
