(()=>{var tt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],ce={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Fe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},ft={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ce(e){return e?e.slice(0,10):""}function Me(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Je(e,t){let s=new Date(e),a=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(s.getMonth()+1).padStart(2,"0"),o=String(s.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function st(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${s}-${a} ${r}:${i}:${o}`}function Te(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),a=t%60;if(s<60)return a>0?`${s}m ${a}s`:`${s}m`;let r=Math.floor(s/60),i=s%60;return i>0?`${r}h ${i}m`:`${r}h`}function be(e){return e==null||!Number.isFinite(e)?"":Te(Math.max(0,e)/1e3)}function Ke(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Te(t)}`}function E(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function nt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){E(e);return}navigator.clipboard.writeText(e).then(()=>E(`${t}\uFF1A${e}`)).catch(()=>E(e))}function Le(e){let t=new Map,s=new Set(e.map(o=>o.id));for(let o of e){let m=o.parentId&&s.has(o.parentId)?o.parentId:null,v=t.get(m)||[];v.push(o),t.set(m,v)}for(let o of t.values())o.sort((m,v)=>m.sortOrder-v.sortOrder||m.id-v.id);let a=[],r=new Set,i=(o,m,v)=>{let T=t.get(o)||[];for(let y of T){if(r.has(y.id))continue;r.add(y.id);let g=v?`${v} / ${y.name}`:y.name;a.push({tag:y,depth:m,fullPath:g}),i(y.id,m+1,g)}};return i(null,0,""),a}function at(e,t){let s={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());s.fromUtc=r.toISOString()}else if(e.timePreset==="7d")s.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")s.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(s.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),s.toUtc=r.toISOString()}return e.search.trim()&&(s.search=e.search.trim()),e.selectedTagId!==null&&(s.tagIds=[e.selectedTagId]),s}function Ne(e,t="\u786E\u8BA4\u64CD\u4F5C",s="\u786E\u5B9A"){let a=document.getElementById("confirmModal"),r=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),m=document.getElementById("confirmModalCancelBtn"),v=document.getElementById("confirmModalCloseBtn");return!a||!r||!i||!o||!m||!v?Promise.resolve(!1):(r.textContent=t,i.textContent=e,o.textContent=s,a.classList.remove("hidden"),new Promise(T=>{let y=!1,g=c=>{y||(y=!0,a.classList.add("hidden"),o.onclick=null,m.onclick=null,v.onclick=null,a.onclick=null,window.removeEventListener("keydown",f,!0),T(c))},f=c=>{c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),g(!1))};o.onclick=()=>g(!0),m.onclick=()=>g(!1),v.onclick=()=>g(!1),a.onclick=c=>{c.target===a&&g(!1)},window.addEventListener("keydown",f,!0),o.focus()}))}var He=40;function yt(e,t){let s=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),r=document.getElementById("archiveSearchInput"),i=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),m=document.getElementById("archivePrevBtn"),v=document.getElementById("archiveNextBtn"),T=document.getElementById("archivePageInfo"),y=0,g=0,f="",c,d=!1,S=()=>!s.classList.contains("hidden");async function P(){if(!d){d=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let b=await e.listArchivedTasks({search:f.trim()||void 0,limit:He,offset:y});g=b.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${g} \u6761\uFF09`,C(b.tasks)}catch(b){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${n(b.message)}</div>`}finally{d=!1}}}function C(b){let I=g===0?0:y+1,D=Math.min(g,y+b.length);i.textContent=g>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${I}\u2013${D} \u6761\uFF0C\u5171 ${g} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:f.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let w=Math.max(1,Math.ceil(g/He)),q=Math.floor(y/He)+1;if(T.textContent=`\u7B2C ${q} / ${w} \u9875`,m.disabled=y<=0,v.disabled=y+He>=g,b.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=b.map(l=>`
      <div class="archive-row" data-archive-open="${l.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${l.id}</span>
            <span class="status-badge st-${n(l.status)}">${n(ce[l.status]||l.status)}</span>
            <span class="archive-row-title" title="${n(l.title)}">${n(l.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${n(Me(l.archivedAtUtc||l.updatedAtUtc))}</span>
            ${l.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(l.mergedCommitHash))}</span>`:""}
            ${l.deliveredBranchHash&&!l.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(l.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${l.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=W=>{W.stopPropagation();let h=Number(l.dataset.unarchiveId);(async()=>{try{let M=await e.archiveTask(h,!1,!1);E(M.message||`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`),await P(),await t.onBoardChanged()}catch(M){E(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${M.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{P()},s.addEventListener("click",b=>{b.target===s&&s.classList.add("hidden")}),m.onclick=()=>{y<=0||(y=Math.max(0,y-He),P())},v.onclick=()=>{y+He>=g||(y+=He,P())},r.oninput=()=>{f=r.value,y=0,window.clearTimeout(c),c=window.setTimeout(()=>{P()},260)},{open:()=>{y=0,s.classList.remove("hidden"),P()},close:()=>{s.classList.add("hidden")},isOpen:S,refreshIfOpen:()=>{S()&&P()}}}function bt(e,t){return t.priority-e.priority||e.id-t.id}function ze(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(W=>W!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let s=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),r=new Map,i=new Map,o=new Map,m=new Map,v=new Map;for(let l of e)r.set(l.id,[]),i.set(l.id,[]),o.set(l.id,[]),m.set(l.id,0),v.set(l.id,[]);let T=new Map,y=(l,W)=>{let h=T.get(l);if(h)return h;if(W.has(l))return new Set;W.add(l);let M=new Set,j=t?.get(l);if(j)for(let U of j.dependencyIds||[])if(s.has(U))M.add(U);else for(let te of y(U,W))M.add(te);return W.delete(l),T.set(l,M),M},g=!1;for(let l of e){let W=new Set,h=r.get(l.id),M=i.get(l.id),j=o.get(l.id);for(let U of l.dependencyIds||[])if(U!==l.id){if(s.has(U))h.includes(U)||h.push(U),W.add(U);else if(j.includes(U)||j.push(U),t){let te=y(U,new Set);for(let oe of te)oe!==l.id&&!h.includes(oe)&&!M.includes(oe)&&(M.push(oe),W.add(oe))}}for(let U of W)g=!0,v.get(U).push(l.id),m.set(l.id,(m.get(l.id)||0)+1)}let f=new Map,c=[];for(let l of e)f.set(l.id,0),(m.get(l.id)||0)===0&&c.push(l);let d=()=>{c.sort((l,W)=>(f.get(l.id)||0)-(f.get(W.id)||0)||bt(l,W))};d();let S=[];for(;c.length>0;){let l=c.shift();S.push(l.id);let W=f.get(l.id)||0,h=!1;for(let M of v.get(l.id)||[]){let j=Math.max(f.get(M)||0,W+1);f.set(M,j);let U=(m.get(M)||0)-1;m.set(M,U),U===0&&(c.push(a.get(M)),h=!0)}h&&d()}let P=new Set(S),C=S.reduce((l,W)=>Math.max(l,f.get(W)||0),0),b=e.filter(l=>!P.has(l.id)),I=b.length>0;I&&b.sort((l,W)=>(m.get(l.id)||0)-(m.get(W.id)||0)||bt(l,W));let D=[];for(let l of S)D.push({task:a.get(l),waveIndex:f.get(l)||0,inSiblingDeps:r.get(l)||[],indirectSiblingDeps:i.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let w=S.length>0?C+1:0;for(let l of b)D.push({task:l,waveIndex:w,inSiblingDeps:r.get(l.id)||[],indirectSiblingDeps:i.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let q=D.length>0?Math.max(...D.map(l=>l.waveIndex))+1:0;return{nodes:D,waveCount:q,hasInternalDeps:g,hasCycle:I}}function We(e){if(!e||e.length===0)return null;let t=0,s=0,a=0,r=0;for(let m of e)m.status==="Done"?t++:m.status==="Cancelled"?s++:m.status==="Failed"?a++:r++;let i=e.length-s,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:s,activeCount:r,failedCount:a,completionPercent:o}}function Oe(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let m=o.join(" \xB7 "),v=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",T=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(m)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${n(T)} \xB7 ${s}%</span>
        ${v}
      </span>
    `;if(t==="detail"){let y=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&y.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&y.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&y.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(m)}">
        <div class="subtask-progress-head">
          <span>${y.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(m)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(T)} ${v}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function kt(e){let t=new Map;if(!e)return t;for(let s of e.recentCompleted||[])t.has(s.taskId)||t.set(s.taskId,s);for(let s of e.queued||[])t.set(s.taskId,s);for(let s of e.running||[])t.set(s.taskId,s);return t}function Tt(e){let t=new Map;if(!e)return t;for(let s of e.queued||[])t.set(s.taskId,s);return t}function $t(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Mt(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],s=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(s<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/s*100,i=1/s*100,m=t.find(T=>T.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&m>0&&e.currentStepStartedAtUtc){let T=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),y=Math.min(.95,Math.max(.08,T/m));return{pct:Math.min(97,Math.max(5,Math.round(r+i*y))),basePct:r,spanPct:i,currentStepEstMs:m}}let v=e.status==="Running"&&a<s?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(v/s*100))),basePct:r,spanPct:i,currentStepEstMs:m}}function Ue(e,t){if(!e)return"";let s=new Date(e).getTime();if(!Number.isFinite(s))return"";let a=t?new Date(t).getTime():Date.now();return Te(Math.max(0,(a-s)/1e3))}function zt(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let s=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${be(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${be(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${s}" title="${n(t.command)}">${a} ${n(t.shortLabel)}${n(r)}</span>`}).join("")}
    </div>
  `}function Ye(e,t,s){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(y,g)=>`<span class="merge-stage-seg ${g+1<r?"is-done":g+1===r?"is-active":""}"></span>`).join(""),o=Ue(e.startedAtUtc),m=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",v=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${n(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${n(e.detailNote)}</div>`:"",T=s&&s.status==="Running"?_e(s,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${n(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${n(e.startedAtUtc)}" data-live-suffix="${n(m)}">${n(o)}${n(m)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${v}
      </div>
      ${T}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${be(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function _e(e,t,s=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=$t(e);if(e.status==="Running"){let i=Mt(e),o=e.totalStepCount||e.plannedSteps?.length||0,m=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),v=o>0?`${m}/${o}`:"\u6267\u884C\u4E2D",y=e.plannedSteps?.find(P=>P.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,g=e.startedAtUtc||"",f=e.estimatedTotalMs||0,c=Ue(g),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",S=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${v}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||y}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(y)}</strong> (${n(v)})</span>
          <span class="test-progress-meta"
            data-live-since="${n(g)}"
            data-live-est-ms="${f>0?f:""}">${n(c)}${n(d)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${S}"
            style="width:${i.pct}%;"
            data-live-bar-since="${n(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!s&&e.plannedSteps?.length?zt(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${be(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${i}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(i)}</strong></span>
          <span class="test-progress-meta">${n(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=Ue(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${n(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${n(r)}\u901A\u8FC7${n(i)}</span>
          <span class="test-progress-meta">${o?n(o):""}</span>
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
    `:""}function St(e,t){if(!e&&!t)return"";if(e){let s=Math.max(1,e.totalStages||8),a=Math.min(s,Math.max(1,e.stageIndex||1)),r=Array.from({length:s},(m,v)=>`<span class="merge-stage-seg ${v+1<a?"is-done":v+1===a?"is-active":""}"></span>`).join(""),i=Ue(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${a}/${s}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${n(e.startedAtUtc)}" data-live-suffix="${n(o)}">${n(i)}${n(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${n(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${n(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
          ${e.detailNote?`<div class="text-muted">${n(e.detailNote)}</div>`:""}
        </div>
      </div>
    `}return`
    <div class="section">
      <div class="section-head">
        <h3>\u{1F500} \u5408\u5E76\u6392\u961F\u72B6\u6001</h3>
        <span class="test-progress-meta">\u7B2C ${t.queuePosition} \u4F4D</span>
      </div>
      <div class="test-progress-box test-progress-detail is-queued">
        <div class="test-progress-head">
          <span>${t.blockedByMergeLock?"\u{1F512} \u7B49\u5F85\u5408\u5E76\u72EC\u5360\u51B2\u7A81\u5355\u89E3\u9501\u540E\u653E\u884C":"\u6392\u961F\u7B49\u5F85\u4E32\u884C\u5408\u5165\u4E3B\u5E72"}</span>
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${be(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function It(e){if(!e)return"";let t=$t(e),s=Mt(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=Ue(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",m=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,T=v?`
      <div class="test-step-list">
        ${v.map(g=>{let f=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",c=g.status==="Succeeded"?"\u2713":g.status==="Running"?"\u27F3":g.status==="Failed"?"\u2715":"\u25CB",d="";if(g.actualDurationMs)d=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` \xB7 exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let S=g.estimatedDurationMs?` / \u9884\u8BA1 ~${be(g.estimatedDurationMs)}`:"";d=`<span data-live-since="${n(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${n(S)}">\u8FDB\u884C\u4E2D${n(S)}</span>`}else g.estimatedDurationMs?d=`\u9884\u8BA1 ~${be(g.estimatedDurationMs)}`:d=g.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${f}" title="${n(g.command)}">
              <span>${c} [${g.index}] <strong>${n(g.shortLabel)}</strong> <span class="text-faint mono">${n(g.command)}</span></span>
              <span class="test-progress-meta">${d}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,f)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"\u2713":"\u2715"} [${f+1}] ${n(g.command)}</span>
              <span class="test-progress-meta">exit=${g.exitCode} \xB7 ${(g.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",y=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${be(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${n(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${n(e.runId)}${i?` \xB7 ${n(i)}`:""}${n(y)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${n(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${n(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${s.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${m}" style="width:${s.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${T}
      </div>
    </div>
  `}var ot=null,Et=new Map,Xe=new Set;function Bt(){ot=null}function xt(e,t,s,a){let{detail:r,sessionOpenHint:i}=e,o=r.task,m=document.getElementById("detailBody"),v=document.getElementById("detailId");v.textContent=`#${o.id}`,v.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,v.onclick=()=>nt(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let T=document.getElementById("detailStatus");if(T.textContent=ce[o.status]||o.status,T.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(ot===o.id&&!!m.querySelector("#detailSlotTop"))){ot=o.id,m.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotInfo" class="stack-sm"></div>
      <div class="section">
        <div class="section-head">
          <h3>Git \u63D0\u4EA4\u4E0E\u6539\u52A8\u68C0\u67E5</h3>
          <button type="button" class="btn btn-sm" id="actInspectCommits">\u{1F50D} \u68C0\u67E5\u63D0\u4EA4\u60C5\u51B5</button>
        </div>
        <div id="commitInspectArea" class="text-muted">\u70B9\u51FB\u6309\u94AE\u8BFB\u53D6\u5206\u652F\u63D0\u4EA4\u8BB0\u5F55\u3001\u9886\u5148/\u843D\u540E\u4E3B\u5E72\u6570\u3001\u672A\u63D0\u4EA4\u6539\u52A8\u4E0E\u6587\u4EF6\u7EDF\u8BA1\u3002</div>
      </div>
      <div class="section">
        <div class="section-head">
          <h3 id="detailMsgHeading">\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F</h3>
          <span id="detailMsgAckWrap"></span>
        </div>
        <div id="detailMsgList" class="msg-list"></div>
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
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotCancel"></div>
      <div id="detailSlotEvents"></div>
    `;let d=Et.get(o.id);if(d){let S=document.getElementById("commitInspectArea");S&&(S.innerHTML=Pt(d))}Xt(o.id,t,s)}let g=m.scrollTop,f=document.getElementById("detailMsgList"),c=f.scrollTop;Ct(e,t,s,a,i),m.scrollTop=g,f.scrollTop=c,document.getElementById("detailDrawer").classList.remove("hidden")}function Ct(e,t,s,a,r){let{detail:i,liveSessionState:o,waiterConnected:m,collabWaiterConnected:v,mergeWaiterConnected:T,pendingMergeRetry:y,isStaleSession:g,sessionActivity:f}=e,c=i.task,d=[];["Done","Cancelled"].includes(c.status)||d.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),c.status==="Draft"&&d.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),c.status==="Waiting"&&d.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),c.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(c.status)&&d.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),c.status==="PlanReady"&&d.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),c.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(c.status)&&d.push(`<button type="button" class="btn btn-sm" id="actMerge">${c.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(c.status)&&d.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let S=c.executionMode!=="ExternalSession"&&["Running","Planning"].includes(c.status)&&!c.sessionId,P=o==="NotFound";c.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(c.status)&&(g||S||P)&&d.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(c.status==="Failed"||c.status==="Cancelled")&&d.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),d.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let b=(i.subtasks?.length||0)>0;c.isArchived?(d.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),b&&d.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${i.subtasks.length})</button>`)):(d.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),b&&d.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${i.subtasks.length})</button>`));let I=[];c.isArchived&&I.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Me(c.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),y&&I.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let D=a.schedules.filter(u=>u.hasOverlapWarning&&u.lastTaskId===c.id);for(let u of D)I.push(`<div class="banner banner-err">\u26A0 ${n(u.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${u.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);S?I.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):P?I.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):g&&I.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),i.unreadMessageCount>0&&!v&&I.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${i.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let w=a.activeMerge&&a.activeMerge.taskId===c.id?a.activeMerge:null,q=c.status==="MergeQueued"||w?St(w,a.mergeQueueEntry):"",l=It(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${d.join("")}</div>
    ${I.join("")}
    ${q}
    ${l}
  `;let W=i.tags?.length?i.tags.map(u=>`<span class="tag tag-custom" style="border-color:${n(u.color)};color:${n(u.color)};">${n(u.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',h=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">\u2191 #${i.parentTask.id} [${n(ce[i.parentTask.status]||i.parentTask.status)}] ${n(i.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',M=c.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${c.waitingForTaskIds?.length?c.waitingForTaskIds.map(u=>`#${u}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(c.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(Ke(c.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${v?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${c.waitReason?`<br/>\u539F\u56E0\uFF1A${n(c.waitReason)}`:""}
      </div>
    `:"",j=c.scheduledTaskId?a.schedules.find(u=>u.id===c.scheduledTaskId):null,U=c.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(j?`${j.name} (#${j.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${c.scheduledTaskId}`)}</span></div>`:"",te=c.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${T?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",oe=Array.from(new Set([...c.sessionIds||[],...c.sessionId?[c.sessionId]:[]].filter(Boolean))),ie=oe.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${oe.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${oe.map(u=>`<code>${n(u)}</code>`).join("\u3001")}</div>`:"",me=Yt(i.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(c.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${W}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${h}</div>
        ${U}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${c.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":c.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${c.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${c.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(c.adapterName)} / <strong>${n(c.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(c.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${c.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${m?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${te}
        ${M}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(c.sessionTitle||"-")}${o?` [${n(o)}]`:""}${Zt(f)}<br/>
          ${f?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${n(Me(f.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${n(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${ie}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(c.branchName||"-")}<br/>${n(c.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${c.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(c.mergedCommitHash)}`:c.deliveredBranchHash?`\u5206\u652F\uFF1A${n(c.deliveredBranchHash)}`:"-"}
        </div>
        ${c.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(c.planSummary)}${c.planDocPath?`
${n(c.planDocPath)}`:""}</div>`:""}
        ${c.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(c.completionSummary)}</div>`:""}
        ${c.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(c.lastError)}</div>`:""}
      </div>
    </div>
    ${me}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${i.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(i.messages||[]).some(u=>!u.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(i.messages||[]).length>0?i.messages.map(u=>{let L=u.senderRole==="User"?"\u7528\u6237":u.fromTaskId?`\u5DE5\u5355 #${u.fromTaskId}`:u.senderRole,ae=u.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':u.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${u.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(L)}</strong> \xB7 <span class="tag">${n(ft[u.kind]||u.kind)}</span> ${ae}</span>
              <span class="text-muted">${Me(u.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(u.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let re=new Map(a.allTasksById);for(let u of i.subtasks||[])re.set(u.id,u);let ge=(i.subtasks||[]).filter(u=>!u.isArchived),A=(i.subtasks||[]).filter(u=>u.isArchived),Q=i.subtaskProgress||We(i.subtasks||[]),B=Oe(Q,"detail"),V=u=>{if(u.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let L=ze(u,re),ae=L.hasInternalDeps&&L.waveCount>1,ue=new Map;for(let J of L.nodes)ue.set(J.waveIndex,(ue.get(J.waveIndex)||0)+1);let he=-1,_=[];L.hasCycle&&_.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let J of L.nodes){if(ae&&J.waveIndex!==he){he=J.waveIndex;let se=ue.get(J.waveIndex)||1,pe=J.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${J.waveIndex+1} \u6279${se>1?` \xB7 \u53EF\u5E76\u884C \xD7${se}`:""}`;_.push(`<div class="wave-group-head"><span class="wave-pill">${n(pe)}</span></div>`)}let G=J.task,Y=[...J.inSiblingDeps.map(se=>wt(se,re,!1)),...J.externalDeps.map(se=>wt(se,re,!0))].join("");_.push(`
        <div class="subtask-row" data-jump-task="${G.id}">
          <span class="task-key task-key-sm">#${G.id}</span>
          <span class="status-badge st-${n(G.status)}">${n(ce[G.status]||G.status)}</span>
          <span style="flex:1;min-width:120px;">${n(G.title)}</span>
          ${Y}
          ${G.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(G.mergedCommitHash))}</span>`:""}
          ${!G.mergedCommitHash&&G.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(G.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return _.join("")},H=Xe.has(c.id),R=A.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${A.length})</span>
        <span>${H?"\u25BE":"\u25B8"}</span>
      </button>
      ${H?`<div class="stack-sm">${V(A)}</div>`:""}
    `:"",z=i.prerequisites.length?i.prerequisites.map(u=>`
        <div class="subtask-row" data-jump-task="${u.taskId}">
          <span class="task-key task-key-sm">#${u.taskId}</span>
          <span class="status-badge st-${n(u.status)}">${n(ce[u.status]||u.status)}</span>
          <span>${n(u.title)}</span>
          ${u.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(u.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',O=i.dependents.length?i.dependents.map(u=>`<button type="button" class="link-chip" data-jump-task="${u.id}">#${u.id} ${n(u.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ge.length}${A.length>0?` \xB7 \u5DF2\u5F52\u6863 ${A.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${B}
      <div class="stack-sm">${V(ge)}</div>
      ${R}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${z}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${O}</div>
    </div>
  `;let k=c.status!=="Done"&&c.status!=="Cancelled",x=document.getElementById("detailSlotCancel");k&&!x.querySelector("#actCancel")?x.innerHTML=`
      <div class="section">
        <h3>\u64A4\u9500\u4EFB\u52A1</h3>
        <div class="action-bar">
          <select id="cancelPolicy" class="inline-select">
            <option value="KeepDependentsBlocked">\u4E0B\u6E38\u4FDD\u6301\u963B\u585E</option>
            <option value="DetachDependents">\u89E3\u9664\u4E0B\u6E38\u4F9D\u8D56</option>
            <option value="CancelDependents">\u8FDE\u5E26\u53D6\u6D88\u4E0B\u6E38</option>
          </select>
          <label class="checkbox-inline"><input type="checkbox" id="cancelCleanWt" /> \u6E05\u7406 Worktree</label>
          <button type="button" class="btn btn-danger btn-sm" id="actCancel">\u786E\u8BA4\u64A4\u9500</button>
        </div>
      </div>
    `:k||(x.innerHTML="");let F=i.events.slice().reverse().map(u=>`
    <div class="event-item">
      <div class="event-time">${Me(u.createdAtUtc)} \xB7 ${n(u.kind)}</div>
      <div>${n(u.message)}</div>
      ${u.detail?`<pre class="event-detail">${n(u.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${i.events.length} \u6761\uFF09</h3>
      <div>${F}</div>
    </div>
  `,Gt(c,r,t,s,e,a)}function wt(e,t,s){let a=t.get(e);if(!a)return`<span class="dep-pill ${s?"dep-pill-ext":""}" data-dep-jump="${e}">${s?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${n(`#${a.id} [${ce[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function Yt(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(o=>{let m=new Date(o.startedAtUtc).getTime(),v=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(v-m)/1e3)}}),a=s.reduce((o,m)=>o+m.sec,0)||1,r=s.map(({span:o,sec:m})=>{let v=m/a*100,T=Fe[o.status]||"#64748b",y=`${ce[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${Te(m)}`;return`<div style="width:${v.toFixed(2)}%;background:${T};height:100%;" title="${n(y)}"></div>`}).join(""),i=s.map(({span:o,sec:m})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Fe[o.status]||"#64748b"};margin-right:5px;"></i>${n(ce[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${Me(o.startedAtUtc)} \u2192 ${o.endedAtUtc?Me(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Te(m)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Te(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Pt(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(a.shortHash)}</span>
          <span>${n(a.subject)}</span>
          <span class="text-muted">${n(a.author)} \xB7 ${Me(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Xt(e,t,s){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let i=document.getElementById("commitInspectArea");i.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);Et.set(e,o),i.innerHTML=Pt(o)}catch(o){i.innerHTML=`<div class="banner banner-err">${n(o.message)}</div>`}})()});let r=document.getElementById("sendMsgForm");r&&(r.onsubmit=i=>{i.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,m=document.getElementById("msgContent"),v=m.value.trim();if(!v)return;await t.sendMessage(e,v,o),m.value="",E("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await s.onRefresh()}catch(o){E(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function Gt(e,t,s,a,r,i){let o=(g,f)=>{let c=document.getElementById(g);c&&(c.onclick=()=>{f().catch(d=>E(d.message))})},m=document.getElementById("actEdit");m&&(m.onclick=()=>a.onEditTask(e));let v=document.getElementById("actCreateSub");v&&(v.onclick=()=>a.onCreateSubtask(e.id));let T=document.getElementById("copySessionBtn");T&&(T.onclick=()=>nt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let y=document.getElementById("toggleArchivedSubsBtn");y&&(y.onclick=()=>{Xe.has(e.id)?Xe.delete(e.id):Xe.add(e.id),Ct(r,s,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(g=>{g.onclick=()=>a.onSelectTask(Number(g.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(g=>{g.onclick=f=>{f.stopPropagation(),a.onSelectTask(Number(g.dataset.depJump))}}),o("actPublish",async()=>{await s.publishTask(e.id),E(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),E(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),E(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),E(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),E(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),E(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),E(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await s.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),E(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let g=await s.archiveTask(e.id,!0,!1);E(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let g=await s.archiveTask(e.id,!0,!0);E(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let g=await s.archiveTask(e.id,!1,!1);E(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let g=await s.archiveTask(e.id,!1,!0);E(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let g=document.getElementById("cancelPolicy").value,f=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,g,f),E(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),E("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function Zt(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${n(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}var Lt=null;function At(){Lt===null&&(Lt=window.setInterval(Ge,1e3))}function Ge(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let s=t.dataset.liveSince;if(!s)return;let a=new Date(s).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",m=Number(t.dataset.liveEstMs||0);if(m>0){let v=m/1e3,T=Math.max(0,v-r);r>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Te(v)})${o}`):T>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u7EA6\u5269 ${Te(T)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${i}${Te(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let s=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!s||a<=0||i<=0)return;let o=new Date(s).getTime();if(!Number.isFinite(o))return;let m=Math.min(.95,Math.max(.08,(e-o)/a)),v=Math.min(97,Math.max(4,Math.round(r+i*m)));t.style.width=`${v}%`})}function Ht(e,t){let s=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),r=document.getElementById("maintModelList"),i=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),v=document.getElementById("maintModelDesc"),T=document.getElementById("maintWorktreeList"),y=document.getElementById("scanWorktreesBtn"),g=document.getElementById("cleanAllWorktreesBtn"),f=document.getElementById("cleanDeleteBranches"),c=null,d=[],S=()=>{if(!c)return;let b=a.value||c.config.defaultAdapter||"antigravity",I=c.modelsByAdapter?.[b]||[];r.innerHTML=I.length>0?I.map(D=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(D.displayName)}</strong>
              <span class="tag mono">${n(D.modelId)}</span>
              <span class="tag">${n(D.source)}</span>
              ${D.description?`<span class="task-id">${n(D.description)}</span>`:""}
            </div>
            ${D.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(D.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',r.querySelectorAll("[data-del-model]").forEach(D=>{D.onclick=()=>{let w=D.dataset.delModel;(async()=>{try{await e.deleteModel(b,w),E(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${w}`),await t()}catch(q){E(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}})()}})},P=()=>{if(d.length===0){T.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}T.innerHTML=d.map((b,I)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(b.worktreePath)}</div>
          <div class="task-id">${n(b.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(b.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${I}">\u6E05\u7406</button>
      </div>
    `).join(""),T.querySelectorAll("[data-clean-idx]").forEach(b=>{b.onclick=()=>{let I=d[Number(b.dataset.cleanIdx)];I&&(async()=>{try{let D=await e.cleanupOrphanWorktrees([I.worktreePath],f.checked);E(`\u5DF2\u6E05\u7406 ${D.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await C()}catch(D){E(`\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()}})},C=async()=>{T.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{d=await e.listOrphanWorktrees(),P()}catch(b){T.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(b.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),a.onchange=S,y.onclick=()=>{C()},g.onclick=()=>{(async()=>{try{let b=await e.cleanupOrphanWorktrees([],f.checked);E(`\u5171\u6E05\u7406 ${b.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await C()}catch(b){E(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${b.message}`)}})()},i.addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let I=a.value||c?.config.defaultAdapter||"antigravity";await e.saveModel(I,o.value.trim(),m.value.trim(),v.value.trim()),i.reset(),E("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(I){E(`\u4FDD\u5B58\u5931\u8D25\uFF1A${I.message}`)}})()}),{open(b){c=b,a.innerHTML=b.adapters.map(I=>`<option value="${n(I.name)}" ${I.name===b.config.defaultAdapter?"selected":""}>${n(I.name)}</option>`).join(""),S(),s.classList.remove("hidden"),C()},refresh(b){c=b,s.classList.contains("hidden")||S()}}}function Rt(e,t){let s=t.getBoundingClientRect();e.style.top=`${Math.round(s.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,r=s.right-a;r>=10&&r+a<=window.innerWidth-10?(e.style.left=`${Math.round(r)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function it(e,t,s){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],m=r?.running||[],v=r?.queued||[],T=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,y=i?m.find(C=>C.taskId===i.taskId&&C.kind==="MergeVerify"):void 0,g=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${n(i.taskTitle)}</strong></span>
         </div>
         ${Ye(i,void 0,y)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',f=o.length>0?o.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${C.queuePosition}</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${n(C.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${C.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${C.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${C.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${be(C.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${C.priority}</span>
          </div>
        </div>
      `).join(""):"",c=m.length>0?m.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${C.taskId}</span> <strong>${n(C.taskTitle)}</strong></span>
          </div>
          ${_e(C,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',d=v.length>0?v.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${C.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${n(C.taskTitle)}</span>
            <span class="test-progress-meta">${C.estimatedRemainingMs?`\u7EA6\u7B49 ~${be(C.estimatedRemainingMs)}`:n(C.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",S=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${m.length}/${T}</span>
    </div>
    ${S}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${g}
        ${f?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${f}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${m.length}/${T} \xB7 \u961F ${v.length}</span>
        </div>
        ${c}
        ${d?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${v.length}\uFF09</div>${d}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(C=>{C.onclick=()=>{e.classList.add("hidden"),s.onSelectTask(Number(C.dataset.popTask))}});let P=e.querySelector("#popUnlockMergeBtn");if(P&&a?.mergeLockTaskId){let C=a.mergeLockTaskId;P.onclick=()=>{(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${C} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&s.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function rt(e,t,s){let{snapshot:a,adapters:r,testQueue:i}=t,o=a.maxConcurrency,m=i?.maxConcurrentTestRuns??a.maxConcurrentTestRuns??1,v=Math.max(1,a.totalLogicalProcessors??16),T=a.testMaxCpuCores??0,y=T>0&&T<v?`${T}/${v}`:`\u4E0D\u9650(${v})`,g=r.map(f=>`
    <span class="tag ${f.isAvailable?"tag-hash":"tag-warn"}" title="${n(f.statusSummary)}">
      ${n(f.name)}: ${f.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8D44\u6E90\u63A7\u5236</h3>
      <span class="text-muted">${n(a.repositoryName)} (${n(a.baseBranch)})</span>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
        <div class="text-muted">\u5F53\u524D\u5360\u69FD ${a.activeSlotCount} \u4E2A</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecConc">-</button>
        <span class="stepper-val">${o}</span>
        <button type="button" class="btn btn-sm" id="resIncConc">+</button>
      </div>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">\u6D4B\u8BD5 / \u5408\u5E76\u9A8C\u8BC1\u5E76\u53D1</div>
        <div class="text-muted">\u8FD0\u884C\u4E2D ${i?.activeCount??0} \xB7 \u6392\u961F ${i?.queuedCount??0}</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecTest">-</button>
        <span class="stepper-val">${m}</span>
        <button type="button" class="btn btn-sm" id="resIncTest">+</button>
      </div>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">\u540E\u53F0\u9A8C\u8BC1 CPU \u6838\u6570\u4E0A\u9650</div>
        <div class="text-muted">\u4E0B\u4E00\u6B65\u6784\u5EFA/\u6D4B\u8BD5\u7ACB\u5373\u751F\u6548</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecCores">-</button>
        <span class="stepper-val">${y}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div class="text-muted" style="margin-bottom:5px;">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</div>
      <div class="card-meta">${g}</div>
    </div>
  `,e.querySelector("#resDecConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.max(1,o-1))},e.querySelector("#resIncConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.min(32,o+1))},e.querySelector("#resDecTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.max(1,m-1))},e.querySelector("#resIncTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.min(16,m+1))},e.querySelector("#resDecCores").onclick=()=>{if(v<=1)return;let f=T<=0||T>=v?v-1:Math.max(1,T-1);s.onUpdateRuntime(void 0,void 0,void 0,f)},e.querySelector("#resIncCores").onclick=()=>{if(T<=0||T>=v)return;let f=T+1>=v?0:T+1;s.onUpdateRuntime(void 0,void 0,void 0,f)}}function Dt(e,t,s){let a=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),m=document.getElementById("schName"),v=document.getElementById("schKind"),T=document.getElementById("schIntervalWrap"),y=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),c=document.getElementById("schCronPreset"),d=document.getElementById("schTitleTemplate"),S=document.getElementById("schDesc"),P=document.getElementById("schPriority"),C=document.getElementById("schMode"),b=document.getElementById("schAutoMerge"),I=document.getElementById("schAdapter"),D=document.getElementById("schModel"),w=document.getElementById("schPreset"),q=document.getElementById("schTagPicker"),l=document.getElementById("schEnabled"),W=document.getElementById("schPublish"),h=null,M=null,j=new Set,U=()=>{let A=v.value==="Cron";T.classList.toggle("hidden",A),y.classList.toggle("hidden",!A)},te=(A,Q)=>{if(!h)return;let B=h.modelsByAdapter?.[A]||[],V=B.map(H=>`<option value="${n(H.modelId)}">${n(H.displayName)} (${n(H.modelId)})</option>`);Q&&!B.some(H=>H.modelId===Q)&&V.unshift(`<option value="${n(Q)}">${n(Q)}</option>`),D.innerHTML=V.join("")||'<option value="pro">pro</option>',Q?D.value=Q:h.config.defaultModel&&B.some(H=>H.modelId===h.config.defaultModel)&&(D.value=h.config.defaultModel)},oe=(A,Q,B)=>{if(!h)return;let V=[...new Set([h.config.defaultAdapter,...h.adapters.map(O=>O.name)])];I.innerHTML=V.map(O=>`<option value="${n(O)}">${n(O)}</option>`).join("");let H=A||h.config.defaultAdapter||"antigravity";I.value=H,te(H,Q);let R=[...new Set(["default",...h.config.verifyPresets||[],"skip"])];w.innerHTML=R.map(O=>`<option value="${n(O)}">${O==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":O==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(O)}</option>`).join(""),w.value=B||"default";let z=Le(h.snapshot.tags||[]);if(z.length===0){q.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}q.innerHTML=z.map(({tag:O,depth:k})=>`
      <label class="picker-row" style="padding-left:${k*14+4}px;">
        <input type="checkbox" data-sch-tag="${O.id}" ${j.has(O.id)?"checked":""} />
        <span class="color-dot" style="background:${n(O.color)};"></span>
        <span class="picker-text">${n(O.name)}</span>
      </label>
    `).join(""),q.querySelectorAll("[data-sch-tag]").forEach(O=>{O.onchange=()=>{let k=Number(O.dataset.schTag);O.checked?j.add(k):j.delete(k)}})},ie=()=>{M=null,j=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),v.value="Interval",g.value="60",f.value="0 9 * * *",c.value="",P.value="50",C.value="AutoImplement",b.value=h?.config.autoMergeByDefault===!1?"false":"true",l.checked=!0,W.checked=!0,U(),oe()},me=A=>{M=A.id,j=new Set(A.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${A.id}\uFF1A${A.name}`,m.value=A.name,v.value=A.scheduleKind,g.value=String(A.intervalMinutes||60),f.value=A.cronExpression||"0 9 * * *",c.value="",d.value=A.taskTitleTemplate,S.value=A.taskDescription||"",P.value=String(A.priority),C.value=A.executionMode,b.value=A.autoMerge?"true":"false",l.checked=A.enabled,W.checked=A.publishImmediately,U(),oe(A.adapterName,A.model,A.verifyPreset)},re=A=>{if(A.scheduleKind==="Cron")return`Cron: ${A.cronExpression||"-"}`;let Q=A.intervalMinutes;return Q%1440===0?`\u6BCF ${Q/1440} \u5929`:Q%60===0?`\u6BCF ${Q/60} \u5C0F\u65F6`:`\u6BCF ${Q} \u5206\u949F`},ge=()=>{if(!h)return;let A=h.snapshot.scheduledTasks||[];if(A.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}r.innerHTML=A.map(B=>{let V=B.lastTaskStatus?ce[B.lastTaskStatus]||B.lastTaskStatus:"\u5DF2\u79FB\u9664",H=!!(B.lastTaskId&&B.lastTaskStatus&&!["Done","Cancelled"].includes(B.lastTaskStatus)),R=B.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${B.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${B.lastTaskId} [${n(V)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',z=B.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(B.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${B.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${B.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${B.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${B.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${B.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(B.name)}</strong>
              <span class="tag ${B.enabled?"tag-hash":""}">${B.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(re(B))}</span>
              ${H?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${B.id} \xB7 \u7D2F\u8BA1 ${B.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(B.taskTitleTemplate)} \xB7 ${n(B.model)} \xB7 P${B.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${B.enabled?n(Me(B.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${B.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(Me(B.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${R}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${B.id}" data-next-enabled="${B.enabled?"false":"true"}">${B.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${B.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${B.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${B.id}">\u5220\u9664</button>
            </div>
          </div>
          ${z}
        </div>
      `}).join("");let Q=new Map(A.map(B=>[B.id,B]));r.querySelectorAll("[data-jump-sch-task]").forEach(B=>{B.onclick=()=>{a.classList.add("hidden"),s(Number(B.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(B=>{B.onclick=()=>{let V=Number(B.dataset.toggleSch),H=B.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(V,H),E(H?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(R){E(`\u5207\u6362\u5931\u8D25\uFF1A${R.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(B=>{B.onclick=()=>{let V=Number(B.dataset.triggerSch);(async()=>{try{let H=await e.triggerScheduleNow(V);E(H.message||(H.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(H){E(`\u89E6\u53D1\u5931\u8D25\uFF1A${H.message}`)}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(B=>{B.onclick=()=>{let V=Number(B.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(V),E("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(H){E(`\u6D88\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(B=>{B.onclick=()=>{let V=Q.get(Number(B.dataset.editSch));V&&me(V)}}),r.querySelectorAll("[data-del-sch]").forEach(B=>{B.onclick=()=>{let V=Number(B.dataset.delSch);(async()=>{try{await e.deleteSchedule(V),E("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),M===V&&ie(),await t()}catch(H){E(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}})};return v.onchange=U,I.onchange=()=>te(I.value),c.onchange=()=>{c.value&&(f.value=c.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>ie(),i.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let Q={name:m.value.trim(),enabled:l.checked,scheduleKind:v.value,intervalMinutes:Number(g.value)||60,cronExpression:v.value==="Cron"?f.value.trim():null,taskTitleTemplate:d.value.trim(),taskDescription:S.value.trim(),priority:Number(P.value)||50,executionMode:C.value,autoMerge:b.value==="true",adapterName:I.value,model:D.value,verifyPreset:w.value,tagIds:[...j],publishImmediately:W.checked};M!==null?(await e.updateSchedule(M,Q),E("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(Q),E("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),ie(),await t()}catch(Q){E(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${Q.message}`)}})()}),{open(A){h=A,ie(),ge(),a.classList.remove("hidden")},refresh(A){h=A,a.classList.contains("hidden")||ge()}}}function Ft(e,t){let s=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),m=document.getElementById("tagParent"),v=document.getElementById("tagColor"),T=document.getElementById("tagDesc"),y=document.getElementById("tagDefaultModel"),g=document.getElementById("tagDefaultPreset"),f=document.getElementById("tagPromptHint"),c=document.getElementById("tagSortOrder"),d=document.getElementById("tagDeletePolicy"),S=null,P=null,C=w=>{if(!S)return;let q=Le(S.snapshot.tags||[]);m.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...q.filter(M=>M.tag.id!==w).map(M=>`<option value="${M.tag.id}">${"\u3000".repeat(M.depth)}${n(M.tag.name)}</option>`)].join("");let l=S.config.defaultAdapter||"antigravity",W=S.modelsByAdapter?.[l]||[];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...W.map(M=>`<option value="${n(M.modelId)}">${n(M.displayName)} (${n(M.modelId)})</option>`)].join("");let h=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...h.map(M=>`<option value="${n(M)}">${M==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":M==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(M)}</option>`)].join("")},b=(w=null)=>{P=null,i.textContent=w?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${w}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),v.value="#4f8cff",c.value="0",C(null),m.value=w?String(w):""},I=w=>{P=w.id,i.textContent=`\u7F16\u8F91\u6807\u7B7E #${w.id}\uFF1A${w.name}`,C(w.id),o.value=w.name,m.value=w.parentId?String(w.parentId):"",v.value=w.color||"#4f8cff",T.value=w.description||"",y.value=w.defaultModel||"",g.value=w.defaultVerifyPreset||"",f.value=w.promptHint||"",c.value=String(w.sortOrder||0)},D=()=>{if(!S)return;let w=Le(S.snapshot.tags||[]);if(w.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=w.map(({tag:l,depth:W})=>`
      <div class="tag-tree-row" style="padding-left:${W*16+8}px;">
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
    `).join("");let q=new Map((S.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>b(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let W=q.get(Number(l.dataset.editTag));W&&I(W)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let W=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(W,d.value),E("\u6807\u7B7E\u5DF2\u79FB\u9664"),P===W&&b(),await t()}catch(h){E(`\u5220\u9664\u5931\u8D25\uFF1A${h.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>b(),r.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let q=m.value?Number(m.value):null,l={name:o.value.trim(),color:v.value||"#4f8cff",description:T.value.trim(),sortOrder:Number(c.value)||0};P!==null?(q!==null?l.parentId=q:l.clearParentId=!0,y.value?l.defaultModel=y.value:l.clearDefaultModel=!0,g.value?l.defaultVerifyPreset=g.value:l.clearDefaultVerifyPreset=!0,f.value.trim()?l.promptHint=f.value.trim():l.clearPromptHint=!0,await e.updateTag(P,l),E("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(q!==null&&(l.parentId=q),y.value&&(l.defaultModel=y.value),g.value&&(l.defaultVerifyPreset=g.value),f.value.trim()&&(l.promptHint=f.value.trim()),await e.createTag(l),E("\u6807\u7B7E\u5DF2\u521B\u5EFA")),b(),await t()}catch(q){E(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${q.message}`)}})()}),{open(w){S=w,b(),D(),s.classList.remove("hidden")},refresh(w){S=w,s.classList.contains("hidden")||D()}}}function Nt(e,t){let s=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),o=document.getElementById("inDesc"),m=document.getElementById("inPriority"),v=document.getElementById("inMode"),T=document.getElementById("inAutoMerge"),y=document.getElementById("inParentTask"),g=document.getElementById("inAdapter"),f=document.getElementById("inModelSelect"),c=document.getElementById("customModelWrap"),d=document.getElementById("inCustomModel"),S=document.getElementById("inSaveCustomModel"),P=document.getElementById("inPreset"),C=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),I=document.getElementById("tagPicker"),D=document.getElementById("depSearchInput"),w=document.getElementById("depShowDone"),q=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),W=document.getElementById("submitTaskBtn"),h=null,M=null,j=new Set,U=new Set,te=!1,oe=!1,ie=(H,R)=>{if(!h)return;let z=h.modelsByAdapter?.[H]||[],O=z.some(x=>x.modelId.toLowerCase()===R.toLowerCase()),k=z.map(x=>`<option value="${n(x.modelId)}">${n(x.displayName)} (${n(x.modelId)})</option>`).join("");if(f.innerHTML=`${k}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,O){let x=z.find(F=>F.modelId.toLowerCase()===R.toLowerCase());f.value=x.modelId,c.classList.add("hidden"),d.value=""}else R?(f.value="__custom__",c.classList.remove("hidden"),d.value=R):z.length>0&&(f.value=z[0].modelId,c.classList.add("hidden"))},me=()=>{if(!h)return;let H=Le(h.snapshot.tags||[]);if(H.length===0){I.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}I.innerHTML=H.map(({tag:R,depth:z})=>{let O=U.has(R.id)?"checked":"",k=[R.defaultModel?`\u6A21\u578B:${R.defaultModel}`:"",R.defaultVerifyPreset?`\u9A8C\u8BC1:${R.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${z*14+4}px;">
          <input type="checkbox" value="${R.id}" ${O} />
          <span class="color-dot" style="background:${n(R.color)};"></span>
          <span>${n(R.name)}</span>
          ${k?`<span class="task-id">(${n(k)})</span>`:""}
        </label>
      `}).join(""),I.querySelectorAll('input[type="checkbox"]').forEach(R=>{R.onchange=()=>{let z=Number(R.value);R.checked?U.add(z):U.delete(z),!M&&h&&re(h.snapshot.tags)}})},re=H=>{let R=new Map(H.map(k=>[k.id,k])),z=null,O=null;for(let k of U){let x=k,F=new Set;for(;x&&!F.has(x);){F.add(x);let u=R.get(x);if(!u)break;!z&&u.defaultModel&&(z=u.defaultModel),!O&&u.defaultVerifyPreset&&(O=u.defaultVerifyPreset),x=u.parentId}}!te&&z&&ie(g.value,z),!oe&&O&&(P.value=O)},ge=()=>{if(!h)return;let H=h.snapshot.tasks,R=new Map((h.snapshot.tags||[]).map(u=>[u.id,u])),z=new Map(H.map(u=>[u.id,u])),O=D.value.trim().toLowerCase(),k=w.checked,x=M?.id??-1;j.size===0?q.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(q.innerHTML=[...j].map(u=>{let L=z.get(u),ae=L?`#${L.id} ${L.title}`:`#${u}`;return`<span class="chip">#${u} ${n(L?L.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${u}" title="${n(ae)}">\xD7</button></span>`}).join(""),q.querySelectorAll("[data-remove-dep]").forEach(u=>{u.onclick=()=>{j.delete(Number(u.dataset.removeDep)),ge()}}));let F=H.filter(u=>u.id!==x&&u.status!=="Cancelled").filter(u=>k||u.status!=="Done"||j.has(u.id)).filter(u=>{if(!O)return!0;let L=O.startsWith("#")?O.slice(1):O,ae=(u.tagIds||[]).map(ue=>R.get(ue)?.name||"").join(" ").toLowerCase();return String(u.id).includes(L)||u.title.toLowerCase().includes(O)||(ce[u.status]||u.status).toLowerCase().includes(O)||ae.includes(O)}).sort((u,L)=>{let ae=u.status==="Done"?1:0,ue=L.status==="Done"?1:0;return ae!==ue?ae-ue:L.id-u.id});l.innerHTML=F.length>0?F.slice(0,80).map(u=>{let L=j.has(u.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${u.id}" ${L} />
              <span class="status-badge st-${n(u.status)}">${n(ce[u.status]||u.status)}</span>
              <span class="task-key task-key-sm">#${u.id}</span>
              <span class="picker-text">${n(u.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(u=>{u.onchange=()=>{let L=Number(u.value);u.checked?j.add(L):j.delete(L),ge()}})};g.onchange=()=>{let H=f.value==="__custom__"?d.value.trim():f.value;ie(g.value,H)},f.onchange=()=>{te=!0,f.value==="__custom__"?(c.classList.remove("hidden"),d.focus()):c.classList.add("hidden")},P.onchange=()=>{oe=!0},D.oninput=ge,w.onchange=ge;let A=(H,R,z,O,k,x)=>{h=H,g.innerHTML=H.adapters.map(L=>`<option value="${n(L.name)}">${n(L.name)} (${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),g.value=O;let F=[...new Set(["default",...H.config.verifyPresets||[],"skip"])];P.innerHTML=F.map(L=>`<option value="${n(L)}">${L==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":L==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(L)}</option>`).join(""),P.value=F.includes(x)?x:"default";let u=H.snapshot.tasks.filter(L=>L.id!==R&&L.status!=="Cancelled");y.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...u.map(L=>`<option value="${L.id}">#${L.id} [${n(ce[L.status]||L.status)}] ${n(L.title)}</option>`)].join(""),y.value=z?String(z):"",ie(O,k),D.value="",w.checked=!1,S.checked=!1,me(),ge()},Q=(H,R=null)=>{M=null,te=!1,oe=!1,j=new Set,U=new Set,a.textContent=R?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${R}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",W.textContent="\u521B\u5EFA\u5DE5\u5355",C.classList.remove("hidden"),r.reset(),m.value="50",v.value="AutoImplement",T.value=H.config.autoMergeByDefault?"true":"false",b.checked=!0,A(H,null,R,H.config.defaultAdapter||"antigravity",H.config.defaultModel||"pro","default"),s.classList.remove("hidden"),i.focus()},B=(H,R)=>{M=R,te=!0,oe=!0,j=new Set(R.dependencyIds||[]),U=new Set(R.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${R.id}`,W.textContent="\u4FDD\u5B58\u4FEE\u6539",C.classList.add("hidden"),i.value=R.title,o.value=R.description,m.value=String(R.priority),v.value=R.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",T.value=R.autoMerge?"true":"false",A(H,R.id,R.parentTaskId??null,R.adapterName,R.model,R.verifyPreset),s.classList.remove("hidden")},V=()=>{s.classList.add("hidden"),M=null};return document.getElementById("closeTaskModalBtn").onclick=V,document.getElementById("cancelTaskModalBtn").onclick=V,r.addEventListener("submit",H=>{H.preventDefault(),(async()=>{try{let R=g.value,z=f.value==="__custom__",O=z?d.value.trim():f.value;if(!O){E("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}z&&S.checked&&await e.saveModel(R,O,O,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let k=y.value,x=k?Number(k):void 0,F={title:i.value.trim(),description:o.value.trim(),priority:Number(m.value),executionMode:v.value,autoMerge:T.value==="true",adapterName:R,model:O,verifyPreset:P.value,dependencyIds:[...j],tagIds:[...U]};if(M)x?F.parentTaskId=x:F.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(M.status)||delete F.dependencyIds,await e.updateTask(M.id,F),E(`\u5DE5\u5355 #${M.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{x&&(F.parentTaskId=x),F.publishImmediately=b.checked;let u=await e.createTask(F);E(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${u.id}`)}V(),await t()}catch(R){E(`\u64CD\u4F5C\u5931\u8D25\uFF1A${R.message}`)}})()}),{openCreate:Q,openEdit:B,close:V}}function Ot(e,t,s,a,r){let{snapshot:i,mergeQueue:o}=s,m=new Map(i.tags.map(h=>[h.id,h])),v=new Map((i.scheduledTasks||[]).map(h=>[h.id,h])),T=new Map;for(let h of i.scheduledTasks||[])if(h.hasOverlapWarning&&h.lastTaskId){let M=T.get(h.lastTaskId)||[];M.push(h),T.set(h.lastTaskId,M)}let y=new Set(i.staleSessionTaskIds||[]),g=i.sessionActivities||{},f=i.unreadMessageCounts||{},c=es(i.tasks,i.subtaskProgressByTaskId),d=kt(s.testQueue),S=Tt(o),P=o?.active??null,C=P?.taskId??i.activeMergeTaskId??null,b=i.tasks.filter(h=>h.status==="Failed"||h.status==="PlanReady"||y.has(h.id)||T.has(h.id));t.innerHTML=[`<button class="tab-btn ${b.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${b.length})</button>`,...tt.map(h=>{let M=i.tasks.filter(j=>h.statuses.includes(j.status)).length;return`<button class="tab-btn ${a.activeMobileTab===h.key?"active":""}" data-tab="${h.key}">${n(h.title)} (${M})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${i.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(h=>{h.onclick=()=>r.onMobileTabChange(h.dataset.tab||"attention")});let I={boardState:s,tagById:m,scheduleById:v,blockingSchedulesByTaskId:T,staleSet:y,sessionActivities:g,unreadCounts:f,subtaskProgressMap:c,testRunByTaskMap:d,mergeEntryByTaskMap:S,activeMerge:P,activeMergeTaskId:C};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let h=qe(b,"attention",I),M=h.map(j=>je(j,I)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${h.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${M}</div>
      </section>
    `,Wt(e,r);return}e.innerHTML=tt.map(h=>{let M=i.tasks.filter(ie=>h.statuses.includes(ie.status)),j=a.activeMobileTab!=="all"&&a.activeMobileTab!==h.key?"mobile-hidden":"";if(h.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${j}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${M.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let U="",te="";if(h.key==="active"){let ie=qe(M.filter(A=>A.status==="Planning"||A.status==="Running"),"active",I),me=qe(M.filter(A=>A.status==="Waiting"),"waiting",I),re=ie.map(A=>je(A,I)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ge=me.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${me.length}</span>
          </div>
          ${me.map(A=>je(A,I)).join("")}
        `:"";U=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${i.activeSlotCount}/${i.maxConcurrency}</span>
        </div>
        ${re}
        ${ge}
      `}else if(h.key==="done"){let ie=qe(M.filter(Q=>Q.status==="Done"),"done",I),me=qe(M.filter(Q=>Q.status==="Cancelled"),"done",I),re=ie.map(Q=>Q.id);re.length>0&&(te+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${re.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),te+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ge=ie.map(Q=>je(Q,I)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',A=me.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${me.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?me.map(Q=>je(Q,I)).join(""):""}
        `:"";U=`${ge}${A}`}else U=qe(M,h.key,I).map(me=>je(me,I)).join("")||`<div class="empty-col">${h.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${h.columnClass||""} ${j}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${h.dotColor};"></i>
            <span>${n(h.title)}</span>
            <span class="column-count">${M.length}</span>
          </span>
          <span class="column-actions">${te}</span>
        </div>
        <div class="column-list" data-col-scroll="${h.key}">${U}</div>
      </section>
    `}).join(""),Wt(e,r);let w=e.querySelector("#expandDoneColBtn");w&&(w.onclick=()=>r.onToggleDoneCollapsed());let q=e.querySelector("#collapseDoneColBtn");q&&(q.onclick=()=>r.onToggleDoneCollapsed());let l=e.querySelector("#toggleCancelledBtn");l&&(l.onclick=()=>r.onToggleCancelledExpanded());let W=e.querySelector("#bulkArchiveDoneBtn");W&&(W.onclick=()=>{let h=i.tasks.filter(M=>M.status==="Done"&&!M.isArchived).map(M=>M.id);h.length!==0&&(async()=>await Ne(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&r.onBulkArchiveDone(h))()})}function qe(e,t,s){let a=[...e];if(t==="merge")return a.sort((i,o)=>{let m=s.activeMergeTaskId===i.id?0:1,v=s.activeMergeTaskId===o.id?0:1;if(m!==v)return m-v;let T=s.mergeEntryByTaskMap.get(i.id)?.queuePosition??9999,y=s.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return T-y||o.priority-i.priority||i.id-o.id}),a;if(t==="done")return a.sort((i,o)=>{let m=new Date(i.completedAtUtc||i.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-m||o.id-i.id}),a;if(t==="backlog"){let i=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,m)=>i(o.status)-i(m.status)||m.priority-o.priority||o.id-m.id),a}let r=i=>{let o=0;return i.status==="Failed"&&(o+=40),s.blockingSchedulesByTaskId.has(i.id)&&(o+=30),s.staleSet.has(i.id)&&(o+=25),s.boardState.snapshot.mergeLockTaskId===i.id&&(o+=20),i.status==="PlanReady"&&(o+=15),(s.unreadCounts[String(i.id)]||0)>0&&(o+=10),s.testRunByTaskMap.get(i.id)?.status==="Running"&&(o+=5),o};return a.sort((i,o)=>r(o)-r(i)||o.priority-i.priority||i.id-o.id),a}function Wt(e,t){e.querySelectorAll(".card").forEach(s=>{s.onclick=()=>t.onSelectTask(Number(s.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(s.dataset.taskId),s.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(s.dataset.taskId))}})}function es(e,t){let s=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&s.set(o,i)}return s}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=We(i);o&&s.set(r,o)}return s}function je(e,t){let s=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),r=t.sessionActivities[String(e.id)],i=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.mergeLockTaskId===e.id,m=t.testRunByTaskMap.get(e.id),v=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",T=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",y=[];e.status==="Failed"&&e.lastError?y.push(`<div class="card-excerpt card-excerpt-err" title="${n(e.lastError)}">${n(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&y.push(`<div class="card-excerpt card-excerpt-warn" title="${n(e.planSummary)}">${n(e.planSummary)}</div>`);let g=Oe(t.subtaskProgressMap.get(e.id),"card");if(g&&y.push(g),e.status==="MergeQueued"){let b=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,I=t.mergeEntryByTaskMap.get(e.id),D=Ye(b,I,m);D&&y.push(D)}else{let b=_e(m,e.status);b&&y.push(b)}let f=[];e.parentTaskId&&f.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),i>0&&f.push(`<span class="tag tag-msg">\u2709 ${i} \u672A\u8BFB</span>`),o&&f.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let c=ts(r,a);c&&f.push(c);for(let b of s)f.push(`<span class="tag tag-err" title="${n(b.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${n(b.name)}</span>`);if(e.status==="Waiting"){let b=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(I=>`#${I}`).join(","):"\u4FE1\u7BB1";f.push(`<span class="tag tag-wait">\u7B49 ${b} \xB7 ${n(Ke(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&f.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&f.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(b=>`#${b}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let d=(e.tagIds||[]).map(b=>t.tagById.get(b)).filter(b=>!!b);for(let b of d.slice(0,2))f.push(`<span class="tag tag-custom" style="border-color:${n(b.color)};color:${n(b.color)};">${n(b.name)}</span>`);d.length>2&&f.push(`<span class="tag">+${d.length-2}</span>`);let S=[];e.status==="Failed"&&S.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&S.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&S.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&S.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let P=S.length>0?`<div class="card-actions">${S.join("")}</div>`:"",C=s.length>0?"card-schedule-warn":"";return`
    <article class="card ${v} ${C}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${T}">#${e.id}</span>
        <span class="status-badge st-${n(e.status)}">${n(ce[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${n(e.title)}">${n(e.title)}</div>
      ${y.join("")}
      <div class="card-footer">
        <div class="card-meta">${f.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${n(e.model)}">P${e.priority} \xB7 ${n(e.model)}</span>
      </div>
      ${P}
    </article>
  `}function ts(e,t){let s=e?.detail?` title="${n(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${s}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${a}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${s}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${s}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var lt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],dt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],ct=80,Re=new Set,Ee="full",qt="",fe=0,Se=0,ut=0,Qe=null;function ss(e,t,s){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(s/108))),i=a/r,o=dt[dt.length-1];for(let y of dt)if(y>=i){o=y;break}let m=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/o)*o,T=[];for(let y=v;y<=t;y+=o){let g=(y-e)/a*100;g>=0&&g<=100&&T.push({ms:y,pct:g,label:Je(y,m)})}return(T.length===0||T[0].pct>14)&&T.unshift({ms:e,pct:0,label:Je(e,m)}),T[T.length-1].pct<86&&T.push({ms:t,pct:100,label:Je(t,m)}),T}function jt(e,t,s,a){Qe&&(Qe.disconnect(),Qe=null),e.className="timeline-page";let r=new Map(s.map(k=>[k.id,k])),i=new Date(t.windowStartUtc).getTime(),o=Math.max(i+6e4,new Date(t.windowEndUtc).getTime()),m=`${t.windowStartUtc}|${a.includeArchived}`;qt!==m||Se<=fe||fe<i-6e4||Se>o+3e5?(qt=m,fe=i,Se=o):Math.abs(Se-o)<3e4&&Math.abs(fe-i)<3e4&&(fe=i,Se=o);let v=t.excludedArchivedTaskCount??0,T=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':v>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${v} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",y=lt.map(k=>`
      <button type="button" class="legend-item legend-toggle ${Re.has(k.key)?"is-hidden":""}" data-series-toggle="${k.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${k.swatchClass}" style="border-top-color:${k.color};"></i>
        <span>${n(k.label)}</span>
      </button>
    `).join(""),g=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(k=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Fe[k]};"></i>
      ${n(ce[k])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">\u5CF0\u503C\u6D3B\u8DC3 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5747\u503C\u6D3B\u8DC3 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5\u6392\u961F <strong style="color:#ec4899;">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(\u5747 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">\u5DE5\u5355\u6570 <strong>${t.tasks.length}</strong></span>
      </div>
      ${T}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${y}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Ee==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Ee==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Ee==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ee==="mini"?"is-mini":Ee==="collapsed"?"is-collapsed":""}" id="tlChartBand">
        <div class="tl-left-col tl-yaxis-col" id="tlYAxisCol"></div>
        <div class="tl-right-col">
          <div class="tl-chart-wrap" id="tlChartWrap"></div>
        </div>
      </div>

      <div class="tl-split-row tl-axis-band">
        <div class="tl-left-col">
          <div class="tl-zoom-controls">
            <span class="text-faint">\u65F6\u95F4\u8F74</span>
            <div class="action-bar" style="gap:3px;">
              <button type="button" class="btn btn-xs" id="tlZoomOutBtn" title="\u7F29\u5C0F\u65F6\u95F4\u7A97\u53E3">\u2212</button>
              <button type="button" class="btn btn-xs" id="tlZoomInBtn" title="\u653E\u5927\u65F6\u95F4\u7A97\u53E3">+</button>
              <button type="button" class="btn btn-xs" id="tlZoomResetBtn" title="\u91CD\u7F6E\u4E3A\u5B8C\u6574\u7A97\u53E3\uFF08\u4E5F\u53EF\u53CC\u51FB\u523B\u5EA6\u5C3A\uFF09">\u5168\u90E8</button>
            </div>
          </div>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlTopAxisTrack" title="\u62D6\u62FD\u5E73\u79FB\u65F6\u95F4\u8F74\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E\uFF0C\u53CC\u51FB\u91CD\u7F6E">
          <div id="tlTopTicks"></div>
          <div id="tlCrosshairPill" class="tl-crosshair-pill hidden"></div>
        </div>
      </div>

      <div class="tl-body-wrap" id="tlBodyWrap">
        <div class="tl-scroll" id="tlScroll">
          <div id="tlRowsHost"></div>
        </div>
      </div>

      <div class="tl-split-row tl-axis-band tl-axis-band-bottom">
        <div class="tl-left-col" style="justify-content:space-between;">
          <span class="text-faint">\u5171 ${t.tasks.length} \u6761\u5DE5\u5355</span>
          <span class="text-faint">\u70B9\u51FB\u884C\u770B\u8BE6\u60C5</span>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlBottomAxisTrack">
          <div id="tlBottomTicks"></div>
        </div>
      </div>

      <div id="tlCrosshairLine" class="tl-crosshair-line hidden"></div>
      <div id="tlChartTooltip" class="chart-tooltip hidden"></div>
    </section>

    <div class="legend-bar" style="padding:0 4px;flex-shrink:0;">
      <span class="text-faint">\u9636\u6BB5\u56FE\u4F8B\uFF1A</span>
      ${g}
    </div>
  `;let f=e.querySelector("#tlWorkspace"),c=e.querySelector("#tlChartBand"),d=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),P=e.querySelector("#tlTopAxisTrack"),C=e.querySelector("#tlTopTicks"),b=e.querySelector("#tlBottomTicks"),I=e.querySelector("#tlScroll"),D=e.querySelector("#tlRowsHost"),w=e.querySelector("#tlCrosshairLine"),q=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),W=Date.now(),h=t.concurrencySeries||[],M=h.map(k=>new Date(k.atUtc).getTime()),j=[],U=()=>P.getBoundingClientRect(),te=()=>window.innerWidth<=640?60:44,oe=()=>{let k=Math.max(240,P.clientWidth||640);j=ss(fe,Se,k);let x=j.map((F,u)=>`<span class="tl-tick-label ${u===0&&F.pct<4?"is-first":u===j.length-1&&F.pct>96?"is-last":""}" style="left:${F.pct.toFixed(3)}%;">${n(F.label)}</span>`).join("");C.innerHTML=x,b.innerHTML=x},ie=()=>{if(Ee==="collapsed")return;let k=Math.max(240,Math.floor(S.clientWidth||P.clientWidth||640)),x=Ee==="mini"?64:154,F=10,L=Math.max(24,x-F-8),ae=Math.max(1,Se-fe),ue=lt.filter(K=>!Re.has(K.key)),he=h.reduce((K,ee)=>Math.max(K,ee.activeExecutionCount,ee.activeTestCount??0,ee.queuedTestCount??0,ee.waitingCount,ee.mergeQueuedCount,ee.planReadyCount),0),_=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,he+1,2),J=K=>(K-fe)/ae*k,G=K=>F+L-K/_*L;d.innerHTML=`<span>${_}</span>${Ee==="full"?`<span>${Math.round(_/2)}</span>`:""}<span>0</span>`;let Y=L/_,se=Math.min(3.2,Math.max(1.8,Y*.22)),pe=F+2,p=F+L-1.5,$=new Map;for(let K of ue)$.set(K.key,new Array(h.length));for(let K=0;K<h.length;K++){let ee=h[K],ke=new Map;for(let ve of ue){let $e=ve.pick(ee),we=ke.get($e)||[];we.push(ve),ke.set($e,we)}for(let[ve,$e]of ke.entries()){let we=G(ve),Ie=$e.length;for(let xe=0;xe<Ie;xe++){let Ae=we;Ie>1?Ae=ve===0?p-(Ie-1-xe)*se:we+(xe-(Ie-1)/2)*se:ve===0&&(Ae=p),$.get($e[xe].key)[K]=Math.max(pe,Math.min(p,Ae))}}}let N=K=>{if(h.length===0)return"";let ee=$.get(K.key);if(!ee||ee.length===0)return"";let ke=`M ${J(M[0]).toFixed(1)} ${ee[0].toFixed(1)}`;for(let ve=1;ve<h.length;ve++){let $e=ee[ve-1].toFixed(1),we=J(M[ve]).toFixed(1),Ie=ee[ve].toFixed(1);ke+=` L ${we} ${$e} L ${we} ${Ie}`}return ke},ne=()=>{if(h.length===0||Re.has("active"))return"";let K=`M ${J(M[0]).toFixed(1)} ${G(h[0].activeExecutionCount).toFixed(1)}`;for(let $e=1;$e<h.length;$e++){let we=G(h[$e-1].activeExecutionCount).toFixed(1),Ie=J(M[$e]).toFixed(1),xe=G(h[$e].activeExecutionCount).toFixed(1);K+=` L ${Ie} ${we} L ${Ie} ${xe}`}let ee=J(M[h.length-1]).toFixed(1),ke=J(M[0]).toFixed(1),ve=(F+L).toFixed(1);return`${K} L ${ee} ${ve} L ${ke} ${ve} Z`},Z=j.map(K=>{let ee=K.pct/100*k;return`<line x1="${ee.toFixed(1)}" y1="${F}" x2="${ee.toFixed(1)}" y2="${(F+L).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),le=[0,Math.round(_/2),_].filter((K,ee,ke)=>ke.indexOf(K)===ee).map(K=>{let ee=G(K);return`<line x1="0" y1="${ee.toFixed(1)}" x2="${k}" y2="${ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),de=G(t.maxConcurrency),Be=ne(),Pe=ue.map(K=>{let ee=N(K);if(!ee)return"";let ke=K.dashArray?` stroke-dasharray="${K.dashArray}"`:"";return`<path d="${ee}" fill="none" stroke="${K.color}" stroke-width="${K.strokeWidth}"${ke} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${k}" height="${x}" viewBox="0 0 ${k} ${x}" class="concurrency-svg" preserveAspectRatio="none">
        ${le}
        ${Z}
        <line x1="0" y1="${de.toFixed(1)}" x2="${k}" y2="${de.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Pe}
      </svg>
    `},me=()=>{let k=t.tasks.length;if(k===0){D.style.paddingTop="0px",D.style.paddingBottom="0px",D.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let x=te(),F=Math.max(1,Se-fe),u=k>ct,L=0,ae=k;if(u){let _=I.clientHeight||480,J=Math.ceil(_/x);L=Math.max(0,Math.floor(I.scrollTop/x)-8),ae=Math.min(k,L+J+16),D.style.paddingTop=`${L*x}px`,D.style.paddingBottom=`${Math.max(0,k-ae)*x}px`}else D.style.paddingTop="0px",D.style.paddingBottom="0px";let ue=j.map(_=>`<span class="gantt-gridline" style="left:${_.pct.toFixed(3)}%;"></span>`).join(""),he=t.tasks.slice(L,ae);D.innerHTML=he.map(_=>{let J=_.tagIds.slice(0,1).map(se=>{let pe=r.get(se);return pe?`<span class="tag tag-custom" style="border-color:${n(pe.color)};color:${n(pe.color)};">${n(pe.name)}</span>`:""}).join(""),G=_.spans.map(se=>{let pe=new Date(se.startedAtUtc).getTime(),p=se.endedAtUtc?new Date(se.endedAtUtc).getTime():W;if(p<=fe||pe>=Se)return"";let $=Math.max(fe,pe),N=Math.min(Se,p);if(N<=$)return"";let ne=($-fe)/F*100,Z=Math.max(.45,(N-$)/F*100),le=Fe[se.status]||"#64748b",de=Math.max(0,(p-pe)/1e3),Be=`${ce[se.status]||se.status}\uFF08\u7B2C ${se.attempt} \u6B21\uFF09
${Me(se.startedAtUtc)} ~ ${se.endedAtUtc?Me(se.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Te(de)}${se.note?`
\u8BF4\u660E\uFF1A${se.note}`:""}`;return`<div class="gantt-seg" style="left:${ne.toFixed(3)}%;width:${Z.toFixed(3)}%;background:${le};" title="${n(Be)}"></div>`}).join(""),Y=_.currentStatus==="Failed"?"task-key-err":_.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${_.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Y}">#${_.taskId}</span>
              <span class="gantt-title" title="${n(_.title)}">${n(_.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${n(_.currentStatus)}" style="padding:1px 6px;font-size:10px;">${n(ce[_.currentStatus]||_.currentStatus)}</span>
              ${J}
            </div>
          </div>
          <div class="gantt-track">
            ${ue}
            <div class="gantt-bar-wrap">${G}</div>
          </div>
        </div>
      `}).join("")},re=()=>{oe(),ie(),me()},ge=(k,x)=>{let F=U(),u=f.getBoundingClientRect();if(F.width<=0)return;let L=k-F.left;if(L<0||L>F.width){A();return}let ae=F.left-u.left+L,ue=(Ee==="collapsed"?P:c).getBoundingClientRect().top-u.top,he=I.getBoundingClientRect().bottom-u.top;w.style.top=`${Math.max(0,Math.round(ue))}px`,w.style.height=`${Math.max(0,Math.round(he-ue))}px`,w.style.transform=`translateX(${ae.toFixed(1)}px)`,w.classList.remove("hidden");let _=L/F.width,J=fe+_*(Se-fe);q.textContent=st(J);let G=Math.max(58,Math.min(F.width-58,L));if(q.style.left=`${G.toFixed(0)}px`,q.classList.remove("hidden"),x&&h.length>0&&Ee!=="collapsed"){let Y=0;for(let Z=0;Z<M.length&&M[Z]<=J;Z++)Y=Z;let se=h[Y],pe=lt.map(Z=>`
        <div class="chart-tooltip-row" ${Re.has(Z.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Z.color};"></i>${n(Z.label)}</span>
          <span class="chart-tooltip-val">${Z.pick(se)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${n(st(J))}</div>
        ${pe}
      `,l.classList.remove("hidden");let p=l.offsetWidth||180,$=c.getBoundingClientRect().top-u.top+8,N=ae+12,ne=N+p>u.width-8?Math.max(8,ae-p-12):N;l.style.top=`${Math.round($)}px`,l.style.left=`${Math.round(ne)}px`}else l.classList.add("hidden")},A=()=>{w.classList.add("hidden"),q.classList.add("hidden"),l.classList.add("hidden")},Q=(k,x=.5)=>{let F=Math.max(6e4,o-i),u=Se-fe,L=Math.min(F,6e4),ae=Math.max(L,Math.min(F,u*k)),he=fe+u*x-ae*x,_=he+ae;he<i&&(he=i,_=Math.min(o,he+ae)),_>o&&(_=o,he=Math.max(i,_-ae)),fe=he,Se=_,re()},B=()=>{fe=i,Se=o,re()},V=e.querySelector("#tlToggleArchivedBtn");V&&(V.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(k=>{k.onclick=()=>{let x=k.dataset.seriesToggle;Re.has(x)?(Re.delete(x),k.classList.remove("is-hidden")):(Re.add(x),k.classList.add("is-hidden")),ie()}}),e.querySelectorAll("[data-chart-mode]").forEach(k=>{k.onclick=()=>{Ee=k.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(x=>x.classList.toggle("active",x===k)),c.classList.toggle("is-mini",Ee==="mini"),c.classList.toggle("is-collapsed",Ee==="collapsed"),re()}}),e.querySelector("#tlZoomInBtn").onclick=()=>Q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>Q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>B(),P.ondblclick=()=>B();let H=null,R=0,z=0;P.onmousedown=k=>{H=k.clientX,R=fe,z=Se;let x=u=>{if(H===null)return;let L=Math.max(1,P.clientWidth),ae=u.clientX-H,ue=z-R,he=-(ae/L)*ue,_=R+he,J=z+he;_<i&&(_=i,J=i+ue),J>o&&(J=o,_=Math.max(i,o-ue)),fe=_,Se=J,re()},F=()=>{H=null,window.removeEventListener("mousemove",x),window.removeEventListener("mouseup",F)};window.addEventListener("mousemove",x),window.addEventListener("mouseup",F)};let O=(k,x)=>{if(x&&!k.ctrlKey&&!k.metaKey)return;k.preventDefault();let F=U(),u=F.width>0?Math.max(0,Math.min(1,(k.clientX-F.left)/F.width)):.5;Q(k.deltaY>0?1.35:.74,u)};if(P.addEventListener("wheel",k=>O(k,!1),{passive:!1}),f.addEventListener("wheel",k=>O(k,!0),{passive:!1}),S.onmousemove=k=>ge(k.clientX,!0),I.onmousemove=k=>ge(k.clientX,!1),f.onmouseleave=()=>A(),D.onclick=k=>{let x=k.target.closest(".gantt-row");x&&x.dataset.taskId&&a.onSelectTask(Number(x.dataset.taskId))},I.onscroll=()=>{ut=I.scrollTop,t.tasks.length>ct&&me()},re(),I.scrollTop=ut,t.tasks.length>ct&&ut>0&&me(),typeof ResizeObserver<"u"){let k=Math.floor(P.clientWidth);Qe=new ResizeObserver(()=>{let x=Math.floor(P.clientWidth);x>0&&Math.abs(x-k)>=6&&(k=x,re())}),Qe.observe(P)}}var Ve="topo";function mt(e,t,s){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${s?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${s?"\u2197 ":"\u2190 "}#${e}</button>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3",m=`${s?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${ce[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${i}" data-tree-jump="${a.id}" title="${n(m)}">${o} #${a.id}</button>`}function pt(e,t,s,a){e.className="tree-page";let r=t.snapshot.tasks,i=new Map(t.snapshot.tags.map(d=>[d.id,d])),o=new Map(r.map(d=>[d.id,d])),m=new Map;for(let d of r){let S=d.parentTaskId&&o.has(d.parentTaskId)?d.parentTaskId:null,P=m.get(S)||[];P.push(d),m.set(S,P)}let v=new Set,T=t.snapshot.subtaskProgressByTaskId||{},y=(d,S)=>{if(d.length===0)return"";if(Ve==="priority")return[...d].sort((q,l)=>l.priority-q.priority||q.id-l.id).map(q=>g(q,null,!1)).join("");let P=ze(d,o),C=P.hasInternalDeps&&P.waveCount>1&&!S,b=new Map;for(let w of P.nodes)b.set(w.waveIndex,(b.get(w.waveIndex)||0)+1);let I=-1,D=[];P.hasCycle&&D.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let w of P.nodes){if(C&&w.waveIndex!==I){I=w.waveIndex;let l=b.get(w.waveIndex)||1,W=w.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${w.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;D.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${n(W)}</span>
            ${w.waveIndex>0&&!w.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let q=P.hasInternalDeps&&!C?`S${w.waveIndex+1}`:null;D.push(g(w.task,q,w.inCycle,w.inSiblingDeps,w.externalDeps))}return D.join("")},g=(d,S,P,C=[],b=[])=>{if(v.has(d.id))return"";v.add(d.id);let I=m.get(d.id)||[],D=T[String(d.id)]||We(I),w=Oe(D,"tree"),q=(d.tagIds||[]).map(te=>{let oe=i.get(te);return oe?`<span class="tag tag-custom" style="border-color:${n(oe.color)};color:${n(oe.color)};">${n(oe.name)}</span>`:""}).join(""),l=Ve==="topo"?[...C.map(te=>mt(te,o,!1)),...b.map(te=>mt(te,o,!0))]:(d.dependencyIds||[]).map(te=>mt(te,o,!1)),W=l.length>0?l.join(""):"",h=d.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(d.mergedCommitHash))}</span>`:d.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(d.deliveredBranchHash))}</span>`:"",M=d.status==="Failed"?"is-failed":d.status==="PlanReady"?"is-plan":"",j=d.status==="Failed"?"task-key-err":d.status==="PlanReady"?"task-key-warn":"",U=I.length>0?`<div class="tree-children">${y(I,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${M} ${P?"is-cycle":""}" data-task-id="${d.id}">
          <div class="tree-node-left">
            ${S?`<span class="wave-pill">${n(S)}</span>`:""}
            <span class="task-key task-key-sm ${j}">#${d.id}</span>
            <span class="status-badge st-${n(d.status)}">${n(ce[d.status]||d.status)}</span>
            <strong class="tree-node-title">${n(d.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${W}
            ${w}
            ${q}
            ${h}
            <span class="text-faint mono">P${d.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${d.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${U}
      </div>
    `},f=m.get(null)||[],c=f.length>0?y(f,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${r.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${Ve==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${Ve==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${c}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(d=>{d.onclick=()=>{Ve=d.dataset.treeSort||"topo",pt(e,t,s,a)}}),e.querySelectorAll(".tree-node-card").forEach(d=>{d.onclick=()=>s(Number(d.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(d=>{d.onclick=S=>{S.stopPropagation(),s(Number(d.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(d=>{d.onclick=S=>{S.stopPropagation(),a(Number(d.dataset.parentId))}})}function Ut(e){let t=null,s=null,a=null,r="board",i="attention",o=!1,m=!1,v=!1,T=!1,y=!1,g,f="",c="",d={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),P=document.getElementById("filterTabs"),C=document.getElementById("systemAlertBar"),b=document.getElementById("queuePopover"),I=document.getElementById("resourcePopover"),D=document.getElementById("toolsMenuPopover"),w=document.getElementById("filterPopover"),q=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),W=document.getElementById("toolsMenuBtn"),h=document.getElementById("moreFilterBtn"),M=document.getElementById("filterTimePreset"),j=document.getElementById("customTimeWrap"),U=document.getElementById("filterCustomFrom"),te=document.getElementById("filterCustomTo"),oe=document.getElementById("filterTerminalOnly"),ie=document.getElementById("filterTagSelect"),me=document.getElementById("filterIncludeChildTags"),re=document.getElementById("filterSearch"),ge=document.getElementById("filterCountBadge"),A=document.getElementById("clearFilterBtn"),Q=document.getElementById("activeFilterCount"),B=document.getElementById("archiveBoxBtn");At();let V=p=>{for(let $ of[b,I,D,w])$!==p&&$.classList.add("hidden")},H=()=>{a=null,Bt(),document.getElementById("detailDrawer").classList.add("hidden")},R=Nt(e,async()=>{await Y(!1,!0)}),z=Ft(e,async()=>{await Y(!1,!0)}),O=Ht(e,async()=>{await Y(!1,!0)}),k=Dt(e,async()=>{await Y(!1,!0)},p=>{G(p,!1)}),x=yt(e,{onSelectTask:p=>{G(p,!1)},onBoardChanged:async()=>{await Y(!1,!0)}}),F={onSelectTask:p=>{G(p,!1)},onUpdateRuntime:async(p,$,N,ne,Z)=>{try{await e.updateRuntime(p,$,N,ne,Z),Z&&E("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await Y(!1,!0)}catch(le){E(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${le.message}`)}}};function u(p){let{generatedAtUtc:$,...N}=p.snapshot;return JSON.stringify({snapshot:N,adapters:p.adapters,connectedWaiterTaskIds:p.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:p.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:p.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:p.pendingMergeRetryTaskIds,testQueue:p.testQueue,mergeQueue:p.mergeQueue})}function L(p,$){if(t){E(`${p}\uFF1A${$}`);return}S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(p)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n($)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let N=document.getElementById("retryBootBtn");N&&(N.onclick=()=>{Y(!1,!0)})}function ae(){if(!t)return;let{snapshot:p,testQueue:$,mergeQueue:N}=t;document.getElementById("repoBadge").textContent=`${p.repositoryName} \xB7 ${p.baseBranch}`;let ne=Math.max(1,p.totalLogicalProcessors??16),Z=p.testMaxCpuCores??0,le=Z>0&&Z<ne?`${Z}\u6838`:"\u6EE1\u6838",de=document.getElementById("slotLiveDot");de.className=p.dispatchPaused?"live-dot is-warn":p.activeSlotCount>0?"live-dot is-run":"live-dot",document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${p.activeSlotCount}/${p.maxConcurrency} \xB7 ${le}`;let Be=N?.active,Pe=N?.queued?.length??0,K=$?.running||[],ee=$?.queued?.length??0,ke=document.getElementById("queueLiveDot"),ve=document.getElementById("queuePillText");if(q.classList.remove("is-active","is-test-running","is-warn"),Be){q.classList.add("is-active"),ke.className="live-dot is-merge";let ye=Pe+ee;ve.textContent=`\u{1F500} #${Be.taskId} ${Be.stageLabel}${ye>0?` (+${ye})`:""}`}else if(K.length>0){q.classList.add("is-test-running"),ke.className="live-dot is-test";let ye=K[0],Jt=(ye.totalStepCount||0)>0?` ${Math.min(ye.currentStepIndex||(ye.completedStepCount||0)+1,ye.totalStepCount)}/${ye.totalStepCount}`:"",Kt=ye.estimatedRemainingMs?` ~${be(ye.estimatedRemainingMs)}`:"",vt=Math.max(0,K.length-1)+ee+Pe;ve.textContent=`\u{1F9EA} #${ye.taskId}${Jt}${Kt}${vt>0?` (+${vt})`:""}`}else Pe>0||ee>0?(q.classList.add("is-warn"),ke.className="live-dot is-warn",ve.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Pe+ee}`):(ke.className="live-dot",ve.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let $e=document.getElementById("pauseDispatchBtn");$e.textContent=p.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",$e.className=p.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let we=p.scheduledTasks||[],Ie=we.filter(ye=>ye.hasOverlapWarning),xe=we.filter(ye=>ye.enabled).length;document.getElementById("menuScheduleMeta").textContent=Ie.length>0?`\u26A0 ${Ie.length} \u544A\u8B66`:xe>0?`${xe} \u542F\u7528`:"";let Ae=document.getElementById("toolsAlertBadge");Ie.length>0?(Ae.textContent=String(Ie.length),Ae.classList.remove("hidden")):Ae.classList.add("hidden");let ht=p.archivedTaskCount??0;B.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${ht})`,document.getElementById("menuArchiveMeta").textContent=`${ht} \u6761`;let _t=Le(p.tags||[]),Qt=d.selectedTagId!==null?String(d.selectedTagId):"";ie.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',..._t.map(ye=>`<option value="${ye.tag.id}">${"\u3000".repeat(ye.depth)}${n(ye.tag.name)}</option>`)].join(""),ie.value=Qt;let De=0;d.timePreset!=="all"&&De++,d.filterTerminalOnly||De++,d.includeChildTags||De++,Q.textContent=String(De),Q.classList.toggle("hidden",De===0);let Vt=De>0||!!d.search.trim()||d.selectedTagId!==null;A.classList.toggle("hidden",!Vt);let et=p.activeTotalTaskCount??p.tasks.length;ge.textContent=p.tasks.length===et?`\u5F53\u524D ${et} \u6761`:`\u663E\u793A ${p.tasks.length} / ${et} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",r==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),ue(Ie),b.classList.contains("hidden")||it(b,t,F),I.classList.contains("hidden")||rt(I,t,F)}function ue(p){if(!t)return;let{snapshot:$}=t,N=[];$.mergeLockTaskId&&N.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${$.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${$.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let le of p)N.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${le.lastTaskId||0}" title="${n(le.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${n(le.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${le.skippedCount} \u6B21\uFF09
        </button>
      `);let ne=$.staleSessionTaskIds||[];if(ne.length>0&&N.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ne[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${ne.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ne.slice(0,3).join(", #")}${ne.length>3?"\u2026":""}\uFF09
        </button>
      `),N.length===0){C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML=`
      <div class="alert-strip-items">${N.join("")}</div>
      ${p.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,C.querySelectorAll("[data-alert-unlock-lock]").forEach(le=>{le.onclick=()=>{let de=Number(le.dataset.alertUnlockLock);(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${de} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&F.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),C.querySelectorAll("[data-alert-schedule-task]").forEach(le=>{le.onclick=()=>{let de=Number(le.dataset.alertScheduleTask);de>0?G(de,!1):t&&k.open(t)}}),C.querySelectorAll("[data-alert-jump-task]").forEach(le=>{le.onclick=()=>{G(Number(le.dataset.alertJumpTask),!1)}});let Z=C.querySelector("#alertOpenScheduleBtn");Z&&(Z.onclick=()=>{t&&k.open(t)})}function he(){let p=new Map;return S.querySelectorAll("[data-col-scroll]").forEach($=>{$.dataset.colScroll&&p.set($.dataset.colScroll,$.scrollTop)}),{mainLeft:S.scrollLeft,mainTop:S.scrollTop,colScrolls:p}}function _(p){S.scrollLeft=p.mainLeft,S.scrollTop=p.mainTop,S.querySelectorAll("[data-col-scroll]").forEach($=>{let N=$.dataset.colScroll;N&&p.colScrolls.has(N)&&($.scrollTop=p.colScrolls.get(N))})}function J(){if(!t)return;ae(),o||(o=!0,i=t.snapshot.tasks.some(N=>N.status==="Failed"||N.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let p=he();r==="board"?(P.classList.remove("force-hidden"),Ot(S,P,t,{activeMobileTab:i,doneColumnCollapsed:m,cancelledExpanded:v},{onSelectTask:$=>{G($,!1)},onForceWake:$=>{(async()=>{try{await e.forceWake($,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),E(`\u5DE5\u5355 #${$} \u5DF2\u5F3A\u5236\u5524\u9192`),await Y(!1,!0)}catch(N){E(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${N.message}`)}})()},onApprovePlan:$=>{(async()=>{try{await e.approvePlan($,!0),E(`\u5DE5\u5355 #${$} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await Y(!1,!0)}catch(N){E(`\u6279\u51C6\u5931\u8D25\uFF1A${N.message}`)}})()},onRetryTask:$=>{(async()=>{try{await e.retryTask($),E(`\u5DE5\u5355 #${$} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await Y(!1,!0)}catch(N){E(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${N.message}`)}})()},onArchiveTask:($,N)=>{(async()=>{try{let ne=await e.archiveTask($,N);E(ne.message||(N?`\u5DE5\u5355 #${$} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${$} \u5DF2\u53D6\u6D88\u5F52\u6863`)),N&&a===$&&H(),await Y(!1,!0),x.refreshIfOpen()}catch(ne){E(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ne.message}`)}})()},onBulkArchiveDone:$=>{$.length&&(async()=>{E(`\u6B63\u5728\u5F52\u6863 ${$.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let N=await e.archiveTasksBatch($,!0);a!==null&&$.includes(a)&&H(),E(N.message||`\u5DF2\u5F52\u6863 ${N.archivedTaskCount??$.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await Y(!1,!0),x.refreshIfOpen()}catch(N){E(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${N.message}`)}})()},onMobileTabChange:$=>{i=$,J()},onToggleDoneCollapsed:()=>{m=!m,J()},onToggleCancelledExpanded:()=>{v=!v,J()}}),_(p)):r==="tree"?(P.classList.add("force-hidden"),pt(S,t,$=>{G($,!1)},$=>{t&&R.openCreate(t,$)}),_(p)):(P.classList.add("force-hidden"),s?jt(S,s,t.snapshot.tags||[],{onSelectTask:$=>{G($,!1)},includeArchived:T,onToggleIncludeArchived:()=>{T=!T,Y(!1,!0)}}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Ge(),z.refresh(t),O.refresh(t),k.refresh(t)}async function G(p,$){try{a=p;let N=await e.getTask(p),ne=new Map((t?.snapshot.tasks||[]).map(de=>[de.id,de])),Z=t?.mergeQueue?.active??null,le=t?.mergeQueue?.queued?.find(de=>de.taskId===p);xt(N,e,{onRefresh:()=>Y(!0,!0),onSelectTask:de=>{G(de,!1)},onEditTask:de=>{t&&R.openEdit(t,de)},onCreateSubtask:de=>{t&&R.openCreate(t,de)},onCloseDrawer:H},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:ne,activeMerge:Z,mergeQueueEntry:le}),Ge()}catch(N){$||E(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${N.message}`)}}async function Y(p=!1,$=!1){if(!y){y=!0;try{let N=at(d,!1),ne=await e.getSnapshot(N),Z=u(ne),le=$||!t||Z!==f;t=ne,f=Z;let de=!1;if(r==="timeline"){let Be=at(d,T),Pe=await e.getTimeline(Be),K=JSON.stringify(Pe);de=$||!s||K!==c,s=Pe,c=K}le||de?J():ae(),a!==null&&await G(a,!0)}catch(N){let ne=N.message||String(N);t?p||E(`\u5237\u65B0\u5931\u8D25\uFF1A${ne}`):L("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ne)}finally{y=!1}}}let se=(p,$,N)=>{let ne=p.classList.contains("hidden");if(V(p),!ne){p.classList.add("hidden");return}N&&N(),p.classList.remove("hidden"),Rt(p,$)};q.onclick=p=>{p.stopPropagation(),se(b,q,()=>{t&&it(b,t,F)})},l.onclick=p=>{p.stopPropagation(),se(I,l,()=>{t&&rt(I,t,F)})},W.onclick=p=>{p.stopPropagation(),se(D,W)},h.onclick=p=>{p.stopPropagation(),se(w,h)},document.addEventListener("click",p=>{let $=p.target;!b.contains($)&&!I.contains($)&&!D.contains($)&&!w.contains($)&&V()}),document.getElementById("refreshBtn").onclick=()=>{Y(!1,!0)},document.getElementById("createBtn").onclick=()=>{V(),t&&R.openCreate(t,null)},B.onclick=()=>{V(),x.open()},document.getElementById("menuArchiveBtn").onclick=()=>{V(),x.open()},document.getElementById("menuScheduleBtn").onclick=()=>{V(),t&&k.open(t)},document.getElementById("menuTagBtn").onclick=()=>{V(),t&&z.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{V(),t&&O.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{V(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=H,document.getElementById("detailDrawer").addEventListener("click",p=>{p.target===document.getElementById("detailDrawer")&&H()});let pe=p=>{r!==p&&(r=p,J(),p==="timeline"&&Y(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>pe("board"),document.getElementById("viewTreeBtn").onclick=()=>pe("tree"),document.getElementById("viewTimelineBtn").onclick=()=>pe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let p=!t.snapshot.dispatchPaused;F.onUpdateRuntime(p).then(()=>{E(p?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},M.onchange=()=>{d.timePreset=M.value,j.classList.toggle("hidden",d.timePreset!=="custom"),Y(!1,!0)},U.onchange=()=>{d.customFrom=U.value,Y(!1,!0)},te.onchange=()=>{d.customTo=te.value,Y(!1,!0)},oe.onchange=()=>{d.filterTerminalOnly=oe.checked,Y(!1,!0)},ie.onchange=()=>{d.selectedTagId=ie.value?Number(ie.value):null,Y(!1,!0)},me.onchange=()=>{d.includeChildTags=me.checked,Y(!1,!0)},re.oninput=()=>{d.search=re.value,window.clearTimeout(g),g=window.setTimeout(()=>{Y(!0,!0)},250)},A.onclick=()=>{d.timePreset="all",d.customFrom="",d.customTo="",d.filterTerminalOnly=!0,d.search="",d.selectedTagId=null,d.includeChildTags=!0,M.value="all",j.classList.add("hidden"),U.value="",te.value="",oe.checked=!0,ie.value="",me.checked=!0,re.value="",Y(!1,!0)},document.getElementById("attachForm").addEventListener("submit",p=>{p.preventDefault(),(async()=>{try{let $=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),E(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${$.id}`),await Y(!1,!0)}catch($){E(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${$.message}`)}})()}),window.addEventListener("keydown",p=>{let $=p.target?.tagName,N=$==="INPUT"||$==="TEXTAREA"||$==="SELECT";if(p.key==="Escape"){V();for(let ne of["taskModal","attachModal","scheduleModal","tagModal","maintModal"]){let Z=document.getElementById(ne);if(Z&&!Z.classList.contains("hidden")){Z.classList.add("hidden");return}}if(a!==null){H();return}x.isOpen()&&x.close();return}N||p.ctrlKey||p.metaKey||p.altKey||(p.key==="/"?(p.preventDefault(),re.focus(),re.select()):p.key==="1"?pe("board"):p.key==="2"?pe("tree"):p.key==="3"&&pe("timeline"))}),window.addEventListener("error",p=>{L("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",p.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",p=>{let $=p.reason instanceof Error?p.reason.message:String(p.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");L("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",$)}),(async()=>{try{await e.connect(p=>{t=p,f=u(p),J()},()=>{Y(!0,!1)},p=>{let $=document.getElementById("bootSubText");$&&!t&&($.textContent=p)}),t||await Y(!1,!0)}catch(p){L("\u8FDE\u63A5 AgentBoard \u5931\u8D25",p.message||String(p))}})()}function gt(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let s=t.toString();return s?`?${s}`:""}async function X(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await s.text(),r=a?JSON.parse(a):{};if(!s.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return r}var Ze=class{mode="web";async connect(t,s){let a=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>s()),r.onerror=()=>{r.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return X(`/api/board${gt(t)}`)}listArchivedTasks(t){return X(`/api/tasks/archived${gt(t)}`)}getTask(t){return X(`/api/tasks/${t}`)}createTask(t){return X("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return X(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return X("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return X(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return X(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return X(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return X(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return X(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return X(`/api/tasks/${t}/retry`,{method:"POST"})}requeueTask(t,s){return X(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:s})})}archiveTask(t,s,a=!1){return X(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s,includeSubtasks:a})})}archiveTasksBatch(t,s){return X("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:s})})}cancelTask(t,s,a){return X(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:a})})}forceWake(t,s){return X(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return X(`/api/analytics/timeline${gt(t)}`)}inspectCommits(t){return X(`/api/tasks/${t}/commits`)}sendMessage(t,s,a){return X(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:s})})}ackMessages(t){return X(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return X("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return X(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return X(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,a,r){return X("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:a,description:r})})}deleteModel(t,s){return X(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s,a,r,i){return X("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i})})}listOrphanWorktrees(){return X("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return X("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return X("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return X(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return X(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return X(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return X(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return X(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};Ut(new Ze);})();
