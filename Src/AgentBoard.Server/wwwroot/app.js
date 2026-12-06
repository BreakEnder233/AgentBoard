(()=>{var pt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],de={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},We={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},Ht={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Le(e){return e?e.slice(0,10):""}function fe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function st(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let r=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${r}-${o} ${a}:${i}`}function gt(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${r}:${o}`}function Pe(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),r=n%60;return r>0?`${i}h ${r}m`:`${i}h`}function ke(e){return e==null||!Number.isFinite(e)?"":Pe(Math.max(0,e)/1e3)}function at(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Pe(t)}`}var At=4500,pn=1e4;function gn(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function I(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??gn(e),i=t?.durationMs??(a?pn:At);n._duration=i;let r=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{r(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??At)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,r()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a),n.innerHTML=`<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let m=n.querySelector(".toast-close-btn");m&&(m.onclick=()=>{r(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function ft(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){I(e);return}navigator.clipboard.writeText(e).then(()=>I(`${t}\uFF1A${e}`)).catch(()=>I(e))}function Ae(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let m=o.parentId&&n.has(o.parentId)?o.parentId:null,T=t.get(m)||[];T.push(o),t.set(m,T)}for(let o of t.values())o.sort((m,T)=>m.sortOrder-T.sortOrder||m.id-T.id);let a=[],i=new Set,r=(o,m,T)=>{let E=t.get(o)||[];for(let b of E){if(i.has(b.id))continue;i.add(b.id);let v=T?`${T} / ${b.name}`:b.name;a.push({tag:b,depth:m,fullPath:v}),r(b.id,m+1,v)}};return r(null,0,""),a}function ht(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function Fe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let a=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),m=document.getElementById("confirmModalCancelBtn"),T=document.getElementById("confirmModalCloseBtn");return!a||!i||!r||!o||!m||!T?Promise.resolve(!1):(i.textContent=t,r.textContent=e,o.textContent=n,a.classList.remove("hidden"),new Promise(E=>{let b=!1,v=p=>{b||(b=!0,a.classList.add("hidden"),o.onclick=null,m.onclick=null,T.onclick=null,a.onclick=null,window.removeEventListener("keydown",M,!0),E(p))},M=p=>{p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),v(!1))};o.onclick=()=>v(!0),m.onclick=()=>v(!1),T.onclick=()=>v(!1),a.onclick=p=>{p.target===a&&v(!1)},window.addEventListener("keydown",M,!0),o.focus()}))}function Ke(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var Ne=40;function Rt(e,t){let n=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),r=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),m=document.getElementById("archivePrevBtn"),T=document.getElementById("archiveNextBtn"),E=document.getElementById("archivePageInfo"),b=0,v=0,M="",p,y=!1,B=()=>!n.classList.contains("hidden");async function x(){if(!y){y=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let P=await e.listArchivedTasks({search:M.trim()||void 0,limit:Ne,offset:b});v=P.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${v} \u6761\uFF09`,C(P.tasks)}catch(P){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${s(P.message)}</div>`}finally{y=!1}}}function C(P){let A=v===0?0:b+1,k=Math.min(v,b+P.length);r.textContent=v>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${A}\u2013${k} \u6761\uFF0C\u5171 ${v} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:M.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let w=Math.max(1,Math.ceil(v/Ne)),U=Math.floor(b/Ne)+1;if(E.textContent=`\u7B2C ${U} / ${w} \u9875`,m.disabled=b<=0,T.disabled=b+Ne>=v,P.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=P.map(l=>`
      <div class="archive-row" data-archive-open="${l.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${l.id}</span>
            <span class="status-badge st-${s(l.status)}">${s(de[l.status]||l.status)}</span>
            <span class="archive-row-title" title="${s(l.title)}">${s(l.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${s(fe(l.archivedAtUtc||l.updatedAtUtc))}</span>
            ${l.mergedCommitHash?`<span class="tag tag-hash">${s(Le(l.mergedCommitHash))}</span>`:""}
            ${l.deliveredBranchHash&&!l.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${s(Le(l.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${l.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=j=>{j.stopPropagation();let g=Number(l.dataset.unarchiveId);(async()=>{try{let f=await e.archiveTask(g,!1,!1);I(f.message||`\u5DE5\u5355 #${g} \u5DF2\u53D6\u6D88\u5F52\u6863`),await x(),await t.onBoardChanged()}catch(f){I(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${f.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{x()},n.addEventListener("click",P=>{P.target===n&&n.classList.add("hidden")}),m.onclick=()=>{b<=0||(b=Math.max(0,b-Ne),x())},T.onclick=()=>{b+Ne>=v||(b+=Ne,x())},i.oninput=()=>{M=i.value,b=0,window.clearTimeout(p),p=window.setTimeout(()=>{x()},260)},{open:()=>{b=0,n.classList.remove("hidden"),x()},close:()=>{n.classList.add("hidden")},isOpen:B,refreshIfOpen:()=>{B()&&x()}}}function Dt(e,t){return t.priority-e.priority||e.id-t.id}function ot(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(j=>j!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),i=new Map,r=new Map,o=new Map,m=new Map,T=new Map;for(let l of e)i.set(l.id,[]),r.set(l.id,[]),o.set(l.id,[]),m.set(l.id,0),T.set(l.id,[]);let E=new Map,b=(l,j)=>{let g=E.get(l);if(g)return g;if(j.has(l))return new Set;j.add(l);let f=new Set,S=t?.get(l);if(S)for(let N of S.dependencyIds||[])if(n.has(N))f.add(N);else for(let J of b(N,j))f.add(J);return j.delete(l),E.set(l,f),f},v=!1;for(let l of e){let j=new Set,g=i.get(l.id),f=r.get(l.id),S=o.get(l.id);for(let N of l.dependencyIds||[])if(N!==l.id){if(n.has(N))g.includes(N)||g.push(N),j.add(N);else if(S.includes(N)||S.push(N),t){let J=b(N,new Set);for(let Y of J)Y!==l.id&&!g.includes(Y)&&!f.includes(Y)&&(f.push(Y),j.add(Y))}}for(let N of j)v=!0,T.get(N).push(l.id),m.set(l.id,(m.get(l.id)||0)+1)}let M=new Map,p=[];for(let l of e)M.set(l.id,0),(m.get(l.id)||0)===0&&p.push(l);let y=()=>{p.sort((l,j)=>(M.get(l.id)||0)-(M.get(j.id)||0)||Dt(l,j))};y();let B=[];for(;p.length>0;){let l=p.shift();B.push(l.id);let j=M.get(l.id)||0,g=!1;for(let f of T.get(l.id)||[]){let S=Math.max(M.get(f)||0,j+1);M.set(f,S);let N=(m.get(f)||0)-1;m.set(f,N),N===0&&(p.push(a.get(f)),g=!0)}g&&y()}let x=new Set(B),C=B.reduce((l,j)=>Math.max(l,M.get(j)||0),0),P=e.filter(l=>!x.has(l.id)),A=P.length>0;A&&P.sort((l,j)=>(m.get(l.id)||0)-(m.get(j.id)||0)||Dt(l,j));let k=[];for(let l of B)k.push({task:a.get(l),waveIndex:M.get(l)||0,inSiblingDeps:i.get(l)||[],indirectSiblingDeps:r.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let w=B.length>0?C+1:0;for(let l of P)k.push({task:l,waveIndex:w,inSiblingDeps:i.get(l.id)||[],indirectSiblingDeps:r.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let U=k.length>0?Math.max(...k.map(l=>l.waveIndex))+1:0;return{nodes:k,waveCount:U,hasInternalDeps:v,hasCycle:A}}function je(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let m of e)m.status==="Done"?t++:m.status==="Cancelled"?n++:m.status==="Failed"?a++:i++;let r=e.length-n,o=r>0?Math.round(t*1e3/r)/10:0;return{totalCount:e.length,effectiveTotalCount:r,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:o}}function Ue(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,r=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let m=o.join(" \xB7 "),T=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",E=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${s(m)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${r}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(E)} \xB7 ${n}%</span>
        ${T}
      </span>
    `;if(t==="detail"){let b=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&b.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&b.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&b.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(m)}">
        <div class="subtask-progress-head">
          <span>${b.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${r}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(m)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(E)} ${T}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${r}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Ft(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Nt(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ot(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function qt(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,r=1/n*100,m=t.find(E=>E.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&m>0&&e.currentStepStartedAtUtc){let E=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),b=Math.min(.95,Math.max(.08,E/m));return{pct:Math.min(97,Math.max(5,Math.round(i+r*b))),basePct:i,spanPct:r,currentStepEstMs:m}}let T=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(T/n*100))),basePct:i,spanPct:r,currentStepEstMs:m}}function Ye(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return Pe(Math.max(0,(a-n)/1e3))}function fn(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${ke(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ke(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}</span>`}).join("")}
    </div>
  `}function rt(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),r=Array.from({length:a},(b,v)=>`<span class="merge-stage-seg ${v+1<i?"is-done":v+1===i?"is-active":""}"></span>`).join(""),o=Ye(e.startedAtUtc),m=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ke(e.estimatedRemainingMs)}`:"",T=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",E=n&&n.status==="Running"?Ge(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(m)}">${s(o)}${s(m)}</span>
        </div>
        <div class="merge-stage-segs">${r}</div>
        ${T}
      </div>
      ${E}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${ke(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Ge(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Ot(e);if(e.status==="Running"){let r=qt(e),o=e.totalStepCount||e.plannedSteps?.length||0,m=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),T=o>0?`${m}/${o}`:"\u6267\u884C\u4E2D",b=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,v=e.startedAtUtc||"",M=e.estimatedTotalMs||0,p=Ye(v),y=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ke(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${T}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||b}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(b)}</strong> (${s(T)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(v)}"
            data-live-est-ms="${M>0?M:""}">${s(p)}${s(y)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${B}"
            style="width:${r.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||v)}"
            data-live-bar-est-ms="${r.currentStepEstMs}"
            data-live-bar-base-pct="${r.basePct.toFixed(1)}"
            data-live-bar-span-pct="${r.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?fn(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let r=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${ke(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${r}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(r)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let r=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=Ye(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${s(i)}\u901A\u8FC7${s(r)}</span>
          <span class="test-progress-meta">${o?s(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${s(i)}\u5931\u8D25</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Wt(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(m,T)=>`<span class="merge-stage-seg ${T+1<a?"is-done":T+1===a?"is-active":""}"></span>`).join(""),r=Ye(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ke(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${a}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(o)}">${s(r)}${s(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${s(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${s(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${i}</div>
          ${e.detailNote?`<div class="text-muted">${s(e.detailNote)}</div>`:""}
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${ke(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function jt(e){if(!e)return"";let t=Ot(e),n=qt(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,r=Ye(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",m=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",T=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,E=T?`
      <div class="test-step-list">
        ${T.map(v=>{let M=v.status==="Succeeded"?"is-pass":v.status==="Running"?"is-run":v.status==="Failed"?"is-fail":"is-pending",p=v.status==="Succeeded"?"\u2713":v.status==="Running"?"\u27F3":v.status==="Failed"?"\u2715":"\u25CB",y="";if(v.actualDurationMs)y=`${(v.actualDurationMs/1e3).toFixed(1)}s${v.exitCode!==null&&v.exitCode!==void 0&&v.exitCode!==0?` \xB7 exit=${v.exitCode}`:""}`;else if(v.status==="Running"){let B=v.estimatedDurationMs?` / \u9884\u8BA1 ~${ke(v.estimatedDurationMs)}`:"";y=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">\u8FDB\u884C\u4E2D${s(B)}</span>`}else v.estimatedDurationMs?y=`\u9884\u8BA1 ~${ke(v.estimatedDurationMs)}`:y=v.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${M}" title="${s(v.command)}">
              <span>${p} [${v.index}] <strong>${s(v.shortLabel)}</strong> <span class="text-faint mono">${s(v.command)}</span></span>
              <span class="test-progress-meta">${y}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((v,M)=>`
            <div class="test-step-item ${v.succeeded?"is-pass":"is-fail"}">
              <span>${v.succeeded?"\u2713":"\u2715"} [${M+1}] ${s(v.command)}</span>
              <span class="test-progress-meta">exit=${v.exitCode} \xB7 ${(v.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",b=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${ke(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${ke(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${r?` \xB7 ${s(r)}`:""}${s(b)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${s(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${s(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${i}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${m}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${s(e.logFilePath)}</div>`:""}
        ${E}
      </div>
    </div>
  `}var vt=null,_t=new Map,it=new Set;function Qt(){vt=null}function Vt(e,t,n,a){let{detail:i,sessionOpenHint:r}=e,o=i.task,m=document.getElementById("detailBody"),T=document.getElementById("detailId");T.textContent=`#${o.id}`,T.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,T.onclick=()=>ft(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let E=document.getElementById("detailStatus");if(E.textContent=de[o.status]||o.status,E.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(vt===o.id&&!!m.querySelector("#detailSlotTop"))){vt=o.id,m.innerHTML=`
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
    `;let y=_t.get(o.id);if(y){let B=document.getElementById("commitInspectArea");B&&(B.innerHTML=Jt(y))}vn(o.id,t,n)}let v=m.scrollTop,M=document.getElementById("detailMsgList"),p=M.scrollTop;zt(e,t,n,a,r),m.scrollTop=v,M.scrollTop=p,document.getElementById("detailDrawer").classList.remove("hidden")}function zt(e,t,n,a,i){let{detail:r,liveSessionState:o,waiterConnected:m,collabWaiterConnected:T,mergeWaiterConnected:E,pendingMergeRetry:b,isStaleSession:v,sessionActivity:M}=e,p=r.task,y=[];if(["Done","Cancelled"].includes(p.status)||y.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),p.status==="Draft"&&y.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),p.status==="Queued"){let u=(r.prerequisites||[]).filter(te=>te.status!=="Done"&&te.status!=="Cancelled"),R=u.length>0,Z=R?`\u524D\u7F6E\u4F9D\u8D56 ${u.map(te=>`#${te.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";y.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${R?"disabled":""} title="${s(Z)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}p.status==="Waiting"&&y.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),p.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(p.status)&&y.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),p.status==="PlanReady"&&y.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),p.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(p.status)&&y.push(`<button type="button" class="btn btn-sm" id="actMerge">${p.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(p.status)&&y.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let B=p.executionMode!=="ExternalSession"&&["Running","Planning"].includes(p.status)&&!p.sessionId,x=o==="NotFound";p.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(p.status)&&(v||B||x)&&y.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(p.status==="Failed"||p.status==="Cancelled")&&y.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),y.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let P=(r.subtasks?.length||0)>0;p.isArchived?(y.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),P&&y.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${r.subtasks.length})</button>`)):(y.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),P&&y.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${r.subtasks.length})</button>`));let A=[];p.isArchived&&A.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${fe(p.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),b&&A.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let k=a.schedules.filter(u=>u.hasOverlapWarning&&u.lastTaskId===p.id);for(let u of k)A.push(`<div class="banner banner-err">\u26A0 ${s(u.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${u.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);B?A.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):x?A.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):v&&A.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),r.unreadMessageCount>0&&!T&&A.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${r.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let w=a.activeMerge&&a.activeMerge.taskId===p.id?a.activeMerge:null,U=p.status==="MergeQueued"||w?Wt(w,a.mergeQueueEntry):"",l=jt(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${y.join("")}</div>
    ${A.join("")}
    ${U}
    ${l}
  `;let j=r.tags?.length?r.tags.map(u=>`<span class="tag tag-custom" style="border-color:${s(u.color)};color:${s(u.color)};">${s(u.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',g=r.parentTask?`<button type="button" class="link-chip" data-jump-task="${r.parentTask.id}">\u2191 #${r.parentTask.id} [${s(de[r.parentTask.status]||r.parentTask.status)}] ${s(r.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',f=p.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${p.waitingForTaskIds?.length?p.waitingForTaskIds.map(u=>`#${u}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(p.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${s(at(p.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${T?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${p.waitReason?`<br/>\u539F\u56E0\uFF1A${s(p.waitReason)}`:""}
      </div>
    `:"",S=p.scheduledTaskId?a.schedules.find(u=>u.id===p.scheduledTaskId):null,N=p.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(S?`${S.name} (#${S.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${p.scheduledTaskId}`)}</span>
        ${p.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(p.scheduledIssueKey)}</span>`:""}
        ${Tn(S)}
      </div>
    `:"",J=p.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${E?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",Y=Array.from(new Set([...p.sessionIds||[],...p.sessionId?[p.sessionId]:[]].filter(Boolean))),ae=Y.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${Y.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${Y.map(u=>`<code>${s(u)}</code>`).join("\u3001")}</div>`:"",ie=hn(r.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(p.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${j}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${g}</div>
        ${N}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${p.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":p.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${p.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${p.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(p.adapterName)} / <strong>${s(p.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${s(p.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${p.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${m?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${J}
        ${f}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(p.sessionTitle||"-")}${o?` [${s(o)}]`:""}${bn(M)}<br/>
          ${M?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(fe(M.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${ae}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(p.branchName||"-")}<br/>${s(p.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${p.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(p.mergedCommitHash)}`:p.deliveredBranchHash?`\u5206\u652F\uFF1A${s(p.deliveredBranchHash)}`:"-"}
        </div>
        ${p.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(p.planSummary)}${p.planDocPath?`
${s(p.planDocPath)}`:""}</div>`:""}
        ${p.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(p.completionSummary)}</div>`:""}
        ${p.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(p.lastError)}</div>`:""}
      </div>
    </div>
    ${ie}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${r.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(r.messages||[]).some(u=>!u.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(r.messages||[]).length>0?r.messages.map(u=>{let R=u.senderRole==="User"?"\u7528\u6237":u.fromTaskId?`\u5DE5\u5355 #${u.fromTaskId}`:u.senderRole,Z=u.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':u.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${u.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(R)}</strong> \xB7 <span class="tag">${s(Ht[u.kind]||u.kind)}</span> ${Z}</span>
              <span class="text-muted">${fe(u.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${s(u.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let G=new Map(a.allTasksById);for(let u of r.subtasks||[])G.set(u.id,u);let oe=(r.subtasks||[]).filter(u=>!u.isArchived),ce=(r.subtasks||[]).filter(u=>u.isArchived),me=r.subtaskProgress||je(r.subtasks||[]),pe=Ue(me,"detail"),D=u=>{if(u.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let R=ot(u,G),Z=R.hasInternalDeps&&R.waveCount>1,te=new Map;for(let X of R.nodes)te.set(X.waveIndex,(te.get(X.waveIndex)||0)+1);let he=-1,K=[];R.hasCycle&&K.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let X of R.nodes){if(Z&&X.waveIndex!==he){he=X.waveIndex;let se=te.get(X.waveIndex)||1,$e=X.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${X.waveIndex+1} \u6279${se>1?` \xB7 \u53EF\u5E76\u884C \xD7${se}`:""}`;K.push(`<div class="wave-group-head"><span class="wave-pill">${s($e)}</span></div>`)}let le=X.task,Be=[...X.inSiblingDeps.map(se=>Ut(se,G,!1)),...X.externalDeps.map(se=>Ut(se,G,!0))].join("");K.push(`
        <div class="subtask-row" data-jump-task="${le.id}">
          <span class="task-key task-key-sm">#${le.id}</span>
          <span class="status-badge st-${s(le.status)}">${s(de[le.status]||le.status)}</span>
          <span style="flex:1;min-width:120px;">${s(le.title)}</span>
          ${Be}
          ${le.mergedCommitHash?`<span class="tag tag-hash">${s(Le(le.mergedCommitHash))}</span>`:""}
          ${!le.mergedCommitHash&&le.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Le(le.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return K.join("")},O=it.has(p.id),c=ce.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${ce.length})</span>
        <span>${O?"\u25BE":"\u25B8"}</span>
      </button>
      ${O?`<div class="stack-sm">${D(ce)}</div>`:""}
    `:"",q=r.prerequisites.length?r.prerequisites.map(u=>`
        <div class="subtask-row" data-jump-task="${u.taskId}">
          <span class="task-key task-key-sm">#${u.taskId}</span>
          <span class="status-badge st-${s(u.status)}">${s(de[u.status]||u.status)}</span>
          <span>${s(u.title)}</span>
          ${u.mergedCommitHash?`<span class="tag tag-hash">${s(Le(u.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',W=r.dependents.length?r.dependents.map(u=>`<button type="button" class="link-chip" data-jump-task="${u.id}">#${u.id} ${s(u.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${oe.length}${ce.length>0?` \xB7 \u5DF2\u5F52\u6863 ${ce.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${pe}
      <div class="stack-sm">${D(oe)}</div>
      ${c}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${q}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${W}</div>
    </div>
  `;let $=p.status!=="Done"&&p.status!=="Cancelled",H=document.getElementById("detailSlotCancel");$&&!H.querySelector("#actCancel")?H.innerHTML=`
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
    `:$||(H.innerHTML="");let L=r.events.slice().reverse().map(u=>`
    <div class="event-item">
      <div class="event-time">${fe(u.createdAtUtc)} \xB7 ${s(u.kind)}</div>
      <div>${s(u.message)}</div>
      ${u.detail?`<pre class="event-detail">${s(u.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${r.events.length} \u6761\uFF09</h3>
      <div>${L}</div>
    </div>
  `,yn(p,i,t,n,e,a)}function Ut(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${r}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${de[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function hn(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let m=new Date(o.startedAtUtc).getTime(),T=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(T-m)/1e3)}}),a=n.reduce((o,m)=>o+m.sec,0)||1,i=n.map(({span:o,sec:m})=>{let T=m/a*100,E=We[o.status]||"#64748b",b=`${de[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${Pe(m)}`;return`<div style="width:${T.toFixed(2)}%;background:${E};height:100%;" title="${s(b)}"></div>`}).join(""),r=n.map(({span:o,sec:m})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${We[o.status]||"#64748b"};margin-right:5px;"></i>${s(de[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${fe(o.startedAtUtc)} \u2192 ${o.endedAtUtc?fe(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Pe(m)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Pe(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${r}</div>
    </div>
  `}function Jt(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${fe(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function vn(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let r=document.getElementById("commitInspectArea");r.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);_t.set(e,o),r.innerHTML=Jt(o)}catch(o){r.innerHTML=`<div class="banner banner-err">${s(o.message)}</div>`}})()});let i=document.getElementById("sendMsgForm");i&&(i.onsubmit=r=>{r.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,m=document.getElementById("msgContent"),T=m.value.trim();if(!T)return;await t.sendMessage(e,T,o),m.value="",I("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(o){I(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function yn(e,t,n,a,i,r){let o=(v,M)=>{let p=document.getElementById(v);p&&(p.onclick=()=>{M().catch(y=>I(y.message))})},m=document.getElementById("actEdit");m&&(m.onclick=()=>a.onEditTask(e));let T=document.getElementById("actCreateSub");T&&(T.onclick=()=>a.onCreateSubtask(e.id));let E=document.getElementById("copySessionBtn");E&&(E.onclick=()=>ft(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let b=document.getElementById("toggleArchivedSubsBtn");b&&(b.onclick=()=>{it.has(e.id)?it.delete(e.id):it.add(e.id),zt(i,n,a,r,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(v=>{v.onclick=()=>a.onSelectTask(Number(v.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(v=>{v.onclick=M=>{M.stopPropagation(),a.onSelectTask(Number(v.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),I(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),I(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),I(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),I(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await n.approvePlan(e.id,!0),I(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),I(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),I(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await n.retryTask(e.id),I(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),I(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let v=await n.archiveTask(e.id,!0,!1);I(v.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let v=await n.archiveTask(e.id,!0,!0);I(v.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let v=await n.archiveTask(e.id,!1,!1);I(v.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let v=await n.archiveTask(e.id,!1,!0);I(v.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let v=document.getElementById("cancelPolicy").value,M=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,v,M),I(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),I("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function bn(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Tn(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=Ke(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${fe(e.lastPrecheckAtUtc)}`:"",r=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${s(i||"\uFF1A-")}</span>
      </div>
      ${r}
    </div>
  `}var Kt=null;function Yt(){Kt===null&&(Kt=window.setInterval(lt,1e3))}function lt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),r=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",m=Number(t.dataset.liveEstMs||0);if(m>0){let T=m/1e3,E=Math.max(0,T-i);i>T*1.5?(t.classList.add("is-overtime"),t.textContent=`${r}${Pe(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Pe(T)})${o}`):E>=2?(t.classList.remove("is-overtime"),t.textContent=`${r}${Pe(i)} \xB7 \u7EA6\u5269 ${Pe(E)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${r}${Pe(i)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${r}${Pe(i)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),r=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||r<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let m=Math.min(.95,Math.max(.08,(e-o)/a)),T=Math.min(97,Math.max(4,Math.round(i+r*m)));t.style.width=`${T}%`})}function Gt(e,t){let n=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),r=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),T=document.getElementById("maintModelDesc"),E=document.getElementById("maintWorktreeList"),b=document.getElementById("scanWorktreesBtn"),v=document.getElementById("cleanAllWorktreesBtn"),M=document.getElementById("cleanDeleteBranches"),p=null,y=[],B=()=>{if(!p)return;let P=a.value||p.config.defaultAdapter||"antigravity",A=p.modelsByAdapter?.[P]||[];i.innerHTML=A.length>0?A.map(k=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(k.displayName)}</strong>
              <span class="tag mono">${s(k.modelId)}</span>
              <span class="tag">${s(k.source)}</span>
              ${k.description?`<span class="task-id">${s(k.description)}</span>`:""}
            </div>
            ${k.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(k.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(k=>{k.onclick=()=>{let w=k.dataset.delModel;(async()=>{try{await e.deleteModel(P,w),I(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${w}`),await t()}catch(U){I(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},x=()=>{if(y.length===0){E.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}E.innerHTML=y.map((P,A)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(P.worktreePath)}</div>
          <div class="task-id">${s(P.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(P.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${A}">\u6E05\u7406</button>
      </div>
    `).join(""),E.querySelectorAll("[data-clean-idx]").forEach(P=>{P.onclick=()=>{let A=y[Number(P.dataset.cleanIdx)];A&&(async()=>{try{let k=await e.cleanupOrphanWorktrees([A.worktreePath],M.checked);I(`\u5DF2\u6E05\u7406 ${k.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await C()}catch(k){I(`\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()}})},C=async()=>{E.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{y=await e.listOrphanWorktrees(),x()}catch(P){E.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(P.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),a.onchange=B,b.onclick=()=>{C()},v.onclick=()=>{(async()=>{try{let P=await e.cleanupOrphanWorktrees([],M.checked);I(`\u5171\u6E05\u7406 ${P.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await C()}catch(P){I(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${P.message}`)}})()},r.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let A=a.value||p?.config.defaultAdapter||"antigravity";await e.saveModel(A,o.value.trim(),m.value.trim(),T.value.trim()),r.reset(),I("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(A){I(`\u4FDD\u5B58\u5931\u8D25\uFF1A${A.message}`)}})()}),{open(P){p=P,a.innerHTML=P.adapters.map(A=>`<option value="${s(A.name)}" ${A.name===P.config.defaultAdapter?"selected":""}>${s(A.name)}</option>`).join(""),B(),n.classList.remove("hidden"),C()},refresh(P){p=P,n.classList.contains("hidden")||B()}}}var kn=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],He=null,_e=!1,Re=null,Qe=!1;function $n(e){let t=[...new Set(e)].sort((r,o)=>r-o),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(r=>t.includes(r)).map(r=>i[r]).join("\u3001")}function Sn(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Me(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",r=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${r}`);let o=He&&e.presets.find(g=>g.id===He)||null,m=Re&&e.rules.find(g=>g.id===Re)||null,T=e.presets.length>0?e.presets.map(g=>{let f=e.activePresetId===g.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${f?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(g.name)}</strong>
                ${f?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${g.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(g.description)}</div>`:""}
              <div class="card-meta">${Sn(g)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(g.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(g.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(g.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',E=new Map(e.presets.map(g=>[g.id,g])),b=e.rules.length>0?e.rules.map(g=>{let f=E.get(g.presetId),S=g.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":g.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${g.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(S)}</span>
                <span class="tag">${s($n(g.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(f?f.name:g.presetId)}</strong>
                ${g.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(g.name||"")}${g.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${fe(g.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(g.id)}" data-next-enabled="${g.enabled?"0":"1"}">${g.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(g.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(g.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',v=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(g=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${g.triggerSource==="schedule"?"tag-branch":""}">${g.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(g.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(g.summary)}</span>
            ${g.errorMessage?`<div style="color:var(--danger);font-size:11px;margin-top:2px;">\u26A0 ${s(g.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${fe(g.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',M=o?.dispatchPaused===!0?"pause":o?.dispatchPaused===!1?"resume":"keep",p=_e?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${o?`\u7F16\u8F91\u9884\u8BBE\uFF1A${s(o.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${s(o?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
        </label>
        <label class="field">
          <span>\u6D3E\u53D1\u5DE5\u5355\u52A8\u4F5C</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${M==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${M==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${M==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u6700\u5927 CPU \u6027\u80FD %\uFF085~100\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${o?.maxCpuPerformancePercent??""}" placeholder="\u5982 75 \u6216 100" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5 CPU \u6838\u5FC3\u6570\uFF080=\u6EE1\u6838\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${o?.testMaxCpuCores??""}" placeholder="\u5982 8 \u6216 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI \u4F1A\u8BDD\u5E76\u53D1\u69FD\uFF081~32\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${o?.maxConcurrency??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5\u5E76\u53D1\u6570\uFF081~16\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${o?.maxConcurrentTestRuns??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
      </div>
      <label class="field">
        <span>\u8BF4\u660E\u5907\u6CE8\uFF08\u53EF\u9009\uFF09</span>
        <input id="perfPresetDesc" type="text" value="${s(o?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",y=m?.daysOfWeek||[1,2,3,4,5],B=Qe?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${m?`\u7F16\u8F91\u89C4\u5219\uFF1A${s(m.name||m.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${s(m?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(g=>`<option value="${s(g.id)}" ${m?.presetId===g.id?"selected":""}>${s(g.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${s(m?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
      </label>
      <div class="field">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span>\u751F\u6548\u661F\u671F *</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysDailyBtn">\u6BCF\u5929</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWorkdayBtn">\u5DE5\u4F5C\u65E5</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWeekendBtn">\u5468\u672B</button>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${kn.map(g=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${g.value}" ${y.includes(g.value)?"checked":""} />
              <span>${g.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${m?.notifyOnTrigger??!0?"checked":""} />
        <span>\u81EA\u52A8\u89E6\u53D1\u65F6\u53D1\u9001 Windows \u7CFB\u7EDF\u6D88\u606F\u63D0\u793A</span>
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u89C4\u5219</button>
      </div>
    </form>
  `:"";n.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:14px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="checkbox-inline" style="font-weight:600;">
          <input id="perfPlanGlobalEnabled" type="checkbox" ${e.enabled?"checked":""} />
          <span>\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212</span>
        </label>
        <span class="tag">\u5F53\u524D\u6700\u5927 CPU\uFF1A${s(i)}</span>
        ${e.nextTrigger?`<span class="tag tag-branch">\u4E0B\u6B21\uFF1A${s(e.nextTrigger.displayText)} \xB7 ${s(e.nextTrigger.presetName)}</span>`:""}
      </div>
      <div class="action-bar" style="gap:6px;">
        <button type="button" id="perfApplyTemplateBtn" class="btn btn-sm" title="\u4E00\u952E\u521B\u5EFA\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u3001\u6BCF\u65E5 00:00 75%/8\u6838\u3001\u5DE5\u4F5C\u65E5 09:00 100%/12\u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u7684\u5E38\u7528\u6A21\u677F">\u2728 \u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F</button>
      </div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6027\u80FD\u9884\u8BBE\uFF08\u53EF\u968F\u65F6\u624B\u52A8\u4E00\u952E\u5207\u6362\uFF09</h3>
        <button type="button" id="perfAddPresetBtn" class="btn btn-primary btn-sm">+ \u65B0\u589E\u9884\u8BBE</button>
      </div>
      ${T}
      ${p}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${b}
      ${B}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${v}
    </div>
  `;let x=n.querySelector("#perfPlanGlobalEnabled");x&&(x.onchange=()=>{t.onSetEnabled(x.checked).then(g=>{t.onShowToast(g.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Me(g,t)}).catch(g=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${g.message}`))});let C=n.querySelector("#perfApplyTemplateBtn");C&&(C.onclick=async()=>{let g=e.presets.length>0||e.rules.length>0,f=!1;if(g){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;f=!1}try{let S=await t.onApplyTemplate(f);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Me(S,t)}catch(S){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${S.message}`)}});let P=n.querySelector("#perfAddPresetBtn");P&&(P.onclick=()=>{He=null,_e=!0,Me(e,t)});let A=n.querySelector("#perfCancelPresetFormBtn");A&&(A.onclick=()=>{He=null,_e=!1,Me(e,t)});let k=n.querySelector("#perfPresetForm");k&&(k.onsubmit=async g=>{g.preventDefault();let f=(n.querySelector("#perfPresetName")?.value||"").trim(),S=(n.querySelector("#perfPresetDesc")?.value||"").trim(),N=n.querySelector("#perfPresetDispatch")?.value||"keep",J=(n.querySelector("#perfPresetCpu")?.value||"").trim(),Y=(n.querySelector("#perfPresetCores")?.value||"").trim(),ae=(n.querySelector("#perfPresetConc")?.value||"").trim(),ie=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),G={id:He||"",name:f,description:S,dispatchPaused:N==="pause"?!0:N==="resume"?!1:null,maxCpuPerformancePercent:J!==""?Number(J):null,testMaxCpuCores:Y!==""?Number(Y):null,maxConcurrency:ae!==""?Number(ae):null,maxConcurrentTestRuns:ie!==""?Number(ie):null};try{let oe=await t.onSavePreset(G);He=null,_e=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${f}\u300D`),Me(oe,t)}catch(oe){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${oe.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(g=>{g.onclick=async()=>{let f=g.dataset.presetId||"";g.disabled=!0;try{let S=await t.onApplyPreset(f,!1);t.onShowToast(S.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${S.record.presetName}\u300D\uFF1A${S.record.summary}`:`\u9884\u8BBE\u300C${S.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${S.record.errorMessage||S.record.summary}`),Me(S.snapshot,t)}catch(S){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${S.message}`)}finally{g.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(g=>{g.onclick=()=>{He=g.dataset.presetId||null,_e=!0,Me(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(g=>{g.onclick=async()=>{let f=g.dataset.presetId||"",S=e.presets.find(J=>J.id===f);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${S?.name||f}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let J=await t.onDeletePreset(f);He===f&&(He=null,_e=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Me(J,t)}catch(J){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${J.message}`)}}});let w=n.querySelector("#perfAddRuleBtn");w&&(w.onclick=()=>{Re=null,Qe=!0,Me(e,t)});let U=n.querySelector("#perfCancelRuleFormBtn");U&&(U.onclick=()=>{Re=null,Qe=!1,Me(e,t)});let l=g=>{n.querySelectorAll(".perf-rule-day-cb").forEach(f=>{f.checked=g.includes(Number(f.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>l([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>l([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>l([0,6]));let j=n.querySelector("#perfRuleForm");j&&(j.onsubmit=async g=>{g.preventDefault();let f=(n.querySelector("#perfRuleTime")?.value||"").trim(),S=n.querySelector("#perfRulePreset")?.value||"",N=(n.querySelector("#perfRuleName")?.value||"").trim(),J=n.querySelector("#perfRuleNotify")?.checked??!0,Y=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(ae=>ae.checked).map(ae=>Number(ae.value));try{let ae=await t.onSaveRule({id:Re||"",name:N,enabled:m?.enabled??!0,presetId:S,daysOfWeek:Y,timeOfDay:f,notifyOnTrigger:J});Re=null,Qe=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Me(ae,t)}catch(ae){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${ae.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(g=>{g.onclick=async()=>{let f=g.dataset.ruleId||"",S=g.dataset.nextEnabled==="1";try{let N=await t.onToggleRule(f,S);t.onShowToast(S?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Me(N,t)}catch(N){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${N.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(g=>{g.onclick=()=>{Re=g.dataset.ruleId||null,Qe=!0,Me(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(g=>{g.onclick=async()=>{let f=g.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let N=await t.onDeleteRule(f);Re===f&&(Re=null,Qe=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Me(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}})}var yt="pwsh -File Tools/AgentBoard/SyncAntigravity.ps1";function Xt(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,i=n.right-a;i>=10&&i+a<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function bt(e,t,n){let a=t.mergeQueue,i=t.testQueue,r=a?.active,o=a?.queued||[],m=i?.running||[],T=i?.queued||[],E=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,b=r?m.find(C=>C.taskId===r.taskId&&C.kind==="MergeVerify"):void 0,v=r?`<div class="queue-entry" data-pop-task="${r.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${r.taskId}</span> <strong>${s(r.taskTitle)}</strong></span>
         </div>
         ${rt(r,void 0,b)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',M=o.length>0?o.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${C.queuePosition}</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${s(C.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${C.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${C.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${C.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${ke(C.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${C.priority}</span>
          </div>
        </div>
      `).join(""):"",p=m.length>0?m.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${C.taskId}</span> <strong>${s(C.taskTitle)}</strong></span>
          </div>
          ${Ge(C,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',y=T.length>0?T.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${C.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${s(C.taskTitle)}</span>
            <span class="test-progress-meta">${C.estimatedRemainingMs?`\u7EA6\u7B49 ~${ke(C.estimatedRemainingMs)}`:s(C.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",B=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${m.length}/${E}</span>
    </div>
    ${B}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(r?1:0)+o.length}</span>
        </div>
        ${v}
        ${M?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${M}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${m.length}/${E} \xB7 \u961F ${T.length}</span>
        </div>
        ${p}
        ${y?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${T.length}\uFF09</div>${y}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(C=>{C.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(C.dataset.popTask))}});let x=e.querySelector("#popUnlockMergeBtn");if(x&&a?.mergeLockTaskId){let C=a.mergeLockTaskId;x.onclick=()=>{(async()=>await Fe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${C} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function Tt(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:r,testQueue:o}=t,m=i.maxConcurrency,T=o?.maxConcurrentTestRuns??i.maxConcurrentTestRuns??1,E=Math.max(1,i.totalLogicalProcessors??16),b=i.testMaxCpuCores??0,v=b>0&&b<E?`${b}/${E}`:`\u4E0D\u9650(${E})`,M=r.find(k=>k.name==="antigravity"),p=e.dataset.antigravityConnectOpen==="1",y=r.map(k=>`
    <span class="tag ${k.isAvailable?"tag-hash":"tag-warn"}" title="${s(k.statusSummary)}">
      ${s(k.name)}: ${k.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8D44\u6E90\u63A7\u5236</h3>
      <span class="text-muted">${s(i.repositoryName)} (${s(i.baseBranch)})</span>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
        <div class="text-muted">\u5F53\u524D\u5360\u69FD ${i.activeSlotCount} \u4E2A</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecConc">-</button>
        <span class="stepper-val">${m}</span>
        <button type="button" class="btn btn-sm" id="resIncConc">+</button>
      </div>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">\u6D4B\u8BD5 / \u5408\u5E76\u9A8C\u8BC1\u5E76\u53D1</div>
        <div class="text-muted">\u8FD0\u884C\u4E2D ${o?.activeCount??0} \xB7 \u6392\u961F ${o?.queuedCount??0}</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecTest">-</button>
        <span class="stepper-val">${T}</span>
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
        <span class="stepper-val">${v}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    ${Pn(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="btn btn-sm" id="resProbeAntigravityBtn" title="\u68C0\u6D4B\u6216\u4ECE\u6301\u4E45\u5316\u7F13\u5B58\u91CD\u8FDE Antigravity">\u91CD\u8FDE\u68C0\u6D4B</button>
          <button type="button" class="btn btn-sm ${M?.isAvailable?"":"btn-primary"}" id="resToggleConnectBtn" title="\u624B\u52A8\u8FDE\u63A5\u6216\u540C\u6B65 Antigravity">
            ${p?"\u6536\u8D77\u8FDE\u63A5":M?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"}
          </button>
        </div>
      </div>
      <div class="card-meta">${y}</div>
      <div id="resAntigravityForm" class="${p?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
          <span style="font-size:11px;font-weight:600;">\u540C\u6B65\u6216\u624B\u52A8\u8FDE\u63A5 Antigravity</span>
          <button type="button" class="btn btn-sm" id="resCopySyncCmdBtn" title="${s(yt)}">\u590D\u5236\u540C\u6B65\u547D\u4EE4</button>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.4;">
          \u5728 Antigravity \u7EC8\u7AEF\u6267\u884C\u540C\u6B65\u811A\u672C\uFF0C\u6216\u76F4\u63A5\u7C98\u8D34\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <input type="text" class="input input-sm" id="resAgAddress" placeholder="\u670D\u52A1\u5730\u5740\uFF0C\u4F8B\u5982 localhost:1653" style="width:100%;font-size:11px;padding:4px 6px;" />
          <input type="password" class="input input-sm" id="resAgToken" placeholder="CSRF \u4EE4\u724C\uFF08ANTIGRAVITY_CSRF_TOKEN\uFF09" style="width:100%;font-size:11px;padding:4px 6px;" />
          <div style="display:flex;gap:5px;align-items:center;">
            <input type="text" class="input input-sm" id="resAgProjectId" placeholder="\u9879\u76EE ID\uFF08\u53EF\u9009\uFF09" style="flex:1;font-size:11px;padding:4px 6px;" />
            <button type="button" class="btn btn-sm btn-primary" id="resAgSubmitBtn">\u8FDE\u63A5</button>
          </div>
        </div>
      </div>
    </div>
  `,e.querySelector("#resDecConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,m-1))},e.querySelector("#resIncConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,m+1))},e.querySelector("#resDecTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,T-1))},e.querySelector("#resIncTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,T+1))},e.querySelector("#resDecCores").onclick=()=>{if(E<=1)return;let k=b<=0||b>=E?E-1:Math.max(1,b-1);n.onUpdateRuntime(void 0,void 0,void 0,k)},e.querySelector("#resIncCores").onclick=()=>{if(b<=0||b>=E)return;let k=b+1>=E?0:b+1;n.onUpdateRuntime(void 0,void 0,void 0,k)},e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(k=>{k.onclick=()=>{let w=k.dataset.presetId||"";!w||!n.onApplyPerformancePreset||(k.disabled=!0,n.onApplyPerformancePreset(w).finally(()=>{k.disabled=!1}))}});let B=e.querySelector("#resProbeAntigravityBtn");B&&(B.onclick=()=>{n.onProbeAntigravity&&(B.disabled=!0,B.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{B.disabled=!1,B.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let x=e.querySelector("#resToggleConnectBtn"),C=e.querySelector("#resAntigravityForm");x&&C&&(x.onclick=()=>{let k=C.classList.contains("hidden");e.dataset.antigravityConnectOpen=k?"1":"0",C.classList.toggle("hidden",!k),x.textContent=k?"\u6536\u8D77\u8FDE\u63A5":M?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"});let P=e.querySelector("#resCopySyncCmdBtn");P&&(P.onclick=()=>{navigator.clipboard?.writeText(yt).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u540C\u6B65\u547D\u4EE4\uFF0C\u8BF7\u5728 Antigravity \u7EC8\u7AEF\u7C98\u8D34\u56DE\u8F66")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${yt}`)})});let A=e.querySelector("#resAgSubmitBtn");A&&(A.onclick=()=>{if(!n.onConnectAntigravity)return;let k=e.querySelector("#resAgAddress")?.value.trim()??"",w=e.querySelector("#resAgToken")?.value.trim()??"",U=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!k||!w){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}A.disabled=!0,A.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:k,csrfToken:w,projectId:U||void 0}).then(l=>{l?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{A.disabled=!1,A.textContent="\u8FDE\u63A5"})})}function Pn(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(r=>`<button type="button" class="btn btn-xs ${t.activePresetId===r.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(r.id)}" title="${s(r.description||r.name)}">${s(r.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">\u6027\u80FD\u8BA1\u5212 \xB7 \u6700\u5927 CPU ${s(n)}</div>
          <div class="text-muted" style="font-size:11px;">${s(a)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">\u2699 \u7BA1\u7406\u8BA1\u5212</button>
      </div>
      ${i?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${i}</div>`:""}
    </div>
  `}function Zt(e,t,n){let a=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),m=document.getElementById("schName"),T=document.getElementById("schKind"),E=document.getElementById("schIntervalWrap"),b=document.getElementById("schCronWrap"),v=document.getElementById("schIntervalMinutes"),M=document.getElementById("schCronExpr"),p=document.getElementById("schCronPreset"),y=document.getElementById("schPrecheckCommand"),B=document.getElementById("schPrecheckTimeout"),x=document.getElementById("schTitleTemplate"),C=document.getElementById("schDesc"),P=document.getElementById("schPriority"),A=document.getElementById("schMode"),k=document.getElementById("schAutoMerge"),w=document.getElementById("schAdapter"),U=document.getElementById("schModel"),l=document.getElementById("schPreset"),j=document.getElementById("schTagPicker"),g=document.getElementById("schEnabled"),f=document.getElementById("schPublish"),S=null,N=null,J=new Set,Y=()=>{let D=T.value==="Cron";E.classList.toggle("hidden",D),b.classList.toggle("hidden",!D)},ae=(D,O)=>{if(!S)return;let c=S.modelsByAdapter?.[D]||[],q=c.map(W=>`<option value="${s(W.modelId)}">${s(W.displayName)} (${s(W.modelId)})</option>`);O&&!c.some(W=>W.modelId===O)&&q.unshift(`<option value="${s(O)}">${s(O)}</option>`),U.innerHTML=q.join("")||'<option value="pro">pro</option>',O?U.value=O:S.config.defaultModel&&c.some(W=>W.modelId===S.config.defaultModel)&&(U.value=S.config.defaultModel)},ie=(D,O,c)=>{if(!S)return;let q=[...new Set([S.config.defaultAdapter,...S.adapters.map(L=>L.name)])];w.innerHTML=q.map(L=>`<option value="${s(L)}">${s(L)}</option>`).join("");let W=D||S.config.defaultAdapter||"antigravity";w.value=W,ae(W,O);let $=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];l.innerHTML=$.map(L=>`<option value="${s(L)}">${L==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":L==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(L)}</option>`).join(""),l.value=c||"default";let H=Ae(S.snapshot.tags||[]);if(H.length===0){j.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}j.innerHTML=H.map(({tag:L,depth:u})=>`
      <label class="picker-row" style="padding-left:${u*14+4}px;">
        <input type="checkbox" data-sch-tag="${L.id}" ${J.has(L.id)?"checked":""} />
        <span class="color-dot" style="background:${s(L.color)};"></span>
        <span class="picker-text">${s(L.name)}</span>
      </label>
    `).join(""),j.querySelectorAll("[data-sch-tag]").forEach(L=>{L.onchange=()=>{let u=Number(L.dataset.schTag);L.checked?J.add(u):J.delete(u)}})},G=()=>{N=null,J=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),T.value="Interval",v.value="60",M.value="0 9 * * *",p.value="",y.value="",B.value="120",P.value="50",A.value="AutoImplement",k.value=S?.config.autoMergeByDefault===!1?"false":"true",g.checked=!0,f.checked=!0,Y(),ie()},oe=D=>{N=D.id,J=new Set(D.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${D.id}\uFF1A${D.name}`,m.value=D.name,T.value=D.scheduleKind,v.value=String(D.intervalMinutes||60),M.value=D.cronExpression||"0 9 * * *",p.value="",y.value=D.precheckCommand||"",B.value=String(D.precheckTimeoutSeconds||120),x.value=D.taskTitleTemplate,C.value=D.taskDescription||"",P.value=String(D.priority),A.value=D.executionMode,k.value=D.autoMerge?"true":"false",g.checked=D.enabled,f.checked=D.publishImmediately,Y(),ie(D.adapterName,D.model,D.verifyPreset)},ce=D=>{if(D.scheduleKind==="Cron")return`Cron: ${D.cronExpression||"-"}`;let O=D.intervalMinutes;return O%1440===0?`\u6BCF ${O/1440} \u5929`:O%60===0?`\u6BCF ${O/60} \u5C0F\u65F6`:`\u6BCF ${O} \u5206\u949F`},me=D=>{let O=!!(D.precheckCommand&&D.precheckCommand.trim()),c=D.lastPrecheckOutcome&&D.lastPrecheckOutcome!=="None";if(!O&&!c&&(D.healthySkipCount||0)<=0)return"";let q=Ke(D.lastPrecheckOutcome),W=`${D.precheckTimeoutSeconds||120}s`,$=D.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(fe(D.lastPrecheckAtUtc))}</span>`:"",H=O?`<div class="schedule-precheck-cmd" title="${s(D.precheckCommand)}">\u547D\u4EE4 (${W})\uFF1A${s(D.precheckCommand)}</div>`:"",L=D.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(D.lastPrecheckSummary)}">${s(D.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${q.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${q.tagClass}">${s(q.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${D.healthySkipCount||0} \u6B21</span>
          </span>
          ${$}
        </div>
        ${H}
        ${L}
      </div>
    `},pe=()=>{if(!S)return;let D=S.snapshot.scheduledTasks||[];if(D.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=D.map(c=>{let q=c.lastTaskStatus?de[c.lastTaskStatus]||c.lastTaskStatus:"\u5DF2\u79FB\u9664",W=!!(c.lastTaskId&&c.lastTaskStatus&&!["Done","Cancelled"].includes(c.lastTaskStatus)),$=!!(c.precheckCommand&&c.precheckCommand.trim()),H=Ke(c.lastPrecheckOutcome),L=c.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${c.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${c.lastTaskId} [${s(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',u=me(c),R=c.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(c.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${c.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${c.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${c.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${c.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Z=$||c.lastPrecheckOutcome&&c.lastPrecheckOutcome!=="None"?`<span class="tag ${H.tagClass}">${s(H.label)}</span>`:"",te=$||(c.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${c.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${c.hasOverlapWarning||c.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(c.name)}</strong>
              <span class="tag ${c.enabled?"tag-hash":""}">${c.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ce(c))}</span>
              ${Z}
              ${!$&&W?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${c.id} \xB7 \u5EFA\u5355 ${c.triggerCount} \u6B21${te}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(c.taskTitleTemplate)} \xB7 ${s(c.model)} \xB7 P${c.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${c.enabled?s(fe(c.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${c.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(fe(c.lastTriggeredAtUtc))}`:""}
          </div>
          ${u}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${L}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${c.id}" data-next-enabled="${c.enabled?"false":"true"}">${c.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${c.id}">${$?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${c.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${c.id}">\u5220\u9664</button>
            </div>
          </div>
          ${R}
        </div>
      `}).join("");let O=new Map(D.map(c=>[c.id,c]));i.querySelectorAll("[data-jump-sch-task]").forEach(c=>{c.onclick=()=>{a.classList.add("hidden"),n(Number(c.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(c=>{c.onclick=()=>{let q=Number(c.dataset.toggleSch),W=c.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(q,W),I(W?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch($){I(`\u5207\u6362\u5931\u8D25\uFF1A${$.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(c=>{c.onclick=()=>{let q=Number(c.dataset.triggerSch),W=c.textContent||"\u7ACB\u5373\u89E6\u53D1";c.disabled=!0,c.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let $=await e.triggerScheduleNow(q);I($.message||($.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch($){I(`\u89E6\u53D1\u5931\u8D25\uFF1A${$.message}`)}finally{c.disabled=!1,c.textContent=W}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(c=>{c.onclick=()=>{let q=Number(c.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(q),I("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(W){I(`\u6D88\u9664\u5931\u8D25\uFF1A${W.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(c=>{c.onclick=()=>{let q=O.get(Number(c.dataset.editSch));q&&oe(q)}}),i.querySelectorAll("[data-del-sch]").forEach(c=>{c.onclick=()=>{let q=Number(c.dataset.delSch);(async()=>{try{await e.deleteSchedule(q),I("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),N===q&&G(),await t()}catch(W){I(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}})()}})};return T.onchange=Y,w.onchange=()=>ae(w.value),p.onchange=()=>{p.value&&(M.value=p.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>G(),r.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let O=y.value.trim(),c=Number(B.value),q=Number.isFinite(c)&&B.value.trim()!==""?Math.round(c):120,W={name:m.value.trim(),enabled:g.checked,scheduleKind:T.value,intervalMinutes:Number(v.value)||60,cronExpression:T.value==="Cron"?M.value.trim():null,taskTitleTemplate:x.value.trim(),taskDescription:C.value.trim(),priority:Number(P.value)||50,executionMode:A.value,autoMerge:k.value==="true",adapterName:w.value,model:U.value,verifyPreset:l.value,tagIds:[...J],publishImmediately:f.checked,precheckCommand:O||null,clearPrecheckCommand:N!==null&&!O,precheckTimeoutSeconds:q};N!==null?(await e.updateSchedule(N,W),I("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(W),I("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),G(),await t()}catch(O){I(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${O.message}`)}})()}),{open(D){S=D,G(),pe(),a.classList.remove("hidden")},refresh(D){S=D,a.classList.contains("hidden")||pe()}}}function en(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),r=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),m=document.getElementById("tagParent"),T=document.getElementById("tagColor"),E=document.getElementById("tagDesc"),b=document.getElementById("tagDefaultModel"),v=document.getElementById("tagDefaultPreset"),M=document.getElementById("tagPromptHint"),p=document.getElementById("tagSortOrder"),y=document.getElementById("tagDeletePolicy"),B=null,x=null,C=w=>{if(!B)return;let U=Ae(B.snapshot.tags||[]);m.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(f=>f.tag.id!==w).map(f=>`<option value="${f.tag.id}">${"\u3000".repeat(f.depth)}${s(f.tag.name)}</option>`)].join("");let l=B.config.defaultAdapter||"antigravity",j=B.modelsByAdapter?.[l]||[];b.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...j.map(f=>`<option value="${s(f.modelId)}">${s(f.displayName)} (${s(f.modelId)})</option>`)].join("");let g=[...new Set(["default",...B.config.verifyPresets||[],"skip"])];v.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...g.map(f=>`<option value="${s(f)}">${f==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":f==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(f)}</option>`)].join("")},P=(w=null)=>{x=null,r.textContent=w?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${w}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),T.value="#4f8cff",p.value="0",C(null),m.value=w?String(w):""},A=w=>{x=w.id,r.textContent=`\u7F16\u8F91\u6807\u7B7E #${w.id}\uFF1A${w.name}`,C(w.id),o.value=w.name,m.value=w.parentId?String(w.parentId):"",T.value=w.color||"#4f8cff",E.value=w.description||"",b.value=w.defaultModel||"",v.value=w.defaultVerifyPreset||"",M.value=w.promptHint||"",p.value=String(w.sortOrder||0)},k=()=>{if(!B)return;let w=Ae(B.snapshot.tags||[]);if(w.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=w.map(({tag:l,depth:j})=>`
      <div class="tag-tree-row" style="padding-left:${j*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(l.color)};"></span>
          <strong>${s(l.name)}</strong>
          ${l.defaultModel?`<span class="tag">${s(l.defaultModel)}</span>`:""}
          ${l.defaultVerifyPreset?`<span class="tag">${s(l.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${l.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${l.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${l.id}">\u5220</button>
        </div>
      </div>
    `).join("");let U=new Map((B.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>P(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let j=U.get(Number(l.dataset.editTag));j&&A(j)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let j=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(j,y.value),I("\u6807\u7B7E\u5DF2\u79FB\u9664"),x===j&&P(),await t()}catch(g){I(`\u5220\u9664\u5931\u8D25\uFF1A${g.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>P(),i.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let U=m.value?Number(m.value):null,l={name:o.value.trim(),color:T.value||"#4f8cff",description:E.value.trim(),sortOrder:Number(p.value)||0};x!==null?(U!==null?l.parentId=U:l.clearParentId=!0,b.value?l.defaultModel=b.value:l.clearDefaultModel=!0,v.value?l.defaultVerifyPreset=v.value:l.clearDefaultVerifyPreset=!0,M.value.trim()?l.promptHint=M.value.trim():l.clearPromptHint=!0,await e.updateTag(x,l),I("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(l.parentId=U),b.value&&(l.defaultModel=b.value),v.value&&(l.defaultVerifyPreset=v.value),M.value.trim()&&(l.promptHint=M.value.trim()),await e.createTag(l),I("\u6807\u7B7E\u5DF2\u521B\u5EFA")),P(),await t()}catch(U){I(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(w){B=w,P(),k(),n.classList.remove("hidden")},refresh(w){B=w,n.classList.contains("hidden")||k()}}}function tn(e,t){let n=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),r=document.getElementById("inTitle"),o=document.getElementById("inDesc"),m=document.getElementById("inPriority"),T=document.getElementById("inMode"),E=document.getElementById("inAutoMerge"),b=document.getElementById("inParentTask"),v=document.getElementById("inAdapter"),M=document.getElementById("inModelSelect"),p=document.getElementById("customModelWrap"),y=document.getElementById("inCustomModel"),B=document.getElementById("inSaveCustomModel"),x=document.getElementById("inPreset"),C=document.getElementById("publishFieldWrap"),P=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),k=document.getElementById("depSearchInput"),w=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),j=document.getElementById("submitTaskBtn"),g=null,f=null,S=new Set,N=new Set,J=!1,Y=!1,ae=(O,c)=>{if(!g)return;let q=g.modelsByAdapter?.[O]||[],W=q.some(H=>H.modelId.toLowerCase()===c.toLowerCase()),$=q.map(H=>`<option value="${s(H.modelId)}">${s(H.displayName)} (${s(H.modelId)})</option>`).join("");if(M.innerHTML=`${$}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,W){let H=q.find(L=>L.modelId.toLowerCase()===c.toLowerCase());M.value=H.modelId,p.classList.add("hidden"),y.value=""}else c?(M.value="__custom__",p.classList.remove("hidden"),y.value=c):q.length>0&&(M.value=q[0].modelId,p.classList.add("hidden"))},ie=()=>{if(!g)return;let O=Ae(g.snapshot.tags||[]);if(O.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=O.map(({tag:c,depth:q})=>{let W=N.has(c.id)?"checked":"",$=[c.defaultModel?`\u6A21\u578B:${c.defaultModel}`:"",c.defaultVerifyPreset?`\u9A8C\u8BC1:${c.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${q*14+4}px;">
          <input type="checkbox" value="${c.id}" ${W} />
          <span class="color-dot" style="background:${s(c.color)};"></span>
          <span>${s(c.name)}</span>
          ${$?`<span class="task-id">(${s($)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(c=>{c.onchange=()=>{let q=Number(c.value);c.checked?N.add(q):N.delete(q),!f&&g&&G(g.snapshot.tags)}})},G=O=>{let c=new Map(O.map($=>[$.id,$])),q=null,W=null;for(let $ of N){let H=$,L=new Set;for(;H&&!L.has(H);){L.add(H);let u=c.get(H);if(!u)break;!q&&u.defaultModel&&(q=u.defaultModel),!W&&u.defaultVerifyPreset&&(W=u.defaultVerifyPreset),H=u.parentId}}!J&&q&&ae(v.value,q),!Y&&W&&(x.value=W)},oe=()=>{if(!g)return;let O=g.snapshot.tasks,c=new Map((g.snapshot.tags||[]).map(u=>[u.id,u])),q=new Map(O.map(u=>[u.id,u])),W=k.value.trim().toLowerCase(),$=w.checked,H=f?.id??-1;S.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...S].map(u=>{let R=q.get(u),Z=R?`#${R.id} ${R.title}`:`#${u}`;return`<span class="chip">#${u} ${s(R?R.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${u}" title="${s(Z)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(u=>{u.onclick=()=>{S.delete(Number(u.dataset.removeDep)),oe()}}));let L=O.filter(u=>u.id!==H&&u.status!=="Cancelled").filter(u=>$||u.status!=="Done"||S.has(u.id)).filter(u=>{if(!W)return!0;let R=W.startsWith("#")?W.slice(1):W,Z=(u.tagIds||[]).map(te=>c.get(te)?.name||"").join(" ").toLowerCase();return String(u.id).includes(R)||u.title.toLowerCase().includes(W)||(de[u.status]||u.status).toLowerCase().includes(W)||Z.includes(W)}).sort((u,R)=>{let Z=u.status==="Done"?1:0,te=R.status==="Done"?1:0;return Z!==te?Z-te:R.id-u.id});l.innerHTML=L.length>0?L.slice(0,80).map(u=>{let R=S.has(u.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${u.id}" ${R} />
              <span class="status-badge st-${s(u.status)}">${s(de[u.status]||u.status)}</span>
              <span class="task-key task-key-sm">#${u.id}</span>
              <span class="picker-text">${s(u.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(u=>{u.onchange=()=>{let R=Number(u.value);u.checked?S.add(R):S.delete(R),oe()}})};v.onchange=()=>{let O=M.value==="__custom__"?y.value.trim():M.value;ae(v.value,O)},M.onchange=()=>{J=!0,M.value==="__custom__"?(p.classList.remove("hidden"),y.focus()):p.classList.add("hidden")},x.onchange=()=>{Y=!0},k.oninput=oe,w.onchange=oe;let ce=(O,c,q,W,$,H)=>{g=O,v.innerHTML=O.adapters.map(R=>`<option value="${s(R.name)}">${s(R.name)} (${R.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),v.value=W;let L=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];x.innerHTML=L.map(R=>`<option value="${s(R)}">${R==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":R==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(R)}</option>`).join(""),x.value=L.includes(H)?H:"default";let u=O.snapshot.tasks.filter(R=>R.id!==c&&R.status!=="Cancelled");b.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...u.map(R=>`<option value="${R.id}">#${R.id} [${s(de[R.status]||R.status)}] ${s(R.title)}</option>`)].join(""),b.value=q?String(q):"",ae(W,$),k.value="",w.checked=!1,B.checked=!1,ie(),oe()},me=(O,c=null)=>{f=null,J=!1,Y=!1,S=new Set,N=new Set,a.textContent=c?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${c}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",j.textContent="\u521B\u5EFA\u5DE5\u5355",C.classList.remove("hidden"),i.reset(),m.value="50",T.value="AutoImplement",E.value=O.config.autoMergeByDefault?"true":"false",P.checked=!0,ce(O,null,c,O.config.defaultAdapter||"antigravity",O.config.defaultModel||"pro","default"),n.classList.remove("hidden"),r.focus()},pe=(O,c)=>{f=c,J=!0,Y=!0,S=new Set(c.dependencyIds||[]),N=new Set(c.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${c.id}`,j.textContent="\u4FDD\u5B58\u4FEE\u6539",C.classList.add("hidden"),r.value=c.title,o.value=c.description,m.value=String(c.priority),T.value=c.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",E.value=c.autoMerge?"true":"false",ce(O,c.id,c.parentTaskId??null,c.adapterName,c.model,c.verifyPreset),n.classList.remove("hidden")},D=()=>{n.classList.add("hidden"),f=null};return document.getElementById("closeTaskModalBtn").onclick=D,document.getElementById("cancelTaskModalBtn").onclick=D,i.addEventListener("submit",O=>{O.preventDefault(),(async()=>{try{let c=v.value,q=M.value==="__custom__",W=q?y.value.trim():M.value;if(!W){I("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}q&&B.checked&&await e.saveModel(c,W,W,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let $=b.value,H=$?Number($):void 0,L={title:r.value.trim(),description:o.value.trim(),priority:Number(m.value),executionMode:T.value,autoMerge:E.value==="true",adapterName:c,model:W,verifyPreset:x.value,dependencyIds:[...S],tagIds:[...N]};if(f)H?L.parentTaskId=H:L.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(f.status)||delete L.dependencyIds,await e.updateTask(f.id,L),I(`\u5DE5\u5355 #${f.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{H&&(L.parentTaskId=H),L.publishImmediately=P.checked;let u=await e.createTask(L);I(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${u.id}`)}D(),await t()}catch(c){I(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}})()}),{openCreate:me,openEdit:pe,close:D}}function sn(e,t,n,a,i){let{snapshot:r,mergeQueue:o}=n,m=new Map(r.tags.map(f=>[f.id,f])),T=new Map((r.scheduledTasks||[]).map(f=>[f.id,f])),E=new Map;for(let f of r.scheduledTasks||[])if(f.hasOverlapWarning&&f.lastTaskId){let S=E.get(f.lastTaskId)||[];S.push(f),E.set(f.lastTaskId,S)}let b=new Set(r.staleSessionTaskIds||[]),v=r.sessionActivities||{},M=r.unreadMessageCounts||{},p=Mn(r.tasks,r.subtaskProgressByTaskId),y=Ft(n.testQueue),B=Nt(o),x=o?.active??null,C=x?.taskId??r.activeMergeTaskId??null,P=r.tasks.filter(f=>f.status==="Failed"||f.status==="PlanReady"||b.has(f.id)||E.has(f.id));t.innerHTML=[`<button class="tab-btn ${P.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${P.length})</button>`,...pt.map(f=>{let S=r.tasks.filter(N=>f.statuses.includes(N.status)).length;return`<button class="tab-btn ${a.activeMobileTab===f.key?"active":""}" data-tab="${f.key}">${s(f.title)} (${S})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${r.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(f=>{f.onclick=()=>i.onMobileTabChange(f.dataset.tab||"attention")});let A=new Map(r.tasks.map(f=>[f.id,f])),k={boardState:n,taskById:A,tagById:m,scheduleById:T,blockingSchedulesByTaskId:E,staleSet:b,sessionActivities:v,unreadCounts:M,subtaskProgressMap:p,testRunByTaskMap:y,mergeEntryByTaskMap:B,activeMerge:x,activeMergeTaskId:C};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let f=Ve(P,"attention",k),S=f.map(N=>ze(N,k)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${f.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${S}</div>
      </section>
    `,nn(e,i);return}e.innerHTML=pt.map(f=>{let S=r.tasks.filter(ie=>f.statuses.includes(ie.status)),N=a.activeMobileTab!=="all"&&a.activeMobileTab!==f.key?"mobile-hidden":"";if(f.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${N}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${S.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let J="",Y="";if(f.key==="active"){let ie=Ve(S.filter(me=>me.status==="Planning"||me.status==="Running"),"active",k),G=Ve(S.filter(me=>me.status==="Waiting"),"waiting",k),oe=ie.map(me=>ze(me,k)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ce=G.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${G.length}</span>
          </div>
          ${G.map(me=>ze(me,k)).join("")}
        `:"";J=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${r.activeSlotCount}/${r.maxConcurrency}</span>
        </div>
        ${oe}
        ${ce}
      `}else if(f.key==="done"){let ie=Ve(S.filter(pe=>pe.status==="Done"),"done",k),G=Ve(S.filter(pe=>pe.status==="Cancelled"),"done",k),oe=ie.map(pe=>pe.id);oe.length>0&&(Y+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${oe.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),Y+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ce=ie.map(pe=>ze(pe,k)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',me=G.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${G.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?G.map(pe=>ze(pe,k)).join(""):""}
        `:"";J=`${ce}${me}`}else J=Ve(S,f.key,k).map(G=>ze(G,k)).join("")||`<div class="empty-col">${f.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${f.columnClass||""} ${N}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${f.dotColor};"></i>
            <span>${s(f.title)}</span>
            <span class="column-count">${S.length}</span>
          </span>
          <span class="column-actions">${Y}</span>
        </div>
        <div class="column-list" data-col-scroll="${f.key}">${J}</div>
      </section>
    `}).join(""),nn(e,i);let U=e.querySelector("#expandDoneColBtn");U&&(U.onclick=()=>i.onToggleDoneCollapsed());let l=e.querySelector("#collapseDoneColBtn");l&&(l.onclick=()=>i.onToggleDoneCollapsed());let j=e.querySelector("#toggleCancelledBtn");j&&(j.onclick=()=>i.onToggleCancelledExpanded());let g=e.querySelector("#bulkArchiveDoneBtn");g&&(g.onclick=()=>{let f=r.tasks.filter(S=>S.status==="Done"&&!S.isArchived).map(S=>S.id);f.length!==0&&(async()=>await Fe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${f.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(f))()})}function Ve(e,t,n){let a=[...e];if(t==="merge")return a.sort((r,o)=>{let m=n.activeMergeTaskId===r.id?0:1,T=n.activeMergeTaskId===o.id?0:1;if(m!==T)return m-T;let E=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999,b=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return E-b||o.priority-r.priority||r.id-o.id}),a;if(t==="done")return a.sort((r,o)=>{let m=new Date(r.completedAtUtc||r.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-m||o.id-r.id}),a;if(t==="backlog"){let r=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,m)=>r(o.status)-r(m.status)||m.priority-o.priority||o.id-m.id),a}let i=r=>{let o=0;return r.status==="Failed"&&(o+=40),n.blockingSchedulesByTaskId.has(r.id)&&(o+=30),n.staleSet.has(r.id)&&(o+=25),n.boardState.snapshot.mergeLockTaskId===r.id&&(o+=20),r.status==="PlanReady"&&(o+=15),(n.unreadCounts[String(r.id)]||0)>0&&(o+=10),n.testRunByTaskMap.get(r.id)?.status==="Running"&&(o+=5),o};return a.sort((r,o)=>i(o)-i(r)||o.priority-r.priority||r.id-o.id),a}function nn(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function Mn(e,t){let n=new Map;if(t){for(let[i,r]of Object.entries(t)){let o=Number(i);Number.isFinite(o)&&r&&r.totalCount>0&&n.set(o,r)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let r=a.get(i.parentTaskId)||[];r.push(i),a.set(i.parentTaskId,r)}for(let[i,r]of a.entries()){let o=je(r);o&&n.set(i,o)}return n}function xn(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function ze(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.mergeLockTaskId===e.id,m=t.testRunByTaskMap.get(e.id),T=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",E=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",b=[];e.status==="Failed"&&e.lastError?b.push(`<div class="card-excerpt card-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&b.push(`<div class="card-excerpt card-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let v=Ue(t.subtaskProgressMap.get(e.id),"card");if(v&&b.push(v),e.status==="MergeQueued"){let P=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,A=t.mergeEntryByTaskMap.get(e.id),k=rt(P,A,m);k&&b.push(k)}else{let P=Ge(m,e.status);P&&b.push(P)}let M=[];e.parentTaskId&&M.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),r>0&&M.push(`<span class="tag tag-msg">\u2709 ${r} \u672A\u8BFB</span>`),o&&M.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let p=wn(i,a);p&&M.push(p);for(let P of n)M.push(`<span class="tag tag-err" title="${s(P.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${s(P.name)}</span>`);if(e.status==="Waiting"){let P=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(A=>`#${A}`).join(","):"\u4FE1\u7BB1";M.push(`<span class="tag tag-wait">\u7B49 ${P} \xB7 ${s(at(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&M.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&M.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(P=>`#${P}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let y=(e.tagIds||[]).map(P=>t.tagById.get(P)).filter(P=>!!P);for(let P of y.slice(0,2))M.push(`<span class="tag tag-custom" style="border-color:${s(P.color)};color:${s(P.color)};">${s(P.name)}</span>`);y.length>2&&M.push(`<span class="tag">+${y.length-2}</span>`);let B=[];xn(e,t)&&B.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&B.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&B.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&B.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&B.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let x=B.length>0?`<div class="card-actions">${B.join("")}</div>`:"",C=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${T} ${C}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${E}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(de[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${s(e.title)}">${s(e.title)}</div>
      ${b.join("")}
      <div class="card-footer">
        <div class="card-meta">${M.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
      </div>
      ${x}
    </article>
  `}function wn(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${a}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var kt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],$t=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],St=80,Oe=new Set,Ie="full",an="",be=0,xe=0,Pt=0,Xe=null;function In(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),r=a/i,o=$t[$t.length-1];for(let b of $t)if(b>=r){o=b;break}let m=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),T=Math.ceil(e/o)*o,E=[];for(let b=T;b<=t;b+=o){let v=(b-e)/a*100;v>=0&&v<=100&&E.push({ms:b,pct:v,label:st(b,m)})}return(E.length===0||E[0].pct>14)&&E.unshift({ms:e,pct:0,label:st(e,m)}),E[E.length-1].pct<86&&E.push({ms:t,pct:100,label:st(t,m)}),E}function on(e,t,n,a){Xe&&(Xe.disconnect(),Xe=null),e.className="timeline-page";let i=new Map(n.map($=>[$.id,$])),r=new Date(t.windowStartUtc).getTime(),o=Math.max(r+6e4,new Date(t.windowEndUtc).getTime()),m=`${t.windowStartUtc}|${a.includeArchived}`;an!==m||xe<=be||be<r-6e4||xe>o+3e5?(an=m,be=r,xe=o):Math.abs(xe-o)<3e4&&Math.abs(be-r)<3e4&&(be=r,xe=o);let T=t.excludedArchivedTaskCount??0,E=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':T>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${T} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",b=kt.map($=>`
      <button type="button" class="legend-item legend-toggle ${Oe.has($.key)?"is-hidden":""}" data-series-toggle="${$.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${$.swatchClass}" style="border-top-color:${$.color};"></i>
        <span>${s($.label)}</span>
      </button>
    `).join(""),v=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map($=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${We[$]};"></i>
      ${s(de[$])}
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
      ${E}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${b}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Ie==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Ie==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Ie==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ie==="mini"?"is-mini":Ie==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${v}
    </div>
  `;let M=e.querySelector("#tlWorkspace"),p=e.querySelector("#tlChartBand"),y=e.querySelector("#tlYAxisCol"),B=e.querySelector("#tlChartWrap"),x=e.querySelector("#tlTopAxisTrack"),C=e.querySelector("#tlTopTicks"),P=e.querySelector("#tlBottomTicks"),A=e.querySelector("#tlScroll"),k=e.querySelector("#tlRowsHost"),w=e.querySelector("#tlCrosshairLine"),U=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),j=Date.now(),g=t.concurrencySeries||[],f=g.map($=>new Date($.atUtc).getTime()),S=[],N=()=>x.getBoundingClientRect(),J=()=>window.innerWidth<=640?60:44,Y=()=>{let $=Math.max(240,x.clientWidth||640);S=In(be,xe,$);let H=S.map((L,u)=>`<span class="tl-tick-label ${u===0&&L.pct<4?"is-first":u===S.length-1&&L.pct>96?"is-last":""}" style="left:${L.pct.toFixed(3)}%;">${s(L.label)}</span>`).join("");C.innerHTML=H,P.innerHTML=H},ae=()=>{if(Ie==="collapsed")return;let $=Math.max(240,Math.floor(B.clientWidth||x.clientWidth||640)),H=Ie==="mini"?64:154,L=10,R=Math.max(24,H-L-8),Z=Math.max(1,xe-be),te=kt.filter(_=>!Oe.has(_.key)),he=g.reduce((_,Q)=>Math.max(_,Q.activeExecutionCount,Q.activeTestCount??0,Q.queuedTestCount??0,Q.waitingCount,Q.mergeQueuedCount,Q.planReadyCount),0),K=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,he+1,2),X=_=>(_-be)/Z*$,le=_=>L+R-_/K*R;y.innerHTML=`<span>${K}</span>${Ie==="full"?`<span>${Math.round(K/2)}</span>`:""}<span>0</span>`;let Be=R/K,se=Math.min(3.2,Math.max(1.8,Be*.22)),$e=L+2,Se=L+R-1.5,ve=new Map;for(let _ of te)ve.set(_.key,new Array(g.length));for(let _=0;_<g.length;_++){let Q=g[_],ee=new Map;for(let ue of te){let Te=ue.pick(Q),ge=ee.get(Te)||[];ge.push(ue),ee.set(Te,ge)}for(let[ue,Te]of ee.entries()){let ge=le(ue),we=Te.length;for(let Ee=0;Ee<we;Ee++){let De=ge;we>1?De=ue===0?Se-(we-1-Ee)*se:ge+(Ee-(we-1)/2)*se:ue===0&&(De=Se),ve.get(Te[Ee].key)[_]=Math.max($e,Math.min(Se,De))}}}let V=_=>{if(g.length===0)return"";let Q=ve.get(_.key);if(!Q||Q.length===0)return"";let ee=`M ${X(f[0]).toFixed(1)} ${Q[0].toFixed(1)}`;for(let ue=1;ue<g.length;ue++){let Te=Q[ue-1].toFixed(1),ge=X(f[ue]).toFixed(1),we=Q[ue].toFixed(1);ee+=` L ${ge} ${Te} L ${ge} ${we}`}return ee},Ce=()=>{if(g.length===0||Oe.has("active"))return"";let _=`M ${X(f[0]).toFixed(1)} ${le(g[0].activeExecutionCount).toFixed(1)}`;for(let Te=1;Te<g.length;Te++){let ge=le(g[Te-1].activeExecutionCount).toFixed(1),we=X(f[Te]).toFixed(1),Ee=le(g[Te].activeExecutionCount).toFixed(1);_+=` L ${we} ${ge} L ${we} ${Ee}`}let Q=X(f[g.length-1]).toFixed(1),ee=X(f[0]).toFixed(1),ue=(L+R).toFixed(1);return`${_} L ${Q} ${ue} L ${ee} ${ue} Z`},ye=S.map(_=>{let Q=_.pct/100*$;return`<line x1="${Q.toFixed(1)}" y1="${L}" x2="${Q.toFixed(1)}" y2="${(L+R).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),d=[0,Math.round(K/2),K].filter((_,Q,ee)=>ee.indexOf(_)===Q).map(_=>{let Q=le(_);return`<line x1="0" y1="${Q.toFixed(1)}" x2="${$}" y2="${Q.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),h=le(t.maxConcurrency),F=Ce(),ne=te.map(_=>{let Q=V(_);if(!Q)return"";let ee=_.dashArray?` stroke-dasharray="${_.dashArray}"`:"";return`<path d="${Q}" fill="none" stroke="${_.color}" stroke-width="${_.strokeWidth}"${ee} stroke-linejoin="round" stroke-linecap="round" />`}).join("");B.innerHTML=`
      <svg width="${$}" height="${H}" viewBox="0 0 ${$} ${H}" class="concurrency-svg" preserveAspectRatio="none">
        ${d}
        ${ye}
        <line x1="0" y1="${h.toFixed(1)}" x2="${$}" y2="${h.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${F?`<path d="${F}" fill="rgba(94,139,255,0.14)" />`:""}
        ${ne}
      </svg>
    `},ie=()=>{let $=t.tasks.length;if($===0){k.style.paddingTop="0px",k.style.paddingBottom="0px",k.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let H=J(),L=Math.max(1,xe-be),u=$>St,R=0,Z=$;if(u){let K=A.clientHeight||480,X=Math.ceil(K/H);R=Math.max(0,Math.floor(A.scrollTop/H)-8),Z=Math.min($,R+X+16),k.style.paddingTop=`${R*H}px`,k.style.paddingBottom=`${Math.max(0,$-Z)*H}px`}else k.style.paddingTop="0px",k.style.paddingBottom="0px";let te=S.map(K=>`<span class="gantt-gridline" style="left:${K.pct.toFixed(3)}%;"></span>`).join(""),he=t.tasks.slice(R,Z);k.innerHTML=he.map(K=>{let X=K.tagIds.slice(0,1).map(se=>{let $e=i.get(se);return $e?`<span class="tag tag-custom" style="border-color:${s($e.color)};color:${s($e.color)};">${s($e.name)}</span>`:""}).join(""),le=K.spans.map(se=>{let $e=new Date(se.startedAtUtc).getTime(),Se=se.endedAtUtc?new Date(se.endedAtUtc).getTime():j;if(Se<=be||$e>=xe)return"";let ve=Math.max(be,$e),V=Math.min(xe,Se);if(V<=ve)return"";let Ce=(ve-be)/L*100,ye=Math.max(.45,(V-ve)/L*100),d=We[se.status]||"#64748b",h=Math.max(0,(Se-$e)/1e3),F=`${de[se.status]||se.status}\uFF08\u7B2C ${se.attempt} \u6B21\uFF09
${fe(se.startedAtUtc)} ~ ${se.endedAtUtc?fe(se.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Pe(h)}${se.note?`
\u8BF4\u660E\uFF1A${se.note}`:""}`;return`<div class="gantt-seg" style="left:${Ce.toFixed(3)}%;width:${ye.toFixed(3)}%;background:${d};" title="${s(F)}"></div>`}).join(""),Be=K.currentStatus==="Failed"?"task-key-err":K.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${K.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Be}">#${K.taskId}</span>
              <span class="gantt-title" title="${s(K.title)}">${s(K.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(K.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(de[K.currentStatus]||K.currentStatus)}</span>
              ${X}
            </div>
          </div>
          <div class="gantt-track">
            ${te}
            <div class="gantt-bar-wrap">${le}</div>
          </div>
        </div>
      `}).join("")},G=()=>{Y(),ae(),ie()},oe=($,H)=>{let L=N(),u=M.getBoundingClientRect();if(L.width<=0)return;let R=$-L.left;if(R<0||R>L.width){ce();return}let Z=L.left-u.left+R,te=(Ie==="collapsed"?x:p).getBoundingClientRect().top-u.top,he=A.getBoundingClientRect().bottom-u.top;w.style.top=`${Math.max(0,Math.round(te))}px`,w.style.height=`${Math.max(0,Math.round(he-te))}px`,w.style.transform=`translateX(${Z.toFixed(1)}px)`,w.classList.remove("hidden");let K=R/L.width,X=be+K*(xe-be);U.textContent=gt(X);let le=Math.max(58,Math.min(L.width-58,R));if(U.style.left=`${le.toFixed(0)}px`,U.classList.remove("hidden"),H&&g.length>0&&Ie!=="collapsed"){let Be=0;for(let ye=0;ye<f.length&&f[ye]<=X;ye++)Be=ye;let se=g[Be],$e=kt.map(ye=>`
        <div class="chart-tooltip-row" ${Oe.has(ye.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${ye.color};"></i>${s(ye.label)}</span>
          <span class="chart-tooltip-val">${ye.pick(se)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${s(gt(X))}</div>
        ${$e}
      `,l.classList.remove("hidden");let Se=l.offsetWidth||180,ve=p.getBoundingClientRect().top-u.top+8,V=Z+12,Ce=V+Se>u.width-8?Math.max(8,Z-Se-12):V;l.style.top=`${Math.round(ve)}px`,l.style.left=`${Math.round(Ce)}px`}else l.classList.add("hidden")},ce=()=>{w.classList.add("hidden"),U.classList.add("hidden"),l.classList.add("hidden")},me=($,H=.5)=>{let L=Math.max(6e4,o-r),u=xe-be,R=Math.min(L,6e4),Z=Math.max(R,Math.min(L,u*$)),he=be+u*H-Z*H,K=he+Z;he<r&&(he=r,K=Math.min(o,he+Z)),K>o&&(K=o,he=Math.max(r,K-Z)),be=he,xe=K,G()},pe=()=>{be=r,xe=o,G()},D=e.querySelector("#tlToggleArchivedBtn");D&&(D.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach($=>{$.onclick=()=>{let H=$.dataset.seriesToggle;Oe.has(H)?(Oe.delete(H),$.classList.remove("is-hidden")):(Oe.add(H),$.classList.add("is-hidden")),ae()}}),e.querySelectorAll("[data-chart-mode]").forEach($=>{$.onclick=()=>{Ie=$.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(H=>H.classList.toggle("active",H===$)),p.classList.toggle("is-mini",Ie==="mini"),p.classList.toggle("is-collapsed",Ie==="collapsed"),G()}}),e.querySelector("#tlZoomInBtn").onclick=()=>me(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>me(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>pe(),x.ondblclick=()=>pe();let O=null,c=0,q=0;x.onmousedown=$=>{O=$.clientX,c=be,q=xe;let H=u=>{if(O===null)return;let R=Math.max(1,x.clientWidth),Z=u.clientX-O,te=q-c,he=-(Z/R)*te,K=c+he,X=q+he;K<r&&(K=r,X=r+te),X>o&&(X=o,K=Math.max(r,o-te)),be=K,xe=X,G()},L=()=>{O=null,window.removeEventListener("mousemove",H),window.removeEventListener("mouseup",L)};window.addEventListener("mousemove",H),window.addEventListener("mouseup",L)};let W=($,H)=>{if(H&&!$.ctrlKey&&!$.metaKey)return;$.preventDefault();let L=N(),u=L.width>0?Math.max(0,Math.min(1,($.clientX-L.left)/L.width)):.5;me($.deltaY>0?1.35:.74,u)};if(x.addEventListener("wheel",$=>W($,!1),{passive:!1}),M.addEventListener("wheel",$=>W($,!0),{passive:!1}),B.onmousemove=$=>oe($.clientX,!0),A.onmousemove=$=>oe($.clientX,!1),M.onmouseleave=()=>ce(),k.onclick=$=>{let H=$.target.closest(".gantt-row");H&&H.dataset.taskId&&a.onSelectTask(Number(H.dataset.taskId))},A.onscroll=()=>{Pt=A.scrollTop,t.tasks.length>St&&ie()},G(),A.scrollTop=Pt,t.tasks.length>St&&Pt>0&&ie(),typeof ResizeObserver<"u"){let $=Math.floor(x.clientWidth);Xe=new ResizeObserver(()=>{let H=Math.floor(x.clientWidth);H>0&&Math.abs(H-$)>=6&&($=H,G())}),Xe.observe(x)}}var Ze="topo";function Mt(e,t,n){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=a.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3",m=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${de[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${r}" data-tree-jump="${a.id}" title="${s(m)}">${o} #${a.id}</button>`}function xt(e,t,n,a){e.className="tree-page";let i=t.snapshot.tasks,r=new Map(t.snapshot.tags.map(y=>[y.id,y])),o=new Map(i.map(y=>[y.id,y])),m=new Map;for(let y of i){let B=y.parentTaskId&&o.has(y.parentTaskId)?y.parentTaskId:null,x=m.get(B)||[];x.push(y),m.set(B,x)}let T=new Set,E=t.snapshot.subtaskProgressByTaskId||{},b=(y,B)=>{if(y.length===0)return"";if(Ze==="priority")return[...y].sort((U,l)=>l.priority-U.priority||U.id-l.id).map(U=>v(U,null,!1)).join("");let x=ot(y,o),C=x.hasInternalDeps&&x.waveCount>1&&!B,P=new Map;for(let w of x.nodes)P.set(w.waveIndex,(P.get(w.waveIndex)||0)+1);let A=-1,k=[];x.hasCycle&&k.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let w of x.nodes){if(C&&w.waveIndex!==A){A=w.waveIndex;let l=P.get(w.waveIndex)||1,j=w.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${w.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;k.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${s(j)}</span>
            ${w.waveIndex>0&&!w.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let U=x.hasInternalDeps&&!C?`S${w.waveIndex+1}`:null;k.push(v(w.task,U,w.inCycle,w.inSiblingDeps,w.externalDeps))}return k.join("")},v=(y,B,x,C=[],P=[])=>{if(T.has(y.id))return"";T.add(y.id);let A=m.get(y.id)||[],k=E[String(y.id)]||je(A),w=Ue(k,"tree"),U=(y.tagIds||[]).map(J=>{let Y=r.get(J);return Y?`<span class="tag tag-custom" style="border-color:${s(Y.color)};color:${s(Y.color)};">${s(Y.name)}</span>`:""}).join(""),l=Ze==="topo"?[...C.map(J=>Mt(J,o,!1)),...P.map(J=>Mt(J,o,!0))]:(y.dependencyIds||[]).map(J=>Mt(J,o,!1)),j=l.length>0?l.join(""):"",g=y.mergedCommitHash?`<span class="tag tag-hash">${s(Le(y.mergedCommitHash))}</span>`:y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Le(y.deliveredBranchHash))}</span>`:"",f=y.status==="Failed"?"is-failed":y.status==="PlanReady"?"is-plan":"",S=y.status==="Failed"?"task-key-err":y.status==="PlanReady"?"task-key-warn":"",N=A.length>0?`<div class="tree-children">${b(A,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${f} ${x?"is-cycle":""}" data-task-id="${y.id}">
          <div class="tree-node-left">
            ${B?`<span class="wave-pill">${s(B)}</span>`:""}
            <span class="task-key task-key-sm ${S}">#${y.id}</span>
            <span class="status-badge st-${s(y.status)}">${s(de[y.status]||y.status)}</span>
            <strong class="tree-node-title">${s(y.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${j}
            ${w}
            ${U}
            ${g}
            <span class="text-faint mono">P${y.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${y.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${N}
      </div>
    `},M=m.get(null)||[],p=M.length>0?b(M,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${Ze==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${Ze==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${p}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(y=>{y.onclick=()=>{Ze=y.dataset.treeSort||"topo",xt(e,t,n,a)}}),e.querySelectorAll(".tree-node-card").forEach(y=>{y.onclick=()=>n(Number(y.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(y=>{y.onclick=B=>{B.stopPropagation(),n(Number(y.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(y=>{y.onclick=B=>{B.stopPropagation(),a(Number(y.dataset.parentId))}})}function rn(e){let t=null,n=null,a=null,i="board",r="attention",o=!1,m=!1,T=!1,E=!1,b=!1,v,M="",p="",y=null,B=!1,x={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},C=document.getElementById("mainContent"),P=document.getElementById("filterTabs"),A=document.getElementById("systemAlertBar"),k=document.getElementById("queuePopover"),w=document.getElementById("resourcePopover"),U=document.getElementById("toolsMenuPopover"),l=document.getElementById("filterPopover"),j=document.getElementById("queuePillBtn"),g=document.getElementById("resourcePillBtn"),f=document.getElementById("toolsMenuBtn"),S=document.getElementById("moreFilterBtn"),N=document.getElementById("filterTimePreset"),J=document.getElementById("customTimeWrap"),Y=document.getElementById("filterCustomFrom"),ae=document.getElementById("filterCustomTo"),ie=document.getElementById("filterTerminalOnly"),G=document.getElementById("filterTagSelect"),oe=document.getElementById("filterIncludeChildTags"),ce=document.getElementById("filterSearch"),me=document.getElementById("filterCountBadge"),pe=document.getElementById("clearFilterBtn"),D=document.getElementById("activeFilterCount"),O=document.getElementById("archiveBoxBtn");Yt();let c=d=>{for(let h of[k,w,U,l])h!==d&&h.classList.add("hidden")},q=()=>{a=null,Qt(),document.getElementById("detailDrawer").classList.add("hidden")},W=tn(e,async()=>{await V(!1,!0)}),$=en(e,async()=>{await V(!1,!0)}),H=Gt(e,async()=>{await V(!1,!0)}),L=Zt(e,async()=>{await V(!1,!0)},d=>{ve(d,!1)}),u=Rt(e,{onSelectTask:d=>{ve(d,!1)},onBoardChanged:async()=>{await V(!1,!0)}}),R={onSelectTask:d=>{ve(d,!1)},onUpdateRuntime:async(d,h,F,ne,_)=>{try{await e.updateRuntime(d,h,F,ne,_),_&&I("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await V(!1,!0)}catch(Q){I(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Q.message}`)}},onProbeAntigravity:async()=>{try{let d=await e.probeAntigravity();return I(d.message||(d.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await V(!1,!0),d}catch(d){return I(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${d.message}`),null}},onConnectAntigravity:async d=>{try{let h=await e.connectAntigravity(d);return I(h.message||(h.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),h.connected&&await V(!1,!0),h}catch(h){return I(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${h.message}`),null}},onApplyPerformancePreset:async d=>{try{let h=await e.applyPerformancePreset(d,!1);I(h.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${h.record.presetName}\u300D\uFF1A${h.record.summary}`:`\u9884\u8BBE\u300C${h.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${h.record.errorMessage||h.record.summary}`),await V(!1,!0)}catch(h){I(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${h.message}`)}},onOpenPerformancePlanModal:()=>{c(),te()},onShowToast:d=>{I(d)}},Z={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async d=>{let h=await e.setPerformancePlanEnabled(d);return await V(!0,!0),h},onSavePreset:async d=>{let h=await e.savePerformancePreset(d);return await V(!0,!0),h.snapshot},onDeletePreset:async d=>{let h=await e.deletePerformancePreset(d);return await V(!0,!0),h},onApplyPreset:async(d,h)=>{let F=await e.applyPerformancePreset(d,h);return await V(!0,!0),F},onSaveRule:async d=>{let h=await e.savePerformanceRule(d);return await V(!0,!0),h.snapshot},onDeleteRule:async d=>{let h=await e.deletePerformanceRule(d);return await V(!0,!0),h},onToggleRule:async(d,h)=>{let F=await e.togglePerformanceRule(d,h);return await V(!0,!0),F.snapshot},onApplyTemplate:async d=>{let h=await e.applyPerformanceTemplate(d);return await V(!0,!0),h},onConfirm:(d,h,F="\u786E\u5B9A",ne=!1)=>Fe(h,d,F,ne),onShowToast:d=>I(d)};async function te(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&Me(t.performancePlan,Z);try{let h=await e.getPerformancePlans();Me(h,Z)}catch(h){I(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${h.message}`)}}function he(){let d=document.getElementById("fastForwardModal"),h=document.getElementById("fastForwardTargetHint");h&&t&&(h.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,d.classList.remove("hidden")}function K(d){let{generatedAtUtc:h,...F}=d.snapshot;return JSON.stringify({snapshot:F,adapters:d.adapters,connectedWaiterTaskIds:d.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:d.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:d.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:d.pendingMergeRetryTaskIds,testQueue:d.testQueue,mergeQueue:d.mergeQueue,performancePlan:d.performancePlan})}function X(d,h){if(t){I(`${d}\uFF1A${h}`);return}C.className="tree-page",C.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(d)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(h)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let F=document.getElementById("retryBootBtn");F&&(F.onclick=()=>{V(!1,!0)})}function le(){if(!t)return;let{snapshot:d,testQueue:h,mergeQueue:F}=t;document.getElementById("repoBadge").textContent=`${d.repositoryName} \xB7 ${d.baseBranch}`;let ne=Math.max(1,d.totalLogicalProcessors??16),_=d.testMaxCpuCores??0,Q=_>0&&_<ne?`${_}\u6838`:"\u6EE1\u6838",ee=document.getElementById("slotLiveDot");ee.className=d.dispatchPaused?"live-dot is-warn":d.activeSlotCount>0?"live-dot is-run":"live-dot";let ue=t.performancePlan?.currentMaxCpuPerformancePercent,Te=ue!=null&&ue<100?` \xB7 CPU ${ue}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${d.activeSlotCount}/${d.maxConcurrency} \xB7 ${Q}${Te}`;let ge=t.performancePlan?.recentEvents?.[0];B?ge&&ge.eventId!==y&&(y=ge.eventId,ge.triggerSource==="schedule"&&I(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${ge.presetName}\u300D\uFF1A${ge.summary}`)):(B=!0,y=ge?.eventId||null);let we=document.getElementById("menuPerfPlanMeta");if(we){let re=t.performancePlan;re?re.enabled?re.nextTrigger?we.textContent=`\u4E0B\u6B21 ${re.nextTrigger.displayText}`:we.textContent=re.presets.length>0?`${re.presets.length} \u9884\u8BBE`:"":we.textContent="\u5DF2\u505C\u7528":we.textContent=""}let Ee=F?.active,De=F?.queued?.length??0,ct=h?.running||[],et=h?.queued?.length??0,tt=document.getElementById("queueLiveDot"),nt=document.getElementById("queuePillText");if(j.classList.remove("is-active","is-test-running","is-warn"),Ee){j.classList.add("is-active"),tt.className="live-dot is-merge";let re=De+et;nt.textContent=`\u{1F500} #${Ee.taskId} ${Ee.stageLabel}${re>0?` (+${re})`:""}`}else if(ct.length>0){j.classList.add("is-test-running"),tt.className="live-dot is-test";let re=ct[0],un=(re.totalStepCount||0)>0?` ${Math.min(re.currentStepIndex||(re.completedStepCount||0)+1,re.totalStepCount)}/${re.totalStepCount}`:"",mn=re.estimatedRemainingMs?` ~${ke(re.estimatedRemainingMs)}`:"",Lt=Math.max(0,ct.length-1)+et+De;nt.textContent=`\u{1F9EA} #${re.taskId}${un}${mn}${Lt>0?` (+${Lt})`:""}`}else De>0||et>0?(j.classList.add("is-warn"),tt.className="live-dot is-warn",nt.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${De+et}`):(tt.className="live-dot",nt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let It=document.getElementById("pauseDispatchBtn");It.textContent=d.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",It.className=d.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Et=d.scheduledTasks||[],Je=Et.filter(re=>re.hasOverlapWarning),Bt=Et.filter(re=>re.enabled).length;document.getElementById("menuScheduleMeta").textContent=Je.length>0?`\u26A0 ${Je.length} \u544A\u8B66`:Bt>0?`${Bt} \u542F\u7528`:"";let ut=document.getElementById("toolsAlertBadge");Je.length>0?(ut.textContent=String(Je.length),ut.classList.remove("hidden")):ut.classList.add("hidden");let Ct=d.archivedTaskCount??0;O.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${Ct})`,document.getElementById("menuArchiveMeta").textContent=`${Ct} \u6761`;let ln=Ae(d.tags||[]),dn=x.selectedTagId!==null?String(x.selectedTagId):"";G.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...ln.map(re=>`<option value="${re.tag.id}">${"\u3000".repeat(re.depth)}${s(re.tag.name)}</option>`)].join(""),G.value=dn;let qe=0;x.timePreset!=="all"&&qe++,x.filterTerminalOnly||qe++,x.includeChildTags||qe++,D.textContent=String(qe),D.classList.toggle("hidden",qe===0);let cn=qe>0||!!x.search.trim()||x.selectedTagId!==null;pe.classList.toggle("hidden",!cn);let mt=d.activeTotalTaskCount??d.tasks.length;me.textContent=d.tasks.length===mt?`\u5F53\u524D ${mt} \u6761`:`\u663E\u793A ${d.tasks.length} / ${mt} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Be(Je),k.classList.contains("hidden")||bt(k,t,R),w.classList.contains("hidden")||Tt(w,t,R)}function Be(d){if(!t)return;let{snapshot:h}=t,F=[];h.mergeLockTaskId&&F.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${h.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${h.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let Q of d)F.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Q.lastTaskId||0}" title="${s(Q.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${s(Q.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Q.skippedCount} \u6B21\uFF09
        </button>
      `);let ne=h.staleSessionTaskIds||[];if(ne.length>0&&F.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ne[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${ne.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ne.slice(0,3).join(", #")}${ne.length>3?"\u2026":""}\uFF09
        </button>
      `),F.length===0){A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML=`
      <div class="alert-strip-items">${F.join("")}</div>
      ${d.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,A.querySelectorAll("[data-alert-unlock-lock]").forEach(Q=>{Q.onclick=()=>{let ee=Number(Q.dataset.alertUnlockLock);(async()=>await Fe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${ee} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&R.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),A.querySelectorAll("[data-alert-schedule-task]").forEach(Q=>{Q.onclick=()=>{let ee=Number(Q.dataset.alertScheduleTask);ee>0?ve(ee,!1):t&&L.open(t)}}),A.querySelectorAll("[data-alert-jump-task]").forEach(Q=>{Q.onclick=()=>{ve(Number(Q.dataset.alertJumpTask),!1)}});let _=A.querySelector("#alertOpenScheduleBtn");_&&(_.onclick=()=>{t&&L.open(t)})}function se(){let d=new Map;return C.querySelectorAll("[data-col-scroll]").forEach(h=>{h.dataset.colScroll&&d.set(h.dataset.colScroll,h.scrollTop)}),{mainLeft:C.scrollLeft,mainTop:C.scrollTop,colScrolls:d}}function $e(d){C.scrollLeft=d.mainLeft,C.scrollTop=d.mainTop,C.querySelectorAll("[data-col-scroll]").forEach(h=>{let F=h.dataset.colScroll;F&&d.colScrolls.has(F)&&(h.scrollTop=d.colScrolls.get(F))})}function Se(){if(!t)return;le(),o||(o=!0,r=t.snapshot.tasks.some(F=>F.status==="Failed"||F.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let d=se();i==="board"?(P.classList.remove("force-hidden"),sn(C,P,t,{activeMobileTab:r,doneColumnCollapsed:m,cancelledExpanded:T},{onSelectTask:h=>{ve(h,!1)},onForceWake:h=>{(async()=>{try{await e.forceWake(h,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),I(`\u5DE5\u5355 #${h} \u5DF2\u5F3A\u5236\u5524\u9192`),await V(!1,!0)}catch(F){I(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${F.message}`)}})()},onApprovePlan:h=>{(async()=>{try{await e.approvePlan(h,!0),I(`\u5DE5\u5355 #${h} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await V(!1,!0)}catch(F){I(`\u6279\u51C6\u5931\u8D25\uFF1A${F.message}`)}})()},onRetryTask:h=>{(async()=>{try{await e.retryTask(h),I(`\u5DE5\u5355 #${h} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await V(!1,!0)}catch(F){I(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${F.message}`)}})()},onStartTaskNow:h=>{(async()=>{try{await e.startTaskNow(h),I(`\u5DE5\u5355 #${h} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await V(!1,!0)}catch(F){I(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${F.message}`)}})()},onArchiveTask:(h,F)=>{(async()=>{try{let ne=await e.archiveTask(h,F);I(ne.message||(F?`\u5DE5\u5355 #${h} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`)),F&&a===h&&q(),await V(!1,!0),u.refreshIfOpen()}catch(ne){I(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ne.message}`)}})()},onBulkArchiveDone:h=>{h.length&&(async()=>{I(`\u6B63\u5728\u5F52\u6863 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let F=await e.archiveTasksBatch(h,!0);a!==null&&h.includes(a)&&q(),I(F.message||`\u5DF2\u5F52\u6863 ${F.archivedTaskCount??h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await V(!1,!0),u.refreshIfOpen()}catch(F){I(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${F.message}`)}})()},onMobileTabChange:h=>{r=h,Se()},onToggleDoneCollapsed:()=>{m=!m,Se()},onToggleCancelledExpanded:()=>{T=!T,Se()}}),$e(d)):i==="tree"?(P.classList.add("force-hidden"),xt(C,t,h=>{ve(h,!1)},h=>{t&&W.openCreate(t,h)}),$e(d)):(P.classList.add("force-hidden"),n?on(C,n,t.snapshot.tags||[],{onSelectTask:h=>{ve(h,!1)},includeArchived:E,onToggleIncludeArchived:()=>{E=!E,V(!1,!0)}}):(C.className="tree-page",C.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),lt(),$.refresh(t),H.refresh(t),L.refresh(t)}async function ve(d,h){try{a=d;let F=await e.getTask(d),ne=new Map((t?.snapshot.tasks||[]).map(ee=>[ee.id,ee])),_=t?.mergeQueue?.active??null,Q=t?.mergeQueue?.queued?.find(ee=>ee.taskId===d);Vt(F,e,{onRefresh:()=>V(!0,!0),onSelectTask:ee=>{ve(ee,!1)},onEditTask:ee=>{t&&W.openEdit(t,ee)},onCreateSubtask:ee=>{t&&W.openCreate(t,ee)},onCloseDrawer:q},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:ne,activeMerge:_,mergeQueueEntry:Q}),lt()}catch(F){h||I(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${F.message}`)}}async function V(d=!1,h=!1){if(!b){b=!0;try{let F=ht(x,!1),ne=await e.getSnapshot(F),_=K(ne),Q=h||!t||_!==M;t=ne,M=_;let ee=!1;if(i==="timeline"){let ue=ht(x,E),Te=await e.getTimeline(ue),ge=JSON.stringify(Te);ee=h||!n||ge!==p,n=Te,p=ge}Q||ee?Se():le(),a!==null&&await ve(a,!0)}catch(F){let ne=F.message||String(F);t?d||I(`\u5237\u65B0\u5931\u8D25\uFF1A${ne}`):X("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ne)}finally{b=!1}}}let Ce=(d,h,F)=>{let ne=d.classList.contains("hidden");if(c(d),!ne){d.classList.add("hidden");return}F&&F(),d.classList.remove("hidden"),Xt(d,h)};j.onclick=d=>{d.stopPropagation(),Ce(k,j,()=>{t&&bt(k,t,R)})},g.onclick=d=>{d.stopPropagation(),Ce(w,g,()=>{t&&Tt(w,t,R)})},f.onclick=d=>{d.stopPropagation(),Ce(U,f)},S.onclick=d=>{d.stopPropagation(),Ce(l,S)},document.addEventListener("click",d=>{let h=d.target;!k.contains(h)&&!w.contains(h)&&!U.contains(h)&&!l.contains(h)&&c()}),document.getElementById("refreshBtn").onclick=()=>{V(!1,!0)},document.getElementById("createBtn").onclick=()=>{c(),t&&W.openCreate(t,null)},O.onclick=()=>{c(),u.open()},document.getElementById("menuArchiveBtn").onclick=()=>{c(),u.open()},document.getElementById("menuPerfPlanBtn").onclick=()=>{c(),te()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{c(),he()},document.getElementById("menuScheduleBtn").onclick=()=>{c(),t&&L.open(t)},document.getElementById("menuTagBtn").onclick=()=>{c(),t&&$.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{c(),t&&H.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{c(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",d=>{d.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",d=>{d.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let d=document.getElementById("confirmFastForwardBtn"),h=document.getElementById("fastForwardCleanUntracked").checked;d.disabled=!0,d.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(h).then(F=>(document.getElementById("fastForwardModal").classList.add("hidden"),I(F.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),V(!1,!0))).catch(F=>{I(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${F.message}`)}).finally(()=>{d.disabled=!1,d.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=q,document.getElementById("detailDrawer").addEventListener("click",d=>{d.target===document.getElementById("detailDrawer")&&q()});let ye=d=>{i!==d&&(i=d,Se(),d==="timeline"&&V(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>ye("board"),document.getElementById("viewTreeBtn").onclick=()=>ye("tree"),document.getElementById("viewTimelineBtn").onclick=()=>ye("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let d=!t.snapshot.dispatchPaused;R.onUpdateRuntime(d).then(()=>{I(d?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},N.onchange=()=>{x.timePreset=N.value,J.classList.toggle("hidden",x.timePreset!=="custom"),V(!1,!0)},Y.onchange=()=>{x.customFrom=Y.value,V(!1,!0)},ae.onchange=()=>{x.customTo=ae.value,V(!1,!0)},ie.onchange=()=>{x.filterTerminalOnly=ie.checked,V(!1,!0)},G.onchange=()=>{x.selectedTagId=G.value?Number(G.value):null,V(!1,!0)},oe.onchange=()=>{x.includeChildTags=oe.checked,V(!1,!0)},ce.oninput=()=>{x.search=ce.value,window.clearTimeout(v),v=window.setTimeout(()=>{V(!0,!0)},250)},pe.onclick=()=>{x.timePreset="all",x.customFrom="",x.customTo="",x.filterTerminalOnly=!0,x.search="",x.selectedTagId=null,x.includeChildTags=!0,N.value="all",J.classList.add("hidden"),Y.value="",ae.value="",ie.checked=!0,G.value="",oe.checked=!0,ce.value="",V(!1,!0)},document.getElementById("attachForm").addEventListener("submit",d=>{d.preventDefault(),(async()=>{try{let h=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),I(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${h.id}`),await V(!1,!0)}catch(h){I(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${h.message}`)}})()}),window.addEventListener("keydown",d=>{let h=d.target?.tagName,F=h==="INPUT"||h==="TEXTAREA"||h==="SELECT";if(d.key==="Escape"){c();for(let ne of["taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let _=document.getElementById(ne);if(_&&!_.classList.contains("hidden")){_.classList.add("hidden");return}}if(a!==null){q();return}u.isOpen()&&u.close();return}F||d.ctrlKey||d.metaKey||d.altKey||(d.key==="/"?(d.preventDefault(),ce.focus(),ce.select()):d.key==="1"?ye("board"):d.key==="2"?ye("tree"):d.key==="3"&&ye("timeline"))}),window.addEventListener("error",d=>{X("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",d.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",d=>{let h=d.reason instanceof Error?d.reason.message:String(d.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");X("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",h)}),(async()=>{try{await e.connect(d=>{t=d,M=K(d),Se()},()=>{V(!0,!1)},d=>{let h=document.getElementById("bootSubText");h&&!t&&(h.textContent=d)}),t||await V(!1,!0)}catch(d){X("\u8FDE\u63A5 AgentBoard \u5931\u8D25",d.message||String(d))}})()}function wt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function z(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var dt=class{mode="web";async connect(t,n){let a=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return z(`/api/board${wt(t)}`)}listArchivedTasks(t){return z(`/api/tasks/archived${wt(t)}`)}getTask(t){return z(`/api/tasks/${t}`)}createTask(t){return z("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return z(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return z("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return z(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return z(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return z(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return z(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return z(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return z(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return z(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return z(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return z(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return z("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a){return z(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a})})}forceWake(t,n){return z(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return z(`/api/analytics/timeline${wt(t)}`)}inspectCommits(t){return z(`/api/tasks/${t}/commits`)}sendMessage(t,n,a){return z(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n})})}ackMessages(t){return z(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return z("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return z(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return z(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,a,i){return z("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return z(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,r){return z("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:r})})}listOrphanWorktrees(){return z("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return z("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return z("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return z("/api/performance-plans")}setPerformancePlanEnabled(t){return z("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return z("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return z(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return z(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return z("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return z(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return z(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return z("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return z("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return z(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return z(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return z(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return z(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return z(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return z("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return z("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}};rn(new dt);})();
