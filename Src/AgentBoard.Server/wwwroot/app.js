(()=>{var oe=[{key:"draft_blocked",title:"\u8349\u7A3F / \u7B49\u5F85\u524D\u7F6E",statuses:["Draft","Blocked"]},{key:"queued",title:"\u6392\u961F\u5C31\u7EEA",statuses:["Queued"]},{key:"active",title:"\u89C4\u5212 / \u5F00\u53D1\u4E2D",statuses:["Planning","Running"]},{key:"waiting",title:"\u534F\u4F5C\u7B49\u5F85\u4E2D",statuses:["Waiting"]},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",statuses:["PlanReady"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",statuses:["MergeQueued"]},{key:"done",title:"\u5DF2\u5B8C\u6210",statuses:["Done"]},{key:"closed",title:"\u9700\u4ECB\u5165 / \u64A4\u9500",statuses:["Failed","Cancelled"]}],W={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Y={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a77bff",PlanReady:"#f5b642",Running:"#4f8cff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#3bd189",Failed:"#ff6b78",Cancelled:"#64748b"},re={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Q(e){return e?e.slice(0,10):""}function J(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function z(e){let t=new Date(e),o=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),l=String(t.getHours()).padStart(2,"0"),m=String(t.getMinutes()).padStart(2,"0");return`${o}-${s} ${l}:${m}`}function G(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let o=Math.floor(t/60),s=t%60;if(o<60)return s>0?`${o}m ${s}s`:`${o}m`;let l=Math.floor(o/60),m=o%60;return m>0?`${l}h ${m}m`:`${l}h`}function ne(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${G(t)}`}function b(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function K(e){let t=new Map,o=new Set(e.map(g=>g.id));for(let g of e){let v=g.parentId&&o.has(g.parentId)?g.parentId:null,p=t.get(v)||[];p.push(g),t.set(v,p)}for(let g of t.values())g.sort((v,p)=>v.sortOrder-p.sortOrder||v.id-p.id);let s=[],l=new Set,m=(g,v,p)=>{let a=t.get(g)||[];for(let h of a){if(l.has(h.id))continue;l.add(h.id);let y=p?`${p} / ${h.name}`:h.name;s.push({tag:h,depth:v,fullPath:y}),m(h.id,v+1,y)}};return m(null,0,""),s}function de(e){let t={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags},o=new Date;if(e.timePreset==="today"){let s=new Date(o.getFullYear(),o.getMonth(),o.getDate());t.fromUtc=s.toISOString()}else if(e.timePreset==="7d")t.fromUtc=new Date(o.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")t.fromUtc=new Date(o.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(t.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let s=new Date(e.customTo);s.setHours(23,59,59,999),t.toUtc=s.toISOString()}return e.search.trim()&&(t.search=e.search.trim()),e.selectedTagId!==null&&(t.tagIds=[e.selectedTagId]),t}function le(e,t,o){let{detail:s,sessionOpenHint:l,liveSessionState:m,waiterConnected:g,collabWaiterConnected:v,isStaleSession:p}=e,a=s.task;document.getElementById("detailId").textContent=`#${a.id}`;let h=document.getElementById("detailStatus");h.textContent=W[a.status]||a.status,h.className=`status-badge st-${a.status}`,document.getElementById("detailTitle").textContent=a.title;let y=[];["Done","Cancelled"].includes(a.status)||y.push('<button class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),a.status==="Draft"&&y.push('<button class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),a.status==="Waiting"&&y.push('<button class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),a.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(a.status)&&y.push('<button class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),a.status==="PlanReady"&&y.push('<button class="btn btn-success btn-sm" id="actApprove">\u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),a.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(a.status)&&y.push(`<button class="btn btn-sm" id="actMerge">${a.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(a.status)&&y.push('<button class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(a.status==="Failed"||a.status==="Cancelled")&&y.push('<button class="btn btn-primary btn-sm" id="actRetry">\u91CD\u65B0\u6FC0\u6D3B</button>'),y.push('<button class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let i=[];p&&i.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),s.unreadMessageCount>0&&!v&&i.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${s.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u76EE\u6807\u4F1A\u8BDD\u672A\u6302\u534F\u4F5C\u76D1\u542C\uFF0C\u5C06\u5728\u5176\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u6536\u5230\uFF09\u3002</div>`);let c=s.tags?.length?s.tags.map(d=>`<span class="tag tag-custom" style="border-color:${n(d.color)};color:${n(d.color)};">${n(d.name)}</span>`).join(" "):'<span class="task-id">\u672A\u6253\u6807\u7B7E</span>',M=s.parentTask?`<button class="link-chip" data-jump-task="${s.parentTask.id}">\u2191 #${s.parentTask.id} [${n(W[s.parentTask.status]||s.parentTask.status)}] ${n(s.parentTask.title)}</button>`:'<span class="task-id">\u9876\u5C42\u5DE5\u5355</span>',x=s.subtasks?.length?s.subtasks.map(d=>`
        <div class="subtask-row" data-jump-task="${d.id}">
          <span class="status-badge st-${n(d.status)}">${n(W[d.status]||d.status)}</span>
          <strong>#${d.id}</strong>
          <span>${n(d.title)}</span>
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(Q(d.mergedCommitHash))}</span>`:""}
          ${!d.mergedCommitHash&&d.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Q(d.deliveredBranchHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u6682\u65E0\u5B50\u5DE5\u5355</span>',I=Te(s.stageSpans||[]),P=s.prerequisites.length?s.prerequisites.map(d=>`
        <div class="subtask-row" data-jump-task="${d.taskId}">
          <span class="status-badge st-${n(d.status)}">${n(W[d.status]||d.status)}</span>
          <strong>#${d.taskId}</strong> ${n(d.title)}
          ${d.mergedCommitHash?`<span class="tag tag-hash">${n(Q(d.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="task-id">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',T=s.dependents.length?s.dependents.map(d=>`<button class="link-chip" data-jump-task="${d.id}">#${d.id} ${n(d.title)}</button>`).join(" "):'<span class="task-id">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>',C=(s.messages||[]).length>0?s.messages.map(d=>{let H=d.senderRole==="User"?"\u7528\u6237":d.fromTaskId?`\u5DE5\u5355 #${d.fromTaskId}`:d.senderRole,E=d.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':d.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${d.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(H)}</strong> \xB7 <span class="tag">${n(re[d.kind]||d.kind)}</span> ${E}</span>
              <span class="task-id">${J(d.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(d.content)}</div>
          </div>
        `}).join(""):'<div class="task-id">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',k=a.status!=="Done"&&a.status!=="Cancelled"?`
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
  `:"",A=s.events.slice().reverse().map(d=>`
    <div class="event-item">
      <div class="event-time">${J(d.createdAtUtc)} \xB7 ${n(d.kind)}</div>
      <div>${n(d.message)}</div>
      ${d.detail?`<pre class="event-detail">${n(d.detail)}</pre>`:""}
    </div>
  `).join(""),r=a.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${a.waitingForTaskIds?.length?a.waitingForTaskIds.map(d=>`#${d}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(a.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(ne(a.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${v?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${a.waitReason?`<br/>\u539F\u56E0\uFF1A${n(a.waitReason)}`:""}
      </div>
    `:"";document.getElementById("detailBody").innerHTML=`
    <div class="action-bar">${y.join("")}</div>
    ${i.join("")}

    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(a.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>

    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${c}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${M}</div>
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${a.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":a.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${a.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${a.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(a.adapterName)} / <strong>${n(a.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(a.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${a.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${g?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${r}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(a.sessionTitle||"-")}${m?` [${n(m)}]`:""}<br/>
          ${l?`${n(l)} <button class="btn btn-sm" id="copySessionBtn">\u590D\u5236</button>`:"-"}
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
      <div class="msg-list">${C}</div>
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
      <div class="stack-sm">${x}</div>
      <h3 style="margin-top:10px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${P}</div>
      <h3 style="margin-top:10px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${T}</div>
    </div>

    ${k}

    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${s.events.length} \u6761\uFF09</h3>
      <div>${A}</div>
    </div>
  `,be(a,l,t,o),document.getElementById("detailDrawer").classList.remove("hidden")}function Te(e){if(!e||e.length===0)return"";let t=Date.now(),o=e.map(g=>{let v=new Date(g.startedAtUtc).getTime(),p=g.endedAtUtc?new Date(g.endedAtUtc).getTime():t;return{span:g,sec:Math.max(.5,(p-v)/1e3)}}),s=o.reduce((g,v)=>g+v.sec,0)||1,l=o.map(({span:g,sec:v})=>{let p=v/s*100,a=Y[g.status]||"#64748b",h=`${W[g.status]||g.status}\uFF08\u7B2C${g.attempt}\u6B21\uFF09\uFF1A${G(v)}`;return`<div style="width:${p.toFixed(2)}%;background:${a};height:100%;" title="${n(h)}"></div>`}).join(""),m=o.map(({span:g,sec:v})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Y[g.status]||"#64748b"};"></i>${n(W[g.status]||g.status)} #${g.attempt}</span>
      <span class="task-id">${J(g.startedAtUtc)} \u2192 ${g.endedAtUtc?J(g.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong>${G(v)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${G(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${l}</div>
      <div class="span-list">${m}</div>
    </div>
  `}function $e(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',o=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(s.shortHash)}</span>
          <span>${n(s.subject)}</span>
          <span class="task-id">${n(s.author)} \xB7 ${J(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="task-id">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${o}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function be(e,t,o,s){let l=(a,h)=>{let y=document.getElementById(a);y&&(y.onclick=()=>{h().catch(i=>b(i.message))})},m=document.getElementById("actEdit");m&&(m.onclick=()=>s.onEditTask(e));let g=document.getElementById("actCreateSub");g&&(g.onclick=()=>s.onCreateSubtask(e.id));let v=document.getElementById("copySessionBtn");v&&(v.onclick=()=>{navigator.clipboard.writeText(t),b("\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6")}),document.querySelectorAll("[data-jump-task]").forEach(a=>{a.onclick=()=>s.onSelectTask(Number(a.dataset.jumpTask))}),l("actPublish",async()=>{await o.publishTask(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),l("actForceWake",async()=>{await o.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),b(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),l("actSwitchNew",async()=>{await o.switchToNewSession(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),l("actApprove",async()=>{await o.approvePlan(e.id,!0),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),l("actMerge",async()=>{await o.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),b(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),l("actComplete",async()=>{await o.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),b(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),l("actRetry",async()=>{await o.retryTask(e.id),b(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),l("actCancel",async()=>{let a=document.getElementById("cancelPolicy").value,h=document.getElementById("cancelCleanWt").checked;await o.cancelTask(e.id,a,h),b(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),l("actInspectCommits",async()=>{let a=document.getElementById("commitInspectArea");a.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";let h=await o.inspectCommits(e.id);a.innerHTML=$e(h)}),l("actAckMsgs",async()=>{await o.ackMessages(e.id),b("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()});let p=document.getElementById("sendMsgForm");p&&(p.onsubmit=a=>{a.preventDefault(),(async()=>{try{let h=document.getElementById("msgKind").value,y=document.getElementById("msgContent"),i=y.value.trim();if(!i)return;await o.sendMessage(e.id,i,h),y.value="",b("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await s.onRefresh()}catch(h){b(`\u53D1\u9001\u5931\u8D25\uFF1A${h.message}`)}})()})}function ce(e,t){let o=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),l=document.getElementById("maintModelList"),m=document.getElementById("maintModelForm"),g=document.getElementById("maintModelId"),v=document.getElementById("maintModelName"),p=document.getElementById("maintModelDesc"),a=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),y=document.getElementById("cleanAllWorktreesBtn"),i=document.getElementById("cleanDeleteBranches"),c=null,M=[],x=()=>{if(!c)return;let T=s.value||c.config.defaultAdapter||"antigravity",C=c.modelsByAdapter?.[T]||[];l.innerHTML=C.length>0?C.map(w=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(w.displayName)}</strong>
              <span class="tag mono">${n(w.modelId)}</span>
              <span class="tag">${n(w.source)}</span>
              ${w.description?`<span class="task-id">${n(w.description)}</span>`:""}
            </div>
            ${w.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(w.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(w=>{w.onclick=()=>{let k=w.dataset.delModel;(async()=>{try{await e.deleteModel(T,k),b(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${k}`),await t()}catch(A){b(`\u5220\u9664\u5931\u8D25\uFF1A${A.message}`)}})()}})},I=()=>{if(M.length===0){a.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}a.innerHTML=M.map((T,C)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(T.worktreePath)}</div>
          <div class="task-id">${n(T.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(T.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${C}">\u6E05\u7406</button>
      </div>
    `).join(""),a.querySelectorAll("[data-clean-idx]").forEach(T=>{T.onclick=()=>{let C=M[Number(T.dataset.cleanIdx)];C&&(async()=>{try{let w=await e.cleanupOrphanWorktrees([C.worktreePath],i.checked);b(`\u5DF2\u6E05\u7406 ${w.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await P()}catch(w){b(`\u6E05\u7406\u5931\u8D25\uFF1A${w.message}`)}})()}})},P=async()=>{a.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{M=await e.listOrphanWorktrees(),I()}catch(T){a.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(T.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>o.classList.add("hidden"),s.onchange=x,h.onclick=()=>{P()},y.onclick=()=>{(async()=>{try{let T=await e.cleanupOrphanWorktrees([],i.checked);b(`\u5171\u6E05\u7406 ${T.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await P()}catch(T){b(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${T.message}`)}})()},m.addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let C=s.value||c?.config.defaultAdapter||"antigravity";await e.saveModel(C,g.value.trim(),v.value.trim(),p.value.trim()),m.reset(),b("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(C){b(`\u4FDD\u5B58\u5931\u8D25\uFF1A${C.message}`)}})()}),{open(T){c=T,s.innerHTML=T.adapters.map(C=>`<option value="${n(C.name)}" ${C.name===T.config.defaultAdapter?"selected":""}>${n(C.name)}</option>`).join(""),x(),o.classList.remove("hidden"),P()},refresh(T){c=T,o.classList.contains("hidden")||x()}}}function ue(e,t){let o=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),l=document.getElementById("tagForm"),m=document.getElementById("tagFormTitle"),g=document.getElementById("tagName"),v=document.getElementById("tagParent"),p=document.getElementById("tagColor"),a=document.getElementById("tagDesc"),h=document.getElementById("tagDefaultModel"),y=document.getElementById("tagDefaultPreset"),i=document.getElementById("tagPromptHint"),c=document.getElementById("tagSortOrder"),M=document.getElementById("tagDeletePolicy"),x=null,I=null,P=k=>{if(!x)return;let A=K(x.snapshot.tags||[]);v.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...A.filter(E=>E.tag.id!==k).map(E=>`<option value="${E.tag.id}">${"\u3000".repeat(E.depth)}${n(E.tag.name)}</option>`)].join("");let r=x.config.defaultAdapter||"antigravity",d=x.modelsByAdapter?.[r]||[];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...d.map(E=>`<option value="${n(E.modelId)}">${n(E.displayName)} (${n(E.modelId)})</option>`)].join("");let H=[...new Set(["default",...x.config.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...H.map(E=>`<option value="${n(E)}">${E==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":E==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(E)}</option>`)].join("")},T=(k=null)=>{I=null,m.textContent=k?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${k}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",l.reset(),p.value="#4f8cff",c.value="0",P(null),v.value=k?String(k):""},C=k=>{I=k.id,m.textContent=`\u7F16\u8F91\u6807\u7B7E #${k.id}\uFF1A${k.name}`,P(k.id),g.value=k.name,v.value=k.parentId?String(k.parentId):"",p.value=k.color||"#4f8cff",a.value=k.description||"",h.value=k.defaultModel||"",y.value=k.defaultVerifyPreset||"",i.value=k.promptHint||"",c.value=String(k.sortOrder||0)},w=()=>{if(!x)return;let k=K(x.snapshot.tags||[]);if(k.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=k.map(({tag:r,depth:d})=>`
      <div class="tag-tree-row" style="padding-left:${d*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${n(r.color)};"></span>
          <strong>${n(r.name)}</strong>
          ${r.defaultModel?`<span class="tag">${n(r.defaultModel)}</span>`:""}
          ${r.defaultVerifyPreset?`<span class="tag">${n(r.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${r.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${r.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${r.id}">\u5220</button>
        </div>
      </div>
    `).join("");let A=new Map((x.snapshot.tags||[]).map(r=>[r.id,r]));s.querySelectorAll("[data-add-child]").forEach(r=>{r.onclick=()=>T(Number(r.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(r=>{r.onclick=()=>{let d=A.get(Number(r.dataset.editTag));d&&C(d)}}),s.querySelectorAll("[data-del-tag]").forEach(r=>{r.onclick=()=>{let d=Number(r.dataset.delTag);(async()=>{try{await e.deleteTag(d,M.value),b("\u6807\u7B7E\u5DF2\u79FB\u9664"),I===d&&T(),await t()}catch(H){b(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>o.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>T(),l.addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let A=v.value?Number(v.value):null,r={name:g.value.trim(),color:p.value||"#4f8cff",description:a.value.trim(),sortOrder:Number(c.value)||0};I!==null?(A!==null?r.parentId=A:r.clearParentId=!0,h.value?r.defaultModel=h.value:r.clearDefaultModel=!0,y.value?r.defaultVerifyPreset=y.value:r.clearDefaultVerifyPreset=!0,i.value.trim()?r.promptHint=i.value.trim():r.clearPromptHint=!0,await e.updateTag(I,r),b("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(A!==null&&(r.parentId=A),h.value&&(r.defaultModel=h.value),y.value&&(r.defaultVerifyPreset=y.value),i.value.trim()&&(r.promptHint=i.value.trim()),await e.createTag(r),b("\u6807\u7B7E\u5DF2\u521B\u5EFA")),T(),await t()}catch(A){b(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(k){x=k,T(),w(),o.classList.remove("hidden")},refresh(k){x=k,o.classList.contains("hidden")||w()}}}function me(e,t){let o=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),l=document.getElementById("taskForm"),m=document.getElementById("inTitle"),g=document.getElementById("inDesc"),v=document.getElementById("inPriority"),p=document.getElementById("inMode"),a=document.getElementById("inAutoMerge"),h=document.getElementById("inParentTask"),y=document.getElementById("inAdapter"),i=document.getElementById("inModelSelect"),c=document.getElementById("customModelWrap"),M=document.getElementById("inCustomModel"),x=document.getElementById("inSaveCustomModel"),I=document.getElementById("inPreset"),P=document.getElementById("publishFieldWrap"),T=document.getElementById("inPublish"),C=document.getElementById("tagPicker"),w=document.getElementById("depSearchInput"),k=document.getElementById("depShowDone"),A=document.getElementById("depSelectedChips"),r=document.getElementById("depPicker"),d=document.getElementById("submitTaskBtn"),H=null,E=null,B=new Set,u=new Set,S=!1,U=!1,q=(D,$)=>{if(!H)return;let F=H.modelsByAdapter?.[D]||[],O=F.some(N=>N.modelId.toLowerCase()===$.toLowerCase()),_=F.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`).join("");if(i.innerHTML=`${_}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,O){let N=F.find(j=>j.modelId.toLowerCase()===$.toLowerCase());i.value=N.modelId,c.classList.add("hidden"),M.value=""}else $?(i.value="__custom__",c.classList.remove("hidden"),M.value=$):F.length>0&&(i.value=F[0].modelId,c.classList.add("hidden"))},se=()=>{if(!H)return;let D=K(H.snapshot.tags||[]);if(D.length===0){C.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}C.innerHTML=D.map(({tag:$,depth:F})=>{let O=u.has($.id)?"checked":"",_=[$.defaultModel?`\u6A21\u578B:${$.defaultModel}`:"",$.defaultVerifyPreset?`\u9A8C\u8BC1:${$.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${F*14+4}px;">
          <input type="checkbox" value="${$.id}" ${O} />
          <span class="color-dot" style="background:${n($.color)};"></span>
          <span>${n($.name)}</span>
          ${_?`<span class="task-id">(${n(_)})</span>`:""}
        </label>
      `}).join(""),C.querySelectorAll('input[type="checkbox"]').forEach($=>{$.onchange=()=>{let F=Number($.value);$.checked?u.add(F):u.delete(F),!E&&H&&V(H.snapshot.tags)}})},V=D=>{let $=new Map(D.map(_=>[_.id,_])),F=null,O=null;for(let _ of u){let N=_,j=new Set;for(;N&&!j.has(N);){j.add(N);let f=$.get(N);if(!f)break;!F&&f.defaultModel&&(F=f.defaultModel),!O&&f.defaultVerifyPreset&&(O=f.defaultVerifyPreset),N=f.parentId}}!S&&F&&q(y.value,F),!U&&O&&(I.value=O)},Z=()=>{if(!H)return;let D=H.snapshot.tasks,$=new Map((H.snapshot.tags||[]).map(f=>[f.id,f])),F=new Map(D.map(f=>[f.id,f])),O=w.value.trim().toLowerCase(),_=k.checked,N=E?.id??-1;B.size===0?A.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(A.innerHTML=[...B].map(f=>{let L=F.get(f),X=L?`#${L.id} ${L.title}`:`#${f}`;return`<span class="chip">#${f} ${n(L?L.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${f}" title="${n(X)}">\xD7</button></span>`}).join(""),A.querySelectorAll("[data-remove-dep]").forEach(f=>{f.onclick=()=>{B.delete(Number(f.dataset.removeDep)),Z()}}));let j=D.filter(f=>f.id!==N&&f.status!=="Cancelled").filter(f=>_||f.status!=="Done"||B.has(f.id)).filter(f=>{if(!O)return!0;let L=O.startsWith("#")?O.slice(1):O,X=(f.tagIds||[]).map(te=>$.get(te)?.name||"").join(" ").toLowerCase();return String(f.id).includes(L)||f.title.toLowerCase().includes(O)||(W[f.status]||f.status).toLowerCase().includes(O)||X.includes(O)}).sort((f,L)=>{let X=f.status==="Done"?1:0,te=L.status==="Done"?1:0;return X!==te?X-te:L.id-f.id});r.innerHTML=j.length>0?j.slice(0,80).map(f=>{let L=B.has(f.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${f.id}" ${L} />
              <span class="status-badge st-${n(f.status)}">${n(W[f.status]||f.status)}</span>
              <span class="task-id">#${f.id}</span>
              <span class="picker-text">${n(f.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',r.querySelectorAll('input[type="checkbox"]').forEach(f=>{f.onchange=()=>{let L=Number(f.value);f.checked?B.add(L):B.delete(L),Z()}})};y.onchange=()=>{let D=i.value==="__custom__"?M.value.trim():i.value;q(y.value,D)},i.onchange=()=>{S=!0,i.value==="__custom__"?(c.classList.remove("hidden"),M.focus()):c.classList.add("hidden")},I.onchange=()=>{U=!0},w.oninput=Z,k.onchange=Z;let ie=(D,$,F,O,_,N)=>{H=D,y.innerHTML=D.adapters.map(L=>`<option value="${n(L.name)}">${n(L.name)} (${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),y.value=O;let j=[...new Set(["default",...D.config.verifyPresets||[],"skip"])];I.innerHTML=j.map(L=>`<option value="${n(L)}">${L==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":L==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(L)}</option>`).join(""),I.value=j.includes(N)?N:"default";let f=D.snapshot.tasks.filter(L=>L.id!==$&&L.status!=="Cancelled");h.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...f.map(L=>`<option value="${L.id}">#${L.id} [${n(W[L.status]||L.status)}] ${n(L.title)}</option>`)].join(""),h.value=F?String(F):"",q(O,_),w.value="",k.checked=!1,x.checked=!1,se(),Z()},ye=(D,$=null)=>{E=null,S=!1,U=!1,B=new Set,u=new Set,s.textContent=$?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${$}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",d.textContent="\u521B\u5EFA\u5DE5\u5355",P.classList.remove("hidden"),l.reset(),v.value="50",p.value="AutoImplement",a.value=D.config.autoMergeByDefault?"true":"false",T.checked=!0,ie(D,null,$,D.config.defaultAdapter||"antigravity",D.config.defaultModel||"pro","default"),o.classList.remove("hidden"),m.focus()},ke=(D,$)=>{E=$,S=!0,U=!0,B=new Set($.dependencyIds||[]),u=new Set($.tagIds||[]),s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${$.id}`,d.textContent="\u4FDD\u5B58\u4FEE\u6539",P.classList.add("hidden"),m.value=$.title,g.value=$.description,v.value=String($.priority),p.value=$.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",a.value=$.autoMerge?"true":"false",ie(D,$.id,$.parentTaskId??null,$.adapterName,$.model,$.verifyPreset),o.classList.remove("hidden")},ee=()=>{o.classList.add("hidden"),E=null};return document.getElementById("closeTaskModalBtn").onclick=ee,document.getElementById("cancelTaskModalBtn").onclick=ee,l.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let $=y.value,F=i.value==="__custom__",O=F?M.value.trim():i.value;if(!O){b("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}F&&x.checked&&await e.saveModel($,O,O,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let _=h.value,N=_?Number(_):void 0,j={title:m.value.trim(),description:g.value.trim(),priority:Number(v.value),executionMode:p.value,autoMerge:a.value==="true",adapterName:$,model:O,verifyPreset:I.value,dependencyIds:[...B],tagIds:[...u]};if(E)N?j.parentTaskId=N:j.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(E.status)||delete j.dependencyIds,await e.updateTask(E.id,j),b(`\u5DE5\u5355 #${E.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{N&&(j.parentTaskId=N),j.publishImmediately=T.checked;let f=await e.createTask(j);b(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${f.id}`)}ee(),await t()}catch($){b(`\u64CD\u4F5C\u5931\u8D25\uFF1A${$.message}`)}})()}),{openCreate:ye,openEdit:ke,close:ee}}function pe(e,t,o,s,l){let{snapshot:m}=o,g=new Map(m.tags.map(a=>[a.id,a])),v=new Set(m.staleSessionTaskIds||[]),p=m.unreadMessageCounts||{};t.innerHTML=[`<button class="tab-btn ${s==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${m.tasks.length})</button>`,...oe.map(a=>{let h=m.tasks.filter(y=>a.statuses.includes(y.status)).length;return`<button class="tab-btn ${s===a.key?"active":""}" data-tab="${a.key}">${n(a.title)} (${h})</button>`})].join(""),t.querySelectorAll(".tab-btn").forEach(a=>{a.onclick=()=>l.onMobileTabChange(a.dataset.tab||"all")}),e.className="board-grid",e.innerHTML=oe.map(a=>{let h=m.tasks.filter(c=>a.statuses.includes(c.status)),y=s!=="all"&&s!==a.key?"mobile-hidden":"",i=h.map(c=>Ie(c,o,g,v,p)).join("")||'<div class="empty-col">\u6682\u65E0\u5DE5\u5355</div>';return`
      <section class="column ${y}">
        <div class="column-header">
          <span>${n(a.title)}</span>
          <span class="column-count">${h.length}</span>
        </div>
        <div class="column-list">${i}</div>
      </section>
    `}).join(""),e.querySelectorAll(".card").forEach(a=>{a.onclick=()=>l.onSelectTask(Number(a.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(a=>{a.onclick=h=>{h.stopPropagation(),l.onForceWake(Number(a.dataset.taskId))}})}function Ie(e,t,o,s,l){let m=[`<span class="tag tag-prio">P${e.priority}</span>`];e.parentTaskId&&m.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`);for(let p of e.tagIds||[]){let a=o.get(p);a&&m.push(`<span class="tag tag-custom" style="border-color:${n(a.color)};color:${n(a.color)};">${n(a.name)}</span>`)}if(e.executionMode==="PlanOnly"&&m.push('<span class="tag tag-plan">\u4EC5Plan</span>'),!e.autoMerge&&e.executionMode!=="ExternalSession"&&m.push('<span class="tag tag-branch">\u5206\u652F\u4EA4\u4ED8</span>'),e.executionMode==="ExternalSession"&&(m.push('<span class="tag tag-plan">\u5916\u7ED1\u4F1A\u8BDD</span>'),e.autoCompleteOnIdlePush&&e.status==="Running"&&m.push('<span class="tag">\u76D1\u542C\u63A8\u9001</span>')),e.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued"].includes(e.status)){let p=(t.connectedWaiterTaskIds||[]).includes(e.id);m.push(`<span class="tag ${p?"tag-hash":"tag-err"}">\u5524\u9192\u539F\u4F1A\u8BDD(${p?"\u5728\u7EBF":"\u79BB\u7EBF"})</span>`)}if(e.status==="Waiting"){let p=(t.connectedCollabWaiterTaskIds||[]).includes(e.id),a=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(h=>`#${h}`).join(","):"\u4FE1\u7BB1";m.push(`<span class="tag tag-wait">\u7B49 ${a} \xB7 ${n(ne(e.waitTimeoutAtUtc))}</span>`),m.push(`<span class="tag ${p?"tag-hash":"tag-warn"}">${p?"\u76D1\u542C\u5728\u7EBF":"\u76D1\u542C\u79BB\u7EBF"}</span>`)}e.dependencyIds?.length&&m.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.map(p=>`#${p}`).join(",")}</span>`),e.mergedCommitHash?m.push(`<span class="tag tag-hash">${n(Q(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&m.push(`<span class="tag tag-branch">\u5206\u652F@${n(Q(e.deliveredBranchHash))}</span>`);let g=l[String(e.id)]||0;g>0&&m.push(`<span class="tag tag-msg">\u2709 ${g} \u672A\u8BFB</span>`),s.has(e.id)&&m.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F</span>'),e.status==="Failed"&&m.push('<span class="tag tag-err">\u9700\u5904\u7406</span>');let v=e.status==="Waiting"?`<div style="margin-top:6px;"><button class="btn btn-warn btn-sm card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button></div>`:"";return`
    <article class="card ${e.status==="PlanReady"?"card-plan-ready":""} ${e.status==="Waiting"?"card-waiting":""}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-id">#${e.id} \xB7 ${n(e.model)}</span>
        <span class="status-badge st-${n(e.status)}">${n(W[e.status]||e.status)}</span>
      </div>
      <div class="card-title">${n(e.title)}</div>
      <div class="card-meta">${m.join("")}</div>
      ${v}
    </article>
  `}function ge(e,t,o,s){e.className="timeline-page";let l=new Map(o.map(c=>[c.id,c])),m=new Date(t.windowStartUtc).getTime(),g=Math.max(m+6e4,new Date(t.windowEndUtc).getTime()),v=g-m,p=[{label:"\u5CF0\u503C\u6D3B\u8DC3\u5E76\u53D1",value:`${t.peakActiveConcurrency} / ${t.maxConcurrency}`,accent:"var(--accent)"},{label:"\u5E73\u5747\u6D3B\u8DC3\u5E76\u53D1",value:String(t.averageActiveConcurrency),accent:"var(--ok)"},{label:"\u7A97\u53E3\u5185\u5DE5\u5355\u6570",value:String(t.tasks.length),accent:"var(--text)"},...t.stageSummaries.filter(c=>["Queued","Planning","PlanReady","Running","Waiting","MergeQueued"].includes(c.status)).map(c=>({label:`${W[c.status]||c.status} \u5E73\u5747\u8017\u65F6`,value:`${G(c.averageSeconds)} (${c.spanCount}\u6B21)`,accent:Y[c.status]||"var(--text-muted)"}))],a=we(t,m,g),h=Date.now(),y=t.tasks.length===0?'<div class="empty-col" style="padding:24px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u8BB0\u5F55\u3002</div>':t.tasks.map(c=>{let M=c.tagIds.map(I=>{let P=l.get(I);return P?`<span class="tag tag-custom" style="border-color:${n(P.color)};color:${n(P.color)};">${n(P.name)}</span>`:""}).join(""),x=c.spans.map(I=>{let P=Math.max(m,new Date(I.startedAtUtc).getTime()),T=Math.min(g,I.endedAtUtc?new Date(I.endedAtUtc).getTime():h);if(T<=P)return"";let C=(P-m)/v*100,w=Math.max(.5,(T-P)/v*100),k=Y[I.status]||"#64748b",A=Math.max(0,(T-P)/1e3),r=`${W[I.status]||I.status}\uFF08\u7B2C ${I.attempt} \u6B21\uFF09
${J(I.startedAtUtc)} ~ ${I.endedAtUtc?J(I.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${G(A)}${I.note?`
\u8BF4\u660E\uFF1A${I.note}`:""}`;return`<div class="gantt-seg" style="left:${C.toFixed(3)}%;width:${w.toFixed(3)}%;background:${k};" title="${n(r)}"></div>`}).join("");return`
          <div class="gantt-row" data-task-id="${c.taskId}">
            <div class="gantt-label">
              <div class="gantt-title">
                <span class="task-id">#${c.taskId}</span>
                <span>${n(c.title)}</span>
              </div>
              <div class="gantt-sub">
                <span class="status-badge st-${n(c.currentStatus)}">${n(W[c.currentStatus]||c.currentStatus)}</span>
                <span class="task-id">${n(c.model)}</span>
                ${M}
              </div>
            </div>
            <div class="gantt-track">${x}</div>
          </div>
        `}).join(""),i=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(c=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Y[c]};"></i>
      ${n(W[c])}
    </span>
  `).join("");e.innerHTML=`
    <section class="kpi-grid">
      ${p.map(c=>`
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
          <span class="task-id">${z(t.windowStartUtc)} \uFF5E ${z(t.windowEndUtc)}</span>
        </div>
        <div class="legend-bar">
          <span class="legend-item"><i class="legend-dot" style="background:#4f8cff;"></i>\u6D3B\u8DC3\u6267\u884C\u69FD(\u89C4\u5212/\u5F00\u53D1)</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f97316;"></i>\u534F\u4F5C\u7B49\u5F85</span>
          <span class="legend-item"><i class="legend-dot" style="background:#22d3ee;"></i>\u5408\u5E76\u961F\u5217</span>
          <span class="legend-item"><i class="legend-dot" style="background:#f5b642;"></i>\u5F85\u6279\u65B9\u6848</span>
          <span class="legend-item"><i class="legend-dash"></i>\u5E76\u53D1\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
      </div>
      <div class="chart-wrap">${a}</div>
    </section>

    <section class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u5DE5\u5355\u9636\u6BB5\u8017\u65F6\u7518\u7279\u6761\uFF08\u70B9\u51FB\u5DE5\u5355\u67E5\u770B\u8BE6\u60C5\uFF09</h3>
        <div class="legend-bar">${i}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-spacer"></div>
        <div class="gantt-axis-ticks">
          <span>${z(t.windowStartUtc)}</span>
          <span>${z(new Date(m+v*.25).toISOString())}</span>
          <span>${z(new Date(m+v*.5).toISOString())}</span>
          <span>${z(new Date(m+v*.75).toISOString())}</span>
          <span>${z(t.windowEndUtc)}</span>
        </div>
      </div>
      <div class="gantt-list">${y}</div>
    </section>
  `,e.querySelectorAll(".gantt-row").forEach(c=>{c.onclick=()=>s(Number(c.dataset.taskId))})}function we(e,t,o){let y=Math.max(1,o-t),i=e.concurrencySeries||[],c=i.reduce((r,d)=>Math.max(r,d.activeExecutionCount,d.waitingCount,d.mergeQueuedCount,d.planReadyCount),0),M=Math.max(e.maxConcurrency+1,c+1,2),x=r=>36+(new Date(r).getTime()-t)/y*870,I=r=>154-r/M*140,P=(r,d)=>{if(i.length===0)return"";let H=`M ${x(i[0].atUtc).toFixed(1)} ${I(r(i[0])).toFixed(1)}`;for(let E=1;E<i.length;E++){let B=I(r(i[E-1])).toFixed(1),u=x(i[E].atUtc).toFixed(1),S=I(r(i[E])).toFixed(1);H+=` L ${u} ${B} L ${u} ${S}`}if(d){let E=x(i[i.length-1].atUtc).toFixed(1),B=x(i[0].atUtc).toFixed(1),u=154 .toFixed(1);H+=` L ${E} ${u} L ${B} ${u} Z`}return H},T=[],C=M>6?Math.ceil(M/4):1;for(let r=0;r<=M;r+=C){let d=I(r);T.push(`
      <line x1="36" y1="${d.toFixed(1)}" x2="906" y2="${d.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
      <text x="30" y="${(d+4).toFixed(1)}" text-anchor="end" fill="#93a0b8" font-size="10">${r}</text>
    `)}let w=I(e.maxConcurrency),A=[0,.25,.5,.75,1].map(r=>{let d=36+r*870,H=z(new Date(t+r*y).toISOString());return`<text x="${d.toFixed(1)}" y="174" text-anchor="middle" fill="#93a0b8" font-size="10">${H}</text>`}).join("");return`
    <svg viewBox="0 0 920 180" class="concurrency-svg" preserveAspectRatio="none">
      ${T.join("")}
      <line x1="36" y1="${w.toFixed(1)}" x2="906" y2="${w.toFixed(1)}" stroke="#ff7b86" stroke-dasharray="5 4" stroke-width="1.3" />
      <path d="${P(r=>r.activeExecutionCount,!0)}" fill="rgba(79,140,255,0.22)" />
      <path d="${P(r=>r.activeExecutionCount,!1)}" fill="none" stroke="#4f8cff" stroke-width="2" />
      <path d="${P(r=>r.waitingCount,!1)}" fill="none" stroke="#f97316" stroke-width="1.6" />
      <path d="${P(r=>r.mergeQueuedCount,!1)}" fill="none" stroke="#22d3ee" stroke-width="1.6" />
      <path d="${P(r=>r.planReadyCount,!1)}" fill="none" stroke="#f5b642" stroke-width="1.5" />
      ${A}
    </svg>
  `}function ve(e,t,o,s){e.className="tree-page";let l=t.snapshot.tasks,m=new Map(t.snapshot.tags.map(i=>[i.id,i])),g=new Map(l.map(i=>[i.id,i])),v=new Map;for(let i of l){let c=i.parentTaskId&&g.has(i.parentTaskId)?i.parentTaskId:null,M=v.get(c)||[];M.push(i),v.set(c,M)}for(let i of v.values())i.sort((c,M)=>M.priority-c.priority||c.id-M.id);let p=new Set,a=(i,c)=>{if(p.has(i.id))return"";p.add(i.id);let M=v.get(i.id)||[],x=M.filter(w=>w.status==="Done").length,I=M.length>0?`<span class="tag tag-hash">\u5B50\u5355 ${x}/${M.length}</span>`:"",P=(i.tagIds||[]).map(w=>{let k=m.get(w);return k?`<span class="tag tag-custom" style="border-color:${n(k.color)};color:${n(k.color)};">${n(k.name)}</span>`:""}).join(""),T=i.dependencyIds?.length?`<span class="tag">\u524D\u7F6E: ${i.dependencyIds.map(w=>`#${w}`).join(", ")}</span>`:"",C=i.mergedCommitHash?`<span class="tag tag-hash">${n(Q(i.mergedCommitHash))}</span>`:i.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Q(i.deliveredBranchHash))}</span>`:"";return`
      <div class="tree-node" style="margin-left:${c*22}px;">
        <div class="tree-node-card" data-task-id="${i.id}">
          <div class="tree-node-left">
            <span class="status-badge st-${n(i.status)}">${n(W[i.status]||i.status)}</span>
            <span class="task-id">#${i.id}</span>
            <strong class="tree-node-title">${n(i.title)}</strong>
          </div>
          <div class="tree-node-right">
            <span class="tag tag-prio">P${i.priority}</span>
            <span class="tag">${n(i.model)}</span>
            ${I}
            ${P}
            ${T}
            ${C}
            <button class="btn btn-sm tree-add-sub" data-parent-id="${i.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${M.map(w=>a(w,c+1)).join("")}
      </div>
    `},h=v.get(null)||[],y=h.length>0?h.map(i=>a(i,0)).join(""):'<div class="empty-col" style="padding:28px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="timeline-card">
      <div class="timeline-card-header">
        <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${l.length} \u6761\uFF09</h3>
        <span class="task-id">\u7236\u5B50\u5C42\u7EA7\u8868\u8FBE\u62C6\u89E3\u5173\u7CFB\uFF0C\u6807\u7B7E\u989C\u8272\u8868\u8FBE\u5DE5\u5355\u7C7B\u578B</span>
      </div>
      <div class="tree-list">${y}</div>
    </div>
  `,e.querySelectorAll(".tree-node-card").forEach(i=>{i.onclick=()=>o(Number(i.dataset.taskId))}),e.querySelectorAll(".tree-add-sub").forEach(i=>{i.onclick=c=>{c.stopPropagation(),s(Number(i.dataset.parentId))}})}function he(e){let t=null,o=null,s=null,l="board",m="all",g=!1,v,p={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0},a=document.getElementById("mainContent"),h=document.getElementById("filterTabs"),y=document.getElementById("filterTimePreset"),i=document.getElementById("customTimeWrap"),c=document.getElementById("filterCustomFrom"),M=document.getElementById("filterCustomTo"),x=document.getElementById("filterTerminalOnly"),I=document.getElementById("filterTagSelect"),P=document.getElementById("filterIncludeChildTags"),T=document.getElementById("filterSearch"),C=document.getElementById("filterCountBadge"),w=me(e,async()=>{await B(!1)}),k=ue(e,async()=>{await B(!1)}),A=ce(e,async()=>{await B(!1)});function r(u,S){if(t){b(`${u}\uFF1A${S}`);return}a.className="timeline-page",a.innerHTML=`
      <div style="padding:28px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(u)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(S)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let U=document.getElementById("retryBootBtn");U&&(U.onclick=()=>{B(!1)})}function d(){if(!t)return;let{snapshot:u,adapters:S}=t;document.getElementById("repoBadge").textContent=`${u.repositoryName} (${u.baseBranch})`,document.getElementById("slotBadge").textContent=`\u8FD0\u884C\u69FD ${u.activeSlotCount} / ${u.maxConcurrency}`,document.getElementById("adapterBadges").innerHTML=S.map(V=>`<span class="pill ${V.isAvailable?"pill-ok":"pill-warn"}" title="${n(V.statusSummary)}">${n(V.name)}: ${V.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}</span>`).join("");let U=document.getElementById("pauseDispatchBtn");U.textContent=u.dispatchPaused?"\u25B6 \u6062\u590D\u6D3E\u53D1":"\u23F8 \u6682\u505C\u6D3E\u53D1",U.className=u.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let q=K(u.tags||[]),se=p.selectedTagId!==null?String(p.selectedTagId):"";I.innerHTML=['<option value="">\u5168\u90E8\u7C7B\u578B\u6807\u7B7E</option>',...q.map(V=>`<option value="${V.tag.id}">${"\u3000".repeat(V.depth)}${n(V.tag.name)}</option>`)].join(""),I.value=se,C.textContent=`\u663E\u793A ${u.tasks.length} / \u5171 ${u.totalTaskCount} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",l==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",l==="timeline"),document.getElementById("viewTreeBtn").classList.toggle("active",l==="tree")}function H(){t&&(d(),l==="board"?(h.classList.remove("force-hidden"),pe(a,h,t,m,{onSelectTask:u=>{E(u,!1)},onForceWake:u=>{(async()=>{try{await e.forceWake(u,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),b(`\u5DE5\u5355 #${u} \u5DF2\u5F3A\u5236\u5524\u9192`),await B(!1)}catch(S){b(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${S.message}`)}})()},onMobileTabChange:u=>{m=u,H()}})):l==="timeline"?(h.classList.add("force-hidden"),o?ge(a,o,t.snapshot.tags||[],u=>{E(u,!1)}):(a.className="timeline-page",a.innerHTML='<div class="empty-col" style="padding:28px;text-align:center;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')):(h.classList.add("force-hidden"),ve(a,t,u=>{E(u,!1)},u=>{t&&w.openCreate(t,u)})),k.refresh(t),A.refresh(t))}async function E(u,S){try{s=u;let U=await e.getTask(u);le(U,e,{onRefresh:()=>B(!0),onSelectTask:q=>{E(q,!1)},onEditTask:q=>{t&&w.openEdit(t,q)},onCreateSubtask:q=>{t&&w.openCreate(t,q)}})}catch(U){S||b(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${U.message}`)}}async function B(u=!1){if(!g){g=!0;try{let S=de(p);t=await e.getSnapshot(S),l==="timeline"&&(o=await e.getTimeline(S)),H(),s!==null&&await E(s,!0)}catch(S){let U=S.message||String(S);t?u||b(`\u5237\u65B0\u5931\u8D25\uFF1A${U}`):r("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",U)}finally{g=!1}}}document.getElementById("refreshBtn").onclick=()=>{B(!1)},document.getElementById("createBtn").onclick=()=>{t&&w.openCreate(t,null)},document.getElementById("tagManagerBtn").onclick=()=>{t&&k.open(t)},document.getElementById("maintBtn").onclick=()=>{t&&A.open(t)},document.getElementById("attachBtn").onclick=()=>document.getElementById("attachModal").classList.remove("hidden"),document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=()=>{s=null,document.getElementById("detailDrawer").classList.add("hidden")},document.getElementById("viewBoardBtn").onclick=()=>{l="board",H()},document.getElementById("viewTimelineBtn").onclick=()=>{l="timeline",H(),B(!1)},document.getElementById("viewTreeBtn").onclick=()=>{l="tree",H()},document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let u=!t.snapshot.dispatchPaused;(async()=>{try{await e.updateRuntime(u,void 0),b(u?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1"),await B(!1)}catch(S){b(`\u5207\u6362\u5931\u8D25\uFF1A${S.message}`)}})()},document.getElementById("decConcBtn").onclick=()=>{if(!t)return;let u=Math.max(1,t.snapshot.maxConcurrency-1);e.updateRuntime(void 0,u).then(()=>B(!1)).catch(S=>b(S.message))},document.getElementById("incConcBtn").onclick=()=>{if(!t)return;let u=Math.min(32,t.snapshot.maxConcurrency+1);e.updateRuntime(void 0,u).then(()=>B(!1)).catch(S=>b(S.message))},y.onchange=()=>{p.timePreset=y.value,i.classList.toggle("hidden",p.timePreset!=="custom"),B(!1)},c.onchange=()=>{p.customFrom=c.value,B(!1)},M.onchange=()=>{p.customTo=M.value,B(!1)},x.onchange=()=>{p.filterTerminalOnly=x.checked,B(!1)},I.onchange=()=>{p.selectedTagId=I.value?Number(I.value):null,B(!1)},P.onchange=()=>{p.includeChildTags=P.checked,B(!1)},T.oninput=()=>{p.search=T.value,window.clearTimeout(v),v=window.setTimeout(()=>{B(!0)},250)},document.getElementById("clearFilterBtn").onclick=()=>{p.timePreset="all",p.customFrom="",p.customTo="",p.filterTerminalOnly=!0,p.search="",p.selectedTagId=null,p.includeChildTags=!0,y.value="all",i.classList.add("hidden"),c.value="",M.value="",x.checked=!0,I.value="",P.checked=!0,T.value="",B(!1)},document.getElementById("attachForm").addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let S=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),b(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${S.id}`),await B(!1)}catch(S){b(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${S.message}`)}})()}),window.addEventListener("error",u=>{r("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",u.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",u=>{let S=u.reason instanceof Error?u.reason.message:String(u.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");r("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",S)}),(async()=>{try{await e.connect(u=>{t=u,H()},()=>{B(!0)},u=>{let S=document.getElementById("bootSubText");S&&!t&&(S.textContent=u)}),t||await B(!1)}catch(u){r("\u8FDE\u63A5 AgentBoard \u5931\u8D25",u.message||String(u))}})()}function fe(e){let t=new URLSearchParams;for(let[s,l]of Object.entries(e))l==null||l===""||(Array.isArray(l)?l.length>0&&t.set(s,l.join(",")):t.set(s,String(l)));let o=t.toString();return o?`?${o}`:""}async function R(e,t={}){let o=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await o.text(),l=s?JSON.parse(s):{};if(!o.ok)throw new Error(l.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${o.status}\uFF09`);return l}var ae=class{mode="web";async connect(t,o){let s=()=>{let l=new EventSource("/api/events");l.addEventListener("board_changed",()=>o()),l.onerror=()=>{l.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return R(`/api/board${fe(t)}`)}getTask(t){return R(`/api/tasks/${t}`)}createTask(t){return R("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,o){return R(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(o)})}attachSession(t){return R("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return R(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return R(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,o){return R(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:o})})}submitForMerge(t,o){return R(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:o})})}completeTask(t,o){return R(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:o})})}retryTask(t){return R(`/api/tasks/${t}/retry`,{method:"POST"})}cancelTask(t,o,s){return R(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:o,cleanupWorktree:s})})}forceWake(t,o){return R(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:o})})}getTimeline(t){return R(`/api/analytics/timeline${fe(t)}`)}inspectCommits(t){return R(`/api/tasks/${t}/commits`)}sendMessage(t,o,s){return R(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:o})})}ackMessages(t){return R(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return R("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,o){return R(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(o)})}deleteTag(t,o){return R(`/api/tags/${t}?policy=${encodeURIComponent(o)}`,{method:"DELETE"})}saveModel(t,o,s,l){return R("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:o,displayName:s,description:l})})}deleteModel(t,o){return R(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(o)}`,{method:"DELETE"})}updateRuntime(t,o){return R("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:o})})}listOrphanWorktrees(){return R("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,o){return R("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:o})})}};he(new ae);})();
