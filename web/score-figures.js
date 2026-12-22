// Miniatures for the revealed answers. Keep a reader’s metric across language switches.
(() => {
  "use strict";
  const choices = new Map();

  // Round 1 of labs/03-calibration/calibration-{round1,check}.json, in case order.
  const votes = [
    ["pass", "pass"], ["pass", "pass"],
    ["review", "return"], ["return", "review"]
  ];

  // Observed counts in evals/receipt/runs.json. Each conversation bundled A, B and C.
  const counts = { exact: [9, 9], separate: [0, 9] };

  // The invented pencil-and-paper exercise in lesson 05, separate from the saved runs.
  const practice = [[1, 0, 1], [1, 1, 1], [0, 1, 0]];
  const sum = values => values.reduce((n, v) => n + Number(v), 0);

  const glyph = {
    pass: "M4 10l4 4 8-9",
    hold: "M7 5v10M13 5v10",
    return: "M8 4L3 9l5 5M3 9h9q5 0 5 6",
    review: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M10 6v4l3 2",
    fail: "M5 5l10 10M5 15L15 5",
    mark: "M10 2v16M2 10h16M4.5 4.5l11 11M4.5 15.5l11-11"
  };
  function icon(key) {
    return `<svg class="sf-icon" aria-hidden="true" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph[key]}"/></svg>`;
  }
  function fraction(n, total) {
    return `<span class="sf-value">${n}<span>/${total}</span></span>`;
  }
  function outcome(n, total, label) {
    return `<div class="sf-score">${fraction(n, total)}<span>${label}</span></div>`;
  }

  function agreement(t, full) {
    const names = {
      pass: t("通過", "Pass"), hold: t("攔下", "Hold"),
      return: t("退回", "Return"), review: t("待確認", "Needs review")
    };
    const pairs = votes.map(pair => pair.map(v => full || v === "pass" ? v : "hold"));
    const matches = sum(pairs.map(([a, b]) => a === b));
    const token = v => `<span class="sf-vote sf-${v}">${icon(v)}</span>`;
    const legend = (full ? ["pass", "return", "review"] : ["pass", "hold"])
      .map(v => `<span>${token(v)}${names[v]}</span>`).join("");
    const label = t("判決一致", "Agreements");
    return {
      title: t("第一輪判決", "Round 1"),
      measures: [t("能不能用", "Pass or hold"), t("下一步怎麼做", "All three verdicts")],
      chart: `<div class="sf-panel">
        <div class="sf-votes">
          <div><span></span><span>Allen</span><span></span><span>AI</span></div>
          ${pairs.map(([a, b], i) => `<div class="${a === b ? "" : "sf-split"}">
            <span>0${i + 1}</span>${token(a)}<b>${a === b ? "=" : "≠"}</b>${token(b)}
          </div>`).join("")}
          <div class="sf-key">${legend}</div>
        </div>${outcome(matches, pairs.length, label)}
      </div>`,
      description: `${label} ${matches}/${pairs.length}. Allen / AI. ` +
        pairs.map(([a, b], i) => `${i + 1}. ${names[a]} / ${names[b]}`).join(". "),
      note: full
        ? t("第 3 題，Allen 想等數據，AI 要作者改寫。第 4 題剛好相反。", "In case 3, Allen wants evidence and the AI asks for a rewrite. In case 4, they swap.")
        : t("兩邊都沒讓第 3、4 題通過。點「下一步怎麼做」，看看他們想怎麼處理。", "Both held cases 3 and 4. Do they agree on the next step?")
    };
  }

  function baseline(t, separate) {
    const tally = separate ? counts.separate : counts.exact;
    const variants = [t("原版", "Baseline"), t("新版", "Candidate")];
    const measures = [t("標題與短雜湊", "Title + hash"), t("標題獨立一行", "Title on its own line")];
    const rounds = [1, 2, 3];
    return {
      title: t("兩版回報", "Saved reports"),
      measures,
      chart: `<div class="sf-rounds">
        <div class="sf-round-labels">${rounds.map(r => `<span>${t("第 " + r + " 輪", "R" + r)}</span>`).join("")}</div>
        ${tally.map((count, i) => `<div class="sf-version">
          <strong>${variants[i]}</strong>
          <div class="sf-round-group">${rounds.map(() => `<span class="sf-round">
            ${["A", "B", "C"].map(() => `<i class="${count === 9 ? "sf-lit" : ""}"></i>`).join("")}
          </span>`).join("")}</div>
          ${fraction(count, 9)}
        </div>`).join("")}
      </div>`,
      description: `${measures[separate]}. ${variants[0]} ${tally[0]}/9. ${variants[1]} ${tally[1]}/9.`,
      note: separate
        ? t("新版每次都把標題放在單獨一行。這是事後才發現的排版差異，沒算進分數。", "We spotted this layout change after scoring. It earned no points.")
        : t("每個點代表一份回覆。兩版都抄對了提交編號和完整標題，各答對 9 次。", "One dot per report. Both versions tied on the exact title and short hash.")
    };
  }

  function reliability(t, mode) {
    const measures = [t("至少一次", "At least once"), t("每次都對", "Every time"),
                      t("只看首次", "First try"), t("逐份算", "Each report")];
    const results = practice.map(row => [row.some(Boolean), row.every(Boolean), row[0], sum(row)][mode]);
    const total = mode === 3 ? 9 : 3;
    const label = mode === 3 ? t("合格回報", "Reports passed") : t("合格題數", "Cases passed");
    const notes = [
      t("A、B、C 各有至少一次答對，所以三題全過。再點「每次都對」看看。", "Each case has a good answer. Could you pick it out?"),
      t("只有 B 連續三次都通過。", "Only B passed three times in a row."),
      t("只算第一欄，C 第一次就失手。", "Read the first column. C missed on its first attempt."),
      t("三題各做三次，共九份答案。A 對兩次、B 對三次、C 對一次，合計答對六次。", "Count each report separately and the denominator goes from 3 to 9.")
    ];
    const keys = ["A", "B", "C"];
    return {
      title: t("練習資料", "Practice data"),
      measures,
      chart: `<div class="sf-panel">
        <div class="sf-matrix">
          <div class="sf-columns"><span></span><span>01</span><span>02</span><span>03</span><span></span></div>
          ${practice.map((row, i) => `<div class="sf-line ${mode !== 3 && results[i] ? "sf-in" : ""}">
            <strong>${keys[i]}</strong>
            ${row.map((passed, j) => `<span class="sf-vote sf-${passed ? "pass" : "fail"} ${mode === 2 && j ? "sf-ignored" : ""}">
              ${icon(passed ? "pass" : "fail")}</span>`).join("")}
            <b>${mode === 3 ? results[i] + "/3" : results[i] ? "+1" : "—"}</b>
          </div>`).join("")}
        </div>${outcome(sum(results), total, label)}
      </div>`,
      description: `${label} ${sum(results)}/${total}. ` + results.map((n, i) =>
        `${keys[i]} ${mode === 3 ? n + "/3" : n ? t("通過", "Pass") : t("未通過", "Fail")}`).join(". "),
      note: notes[mode]
    };
  }

  const renderers = {3: agreement, 4: baseline, 5: reliability};
  window.mountScoreFigure = (host, number, lang) => {
    const lesson = Number(number);
    const render = renderers[lesson];
    if (!render) return;
    const t = (zh, en) => lang === "en" ? en : zh;
    const initial = choices.get(lesson) || 0;
    const {title, measures} = render(t, initial);
    host.classList.add("score-figure");
    host.innerHTML = `<div class="sf-head">
      <strong>${title}</strong>
      <div class="sf-options" role="group" aria-label="${t("切換比較方式", "Choose a measure")}">
        ${measures.map(m => `<button type="button">${m}</button>`).join("")}
      </div>
    </div>
    <div class="sf-result" aria-live="polite" aria-atomic="true"></div>`;

    const buttons = host.querySelectorAll("button");
    const result = host.querySelector(".sf-result");
    function select(mode) {
      choices.set(lesson, mode);
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === mode)));
      const {chart, note, description} = render(t, mode);
      result.innerHTML = `<div class="sf-chart" role="img" aria-label="${description}">${chart}</div>
        <div class="sf-note">${icon("mark")}<span>${note}</span></div>`;
    }
    buttons.forEach((button, i) => button.addEventListener("click", () => select(i)));
    select(initial);
  };
})();
