// Lesson navigation is local to the mounted article. Its buttons never change the route.
(() => {
  "use strict";

  function progress() {
    const bar = document.querySelector(".reading-progress");
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
    bar.style.setProperty("--read", fraction);
    bar.setAttribute("aria-valuenow", Math.round(fraction * 100));
  }
  function measure() {
    document.querySelectorAll(".reading-table").forEach(box => {
      const overflow = box.clientWidth && box.scrollWidth > box.clientWidth + 1;
      box.classList.toggle("swipe", !!overflow);
      box.tabIndex = overflow ? 0 : -1;
    });
    progress();
  }

  // These listeners work across route changes without retaining the previous article.
  window.addEventListener("scroll", progress, {passive:true});
  window.addEventListener("resize", measure);
  new ResizeObserver(measure).observe(document.body);
  function dismissOutside(event) {
    const open = document.querySelector('.reading-jump [aria-expanded="true"]');
    if (open && !open.parentElement.contains(event.target)) open.click();
  }
  document.addEventListener("pointerdown", dismissOutside);
  document.addEventListener("focusin", dismissOutside);

  function mount(reader, lang) {
    const nav = reader.closest(".book").previousElementSibling;
    const t = (zh, en) => lang === "en" ? en : zh;
    const menu = document.createElement("div");
    menu.className = "reading-jump";
    menu.innerHTML = `
      <button type="button" aria-controls="chapter-sections" aria-expanded="false">
        <svg width="17" height="17" aria-hidden="true" viewBox="0 0 18 18">
          <path d="M2 4h1m3 0h10M2 9h1m3 0h10M2 14h1m3 0h10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
        ${t("本課段落","Sections")}
      </button>
      <div id="chapter-sections" hidden></div>
      <div class="reading-progress" role="progressbar" aria-label="${t("閱讀進度","Reading progress")}"></div>`;
    nav.insertBefore(menu, nav.lastElementChild);
    const [toggle, panel] = menu.children;
    // A challenge replaces its DOM node on retry. Resolve the current targets as needed.
    const sections = () => Array.from(reader.querySelectorAll(":scope > h1, :scope > h2, :scope > .activity, :scope > .full-lesson > h2"));
    const buttons = [];

    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        const items = sections();
        const section = items.filter(el => !el.closest("details:not([open])") && el.getBoundingClientRect().top <= nav.offsetHeight + 28).pop() || items[0];
        buttons.forEach((button, i) => {
          if (items[i] === section) button.setAttribute("aria-current", "location");
          else button.removeAttribute("aria-current");
        });
      }
    }
    for (const [index, item] of sections().entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = item.matches("h1") ? t("本課開頭","Lesson start")
        : item.matches(".activity") ? t("隨堂挑戰","Try the challenge") : item.textContent;
      button.onclick = () => {
        setOpen(false);
        const target = sections()[index];
        const walkthrough = target.closest("details.full-lesson");
        if (walkthrough) walkthrough.open = true;
        target.tabIndex = -1;
        target.focus({preventScroll:true});
        window.scrollTo(0, index === 0 ? 0 : window.scrollY + target.getBoundingClientRect().top - nav.offsetHeight - 12);
      };
      buttons.push(button);
      panel.append(button);
    }
    toggle.onclick = () => {
      if (panel.hidden) toggle.focus({preventScroll:true});
      setOpen(panel.hidden);
    };
    menu.onkeydown = event => {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
        toggle.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (panel.hidden) setOpen(true);
        const i = buttons.indexOf(event.target);
        const next = event.key === "ArrowDown" ? i + 1 : (i < 0 ? -1 : i - 1);
        buttons[(next + buttons.length) % buttons.length].focus();
      }
    };

    for (const box of reader.querySelectorAll(".table")) {
      if (box.closest(".activity, .score-figure")) continue;
      const table = box.querySelector("table");
      box.classList.add("reading-table");
      const checks = [...table.querySelectorAll("tbody td:not(:first-child)")];
      if (table.rows[0].cells.length <= 2 || (checks.length && checks.every(td => /^[✓×]$/.test(td.textContent.trim())))) {
        box.classList.add("compact");
      }
      box.dataset.cue = t("左右滑動看完整表格","Scroll sideways for the full table");
    }
    measure();
  }

  window.readingTools = {mount};
})();
