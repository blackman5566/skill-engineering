"use strict";
const get = id => document.getElementById(id);
const info = window.coursePages;
const slugs = ["","01-evals","02-llm-as-judge","03-calibration","bench","bench","bench","bench"];
const sections = ["baseline","reliability","diagnosis","release"];
const units = {
  zh:[
    ["導讀","只寫好提交訊息，算做完了嗎？"],
    ["檢查結果","AI 說提交了，為什麼 Git 還顯示有修改？","同一個檔案改了兩處，只想提交一處。打開 Git，看看另一處還在不在。"],
    ["AI 審標題","「修正問題」這個標題，半年後你看得懂嗎？","拿 12 個標題練習，分辨哪些寫得太含糊，哪些多說了沒證據的效果。"],
    ["比對判斷","標題沒通過，該改字還是補證據？","你想等測試數據，AI 卻叫作者重寫。用六道題找出你們的標準差在哪。"],
    ["比較新舊版","加一句「照抄標題」，AI 就會少抄錯嗎？","讓新舊兩版回答同一批題目，看看標題的字和標點有沒有變。"],
    ["測穩定度","三次裡有兩次做對，你敢讓 AI 自動提交嗎？","草稿可以挑一份來用。提交時只要有一次多交了檔案，就得有人處理。"],
    ["找出原因","Git 裡的標題是對的，哪一步改了引號？","對照 Git 紀錄、AI 的回覆和檢查結果，找出差異最早出現在哪裡。"],
    ["改版後重測","換了模型，怎麼知道老問題有沒有再出現？","把「多提交了設定頁」寫成測試。下次改版時再跑一次。"]
  ],
  en:[
    ["Introduction","The commit message is ready. Is the job done?"],
    ["Check the result","Why does Git still show changes after a commit?","One file has two edits. Check whether the agent committed the right one and left the other alone."],
    ["Review titles","Will “Fix issue” make sense in six months?","Review 12 titles. Spot vague wording and claims that go beyond the evidence."],
    ["Compare decisions","You both said “hold on.” Do you agree on what happens next?","You want test results. The judge wants a rewrite. Compare six decisions to find out where your standards differ."],
    ["Compare versions","Does asking for an exact copy help?","Give both versions the same titles. Check every word and punctuation mark against Git."],
    ["Reliability","Would you trust two good commits out of three?","You can pick the best draft. A single commit that includes an extra file can still cost you time."],
    ["Trace an error","The title in Git is right. Where did the quotes change?","Compare the commit, the reply and the check to see where they first differ."],
    ["Test again","Will the same mistake return with a new model?","Turn an accidental settings commit into a test to run before the next release."]
  ]
};
// Optional workshops have inline challenges, not standalone lab directories.
const extras = {
  "08": {
    zh:["延伸一","檢查規則","檔名都對，怎麼還是多交了一段程式？","打開兩個檢查開關，看看哪幾筆提交有問題。"],
    en:["Extra 1","Check the rules","Right file, wrong change?","Turn on two checks and see which of five commits pass."]
  },
  "09": {
    zh:["延伸二","分清職責","同一張登入頁設計圖，該讓哪個 Skill 處理？","讀四種說法，判斷該做預覽、直接改 App，還是先別動手。"],
    en:["Extra 2","Choose a skill","One design, two skills. Who takes the job?","Change the request. Should the agent make a preview, edit the app or do neither?"]
  }
};
const fmt=n=>String(n).padStart(2,"0");
const addr=(lang,page)=>"#"+lang+"/"+page;
const lab=(lang,n)=>"labs/"+slugs[n]+"/"+(lang==="en"?"en/":"")+"index.html"+(n>=4?"#"+sections[n-4]:"");
const arrow='<span class="arr" aria-hidden="true">→</span>';
let current, lang, page, answer={copy:false,limit:false,reveal:false};
const t=(zh,en)=>lang==="en"?en:zh;
const dest=id=>addr(lang,id);
// One set of choices for the course, the practice pages and the coach.
function levels(){
 return [
  ["lightweight",0,t("輕量型","Lightweight"),
   t("幫我寫提交訊息，我自己檢查","Draft a message for me to review"),
   t("如果需求已經清楚，請直接給我一份簡短的 Skill 草稿、一個範例和一個檢查方法。","If the task is clear, give me a short draft, an example and one quick check.")],
  ["engineering",3,t("工程型","Engineering"),
   t("團隊每天都要提交，怕多交一段","Check every team commit for extra edits"),
   t("依照實際步驟找出容易出錯的地方，幫我設計改版後能重跑的測試。","Walk through the steps where things can go wrong and design tests I can repeat after changes.")],
  ["high-risk",7,t("高風險型","High-risk"),
   t("正式發版前，擋下沒核准的版本","Block a release without approval"),
   t("先釐清誰能核准、何時要停下、要留哪些紀錄。只做模擬，不操作正式環境。","Identify who can approve actions, when to stop and what to record. Simulate the workflow without touching production.")]
 ];
}
function pathLinks(){
 return `<nav class="paths" aria-label="${t("挑一個例子試試","Choose one example")}">
  ${levels().map(([id,,label,job])=>`<a href="${dest(id)}"><strong>${label}</strong><span>${job}</span>${arrow}</a>`).join("")}
 </nav>`;
}
function coachModes(){
 const modes=[
  ["coach", t("從零建立 Skill","Build a skill"),"M4 20l4-1L20 7l-3-3L5 16z M14 7l3 3"],
  ["review", t("健檢既有 Skill","Review a skill"),"M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M7.5 10.5l2 2 4-4"]
 ];
 return `<nav class="coach-modes" aria-label="Skill Coach">${modes.map(([id,label,icon])=>
  `<a href="${dest(id)}"${page===id?' aria-current="page"':""}>
   <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icon}"/></svg>${label}</a>`
 ).join("")}</nav>`;
}
function nav(){
 const links=[["lessons","課程","Lessons"],["practice","實驗室","Labs"],["coach","教練","Coach"],["sources","參考資料","Sources"]];
 const section=page==="review"?"coach":/^0\d$/.test(page)||levels().some(([id])=>id===page)?"lessons":page;
 get("bar").innerHTML=`<a class="brand" href="${dest("home")}"><img src="web/mark.svg" alt="">Skill Engineering</a>
 <nav class="nav" aria-label="${t("主選單","Main menu")}">${links.map(([key,zh,en])=>`<a class="${key===section?"on":""}" href="${dest(key)}">${t(zh,en)}</a>`).join("")}</nav>
 <div class="langs" aria-label="Language"><a lang="zh-Hant" class="${t("on","")}" href="${addr("zh",page)}">繁中</a><a lang="en" class="${t("","on")}" href="${addr("en",page)}">EN</a></div>`;
 get("foot").innerHTML=`<span>Allen　/　${t("AI 工作流開發筆記","AI workflow field notes")}</span>
 <div><a href="${dest("glossary")}">${t("名詞表","Glossary")}</a><a href="${dest("redesign")}">${t("Git Skill 改版練習","Git redesign")}</a><a href="${dest("home")}">${t("首頁","Home")} ↑</a></div>`;
}
function card(){
 return `<div class="desk">
 <div class="ticket">
 <div class="tickethead"><span class="tag">${t("暖身練習","WARM-UP")}</span><span class="micro">${t("自選股","WATCHLIST")}</span></div>
 <h3>${t("「只幫我提交提示文字。」","“Just commit the new message.”")}</h3>
 <div class="codebox"><b>±　Watchlist.swift</b>
 <div><span class="prev">− ${t("尚無股票","No stocks yet")}</span><br><span class="add">+ ${t("尚未加入自選股","No stocks added to your watchlist yet")}</span></div>
 <div><span class="prev">− displayLimit = 10</span><br><span class="add">+ displayLimit = 20</span></div></div>
 <p class="ask">${t("同一個檔案改了兩處。提交後，哪一處應該還在「未暫存」清單裡？","One file has two edits. Which should still appear under unstaged changes after the commit?")}</p>
 <label class="pick"><input id="copy" type="checkbox">${t("自選股的提示文字","The watchlist message")}</label>
 <label class="pick"><input id="limit" type="checkbox">${t("顯示筆數從 10 改到 20","The display limit, from 10 to 20")}</label>
 <button class="check" id="verify">${t("核對答案","Check my answer")}　→</button>
 <output id="result" aria-live="polite"></output></div></div>`;
}
function judge(){
 const ok=answer.limit&&!answer.copy, out=get("result");
 out.classList.toggle("pass",ok);
 out.textContent=ok?t("答對了！這次只提交提示文字。筆數從 10 改成 20 還沒提交，所以 Git 仍會列出這個檔案。","Exactly. The message went into the commit. The limit stayed in your working tree. Seeing this file in Git is the right result."):
 answer.copy?t("提示文字這次就要提交。再看另一處修改，哪一項要留到下次？","The wording belongs in this commit. Which change should be left for later?"):
 t("還沒選答案。提示文字這次要提交，另一處改動要留著。你會勾哪一項？","Pick the edit that should stay behind when you commit the new message.");
 answer.reveal=true;
}
function electiveLinks(sidebar=false){
 return Object.entries(extras).map(([id,labels])=>{
  const [tag,label,title,description]=labels[lang];
  if(sidebar)return `<a class="extra-link ${id===page?"on":""}" ${id===page?'aria-current="page"':""} href="${dest(id)}"><span class="num">${tag}</span>${label}</a>`;
  return `<a class="workshop" href="${dest(id)}">
    ${chapterArt(id)}
    <span><span class="tag">${tag}　/　${label}</span><strong>${title}</strong>
    <small>${description}</small></span>${arrow}</a>`;
 }).join("");
}
function listing(practice=false, warmup=false){
 return `<div class="topline"><h2>${practice?t("離線實驗室","Hands-on labs"):t("工程型選讀","Engineering lessons")}</h2><a class="mini" href="labs/notebook/${t("","en/")}index.html">${t("速查筆記","Quick reference")} ↗</a></div>
 <div class="${warmup?"shelf":"catalog"}"><div class="lesson-list">
 ${courseActivities.progress(lang)}
 ${units[lang].slice(1).map(([label,title,desc],i)=>`<div class="row"><a href="${practice?lab(lang,i+1):dest(fmt(i+1))}">${chapterArt(i+1)}<span class="listed"><span class="chapter-name"><span class="num">${fmt(i+1)}</span> ${label} <span data-badge="${i+1}"></span></span>
 <span>${title}</span>${warmup?"":"<small>"+desc+"</small>"}</span></a><a class="mini" href="${lab(lang,i+1)}">${t("練習","Lab")} ↗</a></div>`).join("")}
 </div>${warmup?card():""}</div>
 <section class="optional" aria-labelledby="optional-title">
 <div class="topline"><h2 id="optional-title">${t("延伸課","Optional workshops")}</h2><small>${t("挑你想試的練習，進度分開算。","Try either one. Your seven-lesson progress stays the same.")}</small></div>
 <div class="workshops">${electiveLinks()}</div></section>
 <section class="join"><div><h3>${t("換成你的工作試試","Try it with your own work")}</h3>
 <p>${t("請教練帶你寫第一版，或拿現有規則檢查哪裡會出錯。","Ask the coach for a first draft or check where an existing skill could go wrong.")}</p></div>${coachModes()}</section>`;
}
function home(){
 get("app").innerHTML=`<section class="hero"><div class="lede">
 <div class="eyebrow">${t("ALLEN 的工程筆記　／　AI 工作流","ALLEN’S FIELD NOTES　/　AI SKILLS")}</div>
 <h1>${t("你想讓 AI<br><em>幫到哪一步？</em>","What should<br><em>AI do for you?</em>")}</h1>
 <p>${t("把你平常做事的方法寫下來，讓 AI 下次照著做，這就是 Skill。請教練帶你寫第一版，或檢查現有規則哪裡會出錯。","A skill tells AI how you like a job done. Ask the coach to help you write one or check where your current instructions could go wrong.")}</p>
 ${coachModes()}
 <h2 class="practice-label">${t("想先練習？挑一個例子就好","Prefer an example? Pick one exercise")}</h2>
 ${pathLinks()}</div>
 <div class="illustration">${workbenchArt()}
 <button class="replay" type="button" aria-label="${t("重播插圖動畫","Replay illustration")}" title="${t("重播插圖動畫","Replay illustration")}">
 <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 4v6h6M3.4 10A9 9 0 1 1 5 18"/></svg></button></div></section>
 <details class="library"><summary>${t("想自己設計測試？挑一堂課看","Want to design tests? Browse the lessons")}</summary>${listing(false,true)}</details>`;
 const stage=document.querySelector(".illustration");
 if(matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches){
  stage.onpointermove=event=>{
   const box=stage.getBoundingClientRect();
   stage.style.setProperty("--dx",((event.clientX-box.left)/box.width-.5)*42+"px");
   stage.style.setProperty("--dy",((event.clientY-box.top)/box.height-.5)*36+"px");
  };
  stage.onpointerleave=()=>{stage.style.removeProperty("--dx");stage.style.removeProperty("--dy")};
 }
 document.querySelector(".replay").onclick=()=>{
  document.querySelector(".machine").outerHTML=workbenchArt();
 };
 for(const key of ["copy","limit"]){
  get(key).checked=answer[key];get(key).onchange=ev=>{answer[key]=ev.target.checked;answer.reveal=false;get("result").textContent="";get("result").classList.remove("pass")};
 }
 get("verify").onclick=judge;
 if(answer.reveal)judge();
}
// Keep the choice across language switches, without saving it or changing course progress.
let coachLevel;
function mountCoachLevels(reader){
 const review=page==="review";
 const title=reader.querySelector(":scope > h2");
 const table=title?.nextElementSibling;
 if(title?.textContent!==t("先選等級","Choose a level")||!table?.matches(".table"))return;
 const choices=levels();
 // Use the same examples and explanations as the Markdown guide.
 const rows=Array.from(table.querySelectorAll("tbody tr"));
 if(rows.length!==choices.length||rows.some((row,i)=>row.cells.length!==3||row.cells[0].textContent.trim()!==choices[i][2]))return;
 // The review page also works as a plain Markdown template without JavaScript.
 const template=review?reader.querySelector(":scope > .table + p + pre"):null;
 const reviewPrompt=template?.textContent.trim();
 if(review&&!reviewPrompt)return;
 title.id="coach-level-title";
 title.textContent=review?t("這次想檢查什麼？","What would you like to check?"):t("你希望這個 Skill 做到哪個等級？","What level does this skill need?");
 if(template){
  template.previousElementSibling.remove();
  template.remove();
 }
 const box=document.createElement("div");
 box.className="coach-levels";
 box.innerHTML=`<div class="coach-options" role="radiogroup" aria-labelledby="coach-level-title">
   ${choices.map(([value,art,label],i)=>`<label>
     ${chapterArt(art)}<strong>${label}</strong>
     <input type="radio" name="coach-level" value="${value}" aria-label="${label}" aria-describedby="level-${value}"${value===coachLevel?" checked":""}>
     <span id="level-${value}">${rows[i].cells[1].innerHTML}<small>${rows[i].cells[2].innerHTML}</small></span>
   </label>`).join("")}
 </div>
 <div class="coach-example" hidden>
   <code id="coach-starter" aria-live="polite"></code>
   <div><span id="coach-feedback" role="status"></span>
     <button type="button" class="mini" id="coach-copy">${review?t("複製健檢開場白","Copy review prompt"):t("複製開場白","Copy prompt")}</button>
   </div>
 </div>`;
 table.replaceWith(box);
 const starter=get("coach-starter"), feedback=get("coach-feedback");
 function showPrompt(value){
  coachLevel=value;
  const i=choices.findIndex(([id])=>id===value);
  const [,,label,,steps]=choices[i];
  starter.parentElement.hidden=false;
  if(review){
   starter.textContent=reviewPrompt.replace(t("【等級】","[level]"),label)
    .replace(t("【檢查重點】","[review focus]"),rows[i].cells[2].textContent.trim());
   feedback.textContent=t("貼給教練時，記得附上要健檢的 SKILL.md。","Include the SKILL.md you want reviewed.");
   return;
  }
  starter.textContent=t(`$skill-coach 我選${label}。我想做一個 Skill，幫我【工作內容】。`,`$skill-coach-en I choose ${label}. Help me build a skill to [describe the task]. `)+steps;
  feedback.textContent=t("把【工作內容】換成你的任務，再貼給教練。","Replace the brackets with your task and send it to the coach.");
 }
 box.onchange=event=>showPrompt(event.target.value);
 if(coachLevel)showPrompt(coachLevel);
 copyText(get("coach-copy"),starter,feedback,review?t("已複製。請連同 SKILL.md 一起貼給教練。","Copied. Send it with your SKILL.md."):t("已複製。記得換掉【工作內容】。","Copied. Remember to replace the bracketed text."));
}
function copyText(button,source,feedback,success){
 button.onclick=async()=>{
  const text=source.textContent.trim();
  try{
   await navigator.clipboard.writeText(text);
   if(source.textContent.trim()===text)feedback.textContent=success;
  }catch{
   if(!source.isConnected||source.textContent.trim()!==text)return;
   window.getSelection().selectAllChildren(source);
   feedback.textContent=t("請手動複製選取的文字。","Copy the selected text manually.");
  }
 };
}
function readPath(){
 const [,art,label]=levels().find(([id])=>id===page);
 get("app").innerHTML=`<article class="reader path-reader">
  <div class="eyebrow"><a href="${dest("home")}">← ${t("換個練習","Choose a different task")}</a>　/　${label}</div>
  <div class="chapter-drawing">${chapterArt(art)}</div>
  ${info[lang+"/"+page].html}
  <div class="next"><a href="${dest("home")}">← ${t("回首頁","Home")}</a>
   <a class="btn" href="${dest("coach")}">${t("用教練做自己的 Skill","Try your own task with the coach")} ${arrow}</a></div>
 </article>`;
 const reader=document.querySelector(".path-reader");
 reader.querySelector(".next .btn").onclick=()=>{coachLevel=page};
 if(page==="lightweight"){
  const example=reader.querySelector("pre");
  example.insertAdjacentHTML("beforebegin",`<div class="copy-line">
   <span id="copy-result" role="status"></span>
   <button class="mini" type="button" id="copy-example">${t("複製規則和範例","Copy rules and example")}</button></div>`);
  copyText(get("copy-example"),example,get("copy-result"),t("複製好了，貼到新對話試試。","Copied. Try it in a new chat."));
 }
 if(page==="high-risk"){
  // Let readers decide before showing each answer. The Markdown has both columns.
  const table=reader.querySelector(".table");
  table.previousElementSibling.textContent=t("先看第一列。接下來每次只換一個條件，想想該不該放行，再點開看答案。","Start with the first row. Change one condition at a time. Would you allow the release? Reveal each decision to check.");
  for(const cell of table.querySelectorAll("tbody tr:not(:first-child) td:last-child")){
   const answer=document.createElement("details");
   const summary=document.createElement("summary");
   summary.textContent=t("看答案","Reveal");
   answer.append(summary,...cell.childNodes);
   cell.append(answer);
  }
 }
}
function read(){
 const num=Number(page);
 const unit=units[lang][num];
 const workshop=extras[page]?.[lang];
 const data=info[lang+"/"+page];
 const back=Number.isInteger(num)&&num>0?fmt(num-1):"lessons";
 const next=page==="00"?"lightweight":unit&&num<7?fmt(num+1):page==="08"?"09":page==="coach"?"redesign":"coach";
 const backLabel=back==="lessons"?t("課程","Lessons"):page==="08"?t("第七課","Lesson 7"):page==="09"?extras["08"][lang][0]:t("上一課","Previous");
 const nextLabel=next==="lightweight"?t("試寫一份草稿","Try a draft"):next==="coach"?t("試試教練","Try the coach"):next==="redesign"?t("Git 改版練習","Git redesign"):next==="09"?extras["09"][lang][0]:t("選讀下一課","Next lesson");
 const more=[["coach",t("從零建立 Skill","Build a skill")],["review",t("健檢既有 Skill","Review a skill")],["glossary",t("名詞表","Glossary")],["sources",t("方法與出處","Sources")]];
 const extra=page==="coach"?`<p><a href="${dest("field")}">${t("三段試教紀錄","Three trial conversations")}</a> · <a href="${dest("scripts")}">${t("教練怎麼測、怎樣算通過","Coach scenarios and criteria")}</a></p>`:"";
 get("app").innerHTML=`<div class="booknav"><a href="${dest("lessons")}">← ${t("全部課程","All lessons")}</a>
 ${unit&&num?`<a class="mini" href="${lab(lang,num)}">${t("第 "+num+" 課練習","Open lab "+num)} ↗</a>`:`<a href="${dest("glossary")}">${t("查名詞","Glossary")}</a>`}</div>
 <div class="book"><aside class="side"><span class="label">${t("課程目錄","IN THIS COURSE")}</span>
 ${units[lang].map(([label],i)=>`<a data-core class="${num===i?"on":""}" href="${dest(fmt(i))}"><span class="num">${fmt(i)}</span>${label}</a>`).join("")}
 <div class="extra-links">${electiveLinks(true)}</div>
 <hr style="border:0;border-top:1px solid var(--line);margin:14px 0">
 ${more.map(([r,label])=>`<a class="${r===page?"on":""}" href="${dest(r)}">${label}</a>`).join("")}</aside>
 <article class="reader">${page==="coach"||page==="review"?coachModes():`<div class="eyebrow">${unit?page+"　/　"+unit[0]:workshop?workshop.slice(0,2).join("　/　"):t("學習資源","RESOURCES")}</div>`}
 ${data.html}${extra}<div class="next"><a href="${dest(back)}">← ${backLabel}</a>
 <a class="btn" href="${dest(next)}">${nextLabel} ${arrow}</a></div></article></div>`;
 const reader=document.querySelector(".reader");
 const walkthrough=reader.querySelector(":scope > details");
 const p=(num>0?walkthrough:reader)?.querySelector(":scope > p:last-of-type");
 if (p && (p.nextElementSibling?.classList.contains("next")||!p.nextElementSibling)) {
   const links=Array.from(p.querySelectorAll("a"));
   const plain=p.cloneNode(true);
   plain.querySelectorAll("a").forEach(a=>a.remove());
   if(links.length && !/[a-z0-9\u4e00-\u9fff]/i.test(plain.textContent)
    && links.every(a=>[dest("home"),dest(next)].includes(a.hash)))p.remove();
 }
 if(unit||workshop)courseActivities.mount(reader,num,lang);
 if(page==="coach"||page==="review")mountCoachLevels(reader);
}
function render(){
 const [requested,slug]=location.hash.slice(1).split("/");
 const samePage=current&&page===slug&&requested!==lang;
 const rel=window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
 const open=Array.from(document.querySelectorAll("#app details")).map(d=>d.open);
 lang=(requested==="en"||(!requested&&location.pathname.endsWith("/index.en.html")))?"en":"zh";
 page=["home","practice","lessons"].includes(slug)||Object.hasOwn(info,lang+"/"+slug)?slug:"home";
 current=lang+"/"+page;
 document.documentElement.lang=t("zh-Hant-TW","en");
 nav();
 document.body.classList.toggle("is-reading",/^0\d$/.test(page));
 if(page==="home")home();
 else if(levels().some(([id])=>id===page))readPath();
 else if(["lessons","practice"].includes(page)){
   get("app").innerHTML=`<section class="catalog-start">${page==="lessons"?`<h1>${t("今天想做哪件事？","What do you want to do today?")}</h1>
    <p>${t("挑一個練習就好。下面的七堂課和兩堂延伸課，有需要再看。","Pick one exercise. The seven lessons and two workshops below are optional.")}
    <a href="${dest("00")}">${t("先看我的經驗","Read the story")}</a></p>${pathLinks()}`:""}${listing(page==="practice")}</section>`;
 }else read();
 courseActivities.update(lang);
 document.title=(document.querySelector("main h1,main h2")?.innerText.replaceAll("\n"," ")||"Skill Engineering")+" · Allen";
 if(samePage)document.querySelectorAll("#app details").forEach((d,i)=>d.open=!!open[i]);
 window.scrollTo(0,samePage?rel*(document.documentElement.scrollHeight-window.innerHeight):0);
}
window.addEventListener("hashchange",render);
render();
