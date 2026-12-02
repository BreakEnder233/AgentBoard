(()=>{var le=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],Q={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ae={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},re={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Z(t){return t?t.slice(0,10):""}function X(t){return t?new Date(t).toLocaleString("zh-CN",{hour12:!1}):"-"}function ee(t){let e=new Date(t),i=String(e.getMonth()+1).padStart(2,"0"),d=String(e.getDate()).padStart(2,"0"),o=String(e.getHours()).padStart(2,"0"),T=String(e.getMinutes()).padStart(2,"0");return`${i}-${d} ${o}:${T}`}function ne(t){let e=Math.max(0,Math.round(t));if(e<60)return`${e}s`;let i=Math.floor(e/60),d=e%60;if(i<60)return d>0?`${i}m ${d}s`:`${i}m`;let o=Math.floor(i/60),T=i%60;return T>0?`${o}h ${T}m`:`${o}h`}function ie(t){if(!t)return"-";let e=Math.round((new Date(t).getTime()-Date.now())/1e3);return e<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${ne(e)}`}function f(t){let e=document.getElementById("toast");e&&(e.textContent=t,e.classList.remove("hidden"),window.clearTimeout(e._t),e._t=window.setTimeout(()=>e.classList.add("hidden"),3200))}function te(t){let e=new Map,i=new Set(t.map(v=>v.id));for(let v of t){let m=v.parentId&&i.has(v.parentId)?v.parentId:null,p=e.get(m)||[];p.push(v),e.set(m,p)}for(let v of e.values())v.sort((m,p)=>m.sortOrder-p.sortOrder||m.id-p.id);let d=[],o=new Set,T=(v,m,p)=>{let w=e.get(v)||[];for(let s of w){if(o.has(s.id))continue;o.add(s.id);let u=p?`${p} / ${s.name}`:s.name;d.push({tag:s,depth:m,fullPath:u}),T(s.id,m+1,u)}};return T(null,0,""),d}function ce(t){let e={filterTerminalOnly:t.filterTerminalOnly,includeChildTags:t.includeChildTags},i=new Date;if(t.timePreset==="today"){let d=new Date(i.getFullYear(),i.getMonth(),i.getDate());e.fromUtc=d.toISOString()}else if(t.timePreset==="7d")e.fromUtc=new Date(i.getTime()-7*864e5).toISOString();else if(t.timePreset==="30d")e.fromUtc=new Date(i.getTime()-30*864e5).toISOString();else if(t.timePreset==="custom"&&(t.customFrom&&(e.fromUtc=new Date(t.customFrom).toISOString()),t.customTo)){let d=new Date(t.customTo);d.setHours(23,59,59,999),e.toUtc=d.toISOString()}return t.search.trim()&&(e.search=t.search.trim()),t.selectedTagId!==null&&(e.tagIds=[t.selectedTagId]),e}function ue(t,e,i,d=[]){let{detail:o,sessionOpenHint:T,liveSessionState:v,waiterConnected:m,collabWaiterConnected:p,isStaleSession:w}=t,s=o.task;document.getElementById("detailId").textContent=`#${s.id}`;let u=document.getElementById("detailStatus");u.textContent=Q[s.status]||s.status,u.className=`status-badge st-${s.status}`,document.getElementById("detailTitle").textContent=s.title;let a=[];["Done","Cancelled"].includes(s.status)||a.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),s.status==="Draft"&&a.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),s.status==="Waiting"&&a.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),s.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(s.status)&&a.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),s.status==="PlanReady"&&a.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),s.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(s.status)&&a.push(`<button class="btn btn-sm" id="actMerge">${s.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(s.status)&&a.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(s.status==="Failed"||s.status==="Cancelled")&&a.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),a.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let l=[],C=d.filter(r=>r.hasOverlapWarning&&r.lastTaskId===s.id);for(let r of C)l.push(`<div class="banner banner-err">\u26A0 ${n(r.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${r.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);w&&l.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),o.unreadMessageCount>0&&!p&&l.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let H=o.tags?.length?o.tags.map(r=>`<span class="tag tag-custom" style="border-color:${n(r.color)};color:${n(r.color)};">${n(r.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',B=o.parentTask?`<button class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${n(Q[o.parentTask.status]||o.parentTask.status)}] ${n(o.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',D=o.subtasks?.length?o.subtasks.map(r=>`
        <div class="subtask-row" data-jump-task="${r.id}">
          <span class="status-badge st-${n(r.status)}">${n(Q[r.status]||r.status)}</span>
          <strong>#${r.id}</strong>
          <span>${n(r.title)}</span>
          ${r.mergedCommitHash?`<span class="tag tag-hash">${n(Z(r.mergedCommitHash))}</span>`:""}
          ${!r.mergedCommitHash&&r.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(r.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',b=be(o.stageSpans||[]),A=o.prerequisites.length?o.prerequisites.map(r=>`
        <div class="subtask-row" data-jump-task="${r.taskId}">
          <span class="status-badge st-${n(r.status)}">${n(Q[r.status]||r.status)}</span>
          <strong>#${r.taskId}</strong> ${n(r.title)}
          ${r.mergedCommitHash?`<span class="tag tag-hash">${n(Z(r.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',P=o.dependents.length?o.dependents.map(r=>`<button class="link-chip" data-jump-task="${r.id}">#${r.id} ${n(r.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',I=(o.messages||[]).length>0?o.messages.map(r=>{let Y=r.senderRole==="User"?"\u7528\u6237":r.fromTaskId?`\u5DE5\u5355 #${r.fromTaskId}`:r.senderRole,G=r.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':r.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${r.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(Y)}</strong> \xB7 <span class="tag">${n(re[r.kind]||r.kind)}</span> ${G}</span>
              <span class="task-id">${X(r.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(r.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',c=s.status!=="Done"&&s.status!=="Cancelled"?`
    <div class="section">
      <h3>\u64A4\u9500\u4EFB\u52A1</h3>
      <div class="action-bar">
        <select id="cancelPolicy" class="inline-select">
          <option value="KeepDependentsBlocked">\u4E0B\u6E38\u4FDD\u6301\u963B\u585E</option>
          <option value="DetachDependents">\u89E3\u9664\u4E0B\u6E38\u4F9D\u8D56</option>
          <option value="CancelDependents">\u8FDE\u5E26\u53D6\u6D88\u4E0B\u6E38</option>
        </select>
        <label class="checkbox-inline"><input type="checkbox" id="cancelCleanWt" /> \u6E05\u7406 Worktree</label>
        <button class="btn btn-danger btn-sm" id="actCancel">\u786E\u8BA4\u64A4\u9500</button>
      </div>
    </div>
  `:"",R=o.events.slice().reverse().map(r=>`
    <div class="event-item">
      <div class="event-time">${X(r.createdAtUtc)} \xB7 ${n(r.kind)}</div>
      <div>${n(r.message)}</div>
      ${r.detail?`<pre class="event-detail">${n(r.detail)}</pre>`:""}
    </div>
  `).join(""),L=s.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${s.waitingForTaskIds?.length?s.waitingForTaskIds.map(r=>`#${r}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(s.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(ie(s.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${p?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${s.waitReason?`<br/>\u539F\u56E0\uFF1A${n(s.waitReason)}`:""}
      </div>
    `:"",M=s.scheduledTaskId?d.find(r=>r.id===s.scheduledTaskId):null,_=s.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(M?`${M.name} (#${M.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${s.scheduledTaskId}`)}</span></div>`:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${a.join("")}</div>
    ${l.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(s.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${H}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${B}</div>
        ${_}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${s.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":s.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${s.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${s.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(s.adapterName)} / <strong>${n(s.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(s.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${s.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${m?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${L}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(s.sessionTitle||"-")}${v?` [${n(v)}]`:""}<br/>
          ${T?`${n(T)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(s.branchName||"-")}<br/>${n(s.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${s.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(s.mergedCommitHash)}`:s.deliveredBranchHash?`\u5206\u652F\uFF1A${n(s.deliveredBranchHash)}`:"-"}
        </div>
        ${s.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(s.planSummary)}${s.planDocPath?`
${n(s.planDocPath)}`:""}</div>`:""}
        ${s.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(s.completionSummary)}</div>`:""}
        ${s.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(s.lastError)}</div>`:""}
      </div>
    </div>

    ${b}

    <div class="section">
      <div class="section-head">
        <h3>Git \u63D0\u4EA4\u4E0E\u6539\u52A8\u68C0\u67E5</h3>
        <button class="btn btn-sm" id="actInspectCommits">\u{1F50D} \u68C0\u67E5\u63D0\u4EA4\u60C5\u51B5</button>
      </div>
      <div id="commitInspectArea" class="task-id">\u70B9\u51FB\u6309\u94AE\u8BFB\u53D6\u5206\u652F\u63D0\u4EA4\u8BB0\u5F55\u3001\u9886\u5148/\u843D\u540E\u4E3B\u5E72\u6570\u3001\u672A\u63D0\u4EA4\u6539\u52A8\u4E0E\u6587\u4EF6\u7EDF\u8BA1\u3002</div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09</h3>
        ${(o.messages||[]).some(r=>!r.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
      </div>
      <div class="msg-list">${I}</div>
      <form id="sendMsgForm" class="msg-form">
        <select id="msgKind" class="inline-select">
          <option value="Instruction">\u7D27\u6025\u6307\u4EE4\uFF08\u5408\u5165\u524D\u62E6\u622A\u63D0\u9192\uFF09</option>
          <option value="Question">\u63D0\u95EE\u786E\u8BA4</option>
          <option value="Reply">\u56DE\u590D\u8BF4\u660E</option>
          <option value="Notice">\u666E\u901A\u63D0\u9192</option>
        </select>
        <input id="msgContent" type="text" placeholder="\u5411\u8BE5\u5DE5\u5355\u4FE1\u7BB1\u53D1\u9001\u534F\u8C03\u6D88\u606F\uFF08\u7B49\u5F85\u4E2D\u5B9E\u65F6\u5524\u9192\uFF0C\u8D85\u65F6\u4E5F\u4F1A\u81EA\u52A8\u5410\u51FA\uFF09..." required />
        <button type="submit" class="btn btn-primary btn-sm">\u53D1\u9001</button>
      </form>
    </div>

    <div class="section">
      <h3>\u5B50\u5DE5\u5355\uFF08${o.subtasks?.length||0}\uFF09</h3>
      <div class="stack-sm">${D}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${A}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${P}</div>
    </div>

    ${c}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${R}</div>
    </div>
  `,Ie(s,T,e,i),document.getElementById("detailDrawer").classList.remove("hidden")}function be(t){if(!t||t.length===0)return"";let e=Date.now(),i=t.map(v=>{let m=new Date(v.startedAtUtc).getTime(),p=v.endedAtUtc?new Date(v.endedAtUtc).getTime():e;return{span:v,sec:Math.max(.5,(p-m)/1e3)}}),d=i.reduce((v,m)=>v+m.sec,0)||1,o=i.map(({span:v,sec:m})=>{let p=m/d*100,w=ae[v.status]||"#64748b",s=`${Q[v.status]||v.status}\uFF08\u7B2C${v.attempt}\u6B21\uFF09\uFF1A${ne(m)}`;return`<div style="width:${p.toFixed(2)}%;background:${w};height:100%;" title="${n(s)}"></div>`}).join(""),T=i.map(({span:v,sec:m})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ae[v.status]||"#64748b"};"></i>${n(Q[v.status]||v.status)} #${v.attempt}</span>
      <span class="task-id">${X(v.startedAtUtc)} \u2192 ${v.endedAtUtc?X(v.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${ne(m)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${ne(d)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${T}</div>
    </div>
  `}function $e(t){let e=t.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${t.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(t.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',i=t.commits.length>0?t.commits.map(d=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(d.shortHash)}</span>
          <span>${n(d.subject)}</span>
          <span class="task-id">${n(d.author)} \xB7 ${X(d.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(t.branchName||"-")} vs ${n(t.baseRef||"-")}\uFF08\u9886\u5148 ${t.aheadCount} / \u843D\u540E ${t.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${t.worktreeExists?"\u662F":"\u5426"} ${t.note?`\xB7 ${n(t.note)}`:""}</div>
    </div>
    ${e}
    <div style="margin-top:6px;">${i}</div>
    ${t.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(t.diffStat)}</pre>`:""}
  `}function Ie(t,e,i,d){let o=(w,s)=>{let u=document.getElementById(w);u&&(u.onclick=()=>{s().catch(a=>f(a.message))})},T=document.getElementById("actEdit");T&&(T.onclick=()=>d.onEditTask(t));let v=document.getElementById("actCreateSub");v&&(v.onclick=()=>d.onCreateSubtask(t.id));let m=document.getElementById("copySessionBtn");m&&(m.onclick=()=>{navigator.clipboard.writeText(e),f("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(w=>{w.onclick=()=>d.onSelectTask(Number(w.dataset.jumpTask))}),o("actPublish",async()=>{await i.publishTask(t.id),f(`\u5DE5\u5355 #${t.id} \u5DF2\u53D1\u5E03`),await d.onRefresh()}),o("actForceWake",async()=>{await i.forceWake(t.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),f(`\u5DE5\u5355 #${t.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await d.onRefresh()}),o("actSwitchNew",async()=>{await i.switchToNewSession(t.id),f(`\u5DE5\u5355 #${t.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await d.onRefresh()}),o("actApprove",async()=>{await i.approvePlan(t.id,!0),f(`\u5DE5\u5355 #${t.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await d.onRefresh()}),o("actMerge",async()=>{await i.submitForMerge(t.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),f(t.autoMerge?`\u5DE5\u5355 #${t.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${t.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await d.onRefresh()}),o("actComplete",async()=>{await i.completeTask(t.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),f(`\u5DE5\u5355 #${t.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await d.onRefresh()}),o("actRetry",async()=>{await i.retryTask(t.id),f(`\u5DE5\u5355 #${t.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await d.onRefresh()}),o("actCancel",async()=>{let w=document.getElementById("cancelPolicy").value,s=document.getElementById("cancelCleanWt").checked;await i.cancelTask(t.id,w,s),f(`\u5DE5\u5355 #${t.id} \u5DF2\u64A4\u9500`),await d.onRefresh()}),o("actInspectCommits",async()=>{let w=document.getElementById("commitInspectArea");w.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let s=await i.inspectCommits(t.id);w.innerHTML=$e(s)}),o("actAckMsgs",async()=>{await i.ackMessages(t.id),f("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await d.onRefresh()});let p=document.getElementById("sendMsgForm");p&&(p.onsubmit=w=>{w.preventDefault(),(async()=>{try{let s=document.getElementById("msgKind").value,u=document.getElementById("msgContent"),a=u.value.trim();if(!a)return;await i.sendMessage(t.id,a,s),u.value="",f("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await d.onRefresh()}catch(s){f(`\u53D1\u9001\u5931\u8D25\uFF1A${s.message}`)}})()})}function me(t,e){let i=document.getElementById("maintModal"),d=document.getElementById("maintModelAdapter"),o=document.getElementById("maintModelList"),T=document.getElementById("maintModelForm"),v=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),p=document.getElementById("maintModelDesc"),w=document.getElementById("maintWorktreeList"),s=document.getElementById("scanWorktreesBtn"),u=document.getElementById("cleanAllWorktreesBtn"),a=document.getElementById("cleanDeleteBranches"),l=null,C=[],H=()=>{if(!l)return;let b=d.value||l.config.defaultAdapter||"antigravity",A=l.modelsByAdapter?.[b]||[];o.innerHTML=A.length>0?A.map(P=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(P.displayName)}</strong>
              <span class="tag mono">${n(P.modelId)}</span>
              <span class="tag">${n(P.source)}</span>
              ${P.description?`<span class="task-id">${n(P.description)}</span>`:""}
            </div>
            ${P.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(P.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',o.querySelectorAll("[data-del-model]").forEach(P=>{P.onclick=()=>{let I=P.dataset.delModel;(async()=>{try{await t.deleteModel(b,I),f(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${I}`),await e()}catch(W){f(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}})()}})},B=()=>{if(C.length===0){w.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}w.innerHTML=C.map((b,A)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(b.worktreePath)}</div>
          <div class="task-id">${n(b.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(b.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${A}">\u6E05\u7406</button>
      </div>
    `).join(""),w.querySelectorAll("[data-clean-idx]").forEach(b=>{b.onclick=()=>{let A=C[Number(b.dataset.cleanIdx)];A&&(async()=>{try{let P=await t.cleanupOrphanWorktrees([A.worktreePath],a.checked);f(`\u5DF2\u6E05\u7406 ${P.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await D()}catch(P){f(`\u6E05\u7406\u5931\u8D25\uFF1A${P.message}`)}})()}})},D=async()=>{w.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{C=await t.listOrphanWorktrees(),B()}catch(b){w.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(b.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>i.classList.add("hidden"),d.onchange=H,s.onclick=()=>{D()},u.onclick=()=>{(async()=>{try{let b=await t.cleanupOrphanWorktrees([],a.checked);f(`\u5171\u6E05\u7406 ${b.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await D()}catch(b){f(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${b.message}`)}})()},T.addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let A=d.value||l?.config.defaultAdapter||"antigravity";await t.saveModel(A,v.value.trim(),m.value.trim(),p.value.trim()),T.reset(),f("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await e()}catch(A){f(`\u4FDD\u5B58\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(b){l=b,d.innerHTML=b.adapters.map(A=>`<option value="${n(A.name)}" ${A.name===b.config.defaultAdapter?"selected":""}>${n(A.name)}</option>`).join(""),H(),i.classList.remove("hidden"),D()},refresh(b){l=b,i.classList.contains("hidden")||H()}}}function pe(t,e,i){let d=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),T=document.getElementById("scheduleForm"),v=document.getElementById("scheduleFormTitle"),m=document.getElementById("schName"),p=document.getElementById("schKind"),w=document.getElementById("schIntervalWrap"),s=document.getElementById("schCronWrap"),u=document.getElementById("schIntervalMinutes"),a=document.getElementById("schCronExpr"),l=document.getElementById("schCronPreset"),C=document.getElementById("schTitleTemplate"),H=document.getElementById("schDesc"),B=document.getElementById("schPriority"),D=document.getElementById("schMode"),b=document.getElementById("schAutoMerge"),A=document.getElementById("schAdapter"),P=document.getElementById("schModel"),I=document.getElementById("schPreset"),W=document.getElementById("schTagPicker"),c=document.getElementById("schEnabled"),R=document.getElementById("schPublish"),L=null,M=null,_=new Set,r=()=>{let $=p.value==="Cron";w.classList.toggle("hidden",$),s.classList.toggle("hidden",!$)},Y=($,U)=>{if(!L)return;let g=L.modelsByAdapter?.[$]||[],q=g.map(h=>`<option value="${n(h.modelId)}">${n(h.displayName)} (${n(h.modelId)})</option>`);U&&!g.some(h=>h.modelId===U)&&q.unshift(`<option value="${n(U)}">${n(U)}</option>`),P.innerHTML=q.join("")||'<option value="pro">pro</option>',U?P.value=U:L.config.defaultModel&&g.some(h=>h.modelId===L.config.defaultModel)&&(P.value=L.config.defaultModel)},G=($,U,g)=>{if(!L)return;let q=[...new Set([L.config.defaultAdapter,...L.adapters.map(x=>x.name)])];A.innerHTML=q.map(x=>`<option value="${n(x)}">${n(x)}</option>`).join("");let h=$||L.config.defaultAdapter||"antigravity";A.value=h,Y(h,U);let k=[...new Set(["default",...L.config.verifyPresets||[],"skip"])];I.innerHTML=k.map(x=>`<option value="${n(x)}">${x==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":x==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(x)}</option>`).join(""),I.value=g||"default";let j=te(L.snapshot.tags||[]);if(j.length===0){W.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}W.innerHTML=j.map(({tag:x,depth:K})=>`
      <label class="picker-row" style="padding-left:${K*14+4}px;">
        <input type="checkbox" data-sch-tag="${x.id}" ${_.has(x.id)?"checked":""} />
        <span class="color-dot" style="background:${n(x.color)};"></span>
        <span class="picker-text">${n(x.name)}</span>
      </label>
    `).join(""),W.querySelectorAll("[data-sch-tag]").forEach(x=>{x.onchange=()=>{let K=Number(x.dataset.schTag);x.checked?_.add(K):_.delete(K)}})},N=()=>{M=null,_=new Set,v.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",T.reset(),p.value="Interval",u.value="60",a.value="0 9 * * *",l.value="",B.value="50",D.value="AutoImplement",b.value=L?.config.autoMergeByDefault===!1?"false":"true",c.checked=!0,R.checked=!0,r(),G()},y=$=>{M=$.id,_=new Set($.tagIds||[]),v.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${$.id}\uFF1A${$.name}`,m.value=$.name,p.value=$.scheduleKind,u.value=String($.intervalMinutes||60),a.value=$.cronExpression||"0 9 * * *",l.value="",C.value=$.taskTitleTemplate,H.value=$.taskDescription||"",B.value=String($.priority),D.value=$.executionMode,b.value=$.autoMerge?"true":"false",c.checked=$.enabled,R.checked=$.publishImmediately,r(),G($.adapterName,$.model,$.verifyPreset)},E=$=>{if($.scheduleKind==="Cron")return`Cron: ${$.cronExpression||"-"}`;let U=$.intervalMinutes;return U%1440===0?`\u6BCF ${U/1440} \u5929`:U%60===0?`\u6BCF ${U/60} \u5C0F\u65F6`:`\u6BCF ${U} \u5206\u949F`},V=()=>{if(!L)return;let $=L.snapshot.scheduledTasks||[];if($.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=$.map(g=>{let q=g.lastTaskStatus?Q[g.lastTaskStatus]||g.lastTaskStatus:"\u5DF2\u79FB\u9664",h=!!(g.lastTaskId&&g.lastTaskStatus&&!["Done","Cancelled"].includes(g.lastTaskStatus)),k=g.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${g.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${g.lastTaskId} [${n(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',j=g.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(g.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${g.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${g.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${g.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${g.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${g.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(g.name)}</strong>
              <span class="tag ${g.enabled?"tag-hash":""}">${g.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(E(g))}</span>
              ${h?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${g.id} \xB7 \u7D2F\u8BA1 ${g.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(g.taskTitleTemplate)} \xB7 ${n(g.model)} \xB7 P${g.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${g.enabled?n(X(g.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${g.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(X(g.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${k}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${g.id}" data-next-enabled="${g.enabled?"false":"true"}">${g.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${g.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${g.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${g.id}">\u5220\u9664</button>
            </div>
          </div>
          ${j}
        </div>
      `}).join("");let U=new Map($.map(g=>[g.id,g]));o.querySelectorAll("[data-jump-sch-task]").forEach(g=>{g.onclick=()=>{d.classList.add("hidden"),i(Number(g.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(g=>{g.onclick=()=>{let q=Number(g.dataset.toggleSch),h=g.dataset.nextEnabled==="true";(async()=>{try{await t.toggleSchedule(q,h),f(h?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await e()}catch(k){f(`\u5207\u6362\u5931\u8D25\uFF1A${k.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(g=>{g.onclick=()=>{let q=Number(g.dataset.triggerSch);(async()=>{try{let h=await t.triggerScheduleNow(q);f(h.message||(h.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await e()}catch(h){f(`\u89E6\u53D1\u5931\u8D25\uFF1A${h.message}`)}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(g=>{g.onclick=()=>{let q=Number(g.dataset.clearSchWarn);(async()=>{try{await t.clearScheduleWarning(q),f("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await e()}catch(h){f(`\u6D88\u9664\u5931\u8D25\uFF1A${h.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(g=>{g.onclick=()=>{let q=U.get(Number(g.dataset.editSch));q&&y(q)}}),o.querySelectorAll("[data-del-sch]").forEach(g=>{g.onclick=()=>{let q=Number(g.dataset.delSch);(async()=>{try{await t.deleteSchedule(q),f("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),M===q&&N(),await e()}catch(h){f(`\u5220\u9664\u5931\u8D25\uFF1A${h.message}`)}})()}})};return p.onchange=r,A.onchange=()=>Y(A.value),l.onchange=()=>{l.value&&(a.value=l.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>d.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>N(),T.addEventListener("submit",$=>{$.preventDefault(),(async()=>{try{let U={name:m.value.trim(),enabled:c.checked,scheduleKind:p.value,intervalMinutes:Number(u.value)||60,cronExpression:p.value==="Cron"?a.value.trim():null,taskTitleTemplate:C.value.trim(),taskDescription:H.value.trim(),priority:Number(B.value)||50,executionMode:D.value,autoMerge:b.value==="true",adapterName:A.value,model:P.value,verifyPreset:I.value,tagIds:[..._],publishImmediately:R.checked};M!==null?(await t.updateSchedule(M,U),f("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await t.createSchedule(U),f("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),N(),await e()}catch(U){f(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${U.message}`)}})()}),{open($){L=$,N(),V(),d.classList.remove("hidden")},refresh($){L=$,d.classList.contains("hidden")||V()}}}function ge(t,e){let i=document.getElementById("tagModal"),d=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),T=document.getElementById("tagFormTitle"),v=document.getElementById("tagName"),m=document.getElementById("tagParent"),p=document.getElementById("tagColor"),w=document.getElementById("tagDesc"),s=document.getElementById("tagDefaultModel"),u=document.getElementById("tagDefaultPreset"),a=document.getElementById("tagPromptHint"),l=document.getElementById("tagSortOrder"),C=document.getElementById("tagDeletePolicy"),H=null,B=null,D=I=>{if(!H)return;let W=te(H.snapshot.tags||[]);m.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...W.filter(M=>M.tag.id!==I).map(M=>`<option value="${M.tag.id}">${"\u3000".repeat(M.depth)}${n(M.tag.name)}</option>`)].join("");let c=H.config.defaultAdapter||"antigravity",R=H.modelsByAdapter?.[c]||[];s.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...R.map(M=>`<option value="${n(M.modelId)}">${n(M.displayName)} (${n(M.modelId)})</option>`)].join("");let L=[...new Set(["default",...H.config.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...L.map(M=>`<option value="${n(M)}">${M==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":M==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(M)}</option>`)].join("")},b=(I=null)=>{B=null,T.textContent=I?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${I}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",o.reset(),p.value="#4f8cff",l.value="0",D(null),m.value=I?String(I):""},A=I=>{B=I.id,T.textContent=`\u7F16\u8F91\u6807\u7B7E #${I.id}\uFF1A${I.name}`,D(I.id),v.value=I.name,m.value=I.parentId?String(I.parentId):"",p.value=I.color||"#4f8cff",w.value=I.description||"",s.value=I.defaultModel||"",u.value=I.defaultVerifyPreset||"",a.value=I.promptHint||"",l.value=String(I.sortOrder||0)},P=()=>{if(!H)return;let I=te(H.snapshot.tags||[]);if(I.length===0){d.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}d.innerHTML=I.map(({tag:c,depth:R})=>`
      <div class="tag-tree-row" style="padding-left:${R*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(c.color)};"></span>
          <strong>${n(c.name)}</strong>
          ${c.defaultModel?`<span class="tag">${n(c.defaultModel)}</span>`:""}
          ${c.defaultVerifyPreset?`<span class="tag">${n(c.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${c.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${c.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${c.id}">\u5220</button>
        </div>
      </div>
    `).join("");let W=new Map((H.snapshot.tags||[]).map(c=>[c.id,c]));d.querySelectorAll("[data-add-child]").forEach(c=>{c.onclick=()=>b(Number(c.dataset.addChild))}),d.querySelectorAll("[data-edit-tag]").forEach(c=>{c.onclick=()=>{let R=W.get(Number(c.dataset.editTag));R&&A(R)}}),d.querySelectorAll("[data-del-tag]").forEach(c=>{c.onclick=()=>{let R=Number(c.dataset.delTag);(async()=>{try{await t.deleteTag(R,C.value),f("\u6807\u7B7E\u5DF2\u79FB\u9664"),B===R&&b(),await e()}catch(L){f(`\u5220\u9664\u5931\u8D25\uFF1A${L.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>i.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>b(),o.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let W=m.value?Number(m.value):null,c={name:v.value.trim(),color:p.value||"#4f8cff",description:w.value.trim(),sortOrder:Number(l.value)||0};B!==null?(W!==null?c.parentId=W:c.clearParentId=!0,s.value?c.defaultModel=s.value:c.clearDefaultModel=!0,u.value?c.defaultVerifyPreset=u.value:c.clearDefaultVerifyPreset=!0,a.value.trim()?c.promptHint=a.value.trim():c.clearPromptHint=!0,await t.updateTag(B,c),f("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(W!==null&&(c.parentId=W),s.value&&(c.defaultModel=s.value),u.value&&(c.defaultVerifyPreset=u.value),a.value.trim()&&(c.promptHint=a.value.trim()),await t.createTag(c),f("\u6807\u7B7E\u5DF2\u521B\u5EFA")),b(),await e()}catch(W){f(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${W.message}`)}})()}),{open(I){H=I,b(),P(),i.classList.remove("hidden")},refresh(I){H=I,i.classList.contains("hidden")||P()}}}function he(t,e){let i=document.getElementById("taskModal"),d=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),T=document.getElementById("inTitle"),v=document.getElementById("inDesc"),m=document.getElementById("inPriority"),p=document.getElementById("inMode"),w=document.getElementById("inAutoMerge"),s=document.getElementById("inParentTask"),u=document.getElementById("inAdapter"),a=document.getElementById("inModelSelect"),l=document.getElementById("customModelWrap"),C=document.getElementById("inCustomModel"),H=document.getElementById("inSaveCustomModel"),B=document.getElementById("inPreset"),D=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),P=document.getElementById("depSearchInput"),I=document.getElementById("depShowDone"),W=document.getElementById("depSelectedChips"),c=document.getElementById("depPicker"),R=document.getElementById("submitTaskBtn"),L=null,M=null,_=new Set,r=new Set,Y=!1,G=!1,N=(h,k)=>{if(!L)return;let j=L.modelsByAdapter?.[h]||[],x=j.some(J=>J.modelId.toLowerCase()===k.toLowerCase()),K=j.map(J=>`<option value="${n(J.modelId)}">${n(J.displayName)} (${n(J.modelId)})</option>`).join("");if(a.innerHTML=`${K}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,x){let J=j.find(z=>z.modelId.toLowerCase()===k.toLowerCase());a.value=J.modelId,l.classList.add("hidden"),C.value=""}else k?(a.value="__custom__",l.classList.remove("hidden"),C.value=k):j.length>0&&(a.value=j[0].modelId,l.classList.add("hidden"))},y=()=>{if(!L)return;let h=te(L.snapshot.tags||[]);if(h.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=h.map(({tag:k,depth:j})=>{let x=r.has(k.id)?"checked":"",K=[k.defaultModel?`\u6A21\u578B:${k.defaultModel}`:"",k.defaultVerifyPreset?`\u9A8C\u8BC1:${k.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${j*14+4}px;">
          <input type="checkbox" value="${k.id}" ${x} />
          <span class="color-dot" style="background:${n(k.color)};"></span>
          <span>${n(k.name)}</span>
          ${K?`<span class="task-id">(${n(K)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(k=>{k.onchange=()=>{let j=Number(k.value);k.checked?r.add(j):r.delete(j),!M&&L&&E(L.snapshot.tags)}})},E=h=>{let k=new Map(h.map(K=>[K.id,K])),j=null,x=null;for(let K of r){let J=K,z=new Set;for(;J&&!z.has(J);){z.add(J);let S=k.get(J);if(!S)break;!j&&S.defaultModel&&(j=S.defaultModel),!x&&S.defaultVerifyPreset&&(x=S.defaultVerifyPreset),J=S.parentId}}!Y&&j&&N(u.value,j),!G&&x&&(B.value=x)},V=()=>{if(!L)return;let h=L.snapshot.tasks,k=new Map((L.snapshot.tags||[]).map(S=>[S.id,S])),j=new Map(h.map(S=>[S.id,S])),x=P.value.trim().toLowerCase(),K=I.checked,J=M?.id??-1;_.size===0?W.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(W.innerHTML=[..._].map(S=>{let O=j.get(S),se=O?`#${O.id} ${O.title}`:`#${S}`;return`<span class="chip">#${S} ${n(O?O.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${S}" title="${n(se)}">\xD7</button></span>`}).join(""),W.querySelectorAll("[data-remove-dep]").forEach(S=>{S.onclick=()=>{_.delete(Number(S.dataset.removeDep)),V()}}));let z=h.filter(S=>S.id!==J&&S.status!=="Cancelled").filter(S=>K||S.status!=="Done"||_.has(S.id)).filter(S=>{if(!x)return!0;let O=x.startsWith("#")?x.slice(1):x,se=(S.tagIds||[]).map(oe=>k.get(oe)?.name||"").join(" ").toLowerCase();return String(S.id).includes(O)||S.title.toLowerCase().includes(x)||(Q[S.status]||S.status).toLowerCase().includes(x)||se.includes(x)}).sort((S,O)=>{let se=S.status==="Done"?1:0,oe=O.status==="Done"?1:0;return se!==oe?se-oe:O.id-S.id});c.innerHTML=z.length>0?z.slice(0,80).map(S=>{let O=_.has(S.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${S.id}" ${O} />
              <span class="status-badge st-${n(S.status)}">${n(Q[S.status]||S.status)}</span>
              <span class="task-id">#${S.id}</span>
              <span class="picker-text">${n(S.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',c.querySelectorAll('input[type="checkbox"]').forEach(S=>{S.onchange=()=>{let O=Number(S.value);S.checked?_.add(O):_.delete(O),V()}})};u.onchange=()=>{let h=a.value==="__custom__"?C.value.trim():a.value;N(u.value,h)},a.onchange=()=>{Y=!0,a.value==="__custom__"?(l.classList.remove("hidden"),C.focus()):l.classList.add("hidden")},B.onchange=()=>{G=!0},P.oninput=V,I.onchange=V;let $=(h,k,j,x,K,J)=>{L=h,u.innerHTML=h.adapters.map(O=>`<option value="${n(O.name)}">${n(O.name)} (${O.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),u.value=x;let z=[...new Set(["default",...h.config.verifyPresets||[],"skip"])];B.innerHTML=z.map(O=>`<option value="${n(O)}">${O==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":O==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(O)}</option>`).join(""),B.value=z.includes(J)?J:"default";let S=h.snapshot.tasks.filter(O=>O.id!==k&&O.status!=="Cancelled");s.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...S.map(O=>`<option value="${O.id}">#${O.id} [${n(Q[O.status]||O.status)}] ${n(O.title)}</option>`)].join(""),s.value=j?String(j):"",N(x,K),P.value="",I.checked=!1,H.checked=!1,y(),V()},U=(h,k=null)=>{M=null,Y=!1,G=!1,_=new Set,r=new Set,d.textContent=k?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${k}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",R.textContent="\u521B\u5EFA\u5DE5\u5355",D.classList.remove("hidden"),o.reset(),m.value="50",p.value="AutoImplement",w.value=h.config.autoMergeByDefault?"true":"false",b.checked=!0,$(h,null,k,h.config.defaultAdapter||"antigravity",h.config.defaultModel||"pro","default"),i.classList.remove("hidden"),T.focus()},g=(h,k)=>{M=k,Y=!0,G=!0,_=new Set(k.dependencyIds||[]),r=new Set(k.tagIds||[]),d.textContent=`\u7F16\u8F91\u5DE5\u5355 #${k.id}`,R.textContent="\u4FDD\u5B58\u4FEE\u6539",D.classList.add("hidden"),T.value=k.title,v.value=k.description,m.value=String(k.priority),p.value=k.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",w.value=k.autoMerge?"true":"false",$(h,k.id,k.parentTaskId??null,k.adapterName,k.model,k.verifyPreset),i.classList.remove("hidden")},q=()=>{i.classList.add("hidden"),M=null};return document.getElementById("closeTaskModalBtn").onclick=q,document.getElementById("cancelTaskModalBtn").onclick=q,o.addEventListener("submit",h=>{h.preventDefault(),(async()=>{try{let k=u.value,j=a.value==="__custom__",x=j?C.value.trim():a.value;if(!x){f("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}j&&H.checked&&await t.saveModel(k,x,x,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let K=s.value,J=K?Number(K):void 0,z={title:T.value.trim(),description:v.value.trim(),priority:Number(m.value),executionMode:p.value,autoMerge:w.value==="true",adapterName:k,model:x,verifyPreset:B.value,dependencyIds:[..._],tagIds:[...r]};if(M)J?z.parentTaskId=J:z.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(M.status)||delete z.dependencyIds,await t.updateTask(M.id,z),f(`\u5DE5\u5355 #${M.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{J&&(z.parentTaskId=J),z.publishImmediately=b.checked;let S=await t.createTask(z);f(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${S.id}`)}q(),await e()}catch(k){f(`\u64CD\u4F5C\u5931\u8D25\uFF1A${k.message}`)}})()}),{openCreate:U,openEdit:g,close:q}}function ve(t,e,i,d,o){let{snapshot:T}=i,v=new Map(T.tags.map(u=>[u.id,u])),m=new Map((T.scheduledTasks||[]).map(u=>[u.id,u])),p=new Map;for(let u of T.scheduledTasks||[])if(u.hasOverlapWarning&&u.lastTaskId){let a=p.get(u.lastTaskId)||[];a.push(u),p.set(u.lastTaskId,a)}let w=new Set(T.staleSessionTaskIds||[]),s=T.unreadMessageCounts||{};e.innerHTML=[`<button class="tab-btn ${d==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${T.tasks.length})</button>`,...le.map(u=>{let a=T.tasks.filter(l=>u.statuses.includes(l.status)).length;return`<button class="tab-btn ${d===u.key?"active":""}" data-tab="${u.key}">${n(u.title)} (${a})</button>`})].join(""),e.querySelectorAll(".tab-btn").forEach(u=>{u.onclick=()=>o.onMobileTabChange(u.dataset.tab||"all")}),t.className="board-grid",t.innerHTML=le.map(u=>{let a=T.tasks.filter(H=>u.statuses.includes(H.status)),l=d!=="all"&&d!==u.key?"mobile-hidden":"",C=a.map(H=>we(H,i,v,m,p,w,s)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${l}">
        <div class="column-header">
          <span>${n(u.title)}</span>
          <span class="column-count">${a.length}</span>
        </div>
        <div class="column-list">${C}</div>
      </section>
    `}).join(""),t.querySelectorAll(".card").forEach(u=>{u.onclick=()=>o.onSelectTask(Number(u.dataset.taskId))}),t.querySelectorAll(".card-force-wake").forEach(u=>{u.onclick=a=>{a.stopPropagation(),o.onForceWake(Number(u.dataset.taskId))}})}function we(t,e,i,d,o,T,v){let m=[`<span class="tag tag-prio">P${t.priority}</span>`];if(t.parentTaskId&&m.push(`<span class="tag tag-parent">\u2191 #${t.parentTaskId}</span>`),t.scheduledTaskId){let a=d.get(t.scheduledTaskId),l=a?`\u23F1 ${a.name}`:`\u23F1 \u5B9A\u65F6#${t.scheduledTaskId}`;m.push(`<span class="tag tag-schedule">${n(l)}</span>`)}for(let a of t.tagIds||[]){let l=i.get(a);l&&m.push(`<span class="tag tag-custom" style="border-color:${n(l.color)};color:${n(l.color)};">${n(l.name)}</span>`)}if(t.executionMode==="PlanOnly"&&m.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!t.autoMerge&&t.executionMode!=="ExternalSession"&&m.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),t.executionMode==="ExternalSession"&&(m.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),t.autoCompleteOnIdlePush&&t.status==="Running"&&m.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),t.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(t.status)){let a=(e.connectedWaiterTaskIds||[]).includes(t.id);m.push(`<span class="tag ${a?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${a?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(t.status==="Waiting"){let a=(e.connectedCollabWaiterTaskIds||[]).includes(t.id),l=t.waitingForTaskIds?.length?t.waitingForTaskIds.map(C=>`#${C}`).join(","):"\u4FE1\u7BB1";m.push(`<span class="tag tag-wait">\u7B49 ${l} \xB7 ${n(ie(t.waitTimeoutAtUtc))}</span>`),m.push(`<span class="tag ${a?"tag-hash":"tag-warn"}">${a?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}t.dependencyIds?.length&&m.push(`<span class="tag">\u524D\u7F6E ${t.dependencyIds.map(a=>`#${a}`).join(",")}</span>`),t.mergedCommitHash?m.push(`<span class="tag tag-hash">${n(Z(t.mergedCommitHash))}</span>`):t.deliveredBranchHash&&m.push(`<span class="tag tag-branch">\u5206\u652F@${n(Z(t.deliveredBranchHash))}</span>`);let p=v[String(t.id)]||0;p>0&&m.push(`<span class="tag tag-msg">\u2709 ${p} \u672A\u8BFB</span>`);let w=o.get(t.id)||[];for(let a of w)m.push(`<span class="tag tag-err" title="${n(a.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(a.name)} (\u8DF3${a.skippedCount}\u6B21)</span>`);T.has(t.id)&&m.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),t.status==="Failed"&&m.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let s=t.status==="Waiting"?`<div style="margin-top:6px;"><button class="btn btn-warn btn-sm card-force-wake" data-task-id="${t.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button></div>`:"",u=w.length>0?"card-schedule-warn":"";return`
    <article class="card ${t.status==="PlanReady"?"card-plan-ready":""} ${t.status==="Waiting"?"card-waiting":""} ${u}" data-task-id="${t.id}">
      <div class="card-top">
        <span class="task-id">#${t.id} \xB7 ${n(t.model)}</span>
        <span class="status-badge st-${n(t.status)}">${n(Q[t.status]||t.status)}</span>
      </div>
      <div class="card-title">${n(t.title)}</div>
      <div class="card-meta">${m.join("")}</div>
      ${s}
    </article>
  `}function ye(t,e,i,d){t.className="timeline-page";let o=new Map(i.map(l=>[l.id,l])),T=new Date(e.windowStartUtc).getTime(),v=Math.max(T+6e4,new Date(e.windowEndUtc).getTime()),m=v-T,p=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${e.peakActiveConcurrency} / ${e.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(e.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(e.tasks.length),accent:"var(--text)"},...e.stageSummaries.filter(l=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(l.status)).map(l=>({label:`${Q[l.status]||l.status} \u5E73\u5747\u8017\u65F6`,value:`${ne(l.averageSeconds)} (${l.spanCount}\u6B21)`,accent:ae[l.status]||"var(--text-muted)"}))],w=Se(e,T,v),s=Date.now(),u=e.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':e.tasks.map(l=>{let C=l.tagIds.map(B=>{let D=o.get(B);return D?`<span class="tag tag-custom" style="border-color:${n(D.color)};color:${n(D.color)};">${n(D.name)}</span>`:""}).join(""),H=l.spans.map(B=>{let D=Math.max(T,new Date(B.startedAtUtc).getTime()),b=Math.min(v,B.endedAtUtc?new Date(B.endedAtUtc).getTime():s);if(b<=D)return"";let A=(D-T)/m*100,P=Math.max(.5,(b-D)/m*100),I=ae[B.status]||"#64748b",W=Math.max(0,(b-D)/1e3),c=`${Q[B.status]||B.status}\uFF08\u7B2C ${B.attempt} \u6B21\uFF09
${X(B.startedAtUtc)} ~ ${B.endedAtUtc?X(B.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${ne(W)}${B.note?`
\u8BF4\u660E\uFF1A${B.note}`:""}`;return`<div class="gantt-seg" style="left:${A.toFixed(3)}%;width:${P.toFixed(3)}%;background:${I};" title="${n(c)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${l.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${l.taskId}</span>
                <span>${n(l.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(l.currentStatus)}">${n(Q[l.currentStatus]||l.currentStatus)}</span>
                <span class="task-id">${n(l.model)}</span>
                ${C}
              </div>
            </div>
            <div class="gantt-track">${H}</div>
          </div>
        `}).join(""),a=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(l=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ae[l]};"></i>
      ${n(Q[l])}
    </span>
  `).join("");t.innerHTML=`
    <section class="kpi-grid">
      ${p.map(l=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(l.label)}</div>
          <div class="kpi-value" style="color:${l.accent};">${n(l.value)}</div>
        </div>
      `).join("")}
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <div>
          <h3>\u65F6\u95F4 - \u5E76\u884C\u5EA6\u8D8B\u52BF</h3>
          <span class="task-id">${ee(e.windowStartUtc)} \uFF5E ${ee(e.windowEndUtc)}</span>
        </div>
        <div class="legend-bar">
          <span class="legend-item"><i class="legend-dot" style="background:#4f8cff;"></i>\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f97316;"></i>\u534F\u4F5C\u7B49\u5F85</span>
          <span class="legend-item"><i class="legend-dot" style="background:#22d3ee;"></i>\u5408\u5E76\u961F\u5217</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f5b642;"></i>\u5F85\u6279\u65B9\u6848</span>
          <span class="legend-item"><i class="legend-dash"></i>\u5E76\u53D1\u4E0A\u9650(${e.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap">${w}</div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u7518\u7279\u6761\uFF08\u70B9\u51FB\u5DE5\u5355\u67E5\u770B\u8BE6\u60C5\uFF09</h3>
        <div class="legend-bar">${a}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${ee(e.windowStartUtc)}</span>
          <span>${ee(new Date(T+m*.25).toISOString())}</span>
          <span>${ee(new Date(T+m*.5).toISOString())}</span>
          <span>${ee(new Date(T+m*.75).toISOString())}</span>
          <span>${ee(e.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${u}</div>
    </section>
  `,t.querySelectorAll(".gantt-row").forEach(l=>{l.onclick=()=>d(Number(l.dataset.taskId))})}function Se(t,e,i){let u=Math.max(1,i-e),a=t.concurrencySeries||[],l=a.reduce((c,R)=>Math.max(c,R.activeExecutionCount,R.waitingCount,R.mergeQueuedCount,R.planReadyCount),0),C=Math.max(t.maxConcurrency+1,l+1,2),H=c=>36+(new Date(c).getTime()-e)/u*870,B=c=>154-c/C*140,D=(c,R)=>{if(a.length===0)return"";let L=`M ${H(a[0].atUtc).toFixed(1)} ${B(c(a[0])).toFixed(1)}`;for(let M=1;M<a.length;M++){let _=B(c(a[M-1])).toFixed(1),r=H(a[M].atUtc).toFixed(1),Y=B(c(a[M])).toFixed(1);L+=` L ${r} ${_} L ${r} ${Y}`}if(R){let M=H(a[a.length-1].atUtc).toFixed(1),_=H(a[0].atUtc).toFixed(1),r=154 .toFixed(1);L+=` L ${M} ${r} L ${_} ${r} Z`}return L},b=[],A=C>6?Math.ceil(C/4):1;for(let c=0;c<=C;c+=A){let R=B(c);b.push(`
      <line x1="36" y1="${R.toFixed(1)}" x2="906" y2="${R.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="30" y="${(R+4).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="10">${c}</text>
    `)}let P=B(t.maxConcurrency),W=[0,.25,.5,.75,1].map(c=>{let R=36+c*870,L=ee(new Date(e+c*u).toISOString());return`<text x="${R.toFixed(1)}" y="174" text-anchor="middle" fill="#93a0b8" font-size="10">${L}</text>`}).join("");return`
    <svg viewBox="0 0 920 180" class="concurrency-svg" preserveAspectRatio="none">
      ${b.join("")}
      <line x1="36" y1="${P.toFixed(1)}" x2="906" y2="${P.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      <path d="${D(c=>c.activeExecutionCount,!0)}" fill="rgba(79,140,255,0.22)" />
      <path d="${D(c=>c.activeExecutionCount,!1)}" fill="none" stroke="#4f8cff" stroke-width="2" />
      <path d="${D(c=>c.waitingCount,!1)}" fill="none" stroke="#f97316" stroke-width="1.6" />
      <path d="${D(c=>c.mergeQueuedCount,!1)}" fill="none" stroke="#22d3ee" stroke-width="1.6" />
      <path d="${D(c=>c.planReadyCount,!1)}" fill="none" stroke="#f5b642" stroke-width="1.5" />
      ${W}
    </svg>
  `}function fe(t,e,i,d){t.className="tree-page";let o=e.snapshot.tasks,T=new Map(e.snapshot.tags.map(a=>[a.id,a])),v=new Map(o.map(a=>[a.id,a])),m=new Map;for(let a of o){let l=a.parentTaskId&&v.has(a.parentTaskId)?a.parentTaskId:null,C=m.get(l)||[];C.push(a),m.set(l,C)}for(let a of m.values())a.sort((l,C)=>C.priority-l.priority||l.id-C.id);let p=new Set,w=(a,l)=>{if(p.has(a.id))return"";p.add(a.id);let C=m.get(a.id)||[],H=C.filter(P=>P.status==="Done").length,B=C.length>0?`<span class="tag tag-hash">\u5B50\u5355 ${H}/${C.length}</span>`:"",D=(a.tagIds||[]).map(P=>{let I=T.get(P);return I?`<span class="tag tag-custom" style="border-color:${n(I.color)};color:${n(I.color)};">${n(I.name)}</span>`:""}).join(""),b=a.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${a.dependencyIds.map(P=>`#${P}`).join(", ")}</span>`:"",A=a.mergedCommitHash?`<span class="tag tag-hash">${n(Z(a.mergedCommitHash))}</span>`:a.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(a.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${l*22}px;">
        <div class="tree-node-card" data-task-id="${a.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(a.status)}">${n(Q[a.status]||a.status)}</span>
            <span class="task-id">#${a.id}</span>
            <strong class="tree-node-title">${n(a.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${a.priority}</span>
            <span class="tag">${n(a.model)}</span>
            ${B}
            ${D}
            ${b}
            ${A}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${a.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${C.map(P=>w(P,l+1)).join("")}
      </div>
    `},s=m.get(null)||[],u=s.length>0?s.map(a=>w(a,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';t.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${o.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${u}</div>
    </div>
  `,t.querySelectorAll(".tree-node-card").forEach(a=>{a.onclick=()=>i(Number(a.dataset.taskId))}),t.querySelectorAll(".tree-add-sub").forEach(a=>{a.onclick=l=>{l.stopPropagation(),d(Number(a.dataset.parentId))}})}function Te(t){let e=null,i=null,d=null,o="board",T="all",v=!1,m,p={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0},w=document.getElementById("mainContent"),s=document.getElementById("filterTabs"),u=document.getElementById("scheduleWarningBar"),a=document.getElementById("scheduleManagerBtn"),l=document.getElementById("filterTimePreset"),C=document.getElementById("customTimeWrap"),H=document.getElementById("filterCustomFrom"),B=document.getElementById("filterCustomTo"),D=document.getElementById("filterTerminalOnly"),b=document.getElementById("filterTagSelect"),A=document.getElementById("filterIncludeChildTags"),P=document.getElementById("filterSearch"),I=document.getElementById("filterCountBadge"),W=he(t,async()=>{await N(!1)}),c=ge(t,async()=>{await N(!1)}),R=me(t,async()=>{await N(!1)}),L=pe(t,async()=>{await N(!1)},y=>{G(y,!1)});function M(y,E){if(e){f(`${y}\uFF1A${E}`);return}w.className="timeline-page",w.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(y)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(E)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let V=document.getElementById("retryBootBtn");V&&(V.onclick=()=>{N(!1)})}function _(){if(!e)return;let{snapshot:y,adapters:E}=e;document.getElementById("repoBadge").textContent=`${y.repositoryName} (${y.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${y.activeSlotCount} / ${y.maxConcurrency}`,document.getElementById("adapterBadges").innerHTML=E.map(h=>`<span class="pill ${h.isAvailable?"pill-ok":"pill-warn"}" title="${n(h.statusSummary)}">${n(h.name)}: ${h.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let V=document.getElementById("pauseDispatchBtn");V.textContent=y.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",V.className=y.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let $=y.scheduledTasks||[],U=$.filter(h=>h.hasOverlapWarning);if(U.length>0)a.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${U.length}`,a.className="btn btn-danger btn-sm";else{let h=$.filter(k=>k.enabled).length;a.textContent=h>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${h})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",a.className="btn btn-sm"}Y(U);let g=te(y.tags||[]),q=p.selectedTagId!==null?String(p.selectedTagId):"";b.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...g.map(h=>`<option value="${h.tag.id}">${"\u3000".repeat(h.depth)}${n(h.tag.name)}</option>`)].join(""),b.value=q,I.textContent=`\u663E\u793A ${y.tasks.length} / \u5171 ${y.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",o==="tree")}function r(){e&&(_(),o==="board"?(s.classList.remove("force-hidden"),ve(w,s,e,T,{onSelectTask:y=>{G(y,!1)},onForceWake:y=>{(async()=>{try{await t.forceWake(y,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),f(`\u5DE5\u5355 #${y} \u5DF2\u5F3A\u5236\u5524\u9192`),await N(!1)}catch(E){f(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${E.message}`)}})()},onMobileTabChange:y=>{T=y,r()}})):o==="timeline"?(s.classList.add("force-hidden"),i?ye(w,i,e.snapshot.tags||[],y=>{G(y,!1)}):(w.className="timeline-page",w.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(s.classList.add("force-hidden"),fe(w,e,y=>{G(y,!1)},y=>{e&&W.openCreate(e,y)})),c.refresh(e),R.refresh(e),L.refresh(e))}function Y(y){if(y.length===0){u.classList.add("hidden"),u.innerHTML="";return}u.classList.remove("hidden"),u.innerHTML=y.map(E=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(E.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${E.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${E.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${E.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${E.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${E.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),u.querySelectorAll("[data-warn-jump-task]").forEach(E=>{E.onclick=()=>{G(Number(E.dataset.warnJumpTask),!1)}}),u.querySelectorAll("[data-warn-open-sch]").forEach(E=>{E.onclick=()=>{e&&L.open(e)}}),u.querySelectorAll("[data-warn-clear-sch]").forEach(E=>{E.onclick=()=>{let V=Number(E.dataset.warnClearSch);(async()=>{try{await t.clearScheduleWarning(V),f("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await N(!1)}catch($){f(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${$.message}`)}})()}})}async function G(y,E){try{d=y;let V=await t.getTask(y);ue(V,t,{onRefresh:()=>N(!0),onSelectTask:$=>{G($,!1)},onEditTask:$=>{e&&W.openEdit(e,$)},onCreateSubtask:$=>{e&&W.openCreate(e,$)}},e?.snapshot.scheduledTasks||[])}catch(V){E||f(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${V.message}`)}}async function N(y=!1){if(!v){v=!0;try{let E=ce(p);e=await t.getSnapshot(E),o==="timeline"&&(i=await t.getTimeline(E)),r(),d!==null&&await G(d,!0)}catch(E){let V=E.message||String(E);e?y||f(`\u5237\u65B0\u5931\u8D25\uFF1A${V}`):M("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",V)}finally{v=!1}}}document.getElementById("refreshBtn").onclick=()=>{N(!1)},document.getElementById("createBtn").onclick=()=>{e&&W.openCreate(e,null)},a.onclick=()=>{e&&L.open(e)},document.getElementById("tagManagerBtn").onclick=()=>{e&&c.open(e)},document.getElementById("maintBtn").onclick=()=>{e&&R.open(e)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{d=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{o="board",r()},document.getElementById("viewTimelineBtn").onclick=()=>{o="timeline",r(),N(!1)},document.getElementById("viewTreeBtn").onclick=()=>{o="tree",r()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!e)return;let y=!e.snapshot.dispatchPaused;(async()=>{try{await t.updateRuntime(y,void 0),f(y?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await N(!1)}catch(E){f(`\u5207\u6362\u5931\u8D25\uFF1A${E.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!e)return;let y=Math.max(1,e.snapshot.maxConcurrency-1);t.updateRuntime(void 0,y).then(()=>N(!1)).catch(E=>f(E.message))},document.getElementById("incConcBtn").onclick=()=>{if(!e)return;let y=Math.min(32,e.snapshot.maxConcurrency+1);t.updateRuntime(void 0,y).then(()=>N(!1)).catch(E=>f(E.message))},l.onchange=()=>{p.timePreset=l.value,C.classList.toggle("hidden",p.timePreset!=="custom"),N(!1)},H.onchange=()=>{p.customFrom=H.value,N(!1)},B.onchange=()=>{p.customTo=B.value,N(!1)},D.onchange=()=>{p.filterTerminalOnly=D.checked,N(!1)},b.onchange=()=>{p.selectedTagId=b.value?Number(b.value):null,N(!1)},A.onchange=()=>{p.includeChildTags=A.checked,N(!1)},P.oninput=()=>{p.search=P.value,window.clearTimeout(m),m=window.setTimeout(()=>{N(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{p.timePreset="all",p.customFrom="",p.customTo="",p.filterTerminalOnly=!0,p.search="",p.selectedTagId=null,p.includeChildTags=!0,l.value="all",C.classList.add("hidden"),H.value="",B.value="",D.checked=!0,b.value="",A.checked=!0,P.value="",N(!1)},document.getElementById("attachForm").addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let E=await t.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),f(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${E.id}`),await N(!1)}catch(E){f(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${E.message}`)}})()}),window.addEventListener("error",y=>{M("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",y.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",y=>{let E=y.reason instanceof Error?y.reason.message:String(y.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");M("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",E)}),(async()=>{try{await t.connect(y=>{e=y,r()},()=>{N(!0)},y=>{let E=document.getElementById("bootSubText");E&&!e&&(E.textContent=y)}),e||await N(!1)}catch(y){M("\u8FDE\u63A5 AgentBoard \u5931\u8D25",y.message||String(y))}})()}function ke(t){let e=new URLSearchParams;for(let[d,o]of Object.entries(t))o==null||o===""||(Array.isArray(o)?o.length>0&&e.set(d,o.join(",")):e.set(d,String(o)));let i=e.toString();return i?`?${i}`:""}async function F(t,e={}){let i=await fetch(t,{headers:{"Content-Type":"application/json",...e.headers||{}},...e}),d=await i.text(),o=d?JSON.parse(d):{};if(!i.ok)throw new Error(o.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return o}var de=class{mode="web";async connect(e,i){let d=()=>{let o=new EventSource("/api/events");o.addEventListener("board_changed",()=>i()),o.onerror=()=>{o.close(),window.setTimeout(d,3e3)}};d()}getSnapshot(e){return F(`/api/board${ke(e)}`)}getTask(e){return F(`/api/tasks/${e}`)}createTask(e){return F("/api/tasks",{method:"POST",body:JSON.stringify(e)})}updateTask(e,i){return F(`/api/tasks/${e}`,{method:"PUT",body:JSON.stringify(i)})}attachSession(e){return F("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(e)})}publishTask(e){return F(`/api/tasks/${e}/publish`,{method:"POST"})}switchToNewSession(e){return F(`/api/tasks/${e}/switch-new-session`,{method:"POST"})}approvePlan(e,i){return F(`/api/tasks/${e}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:i})})}submitForMerge(e,i){return F(`/api/tasks/${e}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:i})})}completeTask(e,i){return F(`/api/tasks/${e}/complete`,{method:"POST",body:JSON.stringify({completionSummary:i})})}retryTask(e){return F(`/api/tasks/${e}/retry`,{method:"POST"})}cancelTask(e,i,d){return F(`/api/tasks/${e}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:i,cleanupWorktree:d})})}forceWake(e,i){return F(`/api/tasks/${e}/force-wake`,{method:"POST",body:JSON.stringify({reason:i})})}getTimeline(e){return F(`/api/analytics/timeline${ke(e)}`)}inspectCommits(e){return F(`/api/tasks/${e}/commits`)}sendMessage(e,i,d){return F(`/api/tasks/${e}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:d,content:i})})}ackMessages(e){return F(`/api/tasks/${e}/messages/ack`,{method:"POST",body:"{}"})}createTag(e){return F("/api/tags",{method:"POST",body:JSON.stringify(e)})}updateTag(e,i){return F(`/api/tags/${e}`,{method:"PUT",body:JSON.stringify(i)})}deleteTag(e,i){return F(`/api/tags/${e}?policy=${encodeURIComponent(i)}`,{method:"DELETE"})}saveModel(e,i,d,o){return F("/api/models",{method:"POST",body:JSON.stringify({adapterName:e,modelId:i,displayName:d,description:o})})}deleteModel(e,i){return F(`/api/models/${encodeURIComponent(e)}/${encodeURIComponent(i)}`,{method:"DELETE"})}updateRuntime(e,i){return F("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:e,maxConcurrency:i})})}listOrphanWorktrees(){return F("/api/maintenance/worktrees")}cleanupOrphanWorktrees(e,i){return F("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:e,deleteBranches:i})})}createSchedule(e){return F("/api/schedules",{method:"POST",body:JSON.stringify(e)})}updateSchedule(e,i){return F(`/api/schedules/${e}`,{method:"PUT",body:JSON.stringify(i)})}deleteSchedule(e){return F(`/api/schedules/${e}`,{method:"DELETE"})}toggleSchedule(e,i){return F(`/api/schedules/${e}/toggle`,{method:"POST",body:JSON.stringify({enabled:i})})}triggerScheduleNow(e){return F(`/api/schedules/${e}/trigger`,{method:"POST"})}clearScheduleWarning(e){return F(`/api/schedules/${e}/clear-warning`,{method:"POST"})}};Te(new de);})();
