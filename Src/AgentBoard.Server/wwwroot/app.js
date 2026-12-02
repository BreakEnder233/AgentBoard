(()=>{var re=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],J={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ae={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},le={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Z(e){return e?e.slice(0,10):""}function X(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ee(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),d=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),b=String(t.getMinutes()).padStart(2,"0");return`${s}-${d} ${o}:${b}`}function ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),d=t%60;if(s<60)return d>0?`${s}m ${d}s`:`${s}m`;let o=Math.floor(s/60),b=s%60;return b>0?`${o}h ${b}m`:`${o}h`}function ie(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${ne(t)}`}function y(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function te(e){let t=new Map,s=new Set(e.map(f=>f.id));for(let f of e){let c=f.parentId&&s.has(f.parentId)?f.parentId:null,u=t.get(c)||[];u.push(f),t.set(c,u)}for(let f of t.values())f.sort((c,u)=>c.sortOrder-u.sortOrder||c.id-u.id);let d=[],o=new Set,b=(f,c,u)=>{let $=t.get(f)||[];for(let I of $){if(o.has(I.id))continue;o.add(I.id);let a=u?`${u} / ${I.name}`:I.name;d.push({tag:I,depth:c,fullPath:a}),b(I.id,c+1,a)}};return b(null,0,""),d}function ce(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},s=new Date;if(e.timePreset==="today"){let d=new Date(s.getFullYear(),s.getMonth(),s.getDate());t.fromUtc=d.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let d=new Date(e.customTo);d.setHours(23,59,59,999),t.toUtc=d.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function ue(e,t,s,d=[]){let{detail:o,sessionOpenHint:b,liveSessionState:f,waiterConnected:c,collabWaiterConnected:u,mergeWaiterConnected:$,isStaleSession:I}=e,a=o.task;document.getElementById("detailId").textContent=`#${a.id}`;let i=document.getElementById("detailStatus");i.textContent=J[a.status]||a.status,i.className=`status-badge st-${a.status}`,document.getElementById("detailTitle").textContent=a.title;let r=[];["Done","Cancelled"].includes(a.status)||r.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),a.status==="Draft"&&r.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),a.status==="Waiting"&&r.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),a.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(a.status)&&r.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),a.status==="PlanReady"&&r.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),a.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(a.status)&&r.push(`<button class="btn btn-sm" id="actMerge">${a.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(a.status)&&r.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(a.status==="Failed"||a.status==="Cancelled")&&r.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),r.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>'),a.isArchived?r.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'):r.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u5185\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>');let v=[];a.isArchived&&v.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${X(a.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`);let B=d.filter(p=>p.hasOverlapWarning&&p.lastTaskId===a.id);for(let p of B)v.push(`<div class="banner banner-err">\u26A0 ${n(p.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${p.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);I&&v.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),o.unreadMessageCount>0&&!u&&v.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let P=o.tags?.length?o.tags.map(p=>`<span class="tag tag-custom" style="border-color:${n(p.color)};color:${n(p.color)};">${n(p.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',D=o.parentTask?`<button class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${n(J[o.parentTask.status]||o.parentTask.status)}] ${n(o.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',w=o.subtasks?.length?o.subtasks.map(p=>`
        <div class="subtask-row" data-jump-task="${p.id}">
          <span class="status-badge st-${n(p.status)}">${n(J[p.status]||p.status)}</span>
          <strong>#${p.id}</strong>
          <span>${n(p.title)}</span>
          ${p.mergedCommitHash?`<span class="tag tag-hash">${n(Z(p.mergedCommitHash))}</span>`:""}
          ${!p.mergedCommitHash&&p.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(p.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',A=be(o.stageSpans||[]),L=o.prerequisites.length?o.prerequisites.map(p=>`
        <div class="subtask-row" data-jump-task="${p.taskId}">
          <span class="status-badge st-${n(p.status)}">${n(J[p.status]||p.status)}</span>
          <strong>#${p.taskId}</strong> ${n(p.title)}
          ${p.mergedCommitHash?`<span class="tag tag-hash">${n(Z(p.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',E=o.dependents.length?o.dependents.map(p=>`<button class="link-chip" data-jump-task="${p.id}">#${p.id} ${n(p.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',_=(o.messages||[]).length>0?o.messages.map(p=>{let G=p.senderRole==="User"?"\u7528\u6237":p.fromTaskId?`\u5DE5\u5355 #${p.fromTaskId}`:p.senderRole,F=p.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':p.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${p.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(G)}</strong> \xB7 <span class="tag">${n(le[p.kind]||p.kind)}</span> ${F}</span>
              <span class="task-id">${X(p.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(p.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',R=a.status!=="Done"&&a.status!=="Cancelled"?`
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
  `:"",H=o.events.slice().reverse().map(p=>`
    <div class="event-item">
      <div class="event-time">${X(p.createdAtUtc)} \xB7 ${n(p.kind)}</div>
      <div>${n(p.message)}</div>
      ${p.detail?`<pre class="event-detail">${n(p.detail)}</pre>`:""}
    </div>
  `).join(""),x=a.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${a.waitingForTaskIds?.length?a.waitingForTaskIds.map(p=>`#${p}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(a.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(ie(a.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${u?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${a.waitReason?`<br/>\u539F\u56E0\uFF1A${n(a.waitReason)}`:""}
      </div>
    `:"",j=a.scheduledTaskId?d.find(p=>p.id===a.scheduledTaskId):null,Q=a.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(j?`${j.name} (#${j.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${a.scheduledTaskId}`)}</span></div>`:"",z=a.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${$?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${r.join("")}</div>
    ${v.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(a.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${P}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${D}</div>
        ${Q}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${a.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":a.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${a.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${a.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(a.adapterName)} / <strong>${n(a.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(a.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${a.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${z}
        ${x}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(a.sessionTitle||"-")}${f?` [${n(f)}]`:""}<br/>
          ${b?`${n(b)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(a.branchName||"-")}<br/>${n(a.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${a.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(a.mergedCommitHash)}`:a.deliveredBranchHash?`\u5206\u652F\uFF1A${n(a.deliveredBranchHash)}`:"-"}
        </div>
        ${a.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(a.planSummary)}${a.planDocPath?`
${n(a.planDocPath)}`:""}</div>`:""}
        ${a.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(a.completionSummary)}</div>`:""}
        ${a.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(a.lastError)}</div>`:""}
      </div>
    </div>

    ${A}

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
        ${(o.messages||[]).some(p=>!p.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
      </div>
      <div class="msg-list">${_}</div>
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
      <div class="stack-sm">${w}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${L}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${E}</div>
    </div>

    ${R}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${H}</div>
    </div>
  `,Ie(a,b,t,s),document.getElementById("detailDrawer").classList.remove("hidden")}function be(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(f=>{let c=new Date(f.startedAtUtc).getTime(),u=f.endedAtUtc?new Date(f.endedAtUtc).getTime():t;return{span:f,sec:Math.max(.5,(u-c)/1e3)}}),d=s.reduce((f,c)=>f+c.sec,0)||1,o=s.map(({span:f,sec:c})=>{let u=c/d*100,$=ae[f.status]||"#64748b",I=`${J[f.status]||f.status}\uFF08\u7B2C${f.attempt}\u6B21\uFF09\uFF1A${ne(c)}`;return`<div style="width:${u.toFixed(2)}%;background:${$};height:100%;" title="${n(I)}"></div>`}).join(""),b=s.map(({span:f,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ae[f.status]||"#64748b"};"></i>${n(J[f.status]||f.status)} #${f.attempt}</span>
      <span class="task-id">${X(f.startedAtUtc)} \u2192 ${f.endedAtUtc?X(f.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${ne(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${ne(d)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${b}</div>
    </div>
  `}function $e(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(d=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(d.shortHash)}</span>
          <span>${n(d.subject)}</span>
          <span class="task-id">${n(d.author)} \xB7 ${X(d.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Ie(e,t,s,d){let o=($,I)=>{let a=document.getElementById($);a&&(a.onclick=()=>{I().catch(i=>y(i.message))})},b=document.getElementById("actEdit");b&&(b.onclick=()=>d.onEditTask(e));let f=document.getElementById("actCreateSub");f&&(f.onclick=()=>d.onCreateSubtask(e.id));let c=document.getElementById("copySessionBtn");c&&(c.onclick=()=>{navigator.clipboard.writeText(t),y("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach($=>{$.onclick=()=>d.onSelectTask(Number($.dataset.jumpTask))}),o("actPublish",async()=>{await s.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await d.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await d.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await d.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await d.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await d.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await d.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await d.onRefresh()}),o("actArchive",async()=>{let $=await s.archiveTask(e.id,!0);y($.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),d.onCloseDrawer(),await d.onRefresh()}),o("actUnarchive",async()=>{let $=await s.archiveTask(e.id,!1);y($.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await d.onRefresh()}),o("actCancel",async()=>{let $=document.getElementById("cancelPolicy").value,I=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,$,I),y(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await d.onRefresh()}),o("actInspectCommits",async()=>{let $=document.getElementById("commitInspectArea");$.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let I=await s.inspectCommits(e.id);$.innerHTML=$e(I)}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await d.onRefresh()});let u=document.getElementById("sendMsgForm");u&&(u.onsubmit=$=>{$.preventDefault(),(async()=>{try{let I=document.getElementById("msgKind").value,a=document.getElementById("msgContent"),i=a.value.trim();if(!i)return;await s.sendMessage(e.id,i,I),a.value="",y("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await d.onRefresh()}catch(I){y(`\u53D1\u9001\u5931\u8D25\uFF1A${I.message}`)}})()})}function me(e,t){let s=document.getElementById("maintModal"),d=document.getElementById("maintModelAdapter"),o=document.getElementById("maintModelList"),b=document.getElementById("maintModelForm"),f=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),I=document.getElementById("scanWorktreesBtn"),a=document.getElementById("cleanAllWorktreesBtn"),i=document.getElementById("cleanDeleteBranches"),r=null,v=[],B=()=>{if(!r)return;let w=d.value||r.config.defaultAdapter||"antigravity",A=r.modelsByAdapter?.[w]||[];o.innerHTML=A.length>0?A.map(L=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(L.displayName)}</strong>
              <span class="tag mono">${n(L.modelId)}</span>
              <span class="tag">${n(L.source)}</span>
              ${L.description?`<span class="task-id">${n(L.description)}</span>`:""}
            </div>
            ${L.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(L.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',o.querySelectorAll("[data-del-model]").forEach(L=>{L.onclick=()=>{let E=L.dataset.delModel;(async()=>{try{await e.deleteModel(w,E),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${E}`),await t()}catch(_){y(`\u5220\u9664\u5931\u8D25\uFF1A${_.message}`)}})()}})},P=()=>{if(v.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=v.map((w,A)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(w.worktreePath)}</div>
          <div class="task-id">${n(w.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(w.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${A}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(w=>{w.onclick=()=>{let A=v[Number(w.dataset.cleanIdx)];A&&(async()=>{try{let L=await e.cleanupOrphanWorktrees([A.worktreePath],i.checked);y(`\u5DF2\u6E05\u7406 ${L.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await D()}catch(L){y(`\u6E05\u7406\u5931\u8D25\uFF1A${L.message}`)}})()}})},D=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{v=await e.listOrphanWorktrees(),P()}catch(w){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(w.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),d.onchange=B,I.onclick=()=>{D()},a.onclick=()=>{(async()=>{try{let w=await e.cleanupOrphanWorktrees([],i.checked);y(`\u5171\u6E05\u7406 ${w.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await D()}catch(w){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${w.message}`)}})()},b.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let A=d.value||r?.config.defaultAdapter||"antigravity";await e.saveModel(A,f.value.trim(),c.value.trim(),u.value.trim()),b.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(A){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(w){r=w,d.innerHTML=w.adapters.map(A=>`<option value="${n(A.name)}" ${A.name===w.config.defaultAdapter?"selected":""}>${n(A.name)}</option>`).join(""),B(),s.classList.remove("hidden"),D()},refresh(w){r=w,s.classList.contains("hidden")||B()}}}function pe(e,t,s){let d=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),b=document.getElementById("scheduleForm"),f=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),u=document.getElementById("schKind"),$=document.getElementById("schIntervalWrap"),I=document.getElementById("schCronWrap"),a=document.getElementById("schIntervalMinutes"),i=document.getElementById("schCronExpr"),r=document.getElementById("schCronPreset"),v=document.getElementById("schTitleTemplate"),B=document.getElementById("schDesc"),P=document.getElementById("schPriority"),D=document.getElementById("schMode"),w=document.getElementById("schAutoMerge"),A=document.getElementById("schAdapter"),L=document.getElementById("schModel"),E=document.getElementById("schPreset"),_=document.getElementById("schTagPicker"),l=document.getElementById("schEnabled"),R=document.getElementById("schPublish"),H=null,x=null,j=new Set,Q=()=>{let T=u.value==="Cron";$.classList.toggle("hidden",T),I.classList.toggle("hidden",!T)},z=(T,O)=>{if(!H)return;let m=H.modelsByAdapter?.[T]||[],q=m.map(S=>`<option value="${n(S.modelId)}">${n(S.displayName)} (${n(S.modelId)})</option>`);O&&!m.some(S=>S.modelId===O)&&q.unshift(`<option value="${n(O)}">${n(O)}</option>`),L.innerHTML=q.join("")||'<option value="pro">pro</option>',O?L.value=O:H.config.defaultModel&&m.some(S=>S.modelId===H.config.defaultModel)&&(L.value=H.config.defaultModel)},p=(T,O,m)=>{if(!H)return;let q=[...new Set([H.config.defaultAdapter,...H.adapters.map(C=>C.name)])];A.innerHTML=q.map(C=>`<option value="${n(C)}">${n(C)}</option>`).join("");let S=T||H.config.defaultAdapter||"antigravity";A.value=S,z(S,O);let h=[...new Set(["default",...H.config.verifyPresets||[],"skip"])];E.innerHTML=h.map(C=>`<option value="${n(C)}">${C==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":C==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(C)}</option>`).join(""),E.value=m||"default";let U=te(H.snapshot.tags||[]);if(U.length===0){_.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}_.innerHTML=U.map(({tag:C,depth:K})=>`
      <label class="picker-row" style="padding-left:${K*14+4}px;">
        <input type="checkbox" data-sch-tag="${C.id}" ${j.has(C.id)?"checked":""} />
        <span class="color-dot" style="background:${n(C.color)};"></span>
        <span class="picker-text">${n(C.name)}</span>
      </label>
    `).join(""),_.querySelectorAll("[data-sch-tag]").forEach(C=>{C.onchange=()=>{let K=Number(C.dataset.schTag);C.checked?j.add(K):j.delete(K)}})},G=()=>{x=null,j=new Set,f.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",b.reset(),u.value="Interval",a.value="60",i.value="0 9 * * *",r.value="",P.value="50",D.value="AutoImplement",w.value=H?.config.autoMergeByDefault===!1?"false":"true",l.checked=!0,R.checked=!0,Q(),p()},F=T=>{x=T.id,j=new Set(T.tagIds||[]),f.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${T.id}\uFF1A${T.name}`,c.value=T.name,u.value=T.scheduleKind,a.value=String(T.intervalMinutes||60),i.value=T.cronExpression||"0 9 * * *",r.value="",v.value=T.taskTitleTemplate,B.value=T.taskDescription||"",P.value=String(T.priority),D.value=T.executionMode,w.value=T.autoMerge?"true":"false",l.checked=T.enabled,R.checked=T.publishImmediately,Q(),p(T.adapterName,T.model,T.verifyPreset)},g=T=>{if(T.scheduleKind==="Cron")return`Cron: ${T.cronExpression||"-"}`;let O=T.intervalMinutes;return O%1440===0?`\u6BCF ${O/1440} \u5929`:O%60===0?`\u6BCF ${O/60} \u5C0F\u65F6`:`\u6BCF ${O} \u5206\u949F`},k=()=>{if(!H)return;let T=H.snapshot.scheduledTasks||[];if(T.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=T.map(m=>{let q=m.lastTaskStatus?J[m.lastTaskStatus]||m.lastTaskStatus:"\u5DF2\u79FB\u9664",S=!!(m.lastTaskId&&m.lastTaskStatus&&!["Done","Cancelled"].includes(m.lastTaskStatus)),h=m.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${m.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${m.lastTaskId} [${n(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',U=m.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(m.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${m.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${m.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${m.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${m.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${m.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(m.name)}</strong>
              <span class="tag ${m.enabled?"tag-hash":""}">${m.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(g(m))}</span>
              ${S?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${m.id} \xB7 \u7D2F\u8BA1 ${m.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(m.taskTitleTemplate)} \xB7 ${n(m.model)} \xB7 P${m.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${m.enabled?n(X(m.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(X(m.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${h}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${m.id}" data-next-enabled="${m.enabled?"false":"true"}">${m.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${m.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${m.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${m.id}">\u5220\u9664</button>
            </div>
          </div>
          ${U}
        </div>
      `}).join("");let O=new Map(T.map(m=>[m.id,m]));o.querySelectorAll("[data-jump-sch-task]").forEach(m=>{m.onclick=()=>{d.classList.add("hidden"),s(Number(m.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(m=>{m.onclick=()=>{let q=Number(m.dataset.toggleSch),S=m.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(q,S),y(S?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(h){y(`\u5207\u6362\u5931\u8D25\uFF1A${h.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(m=>{m.onclick=()=>{let q=Number(m.dataset.triggerSch);(async()=>{try{let S=await e.triggerScheduleNow(q);y(S.message||(S.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(S){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${S.message}`)}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(m=>{m.onclick=()=>{let q=Number(m.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(q),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(S){y(`\u6D88\u9664\u5931\u8D25\uFF1A${S.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(m=>{m.onclick=()=>{let q=O.get(Number(m.dataset.editSch));q&&F(q)}}),o.querySelectorAll("[data-del-sch]").forEach(m=>{m.onclick=()=>{let q=Number(m.dataset.delSch);(async()=>{try{await e.deleteSchedule(q),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),x===q&&G(),await t()}catch(S){y(`\u5220\u9664\u5931\u8D25\uFF1A${S.message}`)}})()}})};return u.onchange=Q,A.onchange=()=>z(A.value),r.onchange=()=>{r.value&&(i.value=r.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>d.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>G(),b.addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let O={name:c.value.trim(),enabled:l.checked,scheduleKind:u.value,intervalMinutes:Number(a.value)||60,cronExpression:u.value==="Cron"?i.value.trim():null,taskTitleTemplate:v.value.trim(),taskDescription:B.value.trim(),priority:Number(P.value)||50,executionMode:D.value,autoMerge:w.value==="true",adapterName:A.value,model:L.value,verifyPreset:E.value,tagIds:[...j],publishImmediately:R.checked};x!==null?(await e.updateSchedule(x,O),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(O),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),G(),await t()}catch(O){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${O.message}`)}})()}),{open(T){H=T,G(),k(),d.classList.remove("hidden")},refresh(T){H=T,d.classList.contains("hidden")||k()}}}function ge(e,t){let s=document.getElementById("tagModal"),d=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),b=document.getElementById("tagFormTitle"),f=document.getElementById("tagName"),c=document.getElementById("tagParent"),u=document.getElementById("tagColor"),$=document.getElementById("tagDesc"),I=document.getElementById("tagDefaultModel"),a=document.getElementById("tagDefaultPreset"),i=document.getElementById("tagPromptHint"),r=document.getElementById("tagSortOrder"),v=document.getElementById("tagDeletePolicy"),B=null,P=null,D=E=>{if(!B)return;let _=te(B.snapshot.tags||[]);c.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',..._.filter(x=>x.tag.id!==E).map(x=>`<option value="${x.tag.id}">${"\u3000".repeat(x.depth)}${n(x.tag.name)}</option>`)].join("");let l=B.config.defaultAdapter||"antigravity",R=B.modelsByAdapter?.[l]||[];I.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...R.map(x=>`<option value="${n(x.modelId)}">${n(x.displayName)} (${n(x.modelId)})</option>`)].join("");let H=[...new Set(["default",...B.config.verifyPresets||[],"skip"])];a.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...H.map(x=>`<option value="${n(x)}">${x==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":x==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(x)}</option>`)].join("")},w=(E=null)=>{P=null,b.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",o.reset(),u.value="#4f8cff",r.value="0",D(null),c.value=E?String(E):""},A=E=>{P=E.id,b.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,D(E.id),f.value=E.name,c.value=E.parentId?String(E.parentId):"",u.value=E.color||"#4f8cff",$.value=E.description||"",I.value=E.defaultModel||"",a.value=E.defaultVerifyPreset||"",i.value=E.promptHint||"",r.value=String(E.sortOrder||0)},L=()=>{if(!B)return;let E=te(B.snapshot.tags||[]);if(E.length===0){d.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}d.innerHTML=E.map(({tag:l,depth:R})=>`
      <div class="tag-tree-row" style="padding-left:${R*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(l.color)};"></span>
          <strong>${n(l.name)}</strong>
          ${l.defaultModel?`<span class="tag">${n(l.defaultModel)}</span>`:""}
          ${l.defaultVerifyPreset?`<span class="tag">${n(l.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${l.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${l.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${l.id}">\u5220</button>
        </div>
      </div>
    `).join("");let _=new Map((B.snapshot.tags||[]).map(l=>[l.id,l]));d.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>w(Number(l.dataset.addChild))}),d.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let R=_.get(Number(l.dataset.editTag));R&&A(R)}}),d.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let R=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(R,v.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),P===R&&w(),await t()}catch(H){y(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>w(),o.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let _=c.value?Number(c.value):null,l={name:f.value.trim(),color:u.value||"#4f8cff",description:$.value.trim(),sortOrder:Number(r.value)||0};P!==null?(_!==null?l.parentId=_:l.clearParentId=!0,I.value?l.defaultModel=I.value:l.clearDefaultModel=!0,a.value?l.defaultVerifyPreset=a.value:l.clearDefaultVerifyPreset=!0,i.value.trim()?l.promptHint=i.value.trim():l.clearPromptHint=!0,await e.updateTag(P,l),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(_!==null&&(l.parentId=_),I.value&&(l.defaultModel=I.value),a.value&&(l.defaultVerifyPreset=a.value),i.value.trim()&&(l.promptHint=i.value.trim()),await e.createTag(l),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),w(),await t()}catch(_){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${_.message}`)}})()}),{open(E){B=E,w(),L(),s.classList.remove("hidden")},refresh(E){B=E,s.classList.contains("hidden")||L()}}}function he(e,t){let s=document.getElementById("taskModal"),d=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),b=document.getElementById("inTitle"),f=document.getElementById("inDesc"),c=document.getElementById("inPriority"),u=document.getElementById("inMode"),$=document.getElementById("inAutoMerge"),I=document.getElementById("inParentTask"),a=document.getElementById("inAdapter"),i=document.getElementById("inModelSelect"),r=document.getElementById("customModelWrap"),v=document.getElementById("inCustomModel"),B=document.getElementById("inSaveCustomModel"),P=document.getElementById("inPreset"),D=document.getElementById("publishFieldWrap"),w=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),L=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),_=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),R=document.getElementById("submitTaskBtn"),H=null,x=null,j=new Set,Q=new Set,z=!1,p=!1,G=(S,h)=>{if(!H)return;let U=H.modelsByAdapter?.[S]||[],C=U.some(V=>V.modelId.toLowerCase()===h.toLowerCase()),K=U.map(V=>`<option value="${n(V.modelId)}">${n(V.displayName)} (${n(V.modelId)})</option>`).join("");if(i.innerHTML=`${K}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,C){let V=U.find(Y=>Y.modelId.toLowerCase()===h.toLowerCase());i.value=V.modelId,r.classList.add("hidden"),v.value=""}else h?(i.value="__custom__",r.classList.remove("hidden"),v.value=h):U.length>0&&(i.value=U[0].modelId,r.classList.add("hidden"))},F=()=>{if(!H)return;let S=te(H.snapshot.tags||[]);if(S.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=S.map(({tag:h,depth:U})=>{let C=Q.has(h.id)?"checked":"",K=[h.defaultModel?`\u6A21\u578B:${h.defaultModel}`:"",h.defaultVerifyPreset?`\u9A8C\u8BC1:${h.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${U*14+4}px;">
          <input type="checkbox" value="${h.id}" ${C} />
          <span class="color-dot" style="background:${n(h.color)};"></span>
          <span>${n(h.name)}</span>
          ${K?`<span class="task-id">(${n(K)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(h=>{h.onchange=()=>{let U=Number(h.value);h.checked?Q.add(U):Q.delete(U),!x&&H&&g(H.snapshot.tags)}})},g=S=>{let h=new Map(S.map(K=>[K.id,K])),U=null,C=null;for(let K of Q){let V=K,Y=new Set;for(;V&&!Y.has(V);){Y.add(V);let M=h.get(V);if(!M)break;!U&&M.defaultModel&&(U=M.defaultModel),!C&&M.defaultVerifyPreset&&(C=M.defaultVerifyPreset),V=M.parentId}}!z&&U&&G(a.value,U),!p&&C&&(P.value=C)},k=()=>{if(!H)return;let S=H.snapshot.tasks,h=new Map((H.snapshot.tags||[]).map(M=>[M.id,M])),U=new Map(S.map(M=>[M.id,M])),C=L.value.trim().toLowerCase(),K=E.checked,V=x?.id??-1;j.size===0?_.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(_.innerHTML=[...j].map(M=>{let N=U.get(M),se=N?`#${N.id} ${N.title}`:`#${M}`;return`<span class="chip">#${M} ${n(N?N.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${M}" title="${n(se)}">\xD7</button></span>`}).join(""),_.querySelectorAll("[data-remove-dep]").forEach(M=>{M.onclick=()=>{j.delete(Number(M.dataset.removeDep)),k()}}));let Y=S.filter(M=>M.id!==V&&M.status!=="Cancelled").filter(M=>K||M.status!=="Done"||j.has(M.id)).filter(M=>{if(!C)return!0;let N=C.startsWith("#")?C.slice(1):C,se=(M.tagIds||[]).map(oe=>h.get(oe)?.name||"").join(" ").toLowerCase();return String(M.id).includes(N)||M.title.toLowerCase().includes(C)||(J[M.status]||M.status).toLowerCase().includes(C)||se.includes(C)}).sort((M,N)=>{let se=M.status==="Done"?1:0,oe=N.status==="Done"?1:0;return se!==oe?se-oe:N.id-M.id});l.innerHTML=Y.length>0?Y.slice(0,80).map(M=>{let N=j.has(M.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${M.id}" ${N} />
              <span class="status-badge st-${n(M.status)}">${n(J[M.status]||M.status)}</span>
              <span class="task-id">#${M.id}</span>
              <span class="picker-text">${n(M.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(M=>{M.onchange=()=>{let N=Number(M.value);M.checked?j.add(N):j.delete(N),k()}})};a.onchange=()=>{let S=i.value==="__custom__"?v.value.trim():i.value;G(a.value,S)},i.onchange=()=>{z=!0,i.value==="__custom__"?(r.classList.remove("hidden"),v.focus()):r.classList.add("hidden")},P.onchange=()=>{p=!0},L.oninput=k,E.onchange=k;let T=(S,h,U,C,K,V)=>{H=S,a.innerHTML=S.adapters.map(N=>`<option value="${n(N.name)}">${n(N.name)} (${N.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),a.value=C;let Y=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];P.innerHTML=Y.map(N=>`<option value="${n(N)}">${N==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":N==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(N)}</option>`).join(""),P.value=Y.includes(V)?V:"default";let M=S.snapshot.tasks.filter(N=>N.id!==h&&N.status!=="Cancelled");I.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...M.map(N=>`<option value="${N.id}">#${N.id} [${n(J[N.status]||N.status)}] ${n(N.title)}</option>`)].join(""),I.value=U?String(U):"",G(C,K),L.value="",E.checked=!1,B.checked=!1,F(),k()},O=(S,h=null)=>{x=null,z=!1,p=!1,j=new Set,Q=new Set,d.textContent=h?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${h}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",R.textContent="\u521B\u5EFA\u5DE5\u5355",D.classList.remove("hidden"),o.reset(),c.value="50",u.value="AutoImplement",$.value=S.config.autoMergeByDefault?"true":"false",w.checked=!0,T(S,null,h,S.config.defaultAdapter||"antigravity",S.config.defaultModel||"pro","default"),s.classList.remove("hidden"),b.focus()},m=(S,h)=>{x=h,z=!0,p=!0,j=new Set(h.dependencyIds||[]),Q=new Set(h.tagIds||[]),d.textContent=`\u7F16\u8F91\u5DE5\u5355 #${h.id}`,R.textContent="\u4FDD\u5B58\u4FEE\u6539",D.classList.add("hidden"),b.value=h.title,f.value=h.description,c.value=String(h.priority),u.value=h.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",$.value=h.autoMerge?"true":"false",T(S,h.id,h.parentTaskId??null,h.adapterName,h.model,h.verifyPreset),s.classList.remove("hidden")},q=()=>{s.classList.add("hidden"),x=null};return document.getElementById("closeTaskModalBtn").onclick=q,document.getElementById("cancelTaskModalBtn").onclick=q,o.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let h=a.value,U=i.value==="__custom__",C=U?v.value.trim():i.value;if(!C){y("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}U&&B.checked&&await e.saveModel(h,C,C,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let K=I.value,V=K?Number(K):void 0,Y={title:b.value.trim(),description:f.value.trim(),priority:Number(c.value),executionMode:u.value,autoMerge:$.value==="true",adapterName:h,model:C,verifyPreset:P.value,dependencyIds:[...j],tagIds:[...Q]};if(x)V?Y.parentTaskId=V:Y.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(x.status)||delete Y.dependencyIds,await e.updateTask(x.id,Y),y(`\u5DE5\u5355 #${x.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{V&&(Y.parentTaskId=V),Y.publishImmediately=w.checked;let M=await e.createTask(Y);y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${M.id}`)}q(),await t()}catch(h){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${h.message}`)}})()}),{openCreate:O,openEdit:m,close:q}}function ve(e,t,s,d,o){let{snapshot:b}=s,f=new Map(b.tags.map(a=>[a.id,a])),c=new Map((b.scheduledTasks||[]).map(a=>[a.id,a])),u=new Map;for(let a of b.scheduledTasks||[])if(a.hasOverlapWarning&&a.lastTaskId){let i=u.get(a.lastTaskId)||[];i.push(a),u.set(a.lastTaskId,i)}let $=new Set(b.staleSessionTaskIds||[]),I=b.unreadMessageCounts||{};t.innerHTML=[`<button class="tab-btn ${d==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${b.tasks.length})</button>`,...re.map(a=>{let i=b.tasks.filter(r=>a.statuses.includes(r.status)).length;return`<button class="tab-btn ${d===a.key?"active":""}" data-tab="${a.key}">${n(a.title)} (${i})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(a=>{a.onclick=()=>o.onMobileTabChange(a.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=re.map(a=>{let i=b.tasks.filter(B=>a.statuses.includes(B.status)),r=d!=="all"&&d!==a.key?"mobile-hidden":"",v=i.map(B=>we(B,s,f,c,u,$,I)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${r}">
        <div class="column-header">
          <span>${n(a.title)}</span>
          <span class="column-count">${i.length}</span>
        </div>
        <div class="column-list">${v}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(a=>{a.onclick=()=>o.onSelectTask(Number(a.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(a=>{a.onclick=i=>{i.stopPropagation(),o.onForceWake(Number(a.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(a=>{a.onclick=i=>{i.stopPropagation(),o.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true")}})}function we(e,t,s,d,o,b,f){let c=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&c.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let v=d.get(e.scheduledTaskId),B=v?`\u23F1 ${v.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;c.push(`<span class="tag tag-schedule">${n(B)}</span>`)}for(let v of e.tagIds||[]){let B=s.get(v);B&&c.push(`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`)}if(e.executionMode==="PlanOnly"&&c.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&c.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(c.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&c.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let v=(t.connectedWaiterTaskIds||[]).includes(e.id);c.push(`<span class="tag ${v?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${v?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let v=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),B=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(P=>`#${P}`).join(","):"\u4FE1\u7BB1";c.push(`<span class="tag tag-wait">\u7B49 ${B} \xB7 ${n(ie(e.waitTimeoutAtUtc))}</span>`),c.push(`<span class="tag ${v?"tag-hash":"tag-warn"}">${v?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let v=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);c.push(`<span class="tag ${v?"tag-hash":""}">${v?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&c.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&c.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(v=>`#${v}`).join(",")}</span>`),e.mergedCommitHash?c.push(`<span class="tag tag-hash">${n(Z(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&c.push(`<span class="tag tag-branch">\u5206\u652F@${n(Z(e.deliveredBranchHash))}</span>`);let u=f[String(e.id)]||0;u>0&&c.push(`<span class="tag tag-msg">\u2709 ${u} \u672A\u8BFB</span>`);let $=o.get(e.id)||[];for(let v of $)c.push(`<span class="tag tag-err" title="${n(v.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(v.name)} (\u8DF3${v.skippedCount}\u6B21)</span>`);b.has(e.id)&&c.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&c.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let I=[];e.status==="Waiting"&&I.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?I.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&I.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let a=I.length>0?`<div class="action-bar" style="margin-top:6px;">${I.join("")}</div>`:"",i=$.length>0?"card-schedule-warn":"",r=e.isArchived?"card-archived":"";return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${i} ${r}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(J[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      <div class="card-meta">${c.join("")}</div>
      ${a}
    </article>
  `}function ye(e,t,s,d){e.className="timeline-page";let o=new Map(s.map(r=>[r.id,r])),b=new Date(t.windowStartUtc).getTime(),f=Math.max(b+6e4,new Date(t.windowEndUtc).getTime()),c=f-b,u=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(r=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(r.status)).map(r=>({label:`${J[r.status]||r.status} \u5E73\u5747\u8017\u65F6`,value:`${ne(r.averageSeconds)} (${r.spanCount}\u6B21)`,accent:ae[r.status]||"var(--text-muted)"}))],$=Ee(t,b,f),I=Date.now(),a=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(r=>{let v=r.tagIds.map(P=>{let D=o.get(P);return D?`<span class="tag tag-custom" style="border-color:${n(D.color)};color:${n(D.color)};">${n(D.name)}</span>`:""}).join(""),B=r.spans.map(P=>{let D=Math.max(b,new Date(P.startedAtUtc).getTime()),w=Math.min(f,P.endedAtUtc?new Date(P.endedAtUtc).getTime():I);if(w<=D)return"";let A=(D-b)/c*100,L=Math.max(.5,(w-D)/c*100),E=ae[P.status]||"#64748b",_=Math.max(0,(w-D)/1e3),l=`${J[P.status]||P.status}\uFF08\u7B2C ${P.attempt} \u6B21\uFF09
${X(P.startedAtUtc)} ~ ${P.endedAtUtc?X(P.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${ne(_)}${P.note?`
\u8BF4\u660E\uFF1A${P.note}`:""}`;return`<div class="gantt-seg" style="left:${A.toFixed(3)}%;width:${L.toFixed(3)}%;background:${E};" title="${n(l)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${r.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${r.taskId}</span>
                <span>${n(r.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(r.currentStatus)}">${n(J[r.currentStatus]||r.currentStatus)}</span>
                <span class="task-id">${n(r.model)}</span>
                ${v}
              </div>
            </div>
            <div class="gantt-track">${B}</div>
          </div>
        `}).join(""),i=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(r=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ae[r]};"></i>
      ${n(J[r])}
    </span>
  `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${u.map(r=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(r.label)}</div>
          <div class="kpi-value" style="color:${r.accent};">${n(r.value)}</div>
        </div>
      `).join("")}
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <div>
          <h3>\u65F6\u95F4 - \u5E76\u884C\u5EA6\u8D8B\u52BF</h3>
          <span class="task-id">${ee(t.windowStartUtc)} \uFF5E ${ee(t.windowEndUtc)}</span>
        </div>
        <div class="legend-bar">
          <span class="legend-item"><i class="legend-dot" style="background:#4f8cff;"></i>\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f97316;"></i>\u534F\u4F5C\u7B49\u5F85</span>
          <span class="legend-item"><i class="legend-dot" style="background:#22d3ee;"></i>\u5408\u5E76\u961F\u5217</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f5b642;"></i>\u5F85\u6279\u65B9\u6848</span>
          <span class="legend-item"><i class="legend-dash"></i>\u5E76\u53D1\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap">${$}</div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u7518\u7279\u6761\uFF08\u70B9\u51FB\u5DE5\u5355\u67E5\u770B\u8BE6\u60C5\uFF09</h3>
        <div class="legend-bar">${i}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${ee(t.windowStartUtc)}</span>
          <span>${ee(new Date(b+c*.25).toISOString())}</span>
          <span>${ee(new Date(b+c*.5).toISOString())}</span>
          <span>${ee(new Date(b+c*.75).toISOString())}</span>
          <span>${ee(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${a}</div>
    </section>
  `,e.querySelectorAll(".gantt-row").forEach(r=>{r.onclick=()=>d(Number(r.dataset.taskId))})}function Ee(e,t,s){let a=Math.max(1,s-t),i=e.concurrencySeries||[],r=i.reduce((l,R)=>Math.max(l,R.activeExecutionCount,R.waitingCount,R.mergeQueuedCount,R.planReadyCount),0),v=Math.max(e.maxConcurrency+1,r+1,2),B=l=>36+(new Date(l).getTime()-t)/a*870,P=l=>154-l/v*140,D=(l,R)=>{if(i.length===0)return"";let H=`M ${B(i[0].atUtc).toFixed(1)} ${P(l(i[0])).toFixed(1)}`;for(let x=1;x<i.length;x++){let j=P(l(i[x-1])).toFixed(1),Q=B(i[x].atUtc).toFixed(1),z=P(l(i[x])).toFixed(1);H+=` L ${Q} ${j} L ${Q} ${z}`}if(R){let x=B(i[i.length-1].atUtc).toFixed(1),j=B(i[0].atUtc).toFixed(1),Q=154 .toFixed(1);H+=` L ${x} ${Q} L ${j} ${Q} Z`}return H},w=[],A=v>6?Math.ceil(v/4):1;for(let l=0;l<=v;l+=A){let R=P(l);w.push(`
      <line x1="36" y1="${R.toFixed(1)}" x2="906" y2="${R.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="30" y="${(R+4).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="10">${l}</text>
    `)}let L=P(e.maxConcurrency),_=[0,.25,.5,.75,1].map(l=>{let R=36+l*870,H=ee(new Date(t+l*a).toISOString());return`<text x="${R.toFixed(1)}" y="174" text-anchor="middle" fill="#93a0b8" font-size="10">${H}</text>`}).join("");return`
    <svg viewBox="0 0 920 180" class="concurrency-svg" preserveAspectRatio="none">
      ${w.join("")}
      <line x1="36" y1="${L.toFixed(1)}" x2="906" y2="${L.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      <path d="${D(l=>l.activeExecutionCount,!0)}" fill="rgba(79,140,255,0.22)" />
      <path d="${D(l=>l.activeExecutionCount,!1)}" fill="none" stroke="#4f8cff" stroke-width="2" />
      <path d="${D(l=>l.waitingCount,!1)}" fill="none" stroke="#f97316" stroke-width="1.6" />
      <path d="${D(l=>l.mergeQueuedCount,!1)}" fill="none" stroke="#22d3ee" stroke-width="1.6" />
      <path d="${D(l=>l.planReadyCount,!1)}" fill="none" stroke="#f5b642" stroke-width="1.5" />
      ${_}
    </svg>
  `}function fe(e,t,s,d){e.className="tree-page";let o=t.snapshot.tasks,b=new Map(t.snapshot.tags.map(i=>[i.id,i])),f=new Map(o.map(i=>[i.id,i])),c=new Map;for(let i of o){let r=i.parentTaskId&&f.has(i.parentTaskId)?i.parentTaskId:null,v=c.get(r)||[];v.push(i),c.set(r,v)}for(let i of c.values())i.sort((r,v)=>v.priority-r.priority||r.id-v.id);let u=new Set,$=(i,r)=>{if(u.has(i.id))return"";u.add(i.id);let v=c.get(i.id)||[],B=v.filter(L=>L.status==="Done").length,P=v.length>0?`<span class="tag tag-hash">\u5B50\u5355 ${B}/${v.length}</span>`:"",D=(i.tagIds||[]).map(L=>{let E=b.get(L);return E?`<span class="tag tag-custom" style="border-color:${n(E.color)};color:${n(E.color)};">${n(E.name)}</span>`:""}).join(""),w=i.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${i.dependencyIds.map(L=>`#${L}`).join(", ")}</span>`:"",A=i.mergedCommitHash?`<span class="tag tag-hash">${n(Z(i.mergedCommitHash))}</span>`:i.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(i.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${r*22}px;">
        <div class="tree-node-card" data-task-id="${i.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(i.status)}">${n(J[i.status]||i.status)}</span>
            <span class="task-id">#${i.id}</span>
            <strong class="tree-node-title">${n(i.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${i.priority}</span>
            <span class="tag">${n(i.model)}</span>
            ${P}
            ${D}
            ${w}
            ${A}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${i.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${v.map(L=>$(L,r+1)).join("")}
      </div>
    `},I=c.get(null)||[],a=I.length>0?I.map(i=>$(i,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${o.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${a}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(i=>{i.onclick=()=>s(Number(i.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(i=>{i.onclick=r=>{r.stopPropagation(),d(Number(i.dataset.parentId))}})}function Te(e){let t=null,s=null,d=null,o="board",b="all",f=!1,c,u={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},$=document.getElementById("mainContent"),I=document.getElementById("filterTabs"),a=document.getElementById("scheduleWarningBar"),i=document.getElementById("scheduleManagerBtn"),r=document.getElementById("filterTimePreset"),v=document.getElementById("customTimeWrap"),B=document.getElementById("filterCustomFrom"),P=document.getElementById("filterCustomTo"),D=document.getElementById("filterTerminalOnly"),w=document.getElementById("filterTagSelect"),A=document.getElementById("filterIncludeChildTags"),L=document.getElementById("filterIncludeArchived"),E=document.getElementById("filterSearch"),_=document.getElementById("filterCountBadge"),l=he(e,async()=>{await F(!1)}),R=ge(e,async()=>{await F(!1)}),H=me(e,async()=>{await F(!1)}),x=pe(e,async()=>{await F(!1)},g=>{G(g,!1)});function j(g,k){if(t){y(`${g}\uFF1A${k}`);return}$.className="timeline-page",$.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(g)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(k)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let T=document.getElementById("retryBootBtn");T&&(T.onclick=()=>{F(!1)})}function Q(){if(!t)return;let{snapshot:g,adapters:k}=t;document.getElementById("repoBadge").textContent=`${g.repositoryName} (${g.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${g.activeSlotCount} / ${g.maxConcurrency}`,document.getElementById("adapterBadges").innerHTML=k.map(h=>`<span class="pill ${h.isAvailable?"pill-ok":"pill-warn"}" title="${n(h.statusSummary)}">${n(h.name)}: ${h.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let T=document.getElementById("pauseDispatchBtn");T.textContent=g.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",T.className=g.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let O=g.scheduledTasks||[],m=O.filter(h=>h.hasOverlapWarning);if(m.length>0)i.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${m.length}`,i.className="btn btn-danger btn-sm";else{let h=O.filter(U=>U.enabled).length;i.textContent=h>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${h})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",i.className="btn btn-sm"}p(m);let q=te(g.tags||[]),S=u.selectedTagId!==null?String(u.selectedTagId):"";w.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...q.map(h=>`<option value="${h.tag.id}">${"\u3000".repeat(h.depth)}${n(h.tag.name)}</option>`)].join(""),w.value=S,_.textContent=`\u663E\u793A ${g.tasks.length} / \u5171 ${g.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",o==="tree")}function z(){t&&(Q(),o==="board"?(I.classList.remove("force-hidden"),ve($,I,t,b,{onSelectTask:g=>{G(g,!1)},onForceWake:g=>{(async()=>{try{await e.forceWake(g,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${g} \u5DF2\u5F3A\u5236\u5524\u9192`),await F(!1)}catch(k){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${k.message}`)}})()},onArchiveTask:(g,k)=>{(async()=>{try{let T=await e.archiveTask(g,k);y(T.message||(k?`\u5DE5\u5355 #${g} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${g} \u5DF2\u53D6\u6D88\u5F52\u6863`)),k&&d===g&&(d=null,document.getElementById("detailDrawer").classList.add("hidden")),await F(!1)}catch(T){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${T.message}`)}})()},onMobileTabChange:g=>{b=g,z()}})):o==="timeline"?(I.classList.add("force-hidden"),s?ye($,s,t.snapshot.tags||[],g=>{G(g,!1)}):($.className="timeline-page",$.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(I.classList.add("force-hidden"),fe($,t,g=>{G(g,!1)},g=>{t&&l.openCreate(t,g)})),R.refresh(t),H.refresh(t),x.refresh(t))}function p(g){if(g.length===0){a.classList.add("hidden"),a.innerHTML="";return}a.classList.remove("hidden"),a.innerHTML=g.map(k=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(k.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${k.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${k.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${k.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${k.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${k.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),a.querySelectorAll("[data-warn-jump-task]").forEach(k=>{k.onclick=()=>{G(Number(k.dataset.warnJumpTask),!1)}}),a.querySelectorAll("[data-warn-open-sch]").forEach(k=>{k.onclick=()=>{t&&x.open(t)}}),a.querySelectorAll("[data-warn-clear-sch]").forEach(k=>{k.onclick=()=>{let T=Number(k.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(T),y("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await F(!1)}catch(O){y(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${O.message}`)}})()}})}async function G(g,k){try{d=g;let T=await e.getTask(g);ue(T,e,{onRefresh:()=>F(!0),onSelectTask:O=>{G(O,!1)},onEditTask:O=>{t&&l.openEdit(t,O)},onCreateSubtask:O=>{t&&l.openCreate(t,O)},onCloseDrawer:()=>{d=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(T){k||y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${T.message}`)}}async function F(g=!1){if(!f){f=!0;try{let k=ce(u);t=await e.getSnapshot(k),o==="timeline"&&(s=await e.getTimeline(k)),z(),d!==null&&await G(d,!0)}catch(k){let T=k.message||String(k);t?g||y(`\u5237\u65B0\u5931\u8D25\uFF1A${T}`):j("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",T)}finally{f=!1}}}document.getElementById("refreshBtn").onclick=()=>{F(!1)},document.getElementById("createBtn").onclick=()=>{t&&l.openCreate(t,null)},i.onclick=()=>{t&&x.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&R.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&H.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{d=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{o="board",z()},document.getElementById("viewTimelineBtn").onclick=()=>{o="timeline",z(),F(!1)},document.getElementById("viewTreeBtn").onclick=()=>{o="tree",z()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let g=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(g,void 0),y(g?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await F(!1)}catch(k){y(`\u5207\u6362\u5931\u8D25\uFF1A${k.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let g=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,g).then(()=>F(!1)).catch(k=>y(k.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let g=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,g).then(()=>F(!1)).catch(k=>y(k.message))},r.onchange=()=>{u.timePreset=r.value,v.classList.toggle("hidden",u.timePreset!=="custom"),F(!1)},B.onchange=()=>{u.customFrom=B.value,F(!1)},P.onchange=()=>{u.customTo=P.value,F(!1)},D.onchange=()=>{u.filterTerminalOnly=D.checked,F(!1)},w.onchange=()=>{u.selectedTagId=w.value?Number(w.value):null,F(!1)},A.onchange=()=>{u.includeChildTags=A.checked,F(!1)},L.onchange=()=>{u.includeArchived=L.checked,F(!1)},E.oninput=()=>{u.search=E.value,window.clearTimeout(c),c=window.setTimeout(()=>{F(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{u.timePreset="all",u.customFrom="",u.customTo="",u.filterTerminalOnly=!0,u.search="",u.selectedTagId=null,u.includeChildTags=!0,u.includeArchived=!1,r.value="all",v.classList.add("hidden"),B.value="",P.value="",D.checked=!0,w.value="",A.checked=!0,L.checked=!1,E.value="",F(!1)},document.getElementById("attachForm").addEventListener("submit",g=>{g.preventDefault(),(async()=>{try{let k=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${k.id}`),await F(!1)}catch(k){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${k.message}`)}})()}),window.addEventListener("error",g=>{j("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",g.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",g=>{let k=g.reason instanceof Error?g.reason.message:String(g.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");j("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",k)}),(async()=>{try{await e.connect(g=>{t=g,z()},()=>{F(!0)},g=>{let k=document.getElementById("bootSubText");k&&!t&&(k.textContent=g)}),t||await F(!1)}catch(g){j("\u8FDE\u63A5 AgentBoard \u5931\u8D25",g.message||String(g))}})()}function ke(e){let t=new URLSearchParams;for(let[d,o]of Object.entries(e))o==null||o===""||(Array.isArray(o)?o.length>0&&t.set(d,o.join(",")):t.set(d,String(o)));let s=t.toString();return s?`?${s}`:""}async function W(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),d=await s.text(),o=d?JSON.parse(d):{};if(!s.ok)throw new Error(o.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return o}var de=class{mode="web";async connect(t,s){let d=()=>{let o=new EventSource("/api/events");o.addEventListener("board_changed",()=>s()),o.onerror=()=>{o.close(),window.setTimeout(d,3e3)}};d()}getSnapshot(t){return W(`/api/board${ke(t)}`)}getTask(t){return W(`/api/tasks/${t}`)}createTask(t){return W("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return W(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return W("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return W(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return W(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return W(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return W(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return W(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return W(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,s){return W(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s})})}cancelTask(t,s,d){return W(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:d})})}forceWake(t,s){return W(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return W(`/api/analytics/timeline${ke(t)}`)}inspectCommits(t){return W(`/api/tasks/${t}/commits`)}sendMessage(t,s,d){return W(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:d,content:s})})}ackMessages(t){return W(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return W("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return W(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return W(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,d,o){return W("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:d,description:o})})}deleteModel(t,s){return W(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s){return W("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s})})}listOrphanWorktrees(){return W("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return W("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return W("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return W(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return W(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return W(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return W(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return W(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};Te(new de);})();
