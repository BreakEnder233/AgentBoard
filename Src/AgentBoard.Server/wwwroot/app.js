(()=>{var he=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],G={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},re={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},ye={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function se(e){return e?e.slice(0,10):""}function te(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function oe(e){let t=new Date(e),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0"),s=String(t.getHours()).padStart(2,"0"),m=String(t.getMinutes()).padStart(2,"0");return`${a}-${r} ${s}:${m}`}function ae(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let a=Math.floor(t/60),r=t%60;if(a<60)return r>0?`${a}m ${r}s`:`${a}m`;let s=Math.floor(a/60),m=a%60;return m>0?`${s}h ${m}m`:`${s}h`}function pe(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${ae(t)}`}function k(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function ie(e){let t=new Map,a=new Set(e.map(f=>f.id));for(let f of e){let b=f.parentId&&a.has(f.parentId)?f.parentId:null,$=t.get(b)||[];$.push(f),t.set(b,$)}for(let f of t.values())f.sort((b,$)=>b.sortOrder-$.sortOrder||b.id-$.id);let r=[],s=new Set,m=(f,b,$)=>{let h=t.get(f)||[];for(let w of h){if(s.has(w.id))continue;s.add(w.id);let E=$?`${$} / ${w.name}`:w.name;r.push({tag:w,depth:b,fullPath:E}),m(w.id,b+1,E)}};return m(null,0,""),r}function ke(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());t.fromUtc=r.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),t.toUtc=r.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e){if(!e||e.length===0)return null;let t=0,a=0,r=0,s=0;for(let b of e)b.status==="Done"?t++:b.status==="Cancelled"?a++:b.status==="Failed"?r++:s++;let m=e.length-a,f=m>0?Math.round(t*1e3/m)/10:0;return{totalCount:e.length,effectiveTotalCount:m,completedCount:t,cancelledCount:a,activeCount:s,failedCount:r,completionPercent:f}}function ce(e,t){if(!e||e.totalCount<=0)return"";let a=Math.max(0,Math.min(100,Math.round(e.completionPercent))),r=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,s=e.failedCount>0,m=r?"subtask-progress-fill is-done":s?"subtask-progress-fill is-warn":"subtask-progress-fill",f=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${a}%\uFF09`];e.activeCount>0&&f.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&f.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&f.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let b=f.join(" \xB7 "),$=s?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",h=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(b)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${m}" style="width:${a}%;"></span>
        </span>
        <span class="subtask-progress-text ${r?"is-done":""}">${n(h)} \xB7 ${a}%</span>
        ${$}
      </span>
    `;if(t==="detail"){let w=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&w.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&w.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&w.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(b)}">
        <div class="subtask-progress-head">
          <span>${w.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${r?"is-done":""}">${a}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${m}" style="width:${a}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(b)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(h)} ${$}</span>
        <strong class="subtask-progress-pct ${r?"is-done":""}">${a}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${m}" style="width:${a}%;"></div>
      </div>
    </div>
  `}function $e(e){let t=new Map;if(!e)return t;for(let a of e.recentCompleted||[])t.has(a.taskId)||t.set(a.taskId,a);for(let a of e.queued||[])t.set(a.taskId,a);for(let a of e.running||[])t.set(a.taskId,a);return t}function be(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Te(e){if(e.status==="Succeeded")return 100;if(e.status==="Queued")return 0;let t=e.totalStepCount||0,a=e.completedStepCount||0;if(t<=0)return e.status==="Running"?25:0;let r=e.status==="Running"&&a<t?a+.35:a;return Math.max(6,Math.min(100,Math.round(r/t*100)))}function ve(e,t){if(!e)return"";let a=new Date(e).getTime();if(!Number.isFinite(a))return"";let r=t?new Date(t).getTime():Date.now(),s=Math.max(0,(r-a)/1e3);return ae(s)}function Ie(e,t){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=be(e);if(e.status==="Running"){let s=Te(e),m=e.totalStepCount||0,f=m>0?`\u6B65\u9AA4 ${Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,m)}/${m}`:"\u6267\u884C\u4E2D",b=ve(e.startedAtUtc),$=e.currentStepCommand||(e.filter?`filter: ${e.filter}`:`\u9884\u8BBE\uFF1A${e.verifyPreset}`),h=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${f}
\u5F53\u524D\u547D\u4EE4\uFF1A${$}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(f)}</strong></span>
          <span class="test-progress-meta">${s}%${b?` \xB7 ${n(b)}`:""}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${h}" style="width:${s}%;"></div>
        </div>
        <div class="test-progress-cmd">${n($)}</div>
      </div>
    `}if(e.status==="Queued"){let s=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",m=e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":e.filter?`filter: ${e.filter}`:`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${s}\uFF08${m}\uFF09`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(s)}</strong></span>
          <span class="test-progress-meta">${n(m)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let s=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",m=ve(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${n(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${n(r)}\u901A\u8FC7${n(s)}</span>
          <span class="test-progress-meta">${m?n(m):""}</span>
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
    `:""}function Se(e){if(!e)return"";let t=be(e),a=Te(e),r=e.totalStepCount||e.steps?.length||0,s=e.completedStepCount||0,m=ve(e.startedAtUtc,e.completedAtUtc),f=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",b=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",$=(e.steps||[]).length>0?`
      <div class="test-step-list">
        ${e.steps.map((h,w)=>`
          <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
            <span>${h.succeeded?"\u2713":"\u2715"} [${w+1}] ${n(h.command)}</span>
            <span class="task-id">exit=${h.exitCode} \xB7 ${(h.durationMs/1e3).toFixed(1)}s</span>
          </div>
        `).join("")}
      </div>
    `:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(f)}\uFF09</h3>
        <span class="task-id">${n(e.runId)}${m?` \xB7 ${n(m)}`:""}</span>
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
  `}function we(e,t,a,r=[]){let{detail:s,sessionOpenHint:m,liveSessionState:f,waiterConnected:b,collabWaiterConnected:$,mergeWaiterConnected:h,pendingMergeRetry:w,isStaleSession:E}=e,d=s.task;document.getElementById("detailId").textContent=`#${d.id}`;let i=document.getElementById("detailStatus");i.textContent=G[d.status]||d.status,i.className=`status-badge st-${d.status}`,document.getElementById("detailTitle").textContent=d.title;let I=[];["Done","Cancelled"].includes(d.status)||I.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&I.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Waiting"&&I.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&I.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&I.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&I.push(`<button class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&I.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(d.status==="Failed"||d.status==="Cancelled")&&I.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),I.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let u=(s.subtasks?.length||0)>0;d.isArchived?(I.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),u&&I.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="\u540C\u65F6\u53D6\u6D88\u5F52\u6863\u672C\u5DE5\u5355\u53CA\u5168\u90E8\u5B50\u5DE5\u5355\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${s.subtasks.length})</button>`)):(I.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>'),u&&I.push(`<button class="btn btn-sm" id="actArchiveTree" title="\u540C\u65F6\u5F52\u6863\u672C\u5DE5\u5355\u3001\u5168\u90E8\u5B50\u5DE5\u5355\u53CA\u5176\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${s.subtasks.length})</button>`));let C=[];d.isArchived&&C.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${te(d.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),w&&C.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\uFF08\u8FD0\u884C waitMergeCommand \u540E\u5C06\u76F4\u63A5\u5728\u539F\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u4FEE\u590D\uFF0C\u907F\u514D\u65B0\u5F00 Fix \u4F1A\u8BDD\uFF09\u3002</div>');let D=r.filter(o=>o.hasOverlapWarning&&o.lastTaskId===d.id);for(let o of D)C.push(`<div class="banner banner-err">\u26A0 ${n(o.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${o.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);E&&C.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),s.unreadMessageCount>0&&!$&&C.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${s.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let p=s.tags?.length?s.tags.map(o=>`<span class="tag tag-custom" style="border-color:${n(o.color)};color:${n(o.color)};">${n(o.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',B=s.parentTask?`<button class="link-chip" data-jump-task="${s.parentTask.id}">\u2191 #${s.parentTask.id} [${n(G[s.parentTask.status]||s.parentTask.status)}] ${n(s.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',R=s.subtaskProgress||le(s.subtasks||[]),P=ce(R,"detail"),U=s.subtasks?.length?s.subtasks.map(o=>`
        <div class="subtask-row" data-jump-task="${o.id}">
          <span class="status-badge st-${n(o.status)}">${n(G[o.status]||o.status)}</span>
          <strong>#${o.id}</strong>
          <span>${n(o.title)}</span>
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(se(o.mergedCommitHash))}</span>`:""}
          ${!o.mergedCommitHash&&o.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(se(o.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',M=De(s.stageSpans||[]),V=s.prerequisites.length?s.prerequisites.map(o=>`
        <div class="subtask-row" data-jump-task="${o.taskId}">
          <span class="status-badge st-${n(o.status)}">${n(G[o.status]||o.status)}</span>
          <strong>#${o.taskId}</strong> ${n(o.title)}
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(se(o.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',F=s.dependents.length?s.dependents.map(o=>`<button class="link-chip" data-jump-task="${o.id}">#${o.id} ${n(o.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',W=(s.messages||[]).length>0?s.messages.map(o=>{let _=o.senderRole==="User"?"\u7528\u6237":o.fromTaskId?`\u5DE5\u5355 #${o.fromTaskId}`:o.senderRole,l=o.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':o.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${o.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(_)}</strong> \xB7 <span class="tag">${n(ye[o.kind]||o.kind)}</span> ${l}</span>
              <span class="task-id">${te(o.createdAtUtc)}</span>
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
  `:"",Y=s.events.slice().reverse().map(o=>`
    <div class="event-item">
      <div class="event-time">${te(o.createdAtUtc)} \xB7 ${n(o.kind)}</div>
      <div>${n(o.message)}</div>
      ${o.detail?`<pre class="event-detail">${n(o.detail)}</pre>`:""}
    </div>
  `).join(""),ee=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(o=>`#${o}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(pe(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${$?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${n(d.waitReason)}`:""}
      </div>
    `:"",J=d.scheduledTaskId?r.find(o=>o.id===d.scheduledTaskId):null,O=d.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(J?`${J.name} (#${J.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span></div>`:"",c=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${h?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",y=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),v=y.length>1?`<div class="task-id" style="margin-top:4px;">\u5171\u5173\u8054 ${y.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5904\u7406\uFF09\uFF1A${y.map(o=>`<code>${n(o)}</code>`).join("\u3001")}</div>`:"",L=Se(e.latestTestRun);document.getElementById("detailBody").innerHTML=`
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
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${p}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${B}</div>
        ${O}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(d.adapterName)} / <strong>${n(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${b?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${c}
        ${ee}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(d.sessionTitle||"-")}${f?` [${n(f)}]`:""}<br/>
          ${m?`${n(m)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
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

    ${M}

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
      <div>${Y}</div>
    </div>
  `,Oe(d,m,t,a),document.getElementById("detailDrawer").classList.remove("hidden")}function De(e){if(!e||e.length===0)return"";let t=Date.now(),a=e.map(f=>{let b=new Date(f.startedAtUtc).getTime(),$=f.endedAtUtc?new Date(f.endedAtUtc).getTime():t;return{span:f,sec:Math.max(.5,($-b)/1e3)}}),r=a.reduce((f,b)=>f+b.sec,0)||1,s=a.map(({span:f,sec:b})=>{let $=b/r*100,h=re[f.status]||"#64748b",w=`${G[f.status]||f.status}\uFF08\u7B2C${f.attempt}\u6B21\uFF09\uFF1A${ae(b)}`;return`<div style="width:${$.toFixed(2)}%;background:${h};height:100%;" title="${n(w)}"></div>`}).join(""),m=a.map(({span:f,sec:b})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${re[f.status]||"#64748b"};"></i>${n(G[f.status]||f.status)} #${f.attempt}</span>
      <span class="task-id">${te(f.startedAtUtc)} \u2192 ${f.endedAtUtc?te(f.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${ae(b)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${ae(r)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${s}</div>
      <div class="span-list">${m}</div>
    </div>
  `}function Fe(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',a=e.commits.length>0?e.commits.map(r=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(r.shortHash)}</span>
          <span>${n(r.subject)}</span>
          <span class="task-id">${n(r.author)} \xB7 ${te(r.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${a}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Oe(e,t,a,r){let s=(h,w)=>{let E=document.getElementById(h);E&&(E.onclick=()=>{w().catch(d=>k(d.message))})},m=document.getElementById("actEdit");m&&(m.onclick=()=>r.onEditTask(e));let f=document.getElementById("actCreateSub");f&&(f.onclick=()=>r.onCreateSubtask(e.id));let b=document.getElementById("copySessionBtn");b&&(b.onclick=()=>{navigator.clipboard.writeText(t),k("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>r.onSelectTask(Number(h.dataset.jumpTask))}),s("actPublish",async()=>{await a.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await r.onRefresh()}),s("actForceWake",async()=>{await a.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await r.onRefresh()}),s("actSwitchNew",async()=>{await a.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await r.onRefresh()}),s("actApprove",async()=>{await a.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await r.onRefresh()}),s("actMerge",async()=>{await a.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await r.onRefresh()}),s("actComplete",async()=>{await a.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await r.onRefresh()}),s("actRetry",async()=>{await a.retryTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await r.onRefresh()}),s("actArchive",async()=>{let h=await a.archiveTask(e.id,!0,!1);k(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),s("actArchiveTree",async()=>{let h=await a.archiveTask(e.id,!0,!0);k(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),s("actUnarchive",async()=>{let h=await a.archiveTask(e.id,!1,!1);k(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),s("actUnarchiveTree",async()=>{let h=await a.archiveTask(e.id,!1,!0);k(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),s("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,w=document.getElementById("cancelCleanWt").checked;await a.cancelTask(e.id,h,w),k(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await r.onRefresh()}),s("actInspectCommits",async()=>{let h=document.getElementById("commitInspectArea");h.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let w=await a.inspectCommits(e.id);h.innerHTML=Fe(w)}),s("actAckMsgs",async()=>{await a.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await r.onRefresh()});let $=document.getElementById("sendMsgForm");$&&($.onsubmit=h=>{h.preventDefault(),(async()=>{try{let w=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),d=E.value.trim();if(!d)return;await a.sendMessage(e.id,d,w),E.value="",k("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await r.onRefresh()}catch(w){k(`\u53D1\u9001\u5931\u8D25\uFF1A${w.message}`)}})()})}function Me(e,t){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),s=document.getElementById("maintModelList"),m=document.getElementById("maintModelForm"),f=document.getElementById("maintModelId"),b=document.getElementById("maintModelName"),$=document.getElementById("maintModelDesc"),h=document.getElementById("maintWorktreeList"),w=document.getElementById("scanWorktreesBtn"),E=document.getElementById("cleanAllWorktreesBtn"),d=document.getElementById("cleanDeleteBranches"),i=null,I=[],u=()=>{if(!i)return;let p=r.value||i.config.defaultAdapter||"antigravity",B=i.modelsByAdapter?.[p]||[];s.innerHTML=B.length>0?B.map(R=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(R.displayName)}</strong>
              <span class="tag mono">${n(R.modelId)}</span>
              <span class="tag">${n(R.source)}</span>
              ${R.description?`<span class="task-id">${n(R.description)}</span>`:""}
            </div>
            ${R.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(R.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',s.querySelectorAll("[data-del-model]").forEach(R=>{R.onclick=()=>{let P=R.dataset.delModel;(async()=>{try{await e.deleteModel(p,P),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${P}`),await t()}catch(U){k(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},C=()=>{if(I.length===0){h.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}h.innerHTML=I.map((p,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(p.worktreePath)}</div>
          <div class="task-id">${n(p.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(p.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">\u6E05\u7406</button>
      </div>
    `).join(""),h.querySelectorAll("[data-clean-idx]").forEach(p=>{p.onclick=()=>{let B=I[Number(p.dataset.cleanIdx)];B&&(async()=>{try{let R=await e.cleanupOrphanWorktrees([B.worktreePath],d.checked);k(`\u5DF2\u6E05\u7406 ${R.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await D()}catch(R){k(`\u6E05\u7406\u5931\u8D25\uFF1A${R.message}`)}})()}})},D=async()=>{h.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{I=await e.listOrphanWorktrees(),C()}catch(p){h.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(p.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>a.classList.add("hidden"),r.onchange=u,w.onclick=()=>{D()},E.onclick=()=>{(async()=>{try{let p=await e.cleanupOrphanWorktrees([],d.checked);k(`\u5171\u6E05\u7406 ${p.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await D()}catch(p){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${p.message}`)}})()},m.addEventListener("submit",p=>{p.preventDefault(),(async()=>{try{let B=r.value||i?.config.defaultAdapter||"antigravity";await e.saveModel(B,f.value.trim(),b.value.trim(),$.value.trim()),m.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(B){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${B.message}`)}})()}),{open(p){i=p,r.innerHTML=p.adapters.map(B=>`<option value="${n(B.name)}" ${B.name===p.config.defaultAdapter?"selected":""}>${n(B.name)}</option>`).join(""),u(),a.classList.remove("hidden"),D()},refresh(p){i=p,a.classList.contains("hidden")||u()}}}function Ee(e,t,a){let r=document.getElementById("scheduleModal"),s=document.getElementById("scheduleList"),m=document.getElementById("scheduleForm"),f=document.getElementById("scheduleFormTitle"),b=document.getElementById("schName"),$=document.getElementById("schKind"),h=document.getElementById("schIntervalWrap"),w=document.getElementById("schCronWrap"),E=document.getElementById("schIntervalMinutes"),d=document.getElementById("schCronExpr"),i=document.getElementById("schCronPreset"),I=document.getElementById("schTitleTemplate"),u=document.getElementById("schDesc"),C=document.getElementById("schPriority"),D=document.getElementById("schMode"),p=document.getElementById("schAutoMerge"),B=document.getElementById("schAdapter"),R=document.getElementById("schModel"),P=document.getElementById("schPreset"),U=document.getElementById("schTagPicker"),M=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),F=null,W=null,Q=new Set,X=()=>{let v=$.value==="Cron";h.classList.toggle("hidden",v),w.classList.toggle("hidden",!v)},Y=(v,L)=>{if(!F)return;let o=F.modelsByAdapter?.[v]||[],_=o.map(l=>`<option value="${n(l.modelId)}">${n(l.displayName)} (${n(l.modelId)})</option>`);L&&!o.some(l=>l.modelId===L)&&_.unshift(`<option value="${n(L)}">${n(L)}</option>`),R.innerHTML=_.join("")||'<option value="pro">pro</option>',L?R.value=L:F.config.defaultModel&&o.some(l=>l.modelId===F.config.defaultModel)&&(R.value=F.config.defaultModel)},ee=(v,L,o)=>{if(!F)return;let _=[...new Set([F.config.defaultAdapter,...F.adapters.map(T=>T.name)])];B.innerHTML=_.map(T=>`<option value="${n(T)}">${n(T)}</option>`).join("");let l=v||F.config.defaultAdapter||"antigravity";B.value=l,Y(l,L);let g=[...new Set(["default",...F.config.verifyPresets||[],"skip"])];P.innerHTML=g.map(T=>`<option value="${n(T)}">${T==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":T==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(T)}</option>`).join(""),P.value=o||"default";let x=ie(F.snapshot.tags||[]);if(x.length===0){U.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}U.innerHTML=x.map(({tag:T,depth:H})=>`
      <label class="picker-row" style="padding-left:${H*14+4}px;">
        <input type="checkbox" data-sch-tag="${T.id}" ${Q.has(T.id)?"checked":""} />
        <span class="color-dot" style="background:${n(T.color)};"></span>
        <span class="picker-text">${n(T.name)}</span>
      </label>
    `).join(""),U.querySelectorAll("[data-sch-tag]").forEach(T=>{T.onchange=()=>{let H=Number(T.dataset.schTag);T.checked?Q.add(H):Q.delete(H)}})},J=()=>{W=null,Q=new Set,f.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",m.reset(),$.value="Interval",E.value="60",d.value="0 9 * * *",i.value="",C.value="50",D.value="AutoImplement",p.value=F?.config.autoMergeByDefault===!1?"false":"true",M.checked=!0,V.checked=!0,X(),ee()},O=v=>{W=v.id,Q=new Set(v.tagIds||[]),f.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${v.id}\uFF1A${v.name}`,b.value=v.name,$.value=v.scheduleKind,E.value=String(v.intervalMinutes||60),d.value=v.cronExpression||"0 9 * * *",i.value="",I.value=v.taskTitleTemplate,u.value=v.taskDescription||"",C.value=String(v.priority),D.value=v.executionMode,p.value=v.autoMerge?"true":"false",M.checked=v.enabled,V.checked=v.publishImmediately,X(),ee(v.adapterName,v.model,v.verifyPreset)},c=v=>{if(v.scheduleKind==="Cron")return`Cron: ${v.cronExpression||"-"}`;let L=v.intervalMinutes;return L%1440===0?`\u6BCF ${L/1440} \u5929`:L%60===0?`\u6BCF ${L/60} \u5C0F\u65F6`:`\u6BCF ${L} \u5206\u949F`},y=()=>{if(!F)return;let v=F.snapshot.scheduledTasks||[];if(v.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}s.innerHTML=v.map(o=>{let _=o.lastTaskStatus?G[o.lastTaskStatus]||o.lastTaskStatus:"\u5DF2\u79FB\u9664",l=!!(o.lastTaskId&&o.lastTaskStatus&&!["Done","Cancelled"].includes(o.lastTaskStatus)),g=o.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${o.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${o.lastTaskId} [${n(_)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',x=o.hasOverlapWarning?`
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
              <span class="tag tag-schedule">${n(c(o))}</span>
              ${l?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${o.id} \xB7 \u7D2F\u8BA1 ${o.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(o.taskTitleTemplate)} \xB7 ${n(o.model)} \xB7 P${o.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${o.enabled?n(te(o.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${o.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(te(o.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${g}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${o.id}" data-next-enabled="${o.enabled?"false":"true"}">${o.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${o.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${o.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${o.id}">\u5220\u9664</button>
            </div>
          </div>
          ${x}
        </div>
      `}).join("");let L=new Map(v.map(o=>[o.id,o]));s.querySelectorAll("[data-jump-sch-task]").forEach(o=>{o.onclick=()=>{r.classList.add("hidden"),a(Number(o.dataset.jumpSchTask))}}),s.querySelectorAll("[data-toggle-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.toggleSch),l=o.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(_,l),k(l?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(g){k(`\u5207\u6362\u5931\u8D25\uFF1A${g.message}`)}})()}}),s.querySelectorAll("[data-trigger-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.triggerSch);(async()=>{try{let l=await e.triggerScheduleNow(_);k(l.message||(l.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(l){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-clear-sch-warn]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(_),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(l){k(`\u6D88\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}}),s.querySelectorAll("[data-edit-sch]").forEach(o=>{o.onclick=()=>{let _=L.get(Number(o.dataset.editSch));_&&O(_)}}),s.querySelectorAll("[data-del-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.delSch);(async()=>{try{await e.deleteSchedule(_),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),W===_&&J(),await t()}catch(l){k(`\u5220\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}})};return $.onchange=X,B.onchange=()=>Y(B.value),i.onchange=()=>{i.value&&(d.value=i.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>r.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>J(),m.addEventListener("submit",v=>{v.preventDefault(),(async()=>{try{let L={name:b.value.trim(),enabled:M.checked,scheduleKind:$.value,intervalMinutes:Number(E.value)||60,cronExpression:$.value==="Cron"?d.value.trim():null,taskTitleTemplate:I.value.trim(),taskDescription:u.value.trim(),priority:Number(C.value)||50,executionMode:D.value,autoMerge:p.value==="true",adapterName:B.value,model:R.value,verifyPreset:P.value,tagIds:[...Q],publishImmediately:V.checked};W!==null?(await e.updateSchedule(W,L),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(L),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),J(),await t()}catch(L){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${L.message}`)}})()}),{open(v){F=v,J(),y(),r.classList.remove("hidden")},refresh(v){F=v,r.classList.contains("hidden")||y()}}}function Be(e,t){let a=document.getElementById("tagModal"),r=document.getElementById("tagTreeList"),s=document.getElementById("tagForm"),m=document.getElementById("tagFormTitle"),f=document.getElementById("tagName"),b=document.getElementById("tagParent"),$=document.getElementById("tagColor"),h=document.getElementById("tagDesc"),w=document.getElementById("tagDefaultModel"),E=document.getElementById("tagDefaultPreset"),d=document.getElementById("tagPromptHint"),i=document.getElementById("tagSortOrder"),I=document.getElementById("tagDeletePolicy"),u=null,C=null,D=P=>{if(!u)return;let U=ie(u.snapshot.tags||[]);b.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(W=>W.tag.id!==P).map(W=>`<option value="${W.tag.id}">${"\u3000".repeat(W.depth)}${n(W.tag.name)}</option>`)].join("");let M=u.config.defaultAdapter||"antigravity",V=u.modelsByAdapter?.[M]||[];w.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...V.map(W=>`<option value="${n(W.modelId)}">${n(W.displayName)} (${n(W.modelId)})</option>`)].join("");let F=[...new Set(["default",...u.config.verifyPresets||[],"skip"])];E.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...F.map(W=>`<option value="${n(W)}">${W==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":W==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(W)}</option>`)].join("")},p=(P=null)=>{C=null,m.textContent=P?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${P}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",s.reset(),$.value="#4f8cff",i.value="0",D(null),b.value=P?String(P):""},B=P=>{C=P.id,m.textContent=`\u7F16\u8F91\u6807\u7B7E #${P.id}\uFF1A${P.name}`,D(P.id),f.value=P.name,b.value=P.parentId?String(P.parentId):"",$.value=P.color||"#4f8cff",h.value=P.description||"",w.value=P.defaultModel||"",E.value=P.defaultVerifyPreset||"",d.value=P.promptHint||"",i.value=String(P.sortOrder||0)},R=()=>{if(!u)return;let P=ie(u.snapshot.tags||[]);if(P.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}r.innerHTML=P.map(({tag:M,depth:V})=>`
      <div class="tag-tree-row" style="padding-left:${V*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(M.color)};"></span>
          <strong>${n(M.name)}</strong>
          ${M.defaultModel?`<span class="tag">${n(M.defaultModel)}</span>`:""}
          ${M.defaultVerifyPreset?`<span class="tag">${n(M.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${M.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${M.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${M.id}">\u5220</button>
        </div>
      </div>
    `).join("");let U=new Map((u.snapshot.tags||[]).map(M=>[M.id,M]));r.querySelectorAll("[data-add-child]").forEach(M=>{M.onclick=()=>p(Number(M.dataset.addChild))}),r.querySelectorAll("[data-edit-tag]").forEach(M=>{M.onclick=()=>{let V=U.get(Number(M.dataset.editTag));V&&B(V)}}),r.querySelectorAll("[data-del-tag]").forEach(M=>{M.onclick=()=>{let V=Number(M.dataset.delTag);(async()=>{try{await e.deleteTag(V,I.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),C===V&&p(),await t()}catch(F){k(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>p(),s.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let U=b.value?Number(b.value):null,M={name:f.value.trim(),color:$.value||"#4f8cff",description:h.value.trim(),sortOrder:Number(i.value)||0};C!==null?(U!==null?M.parentId=U:M.clearParentId=!0,w.value?M.defaultModel=w.value:M.clearDefaultModel=!0,E.value?M.defaultVerifyPreset=E.value:M.clearDefaultVerifyPreset=!0,d.value.trim()?M.promptHint=d.value.trim():M.clearPromptHint=!0,await e.updateTag(C,M),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(M.parentId=U),w.value&&(M.defaultModel=w.value),E.value&&(M.defaultVerifyPreset=E.value),d.value.trim()&&(M.promptHint=d.value.trim()),await e.createTag(M),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),p(),await t()}catch(U){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(P){u=P,p(),R(),a.classList.remove("hidden")},refresh(P){u=P,a.classList.contains("hidden")||R()}}}function Pe(e,t){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),s=document.getElementById("taskForm"),m=document.getElementById("inTitle"),f=document.getElementById("inDesc"),b=document.getElementById("inPriority"),$=document.getElementById("inMode"),h=document.getElementById("inAutoMerge"),w=document.getElementById("inParentTask"),E=document.getElementById("inAdapter"),d=document.getElementById("inModelSelect"),i=document.getElementById("customModelWrap"),I=document.getElementById("inCustomModel"),u=document.getElementById("inSaveCustomModel"),C=document.getElementById("inPreset"),D=document.getElementById("publishFieldWrap"),p=document.getElementById("inPublish"),B=document.getElementById("tagPicker"),R=document.getElementById("depSearchInput"),P=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),M=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),F=null,W=null,Q=new Set,X=new Set,Y=!1,ee=!1,J=(l,g)=>{if(!F)return;let x=F.modelsByAdapter?.[l]||[],T=x.some(N=>N.modelId.toLowerCase()===g.toLowerCase()),H=x.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`).join("");if(d.innerHTML=`${H}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,T){let N=x.find(j=>j.modelId.toLowerCase()===g.toLowerCase());d.value=N.modelId,i.classList.add("hidden"),I.value=""}else g?(d.value="__custom__",i.classList.remove("hidden"),I.value=g):x.length>0&&(d.value=x[0].modelId,i.classList.add("hidden"))},O=()=>{if(!F)return;let l=ie(F.snapshot.tags||[]);if(l.length===0){B.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}B.innerHTML=l.map(({tag:g,depth:x})=>{let T=X.has(g.id)?"checked":"",H=[g.defaultModel?`\u6A21\u578B:${g.defaultModel}`:"",g.defaultVerifyPreset?`\u9A8C\u8BC1:${g.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${x*14+4}px;">
          <input type="checkbox" value="${g.id}" ${T} />
          <span class="color-dot" style="background:${n(g.color)};"></span>
          <span>${n(g.name)}</span>
          ${H?`<span class="task-id">(${n(H)})</span>`:""}
        </label>
      `}).join(""),B.querySelectorAll('input[type="checkbox"]').forEach(g=>{g.onchange=()=>{let x=Number(g.value);g.checked?X.add(x):X.delete(x),!W&&F&&c(F.snapshot.tags)}})},c=l=>{let g=new Map(l.map(H=>[H.id,H])),x=null,T=null;for(let H of X){let N=H,j=new Set;for(;N&&!j.has(N);){j.add(N);let S=g.get(N);if(!S)break;!x&&S.defaultModel&&(x=S.defaultModel),!T&&S.defaultVerifyPreset&&(T=S.defaultVerifyPreset),N=S.parentId}}!Y&&x&&J(E.value,x),!ee&&T&&(C.value=T)},y=()=>{if(!F)return;let l=F.snapshot.tasks,g=new Map((F.snapshot.tags||[]).map(S=>[S.id,S])),x=new Map(l.map(S=>[S.id,S])),T=R.value.trim().toLowerCase(),H=P.checked,N=W?.id??-1;Q.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...Q].map(S=>{let A=x.get(S),ne=A?`#${A.id} ${A.title}`:`#${S}`;return`<span class="chip">#${S} ${n(A?A.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${S}" title="${n(ne)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(S=>{S.onclick=()=>{Q.delete(Number(S.dataset.removeDep)),y()}}));let j=l.filter(S=>S.id!==N&&S.status!=="Cancelled").filter(S=>H||S.status!=="Done"||Q.has(S.id)).filter(S=>{if(!T)return!0;let A=T.startsWith("#")?T.slice(1):T,ne=(S.tagIds||[]).map(K=>g.get(K)?.name||"").join(" ").toLowerCase();return String(S.id).includes(A)||S.title.toLowerCase().includes(T)||(G[S.status]||S.status).toLowerCase().includes(T)||ne.includes(T)}).sort((S,A)=>{let ne=S.status==="Done"?1:0,K=A.status==="Done"?1:0;return ne!==K?ne-K:A.id-S.id});M.innerHTML=j.length>0?j.slice(0,80).map(S=>{let A=Q.has(S.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${S.id}" ${A} />
              <span class="status-badge st-${n(S.status)}">${n(G[S.status]||S.status)}</span>
              <span class="task-id">#${S.id}</span>
              <span class="picker-text">${n(S.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',M.querySelectorAll('input[type="checkbox"]').forEach(S=>{S.onchange=()=>{let A=Number(S.value);S.checked?Q.add(A):Q.delete(A),y()}})};E.onchange=()=>{let l=d.value==="__custom__"?I.value.trim():d.value;J(E.value,l)},d.onchange=()=>{Y=!0,d.value==="__custom__"?(i.classList.remove("hidden"),I.focus()):i.classList.add("hidden")},C.onchange=()=>{ee=!0},R.oninput=y,P.onchange=y;let v=(l,g,x,T,H,N)=>{F=l,E.innerHTML=l.adapters.map(A=>`<option value="${n(A.name)}">${n(A.name)} (${A.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),E.value=T;let j=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];C.innerHTML=j.map(A=>`<option value="${n(A)}">${A==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":A==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(A)}</option>`).join(""),C.value=j.includes(N)?N:"default";let S=l.snapshot.tasks.filter(A=>A.id!==g&&A.status!=="Cancelled");w.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...S.map(A=>`<option value="${A.id}">#${A.id} [${n(G[A.status]||A.status)}] ${n(A.title)}</option>`)].join(""),w.value=x?String(x):"",J(T,H),R.value="",P.checked=!1,u.checked=!1,O(),y()},L=(l,g=null)=>{W=null,Y=!1,ee=!1,Q=new Set,X=new Set,r.textContent=g?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${g}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",V.textContent="\u521B\u5EFA\u5DE5\u5355",D.classList.remove("hidden"),s.reset(),b.value="50",$.value="AutoImplement",h.value=l.config.autoMergeByDefault?"true":"false",p.checked=!0,v(l,null,g,l.config.defaultAdapter||"antigravity",l.config.defaultModel||"pro","default"),a.classList.remove("hidden"),m.focus()},o=(l,g)=>{W=g,Y=!0,ee=!0,Q=new Set(g.dependencyIds||[]),X=new Set(g.tagIds||[]),r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${g.id}`,V.textContent="\u4FDD\u5B58\u4FEE\u6539",D.classList.add("hidden"),m.value=g.title,f.value=g.description,b.value=String(g.priority),$.value=g.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",h.value=g.autoMerge?"true":"false",v(l,g.id,g.parentTaskId??null,g.adapterName,g.model,g.verifyPreset),a.classList.remove("hidden")},_=()=>{a.classList.add("hidden"),W=null};return document.getElementById("closeTaskModalBtn").onclick=_,document.getElementById("cancelTaskModalBtn").onclick=_,s.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let g=E.value,x=d.value==="__custom__",T=x?I.value.trim():d.value;if(!T){k("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}x&&u.checked&&await e.saveModel(g,T,T,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let H=w.value,N=H?Number(H):void 0,j={title:m.value.trim(),description:f.value.trim(),priority:Number(b.value),executionMode:$.value,autoMerge:h.value==="true",adapterName:g,model:T,verifyPreset:C.value,dependencyIds:[...Q],tagIds:[...X]};if(W)N?j.parentTaskId=N:j.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(W.status)||delete j.dependencyIds,await e.updateTask(W.id,j),k(`\u5DE5\u5355 #${W.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{N&&(j.parentTaskId=N),j.publishImmediately=p.checked;let S=await e.createTask(j);k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${S.id}`)}_(),await t()}catch(g){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${g.message}`)}})()}),{openCreate:L,openEdit:o,close:_}}function Ce(e,t,a,r,s){let{snapshot:m}=a,f=new Map(m.tags.map(i=>[i.id,i])),b=new Map((m.scheduledTasks||[]).map(i=>[i.id,i])),$=new Map;for(let i of m.scheduledTasks||[])if(i.hasOverlapWarning&&i.lastTaskId){let I=$.get(i.lastTaskId)||[];I.push(i),$.set(i.lastTaskId,I)}let h=new Set(m.staleSessionTaskIds||[]),w=m.unreadMessageCounts||{},E=Ne(m.tasks,m.subtaskProgressByTaskId),d=$e(a.testQueue);t.innerHTML=[`<button class="tab-btn ${r==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${m.tasks.length})</button>`,...he.map(i=>{let I=m.tasks.filter(u=>i.statuses.includes(u.status)).length;return`<button class="tab-btn ${r===i.key?"active":""}" data-tab="${i.key}">${n(i.title)} (${I})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(i=>{i.onclick=()=>s.onMobileTabChange(i.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=he.map(i=>{let I=m.tasks.filter(D=>i.statuses.includes(D.status)),u=r!=="all"&&r!==i.key?"mobile-hidden":"",C=I.map(D=>We(D,a,f,b,$,h,w,E,d)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${u}">
        <div class="column-header">
          <span>${n(i.title)}</span>
          <span class="column-count">${I.length}</span>
        </div>
        <div class="column-list">${C}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(i=>{i.onclick=()=>s.onSelectTask(Number(i.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(i=>{i.onclick=I=>{I.stopPropagation(),s.onForceWake(Number(i.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(i=>{i.onclick=I=>{I.stopPropagation(),s.onArchiveTask(Number(i.dataset.taskId),i.dataset.nextArchived==="true")}})}function Ne(e,t){let a=new Map;if(t){for(let[s,m]of Object.entries(t)){let f=Number(s);Number.isFinite(f)&&m&&m.totalCount>0&&a.set(f,m)}return a}let r=new Map;for(let s of e){if(!s.parentTaskId)continue;let m=r.get(s.parentTaskId)||[];m.push(s),r.set(s.parentTaskId,m)}for(let[s,m]of r.entries()){let f=le(m);f&&a.set(s,f)}return a}function We(e,t,a,r,s,m,f,b,$){let h=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&h.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let p=r.get(e.scheduledTaskId),B=p?`\u23F1 ${p.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;h.push(`<span class="tag tag-schedule">${n(B)}</span>`)}for(let p of e.tagIds||[]){let B=a.get(p);B&&h.push(`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`)}if(e.executionMode==="PlanOnly"&&h.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&h.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(h.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&h.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let p=(t.connectedWaiterTaskIds||[]).includes(e.id);h.push(`<span class="tag ${p?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${p?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let p=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),B=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(R=>`#${R}`).join(","):"\u4FE1\u7BB1";h.push(`<span class="tag tag-wait">\u7B49 ${B} \xB7 ${n(pe(e.waitTimeoutAtUtc))}</span>`),h.push(`<span class="tag ${p?"tag-hash":"tag-warn"}">${p?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let p=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);h.push(`<span class="tag ${p?"tag-hash":""}">${p?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&h.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&h.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(p=>`#${p}`).join(",")}</span>`),e.mergedCommitHash?h.push(`<span class="tag tag-hash">${n(se(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&h.push(`<span class="tag tag-branch">\u5206\u652F@${n(se(e.deliveredBranchHash))}</span>`);let w=f[String(e.id)]||0;w>0&&h.push(`<span class="tag tag-msg">\u2709 ${w} \u672A\u8BFB</span>`);let E=s.get(e.id)||[];for(let p of E)h.push(`<span class="tag tag-err" title="${n(p.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(p.name)} (\u8DF3${p.skippedCount}\u6B21)</span>`);m.has(e.id)&&h.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&h.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let d=[];e.status==="Waiting"&&d.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let i=d.length>0?`<div class="action-bar" style="margin-top:6px;">${d.join("")}</div>`:"",I=E.length>0?"card-schedule-warn":"",u=e.isArchived?"card-archived":"",C=ce(b.get(e.id),"card"),D=Ie($.get(e.id),e.status);return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${I} ${u}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(G[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${C}
      ${D}
      <div class="card-meta">${h.join("")}</div>
      ${i}
    </article>
  `}var fe=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)",color:"#4f8cff",strokeWidth:2.2,fillArea:"rgba(79,140,255,0.16)",swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a855f7",strokeWidth:2.2,fillArea:"rgba(168,85,247,0.14)",swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 2.5",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:2,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:2,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f5b642",strokeWidth:1.9,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],de=new Set,me=null;function xe(e,t,a,r){me&&(me.disconnect(),me=null),e.className="timeline-page";let s=new Map(a.map(u=>[u.id,u])),m=new Date(t.windowStartUtc).getTime(),f=Math.max(m+6e4,new Date(t.windowEndUtc).getTime()),b=f-m,$=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u5CF0\u503C\u6D4B\u8BD5\u5E76\u53D1",value:`${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??2}`,accent:"#a855f7"},{label:"\u5E73\u5747\u6D4B\u8BD5\u5E76\u53D1",value:String(t.averageTestConcurrency??0),accent:"#c084fc"},{label:"\u5CF0\u503C\u6D4B\u8BD5\u6392\u961F",value:`${t.peakQueuedTestCount??0} (\u5747 ${t.averageQueuedTestCount??0})`,accent:"#ec4899"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(u=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(u.status)).map(u=>({label:`${G[u.status]||u.status} \u5E73\u5747\u8017\u65F6`,value:`${ae(u.averageSeconds)} (${u.spanCount}\u6B21)`,accent:re[u.status]||"var(--text-muted)"}))],h=Date.now(),w=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(u=>{let C=u.tagIds.map(p=>{let B=s.get(p);return B?`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`:""}).join(""),D=u.spans.map(p=>{let B=Math.max(m,new Date(p.startedAtUtc).getTime()),R=Math.min(f,p.endedAtUtc?new Date(p.endedAtUtc).getTime():h);if(R<=B)return"";let P=(B-m)/b*100,U=Math.max(.5,(R-B)/b*100),M=re[p.status]||"#64748b",V=Math.max(0,(R-B)/1e3),F=`${G[p.status]||p.status}\uFF08\u7B2C ${p.attempt} \u6B21\uFF09
${te(p.startedAtUtc)} ~ ${p.endedAtUtc?te(p.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${ae(V)}${p.note?`
\u8BF4\u660E\uFF1A${p.note}`:""}`;return`<div class="gantt-seg" style="left:${P.toFixed(3)}%;width:${U.toFixed(3)}%;background:${M};" title="${n(F)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${u.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${u.taskId}</span>
                <span>${n(u.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(u.currentStatus)}">${n(G[u.currentStatus]||u.currentStatus)}</span>
                <span class="task-id">${n(u.model)}</span>
                ${C}
              </div>
            </div>
            <div class="gantt-track">${D}</div>
          </div>
        `}).join(""),E=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(u=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${re[u]};"></i>
      ${n(G[u])}
    </span>
  `).join(""),d=fe.map(u=>`
      <button type="button" class="legend-item legend-toggle ${de.has(u.key)?"is-hidden":""}" data-series-toggle="${u.key}" title="\u70B9\u51FB\u663E\u793A/\u9690\u85CF\u8BE5\u66F2\u7EBF">
        <i class="${u.swatchClass}" style="border-top-color:${u.color};"></i>
        <span>${n(u.label)}</span>
      </button>
    `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${$.map(u=>`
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
          <span class="task-id">${oe(t.windowStartUtc)} \uFF5E ${oe(t.windowEndUtc)} \xB7 \u91CD\u53E0\u6570\u503C\u81EA\u52A8\u5206\u8F68\u9519\u4F4D\uFF0C\u70B9\u51FB\u56FE\u4F8B\u53EF\u5F00\u5173\u66F2\u7EBF</span>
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
          <span>${oe(t.windowStartUtc)}</span>
          <span>${oe(new Date(m+b*.25).toISOString())}</span>
          <span>${oe(new Date(m+b*.5).toISOString())}</span>
          <span>${oe(new Date(m+b*.75).toISOString())}</span>
          <span>${oe(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${w}</div>
    </section>
  `;let i=e.querySelector("#concurrencyChartWrap"),I=()=>{if(!i)return;let u=Math.floor(i.clientWidth||e.clientWidth-52||920),C=Math.max(460,u);je(i,t,m,f,C)};if(e.querySelectorAll("[data-series-toggle]").forEach(u=>{u.onclick=()=>{let C=u.dataset.seriesToggle;de.has(C)?(de.delete(C),u.classList.remove("is-hidden")):(de.add(C),u.classList.add("is-hidden")),I()}}),I(),i&&typeof ResizeObserver<"u"){let u=Math.floor(i.clientWidth);me=new ResizeObserver(C=>{let D=Math.floor(C[0]?.contentRect.width||0);D>0&&Math.abs(D-u)>=8&&(u=D,I())}),me.observe(i)}e.querySelectorAll(".gantt-row").forEach(u=>{u.onclick=()=>r(Number(u.dataset.taskId))})}function je(e,t,a,r,s){let w=Math.max(120,s-40-18),E=164,d=Math.max(1,r-a),i=t.concurrencySeries||[],I=fe.filter(l=>!de.has(l.key)),u=i.reduce((l,g)=>Math.max(l,g.activeExecutionCount,g.activeTestCount??0,g.queuedTestCount??0,g.waitingCount,g.mergeQueuedCount,g.planReadyCount),0),C=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,u+1,2),D=l=>40+(l-a)/d*w,p=l=>16+E-l/C*E,B=E/C,R=Math.min(3.4,Math.max(2,B*.22)),P=18,U=16+E-1.5,M=i.map(l=>new Date(l.atUtc).getTime()),V=new Map;for(let l of I)V.set(l.key,new Array(i.length));for(let l=0;l<i.length;l++){let g=i[l],x=new Map;for(let T of I){let H=T.pick(g),N=x.get(H)||[];N.push(T),x.set(H,N)}for(let[T,H]of x.entries()){let N=p(T),j=H.length;for(let S=0;S<j;S++){let A=N;if(j>1)if(T===0)A=U-(j-1-S)*R;else{let ne=S-(j-1)/2;A=N+ne*R}else T===0&&(A=U);A=Math.max(P,Math.min(U,A)),V.get(H[S].key)[l]=A}}}let F=l=>{if(i.length===0)return"";let g=V.get(l.key);if(!g||g.length===0)return"";let x=`M ${D(M[0]).toFixed(1)} ${g[0].toFixed(1)}`;for(let T=1;T<i.length;T++){let H=g[T-1].toFixed(1),N=D(M[T]).toFixed(1),j=g[T].toFixed(1);x+=` L ${N} ${H} L ${N} ${j}`}return x},W=()=>{if(i.length===0||de.has("active"))return"";let l=`M ${D(M[0]).toFixed(1)} ${p(i[0].activeExecutionCount).toFixed(1)}`;for(let H=1;H<i.length;H++){let N=p(i[H-1].activeExecutionCount).toFixed(1),j=D(M[H]).toFixed(1),S=p(i[H].activeExecutionCount).toFixed(1);l+=` L ${j} ${N} L ${j} ${S}`}let g=D(M[i.length-1]).toFixed(1),x=D(M[0]).toFixed(1),T=(16+E).toFixed(1);return`${l} L ${g} ${T} L ${x} ${T} Z`},Q=[],X=C>8?Math.ceil(C/5):1;for(let l=0;l<=C;l+=X){let g=p(l);Q.push(`
      <line x1="40" y1="${g.toFixed(1)}" x2="${s-18}" y2="${g.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="32" y="${(g+3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${l}</text>
    `)}let Y=s>=1400?9:s>=960?7:s>=620?5:3,ee=[];for(let l=0;l<Y;l++){let g=Y===1?0:l/(Y-1),x=40+g*w,T=l===0?"start":l===Y-1?"end":"middle",H=oe(new Date(a+g*d).toISOString());ee.push(`
      <line x1="${x.toFixed(1)}" y1="16" x2="${x.toFixed(1)}" y2="${(16+E).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="202" text-anchor="${T}" fill="#93a0b8" font-size="11">${H}</text>
    `)}let J=p(t.maxConcurrency),O=W(),c=I.map(l=>{let g=F(l);if(!g)return"";let x=l.dashArray?` stroke-dasharray="${l.dashArray}"`:"";return`<path d="${g}" fill="none" stroke="${l.color}" stroke-width="${l.strokeWidth}"${x} stroke-linejoin="round" stroke-linecap="round" />`}).join(""),y=I.map(l=>`<circle data-hover-dot="${l.key}" cx="0" cy="0" r="3.6" fill="${l.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`).join("");if(e.innerHTML=`
    <svg width="${s}" height="210" viewBox="0 0 ${s} 210" class="concurrency-svg">
      ${Q.join("")}
      ${ee.join("")}
      <line x1="40" y1="${J.toFixed(1)}" x2="${s-18}" y2="${J.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${O?`<path d="${O}" fill="rgba(79,140,255,0.16)" />`:""}
      ${c}
      <line id="chartHoverLine" x1="0" y1="16" x2="0" y2="${(16+E).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${y}
      <rect id="chartHoverOverlay" x="40" y="16" width="${w}" height="${E}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `,i.length===0)return;let v=e.querySelector("#chartHoverOverlay"),L=e.querySelector("#chartHoverLine"),o=e.querySelector("#chartTooltip");if(!v||!L||!o)return;let _=()=>{L.style.display="none",o.classList.add("hidden"),e.querySelectorAll("[data-hover-dot]").forEach(l=>{l.style.display="none"})};v.onmouseleave=_,v.onmousemove=l=>{let g=v.getBoundingClientRect(),x=Math.max(0,Math.min(w,l.clientX-g.left)),T=a+x/w*d,H=0;for(let Z=0;Z<M.length&&M[Z]<=T;Z++)H=Z;let N=i[H],j=40+x;L.setAttribute("x1",j.toFixed(1)),L.setAttribute("x2",j.toFixed(1)),L.style.display="";for(let Z of I){let z=e.querySelector(`[data-hover-dot="${Z.key}"]`),ue=V.get(Z.key);z&&ue&&(z.setAttribute("cx",j.toFixed(1)),z.setAttribute("cy",ue[H].toFixed(1)),z.style.display="")}let S=fe.map(Z=>{let z=Z.pick(N);return`
        <div class="chart-tooltip-row" ${de.has(Z.key)?'style="opacity:0.45;"':""}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${Z.color};"></i>
            ${n(Z.label)}
          </span>
          <span class="chart-tooltip-val">${z}</span>
        </div>
      `}).join("");o.innerHTML=`
      <div class="chart-tooltip-time">${n(te(new Date(T).toISOString()))}</div>
      ${S}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>\u5E76\u53D1\u4E0A\u9650</span>
        <span class="chart-tooltip-val">${t.maxConcurrency}</span>
      </div>
    `,o.classList.remove("hidden");let A=o.offsetWidth||190,ne=j+12,K=ne+A>s-6?Math.max(44,j-A-12):ne;o.style.left=`${K.toFixed(0)}px`}}function Le(e,t,a,r){e.className="tree-page";let s=t.snapshot.tasks,m=new Map(t.snapshot.tags.map(i=>[i.id,i])),f=new Map(s.map(i=>[i.id,i])),b=new Map;for(let i of s){let I=i.parentTaskId&&f.has(i.parentTaskId)?i.parentTaskId:null,u=b.get(I)||[];u.push(i),b.set(I,u)}for(let i of b.values())i.sort((I,u)=>u.priority-I.priority||I.id-u.id);let $=new Set,h=t.snapshot.subtaskProgressByTaskId||{},w=(i,I)=>{if($.has(i.id))return"";$.add(i.id);let u=b.get(i.id)||[],C=h[String(i.id)]||le(u),D=ce(C,"tree"),p=(i.tagIds||[]).map(P=>{let U=m.get(P);return U?`<span class="tag tag-custom" style="border-color:${n(U.color)};color:${n(U.color)};">${n(U.name)}</span>`:""}).join(""),B=i.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${i.dependencyIds.map(P=>`#${P}`).join(", ")}</span>`:"",R=i.mergedCommitHash?`<span class="tag tag-hash">${n(se(i.mergedCommitHash))}</span>`:i.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(se(i.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${I*22}px;">
        <div class="tree-node-card" data-task-id="${i.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(i.status)}">${n(G[i.status]||i.status)}</span>
            <span class="task-id">#${i.id}</span>
            <strong class="tree-node-title">${n(i.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${i.priority}</span>
            <span class="tag">${n(i.model)}</span>
            ${D}
            ${p}
            ${B}
            ${R}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${i.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${u.map(P=>w(P,I+1)).join("")}
      </div>
    `},E=b.get(null)||[],d=E.length>0?E.map(i=>w(i,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${s.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${d}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(i=>{i.onclick=()=>a(Number(i.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(i=>{i.onclick=I=>{I.stopPropagation(),r(Number(i.dataset.parentId))}})}function He(e){let t=null,a=null,r=null,s="board",m="all",f=!1,b,$={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},h=document.getElementById("mainContent"),w=document.getElementById("filterTabs"),E=document.getElementById("scheduleWarningBar"),d=document.getElementById("scheduleManagerBtn"),i=document.getElementById("filterTimePreset"),I=document.getElementById("customTimeWrap"),u=document.getElementById("filterCustomFrom"),C=document.getElementById("filterCustomTo"),D=document.getElementById("filterTerminalOnly"),p=document.getElementById("filterTagSelect"),B=document.getElementById("filterIncludeChildTags"),R=document.getElementById("filterIncludeArchived"),P=document.getElementById("filterSearch"),U=document.getElementById("filterCountBadge"),M=Pe(e,async()=>{await O(!1)}),V=Be(e,async()=>{await O(!1)}),F=Me(e,async()=>{await O(!1)}),W=Ee(e,async()=>{await O(!1)},c=>{J(c,!1)});function Q(c,y){if(t){k(`${c}\uFF1A${y}`);return}h.className="timeline-page",h.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(y)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let v=document.getElementById("retryBootBtn");v&&(v.onclick=()=>{O(!1)})}function X(){if(!t)return;let{snapshot:c,adapters:y}=t;document.getElementById("repoBadge").textContent=`${c.repositoryName} (${c.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${c.activeSlotCount} / ${c.maxConcurrency}`;let v=t.testQueue,L=v?.maxConcurrentTestRuns??c.maxConcurrentTestRuns??1,o=v?.activeCount??0,_=v?.queuedCount??0,l=document.getElementById("testSlotBadge");if(l.textContent=_>0?`\u6D4B\u8BD5/\u5408\u5E76 ${o}/${L} \xB7 \u6392\u961F ${_}`:`\u6D4B\u8BD5/\u5408\u5E76 ${o}/${L}`,v){let K=v.running.map(z=>{let ue=(z.totalStepCount||0)>0?` ${z.currentStepIndex||(z.completedStepCount||0)+1}/${z.totalStepCount}`:"",Re=z.currentStepCommand?`: ${z.currentStepCommand}`:"";return`#${z.taskId}(${z.kind}${ue}${Re})`}).join(`
  `)||"\u65E0",Z=v.queued.map(z=>`#${z.taskId}(${z.kind}, \u7B2C${z.queuePosition}\u4F4D)`).join(", ")||"\u65E0";l.title=`\u6258\u7BA1\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650\uFF1A${L}
\u8FD0\u884C\u4E2D\uFF1A
  ${K}
\u6392\u961F\u4E2D\uFF1A${Z}`}let g=Math.max(1,c.totalLogicalProcessors??16),x=c.testMaxCpuCores??0,T=document.getElementById("cpuCoresBadge");x>0&&x<g?(T.textContent=`\u6D4B\u8BD5\u6838\u6570 ${x}/${g}`,T.title=`\u540E\u53F0\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u9650\u5236\u6700\u591A\u4F7F\u7528 ${x}/${g} \u4E2A\u903B\u8F91\u6838\uFF08\u4E0B\u4E00\u6784\u5EFA/\u6D4B\u8BD5\u6B65\u9AA4\u7ACB\u5373\u751F\u6548\uFF1B\u70B9 + \u8C03\u81F3\u6EE1\u6838\u5373\u4E0D\u9650\uFF09`):(T.textContent=`\u6D4B\u8BD5\u6838\u6570 \u4E0D\u9650(${g})`,T.title=`\u5F53\u524D\u672A\u9650\u5236\u540E\u53F0\u6D4B\u8BD5\u4E0E\u5408\u5E76\u9A8C\u8BC1\u7684\u903B\u8F91\u6838\u6570\uFF08\u5171 ${g} \u903B\u8F91\u6838\uFF1B\u70B9 - \u53EF\u9650\u6838\u964D\u6E29\u964D\u566A\uFF09`);let H=document.getElementById("mergeLockBadge");c.mergeLockTaskId?(H.classList.remove("hidden"),H.textContent=`\u{1F512} \u5408\u5E76\u72EC\u5360 #${c.mergeLockTaskId}`,H.title=`\u5DE5\u5355 #${c.mergeLockTaskId} \u9047\u5230\u5408\u5E76\u51B2\u7A81\u6B63\u5728\u4FEE\u590D\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165\uFF0C\u76F4\u81F3\u5176\u5408\u5165\u6210\u529F\u6216\u8F6C\u4E3A\u9700\u4ECB\u5165\uFF1B\u70B9\u51FB\u53EF\u624B\u52A8\u89E3\u9501`):H.classList.add("hidden"),document.getElementById("adapterBadges").innerHTML=y.map(K=>`<span class="pill ${K.isAvailable?"pill-ok":"pill-warn"}" title="${n(K.statusSummary)}">${n(K.name)}: ${K.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let N=document.getElementById("pauseDispatchBtn");N.textContent=c.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",N.className=c.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let j=c.scheduledTasks||[],S=j.filter(K=>K.hasOverlapWarning);if(S.length>0)d.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${S.length}`,d.className="btn btn-danger btn-sm";else{let K=j.filter(Z=>Z.enabled).length;d.textContent=K>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${K})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",d.className="btn btn-sm"}ee(S);let A=ie(c.tags||[]),ne=$.selectedTagId!==null?String($.selectedTagId):"";p.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...A.map(K=>`<option value="${K.tag.id}">${"\u3000".repeat(K.depth)}${n(K.tag.name)}</option>`)].join(""),p.value=ne,U.textContent=`\u663E\u793A ${c.tasks.length} / \u5171 ${c.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",s==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",s==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",s==="tree")}function Y(){t&&(X(),s==="board"?(w.classList.remove("force-hidden"),Ce(h,w,t,m,{onSelectTask:c=>{J(c,!1)},onForceWake:c=>{(async()=>{try{await e.forceWake(c,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${c} \u5DF2\u5F3A\u5236\u5524\u9192`),await O(!1)}catch(y){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${y.message}`)}})()},onArchiveTask:(c,y)=>{(async()=>{try{let v=await e.archiveTask(c,y);k(v.message||(y?`\u5DE5\u5355 #${c} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`)),y&&r===c&&(r=null,document.getElementById("detailDrawer").classList.add("hidden")),await O(!1)}catch(v){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${v.message}`)}})()},onMobileTabChange:c=>{m=c,Y()}})):s==="timeline"?(w.classList.add("force-hidden"),a?xe(h,a,t.snapshot.tags||[],c=>{J(c,!1)}):(h.className="timeline-page",h.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(w.classList.add("force-hidden"),Le(h,t,c=>{J(c,!1)},c=>{t&&M.openCreate(t,c)})),V.refresh(t),F.refresh(t),W.refresh(t))}function ee(c){if(c.length===0){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=c.map(y=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(y.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${y.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${y.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${y.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${y.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${y.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),E.querySelectorAll("[data-warn-jump-task]").forEach(y=>{y.onclick=()=>{J(Number(y.dataset.warnJumpTask),!1)}}),E.querySelectorAll("[data-warn-open-sch]").forEach(y=>{y.onclick=()=>{t&&W.open(t)}}),E.querySelectorAll("[data-warn-clear-sch]").forEach(y=>{y.onclick=()=>{let v=Number(y.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(v),k("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await O(!1)}catch(L){k(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${L.message}`)}})()}})}async function J(c,y){try{r=c;let v=await e.getTask(c);we(v,e,{onRefresh:()=>O(!0),onSelectTask:L=>{J(L,!1)},onEditTask:L=>{t&&M.openEdit(t,L)},onCreateSubtask:L=>{t&&M.openCreate(t,L)},onCloseDrawer:()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(v){y||k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${v.message}`)}}async function O(c=!1){if(!f){f=!0;try{let y=ke($);t=await e.getSnapshot(y),s==="timeline"&&(a=await e.getTimeline(y)),Y(),r!==null&&await J(r,!0)}catch(y){let v=y.message||String(y);t?c||k(`\u5237\u65B0\u5931\u8D25\uFF1A${v}`):Q("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",v)}finally{f=!1}}}document.getElementById("refreshBtn").onclick=()=>{O(!1)},document.getElementById("createBtn").onclick=()=>{t&&M.openCreate(t,null)},d.onclick=()=>{t&&W.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&V.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&F.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{s="board",Y()},document.getElementById("viewTimelineBtn").onclick=()=>{s="timeline",Y(),O(!1)},document.getElementById("viewTreeBtn").onclick=()=>{s="tree",Y()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(c,void 0),k(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await O(!1)}catch(y){k(`\u5207\u6362\u5931\u8D25\uFF1A${y.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let c=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,c).then(()=>O(!1)).catch(y=>k(y.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let c=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,c).then(()=>O(!1)).catch(y=>k(y.message))},document.getElementById("decTestConcBtn").onclick=()=>{if(!t)return;let c=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,y=Math.max(1,c-1);e.updateRuntime(void 0,void 0,y).then(()=>(k(`\u6D4B\u8BD5/\u5408\u5E76\u5E76\u53D1\u4E0A\u9650\u5DF2\u8C03\u6574\u4E3A ${y}`),O(!1))).catch(v=>k(v.message))},document.getElementById("incTestConcBtn").onclick=()=>{if(!t)return;let c=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,y=Math.min(16,c+1);e.updateRuntime(void 0,void 0,y).then(()=>(k(`\u6D4B\u8BD5/\u5408\u5E76\u5E76\u53D1\u4E0A\u9650\u5DF2\u8C03\u6574\u4E3A ${y}`),O(!1))).catch(v=>k(v.message))},document.getElementById("decCpuCoresBtn").onclick=()=>{if(!t)return;let c=Math.max(1,t.snapshot.totalLogicalProcessors??16);if(c<=1)return;let y=t.snapshot.testMaxCpuCores??0,v=y<=0||y>=c?c-1:Math.max(1,y-1);e.updateRuntime(void 0,void 0,void 0,v).then(()=>(k(`\u540E\u53F0\u6D4B\u8BD5\u6838\u6570\u5DF2\u9650\u5236\u4E3A ${v}/${c} \u6838\uFF08\u4E0B\u4E00\u6B65\u9AA4\u751F\u6548\uFF09`),O(!1))).catch(L=>k(L.message))},document.getElementById("incCpuCoresBtn").onclick=()=>{if(!t)return;let c=Math.max(1,t.snapshot.totalLogicalProcessors??16),y=t.snapshot.testMaxCpuCores??0;if(y<=0||y>=c){k(`\u5F53\u524D\u5DF2\u4E3A\u4E0D\u9650\uFF08\u5168\u90E8 ${c} \u4E2A\u903B\u8F91\u6838\uFF09`);return}let v=y+1>=c?0:y+1,L=v===0?`\u4E0D\u9650\uFF08\u5168\u90E8 ${c} \u6838\uFF09`:`${v}/${c} \u6838`;e.updateRuntime(void 0,void 0,void 0,v).then(()=>(k(`\u540E\u53F0\u6D4B\u8BD5\u6838\u6570\u5DF2\u8C03\u6574\u4E3A ${L}\uFF08\u4E0B\u4E00\u6B65\u9AA4\u751F\u6548\uFF09`),O(!1))).catch(o=>k(o.message))},document.getElementById("mergeLockBadge").onclick=()=>{if(!t?.snapshot.mergeLockTaskId)return;let c=t.snapshot.mergeLockTaskId;window.confirm(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${c} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`)&&e.updateRuntime(void 0,void 0,void 0,void 0,!0).then(()=>(k(`\u5DF2\u624B\u52A8\u89E3\u9664 #${c} \u7684\u5408\u5E76\u72EC\u5360\u9501`),O(!1))).catch(y=>k(y.message))},i.onchange=()=>{$.timePreset=i.value,I.classList.toggle("hidden",$.timePreset!=="custom"),O(!1)},u.onchange=()=>{$.customFrom=u.value,O(!1)},C.onchange=()=>{$.customTo=C.value,O(!1)},D.onchange=()=>{$.filterTerminalOnly=D.checked,O(!1)},p.onchange=()=>{$.selectedTagId=p.value?Number(p.value):null,O(!1)},B.onchange=()=>{$.includeChildTags=B.checked,O(!1)},R.onchange=()=>{$.includeArchived=R.checked,O(!1)},P.oninput=()=>{$.search=P.value,window.clearTimeout(b),b=window.setTimeout(()=>{O(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{$.timePreset="all",$.customFrom="",$.customTo="",$.filterTerminalOnly=!0,$.search="",$.selectedTagId=null,$.includeChildTags=!0,$.includeArchived=!1,i.value="all",I.classList.add("hidden"),u.value="",C.value="",D.checked=!0,p.value="",B.checked=!0,R.checked=!1,P.value="",O(!1)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let y=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${y.id}`),await O(!1)}catch(y){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${y.message}`)}})()}),window.addEventListener("error",c=>{Q("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let y=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Q("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",y)}),(async()=>{try{await e.connect(c=>{t=c,Y()},()=>{O(!0)},c=>{let y=document.getElementById("bootSubText");y&&!t&&(y.textContent=c)}),t||await O(!1)}catch(c){Q("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function Ae(e){let t=new URLSearchParams;for(let[r,s]of Object.entries(e))s==null||s===""||(Array.isArray(s)?s.length>0&&t.set(r,s.join(",")):t.set(r,String(s)));let a=t.toString();return a?`?${a}`:""}async function q(e,t={}){let a=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),r=await a.text(),s=r?JSON.parse(r):{};if(!a.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${a.status}\uFF09`);return s}var ge=class{mode="web";async connect(t,a){let r=()=>{let s=new EventSource("/api/events");s.addEventListener("board_changed",()=>a()),s.onerror=()=>{s.close(),window.setTimeout(r,3e3)}};r()}getSnapshot(t){return q(`/api/board${Ae(t)}`)}getTask(t){return q(`/api/tasks/${t}`)}createTask(t){return q("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,a){return q(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(a)})}attachSession(t){return q("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return q(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return q(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,a){return q(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:a})})}submitForMerge(t,a){return q(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:a})})}completeTask(t,a){return q(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:a})})}retryTask(t){return q(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,a,r=!1){return q(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:a,includeSubtasks:r})})}cancelTask(t,a,r){return q(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:a,cleanupWorktree:r})})}forceWake(t,a){return q(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:a})})}getTimeline(t){return q(`/api/analytics/timeline${Ae(t)}`)}inspectCommits(t){return q(`/api/tasks/${t}/commits`)}sendMessage(t,a,r){return q(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:r,content:a})})}ackMessages(t){return q(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return q("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,a){return q(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(a)})}deleteTag(t,a){return q(`/api/tags/${t}?policy=${encodeURIComponent(a)}`,{method:"DELETE"})}saveModel(t,a,r,s){return q("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:a,displayName:r,description:s})})}deleteModel(t,a){return q(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(a)}`,{method:"DELETE"})}updateRuntime(t,a,r,s,m){return q("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:a,maxConcurrentTestRuns:r,testMaxCpuCores:s,clearMergeLock:m})})}listOrphanWorktrees(){return q("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,a){return q("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:a})})}createSchedule(t){return q("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,a){return q(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(a)})}deleteSchedule(t){return q(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,a){return q(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:a})})}triggerScheduleNow(t){return q(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return q(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};He(new ge);})();
