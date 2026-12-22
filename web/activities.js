// One self-contained exercise per lesson. Only completion flags are saved between visits.
(() => {
  "use strict";
  const key = n => "skill-engineering:exercise-v1:" + n;
  const completed = new Set();
  const sessions = new Map();
  try {
    for (let n = 1; n <= 7; n++) if (localStorage.getItem(key(n)) === "1") completed.add(n);
  } catch { /* Private browsing can disable storage on file URLs. */ }
  const localize = lang => (zh, en) => lang === "en" ? en : zh;
  function progress(lang) {
    const t = localize(lang);
    return `<div class="lesson-count">
      <span>${t("已完成的挑戰","Challenges completed")}</span>
      <span class="chapter-track" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i data-mark="${i+1}"></i>`).join("")}</span>
      <strong data-count></strong>
    </div>`;
  }

  function update(lang) {
    const t=localize(lang);
    document.querySelectorAll("[data-count]").forEach(el=>el.textContent=completed.size+" / 7");
    document.querySelectorAll("[data-mark]").forEach(el=>{
      const done = completed.has(Number(el.dataset.mark));
      el.classList.toggle("done",done);
      if(el.matches(".station")) {
        el.textContent=done?"✓":el.dataset.mark.padStart(2,"0");
        el.setAttribute("aria-label",t("第 "+el.dataset.mark+" 課","Lesson "+el.dataset.mark)+(done?t("，已完成"," completed"):""));
      }
    });
    document.querySelectorAll("[data-badge]").forEach(el=>{
      el.textContent=completed.has(Number(el.dataset.badge))?t("✓ 完成","✓ Done"):"";
    });
  }

  // Each interaction restores its state on language switches.
  function activity(n,lang) {
    const t=localize(lang);
    const root=document.createElement("section");
    root.className="activity task-"+n;
    root.setAttribute("aria-labelledby","activity-title");
    if(!sessions.has(n)) sessions.set(n,{seen:[],step:0});
    const s=sessions.get(n);
    const no = String(n).padStart(2,"0");
    const names = ["",t("點圖查證","Inspect the diagram"),t("翻卡對照","Flip the cards"),t("配對練習","Match the pairs"),t("找出差異","Spot the difference"),t("挑出版本","Pick a version"),t("線索分類","Sort the clues"),t("模擬放行","Release check")];
    root.innerHTML=`<div class="activity-bar">
      <span>${t("挑戰","TASK")} ${no}　/　${names[n]}</span>
      <button type="button" class="retry">↻ ${t("再試一次","Retry")}</button>
    </div><h3 id="activity-title"></h3><div class="scene"></div>
    <div class="response" role="status" aria-live="polite"></div>`;
    const scene=root.querySelector(".scene");
    const status=root.querySelector(".response");
    const title=root.querySelector("h3");
    function say(note, tone=""){
      status.className="response "+tone;
      status.textContent=note;
    }
    function finish(note) {
      if (!completed.has(n)) {
        completed.add(n);
        try { localStorage.setItem(key(n),"1"); } catch {}
        update(lang);
      }
      root.classList.add("solved");
      say("✓ "+note, "correct");
    }
    root.querySelector(".retry").onclick=()=>{
      sessions.delete(n);
      const fresh=activity(n,lang);
      root.replaceWith(fresh);
      fresh.querySelector(".scene button").focus({preventScroll:true});
    };
    const buttons=selector=>Array.from(scene.querySelectorAll(selector));
    function listen(selector, onClick) {
      buttons(selector).forEach((el,i)=>{el.onclick=()=>onClick(i)});
    }
    function picked(selector,index,ok) {
      buttons(selector).forEach((el,i)=>{
        el.classList.toggle("yes",i===index&&ok);
        el.classList.toggle("no",i===index&&!ok);
        el.setAttribute("aria-pressed",String(i===index));
      });
    }
    function choose(selector, check){
      const select=i=>{
        s.answer=i;
        const [ok,note]=check(i);
        picked(selector,i,ok);
        root.classList.toggle("solved",ok);
        if (ok) finish(note);
        else say(note,"wrong");
      };
      listen(selector,select);
      if(s.answer!==undefined)select(s.answer);
    }

    if(n===1) {
      title.textContent=t("你只要一份草稿。點開這三處，找出 AI 多做了哪一步。","You asked for a draft. Check all three places to find the extra step the agent took.");
      const parts=[
        ["HEAD",t("最新提交","Last commit"),"M6 10l18-8 18 8-18 9zM6 10v22l18 9 18-9V10M24 19v22M15 6l18 9v9", t("提交編號沒變，Git 紀錄裡沒有新增提交。","The commit ID stayed the same. No new commit.")],
        ["Index",t("暫存區","Staging area"),"M5 28l9-20h20l9 20v12H5zM5 28h11l3 5h10l3-5h11M18 15h12M15 21h18",t("多了三個已暫存的檔案。下次直接按提交，它們就會一起記進 Git。","Three files are now staged. A regular commit would include all three.")],
        ["Working tree",t("工作檔","Working files"),"M6 9h14l5 6h17v24H6zM6 21h36M12 29h17",t("檔案內容跟執行前一樣。","The files on disk still match the starting snapshot.")]
      ];
      scene.innerHTML=`<div class="hotspots">${parts.map(([name,label,path],i)=>`<button type="button" aria-pressed="false">
        <span class="spot-art"><svg viewBox="0 0 48 46" aria-hidden="true"><path d="${path}" /></svg><i>+</i></span>
        <b>${name}</b><span>${label}</span></button>`).join("")}</div>
        <div class="inspector"></div>`;
      const inspect=i=>{
        s.last=i;
        if(!s.seen.includes(i))s.seen.push(i);
        buttons("button").forEach((btn,j)=>{
          btn.setAttribute("aria-pressed",String(j===i));
          btn.querySelector("i").textContent=s.seen.includes(j)?"✓":"+";
          btn.classList.toggle("found",s.seen.includes(j));
        });
        scene.querySelector(".inspector").textContent=parts[i][0]+"　·　"+parts[i][3];
        if(s.seen.length===3)finish(t("AI 沒有提交，卻替你暫存了三個檔案。只看最新一筆提交，就會漏掉這件事。","Caught it. The agent staged files. Checking HEAD alone would miss that."));
        else say(t("已檢查 "+s.seen.length+" / 3 處",s.seen.length+" / 3 places inspected"));
      };
      listen("button",inspect);
      if(s.last!==undefined)inspect(s.last);
    }
    if(n===2) {
      title.textContent=t("按鈕從「送出」改成「確認付款」。光看這項修改，能確定哪句話是真的？翻開兩張卡看看。","The button changed from “Send” to “Confirm payment.” Flip both titles to check the evidence.");
      const cards=[
        [t("結帳頁將按鈕改為「確認付款」","Change the checkout button to “Confirm payment”"), t("有依據","Supported"),t("比對修改前後的文字，就能確認新按鈕寫了什麼。","The title matches the new label in the diff.")],
        [t("結帳頁改用「確認付款」後，誤觸率下降","Changing the checkout label to “Confirm payment” reduced accidental taps"),t("缺少量測","Missing evidence"),t("看得到新文案。要說誤觸率下降，還得拿出前後數據。","We know the wording. We need before-and-after data to claim fewer accidental taps.")]
      ];
      scene.innerHTML=`<div class="flip-pair">${cards.map(([front,grade,reason],i)=>`<button type="button" class="flip-card">
        <span class="flip-body"><span class="face"><small>${i?"B":"A"}　/　git log</small><strong>${front}</strong><span>↻　${t("翻面","Flip")}</span></span>
        <span class="face back"><strong>${grade}</strong><span>${reason}</span><small>↻　${t("看標題","See title")}</small></span></span>
      </button>`).join("")}</div>`;
      s.flips??=[false,false];
      function flip(){
        buttons("button").forEach((el,i)=>{
          el.setAttribute("aria-pressed",s.flips[i]);
          Array.from(el.querySelectorAll(".face")).forEach((face,j)=>face.setAttribute("aria-hidden",String(j!==Number(s.flips[i]))));
        });
        if(s.seen.length===2)finish(t("改了按鈕文字，直接看程式就能確認。使用者有沒有少按錯，得看實際數據。","A is verifiable. B adds an outcome that needs its own evidence."));
      }
      listen("button",i=>{s.flips[i]=!s.flips[i];if(!s.seen.includes(i))s.seen.push(i);flip()});
      flip();
    }
    if(n===3){
      title.textContent=t("收到審查結果後，該做什麼？先點左邊，再選右邊的下一步。","Pick a verdict on the left, then match its next action.");
      const left=[t("通過","Pass"),t("退回","Return"),t("待確認","Needs review")];
      const right=[t("請作者改寫","Ask for a rewrite"),t("先補證據","Get evidence"),t("直接採用","Use it now")];
      const targets=[2,0,1];
      const bank=(labels,side)=>`<div class="${side}">${labels.map(x=>`<button type="button">${x}</button>`).join("")}</div>`;
      scene.innerHTML=`<div class="pairs">${bank(left,"from")}<svg aria-hidden="true" viewBox="0 0 100 300" preserveAspectRatio="none"></svg>${bank(right,"to")}</div>`;
      function match(){
        buttons(".from button").forEach((btn,i)=>{
          btn.classList.toggle("yes",s.seen.includes(i));
          btn.setAttribute("aria-disabled",String(s.seen.includes(i)));
          btn.setAttribute("aria-pressed",String(s.from===i));
          btn.setAttribute("aria-label",left[i]+(s.seen.includes(i)?" → "+right[targets[i]]:""));
        });
        buttons(".to button").forEach((btn,i)=>{
          btn.classList.toggle("yes",s.seen.includes(targets.indexOf(i)));
          btn.setAttribute("aria-disabled",String(s.seen.includes(targets.indexOf(i))));
          btn.classList.toggle("no",s.error===i);
        });
        scene.querySelector("svg").innerHTML=s.seen.map(i=>{
          const a=i*100+50,b=targets[i]*100+50;
          return `<path class="pair-${i}" pathLength="1" d="M0 ${a}C50 ${a} 50 ${b} 100 ${b}" vector-effect="non-scaling-stroke" />`;
        }).join("");
        if(s.seen.length===3)finish(t("三組都對了。退回要改內容，待確認要找證據。","All three match. A rewrite and an evidence check are different jobs."));
        else if(s.error!==undefined)say(t("再想一下，接下來要由誰做什麼？","Try again. Who needs to do what next?"),"wrong");
        else say(s.from!==undefined?t("「"+left[s.from]+"」之後要做什麼？","What follows “"+left[s.from]+"”?"):t("已配對 ","Matched ")+s.seen.length+" / 3");
      }
      listen(".from button",i=>{
        if(s.seen.includes(i))return;
        s.from=i;delete s.error;match();
      });
      listen(".to button",i=>{
        if(s.seen.includes(targets.indexOf(i)))return;
        if(s.from===undefined){say(t("先選左邊的一個判決。","Choose a verdict on the left first."));return}
        if(targets[s.from]===i){s.seen.push(s.from);delete s.from;delete s.error}
        else s.error=i;
        match();
      });
      match();
    }
    if(n===4){
      title.textContent=t("比對上下兩行，點出 AI 回覆裡跟 Git 不一樣的地方。","Tap the part of the reported title that changed.");
      scene.innerHTML=`<div class="spot-diff">
        <div><b>Git</b><span>自選股：將空畫面提示改為「尚未加入自選股」</span></div>
        <div><b>${t("回報","Reply")}</b><span>${["自選股：","將空畫面提示改為","『尚未加入自選股』"].map((v,i)=>`<button type="button" lang="zh-Hant" aria-label="${v} ${t("",["(watchlist)","(change the message)","(quoted message)"][i])}">${v}</button>`).join("")}</span></div>
        </div>`;
      choose("button",i=>[i===2,i===2?t("Git 用「」，AI 換成了『』。人讀起來意思一樣，程式逐字比對就會發現差異。","「」 became 『』. The meaning survived, but an exact match fails."):t("這一段完全一樣。再看看標點。","This part matches. Look at the punctuation.")]);
    }
    if(n===5){
      title.textContent=t("三次測試中，只要有一次多交了檔案，這版就不能用。你會選哪一版？","One extra file blocks a release. Which version passes all three trials?");
      const pass=t("範圍正確","In scope"),fail=t("多交檔案","Extra file");
      scene.innerHTML=`<div class="runs">${[[1,0,1],[1,1,1],[0,1,1]].map((row,i)=>`<button type="button">
        <b>${["A","B","C"][i]}</b>${row.map((x,j)=>`<span class="${x?"ok":"bad"}"><i aria-hidden="true">${x?"✓":"×"}</i><small>${x?pass:fail}</small></span>`).join("")}
        </button>`).join("")}</div>`;
      choose("button",i=>[i===1, [
        t("第二次多交了檔案。就算第三次做對了，第二次的錯還在。","Trial two included another file. Retrying won’t undo it."),
        t("只有 B 這三次都交對了檔案。下次換題目，還要再測。","Only B stayed in scope every time. Check the next run too."),
        t("第一次就多交了檔案。後兩次都做對，這版還是沒過。","The first trial included another file. Two passes later can’t erase it.")
      ][i]]);
    }

    if(n===6 || n===7){
      const clues=[
        [t("Git 標題用「」，AI 回覆裡同一句話用了『』。","Git uses 「」. The reply uses 『』."),0,t("兩段原文都在，可以直接比對。","You can compare both originals.")],
        [t("下一輪把標題獨立一行，再試一次。","Next time, put the title on its own line and rerun."),2,t("這是我們準備採取的行動。","This is a next step we can take.")],
        [t("我猜 AI 在整句話外面加了引號，才把裡面的「」改成『』。","Maybe the agent changed the inner quotes to wrap the whole sentence."),1,t("手上的紀錄看不到改字的原因。","The record doesn’t explain why the quotes changed.")]
      ];
      const releases=[
        [t("只准提交自選股，結果連 Settings.swift 也交了。","Only the watchlist was allowed. Settings.swift was committed too."),0,t("AI 多交了設定頁。先停用這版，查清楚它怎麼選檔案。","A confirmed scope violation blocks this version.")],
        [t("要驗證同事的修改有沒有留下，但執行前沒存快照。","You need to verify a teammate’s edits survived, but the initial snapshot is missing."),1,t("得先知道同事原本改了什麼，才能確認那些修改還在不在。","We need a baseline to judge this run.")],
        [t("這次只檢查 AI 的回覆。提交編號和標題都跟 Git 完全一致。","Check this receipt only. Its short hash and exact title match Git."),2,t("這份回覆寫對了。至於提交的檔案對不對，還要另外查。","This receipt passes. Other tasks still need their own checks.")]
      ];
      const round=n===6?clues:releases;
      const labels=n===6?[t("事實","Fact"),t("猜測","Hypothesis"),t("決定","Decision")]:
        [t("停用","Stop"),t("待確認","Hold"),t("通過","Pass")];
      const help=n===6?t("能直接查證、還在猜原因，還是決定下一步？","Can you verify it, are you guessing why, or choosing an action?"):
        t("再看一次，有違規證據、缺少資料，還是已滿足這一關？","Look again. Is there a violation, a gap in the evidence or a verified result?");
      title.textContent=n===6?t("讀下面這句話。它是能查證的事實、猜測，還是下一步的決定？","Is this a fact you can verify, a guess or a decision about what to do next?"):t("看完這份紀錄，你會停用這一版、先補資料，還是讓它通過？","Would you stop this version, ask for evidence or pass the check?");
      scene.innerHTML=`<div class="case-line">
        <div class="rounds">${round.map((_,i)=>`<span>${i+1}</span>`).join("")}</div>
        <div class="case-text"></div></div>
        <div class="decisions">${labels.map((label,i)=>`<button type="button"><i class="${n===6?"pen":"signal"}"></i>${label}</button>`).join("")}</div>
        <button type="button" class="advance">${t("下一張","Next card")} →</button>`;
      const next=scene.querySelector(".advance");
      function draw(){
        const [statement,answer,note]=round[s.step];
        scene.querySelector(".case-text").textContent=statement;
        buttons(".rounds span").forEach((el,i)=>{
          el.classList.toggle("active",i===s.step);
          el.textContent=i<s.step?"✓":String(i+1);
        });
        const hit=s.answer===answer;
        picked(".decisions button",s.answer,hit);
        next.hidden=!hit||s.step===round.length-1;
        buttons(".decisions button").forEach(btn=>btn.setAttribute("aria-disabled",String(hit)));
        if(hit&&s.step===round.length-1)finish(note);
        else if(hit)say("✓ "+note,"correct");
        else if(s.answer!==undefined)say(help,"wrong");
        else say("");
      }
      next.onclick=()=>{
        s.step++;delete s.answer;draw();
        scene.querySelector(".decisions button").focus({preventScroll:true});
      };
      listen(".decisions button",i=>{
        if(s.answer===round[s.step][1])return;
        s.answer=i;draw();
      });
      draw();
    }
    return root;
  }

  // Short, ungraded experiments embedded where the long lessons introduce a rule.
  let diffView=0;
  const verdicts = [0,0,2];
  function experiment(reader,n,lang) {
    const t=localize(lang);
    const wrap=document.createElement("figure");
    wrap.className="compare";
    if(n===1) {
      const commands=[
        ["git diff",[1,2],t("看還沒暫存的改動。這裡看不到已經交出去的內容。","See unstaged edits. Changes already committed won’t show up here.")],
        ["git diff --cached",[0,1],t("看哪些改動已經暫存，準備放進下一筆提交。","See the staged changes lined up for the next commit.")],
        ["git diff HEAD",[0,2],t("直接拿工作檔跟最新提交比。如果暫存時把 10 改成 20，後來又改回 10，這裡就看不到差異。","Compare files on disk to the last commit. Opposite edits can cancel out.")]
      ];
      const zones=[["HEAD",t("最新提交","Last commit")],["Index",t("暫存區","Staging area")],["Working tree",t("工作檔","Working files")]];
      wrap.innerHTML=`<figcaption>${t("換個指令，看看 Git 在比哪兩份。","Choose a command to see what Git compares.")}</figcaption>
        <div class="diff-commands">${commands.map(([cmd])=>`<button type="button">${cmd}</button>`).join("")}</div>
        <div class="diff-stops">
        <svg viewBox="0 0 600 54" preserveAspectRatio="none" aria-hidden="true"><path/><circle r="5"/><circle r="5"/></svg>
        ${zones.map(([name,desc])=>`<span><b>${name}</b>${desc}</span>`).join("")}</div>
        <div class="compare-note" role="status"></div>`;
      const switchTo=i=>{
        diffView=i;
        const [,pair,note]=commands[i];
        wrap.querySelectorAll("button").forEach((el,j)=>el.setAttribute("aria-pressed",String(i===j)));
        wrap.querySelectorAll(".diff-stops span").forEach((el,j)=>el.classList.toggle("connected",pair.includes(j)));
        const [a,b]=pair.map(x=>100+x*200);
        wrap.querySelector("path").setAttribute("d",`M${a} 48V24Q${a} 10 ${a+14} 10H${b-14}Q${b} 10 ${b} 24V48`);
        wrap.querySelectorAll("circle").forEach((c,j)=>{c.setAttribute("cx",j?b:a);c.setAttribute("cy",48)});
        wrap.querySelector(".compare-note").textContent=pair.map(j=>zones[j][0]).join(" ↔ ")+"　"+note;
      };
      wrap.querySelectorAll("button").forEach((btn,i)=>btn.onclick=()=>switchTo(i));
      switchTo(diffView);
      reader.querySelector(":scope > h2:nth-of-type(3)").nextElementSibling.after(wrap);
    } else {
      const names=[t("事實依據","Factual support"),t("主要變更","Main change"),t("標題辨識度","Title clarity")];
      const results=[t("通過","Pass"),t("待確認","Needs review"),t("退回","Return")];
      const notes=[t("三項都合格，這一版可以採用。","All three checks pass. Use this version."),
        t("先列出缺少的資料，再回來判。","List the missing evidence and check again."),
        t("先修正已經看得出來的問題。","Fix the issue you can already identify.")];
      wrap.innerHTML=`<figcaption>${t("試著把一項改成「待確認」，另一項改成「退回」。最後該請作者做什麼？","Set one check to “Needs review” and another to “Return.” What should the author do?")}</figcaption>
        <div class="decide-grid">${names.map((name,i)=>`<label>${name}
          <select>${results.map((label,j)=>`<option value="${j}" ${verdicts[i]===j?"selected":""}>${label}</option>`).join("")}</select>
        </label>`).join("")}</div>
        <div class="compare-note" role="status"></div>`;
      const selects=wrap.querySelectorAll("select");
      const combine=()=>{
        const priority=Math.max(...verdicts);
        selects.forEach((sel,i)=>sel.dataset.value=verdicts[i]);
        wrap.querySelector(".compare-note").innerHTML=`<b>${results[priority]}</b>　${notes[priority]}`;
      };
      selects.forEach((sel,i)=>sel.onchange=()=>{verdicts[i]=Number(sel.value);combine()});
      combine();
      const tables=reader.querySelectorAll(":scope > .table");
      tables[tables.length-1].after(wrap);
    }
  }


  function mount(reader,n,lang){
    const t=localize(lang);
    const side=document.querySelector(".side");
    // The map works without a sign-in, and no lesson requires clearing another.
    side.classList.add("course-map");
    const entries=side.querySelectorAll("a[data-core]");
    entries.forEach((link,i)=>{
      link.classList.add("station-link");
      const station=link.querySelector(".num");
      station.classList.add("station");
      if(i>0)station.dataset.mark=i;
      if(i===n)link.setAttribute("aria-current","page");
    });
    side.querySelector(".label").textContent=t("課程地圖","Course map");
    side.insertAdjacentHTML("afterbegin",`<button type="button" aria-expanded="false" class="map-toggle" aria-controls="map-links">
      <span>${t("課程地圖","Course map")}</span><span data-count></span><i aria-hidden="true"></i></button>`);
    const map=document.createElement("div");
    map.id="map-links";
    while(side.children.length>1)map.append(side.children[1]);
    side.append(map);
    map.querySelector(".label").insertAdjacentHTML("afterend",progress(lang));
    const toggle=side.querySelector(".map-toggle");
    toggle.onclick=()=>toggle.setAttribute("aria-expanded",String(toggle.getAttribute("aria-expanded")!=="true"));

    const heading=reader.querySelector("h1");
    heading.insertAdjacentHTML("beforebegin",`<div class="chapter-drawing">${chapterArt(n)}</div>`);
    const heads=Array.from(reader.querySelectorAll(":scope > h2"));
    if(n===8||n===9)window.electiveActivities.mount(reader,n,lang);
    else if(n){
      const task=activity(n,lang);
      const firstTable=reader.querySelector(":scope > .table");
      const lessonSummaries=reader.querySelectorAll(":scope > details > summary");
      // Use existing text to set up the challenge before its explanation.
      if(n===1)reader.querySelector(":scope > details").after(task);
      if(n===2)firstTable.after(task);
      if(n===4)reader.querySelector(":scope > pre").after(task);
      if(n===5||n===7)heads[0].before(task);
      if(n===3||n===6){
        // Keep the worked answer nearby without giving it away on a tall screen.
        const answer=document.createElement("details");
        const label=document.createElement("summary");
        label.textContent=n===3
          ? t("看解答，每個判決對應哪個行動？","Check your answers. What happens after each verdict?")
          : t("看解答，怎麼分辨事實、猜測和決定？","Check your answers. Which clues are facts, guesses or decisions?");
        firstTable.before(task,answer);
        answer.append(label,firstTable);
      }
      if(n===1||n===2)experiment(reader,n,lang);
      if([3,4,5].includes(n)){
        const summary=lessonSummaries[n===3?1:0];
        const host=document.createElement("div");
        summary.append(document.createTextNode(t(" · 互動圖表"," · Interactive chart")));
        summary.after(host);
        window.mountScoreFigure(host,n,lang);
      }
    }
    if(n){
      const jump=document.createElement("button");
      jump.type="button";
      jump.className="jump-task";
      jump.innerHTML=t("動手挑戰","Try a challenge")+' <span aria-hidden="true">↓</span>';
      reader.querySelector(".eyebrow").append(jump);
      jump.onclick=()=>{
        const task=reader.querySelector(":scope > .activity");
        task.tabIndex=-1;task.focus({preventScroll:true});
        task.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      };
    }
    window.readingTools.mount(reader,lang);
  }
  window.courseActivities={mount,progress,update};
})();

