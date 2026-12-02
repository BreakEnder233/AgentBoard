(()=>{var he=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],Y={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},re={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},ye={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ne(e){return e?e.slice(0,10):""}function ee(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ae(e){let t=new Date(e),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0"),s=String(t.getHours()).padStart(2,"0"),p=String(t.getMinutes()).padStart(2,"0");return`${a}-${r} ${s}:${p}`}function se(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let a=Math.floor(t/60),r=t%60;if(a<60)return r>0?`${a}m ${r}s`:`${a}m`;let s=Math.floor(a/60),p=a%60;return p>0?`${s}h ${p}m`:`${s}h`}function pe(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${se(t)}`}function k(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function oe(e){let t=new Map,a=new Set(e.map(f=>f.id));for(let f of e){let b=f.parentId&&a.has(f.parentId)?f.parentId:null,$=t.get(b)||[];$.push(f),t.set(b,$)}for(let f of t.values())f.sort((b,$)=>b.sortOrder-$.sortOrder||b.id-$.id);let r=[],s=new Set,p=(f,b,$)=>{let g=t.get(f)||[];for(let S of g){if(s.has(S.id))continue;s.add(S.id);let E=$?`${$} / ${S.name}`:S.name;r.push({tag:S,depth:b,fullPath:E}),p(S.id,b+1,E)}};return p(null,0,""),r}function $e(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());t.fromUtc=r.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),t.toUtc=r.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e){if(!e||e.length===0)return null;let t=0,a=0,r=0,s=0;for(let b of e)b.status==="Done"?t++:b.status==="Cancelled"?a++:b.status==="Failed"?r++:s++;let p=e.length-a,f=p>0?Math.round(t*1e3/p)/10:0;return{totalCount:e.length,effectiveTotalCount:p,completedCount:t,cancelledCount:a,activeCount:s,failedCount:r,completionPercent:f}}function ce(e,t){if(!e||e.totalCount<=0)return"";let a=Math.max(0,Math.min(100,Math.round(e.completionPercent))),r=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,s=e.failedCount>0,p=r?"subtask-progress-fill is-done":s?"subtask-progress-fill is-warn":"subtask-progress-fill",f=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${a}%\uFF09`];e.activeCount>0&&f.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&f.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&f.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let b=f.join(" \xB7 "),$=s?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",g=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(b)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${p}" style="width:${a}%;"></span>
        </span>
        <span class="subtask-progress-text ${r?"is-done":""}">${n(g)} \xB7 ${a}%</span>
        ${$}
      </span>
    `;if(t==="detail"){let S=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&S.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&S.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&S.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(b)}">
        <div class="subtask-progress-head">
          <span>${S.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${r?"is-done":""}">${a}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${p}" style="width:${a}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(b)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(g)} ${$}</span>
        <strong class="subtask-progress-pct ${r?"is-done":""}">${a}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${p}" style="width:${a}%;"></div>
      </div>
    </div>
  `}function ke(e){let t=new Map;if(!e)return t;for(let a of e.recentCompleted||[])t.has(a.taskId)||t.set(a.taskId,a);for(let a of e.queued||[])t.set(a.taskId,a);for(let a of e.running||[])t.set(a.taskId,a);return t}function be(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Te(e){if(e.status==="Succeeded")return 100;if(e.status==="Queued")return 0;let t=e.totalStepCount||0,a=e.completedStepCount||0;if(t<=0)return e.status==="Running"?25:0;let r=e.status==="Running"&&a<t?a+.35:a;return Math.max(6,Math.min(100,Math.round(r/t*100)))}function ve(e,t){if(!e)return"";let a=new Date(e).getTime();if(!Number.isFinite(a))return"";let r=t?new Date(t).getTime():Date.now(),s=Math.max(0,(r-a)/1e3);return se(s)}function Ie(e,t){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=be(e);if(e.status==="Running"){let s=Te(e),p=e.totalStepCount||0,f=p>0?`\u6B65\u9AA4 ${Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,p)}/${p}`:"\u6267\u884C\u4E2D",b=ve(e.startedAtUtc),$=e.currentStepCommand||(e.filter?`filter: ${e.filter}`:`\u9884\u8BBE\uFF1A${e.verifyPreset}`),g=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${f}
\u5F53\u524D\u547D\u4EE4\uFF1A${$}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(f)}</strong></span>
          <span class="test-progress-meta">${s}%${b?` \xB7 ${n(b)}`:""}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${g}" style="width:${s}%;"></div>
        </div>
        <div class="test-progress-cmd">${n($)}</div>
      </div>
    `}if(e.status==="Queued"){let s=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",p=e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":e.filter?`filter: ${e.filter}`:`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${s}\uFF08${p}\uFF09`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(s)}</strong></span>
          <span class="test-progress-meta">${n(p)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let s=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",p=ve(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${n(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${n(r)}\u901A\u8FC7${n(s)}</span>
          <span class="test-progress-meta">${p?n(p):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${n(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${n(r)}\u5931\u8D25</span>
          <span class="test-progress-meta">${n(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${n(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Se(e){if(!e)return"";let t=be(e),a=Te(e),r=e.totalStepCount||e.steps?.length||0,s=e.completedStepCount||0,p=ve(e.startedAtUtc,e.completedAtUtc),f=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",b=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",$=(e.steps||[]).length>0?`
      <div class="test-step-list">
        ${e.steps.map((g,S)=>`
          <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
            <span>${g.succeeded?"\u2713":"\u2715"} [${S+1}] ${n(g.command)}</span>
            <span class="task-id">exit=${g.exitCode} \xB7 ${(g.durationMs/1e3).toFixed(1)}s</span>
          </div>
        `).join("")}
      </div>
    `:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(f)}\uFF09</h3>
        <span class="task-id">${n(e.runId)}${p?` \xB7 ${n(p)}`:""}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${n(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${n(e.filter)}</code>`:""}${r>0?` \xB7 \u6B65\u9AA4 ${s}/${r}`:""}</span>
          <strong class="test-progress-meta">${a}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${b}" style="width:${a}%;"></div>
        </div>
        ${e.currentStepCommand?`<div class="test-progress-cmd">\u5F53\u524D\uFF1A${n(e.currentStepCommand)}</div>`:""}
        ${e.summary?`<div class="task-id" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="task-id mono" style="margin-top:3px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${$}
      </div>
    </div>
  `}function we(e,t,a,r=[]){let{detail:s,sessionOpenHint:p,liveSessionState:f,waiterConnected:b,collabWaiterConnected:$,mergeWaiterConnected:g,pendingMergeRetry:S,isStaleSession:E}=e,d=s.task;document.getElementById("detailId").textContent=`#${d.id}`;let i=document.getElementById("detailStatus");i.textContent=Y[d.status]||d.status,i.className=`status-badge st-${d.status}`,document.getElementById("detailTitle").textContent=d.title;let I=[];["Done","Cancelled"].includes(d.status)||I.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&I.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Waiting"&&I.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&I.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&I.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&I.push(`<button class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&I.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(d.status==="Failed"||d.status==="Cancelled")&&I.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),I.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let c=(s.subtasks?.length||0)>0;d.isArchived?(I.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),c&&I.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="\u540C\u65F6\u53D6\u6D88\u5F52\u6863\u672C\u5DE5\u5355\u53CA\u5168\u90E8\u5B50\u5DE5\u5355\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${s.subtasks.length})</button>`)):(I.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>'),c&&I.push(`<button class="btn btn-sm" id="actArchiveTree" title="\u540C\u65F6\u5F52\u6863\u672C\u5DE5\u5355\u3001\u5168\u90E8\u5B50\u5DE5\u5355\u53CA\u5176\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${s.subtasks.length})</button>`));let C=[];d.isArchived&&C.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${ee(d.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),S&&C.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\uFF08\u8FD0\u884C waitMergeCommand \u540E\u5C06\u76F4\u63A5\u5728\u539F\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u4FEE\u590D\uFF0C\u907F\u514D\u65B0\u5F00 Fix \u4F1A\u8BDD\uFF09\u3002</div>');let D=r.filter(o=>o.hasOverlapWarning&&o.lastTaskId===d.id);for(let o of D)C.push(`<div class="banner banner-err">\u26A0 ${n(o.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${o.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);E&&C.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),s.unreadMessageCount>0&&!$&&C.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${s.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let u=s.tags?.length?s.tags.map(o=>`<span class="tag tag-custom" style="border-color:${n(o.color)};color:${n(o.color)};">${n(o.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',B=s.parentTask?`<button class="link-chip" data-jump-task="${s.parentTask.id}">\u2191 #${s.parentTask.id} [${n(Y[s.parentTask.status]||s.parentTask.status)}] ${n(s.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',R=s.subtaskProgress||le(s.subtasks||[]),P=ce(R,"detail"),U=s.subtasks?.length?s.subtasks.map(o=>`
        <div class="subtask-row" data-jump-task="${o.id}">
          <span class="status-badge st-${n(o.status)}">${n(Y[o.status]||o.status)}</span>
          <strong>#${o.id}</strong>
          <span>${n(o.title)}</span>
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(ne(o.mergedCommitHash))}</span>`:""}
          ${!o.mergedCommitHash&&o.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(ne(o.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',w=Re(s.stageSpans||[]),V=s.prerequisites.length?s.prerequisites.map(o=>`
        <div class="subtask-row" data-jump-task="${o.taskId}">
          <span class="status-badge st-${n(o.status)}">${n(Y[o.status]||o.status)}</span>
          <strong>#${o.taskId}</strong> ${n(o.title)}
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(ne(o.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',F=s.dependents.length?s.dependents.map(o=>`<button class="link-chip" data-jump-task="${o.id}">#${o.id} ${n(o.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',W=(s.messages||[]).length>0?s.messages.map(o=>{let _=o.senderRole==="User"?"\u7528\u6237":o.fromTaskId?`\u5DE5\u5355 #${o.fromTaskId}`:o.senderRole,l=o.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':o.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${o.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(_)}</strong> \xB7 <span class="tag">${n(ye[o.kind]||o.kind)}</span> ${l}</span>
              <span class="task-id">${ee(o.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(o.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',X=d.status!=="Done"&&d.status!=="Cancelled"?`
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
  `:"",z=s.events.slice().reverse().map(o=>`
    <div class="event-item">
      <div class="event-time">${ee(o.createdAtUtc)} \xB7 ${n(o.kind)}</div>
      <div>${n(o.message)}</div>
      ${o.detail?`<pre class="event-detail">${n(o.detail)}</pre>`:""}
    </div>
  `).join(""),Z=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(o=>`#${o}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(pe(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${$?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${n(d.waitReason)}`:""}
      </div>
    `:"",G=d.scheduledTaskId?r.find(o=>o.id===d.scheduledTaskId):null,O=d.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(G?`${G.name} (#${G.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span></div>`:"",m=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${g?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",y=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),v=y.length>1?`<div class="task-id" style="margin-top:4px;">\u5171\u5173\u8054 ${y.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5904\u7406\uFF09\uFF1A${y.map(o=>`<code>${n(o)}</code>`).join("\u3001")}</div>`:"",L=Se(e.latestTestRun);document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${I.join("")}</div>
    ${C.join("")}
    ${L}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${u}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${B}</div>
        ${O}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(d.adapterName)} / <strong>${n(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${b?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${m}
        ${Z}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(d.sessionTitle||"-")}${f?` [${n(f)}]`:""}<br/>
          ${p?`${n(p)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${v}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(d.branchName||"-")}<br/>${n(d.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${d.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(d.mergedCommitHash)}`:d.deliveredBranchHash?`\u5206\u652F\uFF1A${n(d.deliveredBranchHash)}`:"-"}
        </div>
        ${d.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(d.planSummary)}${d.planDocPath?`
${n(d.planDocPath)}`:""}</div>`:""}
        ${d.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(d.completionSummary)}</div>`:""}
        ${d.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(d.lastError)}</div>`:""}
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
        ${(s.messages||[]).some(o=>!o.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
      </div>
      <div class="msg-list">${W}</div>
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
      ${P}
      <div class="stack-sm">${U}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${V}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${F}</div>
    </div>

    ${X}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${s.events.length} \u6761\uFF09</h3>
      <div>${z}</div>
    </div>
  `,Fe(d,p,t,a),document.getElementById("detailDrawer").classList.remove("hidden")}function Re(e){if(!e||e.length===0)return"";let t=Date.now(),a=e.map(f=>{let b=new Date(f.startedAtUtc).getTime(),$=f.endedAtUtc?new Date(f.endedAtUtc).getTime():t;return{span:f,sec:Math.max(.5,($-b)/1e3)}}),r=a.reduce((f,b)=>f+b.sec,0)||1,s=a.map(({span:f,sec:b})=>{let $=b/r*100,g=re[f.status]||"#64748b",S=`${Y[f.status]||f.status}\uFF08\u7B2C${f.attempt}\u6B21\uFF09\uFF1A${se(b)}`;return`<div style="width:${$.toFixed(2)}%;background:${g};height:100%;" title="${n(S)}"></div>`}).join(""),p=a.map(({span:f,sec:b})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${re[f.status]||"#64748b"};"></i>${n(Y[f.status]||f.status)} #${f.attempt}</span>
      <span class="task-id">${ee(f.startedAtUtc)} \u2192 ${f.endedAtUtc?ee(f.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${se(b)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${se(r)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${s}</div>
      <div class="span-list">${p}</div>
    </div>
  `}function De(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',a=e.commits.length>0?e.commits.map(r=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(r.shortHash)}</span>
          <span>${n(r.subject)}</span>
          <span class="task-id">${n(r.author)} \xB7 ${ee(r.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${a}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Fe(e,t,a,r){let s=(g,S)=>{let E=document.getElementById(g);E&&(E.onclick=()=>{S().catch(d=>k(d.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>r.onEditTask(e));let f=document.getElementById("actCreateSub");f&&(f.onclick=()=>r.onCreateSubtask(e.id));let b=document.getElementById("copySessionBtn");b&&(b.onclick=()=>{navigator.clipboard.writeText(t),k("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(g=>{g.onclick=()=>r.onSelectTask(Number(g.dataset.jumpTask))}),s("actPublish",async()=>{await a.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await r.onRefresh()}),s("actForceWake",async()=>{await a.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await r.onRefresh()}),s("actSwitchNew",async()=>{await a.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await r.onRefresh()}),s("actApprove",async()=>{await a.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await r.onRefresh()}),s("actMerge",async()=>{await a.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await r.onRefresh()}),s("actComplete",async()=>{await a.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await r.onRefresh()}),s("actRetry",async()=>{await a.retryTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await r.onRefresh()}),s("actArchive",async()=>{let g=await a.archiveTask(e.id,!0,!1);k(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),s("actArchiveTree",async()=>{let g=await a.archiveTask(e.id,!0,!0);k(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),s("actUnarchive",async()=>{let g=await a.archiveTask(e.id,!1,!1);k(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),s("actUnarchiveTree",async()=>{let g=await a.archiveTask(e.id,!1,!0);k(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),s("actCancel",async()=>{let g=document.getElementById("cancelPolicy").value,S=document.getElementById("cancelCleanWt").checked;await a.cancelTask(e.id,g,S),k(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await r.onRefresh()}),s("actInspectCommits",async()=>{let g=document.getElementById("commitInspectArea");g.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let S=await a.inspectCommits(e.id);g.innerHTML=De(S)}),s("actAckMsgs",async()=>{await a.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await r.onRefresh()});let $=document.getElementById("sendMsgForm");$&&($.onsubmit=g=>{g.preventDefault(),(async()=>{try{let S=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),d=E.value.trim();if(!d)return;await a.sendMessage(e.id,d,S),E.value="",k("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await r.onRefresh()}catch(S){k(`\u53D1\u9001\u5931\u8D25\uFF1A${S.message}`)}})()})}function Me(e,t){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),s=document.getElementById("maintModelList"),p=document.getElementById("maintModelForm"),f=document.getElementById("maintModelId"),b=document.getElementById("maintModelName"),$=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),S=document.getElementById("scanWorktreesBtn"),E=document.getElementById("cleanAllWorktreesBtn"),d=document.getElementById("cleanDeleteBranches"),i=null,I=[],c=()=>{if(!i)return;let u=r.value||i.config.defaultAdapter||"antigravity",B=i.modelsByAdapter?.[u]||[];s.innerHTML=B.length>0?B.map(R=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(R.displayName)}</strong>
              <span class="tag mono">${n(R.modelId)}</span>
              <span class="tag">${n(R.source)}</span>
              ${R.description?`<span class="task-id">${n(R.description)}</span>`:""}
            </div>
            ${R.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(R.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',s.querySelectorAll("[data-del-model]").forEach(R=>{R.onclick=()=>{let P=R.dataset.delModel;(async()=>{try{await e.deleteModel(u,P),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${P}`),await t()}catch(U){k(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},C=()=>{if(I.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}g.innerHTML=I.map((u,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(u.worktreePath)}</div>
          <div class="task-id">${n(u.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(u.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">\u6E05\u7406</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(u=>{u.onclick=()=>{let B=I[Number(u.dataset.cleanIdx)];B&&(async()=>{try{let R=await e.cleanupOrphanWorktrees([B.worktreePath],d.checked);k(`\u5DF2\u6E05\u7406 ${R.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await D()}catch(R){k(`\u6E05\u7406\u5931\u8D25\uFF1A${R.message}`)}})()}})},D=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{I=await e.listOrphanWorktrees(),C()}catch(u){g.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(u.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>a.classList.add("hidden"),r.onchange=c,S.onclick=()=>{D()},E.onclick=()=>{(async()=>{try{let u=await e.cleanupOrphanWorktrees([],d.checked);k(`\u5171\u6E05\u7406 ${u.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await D()}catch(u){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${u.message}`)}})()},p.addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let B=r.value||i?.config.defaultAdapter||"antigravity";await e.saveModel(B,f.value.trim(),b.value.trim(),$.value.trim()),p.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(B){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${B.message}`)}})()}),{open(u){i=u,r.innerHTML=u.adapters.map(B=>`<option value="${n(B.name)}" ${B.name===u.config.defaultAdapter?"selected":""}>${n(B.name)}</option>`).join(""),c(),a.classList.remove("hidden"),D()},refresh(u){i=u,a.classList.contains("hidden")||c()}}}function Ee(e,t,a){let r=document.getElementById("scheduleModal"),s=document.getElementById("scheduleList"),p=document.getElementById("scheduleForm"),f=document.getElementById("scheduleFormTitle"),b=document.getElementById("schName"),$=document.getElementById("schKind"),g=document.getElementById("schIntervalWrap"),S=document.getElementById("schCronWrap"),E=document.getElementById("schIntervalMinutes"),d=document.getElementById("schCronExpr"),i=document.getElementById("schCronPreset"),I=document.getElementById("schTitleTemplate"),c=document.getElementById("schDesc"),C=document.getElementById("schPriority"),D=document.getElementById("schMode"),u=document.getElementById("schAutoMerge"),B=document.getElementById("schAdapter"),R=document.getElementById("schModel"),P=document.getElementById("schPreset"),U=document.getElementById("schTagPicker"),w=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),F=null,W=null,J=new Set,X=()=>{let v=$.value==="Cron";g.classList.toggle("hidden",v),S.classList.toggle("hidden",!v)},z=(v,L)=>{if(!F)return;let o=F.modelsByAdapter?.[v]||[],_=o.map(l=>`<option value="${n(l.modelId)}">${n(l.displayName)} (${n(l.modelId)})</option>`);L&&!o.some(l=>l.modelId===L)&&_.unshift(`<option value="${n(L)}">${n(L)}</option>`),R.innerHTML=_.join("")||'<option value="pro">pro</option>',L?R.value=L:F.config.defaultModel&&o.some(l=>l.modelId===F.config.defaultModel)&&(R.value=F.config.defaultModel)},Z=(v,L,o)=>{if(!F)return;let _=[...new Set([F.config.defaultAdapter,...F.adapters.map(T=>T.name)])];B.innerHTML=_.map(T=>`<option value="${n(T)}">${n(T)}</option>`).join("");let l=v||F.config.defaultAdapter||"antigravity";B.value=l,z(l,L);let h=[...new Set(["default",...F.config.verifyPresets||[],"skip"])];P.innerHTML=h.map(T=>`<option value="${n(T)}">${T==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":T==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(T)}</option>`).join(""),P.value=o||"default";let x=oe(F.snapshot.tags||[]);if(x.length===0){U.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}U.innerHTML=x.map(({tag:T,depth:A})=>`
      <label class="picker-row" style="padding-left:${A*14+4}px;">
        <input type="checkbox" data-sch-tag="${T.id}" ${J.has(T.id)?"checked":""} />
        <span class="color-dot" style="background:${n(T.color)};"></span>
        <span class="picker-text">${n(T.name)}</span>
      </label>
    `).join(""),U.querySelectorAll("[data-sch-tag]").forEach(T=>{T.onchange=()=>{let A=Number(T.dataset.schTag);T.checked?J.add(A):J.delete(A)}})},G=()=>{W=null,J=new Set,f.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",p.reset(),$.value="Interval",E.value="60",d.value="0 9 * * *",i.value="",C.value="50",D.value="AutoImplement",u.value=F?.config.autoMergeByDefault===!1?"false":"true",w.checked=!0,V.checked=!0,X(),Z()},O=v=>{W=v.id,J=new Set(v.tagIds||[]),f.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${v.id}\uFF1A${v.name}`,b.value=v.name,$.value=v.scheduleKind,E.value=String(v.intervalMinutes||60),d.value=v.cronExpression||"0 9 * * *",i.value="",I.value=v.taskTitleTemplate,c.value=v.taskDescription||"",C.value=String(v.priority),D.value=v.executionMode,u.value=v.autoMerge?"true":"false",w.checked=v.enabled,V.checked=v.publishImmediately,X(),Z(v.adapterName,v.model,v.verifyPreset)},m=v=>{if(v.scheduleKind==="Cron")return`Cron: ${v.cronExpression||"-"}`;let L=v.intervalMinutes;return L%1440===0?`\u6BCF ${L/1440} \u5929`:L%60===0?`\u6BCF ${L/60} \u5C0F\u65F6`:`\u6BCF ${L} \u5206\u949F`},y=()=>{if(!F)return;let v=F.snapshot.scheduledTasks||[];if(v.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}s.innerHTML=v.map(o=>{let _=o.lastTaskStatus?Y[o.lastTaskStatus]||o.lastTaskStatus:"\u5DF2\u79FB\u9664",l=!!(o.lastTaskId&&o.lastTaskStatus&&!["Done","Cancelled"].includes(o.lastTaskStatus)),h=o.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${o.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${o.lastTaskId} [${n(_)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',x=o.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(o.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${o.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${o.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${o.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${o.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${o.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(o.name)}</strong>
              <span class="tag ${o.enabled?"tag-hash":""}">${o.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(m(o))}</span>
              ${l?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${o.id} \xB7 \u7D2F\u8BA1 ${o.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(o.taskTitleTemplate)} \xB7 ${n(o.model)} \xB7 P${o.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${o.enabled?n(ee(o.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${o.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(ee(o.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${h}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${o.id}" data-next-enabled="${o.enabled?"false":"true"}">${o.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${o.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${o.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${o.id}">\u5220\u9664</button>
            </div>
          </div>
          ${x}
        </div>
      `}).join("");let L=new Map(v.map(o=>[o.id,o]));s.querySelectorAll("[data-jump-sch-task]").forEach(o=>{o.onclick=()=>{r.classList.add("hidden"),a(Number(o.dataset.jumpSchTask))}}),s.querySelectorAll("[data-toggle-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.toggleSch),l=o.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(_,l),k(l?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(h){k(`\u5207\u6362\u5931\u8D25\uFF1A${h.message}`)}})()}}),s.querySelectorAll("[data-trigger-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.triggerSch);(async()=>{try{let l=await e.triggerScheduleNow(_);k(l.message||(l.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(l){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-clear-sch-warn]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(_),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(l){k(`\u6D88\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-edit-sch]").forEach(o=>{o.onclick=()=>{let _=L.get(Number(o.dataset.editSch));_&&O(_)}}),s.querySelectorAll("[data-del-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.delSch);(async()=>{try{await e.deleteSchedule(_),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),W===_&&G(),await t()}catch(l){k(`\u5220\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}})};return $.onchange=X,B.onchange=()=>z(B.value),i.onchange=()=>{i.value&&(d.value=i.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>r.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>G(),p.addEventListener("submit",v=>{v.preventDefault(),(async()=>{try{let L={name:b.value.trim(),enabled:w.checked,scheduleKind:$.value,intervalMinutes:Number(E.value)||60,cronExpression:$.value==="Cron"?d.value.trim():null,taskTitleTemplate:I.value.trim(),taskDescription:c.value.trim(),priority:Number(C.value)||50,executionMode:D.value,autoMerge:u.value==="true",adapterName:B.value,model:R.value,verifyPreset:P.value,tagIds:[...J],publishImmediately:V.checked};W!==null?(await e.updateSchedule(W,L),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(L),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),G(),await t()}catch(L){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${L.message}`)}})()}),{open(v){F=v,G(),y(),r.classList.remove("hidden")},refresh(v){F=v,r.classList.contains("hidden")||y()}}}function Be(e,t){let a=document.getElementById("tagModal"),r=document.getElementById("tagTreeList"),s=document.getElementById("tagForm"),p=document.getElementById("tagFormTitle"),f=document.getElementById("tagName"),b=document.getElementById("tagParent"),$=document.getElementById("tagColor"),g=document.getElementById("tagDesc"),S=document.getElementById("tagDefaultModel"),E=document.getElementById("tagDefaultPreset"),d=document.getElementById("tagPromptHint"),i=document.getElementById("tagSortOrder"),I=document.getElementById("tagDeletePolicy"),c=null,C=null,D=P=>{if(!c)return;let U=oe(c.snapshot.tags||[]);b.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(W=>W.tag.id!==P).map(W=>`<option value="${W.tag.id}">${"\u3000".repeat(W.depth)}${n(W.tag.name)}</option>`)].join("");let w=c.config.defaultAdapter||"antigravity",V=c.modelsByAdapter?.[w]||[];S.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...V.map(W=>`<option value="${n(W.modelId)}">${n(W.displayName)} (${n(W.modelId)})</option>`)].join("");let F=[...new Set(["default",...c.config.verifyPresets||[],"skip"])];E.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...F.map(W=>`<option value="${n(W)}">${W==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":W==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(W)}</option>`)].join("")},u=(P=null)=>{C=null,p.textContent=P?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${P}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",s.reset(),$.value="#4f8cff",i.value="0",D(null),b.value=P?String(P):""},B=P=>{C=P.id,p.textContent=`\u7F16\u8F91\u6807\u7B7E #${P.id}\uFF1A${P.name}`,D(P.id),f.value=P.name,b.value=P.parentId?String(P.parentId):"",$.value=P.color||"#4f8cff",g.value=P.description||"",S.value=P.defaultModel||"",E.value=P.defaultVerifyPreset||"",d.value=P.promptHint||"",i.value=String(P.sortOrder||0)},R=()=>{if(!c)return;let P=oe(c.snapshot.tags||[]);if(P.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}r.innerHTML=P.map(({tag:w,depth:V})=>`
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
    `).join("");let U=new Map((c.snapshot.tags||[]).map(w=>[w.id,w]));r.querySelectorAll("[data-add-child]").forEach(w=>{w.onclick=()=>u(Number(w.dataset.addChild))}),r.querySelectorAll("[data-edit-tag]").forEach(w=>{w.onclick=()=>{let V=U.get(Number(w.dataset.editTag));V&&B(V)}}),r.querySelectorAll("[data-del-tag]").forEach(w=>{w.onclick=()=>{let V=Number(w.dataset.delTag);(async()=>{try{await e.deleteTag(V,I.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),C===V&&u(),await t()}catch(F){k(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>u(),s.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let U=b.value?Number(b.value):null,w={name:f.value.trim(),color:$.value||"#4f8cff",description:g.value.trim(),sortOrder:Number(i.value)||0};C!==null?(U!==null?w.parentId=U:w.clearParentId=!0,S.value?w.defaultModel=S.value:w.clearDefaultModel=!0,E.value?w.defaultVerifyPreset=E.value:w.clearDefaultVerifyPreset=!0,d.value.trim()?w.promptHint=d.value.trim():w.clearPromptHint=!0,await e.updateTag(C,w),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(w.parentId=U),S.value&&(w.defaultModel=S.value),E.value&&(w.defaultVerifyPreset=E.value),d.value.trim()&&(w.promptHint=d.value.trim()),await e.createTag(w),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),u(),await t()}catch(U){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(P){c=P,u(),R(),a.classList.remove("hidden")},refresh(P){c=P,a.classList.contains("hidden")||R()}}}function Pe(e,t){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),s=document.getElementById("taskForm"),p=document.getElementById("inTitle"),f=document.getElementById("inDesc"),b=document.getElementById("inPriority"),$=document.getElementById("inMode"),g=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),E=document.getElementById("inAdapter"),d=document.getElementById("inModelSelect"),i=document.getElementById("customModelWrap"),I=document.getElementById("inCustomModel"),c=document.getElementById("inSaveCustomModel"),C=document.getElementById("inPreset"),D=document.getElementById("publishFieldWrap"),u=document.getElementById("inPublish"),B=document.getElementById("tagPicker"),R=document.getElementById("depSearchInput"),P=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),w=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),F=null,W=null,J=new Set,X=new Set,z=!1,Z=!1,G=(l,h)=>{if(!F)return;let x=F.modelsByAdapter?.[l]||[],T=x.some(N=>N.modelId.toLowerCase()===h.toLowerCase()),A=x.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`).join("");if(d.innerHTML=`${A}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,T){let N=x.find(j=>j.modelId.toLowerCase()===h.toLowerCase());d.value=N.modelId,i.classList.add("hidden"),I.value=""}else h?(d.value="__custom__",i.classList.remove("hidden"),I.value=h):x.length>0&&(d.value=x[0].modelId,i.classList.add("hidden"))},O=()=>{if(!F)return;let l=oe(F.snapshot.tags||[]);if(l.length===0){B.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}B.innerHTML=l.map(({tag:h,depth:x})=>{let T=X.has(h.id)?"checked":"",A=[h.defaultModel?`\u6A21\u578B:${h.defaultModel}`:"",h.defaultVerifyPreset?`\u9A8C\u8BC1:${h.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${x*14+4}px;">
          <input type="checkbox" value="${h.id}" ${T} />
          <span class="color-dot" style="background:${n(h.color)};"></span>
          <span>${n(h.name)}</span>
          ${A?`<span class="task-id">(${n(A)})</span>`:""}
        </label>
      `}).join(""),B.querySelectorAll('input[type="checkbox"]').forEach(h=>{h.onchange=()=>{let x=Number(h.value);h.checked?X.add(x):X.delete(x),!W&&F&&m(F.snapshot.tags)}})},m=l=>{let h=new Map(l.map(A=>[A.id,A])),x=null,T=null;for(let A of X){let N=A,j=new Set;for(;N&&!j.has(N);){j.add(N);let M=h.get(N);if(!M)break;!x&&M.defaultModel&&(x=M.defaultModel),!T&&M.defaultVerifyPreset&&(T=M.defaultVerifyPreset),N=M.parentId}}!z&&x&&G(E.value,x),!Z&&T&&(C.value=T)},y=()=>{if(!F)return;let l=F.snapshot.tasks,h=new Map((F.snapshot.tags||[]).map(M=>[M.id,M])),x=new Map(l.map(M=>[M.id,M])),T=R.value.trim().toLowerCase(),A=P.checked,N=W?.id??-1;J.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...J].map(M=>{let H=x.get(M),Q=H?`#${H.id} ${H.title}`:`#${M}`;return`<span class="chip">#${M} ${n(H?H.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${M}" title="${n(Q)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(M=>{M.onclick=()=>{J.delete(Number(M.dataset.removeDep)),y()}}));let j=l.filter(M=>M.id!==N&&M.status!=="Cancelled").filter(M=>A||M.status!=="Done"||J.has(M.id)).filter(M=>{if(!T)return!0;let H=T.startsWith("#")?T.slice(1):T,Q=(M.tagIds||[]).map(te=>h.get(te)?.name||"").join(" ").toLowerCase();return String(M.id).includes(H)||M.title.toLowerCase().includes(T)||(Y[M.status]||M.status).toLowerCase().includes(T)||Q.includes(T)}).sort((M,H)=>{let Q=M.status==="Done"?1:0,te=H.status==="Done"?1:0;return Q!==te?Q-te:H.id-M.id});w.innerHTML=j.length>0?j.slice(0,80).map(M=>{let H=J.has(M.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${M.id}" ${H} />
              <span class="status-badge st-${n(M.status)}">${n(Y[M.status]||M.status)}</span>
              <span class="task-id">#${M.id}</span>
              <span class="picker-text">${n(M.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',w.querySelectorAll('input[type="checkbox"]').forEach(M=>{M.onchange=()=>{let H=Number(M.value);M.checked?J.add(H):J.delete(H),y()}})};E.onchange=()=>{let l=d.value==="__custom__"?I.value.trim():d.value;G(E.value,l)},d.onchange=()=>{z=!0,d.value==="__custom__"?(i.classList.remove("hidden"),I.focus()):i.classList.add("hidden")},C.onchange=()=>{Z=!0},R.oninput=y,P.onchange=y;let v=(l,h,x,T,A,N)=>{F=l,E.innerHTML=l.adapters.map(H=>`<option value="${n(H.name)}">${n(H.name)} (${H.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),E.value=T;let j=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];C.innerHTML=j.map(H=>`<option value="${n(H)}">${H==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":H==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(H)}</option>`).join(""),C.value=j.includes(N)?N:"default";let M=l.snapshot.tasks.filter(H=>H.id!==h&&H.status!=="Cancelled");S.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...M.map(H=>`<option value="${H.id}">#${H.id} [${n(Y[H.status]||H.status)}] ${n(H.title)}</option>`)].join(""),S.value=x?String(x):"",G(T,A),R.value="",P.checked=!1,c.checked=!1,O(),y()},L=(l,h=null)=>{W=null,z=!1,Z=!1,J=new Set,X=new Set,r.textContent=h?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${h}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",V.textContent="\u521B\u5EFA\u5DE5\u5355",D.classList.remove("hidden"),s.reset(),b.value="50",$.value="AutoImplement",g.value=l.config.autoMergeByDefault?"true":"false",u.checked=!0,v(l,null,h,l.config.defaultAdapter||"antigravity",l.config.defaultModel||"pro","default"),a.classList.remove("hidden"),p.focus()},o=(l,h)=>{W=h,z=!0,Z=!0,J=new Set(h.dependencyIds||[]),X=new Set(h.tagIds||[]),r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${h.id}`,V.textContent="\u4FDD\u5B58\u4FEE\u6539",D.classList.add("hidden"),p.value=h.title,f.value=h.description,b.value=String(h.priority),$.value=h.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",g.value=h.autoMerge?"true":"false",v(l,h.id,h.parentTaskId??null,h.adapterName,h.model,h.verifyPreset),a.classList.remove("hidden")},_=()=>{a.classList.add("hidden"),W=null};return document.getElementById("closeTaskModalBtn").onclick=_,document.getElementById("cancelTaskModalBtn").onclick=_,s.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let h=E.value,x=d.value==="__custom__",T=x?I.value.trim():d.value;if(!T){k("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}x&&c.checked&&await e.saveModel(h,T,T,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let A=S.value,N=A?Number(A):void 0,j={title:p.value.trim(),description:f.value.trim(),priority:Number(b.value),executionMode:$.value,autoMerge:g.value==="true",adapterName:h,model:T,verifyPreset:C.value,dependencyIds:[...J],tagIds:[...X]};if(W)N?j.parentTaskId=N:j.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(W.status)||delete j.dependencyIds,await e.updateTask(W.id,j),k(`\u5DE5\u5355 #${W.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{N&&(j.parentTaskId=N),j.publishImmediately=u.checked;let M=await e.createTask(j);k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${M.id}`)}_(),await t()}catch(h){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${h.message}`)}})()}),{openCreate:L,openEdit:o,close:_}}function Ce(e,t,a,r,s){let{snapshot:p}=a,f=new Map(p.tags.map(i=>[i.id,i])),b=new Map((p.scheduledTasks||[]).map(i=>[i.id,i])),$=new Map;for(let i of p.scheduledTasks||[])if(i.hasOverlapWarning&&i.lastTaskId){let I=$.get(i.lastTaskId)||[];I.push(i),$.set(i.lastTaskId,I)}let g=new Set(p.staleSessionTaskIds||[]),S=p.unreadMessageCounts||{},E=Oe(p.tasks,p.subtaskProgressByTaskId),d=ke(a.testQueue);t.innerHTML=[`<button class="tab-btn ${r==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${p.tasks.length})</button>`,...he.map(i=>{let I=p.tasks.filter(c=>i.statuses.includes(c.status)).length;return`<button class="tab-btn ${r===i.key?"active":""}" data-tab="${i.key}">${n(i.title)} (${I})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(i=>{i.onclick=()=>s.onMobileTabChange(i.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=he.map(i=>{let I=p.tasks.filter(D=>i.statuses.includes(D.status)),c=r!=="all"&&r!==i.key?"mobile-hidden":"",C=I.map(D=>Ne(D,a,f,b,$,g,S,E,d)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${c}">
        <div class="column-header">
          <span>${n(i.title)}</span>
          <span class="column-count">${I.length}</span>
        </div>
        <div class="column-list">${C}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(i=>{i.onclick=()=>s.onSelectTask(Number(i.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(i=>{i.onclick=I=>{I.stopPropagation(),s.onForceWake(Number(i.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(i=>{i.onclick=I=>{I.stopPropagation(),s.onArchiveTask(Number(i.dataset.taskId),i.dataset.nextArchived==="true")}})}function Oe(e,t){let a=new Map;if(t){for(let[s,p]of Object.entries(t)){let f=Number(s);Number.isFinite(f)&&p&&p.totalCount>0&&a.set(f,p)}return a}let r=new Map;for(let s of e){if(!s.parentTaskId)continue;let p=r.get(s.parentTaskId)||[];p.push(s),r.set(s.parentTaskId,p)}for(let[s,p]of r.entries()){let f=le(p);f&&a.set(s,f)}return a}function Ne(e,t,a,r,s,p,f,b,$){let g=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&g.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let u=r.get(e.scheduledTaskId),B=u?`\u23F1 ${u.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;g.push(`<span class="tag tag-schedule">${n(B)}</span>`)}for(let u of e.tagIds||[]){let B=a.get(u);B&&g.push(`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`)}if(e.executionMode==="PlanOnly"&&g.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&g.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(g.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&g.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let u=(t.connectedWaiterTaskIds||[]).includes(e.id);g.push(`<span class="tag ${u?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${u?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let u=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),B=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(R=>`#${R}`).join(","):"\u4FE1\u7BB1";g.push(`<span class="tag tag-wait">\u7B49 ${B} \xB7 ${n(pe(e.waitTimeoutAtUtc))}</span>`),g.push(`<span class="tag ${u?"tag-hash":"tag-warn"}">${u?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let u=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);g.push(`<span class="tag ${u?"tag-hash":""}">${u?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&g.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&g.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(u=>`#${u}`).join(",")}</span>`),e.mergedCommitHash?g.push(`<span class="tag tag-hash">${n(ne(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&g.push(`<span class="tag tag-branch">\u5206\u652F@${n(ne(e.deliveredBranchHash))}</span>`);let S=f[String(e.id)]||0;S>0&&g.push(`<span class="tag tag-msg">\u2709 ${S} \u672A\u8BFB</span>`);let E=s.get(e.id)||[];for(let u of E)g.push(`<span class="tag tag-err" title="${n(u.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(u.name)} (\u8DF3${u.skippedCount}\u6B21)</span>`);p.has(e.id)&&g.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&g.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let d=[];e.status==="Waiting"&&d.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let i=d.length>0?`<div class="action-bar" style="margin-top:6px;">${d.join("")}</div>`:"",I=E.length>0?"card-schedule-warn":"",c=e.isArchived?"card-archived":"",C=ce(b.get(e.id),"card"),D=Ie($.get(e.id),e.status);return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${I} ${c}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(Y[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${C}
      ${D}
      <div class="card-meta">${g.join("")}</div>
      ${i}
    </article>
  `}var fe=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)",color:"#4f8cff",strokeWidth:2.2,fillArea:"rgba(79,140,255,0.16)",swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a855f7",strokeWidth:2.2,fillArea:"rgba(168,85,247,0.14)",swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:2,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:2,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f5b642",strokeWidth:1.9,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],de=new Set,me=null;function xe(e,t,a,r){me&&(me.disconnect(),me=null),e.className="timeline-page";let s=new Map(a.map(c=>[c.id,c])),p=new Date(t.windowStartUtc).getTime(),f=Math.max(p+6e4,new Date(t.windowEndUtc).getTime()),b=f-p,$=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u5CF0\u503C\u6D4B\u8BD5\u5E76\u53D1",value:`${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??2}`,accent:"#a855f7"},{label:"\u5E73\u5747\u6D4B\u8BD5\u5E76\u53D1",value:String(t.averageTestConcurrency??0),accent:"#c084fc"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(c=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(c.status)).map(c=>({label:`${Y[c.status]||c.status} \u5E73\u5747\u8017\u65F6`,value:`${se(c.averageSeconds)} (${c.spanCount}\u6B21)`,accent:re[c.status]||"var(--text-muted)"}))],g=Date.now(),S=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(c=>{let C=c.tagIds.map(u=>{let B=s.get(u);return B?`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`:""}).join(""),D=c.spans.map(u=>{let B=Math.max(p,new Date(u.startedAtUtc).getTime()),R=Math.min(f,u.endedAtUtc?new Date(u.endedAtUtc).getTime():g);if(R<=B)return"";let P=(B-p)/b*100,U=Math.max(.5,(R-B)/b*100),w=re[u.status]||"#64748b",V=Math.max(0,(R-B)/1e3),F=`${Y[u.status]||u.status}\uFF08\u7B2C ${u.attempt} \u6B21\uFF09
${ee(u.startedAtUtc)} ~ ${u.endedAtUtc?ee(u.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${se(V)}${u.note?`
\u8BF4\u660E\uFF1A${u.note}`:""}`;return`<div class="gantt-seg" style="left:${P.toFixed(3)}%;width:${U.toFixed(3)}%;background:${w};" title="${n(F)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${c.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${c.taskId}</span>
                <span>${n(c.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(c.currentStatus)}">${n(Y[c.currentStatus]||c.currentStatus)}</span>
                <span class="task-id">${n(c.model)}</span>
                ${C}
              </div>
            </div>
            <div class="gantt-track">${D}</div>
          </div>
        `}).join(""),E=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(c=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${re[c]};"></i>
      ${n(Y[c])}
    </span>
  `).join(""),d=fe.map(c=>`
      <button type="button" class="legend-item legend-toggle ${de.has(c.key)?"is-hidden":""}" data-series-toggle="${c.key}" title="\u70B9\u51FB\u663E\u793A/\u9690\u85CF\u8BE5\u66F2\u7EBF">
        <i class="${c.swatchClass}" style="border-top-color:${c.color};"></i>
        <span>${n(c.label)}</span>
      </button>
    `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${$.map(c=>`
        <div class="kpi-card">
          <div class="kpi-label">${n(c.label)}</div>
          <div class="kpi-value" style="color:${c.accent};">${n(c.value)}</div>
        </div>
      `).join("")}
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <div>
          <h3>\u65F6\u95F4 - \u5E76\u884C\u5EA6\u8D8B\u52BF</h3>
          <span class="task-id">${ae(t.windowStartUtc)} \uFF5E ${ae(t.windowEndUtc)} \xB7 \u91CD\u53E0\u6570\u503C\u81EA\u52A8\u5206\u8F68\u9519\u4F4D\uFF0C\u70B9\u51FB\u56FE\u4F8B\u53EF\u5F00\u5173\u66F2\u7EBF</span>
        </div>
        <div class="legend-bar">
          ${d}
          <span class="legend-item"><i class="legend-dash"></i>\u5E76\u53D1\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap" id="concurrencyChartWrap"></div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u7518\u7279\u6761\uFF08\u70B9\u51FB\u5DE5\u5355\u67E5\u770B\u8BE6\u60C5\uFF09</h3>
        <div class="legend-bar">${E}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${ae(t.windowStartUtc)}</span>
          <span>${ae(new Date(p+b*.25).toISOString())}</span>
          <span>${ae(new Date(p+b*.5).toISOString())}</span>
          <span>${ae(new Date(p+b*.75).toISOString())}</span>
          <span>${ae(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${S}</div>
    </section>
  `;let i=e.querySelector("#concurrencyChartWrap"),I=()=>{if(!i)return;let c=Math.floor(i.clientWidth||e.clientWidth-52||920),C=Math.max(460,c);We(i,t,p,f,C)};if(e.querySelectorAll("[data-series-toggle]").forEach(c=>{c.onclick=()=>{let C=c.dataset.seriesToggle;de.has(C)?(de.delete(C),c.classList.remove("is-hidden")):(de.add(C),c.classList.add("is-hidden")),I()}}),I(),i&&typeof ResizeObserver<"u"){let c=Math.floor(i.clientWidth);me=new ResizeObserver(C=>{let D=Math.floor(C[0]?.contentRect.width||0);D>0&&Math.abs(D-c)>=8&&(c=D,I())}),me.observe(i)}e.querySelectorAll(".gantt-row").forEach(c=>{c.onclick=()=>r(Number(c.dataset.taskId))})}function We(e,t,a,r,s){let S=Math.max(120,s-40-18),E=164,d=Math.max(1,r-a),i=t.concurrencySeries||[],I=fe.filter(l=>!de.has(l.key)),c=i.reduce((l,h)=>Math.max(l,h.activeExecutionCount,h.activeTestCount??0,h.waitingCount,h.mergeQueuedCount,h.planReadyCount),0),C=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,c+1,2),D=l=>40+(l-a)/d*S,u=l=>16+E-l/C*E,B=E/C,R=Math.min(3.4,Math.max(2,B*.22)),P=18,U=16+E-1.5,w=i.map(l=>new Date(l.atUtc).getTime()),V=new Map;for(let l of I)V.set(l.key,new Array(i.length));for(let l=0;l<i.length;l++){let h=i[l],x=new Map;for(let T of I){let A=T.pick(h),N=x.get(A)||[];N.push(T),x.set(A,N)}for(let[T,A]of x.entries()){let N=u(T),j=A.length;for(let M=0;M<j;M++){let H=N;if(j>1)if(T===0)H=U-(j-1-M)*R;else{let Q=M-(j-1)/2;H=N+Q*R}else T===0&&(H=U);H=Math.max(P,Math.min(U,H)),V.get(A[M].key)[l]=H}}}let F=l=>{if(i.length===0)return"";let h=V.get(l.key);if(!h||h.length===0)return"";let x=`M ${D(w[0]).toFixed(1)} ${h[0].toFixed(1)}`;for(let T=1;T<i.length;T++){let A=h[T-1].toFixed(1),N=D(w[T]).toFixed(1),j=h[T].toFixed(1);x+=` L ${N} ${A} L ${N} ${j}`}return x},W=()=>{if(i.length===0||de.has("active"))return"";let l=`M ${D(w[0]).toFixed(1)} ${u(i[0].activeExecutionCount).toFixed(1)}`;for(let A=1;A<i.length;A++){let N=u(i[A-1].activeExecutionCount).toFixed(1),j=D(w[A]).toFixed(1),M=u(i[A].activeExecutionCount).toFixed(1);l+=` L ${j} ${N} L ${j} ${M}`}let h=D(w[i.length-1]).toFixed(1),x=D(w[0]).toFixed(1),T=(16+E).toFixed(1);return`${l} L ${h} ${T} L ${x} ${T} Z`},J=[],X=C>8?Math.ceil(C/5):1;for(let l=0;l<=C;l+=X){let h=u(l);J.push(`
      <line x1="40" y1="${h.toFixed(1)}" x2="${s-18}" y2="${h.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="32" y="${(h+3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${l}</text>
    `)}let z=s>=1400?9:s>=960?7:s>=620?5:3,Z=[];for(let l=0;l<z;l++){let h=z===1?0:l/(z-1),x=40+h*S,T=l===0?"start":l===z-1?"end":"middle",A=ae(new Date(a+h*d).toISOString());Z.push(`
      <line x1="${x.toFixed(1)}" y1="16" x2="${x.toFixed(1)}" y2="${(16+E).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="202" text-anchor="${T}" fill="#93a0b8" font-size="11">${A}</text>
    `)}let G=u(t.maxConcurrency),O=W(),m=I.map(l=>{let h=F(l);if(!h)return"";let x=l.dashArray?` stroke-dasharray="${l.dashArray}"`:"";return`<path d="${h}" fill="none" stroke="${l.color}" stroke-width="${l.strokeWidth}"${x} stroke-linejoin="round" stroke-linecap="round" />`}).join(""),y=I.map(l=>`<circle data-hover-dot="${l.key}" cx="0" cy="0" r="3.6" fill="${l.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`).join("");if(e.innerHTML=`
    <svg width="${s}" height="210" viewBox="0 0 ${s} 210" class="concurrency-svg">
      ${J.join("")}
      ${Z.join("")}
      <line x1="40" y1="${G.toFixed(1)}" x2="${s-18}" y2="${G.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${O?`<path d="${O}" fill="rgba(79,140,255,0.16)" />`:""}
      ${m}
      <line id="chartHoverLine" x1="0" y1="16" x2="0" y2="${(16+E).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${y}
      <rect id="chartHoverOverlay" x="40" y="16" width="${S}" height="${E}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `,i.length===0)return;let v=e.querySelector("#chartHoverOverlay"),L=e.querySelector("#chartHoverLine"),o=e.querySelector("#chartTooltip");if(!v||!L||!o)return;let _=()=>{L.style.display="none",o.classList.add("hidden"),e.querySelectorAll("[data-hover-dot]").forEach(l=>{l.style.display="none"})};v.onmouseleave=_,v.onmousemove=l=>{let h=v.getBoundingClientRect(),x=Math.max(0,Math.min(S,l.clientX-h.left)),T=a+x/S*d,A=0;for(let K=0;K<w.length&&w[K]<=T;K++)A=K;let N=i[A],j=40+x;L.setAttribute("x1",j.toFixed(1)),L.setAttribute("x2",j.toFixed(1)),L.style.display="";for(let K of I){let ie=e.querySelector(`[data-hover-dot="${K.key}"]`),ue=V.get(K.key);ie&&ue&&(ie.setAttribute("cx",j.toFixed(1)),ie.setAttribute("cy",ue[A].toFixed(1)),ie.style.display="")}let M=fe.map(K=>{let ie=K.pick(N);return`
        <div class="chart-tooltip-row" ${de.has(K.key)?'style="opacity:0.45;"':""}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${K.color};"></i>
            ${n(K.label)}
          </span>
          <span class="chart-tooltip-val">${ie}</span>
        </div>
      `}).join("");o.innerHTML=`
      <div class="chart-tooltip-time">${n(ee(new Date(T).toISOString()))}</div>
      ${M}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>\u5E76\u53D1\u4E0A\u9650</span>
        <span class="chart-tooltip-val">${t.maxConcurrency}</span>
      </div>
    `,o.classList.remove("hidden");let H=o.offsetWidth||190,Q=j+12,te=Q+H>s-6?Math.max(44,j-H-12):Q;o.style.left=`${te.toFixed(0)}px`}}function Le(e,t,a,r){e.className="tree-page";let s=t.snapshot.tasks,p=new Map(t.snapshot.tags.map(i=>[i.id,i])),f=new Map(s.map(i=>[i.id,i])),b=new Map;for(let i of s){let I=i.parentTaskId&&f.has(i.parentTaskId)?i.parentTaskId:null,c=b.get(I)||[];c.push(i),b.set(I,c)}for(let i of b.values())i.sort((I,c)=>c.priority-I.priority||I.id-c.id);let $=new Set,g=t.snapshot.subtaskProgressByTaskId||{},S=(i,I)=>{if($.has(i.id))return"";$.add(i.id);let c=b.get(i.id)||[],C=g[String(i.id)]||le(c),D=ce(C,"tree"),u=(i.tagIds||[]).map(P=>{let U=p.get(P);return U?`<span class="tag tag-custom" style="border-color:${n(U.color)};color:${n(U.color)};">${n(U.name)}</span>`:""}).join(""),B=i.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${i.dependencyIds.map(P=>`#${P}`).join(", ")}</span>`:"",R=i.mergedCommitHash?`<span class="tag tag-hash">${n(ne(i.mergedCommitHash))}</span>`:i.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(ne(i.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${I*22}px;">
        <div class="tree-node-card" data-task-id="${i.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(i.status)}">${n(Y[i.status]||i.status)}</span>
            <span class="task-id">#${i.id}</span>
            <strong class="tree-node-title">${n(i.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${i.priority}</span>
            <span class="tag">${n(i.model)}</span>
            ${D}
            ${u}
            ${B}
            ${R}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${i.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${c.map(P=>S(P,I+1)).join("")}
      </div>
    `},E=b.get(null)||[],d=E.length>0?E.map(i=>S(i,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${s.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${d}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(i=>{i.onclick=()=>a(Number(i.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(i=>{i.onclick=I=>{I.stopPropagation(),r(Number(i.dataset.parentId))}})}function He(e){let t=null,a=null,r=null,s="board",p="all",f=!1,b,$={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},g=document.getElementById("mainContent"),S=document.getElementById("filterTabs"),E=document.getElementById("scheduleWarningBar"),d=document.getElementById("scheduleManagerBtn"),i=document.getElementById("filterTimePreset"),I=document.getElementById("customTimeWrap"),c=document.getElementById("filterCustomFrom"),C=document.getElementById("filterCustomTo"),D=document.getElementById("filterTerminalOnly"),u=document.getElementById("filterTagSelect"),B=document.getElementById("filterIncludeChildTags"),R=document.getElementById("filterIncludeArchived"),P=document.getElementById("filterSearch"),U=document.getElementById("filterCountBadge"),w=Pe(e,async()=>{await O(!1)}),V=Be(e,async()=>{await O(!1)}),F=Me(e,async()=>{await O(!1)}),W=Ee(e,async()=>{await O(!1)},m=>{G(m,!1)});function J(m,y){if(t){k(`${m}\uFF1A${y}`);return}g.className="timeline-page",g.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(m)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(y)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let v=document.getElementById("retryBootBtn");v&&(v.onclick=()=>{O(!1)})}function X(){if(!t)return;let{snapshot:m,adapters:y}=t;document.getElementById("repoBadge").textContent=`${m.repositoryName} (${m.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${m.activeSlotCount} / ${m.maxConcurrency}`;let v=t.testQueue,L=v?.maxConcurrentTestRuns??m.maxConcurrentTestRuns??1,o=v?.activeCount??0,_=v?.queuedCount??0,l=document.getElementById("testSlotBadge");if(l.textContent=_>0?`\u6D4B\u8BD5/\u5408\u5E76 ${o}/${L} \xB7 \u6392\u961F ${_}`:`\u6D4B\u8BD5/\u5408\u5E76 ${o}/${L}`,v){let Q=v.running.map(K=>{let ie=(K.totalStepCount||0)>0?` ${K.currentStepIndex||(K.completedStepCount||0)+1}/${K.totalStepCount}`:"",ue=K.currentStepCommand?`: ${K.currentStepCommand}`:"";return`#${K.taskId}(${K.kind}${ie}${ue})`}).join(`
  `)||"\u65E0",te=v.queued.map(K=>`#${K.taskId}(${K.kind}, \u7B2C${K.queuePosition}\u4F4D)`).join(", ")||"\u65E0";l.title=`\u6258\u7BA1\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650\uFF1A${L}
\u8FD0\u884C\u4E2D\uFF1A
  ${Q}
\u6392\u961F\u4E2D\uFF1A${te}`}let h=Math.max(1,m.totalLogicalProcessors??16),x=m.testMaxCpuCores??0,T=document.getElementById("cpuCoresBadge");x>0&&x<h?(T.textContent=`\u6D4B\u8BD5\u6838\u6570 ${x}/${h}`,T.title=`\u540E\u53F0\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u9650\u5236\u6700\u591A\u4F7F\u7528 ${x}/${h} \u4E2A\u903B\u8F91\u6838\uFF08\u4E0B\u4E00\u6784\u5EFA/\u6D4B\u8BD5\u6B65\u9AA4\u7ACB\u5373\u751F\u6548\uFF1B\u70B9 + \u8C03\u81F3\u6EE1\u6838\u5373\u4E0D\u9650\uFF09`):(T.textContent=`\u6D4B\u8BD5\u6838\u6570 \u4E0D\u9650(${h})`,T.title=`\u5F53\u524D\u672A\u9650\u5236\u540E\u53F0\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u7684\u903B\u8F91\u6838\u6570\uFF08\u5171 ${h} \u903B\u8F91\u6838\uFF1B\u70B9 - \u53EF\u9650\u6838\u964D\u6E29\u964D\u566A\uFF09`),document.getElementById("adapterBadges").innerHTML=y.map(Q=>`<span class="pill ${Q.isAvailable?"pill-ok":"pill-warn"}" title="${n(Q.statusSummary)}">${n(Q.name)}: ${Q.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let A=document.getElementById("pauseDispatchBtn");A.textContent=m.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",A.className=m.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let N=m.scheduledTasks||[],j=N.filter(Q=>Q.hasOverlapWarning);if(j.length>0)d.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${j.length}`,d.className="btn btn-danger btn-sm";else{let Q=N.filter(te=>te.enabled).length;d.textContent=Q>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${Q})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",d.className="btn btn-sm"}Z(j);let M=oe(m.tags||[]),H=$.selectedTagId!==null?String($.selectedTagId):"";u.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...M.map(Q=>`<option value="${Q.tag.id}">${"\u3000".repeat(Q.depth)}${n(Q.tag.name)}</option>`)].join(""),u.value=H,U.textContent=`\u663E\u793A ${m.tasks.length} / \u5171 ${m.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",s==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",s==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",s==="tree")}function z(){t&&(X(),s==="board"?(S.classList.remove("force-hidden"),Ce(g,S,t,p,{onSelectTask:m=>{G(m,!1)},onForceWake:m=>{(async()=>{try{await e.forceWake(m,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${m} \u5DF2\u5F3A\u5236\u5524\u9192`),await O(!1)}catch(y){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${y.message}`)}})()},onArchiveTask:(m,y)=>{(async()=>{try{let v=await e.archiveTask(m,y);k(v.message||(y?`\u5DE5\u5355 #${m} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${m} \u5DF2\u53D6\u6D88\u5F52\u6863`)),y&&r===m&&(r=null,document.getElementById("detailDrawer").classList.add("hidden")),await O(!1)}catch(v){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${v.message}`)}})()},onMobileTabChange:m=>{p=m,z()}})):s==="timeline"?(S.classList.add("force-hidden"),a?xe(g,a,t.snapshot.tags||[],m=>{G(m,!1)}):(g.className="timeline-page",g.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(S.classList.add("force-hidden"),Le(g,t,m=>{G(m,!1)},m=>{t&&w.openCreate(t,m)})),V.refresh(t),F.refresh(t),W.refresh(t))}function Z(m){if(m.length===0){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=m.map(y=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(y.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${y.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${y.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${y.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${y.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${y.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),E.querySelectorAll("[data-warn-jump-task]").forEach(y=>{y.onclick=()=>{G(Number(y.dataset.warnJumpTask),!1)}}),E.querySelectorAll("[data-warn-open-sch]").forEach(y=>{y.onclick=()=>{t&&W.open(t)}}),E.querySelectorAll("[data-warn-clear-sch]").forEach(y=>{y.onclick=()=>{let v=Number(y.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(v),k("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await O(!1)}catch(L){k(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${L.message}`)}})()}})}async function G(m,y){try{r=m;let v=await e.getTask(m);we(v,e,{onRefresh:()=>O(!0),onSelectTask:L=>{G(L,!1)},onEditTask:L=>{t&&w.openEdit(t,L)},onCreateSubtask:L=>{t&&w.openCreate(t,L)},onCloseDrawer:()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(v){y||k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${v.message}`)}}async function O(m=!1){if(!f){f=!0;try{let y=$e($);t=await e.getSnapshot(y),s==="timeline"&&(a=await e.getTimeline(y)),z(),r!==null&&await G(r,!0)}catch(y){let v=y.message||String(y);t?m||k(`\u5237\u65B0\u5931\u8D25\uFF1A${v}`):J("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",v)}finally{f=!1}}}document.getElementById("refreshBtn").onclick=()=>{O(!1)},document.getElementById("createBtn").onclick=()=>{t&&w.openCreate(t,null)},d.onclick=()=>{t&&W.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&V.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&F.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{s="board",z()},document.getElementById("viewTimelineBtn").onclick=()=>{s="timeline",z(),O(!1)},document.getElementById("viewTreeBtn").onclick=()=>{s="tree",z()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let m=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(m,void 0),k(m?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await O(!1)}catch(y){k(`\u5207\u6362\u5931\u8D25\uFF1A${y.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let m=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,m).then(()=>O(!1)).catch(y=>k(y.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let m=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,m).then(()=>O(!1)).catch(y=>k(y.message))},document.getElementById("decTestConcBtn").onclick=()=>{if(!t)return;let m=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,y=Math.max(1,m-1);e.updateRuntime(void 0,void 0,y).then(()=>(k(`\u6D4B\u8BD5/\u5408\u5E76\u5E76\u53D1\u4E0A\u9650\u5DF2\u8C03\u6574\u4E3A ${y}`),O(!1))).catch(v=>k(v.message))},document.getElementById("incTestConcBtn").onclick=()=>{if(!t)return;let m=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,y=Math.min(16,m+1);e.updateRuntime(void 0,void 0,y).then(()=>(k(`\u6D4B\u8BD5/\u5408\u5E76\u5E76\u53D1\u4E0A\u9650\u5DF2\u8C03\u6574\u4E3A ${y}`),O(!1))).catch(v=>k(v.message))},document.getElementById("decCpuCoresBtn").onclick=()=>{if(!t)return;let m=Math.max(1,t.snapshot.totalLogicalProcessors??16);if(m<=1)return;let y=t.snapshot.testMaxCpuCores??0,v=y<=0||y>=m?m-1:Math.max(1,y-1);e.updateRuntime(void 0,void 0,void 0,v).then(()=>(k(`\u540E\u53F0\u6D4B\u8BD5\u6838\u6570\u5DF2\u9650\u5236\u4E3A ${v}/${m} \u6838\uFF08\u4E0B\u4E00\u6B65\u9AA4\u751F\u6548\uFF09`),O(!1))).catch(L=>k(L.message))},document.getElementById("incCpuCoresBtn").onclick=()=>{if(!t)return;let m=Math.max(1,t.snapshot.totalLogicalProcessors??16),y=t.snapshot.testMaxCpuCores??0;if(y<=0||y>=m){k(`\u5F53\u524D\u5DF2\u4E3A\u4E0D\u9650\uFF08\u5168\u90E8 ${m} \u4E2A\u903B\u8F91\u6838\uFF09`);return}let v=y+1>=m?0:y+1,L=v===0?`\u4E0D\u9650\uFF08\u5168\u90E8 ${m} \u6838\uFF09`:`${v}/${m} \u6838`;e.updateRuntime(void 0,void 0,void 0,v).then(()=>(k(`\u540E\u53F0\u6D4B\u8BD5\u6838\u6570\u5DF2\u8C03\u6574\u4E3A ${L}\uFF08\u4E0B\u4E00\u6B65\u9AA4\u751F\u6548\uFF09`),O(!1))).catch(o=>k(o.message))},i.onchange=()=>{$.timePreset=i.value,I.classList.toggle("hidden",$.timePreset!=="custom"),O(!1)},c.onchange=()=>{$.customFrom=c.value,O(!1)},C.onchange=()=>{$.customTo=C.value,O(!1)},D.onchange=()=>{$.filterTerminalOnly=D.checked,O(!1)},u.onchange=()=>{$.selectedTagId=u.value?Number(u.value):null,O(!1)},B.onchange=()=>{$.includeChildTags=B.checked,O(!1)},R.onchange=()=>{$.includeArchived=R.checked,O(!1)},P.oninput=()=>{$.search=P.value,window.clearTimeout(b),b=window.setTimeout(()=>{O(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{$.timePreset="all",$.customFrom="",$.customTo="",$.filterTerminalOnly=!0,$.search="",$.selectedTagId=null,$.includeChildTags=!0,$.includeArchived=!1,i.value="all",I.classList.add("hidden"),c.value="",C.value="",D.checked=!0,u.value="",B.checked=!0,R.checked=!1,P.value="",O(!1)},document.getElementById("attachForm").addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let y=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${y.id}`),await O(!1)}catch(y){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${y.message}`)}})()}),window.addEventListener("error",m=>{J("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",m.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",m=>{let y=m.reason instanceof Error?m.reason.message:String(m.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");J("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",y)}),(async()=>{try{await e.connect(m=>{t=m,z()},()=>{O(!0)},m=>{let y=document.getElementById("bootSubText");y&&!t&&(y.textContent=m)}),t||await O(!1)}catch(m){J("\u8FDE\u63A5 AgentBoard \u5931\u8D25",m.message||String(m))}})()}function Ae(e){let t=new URLSearchParams;for(let[r,s]of Object.entries(e))s==null||s===""||(Array.isArray(s)?s.length>0&&t.set(r,s.join(",")):t.set(r,String(s)));let a=t.toString();return a?`?${a}`:""}async function q(e,t={}){let a=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),r=await a.text(),s=r?JSON.parse(r):{};if(!a.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${a.status}\uFF09`);return s}var ge=class{mode="web";async connect(t,a){let r=()=>{let s=new EventSource("/api/events");s.addEventListener("board_changed",()=>a()),s.onerror=()=>{s.close(),window.setTimeout(r,3e3)}};r()}getSnapshot(t){return q(`/api/board${Ae(t)}`)}getTask(t){return q(`/api/tasks/${t}`)}createTask(t){return q("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,a){return q(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(a)})}attachSession(t){return q("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return q(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return q(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,a){return q(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:a})})}submitForMerge(t,a){return q(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:a})})}completeTask(t,a){return q(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:a})})}retryTask(t){return q(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,a,r=!1){return q(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:a,includeSubtasks:r})})}cancelTask(t,a,r){return q(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:a,cleanupWorktree:r})})}forceWake(t,a){return q(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:a})})}getTimeline(t){return q(`/api/analytics/timeline${Ae(t)}`)}inspectCommits(t){return q(`/api/tasks/${t}/commits`)}sendMessage(t,a,r){return q(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:r,content:a})})}ackMessages(t){return q(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return q("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,a){return q(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(a)})}deleteTag(t,a){return q(`/api/tags/${t}?policy=${encodeURIComponent(a)}`,{method:"DELETE"})}saveModel(t,a,r,s){return q("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:a,displayName:r,description:s})})}deleteModel(t,a){return q(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(a)}`,{method:"DELETE"})}updateRuntime(t,a,r,s){return q("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:a,maxConcurrentTestRuns:r,testMaxCpuCores:s})})}listOrphanWorktrees(){return q("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,a){return q("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:a})})}createSchedule(t){return q("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,a){return q(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(a)})}deleteSchedule(t){return q(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,a){return q(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:a})})}triggerScheduleNow(t){return q(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return q(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};He(new ge);})();
