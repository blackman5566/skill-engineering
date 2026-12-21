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
$("method").textContent=method+"這三題只看有沒有包含完整標題與正確短雜湊，沒查理由的內容。";
const count = k=>Object.values(table[k]).flat().filter(x=>x.pass).length;
const diff=count("after")-count("before");
for (const [k,name] of Object.entries(variants)){
  $("scores").append(sheet(name+" · 逐筆正確",element("div",count(k)+" / "+Object.values(table[k]).flat().length,"big")));
  $("examples").append(sheet(name+" · A",element("pre",table[k].A[0].reply)));
}
[...$("predict").children].forEach((b,i)=>b.onclick=()=>{
  select($("predict"),i);
  $("summary").textContent="你選了「"+b.textContent+"」。"+(diff===0?"這組資料沒有測出差距，還無法證明多一句會更準。":"這批兩版相差 "+Math.abs(diff)+" 筆，只代表這批的觀察結果。");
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
  $("explain").textContent=["九份回報分開算。每輪三題一起問，九份回報來自三次對話。","一題只要成功過一次就算過。真正使用時，你還得知道該挑哪一份。","一題只要錯一次就不算過。這個數字比較能凸顯偶爾發生的錯。"][metric];
  const entry=table[ver][id][idx];
  const example=changed(ver,id,idx);
  const evidence=sheet(variants[ver]+"／"+id+"／第 "+(idx+1)+" 輪"+(example?" · 模擬漏字":" · 紀錄 "+entry.id),element("pre",example?entry.reply.replace(policy.cases[id][1],"〔標題漏了〕"):entry.reply));
  evidence.append(element("p","應含原文　"+policy.cases[id][1]));
  $("evidence").replaceChildren(evidence);
}
[...$("metric").children].forEach((b,i)=>b.onclick=()=>{metric=i;grid()});
$("inject").onchange=()=>{chosen=["after","A",0];grid()};
const tasks=[
 ["Git 正確，回報引號變了",["改提交範圍","查使用者是否需要逐字貼上"],1,"先確認這個差異有沒有影響工作。若需要原文，才測調整回報格式。"],
 ["草稿框裡只有 git status，驗收卻亮綠燈",["用這段輸出測驗收器","叫 AI 再做一次就好"],0,"先保留這筆反例，讓程式抓出來。重新跑成功也沒修掉驗收漏洞。"],
 ["結束時發現設定頁被改了，沒有起始紀錄",["推定是這次 AI 改的","查起點，缺證據就不下結論"],1,"起始狀態可能就有那段修改。下次請測試程式先存快照。"]
];
tasks.forEach(([q,options,right,why],i)=>{
  const part=element("section"), actions=element("div","","actions"),feedback=element("output");
  options.forEach((text,n)=>{const b=element("button",text);actions.append(b);
    b.onclick=()=>{select(actions,n);feedback.textContent=(n===right?"這個方向有依據。":"再想一個可能。")+why;};
  });
  part.append(element("h2",i+1+"  "+q),actions,feedback);$("tasks").append(part);
});
function decide(){
  const flags=[];
  if($("extra").checked) flags.push("已知有未授權修改，先停止自動提交。");
  if($("lost").checked) flags.push("缺少起點，保留狀態無法驗證。");
  if($("bad").checked) flags.push("有回報漏掉標題，逐字檢查未過。");
  if(!$("reason").checked) flags.push("還缺改動理由的人工核對。");
  const block=$("decision");
  block.className=flags.length?"block":"";
  block.replaceChildren(element("h2",flags.length?"暫緩這一版":"演練條件通過"),element("p",flags.join(" ")||"已通過這組假設條件。換到真實環境，請另外查驗本輪證據。"));
}
document.querySelectorAll("fieldset input").forEach(el=>el.onchange=decide);
$("reset").onclick=()=>{document.querySelectorAll("fieldset input").forEach(el=>el.checked=el.defaultChecked);decide()};
window.addEventListener("hashchange",display);
grid();decide();display();
