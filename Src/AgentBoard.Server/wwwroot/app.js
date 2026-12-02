(()=>{var he=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],K={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},oe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},fe={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function te(e){return e?e.slice(0,10):""}function X(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ne(e){let t=new Date(e),o=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0"),s=String(t.getHours()).padStart(2,"0"),f=String(t.getMinutes()).padStart(2,"0");return`${o}-${i} ${s}:${f}`}function se(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let o=Math.floor(t/60),i=t%60;if(o<60)return i>0?`${o}m ${i}s`:`${o}m`;let s=Math.floor(o/60),f=o%60;return f>0?`${s}h ${f}m`:`${s}h`}function me(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${se(t)}`}function T(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function ae(e){let t=new Map,o=new Set(e.map(v=>v.id));for(let v of e){let I=v.parentId&&o.has(v.parentId)?v.parentId:null,c=t.get(I)||[];c.push(v),t.set(I,c)}for(let v of t.values())v.sort((I,c)=>I.sortOrder-c.sortOrder||I.id-c.id);let i=[],s=new Set,f=(v,I,c)=>{let E=t.get(v)||[];for(let M of E){if(s.has(M.id))continue;s.add(M.id);let B=c?`${c} / ${M.name}`:M.name;i.push({tag:M,depth:I,fullPath:B}),f(M.id,I+1,B)}};return f(null,0,""),i}function ye(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},o=new Date;if(e.timePreset==="today"){let i=new Date(o.getFullYear(),o.getMonth(),o.getDate());t.fromUtc=i.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(o.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(o.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),t.toUtc=i.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e){if(!e||e.length===0)return null;let t=0,o=0,i=0,s=0;for(let I of e)I.status==="Done"?t++:I.status==="Cancelled"?o++:I.status==="Failed"?i++:s++;let f=e.length-o,v=f>0?Math.round(t*1e3/f)/10:0;return{totalCount:e.length,effectiveTotalCount:f,completedCount:t,cancelledCount:o,activeCount:s,failedCount:i,completionPercent:v}}function ce(e,t){if(!e||e.totalCount<=0)return"";let o=Math.max(0,Math.min(100,Math.round(e.completionPercent))),i=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,s=e.failedCount>0,f=i?"subtask-progress-fill is-done":s?"subtask-progress-fill is-warn":"subtask-progress-fill",v=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${o}%\uFF09`];e.activeCount>0&&v.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&v.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&v.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let I=v.join(" \xB7 "),c=s?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",E=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(I)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${f}" style="width:${o}%;"></span>
        </span>
        <span class="subtask-progress-text ${i?"is-done":""}">${n(E)} \xB7 ${o}%</span>
        ${c}
      </span>
    `;if(t==="detail"){let M=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&M.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&M.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&M.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(I)}">
        <div class="subtask-progress-head">
          <span>${M.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${i?"is-done":""}">${o}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${f}" style="width:${o}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(I)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(E)} ${c}</span>
        <strong class="subtask-progress-pct ${i?"is-done":""}">${o}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${f}" style="width:${o}%;"></div>
      </div>
    </div>
  `}function ke(e,t,o,i=[]){let{detail:s,sessionOpenHint:f,liveSessionState:v,waiterConnected:I,collabWaiterConnected:c,mergeWaiterConnected:E,pendingMergeRetry:M,isStaleSession:B}=e,a=s.task;document.getElementById("detailId").textContent=`#${a.id}`;let r=document.getElementById("detailStatus");r.textContent=K[a.status]||a.status,r.className=`status-badge st-${a.status}`,document.getElementById("detailTitle").textContent=a.title;let P=[];["Done","Cancelled"].includes(a.status)||P.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),a.status==="Draft"&&P.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),a.status==="Waiting"&&P.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),a.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(a.status)&&P.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),a.status==="PlanReady"&&P.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),a.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(a.status)&&P.push(`<button class="btn btn-sm" id="actMerge">${a.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(a.status)&&P.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(a.status==="Failed"||a.status==="Cancelled")&&P.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),P.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let u=(s.subtasks?.length||0)>0;a.isArchived?(P.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),u&&P.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="\u540C\u65F6\u53D6\u6D88\u5F52\u6863\u672C\u5DE5\u5355\u53CA\u5168\u90E8\u5B50\u5DE5\u5355\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${s.subtasks.length})</button>`)):(P.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>'),u&&P.push(`<button class="btn btn-sm" id="actArchiveTree" title="\u540C\u65F6\u5F52\u6863\u672C\u5DE5\u5355\u3001\u5168\u90E8\u5B50\u5DE5\u5355\u53CA\u5176\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${s.subtasks.length})</button>`));let y=[];a.isArchived&&y.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${X(a.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),M&&y.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\uFF08\u8FD0\u884C waitMergeCommand \u540E\u5C06\u76F4\u63A5\u5728\u539F\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u4FEE\u590D\uFF0C\u907F\u514D\u65B0\u5F00 Fix \u4F1A\u8BDD\uFF09\u3002</div>');let R=i.filter(d=>d.hasOverlapWarning&&d.lastTaskId===a.id);for(let d of R)y.push(`<div class="banner banner-err">\u26A0 ${n(d.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${d.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);B&&y.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),s.unreadMessageCount>0&&!c&&y.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${s.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let k=s.tags?.length?s.tags.map(d=>`<span class="tag tag-custom" style="border-color:${n(d.color)};color:${n(d.color)};">${n(d.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',A=s.parentTask?`<button class="link-chip" data-jump-task="${s.parentTask.id}">\u2191 #${s.parentTask.id} [${n(K[s.parentTask.status]||s.parentTask.status)}] ${n(s.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',O=s.subtaskProgress||le(s.subtasks||[]),x=ce(O,"detail"),U=s.subtasks?.length?s.subtasks.map(d=>`
        <div class="subtask-row" data-jump-task="${d.id}">
          <span class="status-badge st-${n(d.status)}">${n(K[d.status]||d.status)}</span>
          <strong>#${d.id}</strong>
          <span>${n(d.title)}</span>
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(te(d.mergedCommitHash))}</span>`:""}
          ${!d.mergedCommitHash&&d.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(d.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',w=Pe(s.stageSpans||[]),V=s.prerequisites.length?s.prerequisites.map(d=>`
        <div class="subtask-row" data-jump-task="${d.taskId}">
          <span class="status-badge st-${n(d.status)}">${n(K[d.status]||d.status)}</span>
          <strong>#${d.taskId}</strong> ${n(d.title)}
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(te(d.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',F=s.dependents.length?s.dependents.map(d=>`<button class="link-chip" data-jump-task="${d.id}">#${d.id} ${n(d.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',N=(s.messages||[]).length>0?s.messages.map(d=>{let p=d.senderRole==="User"?"\u7528\u6237":d.fromTaskId?`\u5DE5\u5355 #${d.fromTaskId}`:d.senderRole,q=d.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':d.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${d.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(p)}</strong> \xB7 <span class="tag">${n(fe[d.kind]||d.kind)}</span> ${q}</span>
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
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(me(a.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${a.waitReason?`<br/>\u539F\u56E0\uFF1A${n(a.waitReason)}`:""}
      </div>
    `:"",J=a.scheduledTaskId?i.find(d=>d.id===a.scheduledTaskId):null,j=a.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(J?`${J.name} (#${J.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${a.scheduledTaskId}`)}</span></div>`:"",g=a.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${E?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",$=Array.from(new Set([...a.sessionIds||[],...a.sessionId?[a.sessionId]:[]].filter(Boolean))),h=$.length>1?`<div class="task-id" style="margin-top:4px;">\u5171\u5173\u8054 ${$.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5904\u7406\uFF09\uFF1A${$.map(d=>`<code>${n(d)}</code>`).join("\u3001")}</div>`:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${P.join("")}</div>
    ${y.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(a.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${k}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${A}</div>
        ${j}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${a.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":a.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${a.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${a.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(a.adapterName)} / <strong>${n(a.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(a.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${a.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${I?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${g}
        ${z}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(a.sessionTitle||"-")}${v?` [${n(v)}]`:""}<br/>
          ${f?`${n(f)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${h}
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

    ${w}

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
      <div class="msg-list">${N}</div>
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
      ${x}
      <div class="stack-sm">${U}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${V}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${F}</div>
    </div>

    ${Y}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${s.events.length} \u6761\uFF09</h3>
      <div>${G}</div>
    </div>
  `,Ce(a,f,t,o),document.getElementById("detailDrawer").classList.remove("hidden")}function Pe(e){if(!e||e.length===0)return"";let t=Date.now(),o=e.map(v=>{let I=new Date(v.startedAtUtc).getTime(),c=v.endedAtUtc?new Date(v.endedAtUtc).getTime():t;return{span:v,sec:Math.max(.5,(c-I)/1e3)}}),i=o.reduce((v,I)=>v+I.sec,0)||1,s=o.map(({span:v,sec:I})=>{let c=I/i*100,E=oe[v.status]||"#64748b",M=`${K[v.status]||v.status}\uFF08\u7B2C${v.attempt}\u6B21\uFF09\uFF1A${se(I)}`;return`<div style="width:${c.toFixed(2)}%;background:${E};height:100%;" title="${n(M)}"></div>`}).join(""),f=o.map(({span:v,sec:I})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${oe[v.status]||"#64748b"};"></i>${n(K[v.status]||v.status)} #${v.attempt}</span>
      <span class="task-id">${X(v.startedAtUtc)} \u2192 ${v.endedAtUtc?X(v.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${se(I)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${se(i)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${s}</div>
      <div class="span-list">${f}</div>
    </div>
  `}function xe(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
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
  `}function Ce(e,t,o,i){let s=(E,M)=>{let B=document.getElementById(E);B&&(B.onclick=()=>{M().catch(a=>T(a.message))})},f=document.getElementById("actEdit");f&&(f.onclick=()=>i.onEditTask(e));let v=document.getElementById("actCreateSub");v&&(v.onclick=()=>i.onCreateSubtask(e.id));let I=document.getElementById("copySessionBtn");I&&(I.onclick=()=>{navigator.clipboard.writeText(t),T("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(E=>{E.onclick=()=>i.onSelectTask(Number(E.dataset.jumpTask))}),s("actPublish",async()=>{await o.publishTask(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await i.onRefresh()}),s("actForceWake",async()=>{await o.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),T(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await i.onRefresh()}),s("actSwitchNew",async()=>{await o.switchToNewSession(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await i.onRefresh()}),s("actApprove",async()=>{await o.approvePlan(e.id,!0),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await i.onRefresh()}),s("actMerge",async()=>{await o.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),T(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await i.onRefresh()}),s("actComplete",async()=>{await o.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await i.onRefresh()}),s("actRetry",async()=>{await o.retryTask(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await i.onRefresh()}),s("actArchive",async()=>{let E=await o.archiveTask(e.id,!0,!1);T(E.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),i.onCloseDrawer(),await i.onRefresh()}),s("actArchiveTree",async()=>{let E=await o.archiveTask(e.id,!0,!0);T(E.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),i.onCloseDrawer(),await i.onRefresh()}),s("actUnarchive",async()=>{let E=await o.archiveTask(e.id,!1,!1);T(E.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await i.onRefresh()}),s("actUnarchiveTree",async()=>{let E=await o.archiveTask(e.id,!1,!0);T(E.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await i.onRefresh()}),s("actCancel",async()=>{let E=document.getElementById("cancelPolicy").value,M=document.getElementById("cancelCleanWt").checked;await o.cancelTask(e.id,E,M),T(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await i.onRefresh()}),s("actInspectCommits",async()=>{let E=document.getElementById("commitInspectArea");E.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let M=await o.inspectCommits(e.id);E.innerHTML=xe(M)}),s("actAckMsgs",async()=>{await o.ackMessages(e.id),T("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await i.onRefresh()});let c=document.getElementById("sendMsgForm");c&&(c.onsubmit=E=>{E.preventDefault(),(async()=>{try{let M=document.getElementById("msgKind").value,B=document.getElementById("msgContent"),a=B.value.trim();if(!a)return;await o.sendMessage(e.id,a,M),B.value="",T("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await i.onRefresh()}catch(M){T(`\u53D1\u9001\u5931\u8D25\uFF1A${M.message}`)}})()})}function be(e,t){let o=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),s=document.getElementById("maintModelList"),f=document.getElementById("maintModelForm"),v=document.getElementById("maintModelId"),I=document.getElementById("maintModelName"),c=document.getElementById("maintModelDesc"),E=document.getElementById("maintWorktreeList"),M=document.getElementById("scanWorktreesBtn"),B=document.getElementById("cleanAllWorktreesBtn"),a=document.getElementById("cleanDeleteBranches"),r=null,P=[],u=()=>{if(!r)return;let k=i.value||r.config.defaultAdapter||"antigravity",A=r.modelsByAdapter?.[k]||[];s.innerHTML=A.length>0?A.map(O=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(O.displayName)}</strong>
              <span class="tag mono">${n(O.modelId)}</span>
              <span class="tag">${n(O.source)}</span>
              ${O.description?`<span class="task-id">${n(O.description)}</span>`:""}
            </div>
            ${O.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(O.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',s.querySelectorAll("[data-del-model]").forEach(O=>{O.onclick=()=>{let x=O.dataset.delModel;(async()=>{try{await e.deleteModel(k,x),T(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${x}`),await t()}catch(U){T(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},y=()=>{if(P.length===0){E.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}E.innerHTML=P.map((k,A)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(k.worktreePath)}</div>
          <div class="task-id">${n(k.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(k.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${A}">\u6E05\u7406</button>
      </div>
    `).join(""),E.querySelectorAll("[data-clean-idx]").forEach(k=>{k.onclick=()=>{let A=P[Number(k.dataset.cleanIdx)];A&&(async()=>{try{let O=await e.cleanupOrphanWorktrees([A.worktreePath],a.checked);T(`\u5DF2\u6E05\u7406 ${O.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await R()}catch(O){T(`\u6E05\u7406\u5931\u8D25\uFF1A${O.message}`)}})()}})},R=async()=>{E.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{P=await e.listOrphanWorktrees(),y()}catch(k){E.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(k.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>o.classList.add("hidden"),i.onchange=u,M.onclick=()=>{R()},B.onclick=()=>{(async()=>{try{let k=await e.cleanupOrphanWorktrees([],a.checked);T(`\u5171\u6E05\u7406 ${k.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await R()}catch(k){T(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()},f.addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let A=i.value||r?.config.defaultAdapter||"antigravity";await e.saveModel(A,v.value.trim(),I.value.trim(),c.value.trim()),f.reset(),T("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(A){T(`\u4FDD\u5B58\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(k){r=k,i.innerHTML=k.adapters.map(A=>`<option value="${n(A.name)}" ${A.name===k.config.defaultAdapter?"selected":""}>${n(A.name)}</option>`).join(""),u(),o.classList.remove("hidden"),R()},refresh(k){r=k,o.classList.contains("hidden")||u()}}}function Te(e,t,o){let i=document.getElementById("scheduleModal"),s=document.getElementById("scheduleList"),f=document.getElementById("scheduleForm"),v=document.getElementById("scheduleFormTitle"),I=document.getElementById("schName"),c=document.getElementById("schKind"),E=document.getElementById("schIntervalWrap"),M=document.getElementById("schCronWrap"),B=document.getElementById("schIntervalMinutes"),a=document.getElementById("schCronExpr"),r=document.getElementById("schCronPreset"),P=document.getElementById("schTitleTemplate"),u=document.getElementById("schDesc"),y=document.getElementById("schPriority"),R=document.getElementById("schMode"),k=document.getElementById("schAutoMerge"),A=document.getElementById("schAdapter"),O=document.getElementById("schModel"),x=document.getElementById("schPreset"),U=document.getElementById("schTagPicker"),w=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),F=null,N=null,Q=new Set,Y=()=>{let h=c.value==="Cron";E.classList.toggle("hidden",h),M.classList.toggle("hidden",!h)},G=(h,d)=>{if(!F)return;let p=F.modelsByAdapter?.[h]||[],q=p.map(l=>`<option value="${n(l.modelId)}">${n(l.displayName)} (${n(l.modelId)})</option>`);d&&!p.some(l=>l.modelId===d)&&q.unshift(`<option value="${n(d)}">${n(d)}</option>`),O.innerHTML=q.join("")||'<option value="pro">pro</option>',d?O.value=d:F.config.defaultModel&&p.some(l=>l.modelId===F.config.defaultModel)&&(O.value=F.config.defaultModel)},z=(h,d,p)=>{if(!F)return;let q=[...new Set([F.config.defaultAdapter,...F.adapters.map(b=>b.name)])];A.innerHTML=q.map(b=>`<option value="${n(b)}">${n(b)}</option>`).join("");let l=h||F.config.defaultAdapter||"antigravity";A.value=l,G(l,d);let m=[...new Set(["default",...F.config.verifyPresets||[],"skip"])];x.innerHTML=m.map(b=>`<option value="${n(b)}">${b==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":b==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(b)}</option>`).join(""),x.value=p||"default";let L=ae(F.snapshot.tags||[]);if(L.length===0){U.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}U.innerHTML=L.map(({tag:b,depth:D})=>`
      <label class="picker-row" style="padding-left:${D*14+4}px;">
        <input type="checkbox" data-sch-tag="${b.id}" ${Q.has(b.id)?"checked":""} />
        <span class="color-dot" style="background:${n(b.color)};"></span>
        <span class="picker-text">${n(b.name)}</span>
      </label>
    `).join(""),U.querySelectorAll("[data-sch-tag]").forEach(b=>{b.onchange=()=>{let D=Number(b.dataset.schTag);b.checked?Q.add(D):Q.delete(D)}})},J=()=>{N=null,Q=new Set,v.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",f.reset(),c.value="Interval",B.value="60",a.value="0 9 * * *",r.value="",y.value="50",R.value="AutoImplement",k.value=F?.config.autoMergeByDefault===!1?"false":"true",w.checked=!0,V.checked=!0,Y(),z()},j=h=>{N=h.id,Q=new Set(h.tagIds||[]),v.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${h.id}\uFF1A${h.name}`,I.value=h.name,c.value=h.scheduleKind,B.value=String(h.intervalMinutes||60),a.value=h.cronExpression||"0 9 * * *",r.value="",P.value=h.taskTitleTemplate,u.value=h.taskDescription||"",y.value=String(h.priority),R.value=h.executionMode,k.value=h.autoMerge?"true":"false",w.checked=h.enabled,V.checked=h.publishImmediately,Y(),z(h.adapterName,h.model,h.verifyPreset)},g=h=>{if(h.scheduleKind==="Cron")return`Cron: ${h.cronExpression||"-"}`;let d=h.intervalMinutes;return d%1440===0?`\u6BCF ${d/1440} \u5929`:d%60===0?`\u6BCF ${d/60} \u5C0F\u65F6`:`\u6BCF ${d} \u5206\u949F`},$=()=>{if(!F)return;let h=F.snapshot.scheduledTasks||[];if(h.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}s.innerHTML=h.map(p=>{let q=p.lastTaskStatus?K[p.lastTaskStatus]||p.lastTaskStatus:"\u5DF2\u79FB\u9664",l=!!(p.lastTaskId&&p.lastTaskStatus&&!["Done","Cancelled"].includes(p.lastTaskStatus)),m=p.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${p.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${p.lastTaskId} [${n(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',L=p.hasOverlapWarning?`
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
              <span class="tag tag-schedule">${n(g(p))}</span>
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
            <div>${m}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${p.id}" data-next-enabled="${p.enabled?"false":"true"}">${p.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${p.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${p.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${p.id}">\u5220\u9664</button>
            </div>
          </div>
          ${L}
        </div>
      `}).join("");let d=new Map(h.map(p=>[p.id,p]));s.querySelectorAll("[data-jump-sch-task]").forEach(p=>{p.onclick=()=>{i.classList.add("hidden"),o(Number(p.dataset.jumpSchTask))}}),s.querySelectorAll("[data-toggle-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.toggleSch),l=p.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(q,l),T(l?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(m){T(`\u5207\u6362\u5931\u8D25\uFF1A${m.message}`)}})()}}),s.querySelectorAll("[data-trigger-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.triggerSch);(async()=>{try{let l=await e.triggerScheduleNow(q);T(l.message||(l.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(l){T(`\u89E6\u53D1\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-clear-sch-warn]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(q),T("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(l){T(`\u6D88\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-edit-sch]").forEach(p=>{p.onclick=()=>{let q=d.get(Number(p.dataset.editSch));q&&j(q)}}),s.querySelectorAll("[data-del-sch]").forEach(p=>{p.onclick=()=>{let q=Number(p.dataset.delSch);(async()=>{try{await e.deleteSchedule(q),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),N===q&&J(),await t()}catch(l){T(`\u5220\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}})};return c.onchange=Y,A.onchange=()=>G(A.value),r.onchange=()=>{r.value&&(a.value=r.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>i.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>J(),f.addEventListener("submit",h=>{h.preventDefault(),(async()=>{try{let d={name:I.value.trim(),enabled:w.checked,scheduleKind:c.value,intervalMinutes:Number(B.value)||60,cronExpression:c.value==="Cron"?a.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:u.value.trim(),priority:Number(y.value)||50,executionMode:R.value,autoMerge:k.value==="true",adapterName:A.value,model:O.value,verifyPreset:x.value,tagIds:[...Q],publishImmediately:V.checked};N!==null?(await e.updateSchedule(N,d),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(d),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),J(),await t()}catch(d){T(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${d.message}`)}})()}),{open(h){F=h,J(),$(),i.classList.remove("hidden")},refresh(h){F=h,i.classList.contains("hidden")||$()}}}function $e(e,t){let o=document.getElementById("tagModal"),i=document.getElementById("tagTreeList"),s=document.getElementById("tagForm"),f=document.getElementById("tagFormTitle"),v=document.getElementById("tagName"),I=document.getElementById("tagParent"),c=document.getElementById("tagColor"),E=document.getElementById("tagDesc"),M=document.getElementById("tagDefaultModel"),B=document.getElementById("tagDefaultPreset"),a=document.getElementById("tagPromptHint"),r=document.getElementById("tagSortOrder"),P=document.getElementById("tagDeletePolicy"),u=null,y=null,R=x=>{if(!u)return;let U=ae(u.snapshot.tags||[]);I.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(N=>N.tag.id!==x).map(N=>`<option value="${N.tag.id}">${"\u3000".repeat(N.depth)}${n(N.tag.name)}</option>`)].join("");let w=u.config.defaultAdapter||"antigravity",V=u.modelsByAdapter?.[w]||[];M.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...V.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`)].join("");let F=[...new Set(["default",...u.config.verifyPresets||[],"skip"])];B.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...F.map(N=>`<option value="${n(N)}">${N==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":N==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(N)}</option>`)].join("")},k=(x=null)=>{y=null,f.textContent=x?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${x}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",s.reset(),c.value="#4f8cff",r.value="0",R(null),I.value=x?String(x):""},A=x=>{y=x.id,f.textContent=`\u7F16\u8F91\u6807\u7B7E #${x.id}\uFF1A${x.name}`,R(x.id),v.value=x.name,I.value=x.parentId?String(x.parentId):"",c.value=x.color||"#4f8cff",E.value=x.description||"",M.value=x.defaultModel||"",B.value=x.defaultVerifyPreset||"",a.value=x.promptHint||"",r.value=String(x.sortOrder||0)},O=()=>{if(!u)return;let x=ae(u.snapshot.tags||[]);if(x.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}i.innerHTML=x.map(({tag:w,depth:V})=>`
      <div class="tag-tree-row" style="padding-left:${V*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(w.color)};"></span>
          <strong>${n(w.name)}</strong>
          ${w.defaultModel?`<span class="tag">${n(w.defaultModel)}</span>`:""}
          ${w.defaultVerifyPreset?`<span class="tag">${n(w.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${w.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${w.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${w.id}">\u5220</button>
        </div>
      </div>
    `).join("");let U=new Map((u.snapshot.tags||[]).map(w=>[w.id,w]));i.querySelectorAll("[data-add-child]").forEach(w=>{w.onclick=()=>k(Number(w.dataset.addChild))}),i.querySelectorAll("[data-edit-tag]").forEach(w=>{w.onclick=()=>{let V=U.get(Number(w.dataset.editTag));V&&A(V)}}),i.querySelectorAll("[data-del-tag]").forEach(w=>{w.onclick=()=>{let V=Number(w.dataset.delTag);(async()=>{try{await e.deleteTag(V,P.value),T("\u6807\u7B7E\u5DF2\u79FB\u9664"),y===V&&k(),await t()}catch(F){T(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>o.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>k(),s.addEventListener("submit",x=>{x.preventDefault(),(async()=>{try{let U=I.value?Number(I.value):null,w={name:v.value.trim(),color:c.value||"#4f8cff",description:E.value.trim(),sortOrder:Number(r.value)||0};y!==null?(U!==null?w.parentId=U:w.clearParentId=!0,M.value?w.defaultModel=M.value:w.clearDefaultModel=!0,B.value?w.defaultVerifyPreset=B.value:w.clearDefaultVerifyPreset=!0,a.value.trim()?w.promptHint=a.value.trim():w.clearPromptHint=!0,await e.updateTag(y,w),T("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(w.parentId=U),M.value&&(w.defaultModel=M.value),B.value&&(w.defaultVerifyPreset=B.value),a.value.trim()&&(w.promptHint=a.value.trim()),await e.createTag(w),T("\u6807\u7B7E\u5DF2\u521B\u5EFA")),k(),await t()}catch(U){T(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(x){u=x,k(),O(),o.classList.remove("hidden")},refresh(x){u=x,o.classList.contains("hidden")||O()}}}function Ie(e,t){let o=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),s=document.getElementById("taskForm"),f=document.getElementById("inTitle"),v=document.getElementById("inDesc"),I=document.getElementById("inPriority"),c=document.getElementById("inMode"),E=document.getElementById("inAutoMerge"),M=document.getElementById("inParentTask"),B=document.getElementById("inAdapter"),a=document.getElementById("inModelSelect"),r=document.getElementById("customModelWrap"),P=document.getElementById("inCustomModel"),u=document.getElementById("inSaveCustomModel"),y=document.getElementById("inPreset"),R=document.getElementById("publishFieldWrap"),k=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),O=document.getElementById("depSearchInput"),x=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),w=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),F=null,N=null,Q=new Set,Y=new Set,G=!1,z=!1,J=(l,m)=>{if(!F)return;let L=F.modelsByAdapter?.[l]||[],b=L.some(W=>W.modelId.toLowerCase()===m.toLowerCase()),D=L.map(W=>`<option value="${n(W.modelId)}">${n(W.displayName)} (${n(W.modelId)})</option>`).join("");if(a.innerHTML=`${D}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,b){let W=L.find(C=>C.modelId.toLowerCase()===m.toLowerCase());a.value=W.modelId,r.classList.add("hidden"),P.value=""}else m?(a.value="__custom__",r.classList.remove("hidden"),P.value=m):L.length>0&&(a.value=L[0].modelId,r.classList.add("hidden"))},j=()=>{if(!F)return;let l=ae(F.snapshot.tags||[]);if(l.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=l.map(({tag:m,depth:L})=>{let b=Y.has(m.id)?"checked":"",D=[m.defaultModel?`\u6A21\u578B:${m.defaultModel}`:"",m.defaultVerifyPreset?`\u9A8C\u8BC1:${m.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${L*14+4}px;">
          <input type="checkbox" value="${m.id}" ${b} />
          <span class="color-dot" style="background:${n(m.color)};"></span>
          <span>${n(m.name)}</span>
          ${D?`<span class="task-id">(${n(D)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(m=>{m.onchange=()=>{let L=Number(m.value);m.checked?Y.add(L):Y.delete(L),!N&&F&&g(F.snapshot.tags)}})},g=l=>{let m=new Map(l.map(D=>[D.id,D])),L=null,b=null;for(let D of Y){let W=D,C=new Set;for(;W&&!C.has(W);){C.add(W);let S=m.get(W);if(!S)break;!L&&S.defaultModel&&(L=S.defaultModel),!b&&S.defaultVerifyPreset&&(b=S.defaultVerifyPreset),W=S.parentId}}!G&&L&&J(B.value,L),!z&&b&&(y.value=b)},$=()=>{if(!F)return;let l=F.snapshot.tasks,m=new Map((F.snapshot.tags||[]).map(S=>[S.id,S])),L=new Map(l.map(S=>[S.id,S])),b=O.value.trim().toLowerCase(),D=x.checked,W=N?.id??-1;Q.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...Q].map(S=>{let H=L.get(S),ee=H?`#${H.id} ${H.title}`:`#${S}`;return`<span class="chip">#${S} ${n(H?H.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${S}" title="${n(ee)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(S=>{S.onclick=()=>{Q.delete(Number(S.dataset.removeDep)),$()}}));let C=l.filter(S=>S.id!==W&&S.status!=="Cancelled").filter(S=>D||S.status!=="Done"||Q.has(S.id)).filter(S=>{if(!b)return!0;let H=b.startsWith("#")?b.slice(1):b,ee=(S.tagIds||[]).map(re=>m.get(re)?.name||"").join(" ").toLowerCase();return String(S.id).includes(H)||S.title.toLowerCase().includes(b)||(K[S.status]||S.status).toLowerCase().includes(b)||ee.includes(b)}).sort((S,H)=>{let ee=S.status==="Done"?1:0,re=H.status==="Done"?1:0;return ee!==re?ee-re:H.id-S.id});w.innerHTML=C.length>0?C.slice(0,80).map(S=>{let H=Q.has(S.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${S.id}" ${H} />
              <span class="status-badge st-${n(S.status)}">${n(K[S.status]||S.status)}</span>
              <span class="task-id">#${S.id}</span>
              <span class="picker-text">${n(S.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',w.querySelectorAll('input[type="checkbox"]').forEach(S=>{S.onchange=()=>{let H=Number(S.value);S.checked?Q.add(H):Q.delete(H),$()}})};B.onchange=()=>{let l=a.value==="__custom__"?P.value.trim():a.value;J(B.value,l)},a.onchange=()=>{G=!0,a.value==="__custom__"?(r.classList.remove("hidden"),P.focus()):r.classList.add("hidden")},y.onchange=()=>{z=!0},O.oninput=$,x.onchange=$;let h=(l,m,L,b,D,W)=>{F=l,B.innerHTML=l.adapters.map(H=>`<option value="${n(H.name)}">${n(H.name)} (${H.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),B.value=b;let C=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];y.innerHTML=C.map(H=>`<option value="${n(H)}">${H==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":H==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(H)}</option>`).join(""),y.value=C.includes(W)?W:"default";let S=l.snapshot.tasks.filter(H=>H.id!==m&&H.status!=="Cancelled");M.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...S.map(H=>`<option value="${H.id}">#${H.id} [${n(K[H.status]||H.status)}] ${n(H.title)}</option>`)].join(""),M.value=L?String(L):"",J(b,D),O.value="",x.checked=!1,u.checked=!1,j(),$()},d=(l,m=null)=>{N=null,G=!1,z=!1,Q=new Set,Y=new Set,i.textContent=m?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${m}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",V.textContent="\u521B\u5EFA\u5DE5\u5355",R.classList.remove("hidden"),s.reset(),I.value="50",c.value="AutoImplement",E.value=l.config.autoMergeByDefault?"true":"false",k.checked=!0,h(l,null,m,l.config.defaultAdapter||"antigravity",l.config.defaultModel||"pro","default"),o.classList.remove("hidden"),f.focus()},p=(l,m)=>{N=m,G=!0,z=!0,Q=new Set(m.dependencyIds||[]),Y=new Set(m.tagIds||[]),i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${m.id}`,V.textContent="\u4FDD\u5B58\u4FEE\u6539",R.classList.add("hidden"),f.value=m.title,v.value=m.description,I.value=String(m.priority),c.value=m.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",E.value=m.autoMerge?"true":"false",h(l,m.id,m.parentTaskId??null,m.adapterName,m.model,m.verifyPreset),o.classList.remove("hidden")},q=()=>{o.classList.add("hidden"),N=null};return document.getElementById("closeTaskModalBtn").onclick=q,document.getElementById("cancelTaskModalBtn").onclick=q,s.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let m=B.value,L=a.value==="__custom__",b=L?P.value.trim():a.value;if(!b){T("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}L&&u.checked&&await e.saveModel(m,b,b,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let D=M.value,W=D?Number(D):void 0,C={title:f.value.trim(),description:v.value.trim(),priority:Number(I.value),executionMode:c.value,autoMerge:E.value==="true",adapterName:m,model:b,verifyPreset:y.value,dependencyIds:[...Q],tagIds:[...Y]};if(N)W?C.parentTaskId=W:C.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(N.status)||delete C.dependencyIds,await e.updateTask(N.id,C),T(`\u5DE5\u5355 #${N.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{W&&(C.parentTaskId=W),C.publishImmediately=k.checked;let S=await e.createTask(C);T(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${S.id}`)}q(),await t()}catch(m){T(`\u64CD\u4F5C\u5931\u8D25\uFF1A${m.message}`)}})()}),{openCreate:d,openEdit:p,close:q}}function Se(e,t,o,i,s){let{snapshot:f}=o,v=new Map(f.tags.map(a=>[a.id,a])),I=new Map((f.scheduledTasks||[]).map(a=>[a.id,a])),c=new Map;for(let a of f.scheduledTasks||[])if(a.hasOverlapWarning&&a.lastTaskId){let r=c.get(a.lastTaskId)||[];r.push(a),c.set(a.lastTaskId,r)}let E=new Set(f.staleSessionTaskIds||[]),M=f.unreadMessageCounts||{},B=Le(f.tasks,f.subtaskProgressByTaskId);t.innerHTML=[`<button class="tab-btn ${i==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${f.tasks.length})</button>`,...he.map(a=>{let r=f.tasks.filter(P=>a.statuses.includes(P.status)).length;return`<button class="tab-btn ${i===a.key?"active":""}" data-tab="${a.key}">${n(a.title)} (${r})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(a=>{a.onclick=()=>s.onMobileTabChange(a.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=he.map(a=>{let r=f.tasks.filter(y=>a.statuses.includes(y.status)),P=i!=="all"&&i!==a.key?"mobile-hidden":"",u=r.map(y=>He(y,o,v,I,c,E,M,B)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${P}">
        <div class="column-header">
          <span>${n(a.title)}</span>
          <span class="column-count">${r.length}</span>
        </div>
        <div class="column-list">${u}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(a=>{a.onclick=()=>s.onSelectTask(Number(a.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(a=>{a.onclick=r=>{r.stopPropagation(),s.onForceWake(Number(a.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(a=>{a.onclick=r=>{r.stopPropagation(),s.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true")}})}function Le(e,t){let o=new Map;if(t){for(let[s,f]of Object.entries(t)){let v=Number(s);Number.isFinite(v)&&f&&f.totalCount>0&&o.set(v,f)}return o}let i=new Map;for(let s of e){if(!s.parentTaskId)continue;let f=i.get(s.parentTaskId)||[];f.push(s),i.set(s.parentTaskId,f)}for(let[s,f]of i.entries()){let v=le(f);v&&o.set(s,v)}return o}function He(e,t,o,i,s,f,v,I){let c=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&c.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let y=i.get(e.scheduledTaskId),R=y?`\u23F1 ${y.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;c.push(`<span class="tag tag-schedule">${n(R)}</span>`)}for(let y of e.tagIds||[]){let R=o.get(y);R&&c.push(`<span class="tag tag-custom" style="border-color:${n(R.color)};color:${n(R.color)};">${n(R.name)}</span>`)}if(e.executionMode==="PlanOnly"&&c.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&c.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(c.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&c.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let y=(t.connectedWaiterTaskIds||[]).includes(e.id);c.push(`<span class="tag ${y?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${y?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let y=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),R=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(k=>`#${k}`).join(","):"\u4FE1\u7BB1";c.push(`<span class="tag tag-wait">\u7B49 ${R} \xB7 ${n(me(e.waitTimeoutAtUtc))}</span>`),c.push(`<span class="tag ${y?"tag-hash":"tag-warn"}">${y?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let y=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);c.push(`<span class="tag ${y?"tag-hash":""}">${y?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&c.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&c.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(y=>`#${y}`).join(",")}</span>`),e.mergedCommitHash?c.push(`<span class="tag tag-hash">${n(te(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&c.push(`<span class="tag tag-branch">\u5206\u652F@${n(te(e.deliveredBranchHash))}</span>`);let E=v[String(e.id)]||0;E>0&&c.push(`<span class="tag tag-msg">\u2709 ${E} \u672A\u8BFB</span>`);let M=s.get(e.id)||[];for(let y of M)c.push(`<span class="tag tag-err" title="${n(y.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(y.name)} (\u8DF3${y.skippedCount}\u6B21)</span>`);f.has(e.id)&&c.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&c.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let B=[];e.status==="Waiting"&&B.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?B.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&B.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let a=B.length>0?`<div class="action-bar" style="margin-top:6px;">${B.join("")}</div>`:"",r=M.length>0?"card-schedule-warn":"",P=e.isArchived?"card-archived":"",u=ce(I.get(e.id),"card");return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${r} ${P}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(K[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${u}
      <div class="card-meta">${c.join("")}</div>
      ${a}
    </article>
  `}var ve=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)",color:"#4f8cff",strokeWidth:2.2,fillArea:"rgba(79,140,255,0.16)",swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:2,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:2,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f5b642",strokeWidth:1.9,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ie=new Set,ue=null;function we(e,t,o,i){ue&&(ue.disconnect(),ue=null),e.className="timeline-page";let s=new Map(o.map(u=>[u.id,u])),f=new Date(t.windowStartUtc).getTime(),v=Math.max(f+6e4,new Date(t.windowEndUtc).getTime()),I=v-f,c=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(u=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(u.status)).map(u=>({label:`${K[u.status]||u.status} \u5E73\u5747\u8017\u65F6`,value:`${se(u.averageSeconds)} (${u.spanCount}\u6B21)`,accent:oe[u.status]||"var(--text-muted)"}))],E=Date.now(),M=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(u=>{let y=u.tagIds.map(k=>{let A=s.get(k);return A?`<span class="tag tag-custom" style="border-color:${n(A.color)};color:${n(A.color)};">${n(A.name)}</span>`:""}).join(""),R=u.spans.map(k=>{let A=Math.max(f,new Date(k.startedAtUtc).getTime()),O=Math.min(v,k.endedAtUtc?new Date(k.endedAtUtc).getTime():E);if(O<=A)return"";let x=(A-f)/I*100,U=Math.max(.5,(O-A)/I*100),w=oe[k.status]||"#64748b",V=Math.max(0,(O-A)/1e3),F=`${K[k.status]||k.status}\uFF08\u7B2C ${k.attempt} \u6B21\uFF09
${X(k.startedAtUtc)} ~ ${k.endedAtUtc?X(k.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${se(V)}${k.note?`
\u8BF4\u660E\uFF1A${k.note}`:""}`;return`<div class="gantt-seg" style="left:${x.toFixed(3)}%;width:${U.toFixed(3)}%;background:${w};" title="${n(F)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${u.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${u.taskId}</span>
                <span>${n(u.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(u.currentStatus)}">${n(K[u.currentStatus]||u.currentStatus)}</span>
                <span class="task-id">${n(u.model)}</span>
                ${y}
              </div>
            </div>
            <div class="gantt-track">${R}</div>
          </div>
        `}).join(""),B=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(u=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${oe[u]};"></i>
      ${n(K[u])}
    </span>
  `).join(""),a=ve.map(u=>`
      <button type="button" class="legend-item legend-toggle ${ie.has(u.key)?"is-hidden":""}" data-series-toggle="${u.key}" title="\u70B9\u51FB\u663E\u793A/\u9690\u85CF\u8BE5\u66F2\u7EBF">
        <i class="${u.swatchClass}" style="border-top-color:${u.color};"></i>
        <span>${n(u.label)}</span>
      </button>
    `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${c.map(u=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(u.label)}</div>
          <div class="kpi-value" style="color:${u.accent};">${n(u.value)}</div>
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
          <span>${ne(new Date(f+I*.25).toISOString())}</span>
          <span>${ne(new Date(f+I*.5).toISOString())}</span>
          <span>${ne(new Date(f+I*.75).toISOString())}</span>
          <span>${ne(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${M}</div>
    </section>
  `;let r=e.querySelector("#concurrencyChartWrap"),P=()=>{if(!r)return;let u=Math.floor(r.clientWidth||e.clientWidth-52||920),y=Math.max(460,u);Ae(r,t,f,v,y)};if(e.querySelectorAll("[data-series-toggle]").forEach(u=>{u.onclick=()=>{let y=u.dataset.seriesToggle;ie.has(y)?(ie.delete(y),u.classList.remove("is-hidden")):(ie.add(y),u.classList.add("is-hidden")),P()}}),P(),r&&typeof ResizeObserver<"u"){let u=Math.floor(r.clientWidth);ue=new ResizeObserver(y=>{let R=Math.floor(y[0]?.contentRect.width||0);R>0&&Math.abs(R-u)>=8&&(u=R,P())}),ue.observe(r)}e.querySelectorAll(".gantt-row").forEach(u=>{u.onclick=()=>i(Number(u.dataset.taskId))})}function Ae(e,t,o,i,s){let M=Math.max(120,s-40-18),B=164,a=Math.max(1,i-o),r=t.concurrencySeries||[],P=ve.filter(l=>!ie.has(l.key)),u=r.reduce((l,m)=>Math.max(l,m.activeExecutionCount,m.waitingCount,m.mergeQueuedCount,m.planReadyCount),0),y=Math.max(t.maxConcurrency+1,u+1,2),R=l=>40+(l-o)/a*M,k=l=>16+B-l/y*B,A=B/y,O=Math.min(3.4,Math.max(2,A*.22)),x=18,U=16+B-1.5,w=r.map(l=>new Date(l.atUtc).getTime()),V=new Map;for(let l of P)V.set(l.key,new Array(r.length));for(let l=0;l<r.length;l++){let m=r[l],L=new Map;for(let b of P){let D=b.pick(m),W=L.get(D)||[];W.push(b),L.set(D,W)}for(let[b,D]of L.entries()){let W=k(b),C=D.length;for(let S=0;S<C;S++){let H=W;if(C>1)if(b===0)H=U-(C-1-S)*O;else{let ee=S-(C-1)/2;H=W+ee*O}else b===0&&(H=U);H=Math.max(x,Math.min(U,H)),V.get(D[S].key)[l]=H}}}let F=l=>{if(r.length===0)return"";let m=V.get(l.key);if(!m||m.length===0)return"";let L=`M ${R(w[0]).toFixed(1)} ${m[0].toFixed(1)}`;for(let b=1;b<r.length;b++){let D=m[b-1].toFixed(1),W=R(w[b]).toFixed(1),C=m[b].toFixed(1);L+=` L ${W} ${D} L ${W} ${C}`}return L},N=()=>{if(r.length===0||ie.has("active"))return"";let l=`M ${R(w[0]).toFixed(1)} ${k(r[0].activeExecutionCount).toFixed(1)}`;for(let D=1;D<r.length;D++){let W=k(r[D-1].activeExecutionCount).toFixed(1),C=R(w[D]).toFixed(1),S=k(r[D].activeExecutionCount).toFixed(1);l+=` L ${C} ${W} L ${C} ${S}`}let m=R(w[r.length-1]).toFixed(1),L=R(w[0]).toFixed(1),b=(16+B).toFixed(1);return`${l} L ${m} ${b} L ${L} ${b} Z`},Q=[],Y=y>8?Math.ceil(y/5):1;for(let l=0;l<=y;l+=Y){let m=k(l);Q.push(`
      <line x1="40" y1="${m.toFixed(1)}" x2="${s-18}" y2="${m.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="32" y="${(m+3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${l}</text>
    `)}let G=s>=1400?9:s>=960?7:s>=620?5:3,z=[];for(let l=0;l<G;l++){let m=G===1?0:l/(G-1),L=40+m*M,b=l===0?"start":l===G-1?"end":"middle",D=ne(new Date(o+m*a).toISOString());z.push(`
      <line x1="${L.toFixed(1)}" y1="16" x2="${L.toFixed(1)}" y2="${(16+B).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${L.toFixed(1)}" y="202" text-anchor="${b}" fill="#93a0b8" font-size="11">${D}</text>
    `)}let J=k(t.maxConcurrency),j=N(),g=P.map(l=>{let m=F(l);if(!m)return"";let L=l.dashArray?` stroke-dasharray="${l.dashArray}"`:"";return`<path d="${m}" fill="none" stroke="${l.color}" stroke-width="${l.strokeWidth}"${L} stroke-linejoin="round" stroke-linecap="round" />`}).join(""),$=P.map(l=>`<circle data-hover-dot="${l.key}" cx="0" cy="0" r="3.6" fill="${l.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`).join("");if(e.innerHTML=`
    <svg width="${s}" height="210" viewBox="0 0 ${s} 210" class="concurrency-svg">
      ${Q.join("")}
      ${z.join("")}
      <line x1="40" y1="${J.toFixed(1)}" x2="${s-18}" y2="${J.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${j?`<path d="${j}" fill="rgba(79,140,255,0.16)" />`:""}
      ${g}
      <line id="chartHoverLine" x1="0" y1="16" x2="0" y2="${(16+B).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${$}
      <rect id="chartHoverOverlay" x="40" y="16" width="${M}" height="${B}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `,r.length===0)return;let h=e.querySelector("#chartHoverOverlay"),d=e.querySelector("#chartHoverLine"),p=e.querySelector("#chartTooltip");if(!h||!d||!p)return;let q=()=>{d.style.display="none",p.classList.add("hidden"),e.querySelectorAll("[data-hover-dot]").forEach(l=>{l.style.display="none"})};h.onmouseleave=q,h.onmousemove=l=>{let m=h.getBoundingClientRect(),L=Math.max(0,Math.min(M,l.clientX-m.left)),b=o+L/M*a,D=0;for(let Z=0;Z<w.length&&w[Z]<=b;Z++)D=Z;let W=r[D],C=40+L;d.setAttribute("x1",C.toFixed(1)),d.setAttribute("x2",C.toFixed(1)),d.style.display="";for(let Z of P){let de=e.querySelector(`[data-hover-dot="${Z.key}"]`),ge=V.get(Z.key);de&&ge&&(de.setAttribute("cx",C.toFixed(1)),de.setAttribute("cy",ge[D].toFixed(1)),de.style.display="")}let S=ve.map(Z=>{let de=Z.pick(W);return`
        <div class="chart-tooltip-row" ${ie.has(Z.key)?'style="opacity:0.45;"':""}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${Z.color};"></i>
            ${n(Z.label)}
          </span>
          <span class="chart-tooltip-val">${de}</span>
        </div>
      `}).join("");p.innerHTML=`
      <div class="chart-tooltip-time">${n(X(new Date(b).toISOString()))}</div>
      ${S}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>\u5E76\u53D1\u4E0A\u9650</span>
        <span class="chart-tooltip-val">${t.maxConcurrency}</span>
      </div>
    `,p.classList.remove("hidden");let H=p.offsetWidth||190,ee=C+12,re=ee+H>s-6?Math.max(44,C-H-12):ee;p.style.left=`${re.toFixed(0)}px`}}function Ee(e,t,o,i){e.className="tree-page";let s=t.snapshot.tasks,f=new Map(t.snapshot.tags.map(r=>[r.id,r])),v=new Map(s.map(r=>[r.id,r])),I=new Map;for(let r of s){let P=r.parentTaskId&&v.has(r.parentTaskId)?r.parentTaskId:null,u=I.get(P)||[];u.push(r),I.set(P,u)}for(let r of I.values())r.sort((P,u)=>u.priority-P.priority||P.id-u.id);let c=new Set,E=t.snapshot.subtaskProgressByTaskId||{},M=(r,P)=>{if(c.has(r.id))return"";c.add(r.id);let u=I.get(r.id)||[],y=E[String(r.id)]||le(u),R=ce(y,"tree"),k=(r.tagIds||[]).map(x=>{let U=f.get(x);return U?`<span class="tag tag-custom" style="border-color:${n(U.color)};color:${n(U.color)};">${n(U.name)}</span>`:""}).join(""),A=r.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${r.dependencyIds.map(x=>`#${x}`).join(", ")}</span>`:"",O=r.mergedCommitHash?`<span class="tag tag-hash">${n(te(r.mergedCommitHash))}</span>`:r.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(r.deliveredBranchHash))}</span>`:"";return`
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
            ${R}
            ${k}
            ${A}
            ${O}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${r.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${u.map(x=>M(x,P+1)).join("")}
      </div>
    `},B=I.get(null)||[],a=B.length>0?B.map(r=>M(r,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${s.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${a}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(r=>{r.onclick=()=>o(Number(r.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(r=>{r.onclick=P=>{P.stopPropagation(),i(Number(r.dataset.parentId))}})}function Me(e){let t=null,o=null,i=null,s="board",f="all",v=!1,I,c={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},E=document.getElementById("mainContent"),M=document.getElementById("filterTabs"),B=document.getElementById("scheduleWarningBar"),a=document.getElementById("scheduleManagerBtn"),r=document.getElementById("filterTimePreset"),P=document.getElementById("customTimeWrap"),u=document.getElementById("filterCustomFrom"),y=document.getElementById("filterCustomTo"),R=document.getElementById("filterTerminalOnly"),k=document.getElementById("filterTagSelect"),A=document.getElementById("filterIncludeChildTags"),O=document.getElementById("filterIncludeArchived"),x=document.getElementById("filterSearch"),U=document.getElementById("filterCountBadge"),w=Ie(e,async()=>{await j(!1)}),V=$e(e,async()=>{await j(!1)}),F=be(e,async()=>{await j(!1)}),N=Te(e,async()=>{await j(!1)},g=>{J(g,!1)});function Q(g,$){if(t){T(`${g}\uFF1A${$}`);return}E.className="timeline-page",E.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(g)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n($)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let h=document.getElementById("retryBootBtn");h&&(h.onclick=()=>{j(!1)})}function Y(){if(!t)return;let{snapshot:g,adapters:$}=t;document.getElementById("repoBadge").textContent=`${g.repositoryName} (${g.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${g.activeSlotCount} / ${g.maxConcurrency}`;let h=t.testQueue,d=h?.maxConcurrentTestRuns??g.maxConcurrentTestRuns??2,p=h?.activeCount??0,q=h?.queuedCount??0,l=document.getElementById("testSlotBadge");if(l.textContent=q>0?`\u6D4B\u8BD5\u69FD ${p} / ${d} \xB7 \u6392\u961F ${q}`:`\u6D4B\u8BD5\u69FD ${p} / ${d}`,h){let C=h.running.map(H=>`#${H.taskId}(${H.kind})`).join(", ")||"\u65E0",S=h.queued.map(H=>`#${H.taskId}(${H.kind})`).join(", ")||"\u65E0";l.title=`\u8FD0\u884C\u4E2D\uFF1A${C}
\u6392\u961F\u4E2D\uFF1A${S}`}document.getElementById("adapterBadges").innerHTML=$.map(C=>`<span class="pill ${C.isAvailable?"pill-ok":"pill-warn"}" title="${n(C.statusSummary)}">${n(C.name)}: ${C.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let m=document.getElementById("pauseDispatchBtn");m.textContent=g.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",m.className=g.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let L=g.scheduledTasks||[],b=L.filter(C=>C.hasOverlapWarning);if(b.length>0)a.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${b.length}`,a.className="btn btn-danger btn-sm";else{let C=L.filter(S=>S.enabled).length;a.textContent=C>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${C})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",a.className="btn btn-sm"}z(b);let D=ae(g.tags||[]),W=c.selectedTagId!==null?String(c.selectedTagId):"";k.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...D.map(C=>`<option value="${C.tag.id}">${"\u3000".repeat(C.depth)}${n(C.tag.name)}</option>`)].join(""),k.value=W,U.textContent=`\u663E\u793A ${g.tasks.length} / \u5171 ${g.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",s==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",s==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",s==="tree")}function G(){t&&(Y(),s==="board"?(M.classList.remove("force-hidden"),Se(E,M,t,f,{onSelectTask:g=>{J(g,!1)},onForceWake:g=>{(async()=>{try{await e.forceWake(g,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),T(`\u5DE5\u5355 #${g} \u5DF2\u5F3A\u5236\u5524\u9192`),await j(!1)}catch($){T(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${$.message}`)}})()},onArchiveTask:(g,$)=>{(async()=>{try{let h=await e.archiveTask(g,$);T(h.message||($?`\u5DE5\u5355 #${g} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${g} \u5DF2\u53D6\u6D88\u5F52\u6863`)),$&&i===g&&(i=null,document.getElementById("detailDrawer").classList.add("hidden")),await j(!1)}catch(h){T(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${h.message}`)}})()},onMobileTabChange:g=>{f=g,G()}})):s==="timeline"?(M.classList.add("force-hidden"),o?we(E,o,t.snapshot.tags||[],g=>{J(g,!1)}):(E.className="timeline-page",E.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(M.classList.add("force-hidden"),Ee(E,t,g=>{J(g,!1)},g=>{t&&w.openCreate(t,g)})),V.refresh(t),F.refresh(t),N.refresh(t))}function z(g){if(g.length===0){B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML=g.map($=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n($.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${$.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${$.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${$.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${$.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${$.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),B.querySelectorAll("[data-warn-jump-task]").forEach($=>{$.onclick=()=>{J(Number($.dataset.warnJumpTask),!1)}}),B.querySelectorAll("[data-warn-open-sch]").forEach($=>{$.onclick=()=>{t&&N.open(t)}}),B.querySelectorAll("[data-warn-clear-sch]").forEach($=>{$.onclick=()=>{let h=Number($.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(h),T("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await j(!1)}catch(d){T(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${d.message}`)}})()}})}async function J(g,$){try{i=g;let h=await e.getTask(g);ke(h,e,{onRefresh:()=>j(!0),onSelectTask:d=>{J(d,!1)},onEditTask:d=>{t&&w.openEdit(t,d)},onCreateSubtask:d=>{t&&w.openCreate(t,d)},onCloseDrawer:()=>{i=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(h){$||T(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${h.message}`)}}async function j(g=!1){if(!v){v=!0;try{let $=ye(c);t=await e.getSnapshot($),s==="timeline"&&(o=await e.getTimeline($)),G(),i!==null&&await J(i,!0)}catch($){let h=$.message||String($);t?g||T(`\u5237\u65B0\u5931\u8D25\uFF1A${h}`):Q("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",h)}finally{v=!1}}}document.getElementById("refreshBtn").onclick=()=>{j(!1)},document.getElementById("createBtn").onclick=()=>{t&&w.openCreate(t,null)},a.onclick=()=>{t&&N.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&V.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&F.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{i=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{s="board",G()},document.getElementById("viewTimelineBtn").onclick=()=>{s="timeline",G(),j(!1)},document.getElementById("viewTreeBtn").onclick=()=>{s="tree",G()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let g=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(g,void 0),T(g?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await j(!1)}catch($){T(`\u5207\u6362\u5931\u8D25\uFF1A${$.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let g=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,g).then(()=>j(!1)).catch($=>T($.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let g=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,g).then(()=>j(!1)).catch($=>T($.message))},document.getElementById("decTestConcBtn").onclick=()=>{if(!t)return;let g=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??2,$=Math.max(1,g-1);e.updateRuntime(void 0,void 0,$).then(()=>j(!1)).catch(h=>T(h.message))},document.getElementById("incTestConcBtn").onclick=()=>{if(!t)return;let g=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??2,$=Math.min(16,g+1);e.updateRuntime(void 0,void 0,$).then(()=>j(!1)).catch(h=>T(h.message))},r.onchange=()=>{c.timePreset=r.value,P.classList.toggle("hidden",c.timePreset!=="custom"),j(!1)},u.onchange=()=>{c.customFrom=u.value,j(!1)},y.onchange=()=>{c.customTo=y.value,j(!1)},R.onchange=()=>{c.filterTerminalOnly=R.checked,j(!1)},k.onchange=()=>{c.selectedTagId=k.value?Number(k.value):null,j(!1)},A.onchange=()=>{c.includeChildTags=A.checked,j(!1)},O.onchange=()=>{c.includeArchived=O.checked,j(!1)},x.oninput=()=>{c.search=x.value,window.clearTimeout(I),I=window.setTimeout(()=>{j(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{c.timePreset="all",c.customFrom="",c.customTo="",c.filterTerminalOnly=!0,c.search="",c.selectedTagId=null,c.includeChildTags=!0,c.includeArchived=!1,r.value="all",P.classList.add("hidden"),u.value="",y.value="",R.checked=!0,k.value="",A.checked=!0,O.checked=!1,x.value="",j(!1)},document.getElementById("attachForm").addEventListener("submit",g=>{g.preventDefault(),(async()=>{try{let $=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),T(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${$.id}`),await j(!1)}catch($){T(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${$.message}`)}})()}),window.addEventListener("error",g=>{Q("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",g.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",g=>{let $=g.reason instanceof Error?g.reason.message:String(g.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Q("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",$)}),(async()=>{try{await e.connect(g=>{t=g,G()},()=>{j(!0)},g=>{let $=document.getElementById("bootSubText");$&&!t&&($.textContent=g)}),t||await j(!1)}catch(g){Q("\u8FDE\u63A5 AgentBoard \u5931\u8D25",g.message||String(g))}})()}function Be(e){let t=new URLSearchParams;for(let[i,s]of Object.entries(e))s==null||s===""||(Array.isArray(s)?s.length>0&&t.set(i,s.join(",")):t.set(i,String(s)));let o=t.toString();return o?`?${o}`:""}async function _(e,t={}){let o=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),i=await o.text(),s=i?JSON.parse(i):{};if(!o.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${o.status}\uFF09`);return s}var pe=class{mode="web";async connect(t,o){let i=()=>{let s=new EventSource("/api/events");s.addEventListener("board_changed",()=>o()),s.onerror=()=>{s.close(),window.setTimeout(i,3e3)}};i()}getSnapshot(t){return _(`/api/board${Be(t)}`)}getTask(t){return _(`/api/tasks/${t}`)}createTask(t){return _("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,o){return _(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(o)})}attachSession(t){return _("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return _(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return _(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,o){return _(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:o})})}submitForMerge(t,o){return _(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:o})})}completeTask(t,o){return _(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:o})})}retryTask(t){return _(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,o,i=!1){return _(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:o,includeSubtasks:i})})}cancelTask(t,o,i){return _(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:o,cleanupWorktree:i})})}forceWake(t,o){return _(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:o})})}getTimeline(t){return _(`/api/analytics/timeline${Be(t)}`)}inspectCommits(t){return _(`/api/tasks/${t}/commits`)}sendMessage(t,o,i){return _(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:i,content:o})})}ackMessages(t){return _(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return _("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,o){return _(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(o)})}deleteTag(t,o){return _(`/api/tags/${t}?policy=${encodeURIComponent(o)}`,{method:"DELETE"})}saveModel(t,o,i,s){return _("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:o,displayName:i,description:s})})}deleteModel(t,o){return _(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(o)}`,{method:"DELETE"})}updateRuntime(t,o,i){return _("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:o,maxConcurrentTestRuns:i})})}listOrphanWorktrees(){return _("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,o){return _("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:o})})}createSchedule(t){return _("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,o){return _(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(o)})}deleteSchedule(t){return _(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,o){return _(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:o})})}triggerScheduleNow(t){return _(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return _(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};Me(new pe);})();
