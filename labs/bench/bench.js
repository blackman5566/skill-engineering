"use strict";
const $ = id => document.getElementById(id);
const {policy,table,method} = window.receipt;
const variants = {before:"原版",after:"加一句的新版"};
const pages = ["baseline","reliability","diagnosis","release"];
function display() {
  const page = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : pages[0];
  const i = pages.indexOf(page);
  $("language").href = "en/index.html#"+page;
  for(const id of pages) $(id).hidden = id !== page;
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash === "#"+page) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  $("lesson").href = "../../index.html#zh/0"+(i+4);
  $("next").href = i<3 ? "#"+pages[i+1] : "../../index.html#zh/coach";
  $("next").textContent = i<3 ? "下一個實驗 →" : "用教練帶自己的案例 →";
  document.title = $(page).querySelector("h1").textContent+" · AI 工作流實驗室";
  window.scrollTo(0,0);
}
function element(tag,text="",cls=""){
  const el=document.createElement(tag);
  el.textContent=text;
  if(cls) el.className=cls;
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
$("rule").textContent = policy.variants.after;
$("cases").textContent = Object.values(policy.cases).map(a=>a.join("　")).join("\n");
$("method").textContent=method+"每份回報都要有正確的短雜湊，還要能找到一整段跟原標題完全一樣的文字。下方依序列出 A、B、C 三題，每題都附了短雜湊、標題和理由。";
const count = k=>Object.values(table[k]).flat().filter(x=>x.pass).length;
const diff=count("after")-count("before");
for (const [k,name] of Object.entries(variants)){
  $("scores").append(sheet(name+" · 合格回報",element("div",count(k)+" / "+Object.values(table[k]).flat().length,"big")));
  $("examples").append(sheet(name+" · A",element("pre",table[k].A[0].reply)));
}
[...$("predict").children].forEach((b,i)=>b.onclick=()=>{
  select($("predict"),i);
  $("summary").textContent="你選了「"+b.textContent+"」。"+(diff===0?"兩版打平。每版做 3 輪，每輪寫 3 份回報，所以各有 9 份。原版九份就全對了，這次看不出加一句能不能讓 AI 抄得更準。":"這批兩版答對的份數相差 "+Math.abs(diff)+" 份。換一批題目，結果可能不同。");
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
    const head=matrix.createTHead().insertRow();
    ["題","第 1 輪","第 2 輪","第 3 輪"].forEach(h=>head.append(element("th",h)));
    const body=matrix.createTBody();
    let score=0,total=0;
    for (const [key,answers] of rows){
      const tr=body.insertRow();
      tr.append(element("th",key));
      const ok=answers.map((answer,n)=>{
        const pass=answer.pass && !changed(name,key,n);
        const b=element("button",pass?"✓":"×",pass?"":"miss");
        b.setAttribute("aria-label",label+" "+key+" 第 "+(n+1)+" 輪，"+(pass?"通過":"未通過"));
        b.dataset.trial=answer.id+key;
        if(ver===name && id===key && idx===n) b.classList.add("active");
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
    const s=sheet(label+(mock && name==="after"?" · 模擬":" · 原紀錄"),element("div",score+" / "+total+(metric===0?" 份":" 題"),"big"));
    s.append(matrix);
    $("grids").append(s);
  }
  select($("metric"),metric);
  $("explain").textContent=["把每張表的 ✓ 全部加起來。每版開 3 個對話，每次一起問 3 題，共 9 份。勾選模擬後，新版少一個 ✓，剩 8/9 份合格。","每列有一個 ✓ 就算那題過關。即使模擬 A 第一次答錯，後兩次還是對的，所以仍是 3/3 題。這個算法適合有人能挑出正確答案的情況。","每列要有三個 ✓ 才算那題過關。勾選模擬後，新版只有 B 和 C 三次都對，剩 2/3 題。如果一次出錯就會影響同事，先看這個數字。"][metric];
  const entry=table[ver][id][idx];
  const example=changed(ver,id,idx);
  const evidence=sheet(variants[ver]+"／"+id+"／第 "+(idx+1)+" 輪"+(example?" · 模擬漏寫標題":" · 紀錄 "+entry.id),element("pre",example?entry.reply.replace(policy.cases[id][1],"〔標題漏了〕"):entry.reply));
  evidence.append(element("p","對照原標題　"+policy.cases[id][1]));
  $("evidence").replaceChildren(evidence);
}
[...$("metric").children].forEach((b,i)=>b.onclick=()=>{metric=i;grid()});
$("inject").onchange=()=>{chosen=["after","A",0];grid()};
const tasks=[
 ["Git 裡的標題沒問題，AI 回報時卻換了引號",["改成只提交部分檔案","問同事需不需要照原樣貼上"],1,"如果同事只想知道改了什麼，換引號可能沒關係。如果他要直接複製標題，就試著讓 AI 把標題單獨放一行，再比對原文。"],
 ["請 AI 寫提交訊息草稿，它只列出檔案狀態（git status），檢查程式卻給過了",["把這份回覆再交給程式檢查","只請 AI 重寫一次"],0,"就算重寫的草稿合格，程式下次還是可能把檔案清單當成草稿。先留下這份回覆，改好檢查程式，再確認它能抓到這個錯。"],
 ["AI 做完後，你發現設定頁有修改，卻找不到動手前的紀錄",["認定是 AI 改的","先找之前的版本來比對"],1,"這段修改可能早就有了。找不到 AI 動手前的版本，就先記「不知道誰改的」。下次測試前，先存一份當時的檔案內容。"]
];
tasks.forEach(([q,options,right,why],i)=>{
  const part=element("section"), actions=element("div","","actions"),feedback=element("output");
  options.forEach((text,n)=>{const b=element("button",text);actions.append(b);
    b.onclick=()=>{select(actions,n);feedback.textContent=(n===right?"答對了。":"再想想看。")+why;};
  });
  part.append(element("h2",i+1+"  "+q),actions,feedback);$("tasks").append(part);
});
function decide(){
  const flags=[];
  if($("extra").checked) flags.push("AI 多交了設定頁的修改，先停用自動提交。");
  if($("lost").checked) flags.push("沒留下 AI 動手前的檔案，無法確認同事原本的修改還在不在。");
  if($("bad").checked) flags.push("有一份漏了標題，九份回報裡只有八份合格。");
  if(!$("reason").checked) flags.push("還得請人確認回報裡的理由跟實際修改是否相符。");
  const block=$("decision");
  block.className=flags.length?"block":"";
  block.replaceChildren(element("h2",flags.length?"先別讓新版自動提交":"這次模擬通過了"),element("p",flags.join(" ")||"這組條件下，AI 只提交了指定的修改，九份回報都合格，也有人核對過理由。"));
}
document.querySelectorAll("fieldset input").forEach(el=>el.onchange=decide);
$("reset").onclick=()=>{document.querySelectorAll("fieldset input").forEach(el=>el.checked=el.defaultChecked);decide()};
window.addEventListener("hashchange",display);
grid();decide();display();
