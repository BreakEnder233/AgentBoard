(()=>{var ce=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],V={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ae={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},ue={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Z(e){return e?e.slice(0,10):""}function Y(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ee(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),p=String(t.getMinutes()).padStart(2,"0");return`${s}-${r} ${o}:${p}`}function ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),r=t%60;if(s<60)return r>0?`${s}m ${r}s`:`${s}m`;let o=Math.floor(s/60),p=s%60;return p>0?`${o}h ${p}m`:`${o}h`}function de(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${ne(t)}`}function k(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function te(e){let t=new Map,s=new Set(e.map(m=>m.id));for(let m of e){let y=m.parentId&&s.has(m.parentId)?m.parentId:null,d=t.get(y)||[];d.push(m),t.set(y,d)}for(let m of t.values())m.sort((y,d)=>y.sortOrder-d.sortOrder||y.id-d.id);let r=[],o=new Set,p=(m,y,d)=>{let $=t.get(m)||[];for(let I of $){if(o.has(I.id))continue;o.add(I.id);let i=d?`${d} / ${I.name}`:I.name;r.push({tag:I,depth:y,fullPath:i}),p(I.id,y+1,i)}};return p(null,0,""),r}function me(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},s=new Date;if(e.timePreset==="today"){let r=new Date(s.getFullYear(),s.getMonth(),s.getDate());t.fromUtc=r.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),t.toUtc=r.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function oe(e){if(!e||e.length===0)return null;let t=0,s=0,r=0,o=0;for(let y of e)y.status==="Done"?t++:y.status==="Cancelled"?s++:y.status==="Failed"?r++:o++;let p=e.length-s,m=p>0?Math.round(t*1e3/p)/10:0;return{totalCount:e.length,effectiveTotalCount:p,completedCount:t,cancelledCount:s,activeCount:o,failedCount:r,completionPercent:m}}function ie(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),r=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,o=e.failedCount>0,p=r?"subtask-progress-fill is-done":o?"subtask-progress-fill is-warn":"subtask-progress-fill",m=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&m.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&m.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&m.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let y=m.join(" \xB7 "),d=o?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",$=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(y)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${p}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${r?"is-done":""}">${n($)} \xB7 ${s}%</span>
        ${d}
      </span>
    `;if(t==="detail"){let I=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&I.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&I.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&I.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(y)}">
        <div class="subtask-progress-head">
          <span>${I.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${r?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${p}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(y)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n($)} ${d}</span>
        <strong class="subtask-progress-pct ${r?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${p}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function pe(e,t,s,r=[]){let{detail:o,sessionOpenHint:p,liveSessionState:m,waiterConnected:y,collabWaiterConnected:d,mergeWaiterConnected:$,isStaleSession:I}=e,i=o.task;document.getElementById("detailId").textContent=`#${i.id}`;let l=document.getElementById("detailStatus");l.textContent=V[i.status]||i.status,l.className=`status-badge st-${i.status}`,document.getElementById("detailTitle").textContent=i.title;let a=[];["Done","Cancelled"].includes(i.status)||a.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),i.status==="Draft"&&a.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),i.status==="Waiting"&&a.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),i.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(i.status)&&a.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),i.status==="PlanReady"&&a.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),i.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(i.status)&&a.push(`<button class="btn btn-sm" id="actMerge">${i.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(i.status)&&a.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(i.status==="Failed"||i.status==="Cancelled")&&a.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),a.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>'),i.isArchived?a.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'):a.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u5185\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>');let B=[];i.isArchived&&B.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Y(i.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`);let L=r.filter(c=>c.hasOverlapWarning&&c.lastTaskId===i.id);for(let c of L)B.push(`<div class="banner banner-err">\u26A0 ${n(c.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${c.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);I&&B.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),o.unreadMessageCount>0&&!d&&B.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let g=o.tags?.length?o.tags.map(c=>`<span class="tag tag-custom" style="border-color:${n(c.color)};color:${n(c.color)};">${n(c.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',P=o.parentTask?`<button class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${n(V[o.parentTask.status]||o.parentTask.status)}] ${n(o.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',S=o.subtaskProgress||oe(o.subtasks||[]),A=ie(S,"detail"),D=o.subtasks?.length?o.subtasks.map(c=>`
        <div class="subtask-row" data-jump-task="${c.id}">
          <span class="status-badge st-${n(c.status)}">${n(V[c.status]||c.status)}</span>
          <strong>#${c.id}</strong>
          <span>${n(c.title)}</span>
          ${c.mergedCommitHash?`<span class="tag tag-hash">${n(Z(c.mergedCommitHash))}</span>`:""}
          ${!c.mergedCommitHash&&c.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(c.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',w=Ie(o.stageSpans||[]),O=o.prerequisites.length?o.prerequisites.map(c=>`
        <div class="subtask-row" data-jump-task="${c.taskId}">
          <span class="status-badge st-${n(c.status)}">${n(V[c.status]||c.status)}</span>
          <strong>#${c.taskId}</strong> ${n(c.title)}
          ${c.mergedCommitHash?`<span class="tag tag-hash">${n(Z(c.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',u=o.dependents.length?o.dependents.map(c=>`<button class="link-chip" data-jump-task="${c.id}">#${c.id} ${n(c.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',R=(o.messages||[]).length>0?o.messages.map(c=>{let h=c.senderRole==="User"?"\u7528\u6237":c.fromTaskId?`\u5DE5\u5355 #${c.fromTaskId}`:c.senderRole,T=c.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':c.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${c.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(h)}</strong> \xB7 <span class="tag">${n(ue[c.kind]||c.kind)}</span> ${T}</span>
              <span class="task-id">${Y(c.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(c.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',C=i.status!=="Done"&&i.status!=="Cancelled"?`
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
  `:"",U=o.events.slice().reverse().map(c=>`
    <div class="event-item">
      <div class="event-time">${Y(c.createdAtUtc)} \xB7 ${n(c.kind)}</div>
      <div>${n(c.message)}</div>
      ${c.detail?`<pre class="event-detail">${n(c.detail)}</pre>`:""}
    </div>
  `).join(""),J=i.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${i.waitingForTaskIds?.length?i.waitingForTaskIds.map(c=>`#${c}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(i.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(de(i.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${i.waitReason?`<br/>\u539F\u56E0\uFF1A${n(i.waitReason)}`:""}
      </div>
    `:"",K=i.scheduledTaskId?r.find(c=>c.id===i.scheduledTaskId):null,X=i.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(K?`${K.name} (#${K.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${i.scheduledTaskId}`)}</span></div>`:"",z=i.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${$?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${a.join("")}</div>
    ${B.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(i.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${g}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${P}</div>
        ${X}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${i.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":i.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${i.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${i.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(i.adapterName)} / <strong>${n(i.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(i.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${i.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${y?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${z}
        ${J}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(i.sessionTitle||"-")}${m?` [${n(m)}]`:""}<br/>
          ${p?`${n(p)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(i.branchName||"-")}<br/>${n(i.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${i.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(i.mergedCommitHash)}`:i.deliveredBranchHash?`\u5206\u652F\uFF1A${n(i.deliveredBranchHash)}`:"-"}
        </div>
        ${i.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(i.planSummary)}${i.planDocPath?`
${n(i.planDocPath)}`:""}</div>`:""}
        ${i.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(i.completionSummary)}</div>`:""}
        ${i.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(i.lastError)}</div>`:""}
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
        <h3>\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09</h3>
        ${(o.messages||[]).some(c=>!c.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
      </div>
      <div class="msg-list">${R}</div>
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
      ${A}
      <div class="stack-sm">${D}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${O}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${u}</div>
    </div>

    ${C}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${U}</div>
    </div>
  `,we(i,p,t,s),document.getElementById("detailDrawer").classList.remove("hidden")}function Ie(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(m=>{let y=new Date(m.startedAtUtc).getTime(),d=m.endedAtUtc?new Date(m.endedAtUtc).getTime():t;return{span:m,sec:Math.max(.5,(d-y)/1e3)}}),r=s.reduce((m,y)=>m+y.sec,0)||1,o=s.map(({span:m,sec:y})=>{let d=y/r*100,$=ae[m.status]||"#64748b",I=`${V[m.status]||m.status}\uFF08\u7B2C${m.attempt}\u6B21\uFF09\uFF1A${ne(y)}`;return`<div style="width:${d.toFixed(2)}%;background:${$};height:100%;" title="${n(I)}"></div>`}).join(""),p=s.map(({span:m,sec:y})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ae[m.status]||"#64748b"};"></i>${n(V[m.status]||m.status)} #${m.attempt}</span>
      <span class="task-id">${Y(m.startedAtUtc)} \u2192 ${m.endedAtUtc?Y(m.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${ne(y)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${ne(r)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${p}</div>
    </div>
  `}function Se(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(r=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(r.shortHash)}</span>
          <span>${n(r.subject)}</span>
          <span class="task-id">${n(r.author)} \xB7 ${Y(r.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function we(e,t,s,r){let o=($,I)=>{let i=document.getElementById($);i&&(i.onclick=()=>{I().catch(l=>k(l.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>r.onEditTask(e));let m=document.getElementById("actCreateSub");m&&(m.onclick=()=>r.onCreateSubtask(e.id));let y=document.getElementById("copySessionBtn");y&&(y.onclick=()=>{navigator.clipboard.writeText(t),k("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach($=>{$.onclick=()=>r.onSelectTask(Number($.dataset.jumpTask))}),o("actPublish",async()=>{await s.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await r.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await r.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await r.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await r.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await r.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await r.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await r.onRefresh()}),o("actArchive",async()=>{let $=await s.archiveTask(e.id,!0);k($.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),o("actUnarchive",async()=>{let $=await s.archiveTask(e.id,!1);k($.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),o("actCancel",async()=>{let $=document.getElementById("cancelPolicy").value,I=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,$,I),k(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await r.onRefresh()}),o("actInspectCommits",async()=>{let $=document.getElementById("commitInspectArea");$.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let I=await s.inspectCommits(e.id);$.innerHTML=Se(I)}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await r.onRefresh()});let d=document.getElementById("sendMsgForm");d&&(d.onsubmit=$=>{$.preventDefault(),(async()=>{try{let I=document.getElementById("msgKind").value,i=document.getElementById("msgContent"),l=i.value.trim();if(!l)return;await s.sendMessage(e.id,l,I),i.value="",k("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await r.onRefresh()}catch(I){k(`\u53D1\u9001\u5931\u8D25\uFF1A${I.message}`)}})()})}function ge(e,t){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),o=document.getElementById("maintModelList"),p=document.getElementById("maintModelForm"),m=document.getElementById("maintModelId"),y=document.getElementById("maintModelName"),d=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),I=document.getElementById("scanWorktreesBtn"),i=document.getElementById("cleanAllWorktreesBtn"),l=document.getElementById("cleanDeleteBranches"),a=null,B=[],L=()=>{if(!a)return;let S=r.value||a.config.defaultAdapter||"antigravity",A=a.modelsByAdapter?.[S]||[];o.innerHTML=A.length>0?A.map(D=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(D.displayName)}</strong>
              <span class="tag mono">${n(D.modelId)}</span>
              <span class="tag">${n(D.source)}</span>
              ${D.description?`<span class="task-id">${n(D.description)}</span>`:""}
            </div>
            ${D.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(D.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',o.querySelectorAll("[data-del-model]").forEach(D=>{D.onclick=()=>{let w=D.dataset.delModel;(async()=>{try{await e.deleteModel(S,w),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${w}`),await t()}catch(O){k(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}})()}})},g=()=>{if(B.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=B.map((S,A)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(S.worktreePath)}</div>
          <div class="task-id">${n(S.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(S.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${A}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(S=>{S.onclick=()=>{let A=B[Number(S.dataset.cleanIdx)];A&&(async()=>{try{let D=await e.cleanupOrphanWorktrees([A.worktreePath],l.checked);k(`\u5DF2\u6E05\u7406 ${D.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await P()}catch(D){k(`\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()}})},P=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{B=await e.listOrphanWorktrees(),g()}catch(S){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(S.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),r.onchange=L,I.onclick=()=>{P()},i.onclick=()=>{(async()=>{try{let S=await e.cleanupOrphanWorktrees([],l.checked);k(`\u5171\u6E05\u7406 ${S.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await P()}catch(S){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${S.message}`)}})()},p.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let A=r.value||a?.config.defaultAdapter||"antigravity";await e.saveModel(A,m.value.trim(),y.value.trim(),d.value.trim()),p.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(A){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(S){a=S,r.innerHTML=S.adapters.map(A=>`<option value="${n(A.name)}" ${A.name===S.config.defaultAdapter?"selected":""}>${n(A.name)}</option>`).join(""),L(),s.classList.remove("hidden"),P()},refresh(S){a=S,s.classList.contains("hidden")||L()}}}function he(e,t,s){let r=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),p=document.getElementById("scheduleForm"),m=document.getElementById("scheduleFormTitle"),y=document.getElementById("schName"),d=document.getElementById("schKind"),$=document.getElementById("schIntervalWrap"),I=document.getElementById("schCronWrap"),i=document.getElementById("schIntervalMinutes"),l=document.getElementById("schCronExpr"),a=document.getElementById("schCronPreset"),B=document.getElementById("schTitleTemplate"),L=document.getElementById("schDesc"),g=document.getElementById("schPriority"),P=document.getElementById("schMode"),S=document.getElementById("schAutoMerge"),A=document.getElementById("schAdapter"),D=document.getElementById("schModel"),w=document.getElementById("schPreset"),O=document.getElementById("schTagPicker"),u=document.getElementById("schEnabled"),R=document.getElementById("schPublish"),H=null,C=null,U=new Set,J=()=>{let b=d.value==="Cron";$.classList.toggle("hidden",b),I.classList.toggle("hidden",!b)},K=(b,N)=>{if(!H)return;let v=H.modelsByAdapter?.[b]||[],_=v.map(E=>`<option value="${n(E.modelId)}">${n(E.displayName)} (${n(E.modelId)})</option>`);N&&!v.some(E=>E.modelId===N)&&_.unshift(`<option value="${n(N)}">${n(N)}</option>`),D.innerHTML=_.join("")||'<option value="pro">pro</option>',N?D.value=N:H.config.defaultModel&&v.some(E=>E.modelId===H.config.defaultModel)&&(D.value=H.config.defaultModel)},X=(b,N,v)=>{if(!H)return;let _=[...new Set([H.config.defaultAdapter,...H.adapters.map(x=>x.name)])];A.innerHTML=_.map(x=>`<option value="${n(x)}">${n(x)}</option>`).join("");let E=b||H.config.defaultAdapter||"antigravity";A.value=E,K(E,N);let f=[...new Set(["default",...H.config.verifyPresets||[],"skip"])];w.innerHTML=f.map(x=>`<option value="${n(x)}">${x==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":x==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(x)}</option>`).join(""),w.value=v||"default";let j=te(H.snapshot.tags||[]);if(j.length===0){O.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}O.innerHTML=j.map(({tag:x,depth:Q})=>`
      <label class="picker-row" style="padding-left:${Q*14+4}px;">
        <input type="checkbox" data-sch-tag="${x.id}" ${U.has(x.id)?"checked":""} />
        <span class="color-dot" style="background:${n(x.color)};"></span>
        <span class="picker-text">${n(x.name)}</span>
      </label>
    `).join(""),O.querySelectorAll("[data-sch-tag]").forEach(x=>{x.onchange=()=>{let Q=Number(x.dataset.schTag);x.checked?U.add(Q):U.delete(Q)}})},z=()=>{C=null,U=new Set,m.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",p.reset(),d.value="Interval",i.value="60",l.value="0 9 * * *",a.value="",g.value="50",P.value="AutoImplement",S.value=H?.config.autoMergeByDefault===!1?"false":"true",u.checked=!0,R.checked=!0,J(),X()},c=b=>{C=b.id,U=new Set(b.tagIds||[]),m.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${b.id}\uFF1A${b.name}`,y.value=b.name,d.value=b.scheduleKind,i.value=String(b.intervalMinutes||60),l.value=b.cronExpression||"0 9 * * *",a.value="",B.value=b.taskTitleTemplate,L.value=b.taskDescription||"",g.value=String(b.priority),P.value=b.executionMode,S.value=b.autoMerge?"true":"false",u.checked=b.enabled,R.checked=b.publishImmediately,J(),X(b.adapterName,b.model,b.verifyPreset)},h=b=>{if(b.scheduleKind==="Cron")return`Cron: ${b.cronExpression||"-"}`;let N=b.intervalMinutes;return N%1440===0?`\u6BCF ${N/1440} \u5929`:N%60===0?`\u6BCF ${N/60} \u5C0F\u65F6`:`\u6BCF ${N} \u5206\u949F`},T=()=>{if(!H)return;let b=H.snapshot.scheduledTasks||[];if(b.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=b.map(v=>{let _=v.lastTaskStatus?V[v.lastTaskStatus]||v.lastTaskStatus:"\u5DF2\u79FB\u9664",E=!!(v.lastTaskId&&v.lastTaskStatus&&!["Done","Cancelled"].includes(v.lastTaskStatus)),f=v.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${v.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${v.lastTaskId} [${n(_)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',j=v.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(v.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${v.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${v.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${v.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${v.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${v.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(v.name)}</strong>
              <span class="tag ${v.enabled?"tag-hash":""}">${v.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(h(v))}</span>
              ${E?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${v.id} \xB7 \u7D2F\u8BA1 ${v.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(v.taskTitleTemplate)} \xB7 ${n(v.model)} \xB7 P${v.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${v.enabled?n(Y(v.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${v.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(Y(v.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${f}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${v.id}" data-next-enabled="${v.enabled?"false":"true"}">${v.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${v.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${v.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${v.id}">\u5220\u9664</button>
            </div>
          </div>
          ${j}
        </div>
      `}).join("");let N=new Map(b.map(v=>[v.id,v]));o.querySelectorAll("[data-jump-sch-task]").forEach(v=>{v.onclick=()=>{r.classList.add("hidden"),s(Number(v.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(v=>{v.onclick=()=>{let _=Number(v.dataset.toggleSch),E=v.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(_,E),k(E?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(f){k(`\u5207\u6362\u5931\u8D25\uFF1A${f.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(v=>{v.onclick=()=>{let _=Number(v.dataset.triggerSch);(async()=>{try{let E=await e.triggerScheduleNow(_);k(E.message||(E.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(E){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${E.message}`)}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(v=>{v.onclick=()=>{let _=Number(v.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(_),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(E){k(`\u6D88\u9664\u5931\u8D25\uFF1A${E.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(v=>{v.onclick=()=>{let _=N.get(Number(v.dataset.editSch));_&&c(_)}}),o.querySelectorAll("[data-del-sch]").forEach(v=>{v.onclick=()=>{let _=Number(v.dataset.delSch);(async()=>{try{await e.deleteSchedule(_),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),C===_&&z(),await t()}catch(E){k(`\u5220\u9664\u5931\u8D25\uFF1A${E.message}`)}})()}})};return d.onchange=J,A.onchange=()=>K(A.value),a.onchange=()=>{a.value&&(l.value=a.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>r.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>z(),p.addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let N={name:y.value.trim(),enabled:u.checked,scheduleKind:d.value,intervalMinutes:Number(i.value)||60,cronExpression:d.value==="Cron"?l.value.trim():null,taskTitleTemplate:B.value.trim(),taskDescription:L.value.trim(),priority:Number(g.value)||50,executionMode:P.value,autoMerge:S.value==="true",adapterName:A.value,model:D.value,verifyPreset:w.value,tagIds:[...U],publishImmediately:R.checked};C!==null?(await e.updateSchedule(C,N),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(N),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),z(),await t()}catch(N){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${N.message}`)}})()}),{open(b){H=b,z(),T(),r.classList.remove("hidden")},refresh(b){H=b,r.classList.contains("hidden")||T()}}}function ve(e,t){let s=document.getElementById("tagModal"),r=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),p=document.getElementById("tagFormTitle"),m=document.getElementById("tagName"),y=document.getElementById("tagParent"),d=document.getElementById("tagColor"),$=document.getElementById("tagDesc"),I=document.getElementById("tagDefaultModel"),i=document.getElementById("tagDefaultPreset"),l=document.getElementById("tagPromptHint"),a=document.getElementById("tagSortOrder"),B=document.getElementById("tagDeletePolicy"),L=null,g=null,P=w=>{if(!L)return;let O=te(L.snapshot.tags||[]);y.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...O.filter(C=>C.tag.id!==w).map(C=>`<option value="${C.tag.id}">${"\u3000".repeat(C.depth)}${n(C.tag.name)}</option>`)].join("");let u=L.config.defaultAdapter||"antigravity",R=L.modelsByAdapter?.[u]||[];I.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...R.map(C=>`<option value="${n(C.modelId)}">${n(C.displayName)} (${n(C.modelId)})</option>`)].join("");let H=[...new Set(["default",...L.config.verifyPresets||[],"skip"])];i.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...H.map(C=>`<option value="${n(C)}">${C==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":C==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(C)}</option>`)].join("")},S=(w=null)=>{g=null,p.textContent=w?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${w}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",o.reset(),d.value="#4f8cff",a.value="0",P(null),y.value=w?String(w):""},A=w=>{g=w.id,p.textContent=`\u7F16\u8F91\u6807\u7B7E #${w.id}\uFF1A${w.name}`,P(w.id),m.value=w.name,y.value=w.parentId?String(w.parentId):"",d.value=w.color||"#4f8cff",$.value=w.description||"",I.value=w.defaultModel||"",i.value=w.defaultVerifyPreset||"",l.value=w.promptHint||"",a.value=String(w.sortOrder||0)},D=()=>{if(!L)return;let w=te(L.snapshot.tags||[]);if(w.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}r.innerHTML=w.map(({tag:u,depth:R})=>`
      <div class="tag-tree-row" style="padding-left:${R*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(u.color)};"></span>
          <strong>${n(u.name)}</strong>
          ${u.defaultModel?`<span class="tag">${n(u.defaultModel)}</span>`:""}
          ${u.defaultVerifyPreset?`<span class="tag">${n(u.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${u.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${u.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${u.id}">\u5220</button>
        </div>
      </div>
    `).join("");let O=new Map((L.snapshot.tags||[]).map(u=>[u.id,u]));r.querySelectorAll("[data-add-child]").forEach(u=>{u.onclick=()=>S(Number(u.dataset.addChild))}),r.querySelectorAll("[data-edit-tag]").forEach(u=>{u.onclick=()=>{let R=O.get(Number(u.dataset.editTag));R&&A(R)}}),r.querySelectorAll("[data-del-tag]").forEach(u=>{u.onclick=()=>{let R=Number(u.dataset.delTag);(async()=>{try{await e.deleteTag(R,B.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),g===R&&S(),await t()}catch(H){k(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>S(),o.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let O=y.value?Number(y.value):null,u={name:m.value.trim(),color:d.value||"#4f8cff",description:$.value.trim(),sortOrder:Number(a.value)||0};g!==null?(O!==null?u.parentId=O:u.clearParentId=!0,I.value?u.defaultModel=I.value:u.clearDefaultModel=!0,i.value?u.defaultVerifyPreset=i.value:u.clearDefaultVerifyPreset=!0,l.value.trim()?u.promptHint=l.value.trim():u.clearPromptHint=!0,await e.updateTag(g,u),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(O!==null&&(u.parentId=O),I.value&&(u.defaultModel=I.value),i.value&&(u.defaultVerifyPreset=i.value),l.value.trim()&&(u.promptHint=l.value.trim()),await e.createTag(u),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),S(),await t()}catch(O){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${O.message}`)}})()}),{open(w){L=w,S(),D(),s.classList.remove("hidden")},refresh(w){L=w,s.classList.contains("hidden")||D()}}}function fe(e,t){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),p=document.getElementById("inTitle"),m=document.getElementById("inDesc"),y=document.getElementById("inPriority"),d=document.getElementById("inMode"),$=document.getElementById("inAutoMerge"),I=document.getElementById("inParentTask"),i=document.getElementById("inAdapter"),l=document.getElementById("inModelSelect"),a=document.getElementById("customModelWrap"),B=document.getElementById("inCustomModel"),L=document.getElementById("inSaveCustomModel"),g=document.getElementById("inPreset"),P=document.getElementById("publishFieldWrap"),S=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),D=document.getElementById("depSearchInput"),w=document.getElementById("depShowDone"),O=document.getElementById("depSelectedChips"),u=document.getElementById("depPicker"),R=document.getElementById("submitTaskBtn"),H=null,C=null,U=new Set,J=new Set,K=!1,X=!1,z=(E,f)=>{if(!H)return;let j=H.modelsByAdapter?.[E]||[],x=j.some(q=>q.modelId.toLowerCase()===f.toLowerCase()),Q=j.map(q=>`<option value="${n(q.modelId)}">${n(q.displayName)} (${n(q.modelId)})</option>`).join("");if(l.innerHTML=`${Q}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,x){let q=j.find(G=>G.modelId.toLowerCase()===f.toLowerCase());l.value=q.modelId,a.classList.add("hidden"),B.value=""}else f?(l.value="__custom__",a.classList.remove("hidden"),B.value=f):j.length>0&&(l.value=j[0].modelId,a.classList.add("hidden"))},c=()=>{if(!H)return;let E=te(H.snapshot.tags||[]);if(E.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=E.map(({tag:f,depth:j})=>{let x=J.has(f.id)?"checked":"",Q=[f.defaultModel?`\u6A21\u578B:${f.defaultModel}`:"",f.defaultVerifyPreset?`\u9A8C\u8BC1:${f.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${j*14+4}px;">
          <input type="checkbox" value="${f.id}" ${x} />
          <span class="color-dot" style="background:${n(f.color)};"></span>
          <span>${n(f.name)}</span>
          ${Q?`<span class="task-id">(${n(Q)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(f=>{f.onchange=()=>{let j=Number(f.value);f.checked?J.add(j):J.delete(j),!C&&H&&h(H.snapshot.tags)}})},h=E=>{let f=new Map(E.map(Q=>[Q.id,Q])),j=null,x=null;for(let Q of J){let q=Q,G=new Set;for(;q&&!G.has(q);){G.add(q);let M=f.get(q);if(!M)break;!j&&M.defaultModel&&(j=M.defaultModel),!x&&M.defaultVerifyPreset&&(x=M.defaultVerifyPreset),q=M.parentId}}!K&&j&&z(i.value,j),!X&&x&&(g.value=x)},T=()=>{if(!H)return;let E=H.snapshot.tasks,f=new Map((H.snapshot.tags||[]).map(M=>[M.id,M])),j=new Map(E.map(M=>[M.id,M])),x=D.value.trim().toLowerCase(),Q=w.checked,q=C?.id??-1;U.size===0?O.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(O.innerHTML=[...U].map(M=>{let F=j.get(M),se=F?`#${F.id} ${F.title}`:`#${M}`;return`<span class="chip">#${M} ${n(F?F.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${M}" title="${n(se)}">\xD7</button></span>`}).join(""),O.querySelectorAll("[data-remove-dep]").forEach(M=>{M.onclick=()=>{U.delete(Number(M.dataset.removeDep)),T()}}));let G=E.filter(M=>M.id!==q&&M.status!=="Cancelled").filter(M=>Q||M.status!=="Done"||U.has(M.id)).filter(M=>{if(!x)return!0;let F=x.startsWith("#")?x.slice(1):x,se=(M.tagIds||[]).map(re=>f.get(re)?.name||"").join(" ").toLowerCase();return String(M.id).includes(F)||M.title.toLowerCase().includes(x)||(V[M.status]||M.status).toLowerCase().includes(x)||se.includes(x)}).sort((M,F)=>{let se=M.status==="Done"?1:0,re=F.status==="Done"?1:0;return se!==re?se-re:F.id-M.id});u.innerHTML=G.length>0?G.slice(0,80).map(M=>{let F=U.has(M.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${M.id}" ${F} />
              <span class="status-badge st-${n(M.status)}">${n(V[M.status]||M.status)}</span>
              <span class="task-id">#${M.id}</span>
              <span class="picker-text">${n(M.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',u.querySelectorAll('input[type="checkbox"]').forEach(M=>{M.onchange=()=>{let F=Number(M.value);M.checked?U.add(F):U.delete(F),T()}})};i.onchange=()=>{let E=l.value==="__custom__"?B.value.trim():l.value;z(i.value,E)},l.onchange=()=>{K=!0,l.value==="__custom__"?(a.classList.remove("hidden"),B.focus()):a.classList.add("hidden")},g.onchange=()=>{X=!0},D.oninput=T,w.onchange=T;let b=(E,f,j,x,Q,q)=>{H=E,i.innerHTML=E.adapters.map(F=>`<option value="${n(F.name)}">${n(F.name)} (${F.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),i.value=x;let G=[...new Set(["default",...E.config.verifyPresets||[],"skip"])];g.innerHTML=G.map(F=>`<option value="${n(F)}">${F==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":F==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(F)}</option>`).join(""),g.value=G.includes(q)?q:"default";let M=E.snapshot.tasks.filter(F=>F.id!==f&&F.status!=="Cancelled");I.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...M.map(F=>`<option value="${F.id}">#${F.id} [${n(V[F.status]||F.status)}] ${n(F.title)}</option>`)].join(""),I.value=j?String(j):"",z(x,Q),D.value="",w.checked=!1,L.checked=!1,c(),T()},N=(E,f=null)=>{C=null,K=!1,X=!1,U=new Set,J=new Set,r.textContent=f?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${f}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",R.textContent="\u521B\u5EFA\u5DE5\u5355",P.classList.remove("hidden"),o.reset(),y.value="50",d.value="AutoImplement",$.value=E.config.autoMergeByDefault?"true":"false",S.checked=!0,b(E,null,f,E.config.defaultAdapter||"antigravity",E.config.defaultModel||"pro","default"),s.classList.remove("hidden"),p.focus()},v=(E,f)=>{C=f,K=!0,X=!0,U=new Set(f.dependencyIds||[]),J=new Set(f.tagIds||[]),r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${f.id}`,R.textContent="\u4FDD\u5B58\u4FEE\u6539",P.classList.add("hidden"),p.value=f.title,m.value=f.description,y.value=String(f.priority),d.value=f.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",$.value=f.autoMerge?"true":"false",b(E,f.id,f.parentTaskId??null,f.adapterName,f.model,f.verifyPreset),s.classList.remove("hidden")},_=()=>{s.classList.add("hidden"),C=null};return document.getElementById("closeTaskModalBtn").onclick=_,document.getElementById("cancelTaskModalBtn").onclick=_,o.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let f=i.value,j=l.value==="__custom__",x=j?B.value.trim():l.value;if(!x){k("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}j&&L.checked&&await e.saveModel(f,x,x,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let Q=I.value,q=Q?Number(Q):void 0,G={title:p.value.trim(),description:m.value.trim(),priority:Number(y.value),executionMode:d.value,autoMerge:$.value==="true",adapterName:f,model:x,verifyPreset:g.value,dependencyIds:[...U],tagIds:[...J]};if(C)q?G.parentTaskId=q:G.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(C.status)||delete G.dependencyIds,await e.updateTask(C.id,G),k(`\u5DE5\u5355 #${C.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{q&&(G.parentTaskId=q),G.publishImmediately=S.checked;let M=await e.createTask(G);k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${M.id}`)}_(),await t()}catch(f){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${f.message}`)}})()}),{openCreate:N,openEdit:v,close:_}}function ye(e,t,s,r,o){let{snapshot:p}=s,m=new Map(p.tags.map(l=>[l.id,l])),y=new Map((p.scheduledTasks||[]).map(l=>[l.id,l])),d=new Map;for(let l of p.scheduledTasks||[])if(l.hasOverlapWarning&&l.lastTaskId){let a=d.get(l.lastTaskId)||[];a.push(l),d.set(l.lastTaskId,a)}let $=new Set(p.staleSessionTaskIds||[]),I=p.unreadMessageCounts||{},i=Ee(p.tasks,p.subtaskProgressByTaskId);t.innerHTML=[`<button class="tab-btn ${r==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${p.tasks.length})</button>`,...ce.map(l=>{let a=p.tasks.filter(B=>l.statuses.includes(B.status)).length;return`<button class="tab-btn ${r===l.key?"active":""}" data-tab="${l.key}">${n(l.title)} (${a})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(l=>{l.onclick=()=>o.onMobileTabChange(l.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=ce.map(l=>{let a=p.tasks.filter(g=>l.statuses.includes(g.status)),B=r!=="all"&&r!==l.key?"mobile-hidden":"",L=a.map(g=>Me(g,s,m,y,d,$,I,i)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${B}">
        <div class="column-header">
          <span>${n(l.title)}</span>
          <span class="column-count">${a.length}</span>
        </div>
        <div class="column-list">${L}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(l=>{l.onclick=()=>o.onSelectTask(Number(l.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(l=>{l.onclick=a=>{a.stopPropagation(),o.onForceWake(Number(l.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(l=>{l.onclick=a=>{a.stopPropagation(),o.onArchiveTask(Number(l.dataset.taskId),l.dataset.nextArchived==="true")}})}function Ee(e,t){let s=new Map;if(t){for(let[o,p]of Object.entries(t)){let m=Number(o);Number.isFinite(m)&&p&&p.totalCount>0&&s.set(m,p)}return s}let r=new Map;for(let o of e){if(!o.parentTaskId)continue;let p=r.get(o.parentTaskId)||[];p.push(o),r.set(o.parentTaskId,p)}for(let[o,p]of r.entries()){let m=oe(p);m&&s.set(o,m)}return s}function Me(e,t,s,r,o,p,m,y){let d=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&d.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let g=r.get(e.scheduledTaskId),P=g?`\u23F1 ${g.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;d.push(`<span class="tag tag-schedule">${n(P)}</span>`)}for(let g of e.tagIds||[]){let P=s.get(g);P&&d.push(`<span class="tag tag-custom" style="border-color:${n(P.color)};color:${n(P.color)};">${n(P.name)}</span>`)}if(e.executionMode==="PlanOnly"&&d.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&d.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(d.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&d.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let g=(t.connectedWaiterTaskIds||[]).includes(e.id);d.push(`<span class="tag ${g?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${g?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let g=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),P=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(S=>`#${S}`).join(","):"\u4FE1\u7BB1";d.push(`<span class="tag tag-wait">\u7B49 ${P} \xB7 ${n(de(e.waitTimeoutAtUtc))}</span>`),d.push(`<span class="tag ${g?"tag-hash":"tag-warn"}">${g?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let g=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);d.push(`<span class="tag ${g?"tag-hash":""}">${g?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&d.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&d.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(g=>`#${g}`).join(",")}</span>`),e.mergedCommitHash?d.push(`<span class="tag tag-hash">${n(Z(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&d.push(`<span class="tag tag-branch">\u5206\u652F@${n(Z(e.deliveredBranchHash))}</span>`);let $=m[String(e.id)]||0;$>0&&d.push(`<span class="tag tag-msg">\u2709 ${$} \u672A\u8BFB</span>`);let I=o.get(e.id)||[];for(let g of I)d.push(`<span class="tag tag-err" title="${n(g.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(g.name)} (\u8DF3${g.skippedCount}\u6B21)</span>`);p.has(e.id)&&d.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&d.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let i=[];e.status==="Waiting"&&i.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?i.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&i.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let l=i.length>0?`<div class="action-bar" style="margin-top:6px;">${i.join("")}</div>`:"",a=I.length>0?"card-schedule-warn":"",B=e.isArchived?"card-archived":"",L=ie(y.get(e.id),"card");return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${a} ${B}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(V[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${L}
      <div class="card-meta">${d.join("")}</div>
      ${l}
    </article>
  `}function ke(e,t,s,r){e.className="timeline-page";let o=new Map(s.map(a=>[a.id,a])),p=new Date(t.windowStartUtc).getTime(),m=Math.max(p+6e4,new Date(t.windowEndUtc).getTime()),y=m-p,d=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(a=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(a.status)).map(a=>({label:`${V[a.status]||a.status} \u5E73\u5747\u8017\u65F6`,value:`${ne(a.averageSeconds)} (${a.spanCount}\u6B21)`,accent:ae[a.status]||"var(--text-muted)"}))],$=Be(t,p,m),I=Date.now(),i=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(a=>{let B=a.tagIds.map(g=>{let P=o.get(g);return P?`<span class="tag tag-custom" style="border-color:${n(P.color)};color:${n(P.color)};">${n(P.name)}</span>`:""}).join(""),L=a.spans.map(g=>{let P=Math.max(p,new Date(g.startedAtUtc).getTime()),S=Math.min(m,g.endedAtUtc?new Date(g.endedAtUtc).getTime():I);if(S<=P)return"";let A=(P-p)/y*100,D=Math.max(.5,(S-P)/y*100),w=ae[g.status]||"#64748b",O=Math.max(0,(S-P)/1e3),u=`${V[g.status]||g.status}\uFF08\u7B2C ${g.attempt} \u6B21\uFF09
${Y(g.startedAtUtc)} ~ ${g.endedAtUtc?Y(g.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${ne(O)}${g.note?`
\u8BF4\u660E\uFF1A${g.note}`:""}`;return`<div class="gantt-seg" style="left:${A.toFixed(3)}%;width:${D.toFixed(3)}%;background:${w};" title="${n(u)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${a.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${a.taskId}</span>
                <span>${n(a.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(a.currentStatus)}">${n(V[a.currentStatus]||a.currentStatus)}</span>
                <span class="task-id">${n(a.model)}</span>
                ${B}
              </div>
            </div>
            <div class="gantt-track">${L}</div>
          </div>
        `}).join(""),l=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(a=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ae[a]};"></i>
      ${n(V[a])}
    </span>
  `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${d.map(a=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(a.label)}</div>
          <div class="kpi-value" style="color:${a.accent};">${n(a.value)}</div>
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
        <div class="legend-bar">${l}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${ee(t.windowStartUtc)}</span>
          <span>${ee(new Date(p+y*.25).toISOString())}</span>
          <span>${ee(new Date(p+y*.5).toISOString())}</span>
          <span>${ee(new Date(p+y*.75).toISOString())}</span>
          <span>${ee(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${i}</div>
    </section>
  `,e.querySelectorAll(".gantt-row").forEach(a=>{a.onclick=()=>r(Number(a.dataset.taskId))})}function Be(e,t,s){let i=Math.max(1,s-t),l=e.concurrencySeries||[],a=l.reduce((u,R)=>Math.max(u,R.activeExecutionCount,R.waitingCount,R.mergeQueuedCount,R.planReadyCount),0),B=Math.max(e.maxConcurrency+1,a+1,2),L=u=>36+(new Date(u).getTime()-t)/i*870,g=u=>154-u/B*140,P=(u,R)=>{if(l.length===0)return"";let H=`M ${L(l[0].atUtc).toFixed(1)} ${g(u(l[0])).toFixed(1)}`;for(let C=1;C<l.length;C++){let U=g(u(l[C-1])).toFixed(1),J=L(l[C].atUtc).toFixed(1),K=g(u(l[C])).toFixed(1);H+=` L ${J} ${U} L ${J} ${K}`}if(R){let C=L(l[l.length-1].atUtc).toFixed(1),U=L(l[0].atUtc).toFixed(1),J=154 .toFixed(1);H+=` L ${C} ${J} L ${U} ${J} Z`}return H},S=[],A=B>6?Math.ceil(B/4):1;for(let u=0;u<=B;u+=A){let R=g(u);S.push(`
      <line x1="36" y1="${R.toFixed(1)}" x2="906" y2="${R.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="30" y="${(R+4).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="10">${u}</text>
    `)}let D=g(e.maxConcurrency),O=[0,.25,.5,.75,1].map(u=>{let R=36+u*870,H=ee(new Date(t+u*i).toISOString());return`<text x="${R.toFixed(1)}" y="174" text-anchor="middle" fill="#93a0b8" font-size="10">${H}</text>`}).join("");return`
    <svg viewBox="0 0 920 180" class="concurrency-svg" preserveAspectRatio="none">
      ${S.join("")}
      <line x1="36" y1="${D.toFixed(1)}" x2="906" y2="${D.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      <path d="${P(u=>u.activeExecutionCount,!0)}" fill="rgba(79,140,255,0.22)" />
      <path d="${P(u=>u.activeExecutionCount,!1)}" fill="none" stroke="#4f8cff" stroke-width="2" />
      <path d="${P(u=>u.waitingCount,!1)}" fill="none" stroke="#f97316" stroke-width="1.6" />
      <path d="${P(u=>u.mergeQueuedCount,!1)}" fill="none" stroke="#22d3ee" stroke-width="1.6" />
      <path d="${P(u=>u.planReadyCount,!1)}" fill="none" stroke="#f5b642" stroke-width="1.5" />
      ${O}
    </svg>
  `}function be(e,t,s,r){e.className="tree-page";let o=t.snapshot.tasks,p=new Map(t.snapshot.tags.map(a=>[a.id,a])),m=new Map(o.map(a=>[a.id,a])),y=new Map;for(let a of o){let B=a.parentTaskId&&m.has(a.parentTaskId)?a.parentTaskId:null,L=y.get(B)||[];L.push(a),y.set(B,L)}for(let a of y.values())a.sort((B,L)=>L.priority-B.priority||B.id-L.id);let d=new Set,$=t.snapshot.subtaskProgressByTaskId||{},I=(a,B)=>{if(d.has(a.id))return"";d.add(a.id);let L=y.get(a.id)||[],g=$[String(a.id)]||oe(L),P=ie(g,"tree"),S=(a.tagIds||[]).map(w=>{let O=p.get(w);return O?`<span class="tag tag-custom" style="border-color:${n(O.color)};color:${n(O.color)};">${n(O.name)}</span>`:""}).join(""),A=a.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${a.dependencyIds.map(w=>`#${w}`).join(", ")}</span>`:"",D=a.mergedCommitHash?`<span class="tag tag-hash">${n(Z(a.mergedCommitHash))}</span>`:a.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Z(a.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${B*22}px;">
        <div class="tree-node-card" data-task-id="${a.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(a.status)}">${n(V[a.status]||a.status)}</span>
            <span class="task-id">#${a.id}</span>
            <strong class="tree-node-title">${n(a.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${a.priority}</span>
            <span class="tag">${n(a.model)}</span>
            ${P}
            ${S}
            ${A}
            ${D}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${a.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${L.map(w=>I(w,B+1)).join("")}
      </div>
    `},i=y.get(null)||[],l=i.length>0?i.map(a=>I(a,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${o.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${l}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(a=>{a.onclick=()=>s(Number(a.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(a=>{a.onclick=B=>{B.stopPropagation(),r(Number(a.dataset.parentId))}})}function Te(e){let t=null,s=null,r=null,o="board",p="all",m=!1,y,d={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},$=document.getElementById("mainContent"),I=document.getElementById("filterTabs"),i=document.getElementById("scheduleWarningBar"),l=document.getElementById("scheduleManagerBtn"),a=document.getElementById("filterTimePreset"),B=document.getElementById("customTimeWrap"),L=document.getElementById("filterCustomFrom"),g=document.getElementById("filterCustomTo"),P=document.getElementById("filterTerminalOnly"),S=document.getElementById("filterTagSelect"),A=document.getElementById("filterIncludeChildTags"),D=document.getElementById("filterIncludeArchived"),w=document.getElementById("filterSearch"),O=document.getElementById("filterCountBadge"),u=fe(e,async()=>{await c(!1)}),R=ve(e,async()=>{await c(!1)}),H=ge(e,async()=>{await c(!1)}),C=he(e,async()=>{await c(!1)},h=>{z(h,!1)});function U(h,T){if(t){k(`${h}\uFF1A${T}`);return}$.className="timeline-page",$.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(h)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let b=document.getElementById("retryBootBtn");b&&(b.onclick=()=>{c(!1)})}function J(){if(!t)return;let{snapshot:h,adapters:T}=t;document.getElementById("repoBadge").textContent=`${h.repositoryName} (${h.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${h.activeSlotCount} / ${h.maxConcurrency}`,document.getElementById("adapterBadges").innerHTML=T.map(f=>`<span class="pill ${f.isAvailable?"pill-ok":"pill-warn"}" title="${n(f.statusSummary)}">${n(f.name)}: ${f.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let b=document.getElementById("pauseDispatchBtn");b.textContent=h.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",b.className=h.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let N=h.scheduledTasks||[],v=N.filter(f=>f.hasOverlapWarning);if(v.length>0)l.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${v.length}`,l.className="btn btn-danger btn-sm";else{let f=N.filter(j=>j.enabled).length;l.textContent=f>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${f})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",l.className="btn btn-sm"}X(v);let _=te(h.tags||[]),E=d.selectedTagId!==null?String(d.selectedTagId):"";S.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',..._.map(f=>`<option value="${f.tag.id}">${"\u3000".repeat(f.depth)}${n(f.tag.name)}</option>`)].join(""),S.value=E,O.textContent=`\u663E\u793A ${h.tasks.length} / \u5171 ${h.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",o==="tree")}function K(){t&&(J(),o==="board"?(I.classList.remove("force-hidden"),ye($,I,t,p,{onSelectTask:h=>{z(h,!1)},onForceWake:h=>{(async()=>{try{await e.forceWake(h,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${h} \u5DF2\u5F3A\u5236\u5524\u9192`),await c(!1)}catch(T){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${T.message}`)}})()},onArchiveTask:(h,T)=>{(async()=>{try{let b=await e.archiveTask(h,T);k(b.message||(T?`\u5DE5\u5355 #${h} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`)),T&&r===h&&(r=null,document.getElementById("detailDrawer").classList.add("hidden")),await c(!1)}catch(b){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${b.message}`)}})()},onMobileTabChange:h=>{p=h,K()}})):o==="timeline"?(I.classList.add("force-hidden"),s?ke($,s,t.snapshot.tags||[],h=>{z(h,!1)}):($.className="timeline-page",$.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(I.classList.add("force-hidden"),be($,t,h=>{z(h,!1)},h=>{t&&u.openCreate(t,h)})),R.refresh(t),H.refresh(t),C.refresh(t))}function X(h){if(h.length===0){i.classList.add("hidden"),i.innerHTML="";return}i.classList.remove("hidden"),i.innerHTML=h.map(T=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(T.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${T.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${T.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${T.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${T.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${T.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),i.querySelectorAll("[data-warn-jump-task]").forEach(T=>{T.onclick=()=>{z(Number(T.dataset.warnJumpTask),!1)}}),i.querySelectorAll("[data-warn-open-sch]").forEach(T=>{T.onclick=()=>{t&&C.open(t)}}),i.querySelectorAll("[data-warn-clear-sch]").forEach(T=>{T.onclick=()=>{let b=Number(T.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(b),k("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await c(!1)}catch(N){k(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${N.message}`)}})()}})}async function z(h,T){try{r=h;let b=await e.getTask(h);pe(b,e,{onRefresh:()=>c(!0),onSelectTask:N=>{z(N,!1)},onEditTask:N=>{t&&u.openEdit(t,N)},onCreateSubtask:N=>{t&&u.openCreate(t,N)},onCloseDrawer:()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(b){T||k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${b.message}`)}}async function c(h=!1){if(!m){m=!0;try{let T=me(d);t=await e.getSnapshot(T),o==="timeline"&&(s=await e.getTimeline(T)),K(),r!==null&&await z(r,!0)}catch(T){let b=T.message||String(T);t?h||k(`\u5237\u65B0\u5931\u8D25\uFF1A${b}`):U("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",b)}finally{m=!1}}}document.getElementById("refreshBtn").onclick=()=>{c(!1)},document.getElementById("createBtn").onclick=()=>{t&&u.openCreate(t,null)},l.onclick=()=>{t&&C.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&R.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&H.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{o="board",K()},document.getElementById("viewTimelineBtn").onclick=()=>{o="timeline",K(),c(!1)},document.getElementById("viewTreeBtn").onclick=()=>{o="tree",K()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let h=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(h,void 0),k(h?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await c(!1)}catch(T){k(`\u5207\u6362\u5931\u8D25\uFF1A${T.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let h=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,h).then(()=>c(!1)).catch(T=>k(T.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let h=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,h).then(()=>c(!1)).catch(T=>k(T.message))},a.onchange=()=>{d.timePreset=a.value,B.classList.toggle("hidden",d.timePreset!=="custom"),c(!1)},L.onchange=()=>{d.customFrom=L.value,c(!1)},g.onchange=()=>{d.customTo=g.value,c(!1)},P.onchange=()=>{d.filterTerminalOnly=P.checked,c(!1)},S.onchange=()=>{d.selectedTagId=S.value?Number(S.value):null,c(!1)},A.onchange=()=>{d.includeChildTags=A.checked,c(!1)},D.onchange=()=>{d.includeArchived=D.checked,c(!1)},w.oninput=()=>{d.search=w.value,window.clearTimeout(y),y=window.setTimeout(()=>{c(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{d.timePreset="all",d.customFrom="",d.customTo="",d.filterTerminalOnly=!0,d.search="",d.selectedTagId=null,d.includeChildTags=!0,d.includeArchived=!1,a.value="all",B.classList.add("hidden"),L.value="",g.value="",P.checked=!0,S.value="",A.checked=!0,D.checked=!1,w.value="",c(!1)},document.getElementById("attachForm").addEventListener("submit",h=>{h.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await c(!1)}catch(T){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("error",h=>{U("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",h.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",h=>{let T=h.reason instanceof Error?h.reason.message:String(h.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");U("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(h=>{t=h,K()},()=>{c(!0)},h=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=h)}),t||await c(!1)}catch(h){U("\u8FDE\u63A5 AgentBoard \u5931\u8D25",h.message||String(h))}})()}function $e(e){let t=new URLSearchParams;for(let[r,o]of Object.entries(e))o==null||o===""||(Array.isArray(o)?o.length>0&&t.set(r,o.join(",")):t.set(r,String(o)));let s=t.toString();return s?`?${s}`:""}async function W(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),r=await s.text(),o=r?JSON.parse(r):{};if(!s.ok)throw new Error(o.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return o}var le=class{mode="web";async connect(t,s){let r=()=>{let o=new EventSource("/api/events");o.addEventListener("board_changed",()=>s()),o.onerror=()=>{o.close(),window.setTimeout(r,3e3)}};r()}getSnapshot(t){return W(`/api/board${$e(t)}`)}getTask(t){return W(`/api/tasks/${t}`)}createTask(t){return W("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return W(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return W("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return W(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return W(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return W(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return W(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return W(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return W(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,s){return W(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s})})}cancelTask(t,s,r){return W(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:r})})}forceWake(t,s){return W(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return W(`/api/analytics/timeline${$e(t)}`)}inspectCommits(t){return W(`/api/tasks/${t}/commits`)}sendMessage(t,s,r){return W(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:r,content:s})})}ackMessages(t){return W(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return W("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return W(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return W(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,r,o){return W("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:r,description:o})})}deleteModel(t,s){return W(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s){return W("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s})})}listOrphanWorktrees(){return W("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return W("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return W("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return W(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return W(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return W(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return W(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return W(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};Te(new le);})();
