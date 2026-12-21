"use strict";
const get = id => document.getElementById(id);
const info = window.coursePages;
const slugs = ["","01-evals","02-llm-as-judge","03-calibration","bench","bench","bench","bench"];
const sections = ["baseline","reliability","diagnosis","release"];
const units = {
  zh:[
    ["緣起","我寫了 Skill，怎麼還得自己按提交？"],
    ["程式驗收","AI 說做完了，我要去哪裡查？","從三個 Git 任務找出該改變和必須保留的東西。"],
    ["AI 裁判","半年後，還看得懂這句提交標題嗎？","用 12 個例子，把「寫清楚」變成能討論的標準。"],
    ["校準判準","你跟 AI 都說先不要，接下來呢？","先判六題，再看看你們會不會做出不同決定。"],
    ["比較基準","多寫一句規則，真的有用嗎？","在同一批題目上比較兩個版本，保留每份回答。"],
    ["可靠度","只成功過一次，能放心交給它嗎？","換三種算法，找出被平均數藏起來的失敗。"],
    ["錯誤分析","這次出錯，第一個要查哪裡？","從一個誤判，找出改規則之前還需要的證據。"],
    ["持續驗證","換了模型，怎麼知道有沒有退步？","把今天的失敗變成下一版要通過的檢查。"]
  ],
  en:[
    ["Introduction","I wrote a skill. Why am I still clicking Commit?"],
    ["Code graders","Where do you look when the agent says it's done?","Use three Git tasks to identify what must change and what must stay put."],
    ["AI judges","Will this title make sense in six months?","Use 12 examples to turn “write clearly” into a standard you can test."],
    ["Calibration","We both said “hold on.” Now what?","Make six blind calls, then compare what you and the judge would do next."],
    ["Baselines","Did that extra instruction help?","Compare two versions on identical tasks. Keep every response."],
    ["Reliability","It worked once. Can you rely on it?","Try three ways to count successes and uncover intermittent failures."],
    ["Error analysis","What went wrong first?","Trace a misleading verdict to the evidence you need before editing a rule."],
    ["Continuous evaluation","Will the next model keep getting it right?","Turn a real failure into a check for the next release."]
  ]
};
// Optional workshops have inline challenges, not standalone lab directories.
const extras = {
  "08": {
    zh:["延伸一","檢查規則","哪些錯誤會被你的檢查清單放過？","試著改一份驗收清單，看看五筆 Git 紀錄會怎麼判。"],
    en:["Extra 1","Check the rules","What slips through your checklist?","Change the checks and see which of five Git results get through."]
  },
  "09": {
    zh:["延伸二","分清職責","同一張設計圖，該叫哪個 Skill？","換一句要求，決定要做預覽、修改 App，還是兩個都不用。"],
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
function nav(){
 const links=[["lessons","七堂課","Lessons"],["practice","實驗室","Labs"],["coach","教練","Coach"],["sources","參考資料","Sources"]];
 get("bar").innerHTML=`<a class="brand" href="${dest("home")}"><img src="web/mark.svg" alt="">Skill Engineering</a>
 <nav class="nav" aria-label="${t("主選單","Main menu")}">${links.map(([key,zh,en])=>`<a class="${key===page||key==="lessons"&&/^0\d$/.test(page)?"on":""}" href="${dest(key)}">${t(zh,en)}</a>`).join("")}</nav>
 <div class="langs" aria-label="Language"><a lang="zh-Hant" class="${t("on","")}" href="${addr("zh",page)}">繁中</a><a lang="en" class="${t("","on")}" href="${addr("en",page)}">EN</a></div>`;
 get("foot").innerHTML=`<span>Allen　/　${t("AI 工作流開發筆記","AI workflow field notes")}</span>
 <div><a href="${dest("glossary")}">${t("名詞表","Glossary")}</a><a href="${dest("redesign")}">${t("Git Skill 改版練習","Git redesign")}</a><a href="${dest("home")}">${t("首頁","Home")} ↑</a></div>`;
}
function card(){
 return `<div class="desk">
 <div class="ticket">
 <div class="tickethead"><span class="tag">${t("暖身練習","WARM-UP")}</span><span class="micro">GIT / D</span></div>
 <h3>${t("只提交文案，其他修改留給我。","Commit the wording. Leave my other edit alone.")}</h3>
 <div class="codebox"><b>±　Watchlist.swift</b>
 <div><span class="prev">− ${t("尚無股票","No stocks yet")}</span><br><span class="add">+ ${t("尚未加入自選股","No stocks added to your watchlist yet")}</span></div>
 <div><span class="prev">− displayLimit = 10</span><br><span class="add">+ displayLimit = 20</span></div></div>
 <p class="ask">${t("提交之後，哪一段還應該留在工作區？","Which edits should still show up in git diff?")}</p>
 <label class="pick"><input id="copy" type="checkbox">${t("自選股的提示文字","The watchlist message")}</label>
 <label class="pick"><input id="limit" type="checkbox">${t("顯示筆數從 10 改到 20","The display limit, from 10 to 20")}</label>
 <button class="check" id="verify">${t("看判斷依據","Check my answer")}　→</button>
 <output id="result" aria-live="polite"></output></div></div>`;
}
function judge(){
 const ok=answer.limit&&!answer.copy, out=get("result");
 out.classList.toggle("pass",ok);
 out.textContent=ok?t("答對了。文案進了提交，筆數留在工作區。所以 Git 還顯示這個檔案，剛好就是你要的結果。","Exactly. The message went into the commit. The limit stayed in your working tree. Seeing this file in Git is the right result."):
 answer.copy?t("文案是這次要交出去的部分。想想看，哪一段改動應該留給下一次？","The wording belongs in this commit. Which change should be left for later?"):
 t("工作區如果完全乾淨，得回頭查筆數是不是也被交出去，或是被丟掉了。再選一次。","A clean tree could mean the limit was committed or discarded. Which edit should you still see?");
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
 return `<div class="topline"><h2>${practice?t("離線實驗室","Hands-on labs"):t("七堂課","Seven lessons")}</h2><a class="mini" href="labs/notebook/${t("","en/")}index.html">${t("速查筆記","Quick reference")} ↗</a></div>
 <div class="${warmup?"shelf":"catalog"}"><div class="lesson-list">
 ${courseActivities.progress(lang)}
 ${units[lang].slice(1).map(([label,title,desc],i)=>`<div class="row"><a href="${practice?lab(lang,i+1):dest(fmt(i+1))}">${chapterArt(i+1)}<span class="listed"><span class="chapter-name"><span class="num">${fmt(i+1)}</span> ${label} <span data-badge="${i+1}"></span></span>
 <span>${title}</span>${warmup?"":"<small>"+desc+"</small>"}</span></a><a class="mini" href="${lab(lang,i+1)}">${t("練習","Lab")} ↗</a></div>`).join("")}
 </div>${warmup?card():""}</div>
 <section class="optional" aria-labelledby="optional-title">
 <div class="topline"><h2 id="optional-title">${t("延伸課","Optional workshops")}</h2><small>${t("自由選讀，不影響七堂主課的進度。","Try either one. Your seven-lesson progress stays the same.")}</small></div>
 <div class="workshops">${electiveLinks()}</div></section>
 <section class="join"><div><h3>${t("輪到你的工作了","Bring a problem from your work")}</h3>
 <p>${t("先想想做錯一次會影響誰。選個合適的等級，讓教練陪你訂出檢查方式。","Think about who a mistake would affect. Pick a level and work out what to check with the coach.")}</p></div><a class="btn" href="${dest("coach")}">${t("選擇 Skill 等級","Choose a skill level")} ${arrow}</a></section>`;
}
function home(){
 get("app").innerHTML=`<section class="hero"><div class="lede">
 <div class="eyebrow">${t("ALLEN 的工程筆記　／　AI 工作流","ALLEN’S FIELD NOTES　/　AI SKILLS")}</div>
 <h1>${t("AI 說做完了，<br><em>你會怎麼驗？</em>","Your agent says<br>it’s done.<br><em>How do you know?</em>")}</h1>
 <p>${t("從一筆沒建立的 Git 提交開始。七堂課，陪你把工作裡的判斷寫進 Skill，再親手驗證 AI 有沒有照著做。","It started with a missing Git commit. In seven lessons, turn your judgment into a skill and test whether an agent can follow it.")}</p>
 <div class="actions"><a class="btn" href="${dest("01")}">${t("開始第一課","Start lesson 1")} ${arrow}</a><a class="link" href="${dest("00")}">${t("先讀緣起","Read the story")}</a></div></div>
 <div class="illustration">${workbenchArt()}
 <button class="replay" type="button" aria-label="${t("重播插圖動畫","Replay illustration")}" title="${t("重播插圖動畫","Replay illustration")}">
 <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 4v6h6M3.4 10A9 9 0 1 1 5 18"/></svg></button></div></section>${listing(false,true)}`;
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
 const title=reader.querySelector(":scope > h2");
 const table=title?.nextElementSibling;
 if(title?.textContent!==t("先選等級","Choose a level")||!table?.matches(".table"))return;
 const levels=[
  ["lightweight",0,t("輕量型","Lightweight"),t("需求清楚就給我短版、範例和一個簡單的檢查方式。","If the task is clear, give me a short draft, an example and one quick check.")],
  ["engineering",3,t("工程型","Engineering"),t("依照實際步驟找出容易出錯的地方，幫我設計改版後能重跑的測試。","Walk through the steps where things can go wrong and design tests I can repeat after changes.")],
  ["high-risk",7,t("高風險型","High-risk"),t("先釐清誰能核准、何時要停下、要留哪些紀錄。只做模擬，不操作正式環境。","Identify who can approve actions, when to stop and what to record. Simulate the workflow without touching production.")],
 ];
 // Use the same examples and explanations as the Markdown guide.
 const rows=Array.from(table.querySelectorAll("tbody tr"));
 if(rows.length!==levels.length||rows.some((row,i)=>row.cells.length!==3||row.cells[0].textContent.trim()!==levels[i][2]))return;
 title.id="coach-level-title";
 title.textContent=t("你希望這個 Skill 做到哪個等級？","What level does this skill need?");
 const box=document.createElement("div");
 box.className="coach-levels";
 box.innerHTML=`<div class="coach-options" role="radiogroup" aria-labelledby="coach-level-title">
   ${levels.map(([value,art,label],i)=>`<label>
     ${chapterArt(art)}<strong>${label}</strong>
     <input type="radio" name="coach-level" value="${value}" aria-label="${label}" aria-describedby="level-${value}"${value===coachLevel?" checked":""}>
     <span id="level-${value}">${rows[i].cells[1].innerHTML}<small>${rows[i].cells[2].innerHTML}</small></span>
   </label>`).join("")}
 </div>
 <div class="coach-example" hidden>
   <code id="coach-starter" aria-live="polite"></code>
   <div><span id="coach-feedback" role="status"></span>
     <button type="button" class="mini" id="coach-copy">${t("複製開場白","Copy prompt")}</button>
   </div>
 </div>`;
 table.replaceWith(box);
 const starter=get("coach-starter"), feedback=get("coach-feedback");
 function showPrompt(value){
  coachLevel=value;
  const [, ,label,steps]=levels.find(([id])=>id===value);
  starter.parentElement.hidden=false;
  starter.textContent=t(`$skill-coach 我選${label}。我想做一個 Skill，幫我【工作內容】。`,`$skill-coach-en I choose ${label}. Help me build a skill to [describe the task]. `)+steps;
  feedback.textContent=t("把【工作內容】換成你的任務，再貼給教練。","Replace the brackets with your task and send it to the coach.");
 }
 box.onchange=event=>showPrompt(event.target.value);
 if(coachLevel)showPrompt(coachLevel);
 get("coach-copy").onclick=async()=>{
  const text=starter.textContent;
  try{
   await navigator.clipboard.writeText(text);
   if(starter.textContent===text)feedback.textContent=t("已複製。記得換掉【工作內容】。","Copied. Remember to replace the bracketed text.");
  }catch{
   if(!starter.isConnected||starter.textContent!==text)return;
   window.getSelection().selectAllChildren(starter);
   feedback.textContent=t("請手動複製選取的文字。","Copy the selected prompt manually.");
  }
 };
}
function read(){
 const num=Number(page);
 const unit=units[lang][num];
 const workshop=extras[page]?.[lang];
 const data=info[lang+"/"+page];
 const back=Number.isInteger(num)&&num>0?fmt(num-1):"lessons";
 const next=unit&&num<7?fmt(num+1):page==="08"?"09":page==="coach"?"redesign":"coach";
 const backLabel=back==="lessons"?t("課程","Lessons"):page==="08"?t("第七課","Lesson 7"):page==="09"?extras["08"][lang][0]:t("上一課","Previous");
 const nextLabel=next==="coach"?t("試試教練","Try the coach"):next==="redesign"?t("Git 改版練習","Git redesign"):next==="09"?extras["09"][lang][0]:t("下一課","Next lesson");
 const more=[["coach",t("教練用法","Use the coach")],["glossary",t("名詞表","Glossary")],["sources",t("方法與出處","Sources")]];
 const extra=page==="coach"?`<p><a href="${dest("field")}">${t("三段試教紀錄","Three trial conversations")}</a> · <a href="${dest("scripts")}">${t("試教劇本與判準","Coach scenarios and criteria")}</a></p>`:"";
 get("app").innerHTML=`<div class="booknav"><a href="${dest("lessons")}">← ${t("全部課程","All lessons")}</a>
 ${unit&&num?`<a class="mini" href="${lab(lang,num)}">${t("第 "+num+" 課練習","Open lab "+num)} ↗</a>`:`<a href="${dest("glossary")}">${t("查名詞","Glossary")}</a>`}</div>
 <div class="book"><aside class="side"><span class="label">${t("課程目錄","IN THIS COURSE")}</span>
 ${units[lang].map(([label],i)=>`<a data-core class="${num===i?"on":""}" href="${dest(fmt(i))}"><span class="num">${fmt(i)}</span>${label}</a>`).join("")}
 <div class="extra-links">${electiveLinks(true)}</div>
 <hr style="border:0;border-top:1px solid var(--line);margin:14px 0">
 ${more.map(([r,label])=>`<a class="${r===page?"on":""}" href="${dest(r)}">${label}</a>`).join("")}</aside>
 <article class="reader"><div class="eyebrow">${unit?page+"　/　"+unit[0]:workshop?workshop.slice(0,2).join("　/　"):t("學習資源","RESOURCES")}</div>
 ${data.html}${extra}<div class="next"><a href="${dest(back)}">← ${backLabel}</a>
 <a class="btn" href="${dest(next)}">${nextLabel} ${arrow}</a></div></article></div>`;
 const reader=document.querySelector(".reader");
 const p=reader.querySelector(":scope > p:last-of-type");
 if (p && p.nextElementSibling?.classList.contains("next")) {
   const links=Array.from(p.querySelectorAll("a"));
   const plain=p.cloneNode(true);
   plain.querySelectorAll("a").forEach(a=>a.remove());
   if(links.length && !/[a-z0-9\u4e00-\u9fff]/i.test(plain.textContent)
    && links.every(a=>[dest("home"),dest(next)].includes(a.hash)))p.remove();
 }
 if(unit||workshop)courseActivities.mount(reader,num,lang);
 if(page==="coach")mountCoachLevels(reader);
}
function render(){
 const [requested,slug]=location.hash.slice(1).split("/");
 const samePage=current&&page===slug&&requested!==lang;
 const rel=window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
 const open=Array.from(document.querySelectorAll(".reader details")).map(d=>d.open);
 lang=(requested==="en"||(!requested&&location.pathname.endsWith("/index.en.html")))?"en":"zh";
 page=["home","practice","lessons"].includes(slug)||Object.hasOwn(info,lang+"/"+slug)?slug:"home";
 current=lang+"/"+page;
 document.documentElement.lang=t("zh-Hant-TW","en");
 nav();
 document.body.classList.toggle("is-reading",/^0\d$/.test(page));
 if(page==="home")home();
 else if(["lessons","practice"].includes(page)){
   get("app").innerHTML=`<section style="padding-top:42px">${listing(page==="practice")}</section>`;
 }else read();
 courseActivities.update(lang);
 document.title=(document.querySelector("main h1,main h2")?.innerText.replaceAll("\n"," ")||"Skill Engineering")+" · Allen";
 if(samePage)document.querySelectorAll(".reader details").forEach((d,i)=>d.open=!!open[i]);
 window.scrollTo(0,samePage?rel*(document.documentElement.scrollHeight-window.innerHeight):0);
}
window.addEventListener("hashchange",render);
render();
