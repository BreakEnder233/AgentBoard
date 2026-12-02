(()=>{var he=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],K={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},oe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},ye={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function te(e){return e?e.slice(0,10):""}function X(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ne(e){let t=new Date(e),o=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0"),s=String(t.getHours()).padStart(2,"0"),h=String(t.getMinutes()).padStart(2,"0");return`${o}-${i} ${s}:${h}`}function se(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let o=Math.floor(t/60),i=t%60;if(o<60)return i>0?`${o}m ${i}s`:`${o}m`;let s=Math.floor(o/60),h=o%60;return h>0?`${s}h ${h}m`:`${s}h`}function me(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${se(t)}`}function b(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function ae(e){let t=new Map,o=new Set(e.map(g=>g.id));for(let g of e){let T=g.parentId&&o.has(g.parentId)?g.parentId:null,u=t.get(T)||[];u.push(g),t.set(T,u)}for(let g of t.values())g.sort((T,u)=>T.sortOrder-u.sortOrder||T.id-u.id);let i=[],s=new Set,h=(g,T,u)=>{let w=t.get(g)||[];for(let E of w){if(s.has(E.id))continue;s.add(E.id);let B=u?`${u} / ${E.name}`:E.name;i.push({tag:E,depth:T,fullPath:B}),h(E.id,T+1,B)}};return h(null,0,""),i}function fe(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},o=new Date;if(e.timePreset==="today"){let i=new Date(o.getFullYear(),o.getMonth(),o.getDate());t.fromUtc=i.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(o.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(o.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),t.toUtc=i.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e){if(!e||e.length===0)return null;let t=0,o=0,i=0,s=0;for(let T of e)T.status==="Done"?t++:T.status==="Cancelled"?o++:T.status==="Failed"?i++:s++;let h=e.length-o,g=h>0?Math.round(t*1e3/h)/10:0;return{totalCount:e.length,effectiveTotalCount:h,completedCount:t,cancelledCount:o,activeCount:s,failedCount:i,completionPercent:g}}function ce(e,t){if(!e||e.totalCount<=0)return"";let o=Math.max(0,Math.min(100,Math.round(e.completionPercent))),i=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,s=e.failedCount>0,h=i?"subtask-progress-fill is-done":s?"subtask-progress-fill is-warn":"subtask-progress-fill",g=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${o}%\uFF09`];e.activeCount>0&&g.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&g.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&g.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let T=g.join(" \xB7 "),u=s?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",w=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(T)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${h}" style="width:${o}%;"></span>
        </span>
        <span class="subtask-progress-text ${i?"is-done":""}">${n(w)} \xB7 ${o}%</span>
        ${u}
      </span>
    `;if(t==="detail"){let E=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&E.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&E.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&E.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(T)}">
        <div class="subtask-progress-head">
          <span>${E.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${i?"is-done":""}">${o}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${h}" style="width:${o}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(T)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(w)} ${u}</span>
        <strong class="subtask-progress-pct ${i?"is-done":""}">${o}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${h}" style="width:${o}%;"></div>
      </div>
    </div>
  `}function ke(e,t,o,i=[]){let{detail:s,sessionOpenHint:h,liveSessionState:g,waiterConnected:T,collabWaiterConnected:u,mergeWaiterConnected:w,pendingMergeRetry:E,isStaleSession:B}=e,a=s.task;document.getElementById("detailId").textContent=`#${a.id}`;let r=document.getElementById("detailStatus");r.textContent=K[a.status]||a.status,r.className=`status-badge st-${a.status}`,document.getElementById("detailTitle").textContent=a.title;let P=[];["Done","Cancelled"].includes(a.status)||P.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),a.status==="Draft"&&P.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),a.status==="Waiting"&&P.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),a.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(a.status)&&P.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),a.status==="PlanReady"&&P.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),a.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(a.status)&&P.push(`<button class="btn btn-sm" id="actMerge">${a.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(a.status)&&P.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(a.status==="Failed"||a.status==="Cancelled")&&P.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),P.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let m=(s.subtasks?.length||0)>0;a.isArchived?(P.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),m&&P.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="\u540C\u65F6\u53D6\u6D88\u5F52\u6863\u672C\u5DE5\u5355\u53CA\u5168\u90E8\u5B50\u5DE5\u5355\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${s.subtasks.length})</button>`)):(P.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>'),m&&P.push(`<button class="btn btn-sm" id="actArchiveTree" title="\u540C\u65F6\u5F52\u6863\u672C\u5DE5\u5355\u3001\u5168\u90E8\u5B50\u5DE5\u5355\u53CA\u5176\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${s.subtasks.length})</button>`));let v=[];a.isArchived&&v.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${X(a.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),E&&v.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\uFF08\u8FD0\u884C waitMergeCommand \u540E\u5C06\u76F4\u63A5\u5728\u539F\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u4FEE\u590D\uFF0C\u907F\u514D\u65B0\u5F00 Fix \u4F1A\u8BDD\uFF09\u3002</div>');let H=i.filter(d=>d.hasOverlapWarning&&d.lastTaskId===a.id);for(let d of H)v.push(`<div class="banner banner-err">\u26A0 ${n(d.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${d.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);B&&v.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),s.unreadMessageCount>0&&!u&&v.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${s.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let y=s.tags?.length?s.tags.map(d=>`<span class="tag tag-custom" style="border-color:${n(d.color)};color:${n(d.color)};">${n(d.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',C=s.parentTask?`<button class="link-chip" data-jump-task="${s.parentTask.id}">\u2191 #${s.parentTask.id} [${n(K[s.parentTask.status]||s.parentTask.status)}] ${n(s.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',D=s.subtaskProgress||le(s.subtasks||[]),L=ce(D,"detail"),W=s.subtasks?.length?s.subtasks.map(d=>`
        <div class="subtask-row" data-jump-task="${d.id}">
          <span class="status-badge st-${n(d.status)}">${n(K[d.status]||d.status)}</span>
          <strong>#${d.id}</strong>
          <span>${n(d.title)}</span>
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(te(d.mergedCommitHash))}</span>`:""}
          ${!d.mergedCommitHash&&d.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(d.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',I=Pe(s.stageSpans||[]),V=s.prerequisites.length?s.prerequisites.map(d=>`
        <div class="subtask-row" data-jump-task="${d.taskId}">
          <span class="status-badge st-${n(d.status)}">${n(K[d.status]||d.status)}</span>
          <strong>#${d.taskId}</strong> ${n(d.title)}
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(te(d.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',O=s.dependents.length?s.dependents.map(d=>`<button class="link-chip" data-jump-task="${d.id}">#${d.id} ${n(d.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',F=(s.messages||[]).length>0?s.messages.map(d=>{let p=d.senderRole==="User"?"\u7528\u6237":d.fromTaskId?`\u5DE5\u5355 #${d.fromTaskId}`:d.senderRole,q=d.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':d.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${d.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(p)}</strong> \xB7 <span class="tag">${n(ye[d.kind]||d.kind)}</span> ${q}</span>
              <span class="task-id">${X(d.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(d.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',Y=a.status!=="Done"&&a.status!=="Cancelled"?`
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
  `:"",G=s.events.slice().reverse().map(d=>`
    <div class="event-item">
      <div class="event-time">${X(d.createdAtUtc)} \xB7 ${n(d.kind)}</div>
      <div>${n(d.message)}</div>
      ${d.detail?`<pre class="event-detail">${n(d.detail)}</pre>`:""}
    </div>
  `).join(""),z=a.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${a.waitingForTaskIds?.length?a.waitingForTaskIds.map(d=>`#${d}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(a.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(me(a.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${u?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${a.waitReason?`<br/>\u539F\u56E0\uFF1A${n(a.waitReason)}`:""}
      </div>
    `:"",Q=a.scheduledTaskId?i.find(d=>d.id===a.scheduledTaskId):null,j=a.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(Q?`${Q.name} (#${Q.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${a.scheduledTaskId}`)}</span></div>`:"",f=a.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${w?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",S=Array.from(new Set([...a.sessionIds||[],...a.sessionId?[a.sessionId]:[]].filter(Boolean))),k=S.length>1?`<div class="task-id" style="margin-top:4px;">\u5171\u5173\u8054 ${S.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5904\u7406\uFF09\uFF1A${S.map(d=>`<code>${n(d)}</code>`).join("\u3001")}</div>`:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${P.join("")}</div>
    ${v.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(a.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${y}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${C}</div>
        ${j}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${a.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":a.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${a.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${a.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(a.adapterName)} / <strong>${n(a.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(a.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${a.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${T?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${f}
        ${z}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(a.sessionTitle||"-")}${g?` [${n(g)}]`:""}<br/>
          ${h?`${n(h)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${k}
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

    ${I}

    <div class="section">
      <div class="section-head">
        <h3>Git \u63D0\u4EA4\u4E0E\u6539\u52A8\u68C0\u67E5</h3>
        <button class="btn btn-sm" id="actInspectCommits">\u{1F50D} \u68C0\u67E5\u63D0\u4EA4\u60C5\u51B5</button>
      </div>
      <div id="commitInspectArea" class="task-id">\u70B9\u51FB\u6309\u94AE\u8BFB\u53D6\u5206\u652F\u63D0\u4EA4\u8BB0\u5F55\u3001\u9886\u5148/\u843D\u540E\u4E3B\u5E72\u6570\u3001\u672A\u63D0\u4EA4\u6539\u52A8\u4E0E\u6587\u4EF6\u7EDF\u8BA1\u3002</div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${s.messages?.length||0}\uFF09</h3>
        ${(s.messages||[]).some(d=>!d.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
      </div>
      <div class="msg-list">${F}</div>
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
      <h3>\u5B50\u5DE5\u5355\uFF08${s.subtasks?.length||0}\uFF09</h3>
      ${L}
      <div class="stack-sm">${W}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${V}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${O}</div>
    </div>

    ${Y}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${s.events.length} \u6761\uFF09</h3>
      <div>${G}</div>
    </div>
  `,xe(a,h,t,o),document.getElementById("detailDrawer").classList.remove("hidden")}function Pe(e){if(!e||e.length===0)return"";let t=Date.now(),o=e.map(g=>{let T=new Date(g.startedAtUtc).getTime(),u=g.endedAtUtc?new Date(g.endedAtUtc).getTime():t;return{span:g,sec:Math.max(.5,(u-T)/1e3)}}),i=o.reduce((g,T)=>g+T.sec,0)||1,s=o.map(({span:g,sec:T})=>{let u=T/i*100,w=oe[g.status]||"#64748b",E=`${K[g.status]||g.status}\uFF08\u7B2C${g.attempt}\u6B21\uFF09\uFF1A${se(T)}`;return`<div style="width:${u.toFixed(2)}%;background:${w};height:100%;" title="${n(E)}"></div>`}).join(""),h=o.map(({span:g,sec:T})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${oe[g.status]||"#64748b"};"></i>${n(K[g.status]||g.status)} #${g.attempt}</span>
      <span class="task-id">${X(g.startedAtUtc)} \u2192 ${g.endedAtUtc?X(g.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${se(T)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${se(i)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${s}</div>
      <div class="span-list">${h}</div>
    </div>
  `}function Le(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',o=e.commits.length>0?e.commits.map(i=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(i.shortHash)}</span>
          <span>${n(i.subject)}</span>
          <span class="task-id">${n(i.author)} \xB7 ${X(i.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${o}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function xe(e,t,o,i){let s=(w,E)=>{let B=document.getElementById(w);B&&(B.onclick=()=>{E().catch(a=>b(a.message))})},h=document.getElementById("actEdit");h&&(h.onclick=()=>i.onEditTask(e));let g=document.getElementById("actCreateSub");g&&(g.onclick=()=>i.onCreateSubtask(e.id));let T=document.getElementById("copySessionBtn");T&&(T.onclick=()=>{navigator.clipboard.writeText(t),b("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(w=>{w.onclick=()=>i.onSelectTask(Number(w.dataset.jumpTask))}),s("actPublish",async()=>{await o.publishTask(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await i.onRefresh()}),s("actForceWake",async()=>{await o.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),b(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await i.onRefresh()}),s("actSwitchNew",async()=>{await o.switchToNewSession(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await i.onRefresh()}),s("actApprove",async()=>{await o.approvePlan(e.id,!0),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await i.onRefresh()}),s("actMerge",async()=>{await o.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),b(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await i.onRefresh()}),s("actComplete",async()=>{await o.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await i.onRefresh()}),s("actRetry",async()=>{await o.retryTask(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await i.onRefresh()}),s("actArchive",async()=>{let w=await o.archiveTask(e.id,!0,!1);b(w.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),i.onCloseDrawer(),await i.onRefresh()}),s("actArchiveTree",async()=>{let w=await o.archiveTask(e.id,!0,!0);b(w.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),i.onCloseDrawer(),await i.onRefresh()}),s("actUnarchive",async()=>{let w=await o.archiveTask(e.id,!1,!1);b(w.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await i.onRefresh()}),s("actUnarchiveTree",async()=>{let w=await o.archiveTask(e.id,!1,!0);b(w.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await i.onRefresh()}),s("actCancel",async()=>{let w=document.getElementById("cancelPolicy").value,E=document.getElementById("cancelCleanWt").checked;await o.cancelTask(e.id,w,E),b(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await i.onRefresh()}),s("actInspectCommits",async()=>{let w=document.getElementById("commitInspectArea");w.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let E=await o.inspectCommits(e.id);w.innerHTML=Le(E)}),s("actAckMsgs",async()=>{await o.ackMessages(e.id),b("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await i.onRefresh()});let u=document.getElementById("sendMsgForm");u&&(u.onsubmit=w=>{w.preventDefault(),(async()=>{try{let E=document.getElementById("msgKind").value,B=document.getElementById("msgContent"),a=B.value.trim();if(!a)return;await o.sendMessage(e.id,a,E),B.value="",b("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await i.onRefresh()}catch(E){b(`\u53D1\u9001\u5931\u8D25\uFF1A${E.message}`)}})()})}function be(e,t){let o=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),s=document.getElementById("maintModelList"),h=document.getElementById("maintModelForm"),g=document.getElementById("maintModelId"),T=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),w=document.getElementById("maintWorktreeList"),E=document.getElementById("scanWorktreesBtn"),B=document.getElementById("cleanAllWorktreesBtn"),a=document.getElementById("cleanDeleteBranches"),r=null,P=[],m=()=>{if(!r)return;let y=i.value||r.config.defaultAdapter||"antigravity",C=r.modelsByAdapter?.[y]||[];s.innerHTML=C.length>0?C.map(D=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(D.displayName)}</strong>
              <span class="tag mono">${n(D.modelId)}</span>
              <span class="tag">${n(D.source)}</span>
              ${D.description?`<span class="task-id">${n(D.description)}</span>`:""}
            </div>
            ${D.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(D.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',s.querySelectorAll("[data-del-model]").forEach(D=>{D.onclick=()=>{let L=D.dataset.delModel;(async()=>{try{await e.deleteModel(y,L),b(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${L}`),await t()}catch(W){b(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}})()}})},v=()=>{if(P.length===0){w.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}w.innerHTML=P.map((y,C)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(y.worktreePath)}</div>
          <div class="task-id">${n(y.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(y.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${C}">\u6E05\u7406</button>
      </div>
    `).join(""),w.querySelectorAll("[data-clean-idx]").forEach(y=>{y.onclick=()=>{let C=P[Number(y.dataset.cleanIdx)];C&&(async()=>{try{let D=await e.cleanupOrphanWorktrees([C.worktreePath],a.checked);b(`\u5DF2\u6E05\u7406 ${D.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await H()}catch(D){b(`\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()}})},H=async()=>{w.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{P=await e.listOrphanWorktrees(),v()}catch(y){w.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(y.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>o.classList.add("hidden"),i.onchange=m,E.onclick=()=>{H()},B.onclick=()=>{(async()=>{try{let y=await e.cleanupOrphanWorktrees([],a.checked);b(`\u5171\u6E05\u7406 ${y.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await H()}catch(y){b(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${y.message}`)}})()},h.addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let C=i.value||r?.config.defaultAdapter||"antigravity";await e.saveModel(C,g.value.trim(),T.value.trim(),u.value.trim()),h.reset(),b("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(C){b(`\u4FDD\u5B58\u5931\u8D25\uFF1A${C.message}`)}})()}),{open(y){r=y,i.innerHTML=y.adapters.map(C=>`<option value="${n(C.name)}" ${C.name===y.config.defaultAdapter?"selected":""}>${n(C.name)}</option>`).join(""),m(),o.classList.remove("hidden"),H()},refresh(y){r=y,o.classList.contains("hidden")||m()}}}function Te(e,t,o){let i=document.getElementById("scheduleModal"),s=document.getElementById("scheduleList"),h=document.getElementById("scheduleForm"),g=document.getElementById("scheduleFormTitle"),T=document.getElementById("schName"),u=document.getElementById("schKind"),w=document.getElementById("schIntervalWrap"),E=document.getElementById("schCronWrap"),B=document.getElementById("schIntervalMinutes"),a=document.getElementById("schCronExpr"),r=document.getElementById("schCronPreset"),P=document.getElementById("schTitleTemplate"),m=document.getElementById("schDesc"),v=document.getElementById("schPriority"),H=document.getElementById("schMode"),y=document.getElementById("schAutoMerge"),C=document.getElementById("schAdapter"),D=document.getElementById("schModel"),L=document.getElementById("schPreset"),W=document.getElementById("schTagPicker"),I=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),O=null,F=null,J=new Set,Y=()=>{let k=u.value==="Cron";w.classList.toggle("hidden",k),E.classList.toggle("hidden",!k)},G=(k,d)=>{if(!O)return;let p=O.modelsByAdapter?.[k]||[],q=p.map(l=>`<option value="${n(l.modelId)}">${n(l.displayName)} (${n(l.modelId)})</option>`);d&&!p.some(l=>l.modelId===d)&&q.unshift(`<option value="${n(d)}">${n(d)}</option>`),D.innerHTML=q.join("")||'<option value="pro">pro</option>',d?D.value=d:O.config.defaultModel&&p.some(l=>l.modelId===O.config.defaultModel)&&(D.value=O.config.defaultModel)},z=(k,d,p)=>{if(!O)return;let q=[...new Set([O.config.defaultAdapter,...O.adapters.map($=>$.name)])];C.innerHTML=q.map($=>`<option value="${n($)}">${n($)}</option>`).join("");let l=k||O.config.defaultAdapter||"antigravity";C.value=l,G(l,d);let c=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];L.innerHTML=c.map($=>`<option value="${n($)}">${$==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":$==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n($)}</option>`).join(""),L.value=p||"default";let x=ae(O.snapshot.tags||[]);if(x.length===0){W.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}W.innerHTML=x.map(({tag:$,depth:R})=>`
      <label class="picker-row" style="padding-left:${R*14+4}px;">
        <input type="checkbox" data-sch-tag="${$.id}" ${J.has($.id)?"checked":""} />
        <span class="color-dot" style="background:${n($.color)};"></span>
        <span class="picker-text">${n($.name)}</span>
      </label>
    `).join(""),W.querySelectorAll("[data-sch-tag]").forEach($=>{$.onchange=()=>{let R=Number($.dataset.schTag);$.checked?J.add(R):J.delete(R)}})},Q=()=>{F=null,J=new Set,g.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",h.reset(),u.value="Interval",B.value="60",a.value="0 9 * * *",r.value="",v.value="50",H.value="AutoImplement",y.value=O?.config.autoMergeByDefault===!1?"false":"true",I.checked=!0,V.checked=!0,Y(),z()},j=k=>{F=k.id,J=new Set(k.tagIds||[]),g.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${k.id}\uFF1A${k.name}`,T.value=k.name,u.value=k.scheduleKind,B.value=String(k.intervalMinutes||60),a.value=k.cronExpression||"0 9 * * *",r.value="",P.value=k.taskTitleTemplate,m.value=k.taskDescription||"",v.value=String(k.priority),H.value=k.executionMode,y.value=k.autoMerge?"true":"false",I.checked=k.enabled,V.checked=k.publishImmediately,Y(),z(k.adapterName,k.model,k.verifyPreset)},f=k=>{if(k.scheduleKind==="Cron")return`Cron: ${k.cronExpression||"-"}`;let d=k.intervalMinutes;return d%1440===0?`\u6BCF ${d/1440} \u5929`:d%60===0?`\u6BCF ${d/60} \u5C0F\u65F6`:`\u6BCF ${d} \u5206\u949F`},S=()=>{if(!O)return;let k=O.snapshot.scheduledTasks||[];if(k.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}s.innerHTML=k.map(p=>{let q=p.lastTaskStatus?K[p.lastTaskStatus]||p.lastTaskStatus:"\u5DF2\u79FB\u9664",l=!!(p.lastTaskId&&p.lastTaskStatus&&!["Done","Cancelled"].includes(p.lastTaskStatus)),c=p.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${p.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${p.lastTaskId} [${n(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',x=p.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(p.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${p.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${p.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${p.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${p.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${p.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(p.name)}</strong>
              <span class="tag ${p.enabled?"tag-hash":""}">${p.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(f(p))}</span>
              ${l?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${p.id} \xB7 \u7D2F\u8BA1 ${p.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(p.taskTitleTemplate)} \xB7 ${n(p.model)} \xB7 P${p.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${p.enabled?n(X(p.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(X(p.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${c}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${p.id}" data-next-enabled="${p.enabled?"false":"true"}">${p.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${p.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${p.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${p.id}">\u5220\u9664</button>
            </div>
          </div>
          ${x}
        </div>
      `}).join("");let d=new Map(k.map(p=>[p.id,p]));s.querySelectorAll("[data-jump-sch-task]").forEach(p=>{p.onclick=()=>{i.classList.add("hidden"),o(Number(p.dataset.jumpSchTask))}}),s.querySelectorAll("[data-toggle-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.toggleSch),l=p.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(q,l),b(l?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(c){b(`\u5207\u6362\u5931\u8D25\uFF1A${c.message}`)}})()}}),s.querySelectorAll("[data-trigger-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.triggerSch);(async()=>{try{let l=await e.triggerScheduleNow(q);b(l.message||(l.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(l){b(`\u89E6\u53D1\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-clear-sch-warn]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(q),b("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(l){b(`\u6D88\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-edit-sch]").forEach(p=>{p.onclick=()=>{let q=d.get(Number(p.dataset.editSch));q&&j(q)}}),s.querySelectorAll("[data-del-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.delSch);(async()=>{try{await e.deleteSchedule(q),b("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),F===q&&Q(),await t()}catch(l){b(`\u5220\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}})};return u.onchange=Y,C.onchange=()=>G(C.value),r.onchange=()=>{r.value&&(a.value=r.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>i.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>Q(),h.addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let d={name:T.value.trim(),enabled:I.checked,scheduleKind:u.value,intervalMinutes:Number(B.value)||60,cronExpression:u.value==="Cron"?a.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:m.value.trim(),priority:Number(v.value)||50,executionMode:H.value,autoMerge:y.value==="true",adapterName:C.value,model:D.value,verifyPreset:L.value,tagIds:[...J],publishImmediately:V.checked};F!==null?(await e.updateSchedule(F,d),b("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(d),b("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),Q(),await t()}catch(d){b(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${d.message}`)}})()}),{open(k){O=k,Q(),S(),i.classList.remove("hidden")},refresh(k){O=k,i.classList.contains("hidden")||S()}}}function $e(e,t){let o=document.getElementById("tagModal"),i=document.getElementById("tagTreeList"),s=document.getElementById("tagForm"),h=document.getElementById("tagFormTitle"),g=document.getElementById("tagName"),T=document.getElementById("tagParent"),u=document.getElementById("tagColor"),w=document.getElementById("tagDesc"),E=document.getElementById("tagDefaultModel"),B=document.getElementById("tagDefaultPreset"),a=document.getElementById("tagPromptHint"),r=document.getElementById("tagSortOrder"),P=document.getElementById("tagDeletePolicy"),m=null,v=null,H=L=>{if(!m)return;let W=ae(m.snapshot.tags||[]);T.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...W.filter(F=>F.tag.id!==L).map(F=>`<option value="${F.tag.id}">${"\u3000".repeat(F.depth)}${n(F.tag.name)}</option>`)].join("");let I=m.config.defaultAdapter||"antigravity",V=m.modelsByAdapter?.[I]||[];E.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...V.map(F=>`<option value="${n(F.modelId)}">${n(F.displayName)} (${n(F.modelId)})</option>`)].join("");let O=[...new Set(["default",...m.config.verifyPresets||[],"skip"])];B.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...O.map(F=>`<option value="${n(F)}">${F==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":F==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(F)}</option>`)].join("")},y=(L=null)=>{v=null,h.textContent=L?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${L}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",s.reset(),u.value="#4f8cff",r.value="0",H(null),T.value=L?String(L):""},C=L=>{v=L.id,h.textContent=`\u7F16\u8F91\u6807\u7B7E #${L.id}\uFF1A${L.name}`,H(L.id),g.value=L.name,T.value=L.parentId?String(L.parentId):"",u.value=L.color||"#4f8cff",w.value=L.description||"",E.value=L.defaultModel||"",B.value=L.defaultVerifyPreset||"",a.value=L.promptHint||"",r.value=String(L.sortOrder||0)},D=()=>{if(!m)return;let L=ae(m.snapshot.tags||[]);if(L.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}i.innerHTML=L.map(({tag:I,depth:V})=>`
      <div class="tag-tree-row" style="padding-left:${V*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(I.color)};"></span>
          <strong>${n(I.name)}</strong>
          ${I.defaultModel?`<span class="tag">${n(I.defaultModel)}</span>`:""}
          ${I.defaultVerifyPreset?`<span class="tag">${n(I.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${I.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${I.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${I.id}">\u5220</button>
        </div>
      </div>
    `).join("");let W=new Map((m.snapshot.tags||[]).map(I=>[I.id,I]));i.querySelectorAll("[data-add-child]").forEach(I=>{I.onclick=()=>y(Number(I.dataset.addChild))}),i.querySelectorAll("[data-edit-tag]").forEach(I=>{I.onclick=()=>{let V=W.get(Number(I.dataset.editTag));V&&C(V)}}),i.querySelectorAll("[data-del-tag]").forEach(I=>{I.onclick=()=>{let V=Number(I.dataset.delTag);(async()=>{try{await e.deleteTag(V,P.value),b("\u6807\u7B7E\u5DF2\u79FB\u9664"),v===V&&y(),await t()}catch(O){b(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>o.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>y(),s.addEventListener("submit",L=>{L.preventDefault(),(async()=>{try{let W=T.value?Number(T.value):null,I={name:g.value.trim(),color:u.value||"#4f8cff",description:w.value.trim(),sortOrder:Number(r.value)||0};v!==null?(W!==null?I.parentId=W:I.clearParentId=!0,E.value?I.defaultModel=E.value:I.clearDefaultModel=!0,B.value?I.defaultVerifyPreset=B.value:I.clearDefaultVerifyPreset=!0,a.value.trim()?I.promptHint=a.value.trim():I.clearPromptHint=!0,await e.updateTag(v,I),b("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(W!==null&&(I.parentId=W),E.value&&(I.defaultModel=E.value),B.value&&(I.defaultVerifyPreset=B.value),a.value.trim()&&(I.promptHint=a.value.trim()),await e.createTag(I),b("\u6807\u7B7E\u5DF2\u521B\u5EFA")),y(),await t()}catch(W){b(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${W.message}`)}})()}),{open(L){m=L,y(),D(),o.classList.remove("hidden")},refresh(L){m=L,o.classList.contains("hidden")||D()}}}function Ie(e,t){let o=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),s=document.getElementById("taskForm"),h=document.getElementById("inTitle"),g=document.getElementById("inDesc"),T=document.getElementById("inPriority"),u=document.getElementById("inMode"),w=document.getElementById("inAutoMerge"),E=document.getElementById("inParentTask"),B=document.getElementById("inAdapter"),a=document.getElementById("inModelSelect"),r=document.getElementById("customModelWrap"),P=document.getElementById("inCustomModel"),m=document.getElementById("inSaveCustomModel"),v=document.getElementById("inPreset"),H=document.getElementById("publishFieldWrap"),y=document.getElementById("inPublish"),C=document.getElementById("tagPicker"),D=document.getElementById("depSearchInput"),L=document.getElementById("depShowDone"),W=document.getElementById("depSelectedChips"),I=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),O=null,F=null,J=new Set,Y=new Set,G=!1,z=!1,Q=(l,c)=>{if(!O)return;let x=O.modelsByAdapter?.[l]||[],$=x.some(N=>N.modelId.toLowerCase()===c.toLowerCase()),R=x.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`).join("");if(a.innerHTML=`${R}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,$){let N=x.find(U=>U.modelId.toLowerCase()===c.toLowerCase());a.value=N.modelId,r.classList.add("hidden"),P.value=""}else c?(a.value="__custom__",r.classList.remove("hidden"),P.value=c):x.length>0&&(a.value=x[0].modelId,r.classList.add("hidden"))},j=()=>{if(!O)return;let l=ae(O.snapshot.tags||[]);if(l.length===0){C.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}C.innerHTML=l.map(({tag:c,depth:x})=>{let $=Y.has(c.id)?"checked":"",R=[c.defaultModel?`\u6A21\u578B:${c.defaultModel}`:"",c.defaultVerifyPreset?`\u9A8C\u8BC1:${c.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${x*14+4}px;">
          <input type="checkbox" value="${c.id}" ${$} />
          <span class="color-dot" style="background:${n(c.color)};"></span>
          <span>${n(c.name)}</span>
          ${R?`<span class="task-id">(${n(R)})</span>`:""}
        </label>
      `}).join(""),C.querySelectorAll('input[type="checkbox"]').forEach(c=>{c.onchange=()=>{let x=Number(c.value);c.checked?Y.add(x):Y.delete(x),!F&&O&&f(O.snapshot.tags)}})},f=l=>{let c=new Map(l.map(R=>[R.id,R])),x=null,$=null;for(let R of Y){let N=R,U=new Set;for(;N&&!U.has(N);){U.add(N);let M=c.get(N);if(!M)break;!x&&M.defaultModel&&(x=M.defaultModel),!$&&M.defaultVerifyPreset&&($=M.defaultVerifyPreset),N=M.parentId}}!G&&x&&Q(B.value,x),!z&&$&&(v.value=$)},S=()=>{if(!O)return;let l=O.snapshot.tasks,c=new Map((O.snapshot.tags||[]).map(M=>[M.id,M])),x=new Map(l.map(M=>[M.id,M])),$=D.value.trim().toLowerCase(),R=L.checked,N=F?.id??-1;J.size===0?W.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(W.innerHTML=[...J].map(M=>{let A=x.get(M),ee=A?`#${A.id} ${A.title}`:`#${M}`;return`<span class="chip">#${M} ${n(A?A.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${M}" title="${n(ee)}">\xD7</button></span>`}).join(""),W.querySelectorAll("[data-remove-dep]").forEach(M=>{M.onclick=()=>{J.delete(Number(M.dataset.removeDep)),S()}}));let U=l.filter(M=>M.id!==N&&M.status!=="Cancelled").filter(M=>R||M.status!=="Done"||J.has(M.id)).filter(M=>{if(!$)return!0;let A=$.startsWith("#")?$.slice(1):$,ee=(M.tagIds||[]).map(re=>c.get(re)?.name||"").join(" ").toLowerCase();return String(M.id).includes(A)||M.title.toLowerCase().includes($)||(K[M.status]||M.status).toLowerCase().includes($)||ee.includes($)}).sort((M,A)=>{let ee=M.status==="Done"?1:0,re=A.status==="Done"?1:0;return ee!==re?ee-re:A.id-M.id});I.innerHTML=U.length>0?U.slice(0,80).map(M=>{let A=J.has(M.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${M.id}" ${A} />
              <span class="status-badge st-${n(M.status)}">${n(K[M.status]||M.status)}</span>
              <span class="task-id">#${M.id}</span>
              <span class="picker-text">${n(M.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',I.querySelectorAll('input[type="checkbox"]').forEach(M=>{M.onchange=()=>{let A=Number(M.value);M.checked?J.add(A):J.delete(A),S()}})};B.onchange=()=>{let l=a.value==="__custom__"?P.value.trim():a.value;Q(B.value,l)},a.onchange=()=>{G=!0,a.value==="__custom__"?(r.classList.remove("hidden"),P.focus()):r.classList.add("hidden")},v.onchange=()=>{z=!0},D.oninput=S,L.onchange=S;let k=(l,c,x,$,R,N)=>{O=l,B.innerHTML=l.adapters.map(A=>`<option value="${n(A.name)}">${n(A.name)} (${A.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),B.value=$;let U=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];v.innerHTML=U.map(A=>`<option value="${n(A)}">${A==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":A==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(A)}</option>`).join(""),v.value=U.includes(N)?N:"default";let M=l.snapshot.tasks.filter(A=>A.id!==c&&A.status!=="Cancelled");E.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...M.map(A=>`<option value="${A.id}">#${A.id} [${n(K[A.status]||A.status)}] ${n(A.title)}</option>`)].join(""),E.value=x?String(x):"",Q($,R),D.value="",L.checked=!1,m.checked=!1,j(),S()},d=(l,c=null)=>{F=null,G=!1,z=!1,J=new Set,Y=new Set,i.textContent=c?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${c}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",V.textContent="\u521B\u5EFA\u5DE5\u5355",H.classList.remove("hidden"),s.reset(),T.value="50",u.value="AutoImplement",w.value=l.config.autoMergeByDefault?"true":"false",y.checked=!0,k(l,null,c,l.config.defaultAdapter||"antigravity",l.config.defaultModel||"pro","default"),o.classList.remove("hidden"),h.focus()},p=(l,c)=>{F=c,G=!0,z=!0,J=new Set(c.dependencyIds||[]),Y=new Set(c.tagIds||[]),i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${c.id}`,V.textContent="\u4FDD\u5B58\u4FEE\u6539",H.classList.add("hidden"),h.value=c.title,g.value=c.description,T.value=String(c.priority),u.value=c.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",w.value=c.autoMerge?"true":"false",k(l,c.id,c.parentTaskId??null,c.adapterName,c.model,c.verifyPreset),o.classList.remove("hidden")},q=()=>{o.classList.add("hidden"),F=null};return document.getElementById("closeTaskModalBtn").onclick=q,document.getElementById("cancelTaskModalBtn").onclick=q,s.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let c=B.value,x=a.value==="__custom__",$=x?P.value.trim():a.value;if(!$){b("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}x&&m.checked&&await e.saveModel(c,$,$,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let R=E.value,N=R?Number(R):void 0,U={title:h.value.trim(),description:g.value.trim(),priority:Number(T.value),executionMode:u.value,autoMerge:w.value==="true",adapterName:c,model:$,verifyPreset:v.value,dependencyIds:[...J],tagIds:[...Y]};if(F)N?U.parentTaskId=N:U.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(F.status)||delete U.dependencyIds,await e.updateTask(F.id,U),b(`\u5DE5\u5355 #${F.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{N&&(U.parentTaskId=N),U.publishImmediately=y.checked;let M=await e.createTask(U);b(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${M.id}`)}q(),await t()}catch(c){b(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}})()}),{openCreate:d,openEdit:p,close:q}}function Se(e,t,o,i,s){let{snapshot:h}=o,g=new Map(h.tags.map(a=>[a.id,a])),T=new Map((h.scheduledTasks||[]).map(a=>[a.id,a])),u=new Map;for(let a of h.scheduledTasks||[])if(a.hasOverlapWarning&&a.lastTaskId){let r=u.get(a.lastTaskId)||[];r.push(a),u.set(a.lastTaskId,r)}let w=new Set(h.staleSessionTaskIds||[]),E=h.unreadMessageCounts||{},B=Ce(h.tasks,h.subtaskProgressByTaskId);t.innerHTML=[`<button class="tab-btn ${i==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${h.tasks.length})</button>`,...he.map(a=>{let r=h.tasks.filter(P=>a.statuses.includes(P.status)).length;return`<button class="tab-btn ${i===a.key?"active":""}" data-tab="${a.key}">${n(a.title)} (${r})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(a=>{a.onclick=()=>s.onMobileTabChange(a.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=he.map(a=>{let r=h.tasks.filter(v=>a.statuses.includes(v.status)),P=i!=="all"&&i!==a.key?"mobile-hidden":"",m=r.map(v=>He(v,o,g,T,u,w,E,B)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${P}">
        <div class="column-header">
          <span>${n(a.title)}</span>
          <span class="column-count">${r.length}</span>
        </div>
        <div class="column-list">${m}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(a=>{a.onclick=()=>s.onSelectTask(Number(a.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(a=>{a.onclick=r=>{r.stopPropagation(),s.onForceWake(Number(a.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(a=>{a.onclick=r=>{r.stopPropagation(),s.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true")}})}function Ce(e,t){let o=new Map;if(t){for(let[s,h]of Object.entries(t)){let g=Number(s);Number.isFinite(g)&&h&&h.totalCount>0&&o.set(g,h)}return o}let i=new Map;for(let s of e){if(!s.parentTaskId)continue;let h=i.get(s.parentTaskId)||[];h.push(s),i.set(s.parentTaskId,h)}for(let[s,h]of i.entries()){let g=le(h);g&&o.set(s,g)}return o}function He(e,t,o,i,s,h,g,T){let u=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let v=i.get(e.scheduledTaskId),H=v?`\u23F1 ${v.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;u.push(`<span class="tag tag-schedule">${n(H)}</span>`)}for(let v of e.tagIds||[]){let H=o.get(v);H&&u.push(`<span class="tag tag-custom" style="border-color:${n(H.color)};color:${n(H.color)};">${n(H.name)}</span>`)}if(e.executionMode==="PlanOnly"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&u.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(u.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&u.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let v=(t.connectedWaiterTaskIds||[]).includes(e.id);u.push(`<span class="tag ${v?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${v?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let v=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),H=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(y=>`#${y}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${H} \xB7 ${n(me(e.waitTimeoutAtUtc))}</span>`),u.push(`<span class="tag ${v?"tag-hash":"tag-warn"}">${v?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let v=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);u.push(`<span class="tag ${v?"tag-hash":""}">${v?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&u.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(v=>`#${v}`).join(",")}</span>`),e.mergedCommitHash?u.push(`<span class="tag tag-hash">${n(te(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&u.push(`<span class="tag tag-branch">\u5206\u652F@${n(te(e.deliveredBranchHash))}</span>`);let w=g[String(e.id)]||0;w>0&&u.push(`<span class="tag tag-msg">\u2709 ${w} \u672A\u8BFB</span>`);let E=s.get(e.id)||[];for(let v of E)u.push(`<span class="tag tag-err" title="${n(v.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(v.name)} (\u8DF3${v.skippedCount}\u6B21)</span>`);h.has(e.id)&&u.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&u.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let B=[];e.status==="Waiting"&&B.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?B.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&B.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let a=B.length>0?`<div class="action-bar" style="margin-top:6px;">${B.join("")}</div>`:"",r=E.length>0?"card-schedule-warn":"",P=e.isArchived?"card-archived":"",m=ce(T.get(e.id),"card");return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${r} ${P}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(K[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${m}
      <div class="card-meta">${u.join("")}</div>
      ${a}
    </article>
  `}var ve=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)",color:"#4f8cff",strokeWidth:2.2,fillArea:"rgba(79,140,255,0.16)",swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:2,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:2,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f5b642",strokeWidth:1.9,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ie=new Set,ue=null;function we(e,t,o,i){ue&&(ue.disconnect(),ue=null),e.className="timeline-page";let s=new Map(o.map(m=>[m.id,m])),h=new Date(t.windowStartUtc).getTime(),g=Math.max(h+6e4,new Date(t.windowEndUtc).getTime()),T=g-h,u=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(m=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(m.status)).map(m=>({label:`${K[m.status]||m.status} \u5E73\u5747\u8017\u65F6`,value:`${se(m.averageSeconds)} (${m.spanCount}\u6B21)`,accent:oe[m.status]||"var(--text-muted)"}))],w=Date.now(),E=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(m=>{let v=m.tagIds.map(y=>{let C=s.get(y);return C?`<span class="tag tag-custom" style="border-color:${n(C.color)};color:${n(C.color)};">${n(C.name)}</span>`:""}).join(""),H=m.spans.map(y=>{let C=Math.max(h,new Date(y.startedAtUtc).getTime()),D=Math.min(g,y.endedAtUtc?new Date(y.endedAtUtc).getTime():w);if(D<=C)return"";let L=(C-h)/T*100,W=Math.max(.5,(D-C)/T*100),I=oe[y.status]||"#64748b",V=Math.max(0,(D-C)/1e3),O=`${K[y.status]||y.status}\uFF08\u7B2C ${y.attempt} \u6B21\uFF09
${X(y.startedAtUtc)} ~ ${y.endedAtUtc?X(y.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${se(V)}${y.note?`
\u8BF4\u660E\uFF1A${y.note}`:""}`;return`<div class="gantt-seg" style="left:${L.toFixed(3)}%;width:${W.toFixed(3)}%;background:${I};" title="${n(O)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${m.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${m.taskId}</span>
                <span>${n(m.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(m.currentStatus)}">${n(K[m.currentStatus]||m.currentStatus)}</span>
                <span class="task-id">${n(m.model)}</span>
                ${v}
              </div>
            </div>
            <div class="gantt-track">${H}</div>
          </div>
        `}).join(""),B=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(m=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${oe[m]};"></i>
      ${n(K[m])}
    </span>
  `).join(""),a=ve.map(m=>`
      <button type="button" class="legend-item legend-toggle ${ie.has(m.key)?"is-hidden":""}" data-series-toggle="${m.key}" title="\u70B9\u51FB\u663E\u793A/\u9690\u85CF\u8BE5\u66F2\u7EBF">
        <i class="${m.swatchClass}" style="border-top-color:${m.color};"></i>
        <span>${n(m.label)}</span>
      </button>
    `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${u.map(m=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(m.label)}</div>
          <div class="kpi-value" style="color:${m.accent};">${n(m.value)}</div>
        </div>
      `).join("")}
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <div>
          <h3>\u65F6\u95F4 - \u5E76\u884C\u5EA6\u8D8B\u52BF</h3>
          <span class="task-id">${ne(t.windowStartUtc)} \uFF5E ${ne(t.windowEndUtc)} \xB7 \u91CD\u53E0\u6570\u503C\u81EA\u52A8\u5206\u8F68\u9519\u4F4D\uFF0C\u70B9\u51FB\u56FE\u4F8B\u53EF\u5F00\u5173\u66F2\u7EBF</span>
        </div>
        <div class="legend-bar">
          ${a}
          <span class="legend-item"><i class="legend-dash"></i>\u5E76\u53D1\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap" id="concurrencyChartWrap"></div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u7518\u7279\u6761\uFF08\u70B9\u51FB\u5DE5\u5355\u67E5\u770B\u8BE6\u60C5\uFF09</h3>
        <div class="legend-bar">${B}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${ne(t.windowStartUtc)}</span>
          <span>${ne(new Date(h+T*.25).toISOString())}</span>
          <span>${ne(new Date(h+T*.5).toISOString())}</span>
          <span>${ne(new Date(h+T*.75).toISOString())}</span>
          <span>${ne(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${E}</div>
    </section>
  `;let r=e.querySelector("#concurrencyChartWrap"),P=()=>{if(!r)return;let m=Math.floor(r.clientWidth||e.clientWidth-52||920),v=Math.max(460,m);Ae(r,t,h,g,v)};if(e.querySelectorAll("[data-series-toggle]").forEach(m=>{m.onclick=()=>{let v=m.dataset.seriesToggle;ie.has(v)?(ie.delete(v),m.classList.remove("is-hidden")):(ie.add(v),m.classList.add("is-hidden")),P()}}),P(),r&&typeof ResizeObserver<"u"){let m=Math.floor(r.clientWidth);ue=new ResizeObserver(v=>{let H=Math.floor(v[0]?.contentRect.width||0);H>0&&Math.abs(H-m)>=8&&(m=H,P())}),ue.observe(r)}e.querySelectorAll(".gantt-row").forEach(m=>{m.onclick=()=>i(Number(m.dataset.taskId))})}function Ae(e,t,o,i,s){let E=Math.max(120,s-40-18),B=164,a=Math.max(1,i-o),r=t.concurrencySeries||[],P=ve.filter(l=>!ie.has(l.key)),m=r.reduce((l,c)=>Math.max(l,c.activeExecutionCount,c.waitingCount,c.mergeQueuedCount,c.planReadyCount),0),v=Math.max(t.maxConcurrency+1,m+1,2),H=l=>40+(l-o)/a*E,y=l=>16+B-l/v*B,C=B/v,D=Math.min(3.4,Math.max(2,C*.22)),L=18,W=16+B-1.5,I=r.map(l=>new Date(l.atUtc).getTime()),V=new Map;for(let l of P)V.set(l.key,new Array(r.length));for(let l=0;l<r.length;l++){let c=r[l],x=new Map;for(let $ of P){let R=$.pick(c),N=x.get(R)||[];N.push($),x.set(R,N)}for(let[$,R]of x.entries()){let N=y($),U=R.length;for(let M=0;M<U;M++){let A=N;if(U>1)if($===0)A=W-(U-1-M)*D;else{let ee=M-(U-1)/2;A=N+ee*D}else $===0&&(A=W);A=Math.max(L,Math.min(W,A)),V.get(R[M].key)[l]=A}}}let O=l=>{if(r.length===0)return"";let c=V.get(l.key);if(!c||c.length===0)return"";let x=`M ${H(I[0]).toFixed(1)} ${c[0].toFixed(1)}`;for(let $=1;$<r.length;$++){let R=c[$-1].toFixed(1),N=H(I[$]).toFixed(1),U=c[$].toFixed(1);x+=` L ${N} ${R} L ${N} ${U}`}return x},F=()=>{if(r.length===0||ie.has("active"))return"";let l=`M ${H(I[0]).toFixed(1)} ${y(r[0].activeExecutionCount).toFixed(1)}`;for(let R=1;R<r.length;R++){let N=y(r[R-1].activeExecutionCount).toFixed(1),U=H(I[R]).toFixed(1),M=y(r[R].activeExecutionCount).toFixed(1);l+=` L ${U} ${N} L ${U} ${M}`}let c=H(I[r.length-1]).toFixed(1),x=H(I[0]).toFixed(1),$=(16+B).toFixed(1);return`${l} L ${c} ${$} L ${x} ${$} Z`},J=[],Y=v>8?Math.ceil(v/5):1;for(let l=0;l<=v;l+=Y){let c=y(l);J.push(`
      <line x1="40" y1="${c.toFixed(1)}" x2="${s-18}" y2="${c.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="32" y="${(c+3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${l}</text>
    `)}let G=s>=1400?9:s>=960?7:s>=620?5:3,z=[];for(let l=0;l<G;l++){let c=G===1?0:l/(G-1),x=40+c*E,$=l===0?"start":l===G-1?"end":"middle",R=ne(new Date(o+c*a).toISOString());z.push(`
      <line x1="${x.toFixed(1)}" y1="16" x2="${x.toFixed(1)}" y2="${(16+B).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="202" text-anchor="${$}" fill="#93a0b8" font-size="11">${R}</text>
    `)}let Q=y(t.maxConcurrency),j=F(),f=P.map(l=>{let c=O(l);if(!c)return"";let x=l.dashArray?` stroke-dasharray="${l.dashArray}"`:"";return`<path d="${c}" fill="none" stroke="${l.color}" stroke-width="${l.strokeWidth}"${x} stroke-linejoin="round" stroke-linecap="round" />`}).join(""),S=P.map(l=>`<circle data-hover-dot="${l.key}" cx="0" cy="0" r="3.6" fill="${l.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`).join("");if(e.innerHTML=`
    <svg width="${s}" height="210" viewBox="0 0 ${s} 210" class="concurrency-svg">
      ${J.join("")}
      ${z.join("")}
      <line x1="40" y1="${Q.toFixed(1)}" x2="${s-18}" y2="${Q.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${j?`<path d="${j}" fill="rgba(79,140,255,0.16)" />`:""}
      ${f}
      <line id="chartHoverLine" x1="0" y1="16" x2="0" y2="${(16+B).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${S}
      <rect id="chartHoverOverlay" x="40" y="16" width="${E}" height="${B}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `,r.length===0)return;let k=e.querySelector("#chartHoverOverlay"),d=e.querySelector("#chartHoverLine"),p=e.querySelector("#chartTooltip");if(!k||!d||!p)return;let q=()=>{d.style.display="none",p.classList.add("hidden"),e.querySelectorAll("[data-hover-dot]").forEach(l=>{l.style.display="none"})};k.onmouseleave=q,k.onmousemove=l=>{let c=k.getBoundingClientRect(),x=Math.max(0,Math.min(E,l.clientX-c.left)),$=o+x/E*a,R=0;for(let Z=0;Z<I.length&&I[Z]<=$;Z++)R=Z;let N=r[R],U=40+x;d.setAttribute("x1",U.toFixed(1)),d.setAttribute("x2",U.toFixed(1)),d.style.display="";for(let Z of P){let de=e.querySelector(`[data-hover-dot="${Z.key}"]`),ge=V.get(Z.key);de&&ge&&(de.setAttribute("cx",U.toFixed(1)),de.setAttribute("cy",ge[R].toFixed(1)),de.style.display="")}let M=ve.map(Z=>{let de=Z.pick(N);return`
        <div class="chart-tooltip-row" ${ie.has(Z.key)?'style="opacity:0.45;"':""}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${Z.color};"></i>
            ${n(Z.label)}
          </span>
          <span class="chart-tooltip-val">${de}</span>
        </div>
      `}).join("");p.innerHTML=`
      <div class="chart-tooltip-time">${n(X(new Date($).toISOString()))}</div>
      ${M}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>\u5E76\u53D1\u4E0A\u9650</span>
        <span class="chart-tooltip-val">${t.maxConcurrency}</span>
      </div>
    `,p.classList.remove("hidden");let A=p.offsetWidth||190,ee=U+12,re=ee+A>s-6?Math.max(44,U-A-12):ee;p.style.left=`${re.toFixed(0)}px`}}function Ee(e,t,o,i){e.className="tree-page";let s=t.snapshot.tasks,h=new Map(t.snapshot.tags.map(r=>[r.id,r])),g=new Map(s.map(r=>[r.id,r])),T=new Map;for(let r of s){let P=r.parentTaskId&&g.has(r.parentTaskId)?r.parentTaskId:null,m=T.get(P)||[];m.push(r),T.set(P,m)}for(let r of T.values())r.sort((P,m)=>m.priority-P.priority||P.id-m.id);let u=new Set,w=t.snapshot.subtaskProgressByTaskId||{},E=(r,P)=>{if(u.has(r.id))return"";u.add(r.id);let m=T.get(r.id)||[],v=w[String(r.id)]||le(m),H=ce(v,"tree"),y=(r.tagIds||[]).map(L=>{let W=h.get(L);return W?`<span class="tag tag-custom" style="border-color:${n(W.color)};color:${n(W.color)};">${n(W.name)}</span>`:""}).join(""),C=r.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${r.dependencyIds.map(L=>`#${L}`).join(", ")}</span>`:"",D=r.mergedCommitHash?`<span class="tag tag-hash">${n(te(r.mergedCommitHash))}</span>`:r.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(r.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${P*22}px;">
        <div class="tree-node-card" data-task-id="${r.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(r.status)}">${n(K[r.status]||r.status)}</span>
            <span class="task-id">#${r.id}</span>
            <strong class="tree-node-title">${n(r.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${r.priority}</span>
            <span class="tag">${n(r.model)}</span>
            ${H}
            ${y}
            ${C}
            ${D}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${r.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${m.map(L=>E(L,P+1)).join("")}
      </div>
    `},B=T.get(null)||[],a=B.length>0?B.map(r=>E(r,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${s.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${a}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(r=>{r.onclick=()=>o(Number(r.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(r=>{r.onclick=P=>{P.stopPropagation(),i(Number(r.dataset.parentId))}})}function Me(e){let t=null,o=null,i=null,s="board",h="all",g=!1,T,u={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},w=document.getElementById("mainContent"),E=document.getElementById("filterTabs"),B=document.getElementById("scheduleWarningBar"),a=document.getElementById("scheduleManagerBtn"),r=document.getElementById("filterTimePreset"),P=document.getElementById("customTimeWrap"),m=document.getElementById("filterCustomFrom"),v=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),y=document.getElementById("filterTagSelect"),C=document.getElementById("filterIncludeChildTags"),D=document.getElementById("filterIncludeArchived"),L=document.getElementById("filterSearch"),W=document.getElementById("filterCountBadge"),I=Ie(e,async()=>{await j(!1)}),V=$e(e,async()=>{await j(!1)}),O=be(e,async()=>{await j(!1)}),F=Te(e,async()=>{await j(!1)},f=>{Q(f,!1)});function J(f,S){if(t){b(`${f}\uFF1A${S}`);return}w.className="timeline-page",w.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(f)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(S)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let k=document.getElementById("retryBootBtn");k&&(k.onclick=()=>{j(!1)})}function Y(){if(!t)return;let{snapshot:f,adapters:S}=t;document.getElementById("repoBadge").textContent=`${f.repositoryName} (${f.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${f.activeSlotCount} / ${f.maxConcurrency}`,document.getElementById("adapterBadges").innerHTML=S.map(c=>`<span class="pill ${c.isAvailable?"pill-ok":"pill-warn"}" title="${n(c.statusSummary)}">${n(c.name)}: ${c.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let k=document.getElementById("pauseDispatchBtn");k.textContent=f.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",k.className=f.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let d=f.scheduledTasks||[],p=d.filter(c=>c.hasOverlapWarning);if(p.length>0)a.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${p.length}`,a.className="btn btn-danger btn-sm";else{let c=d.filter(x=>x.enabled).length;a.textContent=c>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${c})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",a.className="btn btn-sm"}z(p);let q=ae(f.tags||[]),l=u.selectedTagId!==null?String(u.selectedTagId):"";y.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...q.map(c=>`<option value="${c.tag.id}">${"\u3000".repeat(c.depth)}${n(c.tag.name)}</option>`)].join(""),y.value=l,W.textContent=`\u663E\u793A ${f.tasks.length} / \u5171 ${f.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",s==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",s==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",s==="tree")}function G(){t&&(Y(),s==="board"?(E.classList.remove("force-hidden"),Se(w,E,t,h,{onSelectTask:f=>{Q(f,!1)},onForceWake:f=>{(async()=>{try{await e.forceWake(f,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),b(`\u5DE5\u5355 #${f} \u5DF2\u5F3A\u5236\u5524\u9192`),await j(!1)}catch(S){b(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${S.message}`)}})()},onArchiveTask:(f,S)=>{(async()=>{try{let k=await e.archiveTask(f,S);b(k.message||(S?`\u5DE5\u5355 #${f} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${f} \u5DF2\u53D6\u6D88\u5F52\u6863`)),S&&i===f&&(i=null,document.getElementById("detailDrawer").classList.add("hidden")),await j(!1)}catch(k){b(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${k.message}`)}})()},onMobileTabChange:f=>{h=f,G()}})):s==="timeline"?(E.classList.add("force-hidden"),o?we(w,o,t.snapshot.tags||[],f=>{Q(f,!1)}):(w.className="timeline-page",w.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(E.classList.add("force-hidden"),Ee(w,t,f=>{Q(f,!1)},f=>{t&&I.openCreate(t,f)})),V.refresh(t),O.refresh(t),F.refresh(t))}function z(f){if(f.length===0){B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML=f.map(S=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(S.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${S.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${S.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${S.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${S.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${S.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),B.querySelectorAll("[data-warn-jump-task]").forEach(S=>{S.onclick=()=>{Q(Number(S.dataset.warnJumpTask),!1)}}),B.querySelectorAll("[data-warn-open-sch]").forEach(S=>{S.onclick=()=>{t&&F.open(t)}}),B.querySelectorAll("[data-warn-clear-sch]").forEach(S=>{S.onclick=()=>{let k=Number(S.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(k),b("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await j(!1)}catch(d){b(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${d.message}`)}})()}})}async function Q(f,S){try{i=f;let k=await e.getTask(f);ke(k,e,{onRefresh:()=>j(!0),onSelectTask:d=>{Q(d,!1)},onEditTask:d=>{t&&I.openEdit(t,d)},onCreateSubtask:d=>{t&&I.openCreate(t,d)},onCloseDrawer:()=>{i=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(k){S||b(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${k.message}`)}}async function j(f=!1){if(!g){g=!0;try{let S=fe(u);t=await e.getSnapshot(S),s==="timeline"&&(o=await e.getTimeline(S)),G(),i!==null&&await Q(i,!0)}catch(S){let k=S.message||String(S);t?f||b(`\u5237\u65B0\u5931\u8D25\uFF1A${k}`):J("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",k)}finally{g=!1}}}document.getElementById("refreshBtn").onclick=()=>{j(!1)},document.getElementById("createBtn").onclick=()=>{t&&I.openCreate(t,null)},a.onclick=()=>{t&&F.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&V.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&O.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{i=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{s="board",G()},document.getElementById("viewTimelineBtn").onclick=()=>{s="timeline",G(),j(!1)},document.getElementById("viewTreeBtn").onclick=()=>{s="tree",G()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let f=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(f,void 0),b(f?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await j(!1)}catch(S){b(`\u5207\u6362\u5931\u8D25\uFF1A${S.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let f=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,f).then(()=>j(!1)).catch(S=>b(S.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let f=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,f).then(()=>j(!1)).catch(S=>b(S.message))},r.onchange=()=>{u.timePreset=r.value,P.classList.toggle("hidden",u.timePreset!=="custom"),j(!1)},m.onchange=()=>{u.customFrom=m.value,j(!1)},v.onchange=()=>{u.customTo=v.value,j(!1)},H.onchange=()=>{u.filterTerminalOnly=H.checked,j(!1)},y.onchange=()=>{u.selectedTagId=y.value?Number(y.value):null,j(!1)},C.onchange=()=>{u.includeChildTags=C.checked,j(!1)},D.onchange=()=>{u.includeArchived=D.checked,j(!1)},L.oninput=()=>{u.search=L.value,window.clearTimeout(T),T=window.setTimeout(()=>{j(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{u.timePreset="all",u.customFrom="",u.customTo="",u.filterTerminalOnly=!0,u.search="",u.selectedTagId=null,u.includeChildTags=!0,u.includeArchived=!1,r.value="all",P.classList.add("hidden"),m.value="",v.value="",H.checked=!0,y.value="",C.checked=!0,D.checked=!1,L.value="",j(!1)},document.getElementById("attachForm").addEventListener("submit",f=>{f.preventDefault(),(async()=>{try{let S=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),b(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${S.id}`),await j(!1)}catch(S){b(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${S.message}`)}})()}),window.addEventListener("error",f=>{J("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",f.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",f=>{let S=f.reason instanceof Error?f.reason.message:String(f.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");J("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",S)}),(async()=>{try{await e.connect(f=>{t=f,G()},()=>{j(!0)},f=>{let S=document.getElementById("bootSubText");S&&!t&&(S.textContent=f)}),t||await j(!1)}catch(f){J("\u8FDE\u63A5 AgentBoard \u5931\u8D25",f.message||String(f))}})()}function Be(e){let t=new URLSearchParams;for(let[i,s]of Object.entries(e))s==null||s===""||(Array.isArray(s)?s.length>0&&t.set(i,s.join(",")):t.set(i,String(s)));let o=t.toString();return o?`?${o}`:""}async function _(e,t={}){let o=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),i=await o.text(),s=i?JSON.parse(i):{};if(!o.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${o.status}\uFF09`);return s}var pe=class{mode="web";async connect(t,o){let i=()=>{let s=new EventSource("/api/events");s.addEventListener("board_changed",()=>o()),s.onerror=()=>{s.close(),window.setTimeout(i,3e3)}};i()}getSnapshot(t){return _(`/api/board${Be(t)}`)}getTask(t){return _(`/api/tasks/${t}`)}createTask(t){return _("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,o){return _(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(o)})}attachSession(t){return _("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return _(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return _(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,o){return _(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:o})})}submitForMerge(t,o){return _(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:o})})}completeTask(t,o){return _(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:o})})}retryTask(t){return _(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,o,i=!1){return _(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:o,includeSubtasks:i})})}cancelTask(t,o,i){return _(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:o,cleanupWorktree:i})})}forceWake(t,o){return _(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:o})})}getTimeline(t){return _(`/api/analytics/timeline${Be(t)}`)}inspectCommits(t){return _(`/api/tasks/${t}/commits`)}sendMessage(t,o,i){return _(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:i,content:o})})}ackMessages(t){return _(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return _("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,o){return _(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(o)})}deleteTag(t,o){return _(`/api/tags/${t}?policy=${encodeURIComponent(o)}`,{method:"DELETE"})}saveModel(t,o,i,s){return _("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:o,displayName:i,description:s})})}deleteModel(t,o){return _(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(o)}`,{method:"DELETE"})}updateRuntime(t,o){return _("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:o})})}listOrphanWorktrees(){return _("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,o){return _("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:o})})}createSchedule(t){return _("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,o){return _(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(o)})}deleteSchedule(t){return _(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,o){return _(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:o})})}triggerScheduleNow(t){return _(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return _(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};Me(new pe);})();
