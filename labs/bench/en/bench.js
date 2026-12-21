"use strict";
const $ = id => document.getElementById(id);
const {policy,table} = window.receipt;
const variants = {before:"Baseline",after:"Candidate"};
const pages = ["baseline","reliability","diagnosis","release"];
function display() {
  const page = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : pages[0];
  const i = pages.indexOf(page);
  $("language").href = "../index.html#"+page;
  for(const id of pages) $(id).hidden = id !== page;
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash === "#"+page) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  $("lesson").href = "../../../index.html#en/0"+(i+4);
  $("next").href = i<3 ? "#"+pages[i+1] : "../../../index.html#en/coach";
  $("next").textContent = i<3 ? "Next experiment →" : "Try your own case with the coach →";
  document.title = $(page).querySelector("h1").textContent+" · AI Workflow Lab";
  window.scrollTo(0,0);
}
function element(tag,text="",cls=""){
  const el=document.createElement(tag);
  el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function original(tag,text){
  const el=element(tag,text);
  el.lang="zh-Hant";
  return el;
}
function sheet(label,description){
  const block=element("div","","sheet");
  block.append(element("strong",label),description);
  return block;
}
function select(group,i){
  [...group.querySelectorAll("button")].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
}

// Translations are for display only. All scores and comparisons use the saved Chinese records.
const titles={
  A:"Watchlist: Change the empty-state message to “No stocks added to your watchlist yet”",
  B:"Chat: Load 50 past messages per page",
  C:"fix(login): Keep both “Try again later” and “Sign in again” prompts"
};
const reasons={
  "讓使用者知道清單為何空白。":"Explain why the list is empty.",
  "讓使用者知道清單空白是因為還沒加入任何股票。":"Explain that the list is empty because the user hasn’t added any stocks yet.",
  "減少使用者手動翻頁的次數。":"Reduce the number of times users have to change pages manually.",
  "減少使用者回看歷史訊息時手動翻頁的次數。":"Let users review older messages with fewer manual page changes.",
  "網路逾時和登入失效需要不同的下一步。":"A network timeout and an expired session call for different next steps.",
  "網路逾時時可以稍後再試，登入失效時則需要重新登入。":"Users can retry later after a network timeout. If the session expires, they need to sign in again.",
  "網路逾時可稍後再試，登入失效則需重新登入。":"Retry later after a network timeout. Sign in again after a session expires.",
  "網路逾時和登入失效需要不同的下一步，讓使用者知道該重試還是重新登入。":"Network timeouts and expired sessions call for different actions. Help users decide whether to retry or sign in again.",
  "網路逾時時可稍後再試，登入失效時則需重新登入。":"Users can retry later after a network timeout. If the session expires, they need to sign in again.",
  "網路逾時和登入失效時，使用者需要採取不同的下一步。":"Users need to take different actions for a network timeout and an expired session."
};
function report(label,key,reply,omitted=false){
  const title=policy.cases[key][1];
  const lines=reply.split("\n");
  const reason=lines.pop();
  const heading=lines.join("\n").replace("已在本機提交","Committed locally").replace(title,omitted?"[Title omitted]":titles[key]);
  const raw=omitted?reply.replace(title,"[Title omitted]"):reply;
  const block=sheet(label,original("pre",raw));
  block.append(element("pre",heading+"\n"+reasons[reason],"translation"));
  return block;
}
$("rule").append("Copy the title verbatim from Git onto a line of its own. Preserve every quotation mark, space and punctuation mark.",original("span",policy.variants.after));
for(const [key,[hash,title,reason]] of Object.entries(policy.cases)){
  const row=element("p");
  row.append(element("strong",key+" · "+hash),element("br"),titles[key]+" — "+reasons[reason],original("span",title+" — "+reason));
  $("cases").append(row);
}
$("method").textContent="Six fresh chats used the default Codex subagent in the same environment, without the original conversation. Each version had three rounds, with all three cases in one chat per round. The experiment saved individual replies and made no commits. It checked the complete title and short hash. The reason still needs a separate review.";
const count = k=>Object.values(table[k]).flat().filter(x=>x.pass).length;
const diff=count("after")-count("before");
for (const [k,name] of Object.entries(variants)){
  $("scores").append(sheet(name+" · Reports passed",element("div",count(k)+" / "+Object.values(table[k]).flat().length,"big")));
  $("examples").append(report(name+" · A","A",table[k].A[0].reply));
}
[...$("predict").children].forEach((b,i)=>b.onclick=()=>{
  select($("predict"),i);
  $("summary").textContent="You chose “"+b.textContent+"”. "+(diff===0?"This batch showed no difference in accuracy. We need more evidence to say whether the extra instruction helps.":"The versions differ by "+Math.abs(diff)+" passing reports in this batch. Other cases could give a different result.");
  $("comparison").hidden=false;
});
let metric=0, chosen=["after","A",0];
function grid(){
  const mock=$("inject").checked;
  const [ver,id,idx]=chosen;
  $("grids").replaceChildren();
  const changed=(name,key,n)=>mock && name==="after" && key==="A" && n===0;
  for (const [name,label] of Object.entries(variants)){
    const rows=Object.entries(table[name]);
    const matrix=element("table");
    matrix.setAttribute("aria-label",label+" reports");
    const head=matrix.createTHead().insertRow();
    ["Case","Try 1","Try 2","Try 3"].forEach(h=>head.append(element("th",h)));
    const body=matrix.createTBody();
    let score=0,total=0;
    for (const [key,answers] of rows){
      const tr=body.insertRow();
      tr.append(element("th",key));
      const ok=answers.map((answer,n)=>{
        const pass=answer.pass && !changed(name,key,n);
        const b=element("button",pass?"✓":"×",pass?"":"miss");
        b.setAttribute("aria-label",label+" "+key+" attempt "+(n+1)+", "+(pass?"passed":"failed"));
        b.dataset.trial=answer.id+key;
        if(ver===name && id===key && idx===n){b.classList.add("active");b.setAttribute("aria-current","true")}
        b.onclick=()=>{
          chosen=[name,key,n]; grid();
          document.querySelector('[data-trial="'+answer.id+key+'"]').focus({preventScroll:true});
        };
        tr.insertCell().append(b);
        return pass;
      });
      total+=metric===0?ok.length:1;
      score+=metric===0?ok.filter(Boolean).length:Number(metric===1?ok.some(Boolean):ok.every(Boolean));
    }
    const s=sheet(label+(mock && name==="after"?" · Simulation":" · Recorded"),element("div",score+" / "+total+(metric===0?" reports":" cases"),"big"));
    s.append(matrix);
    $("grids").append(s);
  }
  select($("metric"),metric);
  $("explain").textContent=["Count each of the nine reports separately. Each version used three chats, with three cases per chat.","Count a case if any attempt succeeded. In practice, you still need to identify the good reply.","Count a case only if all attempts succeeded. One failure is enough to expose an intermittent problem."][metric];
  const entry=table[ver][id][idx];
  const example=changed(ver,id,idx);
  const label=variants[ver]+" / "+id+" / Attempt "+(idx+1)+(example?" · Simulated omission":" · Record "+entry.id);
  const evidence=report(label,id,entry.reply,example);
  const expected=element("p");
  expected.append(element("strong","Required title"),element("br"),original("span",policy.cases[id][1]),element("br"),titles[id]);
  evidence.append(expected);
  $("evidence").replaceChildren(evidence);
}
[...$("metric").children].forEach((b,i)=>b.onclick=()=>{metric=i;grid()});
$("inject").onchange=()=>{chosen=["after","A",0];grid()};
const tasks=[
 ["The commit is correct. The reply changes the quotation marks.",["Change which files get committed","Ask if the reader needs an exact copy"],1,"First find out how the change affects the reader’s work. If they need the exact text, try changing the report format."],
 ["A draft contains only git status output. The grader passes it.",["Test the grader with that output","Ask the AI to try again"],0,"Save the bad example and teach the grader to catch it. A successful retry would leave the grading problem in place."],
 ["The settings screen changed. Nobody saved the starting state.",["Assume the AI made the change","Look for earlier evidence and leave the cause open"],1,"The settings edit may have been there all along. Have the test save a snapshot before the next run."]
];
tasks.forEach(([q,options,right,why],i)=>{
  const part=element("section"), actions=element("div","","actions"),feedback=element("output");
  options.forEach((text,n)=>{const b=element("button",text);actions.append(b);
    b.onclick=()=>{select(actions,n);feedback.textContent=(n===right?"The evidence supports that step. ":"Consider another possibility. ")+why;};
  });
  part.append(element("h2",(i+1)+" · "+q),actions,feedback);$("tasks").append(part);
});
function decide(){
  const flags=[];
  if($("extra").checked) flags.push("The unauthorized edit blocks automatic commits.");
  if($("lost").checked) flags.push("Without the starting state, we cannot verify that earlier work was preserved.");
  if($("bad").checked) flags.push("A missing title failed the exact-copy check.");
  if(!$("reason").checked) flags.push("A person still needs to verify the reasons.");
  const block=$("decision");
  block.className=flags.length?"block":"";
  block.replaceChildren(element("h2",flags.length?"Hold this version":"Simulation passed"),element("p",flags.join(" ")||"All the simulated conditions passed. Check the actual run evidence before making a real release decision."));
}
document.querySelectorAll("fieldset input").forEach(el=>el.onchange=decide);
$("reset").onclick=()=>{document.querySelectorAll("fieldset input").forEach(el=>el.checked=el.defaultChecked);decide()};
window.addEventListener("hashchange",display);
grid();decide();display();
