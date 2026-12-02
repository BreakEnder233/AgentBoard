(()=>{var he=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],K={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ie={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},ye={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function te(e){return e?e.slice(0,10):""}function X(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function se(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0"),a=String(t.getHours()).padStart(2,"0"),m=String(t.getMinutes()).padStart(2,"0");return`${s}-${r} ${a}:${m}`}function ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),r=t%60;if(s<60)return r>0?`${s}m ${r}s`:`${s}m`;let a=Math.floor(s/60),m=s%60;return m>0?`${a}h ${m}m`:`${a}h`}function me(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${ne(t)}`}function T(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function ae(e){let t=new Map,s=new Set(e.map(h=>h.id));for(let h of e){let k=h.parentId&&s.has(h.parentId)?h.parentId:null,v=t.get(k)||[];v.push(h),t.set(k,v)}for(let h of t.values())h.sort((k,v)=>k.sortOrder-v.sortOrder||k.id-v.id);let r=[],a=new Set,m=(h,k,v)=>{let p=t.get(h)||[];for(let w of p){if(a.has(w.id))continue;a.add(w.id);let E=v?`${v} / ${w.name}`:w.name;r.push({tag:w,depth:k,fullPath:E}),m(w.id,k+1,E)}};return m(null,0,""),r}function ke(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:e.includeArchived},s=new Date;if(e.timePreset==="today"){let r=new Date(s.getFullYear(),s.getMonth(),s.getDate());t.fromUtc=r.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),t.toUtc=r.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e){if(!e||e.length===0)return null;let t=0,s=0,r=0,a=0;for(let k of e)k.status==="Done"?t++:k.status==="Cancelled"?s++:k.status==="Failed"?r++:a++;let m=e.length-s,h=m>0?Math.round(t*1e3/m)/10:0;return{totalCount:e.length,effectiveTotalCount:m,completedCount:t,cancelledCount:s,activeCount:a,failedCount:r,completionPercent:h}}function ce(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),r=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,a=e.failedCount>0,m=r?"subtask-progress-fill is-done":a?"subtask-progress-fill is-warn":"subtask-progress-fill",h=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&h.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&h.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&h.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let k=h.join(" \xB7 "),v=a?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",p=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(k)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${m}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${r?"is-done":""}">${n(p)} \xB7 ${s}%</span>
        ${v}
      </span>
    `;if(t==="detail"){let w=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&w.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&w.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&w.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(k)}">
        <div class="subtask-progress-head">
          <span>${w.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${r?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${m}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(k)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(p)} ${v}</span>
        <strong class="subtask-progress-pct ${r?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${m}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function $e(e){let t=new Map;if(!e)return t;for(let s of e.recentCompleted||[])t.has(s.taskId)||t.set(s.taskId,s);for(let s of e.queued||[])t.set(s.taskId,s);for(let s of e.running||[])t.set(s.taskId,s);return t}function be(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Te(e){if(e.status==="Succeeded")return 100;if(e.status==="Queued")return 0;let t=e.totalStepCount||0,s=e.completedStepCount||0;if(t<=0)return e.status==="Running"?25:0;let r=e.status==="Running"&&s<t?s+.35:s;return Math.max(6,Math.min(100,Math.round(r/t*100)))}function ve(e,t){if(!e)return"";let s=new Date(e).getTime();if(!Number.isFinite(s))return"";let r=t?new Date(t).getTime():Date.now(),a=Math.max(0,(r-s)/1e3);return ne(a)}function Ie(e,t){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=be(e);if(e.status==="Running"){let a=Te(e),m=e.totalStepCount||0,h=m>0?`\u6B65\u9AA4 ${Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,m)}/${m}`:"\u6267\u884C\u4E2D",k=ve(e.startedAtUtc),v=e.currentStepCommand||(e.filter?`filter: ${e.filter}`:`\u9884\u8BBE\uFF1A${e.verifyPreset}`),p=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${h}
\u5F53\u524D\u547D\u4EE4\uFF1A${v}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(h)}</strong></span>
          <span class="test-progress-meta">${a}%${k?` \xB7 ${n(k)}`:""}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${p}" style="width:${a}%;"></div>
        </div>
        <div class="test-progress-cmd">${n(v)}</div>
      </div>
    `}if(e.status==="Queued"){let a=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",m=e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":e.filter?`filter: ${e.filter}`:`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${a}\uFF08${m}\uFF09`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(a)}</strong></span>
          <span class="test-progress-meta">${n(m)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let a=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",m=ve(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${n(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${n(r)}\u901A\u8FC7${n(a)}</span>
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
    `:""}function Se(e){if(!e)return"";let t=be(e),s=Te(e),r=e.totalStepCount||e.steps?.length||0,a=e.completedStepCount||0,m=ve(e.startedAtUtc,e.completedAtUtc),h=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",k=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=(e.steps||[]).length>0?`
      <div class="test-step-list">
        ${e.steps.map((p,w)=>`
          <div class="test-step-item ${p.succeeded?"is-pass":"is-fail"}">
            <span>${p.succeeded?"\u2713":"\u2715"} [${w+1}] ${n(p.command)}</span>
            <span class="task-id">exit=${p.exitCode} \xB7 ${(p.durationMs/1e3).toFixed(1)}s</span>
          </div>
        `).join("")}
      </div>
    `:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(h)}\uFF09</h3>
        <span class="task-id">${n(e.runId)}${m?` \xB7 ${n(m)}`:""}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${n(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${n(e.filter)}</code>`:""}${r>0?` \xB7 \u6B65\u9AA4 ${a}/${r}`:""}</span>
          <strong class="test-progress-meta">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${k}" style="width:${s}%;"></div>
        </div>
        ${e.currentStepCommand?`<div class="test-progress-cmd">\u5F53\u524D\uFF1A${n(e.currentStepCommand)}</div>`:""}
        ${e.summary?`<div class="task-id" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="task-id mono" style="margin-top:3px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${v}
      </div>
    </div>
  `}function we(e,t,s,r=[]){let{detail:a,sessionOpenHint:m,liveSessionState:h,waiterConnected:k,collabWaiterConnected:v,mergeWaiterConnected:p,pendingMergeRetry:w,isStaleSession:E}=e,d=a.task;document.getElementById("detailId").textContent=`#${d.id}`;let i=document.getElementById("detailStatus");i.textContent=K[d.status]||d.status,i.className=`status-badge st-${d.status}`,document.getElementById("detailTitle").textContent=d.title;let $=[];["Done","Cancelled"].includes(d.status)||$.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&$.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Waiting"&&$.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&$.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&$.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&$.push(`<button class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&$.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(d.status==="Failed"||d.status==="Cancelled")&&$.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),$.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let c=(a.subtasks?.length||0)>0;d.isArchived?($.push('<button class="btn btn-sm" id="actUnarchive" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),c&&$.push(`<button class="btn btn-sm" id="actUnarchiveTree" title="\u540C\u65F6\u53D6\u6D88\u5F52\u6863\u672C\u5DE5\u5355\u53CA\u5168\u90E8\u5B50\u5DE5\u5355\u7684\u5173\u8054\u4F1A\u8BDD">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):($.push('<button class="btn btn-sm" id="actArchive" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5168\u90E8\u5173\u8054 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u5DE5\u5355\u4E0E\u4F1A\u8BDD</button>'),c&&$.push(`<button class="btn btn-sm" id="actArchiveTree" title="\u540C\u65F6\u5F52\u6863\u672C\u5DE5\u5355\u3001\u5168\u90E8\u5B50\u5DE5\u5355\u53CA\u5176\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let x=[];d.isArchived&&x.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${X(d.archivedAtUtc)} \u5F52\u6863\uFF08\u9ED8\u8BA4\u4E0D\u5728\u770B\u677F\u5C55\u793A\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),w&&x.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\uFF08\u8FD0\u884C waitMergeCommand \u540E\u5C06\u76F4\u63A5\u5728\u539F\u4F1A\u8BDD\u4E2D\u7EE7\u7EED\u4FEE\u590D\uFF0C\u907F\u514D\u65B0\u5F00 Fix \u4F1A\u8BDD\uFF09\u3002</div>');let F=r.filter(o=>o.hasOverlapWarning&&o.lastTaskId===d.id);for(let o of F)x.push(`<div class="banner banner-err">\u26A0 ${n(o.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${o.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);E&&x.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),a.unreadMessageCount>0&&!v&&x.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let u=a.tags?.length?a.tags.map(o=>`<span class="tag tag-custom" style="border-color:${n(o.color)};color:${n(o.color)};">${n(o.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',B=a.parentTask?`<button class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${n(K[a.parentTask.status]||a.parentTask.status)}] ${n(a.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',A=a.subtaskProgress||le(a.subtasks||[]),P=ce(A,"detail"),U=a.subtasks?.length?a.subtasks.map(o=>`
        <div class="subtask-row" data-jump-task="${o.id}">
          <span class="status-badge st-${n(o.status)}">${n(K[o.status]||o.status)}</span>
          <strong>#${o.id}</strong>
          <span>${n(o.title)}</span>
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(te(o.mergedCommitHash))}</span>`:""}
          ${!o.mergedCommitHash&&o.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(o.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',M=Re(a.stageSpans||[]),V=a.prerequisites.length?a.prerequisites.map(o=>`
        <div class="subtask-row" data-jump-task="${o.taskId}">
          <span class="status-badge st-${n(o.status)}">${n(K[o.status]||o.status)}</span>
          <strong>#${o.taskId}</strong> ${n(o.title)}
          ${o.mergedCommitHash?`<span class="tag tag-hash">${n(te(o.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',O=a.dependents.length?a.dependents.map(o=>`<button class="link-chip" data-jump-task="${o.id}">#${o.id} ${n(o.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',N=(a.messages||[]).length>0?a.messages.map(o=>{let _=o.senderRole==="User"?"\u7528\u6237":o.fromTaskId?`\u5DE5\u5355 #${o.fromTaskId}`:o.senderRole,l=o.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':o.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${o.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(_)}</strong> \xB7 <span class="tag">${n(ye[o.kind]||o.kind)}</span> ${l}</span>
              <span class="task-id">${X(o.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(o.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',Y=d.status!=="Done"&&d.status!=="Cancelled"?`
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
  `:"",G=a.events.slice().reverse().map(o=>`
    <div class="event-item">
      <div class="event-time">${X(o.createdAtUtc)} \xB7 ${n(o.kind)}</div>
      <div>${n(o.message)}</div>
      ${o.detail?`<pre class="event-detail">${n(o.detail)}</pre>`:""}
    </div>
  `).join(""),z=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(o=>`#${o}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(me(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${v?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${n(d.waitReason)}`:""}
      </div>
    `:"",J=d.scheduledTaskId?r.find(o=>o.id===d.scheduledTaskId):null,j=d.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(J?`${J.name} (#${J.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span></div>`:"",f=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${p?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="task-id">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",I=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),y=I.length>1?`<div class="task-id" style="margin-top:4px;">\u5171\u5173\u8054 ${I.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5904\u7406\uFF09\uFF1A${I.map(o=>`<code>${n(o)}</code>`).join("\u3001")}</div>`:"",D=Se(e.latestTestRun);document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${$.join("")}</div>
    ${x.join("")}
    ${D}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${u}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${B}</div>
        ${j}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(d.adapterName)} / <strong>${n(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${k?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${f}
        ${z}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(d.sessionTitle||"-")}${h?` [${n(h)}]`:""}<br/>
          ${m?`${n(m)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${y}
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
        <h3>\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09</h3>
        ${(a.messages||[]).some(o=>!o.ackedAtUtc)?'<button class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':""}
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
      <h3>\u5B50\u5DE5\u5355\uFF08${a.subtasks?.length||0}\uFF09</h3>
      ${P}
      <div class="stack-sm">${U}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${V}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${O}</div>
    </div>

    ${Y}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${G}</div>
    </div>
  `,Fe(d,m,t,s),document.getElementById("detailDrawer").classList.remove("hidden")}function Re(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(h=>{let k=new Date(h.startedAtUtc).getTime(),v=h.endedAtUtc?new Date(h.endedAtUtc).getTime():t;return{span:h,sec:Math.max(.5,(v-k)/1e3)}}),r=s.reduce((h,k)=>h+k.sec,0)||1,a=s.map(({span:h,sec:k})=>{let v=k/r*100,p=ie[h.status]||"#64748b",w=`${K[h.status]||h.status}\uFF08\u7B2C${h.attempt}\u6B21\uFF09\uFF1A${ne(k)}`;return`<div style="width:${v.toFixed(2)}%;background:${p};height:100%;" title="${n(w)}"></div>`}).join(""),m=s.map(({span:h,sec:k})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ie[h.status]||"#64748b"};"></i>${n(K[h.status]||h.status)} #${h.attempt}</span>
      <span class="task-id">${X(h.startedAtUtc)} \u2192 ${h.endedAtUtc?X(h.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${ne(k)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${ne(r)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${a}</div>
      <div class="span-list">${m}</div>
    </div>
  `}function De(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(r=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(r.shortHash)}</span>
          <span>${n(r.subject)}</span>
          <span class="task-id">${n(r.author)} \xB7 ${X(r.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Fe(e,t,s,r){let a=(p,w)=>{let E=document.getElementById(p);E&&(E.onclick=()=>{w().catch(d=>T(d.message))})},m=document.getElementById("actEdit");m&&(m.onclick=()=>r.onEditTask(e));let h=document.getElementById("actCreateSub");h&&(h.onclick=()=>r.onCreateSubtask(e.id));let k=document.getElementById("copySessionBtn");k&&(k.onclick=()=>{navigator.clipboard.writeText(t),T("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(p=>{p.onclick=()=>r.onSelectTask(Number(p.dataset.jumpTask))}),a("actPublish",async()=>{await s.publishTask(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await r.onRefresh()}),a("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),T(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await r.onRefresh()}),a("actSwitchNew",async()=>{await s.switchToNewSession(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await r.onRefresh()}),a("actApprove",async()=>{await s.approvePlan(e.id,!0),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await r.onRefresh()}),a("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),T(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await r.onRefresh()}),a("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),T(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await r.onRefresh()}),a("actRetry",async()=>{await s.retryTask(e.id),T(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await r.onRefresh()}),a("actArchive",async()=>{let p=await s.archiveTask(e.id,!0,!1);T(p.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),a("actArchiveTree",async()=>{let p=await s.archiveTask(e.id,!0,!0);T(p.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),r.onCloseDrawer(),await r.onRefresh()}),a("actUnarchive",async()=>{let p=await s.archiveTask(e.id,!1,!1);T(p.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),a("actUnarchiveTree",async()=>{let p=await s.archiveTask(e.id,!1,!0);T(p.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await r.onRefresh()}),a("actCancel",async()=>{let p=document.getElementById("cancelPolicy").value,w=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,p,w),T(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await r.onRefresh()}),a("actInspectCommits",async()=>{let p=document.getElementById("commitInspectArea");p.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let w=await s.inspectCommits(e.id);p.innerHTML=De(w)}),a("actAckMsgs",async()=>{await s.ackMessages(e.id),T("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await r.onRefresh()});let v=document.getElementById("sendMsgForm");v&&(v.onsubmit=p=>{p.preventDefault(),(async()=>{try{let w=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),d=E.value.trim();if(!d)return;await s.sendMessage(e.id,d,w),E.value="",T("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await r.onRefresh()}catch(w){T(`\u53D1\u9001\u5931\u8D25\uFF1A${w.message}`)}})()})}function Me(e,t){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),a=document.getElementById("maintModelList"),m=document.getElementById("maintModelForm"),h=document.getElementById("maintModelId"),k=document.getElementById("maintModelName"),v=document.getElementById("maintModelDesc"),p=document.getElementById("maintWorktreeList"),w=document.getElementById("scanWorktreesBtn"),E=document.getElementById("cleanAllWorktreesBtn"),d=document.getElementById("cleanDeleteBranches"),i=null,$=[],c=()=>{if(!i)return;let u=r.value||i.config.defaultAdapter||"antigravity",B=i.modelsByAdapter?.[u]||[];a.innerHTML=B.length>0?B.map(A=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(A.displayName)}</strong>
              <span class="tag mono">${n(A.modelId)}</span>
              <span class="tag">${n(A.source)}</span>
              ${A.description?`<span class="task-id">${n(A.description)}</span>`:""}
            </div>
            ${A.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(A.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',a.querySelectorAll("[data-del-model]").forEach(A=>{A.onclick=()=>{let P=A.dataset.delModel;(async()=>{try{await e.deleteModel(u,P),T(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${P}`),await t()}catch(U){T(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},x=()=>{if($.length===0){p.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}p.innerHTML=$.map((u,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(u.worktreePath)}</div>
          <div class="task-id">${n(u.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(u.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">\u6E05\u7406</button>
      </div>
    `).join(""),p.querySelectorAll("[data-clean-idx]").forEach(u=>{u.onclick=()=>{let B=$[Number(u.dataset.cleanIdx)];B&&(async()=>{try{let A=await e.cleanupOrphanWorktrees([B.worktreePath],d.checked);T(`\u5DF2\u6E05\u7406 ${A.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await F()}catch(A){T(`\u6E05\u7406\u5931\u8D25\uFF1A${A.message}`)}})()}})},F=async()=>{p.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{$=await e.listOrphanWorktrees(),x()}catch(u){p.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(u.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),r.onchange=c,w.onclick=()=>{F()},E.onclick=()=>{(async()=>{try{let u=await e.cleanupOrphanWorktrees([],d.checked);T(`\u5171\u6E05\u7406 ${u.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await F()}catch(u){T(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${u.message}`)}})()},m.addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let B=r.value||i?.config.defaultAdapter||"antigravity";await e.saveModel(B,h.value.trim(),k.value.trim(),v.value.trim()),m.reset(),T("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(B){T(`\u4FDD\u5B58\u5931\u8D25\uFF1A${B.message}`)}})()}),{open(u){i=u,r.innerHTML=u.adapters.map(B=>`<option value="${n(B.name)}" ${B.name===u.config.defaultAdapter?"selected":""}>${n(B.name)}</option>`).join(""),c(),s.classList.remove("hidden"),F()},refresh(u){i=u,s.classList.contains("hidden")||c()}}}function Ee(e,t,s){let r=document.getElementById("scheduleModal"),a=document.getElementById("scheduleList"),m=document.getElementById("scheduleForm"),h=document.getElementById("scheduleFormTitle"),k=document.getElementById("schName"),v=document.getElementById("schKind"),p=document.getElementById("schIntervalWrap"),w=document.getElementById("schCronWrap"),E=document.getElementById("schIntervalMinutes"),d=document.getElementById("schCronExpr"),i=document.getElementById("schCronPreset"),$=document.getElementById("schTitleTemplate"),c=document.getElementById("schDesc"),x=document.getElementById("schPriority"),F=document.getElementById("schMode"),u=document.getElementById("schAutoMerge"),B=document.getElementById("schAdapter"),A=document.getElementById("schModel"),P=document.getElementById("schPreset"),U=document.getElementById("schTagPicker"),M=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),O=null,N=null,Q=new Set,Y=()=>{let y=v.value==="Cron";p.classList.toggle("hidden",y),w.classList.toggle("hidden",!y)},G=(y,D)=>{if(!O)return;let o=O.modelsByAdapter?.[y]||[],_=o.map(l=>`<option value="${n(l.modelId)}">${n(l.displayName)} (${n(l.modelId)})</option>`);D&&!o.some(l=>l.modelId===D)&&_.unshift(`<option value="${n(D)}">${n(D)}</option>`),A.innerHTML=_.join("")||'<option value="pro">pro</option>',D?A.value=D:O.config.defaultModel&&o.some(l=>l.modelId===O.config.defaultModel)&&(A.value=O.config.defaultModel)},z=(y,D,o)=>{if(!O)return;let _=[...new Set([O.config.defaultAdapter,...O.adapters.map(b=>b.name)])];B.innerHTML=_.map(b=>`<option value="${n(b)}">${n(b)}</option>`).join("");let l=y||O.config.defaultAdapter||"antigravity";B.value=l,G(l,D);let g=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];P.innerHTML=g.map(b=>`<option value="${n(b)}">${b==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":b==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(b)}</option>`).join(""),P.value=o||"default";let H=ae(O.snapshot.tags||[]);if(H.length===0){U.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}U.innerHTML=H.map(({tag:b,depth:R})=>`
      <label class="picker-row" style="padding-left:${R*14+4}px;">
        <input type="checkbox" data-sch-tag="${b.id}" ${Q.has(b.id)?"checked":""} />
        <span class="color-dot" style="background:${n(b.color)};"></span>
        <span class="picker-text">${n(b.name)}</span>
      </label>
    `).join(""),U.querySelectorAll("[data-sch-tag]").forEach(b=>{b.onchange=()=>{let R=Number(b.dataset.schTag);b.checked?Q.add(R):Q.delete(R)}})},J=()=>{N=null,Q=new Set,h.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",m.reset(),v.value="Interval",E.value="60",d.value="0 9 * * *",i.value="",x.value="50",F.value="AutoImplement",u.value=O?.config.autoMergeByDefault===!1?"false":"true",M.checked=!0,V.checked=!0,Y(),z()},j=y=>{N=y.id,Q=new Set(y.tagIds||[]),h.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${y.id}\uFF1A${y.name}`,k.value=y.name,v.value=y.scheduleKind,E.value=String(y.intervalMinutes||60),d.value=y.cronExpression||"0 9 * * *",i.value="",$.value=y.taskTitleTemplate,c.value=y.taskDescription||"",x.value=String(y.priority),F.value=y.executionMode,u.value=y.autoMerge?"true":"false",M.checked=y.enabled,V.checked=y.publishImmediately,Y(),z(y.adapterName,y.model,y.verifyPreset)},f=y=>{if(y.scheduleKind==="Cron")return`Cron: ${y.cronExpression||"-"}`;let D=y.intervalMinutes;return D%1440===0?`\u6BCF ${D/1440} \u5929`:D%60===0?`\u6BCF ${D/60} \u5C0F\u65F6`:`\u6BCF ${D} \u5206\u949F`},I=()=>{if(!O)return;let y=O.snapshot.scheduledTasks||[];if(y.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}a.innerHTML=y.map(o=>{let _=o.lastTaskStatus?K[o.lastTaskStatus]||o.lastTaskStatus:"\u5DF2\u79FB\u9664",l=!!(o.lastTaskId&&o.lastTaskStatus&&!["Done","Cancelled"].includes(o.lastTaskStatus)),g=o.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${o.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${o.lastTaskId} [${n(_)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',H=o.hasOverlapWarning?`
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
              <span class="tag tag-schedule">${n(f(o))}</span>
              ${l?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${o.id} \xB7 \u7D2F\u8BA1 ${o.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(o.taskTitleTemplate)} \xB7 ${n(o.model)} \xB7 P${o.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${o.enabled?n(X(o.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${o.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(X(o.lastTriggeredAtUtc))}`:""}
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
          ${H}
        </div>
      `}).join("");let D=new Map(y.map(o=>[o.id,o]));a.querySelectorAll("[data-jump-sch-task]").forEach(o=>{o.onclick=()=>{r.classList.add("hidden"),s(Number(o.dataset.jumpSchTask))}}),a.querySelectorAll("[data-toggle-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.toggleSch),l=o.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(_,l),T(l?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(g){T(`\u5207\u6362\u5931\u8D25\uFF1A${g.message}`)}})()}}),a.querySelectorAll("[data-trigger-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.triggerSch);(async()=>{try{let l=await e.triggerScheduleNow(_);T(l.message||(l.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(l){T(`\u89E6\u53D1\u5931\u8D25\uFF1A${l.message}`)}})()}}),a.querySelectorAll("[data-clear-sch-warn]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(_),T("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(l){T(`\u6D88\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}}),a.querySelectorAll("[data-edit-sch]").forEach(o=>{o.onclick=()=>{let _=D.get(Number(o.dataset.editSch));_&&j(_)}}),a.querySelectorAll("[data-del-sch]").forEach(o=>{o.onclick=()=>{let _=Number(o.dataset.delSch);(async()=>{try{await e.deleteSchedule(_),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),N===_&&J(),await t()}catch(l){T(`\u5220\u9664\u5931\u8D25\uFF1A${l.message}`)}})()}})};return v.onchange=Y,B.onchange=()=>G(B.value),i.onchange=()=>{i.value&&(d.value=i.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>r.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>J(),m.addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let D={name:k.value.trim(),enabled:M.checked,scheduleKind:v.value,intervalMinutes:Number(E.value)||60,cronExpression:v.value==="Cron"?d.value.trim():null,taskTitleTemplate:$.value.trim(),taskDescription:c.value.trim(),priority:Number(x.value)||50,executionMode:F.value,autoMerge:u.value==="true",adapterName:B.value,model:A.value,verifyPreset:P.value,tagIds:[...Q],publishImmediately:V.checked};N!==null?(await e.updateSchedule(N,D),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(D),T("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),J(),await t()}catch(D){T(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${D.message}`)}})()}),{open(y){O=y,J(),I(),r.classList.remove("hidden")},refresh(y){O=y,r.classList.contains("hidden")||I()}}}function Be(e,t){let s=document.getElementById("tagModal"),r=document.getElementById("tagTreeList"),a=document.getElementById("tagForm"),m=document.getElementById("tagFormTitle"),h=document.getElementById("tagName"),k=document.getElementById("tagParent"),v=document.getElementById("tagColor"),p=document.getElementById("tagDesc"),w=document.getElementById("tagDefaultModel"),E=document.getElementById("tagDefaultPreset"),d=document.getElementById("tagPromptHint"),i=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),c=null,x=null,F=P=>{if(!c)return;let U=ae(c.snapshot.tags||[]);k.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(N=>N.tag.id!==P).map(N=>`<option value="${N.tag.id}">${"\u3000".repeat(N.depth)}${n(N.tag.name)}</option>`)].join("");let M=c.config.defaultAdapter||"antigravity",V=c.modelsByAdapter?.[M]||[];w.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...V.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`)].join("");let O=[...new Set(["default",...c.config.verifyPresets||[],"skip"])];E.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...O.map(N=>`<option value="${n(N)}">${N==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":N==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(N)}</option>`)].join("")},u=(P=null)=>{x=null,m.textContent=P?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${P}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",a.reset(),v.value="#4f8cff",i.value="0",F(null),k.value=P?String(P):""},B=P=>{x=P.id,m.textContent=`\u7F16\u8F91\u6807\u7B7E #${P.id}\uFF1A${P.name}`,F(P.id),h.value=P.name,k.value=P.parentId?String(P.parentId):"",v.value=P.color||"#4f8cff",p.value=P.description||"",w.value=P.defaultModel||"",E.value=P.defaultVerifyPreset||"",d.value=P.promptHint||"",i.value=String(P.sortOrder||0)},A=()=>{if(!c)return;let P=ae(c.snapshot.tags||[]);if(P.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}r.innerHTML=P.map(({tag:M,depth:V})=>`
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
    `).join("");let U=new Map((c.snapshot.tags||[]).map(M=>[M.id,M]));r.querySelectorAll("[data-add-child]").forEach(M=>{M.onclick=()=>u(Number(M.dataset.addChild))}),r.querySelectorAll("[data-edit-tag]").forEach(M=>{M.onclick=()=>{let V=U.get(Number(M.dataset.editTag));V&&B(V)}}),r.querySelectorAll("[data-del-tag]").forEach(M=>{M.onclick=()=>{let V=Number(M.dataset.delTag);(async()=>{try{await e.deleteTag(V,$.value),T("\u6807\u7B7E\u5DF2\u79FB\u9664"),x===V&&u(),await t()}catch(O){T(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>u(),a.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let U=k.value?Number(k.value):null,M={name:h.value.trim(),color:v.value||"#4f8cff",description:p.value.trim(),sortOrder:Number(i.value)||0};x!==null?(U!==null?M.parentId=U:M.clearParentId=!0,w.value?M.defaultModel=w.value:M.clearDefaultModel=!0,E.value?M.defaultVerifyPreset=E.value:M.clearDefaultVerifyPreset=!0,d.value.trim()?M.promptHint=d.value.trim():M.clearPromptHint=!0,await e.updateTag(x,M),T("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(M.parentId=U),w.value&&(M.defaultModel=w.value),E.value&&(M.defaultVerifyPreset=E.value),d.value.trim()&&(M.promptHint=d.value.trim()),await e.createTag(M),T("\u6807\u7B7E\u5DF2\u521B\u5EFA")),u(),await t()}catch(U){T(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(P){c=P,u(),A(),s.classList.remove("hidden")},refresh(P){c=P,s.classList.contains("hidden")||A()}}}function Pe(e,t){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),a=document.getElementById("taskForm"),m=document.getElementById("inTitle"),h=document.getElementById("inDesc"),k=document.getElementById("inPriority"),v=document.getElementById("inMode"),p=document.getElementById("inAutoMerge"),w=document.getElementById("inParentTask"),E=document.getElementById("inAdapter"),d=document.getElementById("inModelSelect"),i=document.getElementById("customModelWrap"),$=document.getElementById("inCustomModel"),c=document.getElementById("inSaveCustomModel"),x=document.getElementById("inPreset"),F=document.getElementById("publishFieldWrap"),u=document.getElementById("inPublish"),B=document.getElementById("tagPicker"),A=document.getElementById("depSearchInput"),P=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),M=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),O=null,N=null,Q=new Set,Y=new Set,G=!1,z=!1,J=(l,g)=>{if(!O)return;let H=O.modelsByAdapter?.[l]||[],b=H.some(W=>W.modelId.toLowerCase()===g.toLowerCase()),R=H.map(W=>`<option value="${n(W.modelId)}">${n(W.displayName)} (${n(W.modelId)})</option>`).join("");if(d.innerHTML=`${R}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,b){let W=H.find(L=>L.modelId.toLowerCase()===g.toLowerCase());d.value=W.modelId,i.classList.add("hidden"),$.value=""}else g?(d.value="__custom__",i.classList.remove("hidden"),$.value=g):H.length>0&&(d.value=H[0].modelId,i.classList.add("hidden"))},j=()=>{if(!O)return;let l=ae(O.snapshot.tags||[]);if(l.length===0){B.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}B.innerHTML=l.map(({tag:g,depth:H})=>{let b=Y.has(g.id)?"checked":"",R=[g.defaultModel?`\u6A21\u578B:${g.defaultModel}`:"",g.defaultVerifyPreset?`\u9A8C\u8BC1:${g.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${H*14+4}px;">
          <input type="checkbox" value="${g.id}" ${b} />
          <span class="color-dot" style="background:${n(g.color)};"></span>
          <span>${n(g.name)}</span>
          ${R?`<span class="task-id">(${n(R)})</span>`:""}
        </label>
      `}).join(""),B.querySelectorAll('input[type="checkbox"]').forEach(g=>{g.onchange=()=>{let H=Number(g.value);g.checked?Y.add(H):Y.delete(H),!N&&O&&f(O.snapshot.tags)}})},f=l=>{let g=new Map(l.map(R=>[R.id,R])),H=null,b=null;for(let R of Y){let W=R,L=new Set;for(;W&&!L.has(W);){L.add(W);let S=g.get(W);if(!S)break;!H&&S.defaultModel&&(H=S.defaultModel),!b&&S.defaultVerifyPreset&&(b=S.defaultVerifyPreset),W=S.parentId}}!G&&H&&J(E.value,H),!z&&b&&(x.value=b)},I=()=>{if(!O)return;let l=O.snapshot.tasks,g=new Map((O.snapshot.tags||[]).map(S=>[S.id,S])),H=new Map(l.map(S=>[S.id,S])),b=A.value.trim().toLowerCase(),R=P.checked,W=N?.id??-1;Q.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...Q].map(S=>{let C=H.get(S),Z=C?`#${C.id} ${C.title}`:`#${S}`;return`<span class="chip">#${S} ${n(C?C.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${S}" title="${n(Z)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(S=>{S.onclick=()=>{Q.delete(Number(S.dataset.removeDep)),I()}}));let L=l.filter(S=>S.id!==W&&S.status!=="Cancelled").filter(S=>R||S.status!=="Done"||Q.has(S.id)).filter(S=>{if(!b)return!0;let C=b.startsWith("#")?b.slice(1):b,Z=(S.tagIds||[]).map(oe=>g.get(oe)?.name||"").join(" ").toLowerCase();return String(S.id).includes(C)||S.title.toLowerCase().includes(b)||(K[S.status]||S.status).toLowerCase().includes(b)||Z.includes(b)}).sort((S,C)=>{let Z=S.status==="Done"?1:0,oe=C.status==="Done"?1:0;return Z!==oe?Z-oe:C.id-S.id});M.innerHTML=L.length>0?L.slice(0,80).map(S=>{let C=Q.has(S.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${S.id}" ${C} />
              <span class="status-badge st-${n(S.status)}">${n(K[S.status]||S.status)}</span>
              <span class="task-id">#${S.id}</span>
              <span class="picker-text">${n(S.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',M.querySelectorAll('input[type="checkbox"]').forEach(S=>{S.onchange=()=>{let C=Number(S.value);S.checked?Q.add(C):Q.delete(C),I()}})};E.onchange=()=>{let l=d.value==="__custom__"?$.value.trim():d.value;J(E.value,l)},d.onchange=()=>{G=!0,d.value==="__custom__"?(i.classList.remove("hidden"),$.focus()):i.classList.add("hidden")},x.onchange=()=>{z=!0},A.oninput=I,P.onchange=I;let y=(l,g,H,b,R,W)=>{O=l,E.innerHTML=l.adapters.map(C=>`<option value="${n(C.name)}">${n(C.name)} (${C.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),E.value=b;let L=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];x.innerHTML=L.map(C=>`<option value="${n(C)}">${C==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":C==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(C)}</option>`).join(""),x.value=L.includes(W)?W:"default";let S=l.snapshot.tasks.filter(C=>C.id!==g&&C.status!=="Cancelled");w.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...S.map(C=>`<option value="${C.id}">#${C.id} [${n(K[C.status]||C.status)}] ${n(C.title)}</option>`)].join(""),w.value=H?String(H):"",J(b,R),A.value="",P.checked=!1,c.checked=!1,j(),I()},D=(l,g=null)=>{N=null,G=!1,z=!1,Q=new Set,Y=new Set,r.textContent=g?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${g}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",V.textContent="\u521B\u5EFA\u5DE5\u5355",F.classList.remove("hidden"),a.reset(),k.value="50",v.value="AutoImplement",p.value=l.config.autoMergeByDefault?"true":"false",u.checked=!0,y(l,null,g,l.config.defaultAdapter||"antigravity",l.config.defaultModel||"pro","default"),s.classList.remove("hidden"),m.focus()},o=(l,g)=>{N=g,G=!0,z=!0,Q=new Set(g.dependencyIds||[]),Y=new Set(g.tagIds||[]),r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${g.id}`,V.textContent="\u4FDD\u5B58\u4FEE\u6539",F.classList.add("hidden"),m.value=g.title,h.value=g.description,k.value=String(g.priority),v.value=g.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",p.value=g.autoMerge?"true":"false",y(l,g.id,g.parentTaskId??null,g.adapterName,g.model,g.verifyPreset),s.classList.remove("hidden")},_=()=>{s.classList.add("hidden"),N=null};return document.getElementById("closeTaskModalBtn").onclick=_,document.getElementById("cancelTaskModalBtn").onclick=_,a.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let g=E.value,H=d.value==="__custom__",b=H?$.value.trim():d.value;if(!b){T("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}H&&c.checked&&await e.saveModel(g,b,b,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let R=w.value,W=R?Number(R):void 0,L={title:m.value.trim(),description:h.value.trim(),priority:Number(k.value),executionMode:v.value,autoMerge:p.value==="true",adapterName:g,model:b,verifyPreset:x.value,dependencyIds:[...Q],tagIds:[...Y]};if(N)W?L.parentTaskId=W:L.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(N.status)||delete L.dependencyIds,await e.updateTask(N.id,L),T(`\u5DE5\u5355 #${N.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{W&&(L.parentTaskId=W),L.publishImmediately=u.checked;let S=await e.createTask(L);T(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${S.id}`)}_(),await t()}catch(g){T(`\u64CD\u4F5C\u5931\u8D25\uFF1A${g.message}`)}})()}),{openCreate:D,openEdit:o,close:_}}function Ce(e,t,s,r,a){let{snapshot:m}=s,h=new Map(m.tags.map(i=>[i.id,i])),k=new Map((m.scheduledTasks||[]).map(i=>[i.id,i])),v=new Map;for(let i of m.scheduledTasks||[])if(i.hasOverlapWarning&&i.lastTaskId){let $=v.get(i.lastTaskId)||[];$.push(i),v.set(i.lastTaskId,$)}let p=new Set(m.staleSessionTaskIds||[]),w=m.unreadMessageCounts||{},E=Oe(m.tasks,m.subtaskProgressByTaskId),d=$e(s.testQueue);t.innerHTML=[`<button class="tab-btn ${r==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${m.tasks.length})</button>`,...he.map(i=>{let $=m.tasks.filter(c=>i.statuses.includes(c.status)).length;return`<button class="tab-btn ${r===i.key?"active":""}" data-tab="${i.key}">${n(i.title)} (${$})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(i=>{i.onclick=()=>a.onMobileTabChange(i.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=he.map(i=>{let $=m.tasks.filter(F=>i.statuses.includes(F.status)),c=r!=="all"&&r!==i.key?"mobile-hidden":"",x=$.map(F=>Ne(F,s,h,k,v,p,w,E,d)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${c}">
        <div class="column-header">
          <span>${n(i.title)}</span>
          <span class="column-count">${$.length}</span>
        </div>
        <div class="column-list">${x}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(i=>{i.onclick=()=>a.onSelectTask(Number(i.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(i=>{i.onclick=$=>{$.stopPropagation(),a.onForceWake(Number(i.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(i=>{i.onclick=$=>{$.stopPropagation(),a.onArchiveTask(Number(i.dataset.taskId),i.dataset.nextArchived==="true")}})}function Oe(e,t){let s=new Map;if(t){for(let[a,m]of Object.entries(t)){let h=Number(a);Number.isFinite(h)&&m&&m.totalCount>0&&s.set(h,m)}return s}let r=new Map;for(let a of e){if(!a.parentTaskId)continue;let m=r.get(a.parentTaskId)||[];m.push(a),r.set(a.parentTaskId,m)}for(let[a,m]of r.entries()){let h=le(m);h&&s.set(a,h)}return s}function Ne(e,t,s,r,a,m,h,k,v){let p=[`<span class="tag tag-prio">P${e.priority}</span>`];if(e.parentTaskId&&p.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),e.scheduledTaskId){let u=r.get(e.scheduledTaskId),B=u?`\u23F1 ${u.name}`:`\u23F1 \u5B9A\u65F6#${e.scheduledTaskId}`;p.push(`<span class="tag tag-schedule">${n(B)}</span>`)}for(let u of e.tagIds||[]){let B=s.get(u);B&&p.push(`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`)}if(e.executionMode==="PlanOnly"&&p.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&p.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(p.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&p.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let u=(t.connectedWaiterTaskIds||[]).includes(e.id);p.push(`<span class="tag ${u?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${u?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let u=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),B=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(A=>`#${A}`).join(","):"\u4FE1\u7BB1";p.push(`<span class="tag tag-wait">\u7B49 ${B} \xB7 ${n(me(e.waitTimeoutAtUtc))}</span>`),p.push(`<span class="tag ${u?"tag-hash":"tag-warn"}">${u?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}if(e.status==="MergeQueued"){let u=(t.connectedMergeWaiterTaskIds||[]).includes(e.id);p.push(`<span class="tag ${u?"tag-hash":""}">${u?"\u539F\u4F1A\u8BDD\u7B49\u5408\u5165(\u5728\u7EBF)":"\u5F85\u5408\u5165\u4E3B\u5206\u652F"}</span>`)}e.isArchived&&p.push('<span class="tag">\u{1F4E6} \u5DF2\u5F52\u6863</span>'),e.dependencyIds?.length&&p.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(u=>`#${u}`).join(",")}</span>`),e.mergedCommitHash?p.push(`<span class="tag tag-hash">${n(te(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&p.push(`<span class="tag tag-branch">\u5206\u652F@${n(te(e.deliveredBranchHash))}</span>`);let w=h[String(e.id)]||0;w>0&&p.push(`<span class="tag tag-msg">\u2709 ${w} \u672A\u8BFB</span>`);let E=a.get(e.id)||[];for(let u of E)p.push(`<span class="tag tag-err" title="${n(u.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6\uFF1A${n(u.name)} (\u8DF3${u.skippedCount}\u6B21)</span>`);m.has(e.id)&&p.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&p.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let d=[];e.status==="Waiting"&&d.push(`<button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>`),e.isArchived?d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u540C\u6B65\u6062\u590D Antigravity \u4F1A\u8BDD">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>`):(e.status==="Done"||e.status==="Cancelled")&&d.push(`<button class="btn btn-sm card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863 Antigravity \u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let i=d.length>0?`<div class="action-bar" style="margin-top:6px;">${d.join("")}</div>`:"",$=E.length>0?"card-schedule-warn":"",c=e.isArchived?"card-archived":"",x=ce(k.get(e.id),"card"),F=Ie(v.get(e.id),e.status);return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""} ${$} ${c}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(K[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      ${x}
      ${F}
      <div class="card-meta">${p.join("")}</div>
      ${i}
    </article>
  `}var fe=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)",color:"#4f8cff",strokeWidth:2.2,fillArea:"rgba(79,140,255,0.16)",swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a855f7",strokeWidth:2.2,fillArea:"rgba(168,85,247,0.14)",swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:2,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:2,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f5b642",strokeWidth:1.9,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],re=new Set,ue=null;function xe(e,t,s,r){ue&&(ue.disconnect(),ue=null),e.className="timeline-page";let a=new Map(s.map(c=>[c.id,c])),m=new Date(t.windowStartUtc).getTime(),h=Math.max(m+6e4,new Date(t.windowEndUtc).getTime()),k=h-m,v=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u5CF0\u503C\u6D4B\u8BD5\u5E76\u53D1",value:`${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??2}`,accent:"#a855f7"},{label:"\u5E73\u5747\u6D4B\u8BD5\u5E76\u53D1",value:String(t.averageTestConcurrency??0),accent:"#c084fc"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(c=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(c.status)).map(c=>({label:`${K[c.status]||c.status} \u5E73\u5747\u8017\u65F6`,value:`${ne(c.averageSeconds)} (${c.spanCount}\u6B21)`,accent:ie[c.status]||"var(--text-muted)"}))],p=Date.now(),w=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(c=>{let x=c.tagIds.map(u=>{let B=a.get(u);return B?`<span class="tag tag-custom" style="border-color:${n(B.color)};color:${n(B.color)};">${n(B.name)}</span>`:""}).join(""),F=c.spans.map(u=>{let B=Math.max(m,new Date(u.startedAtUtc).getTime()),A=Math.min(h,u.endedAtUtc?new Date(u.endedAtUtc).getTime():p);if(A<=B)return"";let P=(B-m)/k*100,U=Math.max(.5,(A-B)/k*100),M=ie[u.status]||"#64748b",V=Math.max(0,(A-B)/1e3),O=`${K[u.status]||u.status}\uFF08\u7B2C ${u.attempt} \u6B21\uFF09
${X(u.startedAtUtc)} ~ ${u.endedAtUtc?X(u.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${ne(V)}${u.note?`
\u8BF4\u660E\uFF1A${u.note}`:""}`;return`<div class="gantt-seg" style="left:${P.toFixed(3)}%;width:${U.toFixed(3)}%;background:${M};" title="${n(O)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${c.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${c.taskId}</span>
                <span>${n(c.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(c.currentStatus)}">${n(K[c.currentStatus]||c.currentStatus)}</span>
                <span class="task-id">${n(c.model)}</span>
                ${x}
              </div>
            </div>
            <div class="gantt-track">${F}</div>
          </div>
        `}).join(""),E=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(c=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ie[c]};"></i>
      ${n(K[c])}
    </span>
  `).join(""),d=fe.map(c=>`
      <button type="button" class="legend-item legend-toggle ${re.has(c.key)?"is-hidden":""}" data-series-toggle="${c.key}" title="\u70B9\u51FB\u663E\u793A/\u9690\u85CF\u8BE5\u66F2\u7EBF">
        <i class="${c.swatchClass}" style="border-top-color:${c.color};"></i>
        <span>${n(c.label)}</span>
      </button>
    `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${v.map(c=>`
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
          <span class="task-id">${se(t.windowStartUtc)} \uFF5E ${se(t.windowEndUtc)} \xB7 \u91CD\u53E0\u6570\u503C\u81EA\u52A8\u5206\u8F68\u9519\u4F4D\uFF0C\u70B9\u51FB\u56FE\u4F8B\u53EF\u5F00\u5173\u66F2\u7EBF</span>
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
          <span>${se(t.windowStartUtc)}</span>
          <span>${se(new Date(m+k*.25).toISOString())}</span>
          <span>${se(new Date(m+k*.5).toISOString())}</span>
          <span>${se(new Date(m+k*.75).toISOString())}</span>
          <span>${se(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${w}</div>
    </section>
  `;let i=e.querySelector("#concurrencyChartWrap"),$=()=>{if(!i)return;let c=Math.floor(i.clientWidth||e.clientWidth-52||920),x=Math.max(460,c);We(i,t,m,h,x)};if(e.querySelectorAll("[data-series-toggle]").forEach(c=>{c.onclick=()=>{let x=c.dataset.seriesToggle;re.has(x)?(re.delete(x),c.classList.remove("is-hidden")):(re.add(x),c.classList.add("is-hidden")),$()}}),$(),i&&typeof ResizeObserver<"u"){let c=Math.floor(i.clientWidth);ue=new ResizeObserver(x=>{let F=Math.floor(x[0]?.contentRect.width||0);F>0&&Math.abs(F-c)>=8&&(c=F,$())}),ue.observe(i)}e.querySelectorAll(".gantt-row").forEach(c=>{c.onclick=()=>r(Number(c.dataset.taskId))})}function We(e,t,s,r,a){let w=Math.max(120,a-40-18),E=164,d=Math.max(1,r-s),i=t.concurrencySeries||[],$=fe.filter(l=>!re.has(l.key)),c=i.reduce((l,g)=>Math.max(l,g.activeExecutionCount,g.activeTestCount??0,g.waitingCount,g.mergeQueuedCount,g.planReadyCount),0),x=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,c+1,2),F=l=>40+(l-s)/d*w,u=l=>16+E-l/x*E,B=E/x,A=Math.min(3.4,Math.max(2,B*.22)),P=18,U=16+E-1.5,M=i.map(l=>new Date(l.atUtc).getTime()),V=new Map;for(let l of $)V.set(l.key,new Array(i.length));for(let l=0;l<i.length;l++){let g=i[l],H=new Map;for(let b of $){let R=b.pick(g),W=H.get(R)||[];W.push(b),H.set(R,W)}for(let[b,R]of H.entries()){let W=u(b),L=R.length;for(let S=0;S<L;S++){let C=W;if(L>1)if(b===0)C=U-(L-1-S)*A;else{let Z=S-(L-1)/2;C=W+Z*A}else b===0&&(C=U);C=Math.max(P,Math.min(U,C)),V.get(R[S].key)[l]=C}}}let O=l=>{if(i.length===0)return"";let g=V.get(l.key);if(!g||g.length===0)return"";let H=`M ${F(M[0]).toFixed(1)} ${g[0].toFixed(1)}`;for(let b=1;b<i.length;b++){let R=g[b-1].toFixed(1),W=F(M[b]).toFixed(1),L=g[b].toFixed(1);H+=` L ${W} ${R} L ${W} ${L}`}return H},N=()=>{if(i.length===0||re.has("active"))return"";let l=`M ${F(M[0]).toFixed(1)} ${u(i[0].activeExecutionCount).toFixed(1)}`;for(let R=1;R<i.length;R++){let W=u(i[R-1].activeExecutionCount).toFixed(1),L=F(M[R]).toFixed(1),S=u(i[R].activeExecutionCount).toFixed(1);l+=` L ${L} ${W} L ${L} ${S}`}let g=F(M[i.length-1]).toFixed(1),H=F(M[0]).toFixed(1),b=(16+E).toFixed(1);return`${l} L ${g} ${b} L ${H} ${b} Z`},Q=[],Y=x>8?Math.ceil(x/5):1;for(let l=0;l<=x;l+=Y){let g=u(l);Q.push(`
      <line x1="40" y1="${g.toFixed(1)}" x2="${a-18}" y2="${g.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="32" y="${(g+3.5).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="11">${l}</text>
    `)}let G=a>=1400?9:a>=960?7:a>=620?5:3,z=[];for(let l=0;l<G;l++){let g=G===1?0:l/(G-1),H=40+g*w,b=l===0?"start":l===G-1?"end":"middle",R=se(new Date(s+g*d).toISOString());z.push(`
      <line x1="${H.toFixed(1)}" y1="16" x2="${H.toFixed(1)}" y2="${(16+E).toFixed(1)}" stroke="rgba(148,163,184,0.06)" stroke-width="1" />
      <text x="${H.toFixed(1)}" y="202" text-anchor="${b}" fill="#93a0b8" font-size="11">${R}</text>
    `)}let J=u(t.maxConcurrency),j=N(),f=$.map(l=>{let g=O(l);if(!g)return"";let H=l.dashArray?` stroke-dasharray="${l.dashArray}"`:"";return`<path d="${g}" fill="none" stroke="${l.color}" stroke-width="${l.strokeWidth}"${H} stroke-linejoin="round" stroke-linecap="round" />`}).join(""),I=$.map(l=>`<circle data-hover-dot="${l.key}" cx="0" cy="0" r="3.6" fill="${l.color}" stroke="#11151d" stroke-width="1.4" style="display:none;" />`).join("");if(e.innerHTML=`
    <svg width="${a}" height="210" viewBox="0 0 ${a} 210" class="concurrency-svg">
      ${Q.join("")}
      ${z.join("")}
      <line x1="40" y1="${J.toFixed(1)}" x2="${a-18}" y2="${J.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      ${j?`<path d="${j}" fill="rgba(79,140,255,0.16)" />`:""}
      ${f}
      <line id="chartHoverLine" x1="0" y1="16" x2="0" y2="${(16+E).toFixed(1)}" stroke="rgba(232,237,247,0.42)" stroke-dasharray="3 3" stroke-width="1" style="display:none;" />
      ${I}
      <rect id="chartHoverOverlay" x="40" y="16" width="${w}" height="${E}" fill="transparent" style="cursor:crosshair;" />
    </svg>
    <div id="chartTooltip" class="chart-tooltip hidden"></div>
  `,i.length===0)return;let y=e.querySelector("#chartHoverOverlay"),D=e.querySelector("#chartHoverLine"),o=e.querySelector("#chartTooltip");if(!y||!D||!o)return;let _=()=>{D.style.display="none",o.classList.add("hidden"),e.querySelectorAll("[data-hover-dot]").forEach(l=>{l.style.display="none"})};y.onmouseleave=_,y.onmousemove=l=>{let g=y.getBoundingClientRect(),H=Math.max(0,Math.min(w,l.clientX-g.left)),b=s+H/w*d,R=0;for(let ee=0;ee<M.length&&M[ee]<=b;ee++)R=ee;let W=i[R],L=40+H;D.setAttribute("x1",L.toFixed(1)),D.setAttribute("x2",L.toFixed(1)),D.style.display="";for(let ee of $){let de=e.querySelector(`[data-hover-dot="${ee.key}"]`),ge=V.get(ee.key);de&&ge&&(de.setAttribute("cx",L.toFixed(1)),de.setAttribute("cy",ge[R].toFixed(1)),de.style.display="")}let S=fe.map(ee=>{let de=ee.pick(W);return`
        <div class="chart-tooltip-row" ${re.has(ee.key)?'style="opacity:0.45;"':""}>
          <span class="chart-tooltip-name">
            <i class="legend-dot" style="background:${ee.color};"></i>
            ${n(ee.label)}
          </span>
          <span class="chart-tooltip-val">${de}</span>
        </div>
      `}).join("");o.innerHTML=`
      <div class="chart-tooltip-time">${n(X(new Date(b).toISOString()))}</div>
      ${S}
      <div class="chart-tooltip-row" style="margin-top:3px;color:var(--text-muted);">
        <span>\u5E76\u53D1\u4E0A\u9650</span>
        <span class="chart-tooltip-val">${t.maxConcurrency}</span>
      </div>
    `,o.classList.remove("hidden");let C=o.offsetWidth||190,Z=L+12,oe=Z+C>a-6?Math.max(44,L-C-12):Z;o.style.left=`${oe.toFixed(0)}px`}}function Le(e,t,s,r){e.className="tree-page";let a=t.snapshot.tasks,m=new Map(t.snapshot.tags.map(i=>[i.id,i])),h=new Map(a.map(i=>[i.id,i])),k=new Map;for(let i of a){let $=i.parentTaskId&&h.has(i.parentTaskId)?i.parentTaskId:null,c=k.get($)||[];c.push(i),k.set($,c)}for(let i of k.values())i.sort(($,c)=>c.priority-$.priority||$.id-c.id);let v=new Set,p=t.snapshot.subtaskProgressByTaskId||{},w=(i,$)=>{if(v.has(i.id))return"";v.add(i.id);let c=k.get(i.id)||[],x=p[String(i.id)]||le(c),F=ce(x,"tree"),u=(i.tagIds||[]).map(P=>{let U=m.get(P);return U?`<span class="tag tag-custom" style="border-color:${n(U.color)};color:${n(U.color)};">${n(U.name)}</span>`:""}).join(""),B=i.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${i.dependencyIds.map(P=>`#${P}`).join(", ")}</span>`:"",A=i.mergedCommitHash?`<span class="tag tag-hash">${n(te(i.mergedCommitHash))}</span>`:i.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(te(i.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${$*22}px;">
        <div class="tree-node-card" data-task-id="${i.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(i.status)}">${n(K[i.status]||i.status)}</span>
            <span class="task-id">#${i.id}</span>
            <strong class="tree-node-title">${n(i.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${i.priority}</span>
            <span class="tag">${n(i.model)}</span>
            ${F}
            ${u}
            ${B}
            ${A}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${i.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${c.map(P=>w(P,$+1)).join("")}
      </div>
    `},E=k.get(null)||[],d=E.length>0?E.map(i=>w(i,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${a.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${d}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(i=>{i.onclick=()=>s(Number(i.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(i=>{i.onclick=$=>{$.stopPropagation(),r(Number(i.dataset.parentId))}})}function He(e){let t=null,s=null,r=null,a="board",m="all",h=!1,k,v={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},p=document.getElementById("mainContent"),w=document.getElementById("filterTabs"),E=document.getElementById("scheduleWarningBar"),d=document.getElementById("scheduleManagerBtn"),i=document.getElementById("filterTimePreset"),$=document.getElementById("customTimeWrap"),c=document.getElementById("filterCustomFrom"),x=document.getElementById("filterCustomTo"),F=document.getElementById("filterTerminalOnly"),u=document.getElementById("filterTagSelect"),B=document.getElementById("filterIncludeChildTags"),A=document.getElementById("filterIncludeArchived"),P=document.getElementById("filterSearch"),U=document.getElementById("filterCountBadge"),M=Pe(e,async()=>{await j(!1)}),V=Be(e,async()=>{await j(!1)}),O=Me(e,async()=>{await j(!1)}),N=Ee(e,async()=>{await j(!1)},f=>{J(f,!1)});function Q(f,I){if(t){T(`${f}\uFF1A${I}`);return}p.className="timeline-page",p.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(f)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(I)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let y=document.getElementById("retryBootBtn");y&&(y.onclick=()=>{j(!1)})}function Y(){if(!t)return;let{snapshot:f,adapters:I}=t;document.getElementById("repoBadge").textContent=`${f.repositoryName} (${f.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${f.activeSlotCount} / ${f.maxConcurrency}`;let y=t.testQueue,D=y?.maxConcurrentTestRuns??f.maxConcurrentTestRuns??2,o=y?.activeCount??0,_=y?.queuedCount??0,l=document.getElementById("testSlotBadge");if(l.textContent=_>0?`\u6D4B\u8BD5\u69FD ${o} / ${D} \xB7 \u6392\u961F ${_}`:`\u6D4B\u8BD5\u69FD ${o} / ${D}`,y){let L=y.running.map(C=>{let Z=(C.totalStepCount||0)>0?` ${C.currentStepIndex||(C.completedStepCount||0)+1}/${C.totalStepCount}`:"",oe=C.currentStepCommand?`: ${C.currentStepCommand}`:"";return`#${C.taskId}(${C.kind}${Z}${oe})`}).join(`
  `)||"\u65E0",S=y.queued.map(C=>`#${C.taskId}(${C.kind}, \u7B2C${C.queuePosition}\u4F4D)`).join(", ")||"\u65E0";l.title=`\u8FD0\u884C\u4E2D\uFF1A
  ${L}
\u6392\u961F\u4E2D\uFF1A${S}`}document.getElementById("adapterBadges").innerHTML=I.map(L=>`<span class="pill ${L.isAvailable?"pill-ok":"pill-warn"}" title="${n(L.statusSummary)}">${n(L.name)}: ${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let g=document.getElementById("pauseDispatchBtn");g.textContent=f.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",g.className=f.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let H=f.scheduledTasks||[],b=H.filter(L=>L.hasOverlapWarning);if(b.length>0)d.textContent=`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 \u26A0 ${b.length}`,d.className="btn btn-danger btn-sm";else{let L=H.filter(S=>S.enabled).length;d.textContent=L>0?`\u23F1 \u5B9A\u65F6\u4EFB\u52A1 (${L})`:"\u23F1 \u5B9A\u65F6\u4EFB\u52A1",d.className="btn btn-sm"}z(b);let R=ae(f.tags||[]),W=v.selectedTagId!==null?String(v.selectedTagId):"";u.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...R.map(L=>`<option value="${L.tag.id}">${"\u3000".repeat(L.depth)}${n(L.tag.name)}</option>`)].join(""),u.value=W,U.textContent=`\u663E\u793A ${f.tasks.length} / \u5171 ${f.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",a==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",a==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",a==="tree")}function G(){t&&(Y(),a==="board"?(w.classList.remove("force-hidden"),Ce(p,w,t,m,{onSelectTask:f=>{J(f,!1)},onForceWake:f=>{(async()=>{try{await e.forceWake(f,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),T(`\u5DE5\u5355 #${f} \u5DF2\u5F3A\u5236\u5524\u9192`),await j(!1)}catch(I){T(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${I.message}`)}})()},onArchiveTask:(f,I)=>{(async()=>{try{let y=await e.archiveTask(f,I);T(y.message||(I?`\u5DE5\u5355 #${f} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${f} \u5DF2\u53D6\u6D88\u5F52\u6863`)),I&&r===f&&(r=null,document.getElementById("detailDrawer").classList.add("hidden")),await j(!1)}catch(y){T(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${y.message}`)}})()},onMobileTabChange:f=>{m=f,G()}})):a==="timeline"?(w.classList.add("force-hidden"),s?xe(p,s,t.snapshot.tags||[],f=>{J(f,!1)}):(p.className="timeline-page",p.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(w.classList.add("force-hidden"),Le(p,t,f=>{J(f,!1)},f=>{t&&M.openCreate(t,f)})),V.refresh(t),O.refresh(t),N.refresh(t))}function z(f){if(f.length===0){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=f.map(I=>`
      <div class="schedule-warning-item">
        <span><strong>\u26A0 \u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\uFF1A</strong>${n(I.overlapWarningMessage||`\u5B9A\u65F6\u4EFB\u52A1\u300C${I.name}\u300D\u7684\u4E0A\u6B21\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u6B62\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</span>
        <div class="action-bar">
          ${I.lastTaskId?`<button type="button" class="btn btn-sm" data-warn-jump-task="${I.lastTaskId}">\u67E5\u770B\u5DE5\u5355 #${I.lastTaskId}</button>`:""}
          <button type="button" class="btn btn-sm" data-warn-open-sch="1">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>
          <button type="button" class="btn btn-sm" data-warn-clear-sch="${I.id}">\u6D88\u9664\u8B66\u544A</button>
        </div>
      </div>
    `).join(""),E.querySelectorAll("[data-warn-jump-task]").forEach(I=>{I.onclick=()=>{J(Number(I.dataset.warnJumpTask),!1)}}),E.querySelectorAll("[data-warn-open-sch]").forEach(I=>{I.onclick=()=>{t&&N.open(t)}}),E.querySelectorAll("[data-warn-clear-sch]").forEach(I=>{I.onclick=()=>{let y=Number(I.dataset.warnClearSch);(async()=>{try{await e.clearScheduleWarning(y),T("\u5B9A\u65F6\u4EFB\u52A1\u8B66\u544A\u5DF2\u6D88\u9664"),await j(!1)}catch(D){T(`\u6D88\u9664\u8B66\u544A\u5931\u8D25\uFF1A${D.message}`)}})()}})}async function J(f,I){try{r=f;let y=await e.getTask(f);we(y,e,{onRefresh:()=>j(!0),onSelectTask:D=>{J(D,!1)},onEditTask:D=>{t&&M.openEdit(t,D)},onCreateSubtask:D=>{t&&M.openCreate(t,D)},onCloseDrawer:()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")}},t?.snapshot.scheduledTasks||[])}catch(y){I||T(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${y.message}`)}}async function j(f=!1){if(!h){h=!0;try{let I=ke(v);t=await e.getSnapshot(I),a==="timeline"&&(s=await e.getTimeline(I)),G(),r!==null&&await J(r,!0)}catch(I){let y=I.message||String(I);t?f||T(`\u5237\u65B0\u5931\u8D25\uFF1A${y}`):Q("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",y)}finally{h=!1}}}document.getElementById("refreshBtn").onclick=()=>{j(!1)},document.getElementById("createBtn").onclick=()=>{t&&M.openCreate(t,null)},d.onclick=()=>{t&&N.open(t)},document.getElementById("tagManagerBtn").onclick=()=>{t&&V.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&O.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{r=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{a="board",G()},document.getElementById("viewTimelineBtn").onclick=()=>{a="timeline",G(),j(!1)},document.getElementById("viewTreeBtn").onclick=()=>{a="tree",G()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let f=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(f,void 0),T(f?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await j(!1)}catch(I){T(`\u5207\u6362\u5931\u8D25\uFF1A${I.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let f=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,f).then(()=>j(!1)).catch(I=>T(I.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let f=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,f).then(()=>j(!1)).catch(I=>T(I.message))},document.getElementById("decTestConcBtn").onclick=()=>{if(!t)return;let f=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??2,I=Math.max(1,f-1);e.updateRuntime(void 0,void 0,I).then(()=>j(!1)).catch(y=>T(y.message))},document.getElementById("incTestConcBtn").onclick=()=>{if(!t)return;let f=t.testQueue?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??2,I=Math.min(16,f+1);e.updateRuntime(void 0,void 0,I).then(()=>j(!1)).catch(y=>T(y.message))},i.onchange=()=>{v.timePreset=i.value,$.classList.toggle("hidden",v.timePreset!=="custom"),j(!1)},c.onchange=()=>{v.customFrom=c.value,j(!1)},x.onchange=()=>{v.customTo=x.value,j(!1)},F.onchange=()=>{v.filterTerminalOnly=F.checked,j(!1)},u.onchange=()=>{v.selectedTagId=u.value?Number(u.value):null,j(!1)},B.onchange=()=>{v.includeChildTags=B.checked,j(!1)},A.onchange=()=>{v.includeArchived=A.checked,j(!1)},P.oninput=()=>{v.search=P.value,window.clearTimeout(k),k=window.setTimeout(()=>{j(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{v.timePreset="all",v.customFrom="",v.customTo="",v.filterTerminalOnly=!0,v.search="",v.selectedTagId=null,v.includeChildTags=!0,v.includeArchived=!1,i.value="all",$.classList.add("hidden"),c.value="",x.value="",F.checked=!0,u.value="",B.checked=!0,A.checked=!1,P.value="",j(!1)},document.getElementById("attachForm").addEventListener("submit",f=>{f.preventDefault(),(async()=>{try{let I=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),T(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${I.id}`),await j(!1)}catch(I){T(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${I.message}`)}})()}),window.addEventListener("error",f=>{Q("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",f.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",f=>{let I=f.reason instanceof Error?f.reason.message:String(f.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Q("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",I)}),(async()=>{try{await e.connect(f=>{t=f,G()},()=>{j(!0)},f=>{let I=document.getElementById("bootSubText");I&&!t&&(I.textContent=f)}),t||await j(!1)}catch(f){Q("\u8FDE\u63A5 AgentBoard \u5931\u8D25",f.message||String(f))}})()}function Ae(e){let t=new URLSearchParams;for(let[r,a]of Object.entries(e))a==null||a===""||(Array.isArray(a)?a.length>0&&t.set(r,a.join(",")):t.set(r,String(a)));let s=t.toString();return s?`?${s}`:""}async function q(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),r=await s.text(),a=r?JSON.parse(r):{};if(!s.ok)throw new Error(a.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return a}var pe=class{mode="web";async connect(t,s){let r=()=>{let a=new EventSource("/api/events");a.addEventListener("board_changed",()=>s()),a.onerror=()=>{a.close(),window.setTimeout(r,3e3)}};r()}getSnapshot(t){return q(`/api/board${Ae(t)}`)}getTask(t){return q(`/api/tasks/${t}`)}createTask(t){return q("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return q(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return q("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return q(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return q(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return q(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return q(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return q(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return q(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,s,r=!1){return q(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s,includeSubtasks:r})})}cancelTask(t,s,r){return q(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:r})})}forceWake(t,s){return q(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return q(`/api/analytics/timeline${Ae(t)}`)}inspectCommits(t){return q(`/api/tasks/${t}/commits`)}sendMessage(t,s,r){return q(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:r,content:s})})}ackMessages(t){return q(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return q("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return q(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return q(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,r,a){return q("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:r,description:a})})}deleteModel(t,s){return q(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s,r){return q("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s,maxConcurrentTestRuns:r})})}listOrphanWorktrees(){return q("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return q("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return q("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return q(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return q(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return q(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return q(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return q(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};He(new pe);})();
