(()=>{var et=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],de={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Fe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},vt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ce(e){return e?e.slice(0,10):""}function Ie(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Ve(e,t){let s=new Date(e),a=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(s.getMonth()+1).padStart(2,"0"),o=String(s.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function tt(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${s}-${a} ${r}:${i}:${o}`}function Te(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),a=t%60;if(s<60)return a>0?`${s}m ${a}s`:`${s}m`;let r=Math.floor(s/60),i=s%60;return i>0?`${r}h ${i}m`:`${r}h`}function be(e){return e==null||!Number.isFinite(e)?"":Te(Math.max(0,e)/1e3)}function Je(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Te(t)}`}function x(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function st(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){x(e);return}navigator.clipboard.writeText(e).then(()=>x(`${t}\uFF1A${e}`)).catch(()=>x(e))}function Le(e){let t=new Map,s=new Set(e.map(o=>o.id));for(let o of e){let c=o.parentId&&s.has(o.parentId)?o.parentId:null,h=t.get(c)||[];h.push(o),t.set(c,h)}for(let o of t.values())o.sort((c,h)=>c.sortOrder-h.sortOrder||c.id-h.id);let a=[],r=new Set,i=(o,c,h)=>{let y=t.get(o)||[];for(let b of y){if(r.has(b.id))continue;r.add(b.id);let u=h?`${h} / ${b.name}`:b.name;a.push({tag:b,depth:c,fullPath:u}),i(b.id,c+1,u)}};return i(null,0,""),a}function nt(e,t){let s={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());s.fromUtc=r.toISOString()}else if(e.timePreset==="7d")s.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")s.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(s.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),s.toUtc=r.toISOString()}return e.search.trim()&&(s.search=e.search.trim()),e.selectedTagId!==null&&(s.tagIds=[e.selectedTagId]),s}var Ae=40;function ft(e,t){let s=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),r=document.getElementById("archiveSearchInput"),i=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),c=document.getElementById("archivePrevBtn"),h=document.getElementById("archiveNextBtn"),y=document.getElementById("archivePageInfo"),b=0,u=0,d="",w,m=!1,S=()=>!s.classList.contains("hidden");async function $(){if(!m){m=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let M=await e.listArchivedTasks({search:d.trim()||void 0,limit:Ae,offset:b});u=M.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${u} \u6761\uFF09`,E(M.tasks)}catch(M){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${n(M.message)}</div>`}finally{m=!1}}}function E(M){let O=u===0?0:b+1,N=Math.min(u,b+M.length);i.textContent=u>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${O}\u2013${N} \u6761\uFF0C\u5171 ${u} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:d.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let I=Math.max(1,Math.ceil(u/Ae)),q=Math.floor(b/Ae)+1;if(y.textContent=`\u7B2C ${q} / ${I} \u9875`,c.disabled=b<=0,h.disabled=b+Ae>=u,M.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=M.map(l=>`
      <div class="archive-row" data-archive-open="${l.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${l.id}</span>
            <span class="status-badge st-${n(l.status)}">${n(de[l.status]||l.status)}</span>
            <span class="archive-row-title" title="${n(l.title)}">${n(l.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${n(Ie(l.archivedAtUtc||l.updatedAtUtc))}</span>
            ${l.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(l.mergedCommitHash))}</span>`:""}
            ${l.deliveredBranchHash&&!l.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(l.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${l.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=f=>{f.stopPropagation();let T=Number(l.dataset.unarchiveId);(async()=>{try{let C=await e.archiveTask(T,!1,!1);x(C.message||`\u5DE5\u5355 #${T} \u5DF2\u53D6\u6D88\u5F52\u6863`),await $(),await t.onBoardChanged()}catch(C){x(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${C.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{$()},s.addEventListener("click",M=>{M.target===s&&s.classList.add("hidden")}),c.onclick=()=>{b<=0||(b=Math.max(0,b-Ae),$())},h.onclick=()=>{b+Ae>=u||(b+=Ae,$())},r.oninput=()=>{d=r.value,b=0,window.clearTimeout(w),w=window.setTimeout(()=>{$()},260)},{open:()=>{b=0,s.classList.remove("hidden"),$()},close:()=>{s.classList.add("hidden")},isOpen:S,refreshIfOpen:()=>{S()&&$()}}}function yt(e,t){return t.priority-e.priority||e.id-t.id}function Ke(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(f=>f!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let s=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),r=new Map,i=new Map,o=new Map,c=new Map,h=new Map;for(let l of e)r.set(l.id,[]),i.set(l.id,[]),o.set(l.id,[]),c.set(l.id,0),h.set(l.id,[]);let y=new Map,b=(l,f)=>{let T=y.get(l);if(T)return T;if(f.has(l))return new Set;f.add(l);let C=new Set,_=t?.get(l);if(_)for(let U of _.dependencyIds||[])if(s.has(U))C.add(U);else for(let ne of b(U,f))C.add(ne);return f.delete(l),y.set(l,C),C},u=!1;for(let l of e){let f=new Set,T=r.get(l.id),C=i.get(l.id),_=o.get(l.id);for(let U of l.dependencyIds||[])if(U!==l.id){if(s.has(U))T.includes(U)||T.push(U),f.add(U);else if(_.includes(U)||_.push(U),t){let ne=b(U,new Set);for(let z of ne)z!==l.id&&!T.includes(z)&&!C.includes(z)&&(C.push(z),f.add(z))}}for(let U of f)u=!0,h.get(U).push(l.id),c.set(l.id,(c.get(l.id)||0)+1)}let d=new Map,w=[];for(let l of e)d.set(l.id,0),(c.get(l.id)||0)===0&&w.push(l);let m=()=>{w.sort((l,f)=>(d.get(l.id)||0)-(d.get(f.id)||0)||yt(l,f))};m();let S=[];for(;w.length>0;){let l=w.shift();S.push(l.id);let f=d.get(l.id)||0,T=!1;for(let C of h.get(l.id)||[]){let _=Math.max(d.get(C)||0,f+1);d.set(C,_);let U=(c.get(C)||0)-1;c.set(C,U),U===0&&(w.push(a.get(C)),T=!0)}T&&m()}let $=new Set(S),E=S.reduce((l,f)=>Math.max(l,d.get(f)||0),0),M=e.filter(l=>!$.has(l.id)),O=M.length>0;O&&M.sort((l,f)=>(c.get(l.id)||0)-(c.get(f.id)||0)||yt(l,f));let N=[];for(let l of S)N.push({task:a.get(l),waveIndex:d.get(l)||0,inSiblingDeps:r.get(l)||[],indirectSiblingDeps:i.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let I=S.length>0?E+1:0;for(let l of M)N.push({task:l,waveIndex:I,inSiblingDeps:r.get(l.id)||[],indirectSiblingDeps:i.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let q=N.length>0?Math.max(...N.map(l=>l.waveIndex))+1:0;return{nodes:N,waveCount:q,hasInternalDeps:u,hasCycle:O}}function Ne(e){if(!e||e.length===0)return null;let t=0,s=0,a=0,r=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?s++:c.status==="Failed"?a++:r++;let i=e.length-s,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:s,activeCount:r,failedCount:a,completionPercent:o}}function We(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let c=o.join(" \xB7 "),h=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",y=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(c)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${n(y)} \xB7 ${s}%</span>
        ${h}
      </span>
    `;if(t==="detail"){let b=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&b.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&b.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&b.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(c)}">
        <div class="subtask-progress-head">
          <span>${b.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(c)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(y)} ${h}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function bt(e){let t=new Map;if(!e)return t;for(let s of e.recentCompleted||[])t.has(s.taskId)||t.set(s.taskId,s);for(let s of e.queued||[])t.set(s.taskId,s);for(let s of e.running||[])t.set(s.taskId,s);return t}function kt(e){let t=new Map;if(!e)return t;for(let s of e.queued||[])t.set(s.taskId,s);return t}function Tt(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function $t(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],s=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(s<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/s*100,i=1/s*100,c=t.find(y=>y.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let y=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),b=Math.min(.95,Math.max(.08,y/c));return{pct:Math.min(97,Math.max(5,Math.round(r+i*b))),basePct:r,spanPct:i,currentStepEstMs:c}}let h=e.status==="Running"&&a<s?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(h/s*100))),basePct:r,spanPct:i,currentStepEstMs:c}}function je(e,t){if(!e)return"";let s=new Date(e).getTime();if(!Number.isFinite(s))return"";let a=t?new Date(t).getTime():Date.now();return Te(Math.max(0,(a-s)/1e3))}function Kt(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let s=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${be(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${be(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${s}" title="${n(t.command)}">${a} ${n(t.shortLabel)}${n(r)}</span>`}).join("")}
    </div>
  `}function ze(e,t,s){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(b,u)=>`<span class="merge-stage-seg ${u+1<r?"is-done":u+1===r?"is-active":""}"></span>`).join(""),o=je(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",h=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${n(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${n(e.detailNote)}</div>`:"",y=s&&s.status==="Running"?Ue(s,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${n(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${n(e.startedAtUtc)}" data-live-suffix="${n(c)}">${n(o)}${n(c)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${h}
      </div>
      ${y}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${be(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Ue(e,t,s=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Tt(e);if(e.status==="Running"){let i=$t(e),o=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),h=o>0?`${c}/${o}`:"\u6267\u884C\u4E2D",b=e.plannedSteps?.find($=>$.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,u=e.startedAtUtc||"",d=e.estimatedTotalMs||0,w=je(u),m=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",S=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${h}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||b}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(b)}</strong> (${n(h)})</span>
          <span class="test-progress-meta"
            data-live-since="${n(u)}"
            data-live-est-ms="${d>0?d:""}">${n(w)}${n(m)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${S}"
            style="width:${i.pct}%;"
            data-live-bar-since="${n(e.currentStepStartedAtUtc||u)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!s&&e.plannedSteps?.length?Kt(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${be(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${i}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(i)}</strong></span>
          <span class="test-progress-meta">${n(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=je(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Mt(e,t){if(!e&&!t)return"";if(e){let s=Math.max(1,e.totalStages||8),a=Math.min(s,Math.max(1,e.stageIndex||1)),r=Array.from({length:s},(c,h)=>`<span class="merge-stage-seg ${h+1<a?"is-done":h+1===a?"is-active":""}"></span>`).join(""),i=je(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"";return`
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
  `}function St(e){if(!e)return"";let t=Tt(e),s=$t(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=je(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",h=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,y=h?`
      <div class="test-step-list">
        ${h.map(u=>{let d=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",w=u.status==="Succeeded"?"\u2713":u.status==="Running"?"\u27F3":u.status==="Failed"?"\u2715":"\u25CB",m="";if(u.actualDurationMs)m=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` \xB7 exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let S=u.estimatedDurationMs?` / \u9884\u8BA1 ~${be(u.estimatedDurationMs)}`:"";m=`<span data-live-since="${n(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${n(S)}">\u8FDB\u884C\u4E2D${n(S)}</span>`}else u.estimatedDurationMs?m=`\u9884\u8BA1 ~${be(u.estimatedDurationMs)}`:m=u.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${d}" title="${n(u.command)}">
              <span>${w} [${u.index}] <strong>${n(u.shortLabel)}</strong> <span class="text-faint mono">${n(u.command)}</span></span>
              <span class="test-progress-meta">${m}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((u,d)=>`
            <div class="test-step-item ${u.succeeded?"is-pass":"is-fail"}">
              <span>${u.succeeded?"\u2713":"\u2715"} [${d+1}] ${n(u.command)}</span>
              <span class="test-progress-meta">exit=${u.exitCode} \xB7 ${(u.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",b=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${be(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${n(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${n(e.runId)}${i?` \xB7 ${n(i)}`:""}${n(b)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${n(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${n(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${s.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${c}" style="width:${s.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${y}
      </div>
    </div>
  `}var at=null,wt=new Map,Ye=new Set;function Et(){at=null}function Bt(e,t,s,a){let{detail:r,sessionOpenHint:i}=e,o=r.task,c=document.getElementById("detailBody"),h=document.getElementById("detailId");h.textContent=`#${o.id}`,h.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,h.onclick=()=>st(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let y=document.getElementById("detailStatus");if(y.textContent=de[o.status]||o.status,y.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(at===o.id&&!!c.querySelector("#detailSlotTop"))){at=o.id,c.innerHTML=`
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
    `;let m=wt.get(o.id);if(m){let S=document.getElementById("commitInspectArea");S&&(S.innerHTML=Ct(m))}Yt(o.id,t,s)}let u=c.scrollTop,d=document.getElementById("detailMsgList"),w=d.scrollTop;xt(e,t,s,a,i),c.scrollTop=u,d.scrollTop=w,document.getElementById("detailDrawer").classList.remove("hidden")}function xt(e,t,s,a,r){let{detail:i,liveSessionState:o,waiterConnected:c,collabWaiterConnected:h,mergeWaiterConnected:y,pendingMergeRetry:b,isStaleSession:u}=e,d=i.task,w=[];["Done","Cancelled"].includes(d.status)||w.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&w.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Waiting"&&w.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&w.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&w.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&w.push(`<button type="button" class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&w.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>'),(d.status==="Failed"||d.status==="Cancelled")&&w.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),w.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let m=(i.subtasks?.length||0)>0;d.isArchived?(w.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),m&&w.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${i.subtasks.length})</button>`)):(w.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),m&&w.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${i.subtasks.length})</button>`));let S=[];d.isArchived&&S.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Ie(d.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),b&&S.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let $=a.schedules.filter(g=>g.hasOverlapWarning&&g.lastTaskId===d.id);for(let g of $)S.push(`<div class="banner banner-err">\u26A0 ${n(g.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${g.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);u&&S.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u3002</div>'),i.unreadMessageCount>0&&!h&&S.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${i.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let E=a.activeMerge&&a.activeMerge.taskId===d.id?a.activeMerge:null,M=d.status==="MergeQueued"||E?Mt(E,a.mergeQueueEntry):"",O=St(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${w.join("")}</div>
    ${S.join("")}
    ${M}
    ${O}
  `;let N=i.tags?.length?i.tags.map(g=>`<span class="tag tag-custom" style="border-color:${n(g.color)};color:${n(g.color)};">${n(g.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',I=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">\u2191 #${i.parentTask.id} [${n(de[i.parentTask.status]||i.parentTask.status)}] ${n(i.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',q=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(g=>`#${g}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(Je(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${h?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${n(d.waitReason)}`:""}
      </div>
    `:"",l=d.scheduledTaskId?a.schedules.find(g=>g.id===d.scheduledTaskId):null,f=d.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(l?`${l.name} (#${l.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span></div>`:"",T=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${y?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",C=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),_=C.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${C.length} \u4E2A\u4F1A\u8BDD\uFF1A${C.map(g=>`<code>${n(g)}</code>`).join("\u3001")}</div>`:"",U=zt(i.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${N}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${I}</div>
        ${f}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(d.adapterName)} / <strong>${n(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${T}
        ${q}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(d.sessionTitle||"-")}${o?` [${n(o)}]`:""}<br/>
          ${r?`${n(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${_}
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
    ${U}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${i.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(i.messages||[]).some(g=>!g.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(i.messages||[]).length>0?i.messages.map(g=>{let v=g.senderRole==="User"?"\u7528\u6237":g.fromTaskId?`\u5DE5\u5355 #${g.fromTaskId}`:g.senderRole,L=g.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':g.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${g.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(v)}</strong> \xB7 <span class="tag">${n(vt[g.kind]||g.kind)}</span> ${L}</span>
              <span class="text-muted">${Ie(g.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(g.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let ne=new Map(a.allTasksById);for(let g of i.subtasks||[])ne.set(g.id,g);let z=(i.subtasks||[]).filter(g=>!g.isArchived),Y=(i.subtasks||[]).filter(g=>g.isArchived),ye=i.subtaskProgress||Ne(i.subtasks||[]),ue=We(ye,"detail"),ie=g=>{if(g.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let v=Ke(g,ne),L=v.hasInternalDeps&&v.waveCount>1,D=new Map;for(let V of v.nodes)D.set(V.waveIndex,(D.get(V.waveIndex)||0)+1);let B=-1,A=[];v.hasCycle&&A.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let V of v.nodes){if(L&&V.waveIndex!==B){B=V.waveIndex;let j=D.get(V.waveIndex)||1,oe=V.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${V.waveIndex+1} \u6279${j>1?` \xB7 \u53EF\u5E76\u884C \xD7${j}`:""}`;A.push(`<div class="wave-group-head"><span class="wave-pill">${n(oe)}</span></div>`)}let ee=V.task,he=[...V.inSiblingDeps.map(j=>It(j,ne,!1)),...V.externalDeps.map(j=>It(j,ne,!0))].join("");A.push(`
        <div class="subtask-row" data-jump-task="${ee.id}">
          <span class="task-key task-key-sm">#${ee.id}</span>
          <span class="status-badge st-${n(ee.status)}">${n(de[ee.status]||ee.status)}</span>
          <span style="flex:1;min-width:120px;">${n(ee.title)}</span>
          ${he}
          ${ee.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(ee.mergedCommitHash))}</span>`:""}
          ${!ee.mergedCommitHash&&ee.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(ee.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return A.join("")},F=Ye.has(d.id),Z=Y.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${Y.length})</span>
        <span>${F?"\u25BE":"\u25B8"}</span>
      </button>
      ${F?`<div class="stack-sm">${ie(Y)}</div>`:""}
    `:"",P=i.prerequisites.length?i.prerequisites.map(g=>`
        <div class="subtask-row" data-jump-task="${g.taskId}">
          <span class="task-key task-key-sm">#${g.taskId}</span>
          <span class="status-badge st-${n(g.status)}">${n(de[g.status]||g.status)}</span>
          <span>${n(g.title)}</span>
          ${g.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(g.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Q=i.dependents.length?i.dependents.map(g=>`<button type="button" class="link-chip" data-jump-task="${g.id}">#${g.id} ${n(g.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${z.length}${Y.length>0?` \xB7 \u5DF2\u5F52\u6863 ${Y.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ue}
      <div class="stack-sm">${ie(z)}</div>
      ${Z}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${P}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Q}</div>
    </div>
  `;let R=d.status!=="Done"&&d.status!=="Cancelled",H=document.getElementById("detailSlotCancel");R&&!H.querySelector("#actCancel")?H.innerHTML=`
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
    `:R||(H.innerHTML="");let K=i.events.slice().reverse().map(g=>`
    <div class="event-item">
      <div class="event-time">${Ie(g.createdAtUtc)} \xB7 ${n(g.kind)}</div>
      <div>${n(g.message)}</div>
      ${g.detail?`<pre class="event-detail">${n(g.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${i.events.length} \u6761\uFF09</h3>
      <div>${K}</div>
    </div>
  `,Xt(d,r,t,s,e,a)}function It(e,t,s){let a=t.get(e);if(!a)return`<span class="dep-pill ${s?"dep-pill-ext":""}" data-dep-jump="${e}">${s?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${n(`#${a.id} [${de[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function zt(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(o=>{let c=new Date(o.startedAtUtc).getTime(),h=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(h-c)/1e3)}}),a=s.reduce((o,c)=>o+c.sec,0)||1,r=s.map(({span:o,sec:c})=>{let h=c/a*100,y=Fe[o.status]||"#64748b",b=`${de[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${Te(c)}`;return`<div style="width:${h.toFixed(2)}%;background:${y};height:100%;" title="${n(b)}"></div>`}).join(""),i=s.map(({span:o,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Fe[o.status]||"#64748b"};margin-right:5px;"></i>${n(de[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${Ie(o.startedAtUtc)} \u2192 ${o.endedAtUtc?Ie(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Te(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Te(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Ct(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(a.shortHash)}</span>
          <span>${n(a.subject)}</span>
          <span class="text-muted">${n(a.author)} \xB7 ${Ie(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Yt(e,t,s){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let i=document.getElementById("commitInspectArea");i.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);wt.set(e,o),i.innerHTML=Ct(o)}catch(o){i.innerHTML=`<div class="banner banner-err">${n(o.message)}</div>`}})()});let r=document.getElementById("sendMsgForm");r&&(r.onsubmit=i=>{i.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,c=document.getElementById("msgContent"),h=c.value.trim();if(!h)return;await t.sendMessage(e,h,o),c.value="",x("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await s.onRefresh()}catch(o){x(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function Xt(e,t,s,a,r,i){let o=(u,d)=>{let w=document.getElementById(u);w&&(w.onclick=()=>{d().catch(m=>x(m.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e));let h=document.getElementById("actCreateSub");h&&(h.onclick=()=>a.onCreateSubtask(e.id));let y=document.getElementById("copySessionBtn");y&&(y.onclick=()=>st(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let b=document.getElementById("toggleArchivedSubsBtn");b&&(b.onclick=()=>{Ye.has(e.id)?Ye.delete(e.id):Ye.add(e.id),xt(r,s,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(u=>{u.onclick=()=>a.onSelectTask(Number(u.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(u=>{u.onclick=d=>{d.stopPropagation(),a.onSelectTask(Number(u.dataset.depJump))}}),o("actPublish",async()=>{await s.publishTask(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),x(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),x(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actArchive",async()=>{let u=await s.archiveTask(e.id,!0,!1);x(u.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let u=await s.archiveTask(e.id,!0,!0);x(u.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let u=await s.archiveTask(e.id,!1,!1);x(u.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let u=await s.archiveTask(e.id,!1,!0);x(u.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let u=document.getElementById("cancelPolicy").value,d=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,u,d),x(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),x("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}var Pt=null;function Lt(){Pt===null&&(Pt=window.setInterval(Xe,1e3))}function Xe(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let s=t.dataset.liveSince;if(!s)return;let a=new Date(s).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let h=c/1e3,y=Math.max(0,h-r);r>h*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Te(h)})${o}`):y>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u7EA6\u5269 ${Te(y)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${i}${Te(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let s=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!s||a<=0||i<=0)return;let o=new Date(s).getTime();if(!Number.isFinite(o))return;let c=Math.min(.95,Math.max(.08,(e-o)/a)),h=Math.min(97,Math.max(4,Math.round(r+i*c)));t.style.width=`${h}%`})}function Ht(e,t){let s=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),r=document.getElementById("maintModelList"),i=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),h=document.getElementById("maintModelDesc"),y=document.getElementById("maintWorktreeList"),b=document.getElementById("scanWorktreesBtn"),u=document.getElementById("cleanAllWorktreesBtn"),d=document.getElementById("cleanDeleteBranches"),w=null,m=[],S=()=>{if(!w)return;let M=a.value||w.config.defaultAdapter||"antigravity",O=w.modelsByAdapter?.[M]||[];r.innerHTML=O.length>0?O.map(N=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(N.displayName)}</strong>
              <span class="tag mono">${n(N.modelId)}</span>
              <span class="tag">${n(N.source)}</span>
              ${N.description?`<span class="task-id">${n(N.description)}</span>`:""}
            </div>
            ${N.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(N.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',r.querySelectorAll("[data-del-model]").forEach(N=>{N.onclick=()=>{let I=N.dataset.delModel;(async()=>{try{await e.deleteModel(M,I),x(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${I}`),await t()}catch(q){x(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}})()}})},$=()=>{if(m.length===0){y.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}y.innerHTML=m.map((M,O)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(M.worktreePath)}</div>
          <div class="task-id">${n(M.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(M.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${O}">\u6E05\u7406</button>
      </div>
    `).join(""),y.querySelectorAll("[data-clean-idx]").forEach(M=>{M.onclick=()=>{let O=m[Number(M.dataset.cleanIdx)];O&&(async()=>{try{let N=await e.cleanupOrphanWorktrees([O.worktreePath],d.checked);x(`\u5DF2\u6E05\u7406 ${N.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await E()}catch(N){x(`\u6E05\u7406\u5931\u8D25\uFF1A${N.message}`)}})()}})},E=async()=>{y.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{m=await e.listOrphanWorktrees(),$()}catch(M){y.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(M.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),a.onchange=S,b.onclick=()=>{E()},u.onclick=()=>{(async()=>{try{let M=await e.cleanupOrphanWorktrees([],d.checked);x(`\u5171\u6E05\u7406 ${M.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await E()}catch(M){x(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${M.message}`)}})()},i.addEventListener("submit",M=>{M.preventDefault(),(async()=>{try{let O=a.value||w?.config.defaultAdapter||"antigravity";await e.saveModel(O,o.value.trim(),c.value.trim(),h.value.trim()),i.reset(),x("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(O){x(`\u4FDD\u5B58\u5931\u8D25\uFF1A${O.message}`)}})()}),{open(M){w=M,a.innerHTML=M.adapters.map(O=>`<option value="${n(O.name)}" ${O.name===M.config.defaultAdapter?"selected":""}>${n(O.name)}</option>`).join(""),S(),s.classList.remove("hidden"),E()},refresh(M){w=M,s.classList.contains("hidden")||S()}}}function At(e,t){let s=t.getBoundingClientRect();e.style.top=`${Math.round(s.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,r=s.right-a;r>=10&&r+a<=window.innerWidth-10?(e.style.left=`${Math.round(r)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function ot(e,t,s){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],c=r?.running||[],h=r?.queued||[],y=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,b=i?c.find(E=>E.taskId===i.taskId&&E.kind==="MergeVerify"):void 0,u=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${n(i.taskTitle)}</strong></span>
         </div>
         ${ze(i,void 0,b)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',d=o.length>0?o.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${E.queuePosition}</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${n(E.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${E.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${E.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${E.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${be(E.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${E.priority}</span>
          </div>
        </div>
      `).join(""):"",w=c.length>0?c.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${E.taskId}</span> <strong>${n(E.taskTitle)}</strong></span>
          </div>
          ${Ue(E,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',m=h.length>0?h.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${E.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${n(E.taskTitle)}</span>
            <span class="test-progress-meta">${E.estimatedRemainingMs?`\u7EA6\u7B49 ~${be(E.estimatedRemainingMs)}`:n(E.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",S=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${c.length}/${y}</span>
    </div>
    ${S}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${u}
        ${d?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${d}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${c.length}/${y} \xB7 \u961F ${h.length}</span>
        </div>
        ${w}
        ${m?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${h.length}\uFF09</div>${m}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(E=>{E.onclick=()=>{e.classList.add("hidden"),s.onSelectTask(Number(E.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&a?.mergeLockTaskId){let E=a.mergeLockTaskId;$.onclick=()=>{window.confirm(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${E} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`)&&s.onUpdateRuntime(void 0,void 0,void 0,void 0,!0)}}}function it(e,t,s){let{snapshot:a,adapters:r,testQueue:i}=t,o=a.maxConcurrency,c=i?.maxConcurrentTestRuns??a.maxConcurrentTestRuns??1,h=Math.max(1,a.totalLogicalProcessors??16),y=a.testMaxCpuCores??0,b=y>0&&y<h?`${y}/${h}`:`\u4E0D\u9650(${h})`,u=r.map(d=>`
    <span class="tag ${d.isAvailable?"tag-hash":"tag-warn"}" title="${n(d.statusSummary)}">
      ${n(d.name)}: ${d.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
        <span class="stepper-val">${c}</span>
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
        <span class="stepper-val">${b}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div class="text-muted" style="margin-bottom:5px;">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</div>
      <div class="card-meta">${u}</div>
    </div>
  `,e.querySelector("#resDecConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.max(1,o-1))},e.querySelector("#resIncConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.min(32,o+1))},e.querySelector("#resDecTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.max(1,c-1))},e.querySelector("#resIncTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.min(16,c+1))},e.querySelector("#resDecCores").onclick=()=>{if(h<=1)return;let d=y<=0||y>=h?h-1:Math.max(1,y-1);s.onUpdateRuntime(void 0,void 0,void 0,d)},e.querySelector("#resIncCores").onclick=()=>{if(y<=0||y>=h)return;let d=y+1>=h?0:y+1;s.onUpdateRuntime(void 0,void 0,void 0,d)}}function Rt(e,t,s){let a=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),h=document.getElementById("schKind"),y=document.getElementById("schIntervalWrap"),b=document.getElementById("schCronWrap"),u=document.getElementById("schIntervalMinutes"),d=document.getElementById("schCronExpr"),w=document.getElementById("schCronPreset"),m=document.getElementById("schTitleTemplate"),S=document.getElementById("schDesc"),$=document.getElementById("schPriority"),E=document.getElementById("schMode"),M=document.getElementById("schAutoMerge"),O=document.getElementById("schAdapter"),N=document.getElementById("schModel"),I=document.getElementById("schPreset"),q=document.getElementById("schTagPicker"),l=document.getElementById("schEnabled"),f=document.getElementById("schPublish"),T=null,C=null,_=new Set,U=()=>{let F=h.value==="Cron";y.classList.toggle("hidden",F),b.classList.toggle("hidden",!F)},ne=(F,Z)=>{if(!T)return;let P=T.modelsByAdapter?.[F]||[],Q=P.map(R=>`<option value="${n(R.modelId)}">${n(R.displayName)} (${n(R.modelId)})</option>`);Z&&!P.some(R=>R.modelId===Z)&&Q.unshift(`<option value="${n(Z)}">${n(Z)}</option>`),N.innerHTML=Q.join("")||'<option value="pro">pro</option>',Z?N.value=Z:T.config.defaultModel&&P.some(R=>R.modelId===T.config.defaultModel)&&(N.value=T.config.defaultModel)},z=(F,Z,P)=>{if(!T)return;let Q=[...new Set([T.config.defaultAdapter,...T.adapters.map(g=>g.name)])];O.innerHTML=Q.map(g=>`<option value="${n(g)}">${n(g)}</option>`).join("");let R=F||T.config.defaultAdapter||"antigravity";O.value=R,ne(R,Z);let H=[...new Set(["default",...T.config.verifyPresets||[],"skip"])];I.innerHTML=H.map(g=>`<option value="${n(g)}">${g==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":g==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(g)}</option>`).join(""),I.value=P||"default";let K=Le(T.snapshot.tags||[]);if(K.length===0){q.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}q.innerHTML=K.map(({tag:g,depth:v})=>`
      <label class="picker-row" style="padding-left:${v*14+4}px;">
        <input type="checkbox" data-sch-tag="${g.id}" ${_.has(g.id)?"checked":""} />
        <span class="color-dot" style="background:${n(g.color)};"></span>
        <span class="picker-text">${n(g.name)}</span>
      </label>
    `).join(""),q.querySelectorAll("[data-sch-tag]").forEach(g=>{g.onchange=()=>{let v=Number(g.dataset.schTag);g.checked?_.add(v):_.delete(v)}})},Y=()=>{C=null,_=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),h.value="Interval",u.value="60",d.value="0 9 * * *",w.value="",$.value="50",E.value="AutoImplement",M.value=T?.config.autoMergeByDefault===!1?"false":"true",l.checked=!0,f.checked=!0,U(),z()},ye=F=>{C=F.id,_=new Set(F.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${F.id}\uFF1A${F.name}`,c.value=F.name,h.value=F.scheduleKind,u.value=String(F.intervalMinutes||60),d.value=F.cronExpression||"0 9 * * *",w.value="",m.value=F.taskTitleTemplate,S.value=F.taskDescription||"",$.value=String(F.priority),E.value=F.executionMode,M.value=F.autoMerge?"true":"false",l.checked=F.enabled,f.checked=F.publishImmediately,U(),z(F.adapterName,F.model,F.verifyPreset)},ue=F=>{if(F.scheduleKind==="Cron")return`Cron: ${F.cronExpression||"-"}`;let Z=F.intervalMinutes;return Z%1440===0?`\u6BCF ${Z/1440} \u5929`:Z%60===0?`\u6BCF ${Z/60} \u5C0F\u65F6`:`\u6BCF ${Z} \u5206\u949F`},ie=()=>{if(!T)return;let F=T.snapshot.scheduledTasks||[];if(F.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}r.innerHTML=F.map(P=>{let Q=P.lastTaskStatus?de[P.lastTaskStatus]||P.lastTaskStatus:"\u5DF2\u79FB\u9664",R=!!(P.lastTaskId&&P.lastTaskStatus&&!["Done","Cancelled"].includes(P.lastTaskStatus)),H=P.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${P.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${P.lastTaskId} [${n(Q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',K=P.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(P.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${P.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${P.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${P.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${P.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"";return`
        <div class="schedule-card ${P.hasOverlapWarning?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(P.name)}</strong>
              <span class="tag ${P.enabled?"tag-hash":""}">${P.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(ue(P))}</span>
              ${R?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${P.id} \xB7 \u7D2F\u8BA1 ${P.triggerCount} \u6B21</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u5DE5\u5355\u6807\u9898\uFF1A${n(P.taskTitleTemplate)} \xB7 ${n(P.model)} \xB7 P${P.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${P.enabled?n(Ie(P.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${P.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${n(Ie(P.lastTriggeredAtUtc))}`:""}
          </div>
          <div class="action-bar" style="justify-content:space-between;">
            <div>${H}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${P.id}" data-next-enabled="${P.enabled?"false":"true"}">${P.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${P.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${P.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${P.id}">\u5220\u9664</button>
            </div>
          </div>
          ${K}
        </div>
      `}).join("");let Z=new Map(F.map(P=>[P.id,P]));r.querySelectorAll("[data-jump-sch-task]").forEach(P=>{P.onclick=()=>{a.classList.add("hidden"),s(Number(P.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(P=>{P.onclick=()=>{let Q=Number(P.dataset.toggleSch),R=P.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(Q,R),x(R?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(H){x(`\u5207\u6362\u5931\u8D25\uFF1A${H.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(P=>{P.onclick=()=>{let Q=Number(P.dataset.triggerSch);(async()=>{try{let R=await e.triggerScheduleNow(Q);x(R.message||(R.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(R){x(`\u89E6\u53D1\u5931\u8D25\uFF1A${R.message}`)}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(P=>{P.onclick=()=>{let Q=Number(P.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(Q),x("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(R){x(`\u6D88\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(P=>{P.onclick=()=>{let Q=Z.get(Number(P.dataset.editSch));Q&&ye(Q)}}),r.querySelectorAll("[data-del-sch]").forEach(P=>{P.onclick=()=>{let Q=Number(P.dataset.delSch);(async()=>{try{await e.deleteSchedule(Q),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),C===Q&&Y(),await t()}catch(R){x(`\u5220\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}})};return h.onchange=U,O.onchange=()=>ne(O.value),w.onchange=()=>{w.value&&(d.value=w.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>Y(),i.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let Z={name:c.value.trim(),enabled:l.checked,scheduleKind:h.value,intervalMinutes:Number(u.value)||60,cronExpression:h.value==="Cron"?d.value.trim():null,taskTitleTemplate:m.value.trim(),taskDescription:S.value.trim(),priority:Number($.value)||50,executionMode:E.value,autoMerge:M.value==="true",adapterName:O.value,model:N.value,verifyPreset:I.value,tagIds:[..._],publishImmediately:f.checked};C!==null?(await e.updateSchedule(C,Z),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(Z),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),Y(),await t()}catch(Z){x(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${Z.message}`)}})()}),{open(F){T=F,Y(),ie(),a.classList.remove("hidden")},refresh(F){T=F,a.classList.contains("hidden")||ie()}}}function Dt(e,t){let s=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),c=document.getElementById("tagParent"),h=document.getElementById("tagColor"),y=document.getElementById("tagDesc"),b=document.getElementById("tagDefaultModel"),u=document.getElementById("tagDefaultPreset"),d=document.getElementById("tagPromptHint"),w=document.getElementById("tagSortOrder"),m=document.getElementById("tagDeletePolicy"),S=null,$=null,E=I=>{if(!S)return;let q=Le(S.snapshot.tags||[]);c.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...q.filter(C=>C.tag.id!==I).map(C=>`<option value="${C.tag.id}">${"\u3000".repeat(C.depth)}${n(C.tag.name)}</option>`)].join("");let l=S.config.defaultAdapter||"antigravity",f=S.modelsByAdapter?.[l]||[];b.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...f.map(C=>`<option value="${n(C.modelId)}">${n(C.displayName)} (${n(C.modelId)})</option>`)].join("");let T=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...T.map(C=>`<option value="${n(C)}">${C==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":C==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(C)}</option>`)].join("")},M=(I=null)=>{$=null,i.textContent=I?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${I}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),h.value="#4f8cff",w.value="0",E(null),c.value=I?String(I):""},O=I=>{$=I.id,i.textContent=`\u7F16\u8F91\u6807\u7B7E #${I.id}\uFF1A${I.name}`,E(I.id),o.value=I.name,c.value=I.parentId?String(I.parentId):"",h.value=I.color||"#4f8cff",y.value=I.description||"",b.value=I.defaultModel||"",u.value=I.defaultVerifyPreset||"",d.value=I.promptHint||"",w.value=String(I.sortOrder||0)},N=()=>{if(!S)return;let I=Le(S.snapshot.tags||[]);if(I.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=I.map(({tag:l,depth:f})=>`
      <div class="tag-tree-row" style="padding-left:${f*16+8}px;">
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
    `).join("");let q=new Map((S.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>M(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let f=q.get(Number(l.dataset.editTag));f&&O(f)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let f=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(f,m.value),x("\u6807\u7B7E\u5DF2\u79FB\u9664"),$===f&&M(),await t()}catch(T){x(`\u5220\u9664\u5931\u8D25\uFF1A${T.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>M(),r.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let q=c.value?Number(c.value):null,l={name:o.value.trim(),color:h.value||"#4f8cff",description:y.value.trim(),sortOrder:Number(w.value)||0};$!==null?(q!==null?l.parentId=q:l.clearParentId=!0,b.value?l.defaultModel=b.value:l.clearDefaultModel=!0,u.value?l.defaultVerifyPreset=u.value:l.clearDefaultVerifyPreset=!0,d.value.trim()?l.promptHint=d.value.trim():l.clearPromptHint=!0,await e.updateTag($,l),x("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(q!==null&&(l.parentId=q),b.value&&(l.defaultModel=b.value),u.value&&(l.defaultVerifyPreset=u.value),d.value.trim()&&(l.promptHint=d.value.trim()),await e.createTag(l),x("\u6807\u7B7E\u5DF2\u521B\u5EFA")),M(),await t()}catch(q){x(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${q.message}`)}})()}),{open(I){S=I,M(),N(),s.classList.remove("hidden")},refresh(I){S=I,s.classList.contains("hidden")||N()}}}function Ft(e,t){let s=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),o=document.getElementById("inDesc"),c=document.getElementById("inPriority"),h=document.getElementById("inMode"),y=document.getElementById("inAutoMerge"),b=document.getElementById("inParentTask"),u=document.getElementById("inAdapter"),d=document.getElementById("inModelSelect"),w=document.getElementById("customModelWrap"),m=document.getElementById("inCustomModel"),S=document.getElementById("inSaveCustomModel"),$=document.getElementById("inPreset"),E=document.getElementById("publishFieldWrap"),M=document.getElementById("inPublish"),O=document.getElementById("tagPicker"),N=document.getElementById("depSearchInput"),I=document.getElementById("depShowDone"),q=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),f=document.getElementById("submitTaskBtn"),T=null,C=null,_=new Set,U=new Set,ne=!1,z=!1,Y=(R,H)=>{if(!T)return;let K=T.modelsByAdapter?.[R]||[],g=K.some(L=>L.modelId.toLowerCase()===H.toLowerCase()),v=K.map(L=>`<option value="${n(L.modelId)}">${n(L.displayName)} (${n(L.modelId)})</option>`).join("");if(d.innerHTML=`${v}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,g){let L=K.find(D=>D.modelId.toLowerCase()===H.toLowerCase());d.value=L.modelId,w.classList.add("hidden"),m.value=""}else H?(d.value="__custom__",w.classList.remove("hidden"),m.value=H):K.length>0&&(d.value=K[0].modelId,w.classList.add("hidden"))},ye=()=>{if(!T)return;let R=Le(T.snapshot.tags||[]);if(R.length===0){O.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}O.innerHTML=R.map(({tag:H,depth:K})=>{let g=U.has(H.id)?"checked":"",v=[H.defaultModel?`\u6A21\u578B:${H.defaultModel}`:"",H.defaultVerifyPreset?`\u9A8C\u8BC1:${H.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${K*14+4}px;">
          <input type="checkbox" value="${H.id}" ${g} />
          <span class="color-dot" style="background:${n(H.color)};"></span>
          <span>${n(H.name)}</span>
          ${v?`<span class="task-id">(${n(v)})</span>`:""}
        </label>
      `}).join(""),O.querySelectorAll('input[type="checkbox"]').forEach(H=>{H.onchange=()=>{let K=Number(H.value);H.checked?U.add(K):U.delete(K),!C&&T&&ue(T.snapshot.tags)}})},ue=R=>{let H=new Map(R.map(v=>[v.id,v])),K=null,g=null;for(let v of U){let L=v,D=new Set;for(;L&&!D.has(L);){D.add(L);let B=H.get(L);if(!B)break;!K&&B.defaultModel&&(K=B.defaultModel),!g&&B.defaultVerifyPreset&&(g=B.defaultVerifyPreset),L=B.parentId}}!ne&&K&&Y(u.value,K),!z&&g&&($.value=g)},ie=()=>{if(!T)return;let R=T.snapshot.tasks,H=new Map((T.snapshot.tags||[]).map(B=>[B.id,B])),K=new Map(R.map(B=>[B.id,B])),g=N.value.trim().toLowerCase(),v=I.checked,L=C?.id??-1;_.size===0?q.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(q.innerHTML=[..._].map(B=>{let A=K.get(B),V=A?`#${A.id} ${A.title}`:`#${B}`;return`<span class="chip">#${B} ${n(A?A.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${B}" title="${n(V)}">\xD7</button></span>`}).join(""),q.querySelectorAll("[data-remove-dep]").forEach(B=>{B.onclick=()=>{_.delete(Number(B.dataset.removeDep)),ie()}}));let D=R.filter(B=>B.id!==L&&B.status!=="Cancelled").filter(B=>v||B.status!=="Done"||_.has(B.id)).filter(B=>{if(!g)return!0;let A=g.startsWith("#")?g.slice(1):g,V=(B.tagIds||[]).map(ee=>H.get(ee)?.name||"").join(" ").toLowerCase();return String(B.id).includes(A)||B.title.toLowerCase().includes(g)||(de[B.status]||B.status).toLowerCase().includes(g)||V.includes(g)}).sort((B,A)=>{let V=B.status==="Done"?1:0,ee=A.status==="Done"?1:0;return V!==ee?V-ee:A.id-B.id});l.innerHTML=D.length>0?D.slice(0,80).map(B=>{let A=_.has(B.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${B.id}" ${A} />
              <span class="status-badge st-${n(B.status)}">${n(de[B.status]||B.status)}</span>
              <span class="task-key task-key-sm">#${B.id}</span>
              <span class="picker-text">${n(B.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(B=>{B.onchange=()=>{let A=Number(B.value);B.checked?_.add(A):_.delete(A),ie()}})};u.onchange=()=>{let R=d.value==="__custom__"?m.value.trim():d.value;Y(u.value,R)},d.onchange=()=>{ne=!0,d.value==="__custom__"?(w.classList.remove("hidden"),m.focus()):w.classList.add("hidden")},$.onchange=()=>{z=!0},N.oninput=ie,I.onchange=ie;let F=(R,H,K,g,v,L)=>{T=R,u.innerHTML=R.adapters.map(A=>`<option value="${n(A.name)}">${n(A.name)} (${A.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),u.value=g;let D=[...new Set(["default",...R.config.verifyPresets||[],"skip"])];$.innerHTML=D.map(A=>`<option value="${n(A)}">${A==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":A==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(A)}</option>`).join(""),$.value=D.includes(L)?L:"default";let B=R.snapshot.tasks.filter(A=>A.id!==H&&A.status!=="Cancelled");b.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...B.map(A=>`<option value="${A.id}">#${A.id} [${n(de[A.status]||A.status)}] ${n(A.title)}</option>`)].join(""),b.value=K?String(K):"",Y(g,v),N.value="",I.checked=!1,S.checked=!1,ye(),ie()},Z=(R,H=null)=>{C=null,ne=!1,z=!1,_=new Set,U=new Set,a.textContent=H?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${H}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",f.textContent="\u521B\u5EFA\u5DE5\u5355",E.classList.remove("hidden"),r.reset(),c.value="50",h.value="AutoImplement",y.value=R.config.autoMergeByDefault?"true":"false",M.checked=!0,F(R,null,H,R.config.defaultAdapter||"antigravity",R.config.defaultModel||"pro","default"),s.classList.remove("hidden"),i.focus()},P=(R,H)=>{C=H,ne=!0,z=!0,_=new Set(H.dependencyIds||[]),U=new Set(H.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${H.id}`,f.textContent="\u4FDD\u5B58\u4FEE\u6539",E.classList.add("hidden"),i.value=H.title,o.value=H.description,c.value=String(H.priority),h.value=H.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",y.value=H.autoMerge?"true":"false",F(R,H.id,H.parentTaskId??null,H.adapterName,H.model,H.verifyPreset),s.classList.remove("hidden")},Q=()=>{s.classList.add("hidden"),C=null};return document.getElementById("closeTaskModalBtn").onclick=Q,document.getElementById("cancelTaskModalBtn").onclick=Q,r.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let H=u.value,K=d.value==="__custom__",g=K?m.value.trim():d.value;if(!g){x("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}K&&S.checked&&await e.saveModel(H,g,g,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let v=b.value,L=v?Number(v):void 0,D={title:i.value.trim(),description:o.value.trim(),priority:Number(c.value),executionMode:h.value,autoMerge:y.value==="true",adapterName:H,model:g,verifyPreset:$.value,dependencyIds:[..._],tagIds:[...U]};if(C)L?D.parentTaskId=L:D.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(C.status)||delete D.dependencyIds,await e.updateTask(C.id,D),x(`\u5DE5\u5355 #${C.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{L&&(D.parentTaskId=L),D.publishImmediately=M.checked;let B=await e.createTask(D);x(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${B.id}`)}Q(),await t()}catch(H){x(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}})()}),{openCreate:Z,openEdit:P,close:Q}}function Wt(e,t,s,a,r){let{snapshot:i,mergeQueue:o}=s,c=new Map(i.tags.map(f=>[f.id,f])),h=new Map((i.scheduledTasks||[]).map(f=>[f.id,f])),y=new Map;for(let f of i.scheduledTasks||[])if(f.hasOverlapWarning&&f.lastTaskId){let T=y.get(f.lastTaskId)||[];T.push(f),y.set(f.lastTaskId,T)}let b=new Set(i.staleSessionTaskIds||[]),u=i.unreadMessageCounts||{},d=Gt(i.tasks,i.subtaskProgressByTaskId),w=bt(s.testQueue),m=kt(o),S=o?.active??null,$=S?.taskId??i.activeMergeTaskId??null,E=i.tasks.filter(f=>f.status==="Failed"||f.status==="PlanReady"||b.has(f.id)||y.has(f.id));t.innerHTML=[`<button class="tab-btn ${E.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${E.length})</button>`,...et.map(f=>{let T=i.tasks.filter(C=>f.statuses.includes(C.status)).length;return`<button class="tab-btn ${a.activeMobileTab===f.key?"active":""}" data-tab="${f.key}">${n(f.title)} (${T})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${i.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(f=>{f.onclick=()=>r.onMobileTabChange(f.dataset.tab||"attention")});let M={boardState:s,tagById:c,scheduleById:h,blockingSchedulesByTaskId:y,staleSet:b,unreadCounts:u,subtaskProgressMap:d,testRunByTaskMap:w,mergeEntryByTaskMap:m,activeMerge:S,activeMergeTaskId:$};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let f=Oe(E,"attention",M),T=f.map(C=>qe(C,M)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${f.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${T}</div>
      </section>
    `,Nt(e,r);return}e.innerHTML=et.map(f=>{let T=i.tasks.filter(z=>f.statuses.includes(z.status)),C=a.activeMobileTab!=="all"&&a.activeMobileTab!==f.key?"mobile-hidden":"";if(f.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${C}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${T.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let _="",U="";if(f.key==="active"){let z=Oe(T.filter(ie=>ie.status==="Planning"||ie.status==="Running"),"active",M),Y=Oe(T.filter(ie=>ie.status==="Waiting"),"waiting",M),ye=z.map(ie=>qe(ie,M)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ue=Y.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${Y.length}</span>
          </div>
          ${Y.map(ie=>qe(ie,M)).join("")}
        `:"";_=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${i.activeSlotCount}/${i.maxConcurrency}</span>
        </div>
        ${ye}
        ${ue}
      `}else if(f.key==="done"){let z=Oe(T.filter(F=>F.status==="Done"),"done",M),Y=Oe(T.filter(F=>F.status==="Cancelled"),"done",M),ye=z.map(F=>F.id);ye.length>0&&(U+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ye.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),U+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ue=z.map(F=>qe(F,M)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',ie=Y.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${Y.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?Y.map(F=>qe(F,M)).join(""):""}
        `:"";_=`${ue}${ie}`}else _=Oe(T,f.key,M).map(Y=>qe(Y,M)).join("")||`<div class="empty-col">${f.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${f.columnClass||""} ${C}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${f.dotColor};"></i>
            <span>${n(f.title)}</span>
            <span class="column-count">${T.length}</span>
          </span>
          <span class="column-actions">${U}</span>
        </div>
        <div class="column-list" data-col-scroll="${f.key}">${_}</div>
      </section>
    `}).join(""),Nt(e,r);let N=e.querySelector("#expandDoneColBtn");N&&(N.onclick=()=>r.onToggleDoneCollapsed());let I=e.querySelector("#collapseDoneColBtn");I&&(I.onclick=()=>r.onToggleDoneCollapsed());let q=e.querySelector("#toggleCancelledBtn");q&&(q.onclick=()=>r.onToggleCancelledExpanded());let l=e.querySelector("#bulkArchiveDoneBtn");l&&(l.onclick=()=>{let f=i.tasks.filter(T=>T.status==="Done"&&!T.isArchived).map(T=>T.id);f.length!==0&&window.confirm(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${f.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`)&&r.onBulkArchiveDone(f)})}function Oe(e,t,s){let a=[...e];if(t==="merge")return a.sort((i,o)=>{let c=s.activeMergeTaskId===i.id?0:1,h=s.activeMergeTaskId===o.id?0:1;if(c!==h)return c-h;let y=s.mergeEntryByTaskMap.get(i.id)?.queuePosition??9999,b=s.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return y-b||o.priority-i.priority||i.id-o.id}),a;if(t==="done")return a.sort((i,o)=>{let c=new Date(i.completedAtUtc||i.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-c||o.id-i.id}),a;if(t==="backlog"){let i=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,c)=>i(o.status)-i(c.status)||c.priority-o.priority||o.id-c.id),a}let r=i=>{let o=0;return i.status==="Failed"&&(o+=40),s.blockingSchedulesByTaskId.has(i.id)&&(o+=30),s.staleSet.has(i.id)&&(o+=25),s.boardState.snapshot.mergeLockTaskId===i.id&&(o+=20),i.status==="PlanReady"&&(o+=15),(s.unreadCounts[String(i.id)]||0)>0&&(o+=10),s.testRunByTaskMap.get(i.id)?.status==="Running"&&(o+=5),o};return a.sort((i,o)=>r(o)-r(i)||o.priority-i.priority||i.id-o.id),a}function Nt(e,t){e.querySelectorAll(".card").forEach(s=>{s.onclick=()=>t.onSelectTask(Number(s.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(s.dataset.taskId),s.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(s.dataset.taskId))}})}function Gt(e,t){let s=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&s.set(o,i)}return s}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Ne(i);o&&s.set(r,o)}return s}function qe(e,t){let s=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),r=t.unreadCounts[String(e.id)]||0,i=t.boardState.snapshot.mergeLockTaskId===e.id,o=t.testRunByTaskMap.get(e.id),c=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",h=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",y=[];e.status==="Failed"&&e.lastError?y.push(`<div class="card-excerpt card-excerpt-err" title="${n(e.lastError)}">${n(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&y.push(`<div class="card-excerpt card-excerpt-warn" title="${n(e.planSummary)}">${n(e.planSummary)}</div>`);let b=We(t.subtaskProgressMap.get(e.id),"card");if(b&&y.push(b),e.status==="MergeQueued"){let $=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,E=t.mergeEntryByTaskMap.get(e.id),M=ze($,E,o);M&&y.push(M)}else{let $=Ue(o,e.status);$&&y.push($)}let u=[];e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),r>0&&u.push(`<span class="tag tag-msg">\u2709 ${r} \u672A\u8BFB</span>`),i&&u.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>'),a&&u.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>');for(let $ of s)u.push(`<span class="tag tag-err" title="${n($.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${n($.name)}</span>`);if(e.status==="Waiting"){let $=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(E=>`#${E}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${$} \xB7 ${n(Je(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map($=>`#${$}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let d=(e.tagIds||[]).map($=>t.tagById.get($)).filter($=>!!$);for(let $ of d.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${n($.color)};color:${n($.color)};">${n($.name)}</span>`);d.length>2&&u.push(`<span class="tag">+${d.length-2}</span>`);let w=[];e.status==="Failed"&&w.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&w.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&w.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&w.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let m=w.length>0?`<div class="card-actions">${w.join("")}</div>`:"",S=s.length>0?"card-schedule-warn":"";return`
    <article class="card ${c} ${S}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${h}">#${e.id}</span>
        <span class="status-badge st-${n(e.status)}">${n(de[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${n(e.title)}">${n(e.title)}</div>
      ${y.join("")}
      <div class="card-footer">
        <div class="card-meta">${u.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${n(e.model)}">P${e.priority} \xB7 ${n(e.model)}</span>
      </div>
      ${m}
    </article>
  `}var rt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],lt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],dt=80,Re=new Set,Ee="full",Ot="",ge=0,Me=0,ct=0,_e=null;function Zt(e,t,s){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(s/108))),i=a/r,o=lt[lt.length-1];for(let b of lt)if(b>=i){o=b;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),h=Math.ceil(e/o)*o,y=[];for(let b=h;b<=t;b+=o){let u=(b-e)/a*100;u>=0&&u<=100&&y.push({ms:b,pct:u,label:Ve(b,c)})}return(y.length===0||y[0].pct>14)&&y.unshift({ms:e,pct:0,label:Ve(e,c)}),y[y.length-1].pct<86&&y.push({ms:t,pct:100,label:Ve(t,c)}),y}function qt(e,t,s,a){_e&&(_e.disconnect(),_e=null),e.className="timeline-page";let r=new Map(s.map(v=>[v.id,v])),i=new Date(t.windowStartUtc).getTime(),o=Math.max(i+6e4,new Date(t.windowEndUtc).getTime()),c=`${t.windowStartUtc}|${a.includeArchived}`;Ot!==c||Me<=ge||ge<i-6e4||Me>o+3e5?(Ot=c,ge=i,Me=o):Math.abs(Me-o)<3e4&&Math.abs(ge-i)<3e4&&(ge=i,Me=o);let h=t.excludedArchivedTaskCount??0,y=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':h>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${h} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",b=rt.map(v=>`
      <button type="button" class="legend-item legend-toggle ${Re.has(v.key)?"is-hidden":""}" data-series-toggle="${v.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${v.swatchClass}" style="border-top-color:${v.color};"></i>
        <span>${n(v.label)}</span>
      </button>
    `).join(""),u=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(v=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Fe[v]};"></i>
      ${n(de[v])}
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
      ${y}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${b}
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
      ${u}
    </div>
  `;let d=e.querySelector("#tlWorkspace"),w=e.querySelector("#tlChartBand"),m=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),$=e.querySelector("#tlTopAxisTrack"),E=e.querySelector("#tlTopTicks"),M=e.querySelector("#tlBottomTicks"),O=e.querySelector("#tlScroll"),N=e.querySelector("#tlRowsHost"),I=e.querySelector("#tlCrosshairLine"),q=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),f=Date.now(),T=t.concurrencySeries||[],C=T.map(v=>new Date(v.atUtc).getTime()),_=[],U=()=>$.getBoundingClientRect(),ne=()=>window.innerWidth<=640?60:44,z=()=>{let v=Math.max(240,$.clientWidth||640);_=Zt(ge,Me,v);let L=_.map((D,B)=>`<span class="tl-tick-label ${B===0&&D.pct<4?"is-first":B===_.length-1&&D.pct>96?"is-last":""}" style="left:${D.pct.toFixed(3)}%;">${n(D.label)}</span>`).join("");E.innerHTML=L,M.innerHTML=L},Y=()=>{if(Ee==="collapsed")return;let v=Math.max(240,Math.floor(S.clientWidth||$.clientWidth||640)),L=Ee==="mini"?64:154,D=10,A=Math.max(24,L-D-8),V=Math.max(1,Me-ge),ee=rt.filter(J=>!Re.has(J.key)),he=T.reduce((J,se)=>Math.max(J,se.activeExecutionCount,se.activeTestCount??0,se.queuedTestCount??0,se.waitingCount,se.mergeQueuedCount,se.planReadyCount),0),j=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,he+1,2),oe=J=>(J-ge)/V*v,me=J=>D+A-J/j*A;m.innerHTML=`<span>${j}</span>${Ee==="full"?`<span>${Math.round(j/2)}</span>`:""}<span>0</span>`;let X=A/j,ce=Math.min(3.2,Math.max(1.8,X*.22)),ve=D+2,p=D+A-1.5,k=new Map;for(let J of ee)k.set(J.key,new Array(T.length));for(let J=0;J<T.length;J++){let se=T[J],ke=new Map;for(let pe of ee){let $e=pe.pick(se),we=ke.get($e)||[];we.push(pe),ke.set($e,we)}for(let[pe,$e]of ke.entries()){let we=me(pe),Se=$e.length;for(let xe=0;xe<Se;xe++){let He=we;Se>1?He=pe===0?p-(Se-1-xe)*ce:we+(xe-(Se-1)/2)*ce:pe===0&&(He=p),k.get($e[xe].key)[J]=Math.max(ve,Math.min(p,He))}}}let W=J=>{if(T.length===0)return"";let se=k.get(J.key);if(!se||se.length===0)return"";let ke=`M ${oe(C[0]).toFixed(1)} ${se[0].toFixed(1)}`;for(let pe=1;pe<T.length;pe++){let $e=se[pe-1].toFixed(1),we=oe(C[pe]).toFixed(1),Se=se[pe].toFixed(1);ke+=` L ${we} ${$e} L ${we} ${Se}`}return ke},ae=()=>{if(T.length===0||Re.has("active"))return"";let J=`M ${oe(C[0]).toFixed(1)} ${me(T[0].activeExecutionCount).toFixed(1)}`;for(let $e=1;$e<T.length;$e++){let we=me(T[$e-1].activeExecutionCount).toFixed(1),Se=oe(C[$e]).toFixed(1),xe=me(T[$e].activeExecutionCount).toFixed(1);J+=` L ${Se} ${we} L ${Se} ${xe}`}let se=oe(C[T.length-1]).toFixed(1),ke=oe(C[0]).toFixed(1),pe=(D+A).toFixed(1);return`${J} L ${se} ${pe} L ${ke} ${pe} Z`},te=_.map(J=>{let se=J.pct/100*v;return`<line x1="${se.toFixed(1)}" y1="${D}" x2="${se.toFixed(1)}" y2="${(D+A).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),re=[0,Math.round(j/2),j].filter((J,se,ke)=>ke.indexOf(J)===se).map(J=>{let se=me(J);return`<line x1="0" y1="${se.toFixed(1)}" x2="${v}" y2="${se.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),le=me(t.maxConcurrency),Be=ae(),Pe=ee.map(J=>{let se=W(J);if(!se)return"";let ke=J.dashArray?` stroke-dasharray="${J.dashArray}"`:"";return`<path d="${se}" fill="none" stroke="${J.color}" stroke-width="${J.strokeWidth}"${ke} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${v}" height="${L}" viewBox="0 0 ${v} ${L}" class="concurrency-svg" preserveAspectRatio="none">
        ${re}
        ${te}
        <line x1="0" y1="${le.toFixed(1)}" x2="${v}" y2="${le.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Pe}
      </svg>
    `},ye=()=>{let v=t.tasks.length;if(v===0){N.style.paddingTop="0px",N.style.paddingBottom="0px",N.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let L=ne(),D=Math.max(1,Me-ge),B=v>dt,A=0,V=v;if(B){let j=O.clientHeight||480,oe=Math.ceil(j/L);A=Math.max(0,Math.floor(O.scrollTop/L)-8),V=Math.min(v,A+oe+16),N.style.paddingTop=`${A*L}px`,N.style.paddingBottom=`${Math.max(0,v-V)*L}px`}else N.style.paddingTop="0px",N.style.paddingBottom="0px";let ee=_.map(j=>`<span class="gantt-gridline" style="left:${j.pct.toFixed(3)}%;"></span>`).join(""),he=t.tasks.slice(A,V);N.innerHTML=he.map(j=>{let oe=j.tagIds.slice(0,1).map(ce=>{let ve=r.get(ce);return ve?`<span class="tag tag-custom" style="border-color:${n(ve.color)};color:${n(ve.color)};">${n(ve.name)}</span>`:""}).join(""),me=j.spans.map(ce=>{let ve=new Date(ce.startedAtUtc).getTime(),p=ce.endedAtUtc?new Date(ce.endedAtUtc).getTime():f;if(p<=ge||ve>=Me)return"";let k=Math.max(ge,ve),W=Math.min(Me,p);if(W<=k)return"";let ae=(k-ge)/D*100,te=Math.max(.45,(W-k)/D*100),re=Fe[ce.status]||"#64748b",le=Math.max(0,(p-ve)/1e3),Be=`${de[ce.status]||ce.status}\uFF08\u7B2C ${ce.attempt} \u6B21\uFF09
${Ie(ce.startedAtUtc)} ~ ${ce.endedAtUtc?Ie(ce.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Te(le)}${ce.note?`
\u8BF4\u660E\uFF1A${ce.note}`:""}`;return`<div class="gantt-seg" style="left:${ae.toFixed(3)}%;width:${te.toFixed(3)}%;background:${re};" title="${n(Be)}"></div>`}).join(""),X=j.currentStatus==="Failed"?"task-key-err":j.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${j.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${X}">#${j.taskId}</span>
              <span class="gantt-title" title="${n(j.title)}">${n(j.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${n(j.currentStatus)}" style="padding:1px 6px;font-size:10px;">${n(de[j.currentStatus]||j.currentStatus)}</span>
              ${oe}
            </div>
          </div>
          <div class="gantt-track">
            ${ee}
            <div class="gantt-bar-wrap">${me}</div>
          </div>
        </div>
      `}).join("")},ue=()=>{z(),Y(),ye()},ie=(v,L)=>{let D=U(),B=d.getBoundingClientRect();if(D.width<=0)return;let A=v-D.left;if(A<0||A>D.width){F();return}let V=D.left-B.left+A,ee=(Ee==="collapsed"?$:w).getBoundingClientRect().top-B.top,he=O.getBoundingClientRect().bottom-B.top;I.style.top=`${Math.max(0,Math.round(ee))}px`,I.style.height=`${Math.max(0,Math.round(he-ee))}px`,I.style.transform=`translateX(${V.toFixed(1)}px)`,I.classList.remove("hidden");let j=A/D.width,oe=ge+j*(Me-ge);q.textContent=tt(oe);let me=Math.max(58,Math.min(D.width-58,A));if(q.style.left=`${me.toFixed(0)}px`,q.classList.remove("hidden"),L&&T.length>0&&Ee!=="collapsed"){let X=0;for(let te=0;te<C.length&&C[te]<=oe;te++)X=te;let ce=T[X],ve=rt.map(te=>`
        <div class="chart-tooltip-row" ${Re.has(te.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${te.color};"></i>${n(te.label)}</span>
          <span class="chart-tooltip-val">${te.pick(ce)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${n(tt(oe))}</div>
        ${ve}
      `,l.classList.remove("hidden");let p=l.offsetWidth||180,k=w.getBoundingClientRect().top-B.top+8,W=V+12,ae=W+p>B.width-8?Math.max(8,V-p-12):W;l.style.top=`${Math.round(k)}px`,l.style.left=`${Math.round(ae)}px`}else l.classList.add("hidden")},F=()=>{I.classList.add("hidden"),q.classList.add("hidden"),l.classList.add("hidden")},Z=(v,L=.5)=>{let D=Math.max(6e4,o-i),B=Me-ge,A=Math.min(D,6e4),V=Math.max(A,Math.min(D,B*v)),he=ge+B*L-V*L,j=he+V;he<i&&(he=i,j=Math.min(o,he+V)),j>o&&(j=o,he=Math.max(i,j-V)),ge=he,Me=j,ue()},P=()=>{ge=i,Me=o,ue()},Q=e.querySelector("#tlToggleArchivedBtn");Q&&(Q.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(v=>{v.onclick=()=>{let L=v.dataset.seriesToggle;Re.has(L)?(Re.delete(L),v.classList.remove("is-hidden")):(Re.add(L),v.classList.add("is-hidden")),Y()}}),e.querySelectorAll("[data-chart-mode]").forEach(v=>{v.onclick=()=>{Ee=v.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(L=>L.classList.toggle("active",L===v)),w.classList.toggle("is-mini",Ee==="mini"),w.classList.toggle("is-collapsed",Ee==="collapsed"),ue()}}),e.querySelector("#tlZoomInBtn").onclick=()=>Z(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>Z(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),$.ondblclick=()=>P();let R=null,H=0,K=0;$.onmousedown=v=>{R=v.clientX,H=ge,K=Me;let L=B=>{if(R===null)return;let A=Math.max(1,$.clientWidth),V=B.clientX-R,ee=K-H,he=-(V/A)*ee,j=H+he,oe=K+he;j<i&&(j=i,oe=i+ee),oe>o&&(oe=o,j=Math.max(i,o-ee)),ge=j,Me=oe,ue()},D=()=>{R=null,window.removeEventListener("mousemove",L),window.removeEventListener("mouseup",D)};window.addEventListener("mousemove",L),window.addEventListener("mouseup",D)};let g=(v,L)=>{if(L&&!v.ctrlKey&&!v.metaKey)return;v.preventDefault();let D=U(),B=D.width>0?Math.max(0,Math.min(1,(v.clientX-D.left)/D.width)):.5;Z(v.deltaY>0?1.35:.74,B)};if($.addEventListener("wheel",v=>g(v,!1),{passive:!1}),d.addEventListener("wheel",v=>g(v,!0),{passive:!1}),S.onmousemove=v=>ie(v.clientX,!0),O.onmousemove=v=>ie(v.clientX,!1),d.onmouseleave=()=>F(),N.onclick=v=>{let L=v.target.closest(".gantt-row");L&&L.dataset.taskId&&a.onSelectTask(Number(L.dataset.taskId))},O.onscroll=()=>{ct=O.scrollTop,t.tasks.length>dt&&ye()},ue(),O.scrollTop=ct,t.tasks.length>dt&&ct>0&&ye(),typeof ResizeObserver<"u"){let v=Math.floor($.clientWidth);_e=new ResizeObserver(()=>{let L=Math.floor($.clientWidth);L>0&&Math.abs(L-v)>=6&&(v=L,ue())}),_e.observe($)}}var Qe="topo";function ut(e,t,s){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${s?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${s?"\u2197 ":"\u2190 "}#${e}</button>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3",c=`${s?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${de[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${i}" data-tree-jump="${a.id}" title="${n(c)}">${o} #${a.id}</button>`}function mt(e,t,s,a){e.className="tree-page";let r=t.snapshot.tasks,i=new Map(t.snapshot.tags.map(m=>[m.id,m])),o=new Map(r.map(m=>[m.id,m])),c=new Map;for(let m of r){let S=m.parentTaskId&&o.has(m.parentTaskId)?m.parentTaskId:null,$=c.get(S)||[];$.push(m),c.set(S,$)}let h=new Set,y=t.snapshot.subtaskProgressByTaskId||{},b=(m,S)=>{if(m.length===0)return"";if(Qe==="priority")return[...m].sort((q,l)=>l.priority-q.priority||q.id-l.id).map(q=>u(q,null,!1)).join("");let $=Ke(m,o),E=$.hasInternalDeps&&$.waveCount>1&&!S,M=new Map;for(let I of $.nodes)M.set(I.waveIndex,(M.get(I.waveIndex)||0)+1);let O=-1,N=[];$.hasCycle&&N.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let I of $.nodes){if(E&&I.waveIndex!==O){O=I.waveIndex;let l=M.get(I.waveIndex)||1,f=I.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${I.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;N.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${n(f)}</span>
            ${I.waveIndex>0&&!I.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let q=$.hasInternalDeps&&!E?`S${I.waveIndex+1}`:null;N.push(u(I.task,q,I.inCycle,I.inSiblingDeps,I.externalDeps))}return N.join("")},u=(m,S,$,E=[],M=[])=>{if(h.has(m.id))return"";h.add(m.id);let O=c.get(m.id)||[],N=y[String(m.id)]||Ne(O),I=We(N,"tree"),q=(m.tagIds||[]).map(ne=>{let z=i.get(ne);return z?`<span class="tag tag-custom" style="border-color:${n(z.color)};color:${n(z.color)};">${n(z.name)}</span>`:""}).join(""),l=Qe==="topo"?[...E.map(ne=>ut(ne,o,!1)),...M.map(ne=>ut(ne,o,!0))]:(m.dependencyIds||[]).map(ne=>ut(ne,o,!1)),f=l.length>0?l.join(""):"",T=m.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(m.mergedCommitHash))}</span>`:m.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(m.deliveredBranchHash))}</span>`:"",C=m.status==="Failed"?"is-failed":m.status==="PlanReady"?"is-plan":"",_=m.status==="Failed"?"task-key-err":m.status==="PlanReady"?"task-key-warn":"",U=O.length>0?`<div class="tree-children">${b(O,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${C} ${$?"is-cycle":""}" data-task-id="${m.id}">
          <div class="tree-node-left">
            ${S?`<span class="wave-pill">${n(S)}</span>`:""}
            <span class="task-key task-key-sm ${_}">#${m.id}</span>
            <span class="status-badge st-${n(m.status)}">${n(de[m.status]||m.status)}</span>
            <strong class="tree-node-title">${n(m.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${f}
            ${I}
            ${q}
            ${T}
            <span class="text-faint mono">P${m.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${m.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${U}
      </div>
    `},d=c.get(null)||[],w=d.length>0?b(d,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${r.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${Qe==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${Qe==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${w}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(m=>{m.onclick=()=>{Qe=m.dataset.treeSort||"topo",mt(e,t,s,a)}}),e.querySelectorAll(".tree-node-card").forEach(m=>{m.onclick=()=>s(Number(m.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(m=>{m.onclick=S=>{S.stopPropagation(),s(Number(m.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(m=>{m.onclick=S=>{S.stopPropagation(),a(Number(m.dataset.parentId))}})}function jt(e){let t=null,s=null,a=null,r="board",i="attention",o=!1,c=!1,h=!1,y=!1,b=!1,u,d="",w="",m={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),$=document.getElementById("filterTabs"),E=document.getElementById("systemAlertBar"),M=document.getElementById("queuePopover"),O=document.getElementById("resourcePopover"),N=document.getElementById("toolsMenuPopover"),I=document.getElementById("filterPopover"),q=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),f=document.getElementById("toolsMenuBtn"),T=document.getElementById("moreFilterBtn"),C=document.getElementById("filterTimePreset"),_=document.getElementById("customTimeWrap"),U=document.getElementById("filterCustomFrom"),ne=document.getElementById("filterCustomTo"),z=document.getElementById("filterTerminalOnly"),Y=document.getElementById("filterTagSelect"),ye=document.getElementById("filterIncludeChildTags"),ue=document.getElementById("filterSearch"),ie=document.getElementById("filterCountBadge"),F=document.getElementById("clearFilterBtn"),Z=document.getElementById("activeFilterCount"),P=document.getElementById("archiveBoxBtn");Lt();let Q=p=>{for(let k of[M,O,N,I])k!==p&&k.classList.add("hidden")},R=()=>{a=null,Et(),document.getElementById("detailDrawer").classList.add("hidden")},H=Ft(e,async()=>{await X(!1,!0)}),K=Dt(e,async()=>{await X(!1,!0)}),g=Ht(e,async()=>{await X(!1,!0)}),v=Rt(e,async()=>{await X(!1,!0)},p=>{me(p,!1)}),L=ft(e,{onSelectTask:p=>{me(p,!1)},onBoardChanged:async()=>{await X(!1,!0)}}),D={onSelectTask:p=>{me(p,!1)},onUpdateRuntime:async(p,k,W,ae,te)=>{try{await e.updateRuntime(p,k,W,ae,te),te&&x("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await X(!1,!0)}catch(re){x(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${re.message}`)}}};function B(p){let{generatedAtUtc:k,...W}=p.snapshot;return JSON.stringify({snapshot:W,adapters:p.adapters,connectedWaiterTaskIds:p.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:p.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:p.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:p.pendingMergeRetryTaskIds,testQueue:p.testQueue,mergeQueue:p.mergeQueue})}function A(p,k){if(t){x(`${p}\uFF1A${k}`);return}S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(p)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(k)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let W=document.getElementById("retryBootBtn");W&&(W.onclick=()=>{X(!1,!0)})}function V(){if(!t)return;let{snapshot:p,testQueue:k,mergeQueue:W}=t;document.getElementById("repoBadge").textContent=`${p.repositoryName} \xB7 ${p.baseBranch}`;let ae=Math.max(1,p.totalLogicalProcessors??16),te=p.testMaxCpuCores??0,re=te>0&&te<ae?`${te}\u6838`:"\u6EE1\u6838",le=document.getElementById("slotLiveDot");le.className=p.dispatchPaused?"live-dot is-warn":p.activeSlotCount>0?"live-dot is-run":"live-dot",document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${p.activeSlotCount}/${p.maxConcurrency} \xB7 ${re}`;let Be=W?.active,Pe=W?.queued?.length??0,J=k?.running||[],se=k?.queued?.length??0,ke=document.getElementById("queueLiveDot"),pe=document.getElementById("queuePillText");if(q.classList.remove("is-active","is-test-running","is-warn"),Be){q.classList.add("is-active"),ke.className="live-dot is-merge";let fe=Pe+se;pe.textContent=`\u{1F500} #${Be.taskId} ${Be.stageLabel}${fe>0?` (+${fe})`:""}`}else if(J.length>0){q.classList.add("is-test-running"),ke.className="live-dot is-test";let fe=J[0],Vt=(fe.totalStepCount||0)>0?` ${Math.min(fe.currentStepIndex||(fe.completedStepCount||0)+1,fe.totalStepCount)}/${fe.totalStepCount}`:"",Jt=fe.estimatedRemainingMs?` ~${be(fe.estimatedRemainingMs)}`:"",ht=Math.max(0,J.length-1)+se+Pe;pe.textContent=`\u{1F9EA} #${fe.taskId}${Vt}${Jt}${ht>0?` (+${ht})`:""}`}else Pe>0||se>0?(q.classList.add("is-warn"),ke.className="live-dot is-warn",pe.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Pe+se}`):(ke.className="live-dot",pe.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let $e=document.getElementById("pauseDispatchBtn");$e.textContent=p.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",$e.className=p.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let we=p.scheduledTasks||[],Se=we.filter(fe=>fe.hasOverlapWarning),xe=we.filter(fe=>fe.enabled).length;document.getElementById("menuScheduleMeta").textContent=Se.length>0?`\u26A0 ${Se.length} \u544A\u8B66`:xe>0?`${xe} \u542F\u7528`:"";let He=document.getElementById("toolsAlertBadge");Se.length>0?(He.textContent=String(Se.length),He.classList.remove("hidden")):He.classList.add("hidden");let gt=p.archivedTaskCount??0;P.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${gt})`,document.getElementById("menuArchiveMeta").textContent=`${gt} \u6761`;let Ut=Le(p.tags||[]),_t=m.selectedTagId!==null?String(m.selectedTagId):"";Y.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Ut.map(fe=>`<option value="${fe.tag.id}">${"\u3000".repeat(fe.depth)}${n(fe.tag.name)}</option>`)].join(""),Y.value=_t;let De=0;m.timePreset!=="all"&&De++,m.filterTerminalOnly||De++,m.includeChildTags||De++,Z.textContent=String(De),Z.classList.toggle("hidden",De===0);let Qt=De>0||!!m.search.trim()||m.selectedTagId!==null;F.classList.toggle("hidden",!Qt);let Ze=p.activeTotalTaskCount??p.tasks.length;ie.textContent=p.tasks.length===Ze?`\u5F53\u524D ${Ze} \u6761`:`\u663E\u793A ${p.tasks.length} / ${Ze} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",r==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),ee(Se),M.classList.contains("hidden")||ot(M,t,D),O.classList.contains("hidden")||it(O,t,D)}function ee(p){if(!t)return;let{snapshot:k}=t,W=[];k.mergeLockTaskId&&W.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${k.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${k.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let re of p)W.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${re.lastTaskId||0}" title="${n(re.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${n(re.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${re.skippedCount} \u6B21\uFF09
        </button>
      `);let ae=k.staleSessionTaskIds||[];if(ae.length>0&&W.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ae[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${ae.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ae.slice(0,3).join(", #")}${ae.length>3?"\u2026":""}\uFF09
        </button>
      `),W.length===0){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=`
      <div class="alert-strip-items">${W.join("")}</div>
      ${p.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,E.querySelectorAll("[data-alert-unlock-lock]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertUnlockLock);window.confirm(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${le} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`)&&D.onUpdateRuntime(void 0,void 0,void 0,void 0,!0)}}),E.querySelectorAll("[data-alert-schedule-task]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertScheduleTask);le>0?me(le,!1):t&&v.open(t)}}),E.querySelectorAll("[data-alert-jump-task]").forEach(re=>{re.onclick=()=>{me(Number(re.dataset.alertJumpTask),!1)}});let te=E.querySelector("#alertOpenScheduleBtn");te&&(te.onclick=()=>{t&&v.open(t)})}function he(){let p=new Map;return S.querySelectorAll("[data-col-scroll]").forEach(k=>{k.dataset.colScroll&&p.set(k.dataset.colScroll,k.scrollTop)}),{mainLeft:S.scrollLeft,mainTop:S.scrollTop,colScrolls:p}}function j(p){S.scrollLeft=p.mainLeft,S.scrollTop=p.mainTop,S.querySelectorAll("[data-col-scroll]").forEach(k=>{let W=k.dataset.colScroll;W&&p.colScrolls.has(W)&&(k.scrollTop=p.colScrolls.get(W))})}function oe(){if(!t)return;V(),o||(o=!0,i=t.snapshot.tasks.some(W=>W.status==="Failed"||W.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let p=he();r==="board"?($.classList.remove("force-hidden"),Wt(S,$,t,{activeMobileTab:i,doneColumnCollapsed:c,cancelledExpanded:h},{onSelectTask:k=>{me(k,!1)},onForceWake:k=>{(async()=>{try{await e.forceWake(k,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),x(`\u5DE5\u5355 #${k} \u5DF2\u5F3A\u5236\u5524\u9192`),await X(!1,!0)}catch(W){x(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${W.message}`)}})()},onApprovePlan:k=>{(async()=>{try{await e.approvePlan(k,!0),x(`\u5DE5\u5355 #${k} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await X(!1,!0)}catch(W){x(`\u6279\u51C6\u5931\u8D25\uFF1A${W.message}`)}})()},onRetryTask:k=>{(async()=>{try{await e.retryTask(k),x(`\u5DE5\u5355 #${k} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await X(!1,!0)}catch(W){x(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${W.message}`)}})()},onArchiveTask:(k,W)=>{(async()=>{try{let ae=await e.archiveTask(k,W);x(ae.message||(W?`\u5DE5\u5355 #${k} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${k} \u5DF2\u53D6\u6D88\u5F52\u6863`)),W&&a===k&&R(),await X(!1,!0),L.refreshIfOpen()}catch(ae){x(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ae.message}`)}})()},onBulkArchiveDone:k=>{k.length&&(async()=>{x(`\u6B63\u5728\u5F52\u6863 ${k.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let W=await e.archiveTasksBatch(k,!0);a!==null&&k.includes(a)&&R(),x(W.message||`\u5DF2\u5F52\u6863 ${W.archivedTaskCount??k.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await X(!1,!0),L.refreshIfOpen()}catch(W){x(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${W.message}`)}})()},onMobileTabChange:k=>{i=k,oe()},onToggleDoneCollapsed:()=>{c=!c,oe()},onToggleCancelledExpanded:()=>{h=!h,oe()}}),j(p)):r==="tree"?($.classList.add("force-hidden"),mt(S,t,k=>{me(k,!1)},k=>{t&&H.openCreate(t,k)}),j(p)):($.classList.add("force-hidden"),s?qt(S,s,t.snapshot.tags||[],{onSelectTask:k=>{me(k,!1)},includeArchived:y,onToggleIncludeArchived:()=>{y=!y,X(!1,!0)}}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Xe(),K.refresh(t),g.refresh(t),v.refresh(t)}async function me(p,k){try{a=p;let W=await e.getTask(p),ae=new Map((t?.snapshot.tasks||[]).map(le=>[le.id,le])),te=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(le=>le.taskId===p);Bt(W,e,{onRefresh:()=>X(!0,!0),onSelectTask:le=>{me(le,!1)},onEditTask:le=>{t&&H.openEdit(t,le)},onCreateSubtask:le=>{t&&H.openCreate(t,le)},onCloseDrawer:R},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:ae,activeMerge:te,mergeQueueEntry:re}),Xe()}catch(W){k||x(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${W.message}`)}}async function X(p=!1,k=!1){if(!b){b=!0;try{let W=nt(m,!1),ae=await e.getSnapshot(W),te=B(ae),re=k||!t||te!==d;t=ae,d=te;let le=!1;if(r==="timeline"){let Be=nt(m,y),Pe=await e.getTimeline(Be),J=JSON.stringify(Pe);le=k||!s||J!==w,s=Pe,w=J}re||le?oe():V(),a!==null&&await me(a,!0)}catch(W){let ae=W.message||String(W);t?p||x(`\u5237\u65B0\u5931\u8D25\uFF1A${ae}`):A("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ae)}finally{b=!1}}}let ce=(p,k,W)=>{let ae=p.classList.contains("hidden");if(Q(p),!ae){p.classList.add("hidden");return}W&&W(),p.classList.remove("hidden"),At(p,k)};q.onclick=p=>{p.stopPropagation(),ce(M,q,()=>{t&&ot(M,t,D)})},l.onclick=p=>{p.stopPropagation(),ce(O,l,()=>{t&&it(O,t,D)})},f.onclick=p=>{p.stopPropagation(),ce(N,f)},T.onclick=p=>{p.stopPropagation(),ce(I,T)},document.addEventListener("click",p=>{let k=p.target;!M.contains(k)&&!O.contains(k)&&!N.contains(k)&&!I.contains(k)&&Q()}),document.getElementById("refreshBtn").onclick=()=>{X(!1,!0)},document.getElementById("createBtn").onclick=()=>{Q(),t&&H.openCreate(t,null)},P.onclick=()=>{Q(),L.open()},document.getElementById("menuArchiveBtn").onclick=()=>{Q(),L.open()},document.getElementById("menuScheduleBtn").onclick=()=>{Q(),t&&v.open(t)},document.getElementById("menuTagBtn").onclick=()=>{Q(),t&&K.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{Q(),t&&g.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{Q(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=R,document.getElementById("detailDrawer").addEventListener("click",p=>{p.target===document.getElementById("detailDrawer")&&R()});let ve=p=>{r!==p&&(r=p,oe(),p==="timeline"&&X(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>ve("board"),document.getElementById("viewTreeBtn").onclick=()=>ve("tree"),document.getElementById("viewTimelineBtn").onclick=()=>ve("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let p=!t.snapshot.dispatchPaused;D.onUpdateRuntime(p).then(()=>{x(p?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},C.onchange=()=>{m.timePreset=C.value,_.classList.toggle("hidden",m.timePreset!=="custom"),X(!1,!0)},U.onchange=()=>{m.customFrom=U.value,X(!1,!0)},ne.onchange=()=>{m.customTo=ne.value,X(!1,!0)},z.onchange=()=>{m.filterTerminalOnly=z.checked,X(!1,!0)},Y.onchange=()=>{m.selectedTagId=Y.value?Number(Y.value):null,X(!1,!0)},ye.onchange=()=>{m.includeChildTags=ye.checked,X(!1,!0)},ue.oninput=()=>{m.search=ue.value,window.clearTimeout(u),u=window.setTimeout(()=>{X(!0,!0)},250)},F.onclick=()=>{m.timePreset="all",m.customFrom="",m.customTo="",m.filterTerminalOnly=!0,m.search="",m.selectedTagId=null,m.includeChildTags=!0,C.value="all",_.classList.add("hidden"),U.value="",ne.value="",z.checked=!0,Y.value="",ye.checked=!0,ue.value="",X(!1,!0)},document.getElementById("attachForm").addEventListener("submit",p=>{p.preventDefault(),(async()=>{try{let k=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),x(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${k.id}`),await X(!1,!0)}catch(k){x(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${k.message}`)}})()}),window.addEventListener("keydown",p=>{let k=p.target?.tagName,W=k==="INPUT"||k==="TEXTAREA"||k==="SELECT";if(p.key==="Escape"){Q();for(let ae of["taskModal","attachModal","scheduleModal","tagModal","maintModal"]){let te=document.getElementById(ae);if(te&&!te.classList.contains("hidden")){te.classList.add("hidden");return}}if(a!==null){R();return}L.isOpen()&&L.close();return}W||p.ctrlKey||p.metaKey||p.altKey||(p.key==="/"?(p.preventDefault(),ue.focus(),ue.select()):p.key==="1"?ve("board"):p.key==="2"?ve("tree"):p.key==="3"&&ve("timeline"))}),window.addEventListener("error",p=>{A("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",p.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",p=>{let k=p.reason instanceof Error?p.reason.message:String(p.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");A("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",k)}),(async()=>{try{await e.connect(p=>{t=p,d=B(p),oe()},()=>{X(!0,!1)},p=>{let k=document.getElementById("bootSubText");k&&!t&&(k.textContent=p)}),t||await X(!1,!0)}catch(p){A("\u8FDE\u63A5 AgentBoard \u5931\u8D25",p.message||String(p))}})()}function pt(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let s=t.toString();return s?`?${s}`:""}async function G(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await s.text(),r=a?JSON.parse(a):{};if(!s.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return r}var Ge=class{mode="web";async connect(t,s){let a=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>s()),r.onerror=()=>{r.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return G(`/api/board${pt(t)}`)}listArchivedTasks(t){return G(`/api/tasks/archived${pt(t)}`)}getTask(t){return G(`/api/tasks/${t}`)}createTask(t){return G("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return G(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return G("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return G(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return G(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return G(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return G(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return G(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return G(`/api/tasks/${t}/retry`,{method:"POST"})}archiveTask(t,s,a=!1){return G(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s,includeSubtasks:a})})}archiveTasksBatch(t,s){return G("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:s})})}cancelTask(t,s,a){return G(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:a})})}forceWake(t,s){return G(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return G(`/api/analytics/timeline${pt(t)}`)}inspectCommits(t){return G(`/api/tasks/${t}/commits`)}sendMessage(t,s,a){return G(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:s})})}ackMessages(t){return G(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return G("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return G(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return G(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,a,r){return G("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:a,description:r})})}deleteModel(t,s){return G(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s,a,r,i){return G("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i})})}listOrphanWorktrees(){return G("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return G("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return G("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return G(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return G(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return G(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return G(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return G(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};jt(new Ge);})();
