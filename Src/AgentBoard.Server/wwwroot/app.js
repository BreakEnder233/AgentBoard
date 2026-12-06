(()=>{var nt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],de={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Fe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},bt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ce(e){return e?e.slice(0,10):""}function ye(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Ke(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function st(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${r}:${i}:${o}`}function Te(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function be(e){return e==null||!Number.isFinite(e)?"":Te(Math.max(0,e)/1e3)}function ze(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Te(t)}`}function B(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function at(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){B(e);return}navigator.clipboard.writeText(e).then(()=>B(`${t}\uFF1A${e}`)).catch(()=>B(e))}function Le(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let g=o.parentId&&n.has(o.parentId)?o.parentId:null,f=t.get(g)||[];f.push(o),t.set(g,f)}for(let o of t.values())o.sort((g,f)=>g.sortOrder-f.sortOrder||g.id-f.id);let a=[],r=new Set,i=(o,g,f)=>{let M=t.get(o)||[];for(let v of M){if(r.has(v.id))continue;r.add(v.id);let h=f?`${f} / ${v.name}`:v.name;a.push({tag:v,depth:g,fullPath:h}),i(v.id,g+1,h)}};return i(null,0,""),a}function ot(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=r.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),n.toUtc=r.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function Ne(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let a=document.getElementById("confirmModal"),r=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),g=document.getElementById("confirmModalCancelBtn"),f=document.getElementById("confirmModalCloseBtn");return!a||!r||!i||!o||!g||!f?Promise.resolve(!1):(r.textContent=t,i.textContent=e,o.textContent=n,a.classList.remove("hidden"),new Promise(M=>{let v=!1,h=m=>{v||(v=!0,a.classList.add("hidden"),o.onclick=null,g.onclick=null,f.onclick=null,a.onclick=null,window.removeEventListener("keydown",$,!0),M(m))},$=m=>{m.key==="Escape"&&(m.preventDefault(),m.stopPropagation(),h(!1))};o.onclick=()=>h(!0),g.onclick=()=>h(!1),f.onclick=()=>h(!1),a.onclick=m=>{m.target===a&&h(!1)},window.addEventListener("keydown",$,!0),o.focus()}))}function Ue(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var He=40;function kt(e,t){let n=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),r=document.getElementById("archiveSearchInput"),i=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),g=document.getElementById("archivePrevBtn"),f=document.getElementById("archiveNextBtn"),M=document.getElementById("archivePageInfo"),v=0,h=0,$="",m,c=!1,S=()=>!n.classList.contains("hidden");async function H(){if(!c){c=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let k=await e.listArchivedTasks({search:$.trim()||void 0,limit:He,offset:v});h=k.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${h} \u6761\uFF09`,A(k.tasks)}catch(k){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${s(k.message)}</div>`}finally{c=!1}}}function A(k){let I=h===0?0:v+1,L=Math.min(h,v+k.length);i.textContent=h>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${I}\u2013${L} \u6761\uFF0C\u5171 ${h} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:$.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let w=Math.max(1,Math.ceil(h/He)),q=Math.floor(v/He)+1;if(M.textContent=`\u7B2C ${q} / ${w} \u9875`,g.disabled=v<=0,f.disabled=v+He>=h,k.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=k.map(l=>`
      <div class="archive-row" data-archive-open="${l.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${l.id}</span>
            <span class="status-badge st-${s(l.status)}">${s(de[l.status]||l.status)}</span>
            <span class="archive-row-title" title="${s(l.title)}">${s(l.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${s(ye(l.archivedAtUtc||l.updatedAtUtc))}</span>
            ${l.mergedCommitHash?`<span class="tag tag-hash">${s(Ce(l.mergedCommitHash))}</span>`:""}
            ${l.deliveredBranchHash&&!l.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ce(l.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${l.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=j=>{j.stopPropagation();let b=Number(l.dataset.unarchiveId);(async()=>{try{let x=await e.archiveTask(b,!1,!1);B(x.message||`\u5DE5\u5355 #${b} \u5DF2\u53D6\u6D88\u5F52\u6863`),await H(),await t.onBoardChanged()}catch(x){B(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${x.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{H()},n.addEventListener("click",k=>{k.target===n&&n.classList.add("hidden")}),g.onclick=()=>{v<=0||(v=Math.max(0,v-He),H())},f.onclick=()=>{v+He>=h||(v+=He,H())},r.oninput=()=>{$=r.value,v=0,window.clearTimeout(m),m=window.setTimeout(()=>{H()},260)},{open:()=>{v=0,n.classList.remove("hidden"),H()},close:()=>{n.classList.add("hidden")},isOpen:S,refreshIfOpen:()=>{S()&&H()}}}function Tt(e,t){return t.priority-e.priority||e.id-t.id}function Ye(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(j=>j!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),r=new Map,i=new Map,o=new Map,g=new Map,f=new Map;for(let l of e)r.set(l.id,[]),i.set(l.id,[]),o.set(l.id,[]),g.set(l.id,0),f.set(l.id,[]);let M=new Map,v=(l,j)=>{let b=M.get(l);if(b)return b;if(j.has(l))return new Set;j.add(l);let x=new Set,O=t?.get(l);if(O)for(let U of O.dependencyIds||[])if(n.has(U))x.add(U);else for(let z of v(U,j))x.add(z);return j.delete(l),M.set(l,x),x},h=!1;for(let l of e){let j=new Set,b=r.get(l.id),x=i.get(l.id),O=o.get(l.id);for(let U of l.dependencyIds||[])if(U!==l.id){if(n.has(U))b.includes(U)||b.push(U),j.add(U);else if(O.includes(U)||O.push(U),t){let z=v(U,new Set);for(let ne of z)ne!==l.id&&!b.includes(ne)&&!x.includes(ne)&&(x.push(ne),j.add(ne))}}for(let U of j)h=!0,f.get(U).push(l.id),g.set(l.id,(g.get(l.id)||0)+1)}let $=new Map,m=[];for(let l of e)$.set(l.id,0),(g.get(l.id)||0)===0&&m.push(l);let c=()=>{m.sort((l,j)=>($.get(l.id)||0)-($.get(j.id)||0)||Tt(l,j))};c();let S=[];for(;m.length>0;){let l=m.shift();S.push(l.id);let j=$.get(l.id)||0,b=!1;for(let x of f.get(l.id)||[]){let O=Math.max($.get(x)||0,j+1);$.set(x,O);let U=(g.get(x)||0)-1;g.set(x,U),U===0&&(m.push(a.get(x)),b=!0)}b&&c()}let H=new Set(S),A=S.reduce((l,j)=>Math.max(l,$.get(j)||0),0),k=e.filter(l=>!H.has(l.id)),I=k.length>0;I&&k.sort((l,j)=>(g.get(l.id)||0)-(g.get(j.id)||0)||Tt(l,j));let L=[];for(let l of S)L.push({task:a.get(l),waveIndex:$.get(l)||0,inSiblingDeps:r.get(l)||[],indirectSiblingDeps:i.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let w=S.length>0?A+1:0;for(let l of k)L.push({task:l,waveIndex:w,inSiblingDeps:r.get(l.id)||[],indirectSiblingDeps:i.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let q=L.length>0?Math.max(...L.map(l=>l.waveIndex))+1:0;return{nodes:L,waveCount:q,hasInternalDeps:h,hasCycle:I}}function Oe(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,r=0;for(let g of e)g.status==="Done"?t++:g.status==="Cancelled"?n++:g.status==="Failed"?a++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:a,completionPercent:o}}function We(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let g=o.join(" \xB7 "),f=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",M=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${s(g)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(M)} \xB7 ${n}%</span>
        ${f}
      </span>
    `;if(t==="detail"){let v=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&v.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&v.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&v.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(g)}">
        <div class="subtask-progress-head">
          <span>${v.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(g)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(M)} ${f}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function $t(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function St(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Mt(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function It(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/n*100,i=1/n*100,g=t.find(M=>M.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&g>0&&e.currentStepStartedAtUtc){let M=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),v=Math.min(.95,Math.max(.08,M/g));return{pct:Math.min(97,Math.max(5,Math.round(r+i*v))),basePct:r,spanPct:i,currentStepEstMs:g}}let f=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:r,spanPct:i,currentStepEstMs:g}}function _e(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return Te(Math.max(0,(a-n)/1e3))}function Gt(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${be(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${be(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(r)}</span>`}).join("")}
    </div>
  `}function Ge(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(v,h)=>`<span class="merge-stage-seg ${h+1<r?"is-done":h+1===r?"is-active":""}"></span>`).join(""),o=_e(e.startedAtUtc),g=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",M=n&&n.status==="Running"?Qe(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(g)}">${s(o)}${s(g)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${f}
      </div>
      ${M}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${be(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Qe(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Mt(e);if(e.status==="Running"){let i=It(e),o=e.totalStepCount||e.plannedSteps?.length||0,g=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),f=o>0?`${g}/${o}`:"\u6267\u884C\u4E2D",v=e.plannedSteps?.find(H=>H.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,h=e.startedAtUtc||"",$=e.estimatedTotalMs||0,m=_e(h),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",S=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${r} ${f}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||v}`)}">
        <div class="test-progress-head">
          <span>${s(r)} \xB7 <strong>${s(v)}</strong> (${s(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(h)}"
            data-live-est-ms="${$>0?$:""}">${s(m)}${s(c)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${S}"
            style="width:${i.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||h)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Gt(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${be(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${r}\u6392\u961F ${i}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(r)}\u6392\u961F <strong>${s(i)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=_e(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${s(r)}\u901A\u8FC7${s(i)}</span>
          <span class="test-progress-meta">${o?s(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${s(r)}\u5931\u8D25</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function wt(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(g,f)=>`<span class="merge-stage-seg ${f+1<a?"is-done":f+1===a?"is-active":""}"></span>`).join(""),i=_e(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${a}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(o)}">${s(i)}${s(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${s(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${s(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${be(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function xt(e){if(!e)return"";let t=Mt(e),n=It(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=_e(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",g=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,M=f?`
      <div class="test-step-list">
        ${f.map(h=>{let $=h.status==="Succeeded"?"is-pass":h.status==="Running"?"is-run":h.status==="Failed"?"is-fail":"is-pending",m=h.status==="Succeeded"?"\u2713":h.status==="Running"?"\u27F3":h.status==="Failed"?"\u2715":"\u25CB",c="";if(h.actualDurationMs)c=`${(h.actualDurationMs/1e3).toFixed(1)}s${h.exitCode!==null&&h.exitCode!==void 0&&h.exitCode!==0?` \xB7 exit=${h.exitCode}`:""}`;else if(h.status==="Running"){let S=h.estimatedDurationMs?` / \u9884\u8BA1 ~${be(h.estimatedDurationMs)}`:"";c=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(S)}">\u8FDB\u884C\u4E2D${s(S)}</span>`}else h.estimatedDurationMs?c=`\u9884\u8BA1 ~${be(h.estimatedDurationMs)}`:c=h.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${$}" title="${s(h.command)}">
              <span>${m} [${h.index}] <strong>${s(h.shortLabel)}</strong> <span class="text-faint mono">${s(h.command)}</span></span>
              <span class="test-progress-meta">${c}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((h,$)=>`
            <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
              <span>${h.succeeded?"\u2713":"\u2715"} [${$+1}] ${s(h.command)}</span>
              <span class="test-progress-meta">exit=${h.exitCode} \xB7 ${(h.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",v=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${be(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${i?` \xB7 ${s(i)}`:""}${s(v)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${s(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${s(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${g}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${s(e.logFilePath)}</div>`:""}
        ${M}
      </div>
    </div>
  `}var it=null,Bt=new Map,Xe=new Set;function Ct(){it=null}function Pt(e,t,n,a){let{detail:r,sessionOpenHint:i}=e,o=r.task,g=document.getElementById("detailBody"),f=document.getElementById("detailId");f.textContent=`#${o.id}`,f.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,f.onclick=()=>at(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let M=document.getElementById("detailStatus");if(M.textContent=de[o.status]||o.status,M.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(it===o.id&&!!g.querySelector("#detailSlotTop"))){it=o.id,g.innerHTML=`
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
    `;let c=Bt.get(o.id);if(c){let S=document.getElementById("commitInspectArea");S&&(S.innerHTML=At(c))}Zt(o.id,t,n)}let h=g.scrollTop,$=document.getElementById("detailMsgList"),m=$.scrollTop;Lt(e,t,n,a,i),g.scrollTop=h,$.scrollTop=m,document.getElementById("detailDrawer").classList.remove("hidden")}function Lt(e,t,n,a,r){let{detail:i,liveSessionState:o,waiterConnected:g,collabWaiterConnected:f,mergeWaiterConnected:M,pendingMergeRetry:v,isStaleSession:h,sessionActivity:$}=e,m=i.task,c=[];["Done","Cancelled"].includes(m.status)||c.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&c.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Waiting"&&c.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&c.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),m.status==="PlanReady"&&c.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&c.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&c.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let S=m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,H=o==="NotFound";m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(h||S||H)&&c.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(m.status==="Failed"||m.status==="Cancelled")&&c.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),c.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let k=(i.subtasks?.length||0)>0;m.isArchived?(c.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),k&&c.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${i.subtasks.length})</button>`)):(c.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),k&&c.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${i.subtasks.length})</button>`));let I=[];m.isArchived&&I.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${ye(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),v&&I.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let L=a.schedules.filter(u=>u.hasOverlapWarning&&u.lastTaskId===m.id);for(let u of L)I.push(`<div class="banner banner-err">\u26A0 ${s(u.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${u.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);S?I.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):H?I.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):h&&I.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),i.unreadMessageCount>0&&!f&&I.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${i.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let w=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,q=m.status==="MergeQueued"||w?wt(w,a.mergeQueueEntry):"",l=xt(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${c.join("")}</div>
    ${I.join("")}
    ${q}
    ${l}
  `;let j=i.tags?.length?i.tags.map(u=>`<span class="tag tag-custom" style="border-color:${s(u.color)};color:${s(u.color)};">${s(u.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',b=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">\u2191 #${i.parentTask.id} [${s(de[i.parentTask.status]||i.parentTask.status)}] ${s(i.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',x=m.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(u=>`#${u}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(m.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${s(ze(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${f?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${s(m.waitReason)}`:""}
      </div>
    `:"",O=m.scheduledTaskId?a.schedules.find(u=>u.id===m.scheduledTaskId):null,U=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(O?`${O.name} (#${O.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(m.scheduledIssueKey)}</span>`:""}
        ${nn(O)}
      </div>
    `:"",z=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${M?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",ne=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),oe=ne.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${ne.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${ne.map(u=>`<code>${s(u)}</code>`).join("\u3001")}</div>`:"",ce=Xt(i.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${j}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${b}</div>
        ${U}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(m.adapterName)} / <strong>${s(m.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${s(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${g?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${z}
        ${x}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(m.sessionTitle||"-")}${o?` [${s(o)}]`:""}${tn($)}<br/>
          ${$?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(ye($.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${s(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${oe}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(m.branchName||"-")}<br/>${s(m.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${m.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(m.mergedCommitHash)}`:m.deliveredBranchHash?`\u5206\u652F\uFF1A${s(m.deliveredBranchHash)}`:"-"}
        </div>
        ${m.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(m.planSummary)}${m.planDocPath?`
${s(m.planDocPath)}`:""}</div>`:""}
        ${m.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(m.completionSummary)}</div>`:""}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(m.lastError)}</div>`:""}
      </div>
    </div>
    ${ce}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${i.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(i.messages||[]).some(u=>!u.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(i.messages||[]).length>0?i.messages.map(u=>{let R=u.senderRole==="User"?"\u7528\u6237":u.fromTaskId?`\u5DE5\u5355 #${u.fromTaskId}`:u.senderRole,G=u.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':u.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${u.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(R)}</strong> \xB7 <span class="tag">${s(bt[u.kind]||u.kind)}</span> ${G}</span>
              <span class="text-muted">${ye(u.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${s(u.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let se=new Map(a.allTasksById);for(let u of i.subtasks||[])se.set(u.id,u);let ve=(i.subtasks||[]).filter(u=>!u.isArchived),ae=(i.subtasks||[]).filter(u=>u.isArchived),ue=i.subtaskProgress||Oe(i.subtasks||[]),xe=We(ue,"detail"),P=u=>{if(u.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let R=Ye(u,se),G=R.hasInternalDeps&&R.waveCount>1,ie=new Map;for(let Q of R.nodes)ie.set(Q.waveIndex,(ie.get(Q.waveIndex)||0)+1);let pe=-1,_=[];R.hasCycle&&_.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let Q of R.nodes){if(G&&Q.waveIndex!==pe){pe=Q.waveIndex;let ee=ie.get(Q.waveIndex)||1,me=Q.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${Q.waveIndex+1} \u6279${ee>1?` \xB7 \u53EF\u5E76\u884C \xD7${ee}`:""}`;_.push(`<div class="wave-group-head"><span class="wave-pill">${s(me)}</span></div>`)}let Y=Q.task,V=[...Q.inSiblingDeps.map(ee=>Et(ee,se,!1)),...Q.externalDeps.map(ee=>Et(ee,se,!0))].join("");_.push(`
        <div class="subtask-row" data-jump-task="${Y.id}">
          <span class="task-key task-key-sm">#${Y.id}</span>
          <span class="status-badge st-${s(Y.status)}">${s(de[Y.status]||Y.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Y.title)}</span>
          ${V}
          ${Y.mergedCommitHash?`<span class="tag tag-hash">${s(Ce(Y.mergedCommitHash))}</span>`:""}
          ${!Y.mergedCommitHash&&Y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ce(Y.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return _.join("")},D=Xe.has(m.id),d=ae.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${ae.length})</span>
        <span>${D?"\u25BE":"\u25B8"}</span>
      </button>
      ${D?`<div class="stack-sm">${P(ae)}</div>`:""}
    `:"",W=i.prerequisites.length?i.prerequisites.map(u=>`
        <div class="subtask-row" data-jump-task="${u.taskId}">
          <span class="task-key task-key-sm">#${u.taskId}</span>
          <span class="status-badge st-${s(u.status)}">${s(de[u.status]||u.status)}</span>
          <span>${s(u.title)}</span>
          ${u.mergedCommitHash?`<span class="tag tag-hash">${s(Ce(u.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',F=i.dependents.length?i.dependents.map(u=>`<button type="button" class="link-chip" data-jump-task="${u.id}">#${u.id} ${s(u.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ve.length}${ae.length>0?` \xB7 \u5DF2\u5F52\u6863 ${ae.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${xe}
      <div class="stack-sm">${P(ve)}</div>
      ${d}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${W}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${F}</div>
    </div>
  `;let y=m.status!=="Done"&&m.status!=="Cancelled",C=document.getElementById("detailSlotCancel");y&&!C.querySelector("#actCancel")?C.innerHTML=`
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
    `:y||(C.innerHTML="");let E=i.events.slice().reverse().map(u=>`
    <div class="event-item">
      <div class="event-time">${ye(u.createdAtUtc)} \xB7 ${s(u.kind)}</div>
      <div>${s(u.message)}</div>
      ${u.detail?`<pre class="event-detail">${s(u.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${i.events.length} \u6761\uFF09</h3>
      <div>${E}</div>
    </div>
  `,en(m,r,t,n,e,a)}function Et(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${de[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function Xt(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let g=new Date(o.startedAtUtc).getTime(),f=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(f-g)/1e3)}}),a=n.reduce((o,g)=>o+g.sec,0)||1,r=n.map(({span:o,sec:g})=>{let f=g/a*100,M=Fe[o.status]||"#64748b",v=`${de[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${Te(g)}`;return`<div style="width:${f.toFixed(2)}%;background:${M};height:100%;" title="${s(v)}"></div>`}).join(""),i=n.map(({span:o,sec:g})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Fe[o.status]||"#64748b"};margin-right:5px;"></i>${s(de[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${ye(o.startedAtUtc)} \u2192 ${o.endedAtUtc?ye(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Te(g)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Te(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function At(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${ye(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Zt(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let i=document.getElementById("commitInspectArea");i.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);Bt.set(e,o),i.innerHTML=At(o)}catch(o){i.innerHTML=`<div class="banner banner-err">${s(o.message)}</div>`}})()});let r=document.getElementById("sendMsgForm");r&&(r.onsubmit=i=>{i.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,g=document.getElementById("msgContent"),f=g.value.trim();if(!f)return;await t.sendMessage(e,f,o),g.value="",B("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(o){B(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function en(e,t,n,a,r,i){let o=(h,$)=>{let m=document.getElementById(h);m&&(m.onclick=()=>{$().catch(c=>B(c.message))})},g=document.getElementById("actEdit");g&&(g.onclick=()=>a.onEditTask(e));let f=document.getElementById("actCreateSub");f&&(f.onclick=()=>a.onCreateSubtask(e.id));let M=document.getElementById("copySessionBtn");M&&(M.onclick=()=>at(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let v=document.getElementById("toggleArchivedSubsBtn");v&&(v.onclick=()=>{Xe.has(e.id)?Xe.delete(e.id):Xe.add(e.id),Lt(r,n,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>a.onSelectTask(Number(h.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(h=>{h.onclick=$=>{$.stopPropagation(),a.onSelectTask(Number(h.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),B(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),B(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),B(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await n.approvePlan(e.id,!0),B(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),B(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),B(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await n.retryTask(e.id),B(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),B(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let h=await n.archiveTask(e.id,!0,!1);B(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let h=await n.archiveTask(e.id,!0,!0);B(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let h=await n.archiveTask(e.id,!1,!1);B(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let h=await n.archiveTask(e.id,!1,!0);B(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,$=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,h,$),B(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),B("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function tn(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function nn(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=Ue(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` \xB7 ${ye(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${s(r||"\uFF1A-")}</span>
      </div>
      ${i}
    </div>
  `}var Ht=null;function Rt(){Ht===null&&(Ht=window.setInterval(Ze,1e3))}function Ze(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",g=Number(t.dataset.liveEstMs||0);if(g>0){let f=g/1e3,M=Math.max(0,f-r);r>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Te(f)})${o}`):M>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u7EA6\u5269 ${Te(M)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${i}${Te(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let g=Math.min(.95,Math.max(.08,(e-o)/a)),f=Math.min(97,Math.max(4,Math.round(r+i*g)));t.style.width=`${f}%`})}function Dt(e,t){let n=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),r=document.getElementById("maintModelList"),i=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),g=document.getElementById("maintModelName"),f=document.getElementById("maintModelDesc"),M=document.getElementById("maintWorktreeList"),v=document.getElementById("scanWorktreesBtn"),h=document.getElementById("cleanAllWorktreesBtn"),$=document.getElementById("cleanDeleteBranches"),m=null,c=[],S=()=>{if(!m)return;let k=a.value||m.config.defaultAdapter||"antigravity",I=m.modelsByAdapter?.[k]||[];r.innerHTML=I.length>0?I.map(L=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(L.displayName)}</strong>
              <span class="tag mono">${s(L.modelId)}</span>
              <span class="tag">${s(L.source)}</span>
              ${L.description?`<span class="task-id">${s(L.description)}</span>`:""}
            </div>
            ${L.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(L.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',r.querySelectorAll("[data-del-model]").forEach(L=>{L.onclick=()=>{let w=L.dataset.delModel;(async()=>{try{await e.deleteModel(k,w),B(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${w}`),await t()}catch(q){B(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}})()}})},H=()=>{if(c.length===0){M.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}M.innerHTML=c.map((k,I)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(k.worktreePath)}</div>
          <div class="task-id">${s(k.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(k.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${I}">\u6E05\u7406</button>
      </div>
    `).join(""),M.querySelectorAll("[data-clean-idx]").forEach(k=>{k.onclick=()=>{let I=c[Number(k.dataset.cleanIdx)];I&&(async()=>{try{let L=await e.cleanupOrphanWorktrees([I.worktreePath],$.checked);B(`\u5DF2\u6E05\u7406 ${L.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await A()}catch(L){B(`\u6E05\u7406\u5931\u8D25\uFF1A${L.message}`)}})()}})},A=async()=>{M.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{c=await e.listOrphanWorktrees(),H()}catch(k){M.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(k.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),a.onchange=S,v.onclick=()=>{A()},h.onclick=()=>{(async()=>{try{let k=await e.cleanupOrphanWorktrees([],$.checked);B(`\u5171\u6E05\u7406 ${k.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await A()}catch(k){B(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()},i.addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let I=a.value||m?.config.defaultAdapter||"antigravity";await e.saveModel(I,o.value.trim(),g.value.trim(),f.value.trim()),i.reset(),B("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(I){B(`\u4FDD\u5B58\u5931\u8D25\uFF1A${I.message}`)}})()}),{open(k){m=k,a.innerHTML=k.adapters.map(I=>`<option value="${s(I.name)}" ${I.name===k.config.defaultAdapter?"selected":""}>${s(I.name)}</option>`).join(""),S(),n.classList.remove("hidden"),A()},refresh(k){m=k,n.classList.contains("hidden")||S()}}}var rt="pwsh -File Tools/AgentBoard/SyncAntigravity.ps1";function Ft(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,r=n.right-a;r>=10&&r+a<=window.innerWidth-10?(e.style.left=`${Math.round(r)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function lt(e,t,n){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],g=r?.running||[],f=r?.queued||[],M=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,v=i?g.find(A=>A.taskId===i.taskId&&A.kind==="MergeVerify"):void 0,h=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${s(i.taskTitle)}</strong></span>
         </div>
         ${Ge(i,void 0,v)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',$=o.length>0?o.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${A.queuePosition}</strong> <span class="task-key task-key-sm">#${A.taskId}</span> ${s(A.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${A.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${A.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${A.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${be(A.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${A.priority}</span>
          </div>
        </div>
      `).join(""):"",m=g.length>0?g.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${A.taskId}</span> <strong>${s(A.taskTitle)}</strong></span>
          </div>
          ${Qe(A,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',c=f.length>0?f.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${A.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${A.taskId}</span> ${s(A.taskTitle)}</span>
            <span class="test-progress-meta">${A.estimatedRemainingMs?`\u7EA6\u7B49 ~${be(A.estimatedRemainingMs)}`:s(A.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",S=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${g.length}/${M}</span>
    </div>
    ${S}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${h}
        ${$?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${$}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${g.length}/${M} \xB7 \u961F ${f.length}</span>
        </div>
        ${m}
        ${c?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${f.length}\uFF09</div>${c}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(A=>{A.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(A.dataset.popTask))}});let H=e.querySelector("#popUnlockMergeBtn");if(H&&a?.mergeLockTaskId){let A=a.mergeLockTaskId;H.onclick=()=>{(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${A} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function dt(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,g=r.maxConcurrency,f=o?.maxConcurrentTestRuns??r.maxConcurrentTestRuns??1,M=Math.max(1,r.totalLogicalProcessors??16),v=r.testMaxCpuCores??0,h=v>0&&v<M?`${v}/${M}`:`\u4E0D\u9650(${M})`,$=i.find(L=>L.name==="antigravity"),m=e.dataset.antigravityConnectOpen==="1",c=i.map(L=>`
    <span class="tag ${L.isAvailable?"tag-hash":"tag-warn"}" title="${s(L.statusSummary)}">
      ${s(L.name)}: ${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8D44\u6E90\u63A7\u5236</h3>
      <span class="text-muted">${s(r.repositoryName)} (${s(r.baseBranch)})</span>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
        <div class="text-muted">\u5F53\u524D\u5360\u69FD ${r.activeSlotCount} \u4E2A</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecConc">-</button>
        <span class="stepper-val">${g}</span>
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
        <span class="stepper-val">${f}</span>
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
        <span class="stepper-val">${h}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="btn btn-sm" id="resProbeAntigravityBtn" title="\u68C0\u6D4B\u6216\u4ECE\u6301\u4E45\u5316\u7F13\u5B58\u91CD\u8FDE Antigravity">\u91CD\u8FDE\u68C0\u6D4B</button>
          <button type="button" class="btn btn-sm ${$?.isAvailable?"":"btn-primary"}" id="resToggleConnectBtn" title="\u624B\u52A8\u8FDE\u63A5\u6216\u540C\u6B65 Antigravity">
            ${m?"\u6536\u8D77\u8FDE\u63A5":$?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"}
          </button>
        </div>
      </div>
      <div class="card-meta">${c}</div>
      <div id="resAntigravityForm" class="${m?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
          <span style="font-size:11px;font-weight:600;">\u540C\u6B65\u6216\u624B\u52A8\u8FDE\u63A5 Antigravity</span>
          <button type="button" class="btn btn-sm" id="resCopySyncCmdBtn" title="${s(rt)}">\u590D\u5236\u540C\u6B65\u547D\u4EE4</button>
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
  `,e.querySelector("#resDecConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,g-1))},e.querySelector("#resIncConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,g+1))},e.querySelector("#resDecTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,f-1))},e.querySelector("#resIncTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,f+1))},e.querySelector("#resDecCores").onclick=()=>{if(M<=1)return;let L=v<=0||v>=M?M-1:Math.max(1,v-1);n.onUpdateRuntime(void 0,void 0,void 0,L)},e.querySelector("#resIncCores").onclick=()=>{if(v<=0||v>=M)return;let L=v+1>=M?0:v+1;n.onUpdateRuntime(void 0,void 0,void 0,L)};let S=e.querySelector("#resProbeAntigravityBtn");S&&(S.onclick=()=>{n.onProbeAntigravity&&(S.disabled=!0,S.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{S.disabled=!1,S.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let H=e.querySelector("#resToggleConnectBtn"),A=e.querySelector("#resAntigravityForm");H&&A&&(H.onclick=()=>{let L=A.classList.contains("hidden");e.dataset.antigravityConnectOpen=L?"1":"0",A.classList.toggle("hidden",!L),H.textContent=L?"\u6536\u8D77\u8FDE\u63A5":$?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"});let k=e.querySelector("#resCopySyncCmdBtn");k&&(k.onclick=()=>{navigator.clipboard?.writeText(rt).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u540C\u6B65\u547D\u4EE4\uFF0C\u8BF7\u5728 Antigravity \u7EC8\u7AEF\u7C98\u8D34\u56DE\u8F66")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${rt}`)})});let I=e.querySelector("#resAgSubmitBtn");I&&(I.onclick=()=>{if(!n.onConnectAntigravity)return;let L=e.querySelector("#resAgAddress")?.value.trim()??"",w=e.querySelector("#resAgToken")?.value.trim()??"",q=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!L||!w){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}I.disabled=!0,I.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:L,csrfToken:w,projectId:q||void 0}).then(l=>{l?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{I.disabled=!1,I.textContent="\u8FDE\u63A5"})})}function Nt(e,t,n){let a=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),g=document.getElementById("schName"),f=document.getElementById("schKind"),M=document.getElementById("schIntervalWrap"),v=document.getElementById("schCronWrap"),h=document.getElementById("schIntervalMinutes"),$=document.getElementById("schCronExpr"),m=document.getElementById("schCronPreset"),c=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),H=document.getElementById("schTitleTemplate"),A=document.getElementById("schDesc"),k=document.getElementById("schPriority"),I=document.getElementById("schMode"),L=document.getElementById("schAutoMerge"),w=document.getElementById("schAdapter"),q=document.getElementById("schModel"),l=document.getElementById("schPreset"),j=document.getElementById("schTagPicker"),b=document.getElementById("schEnabled"),x=document.getElementById("schPublish"),O=null,U=null,z=new Set,ne=()=>{let P=f.value==="Cron";M.classList.toggle("hidden",P),v.classList.toggle("hidden",!P)},oe=(P,D)=>{if(!O)return;let d=O.modelsByAdapter?.[P]||[],W=d.map(F=>`<option value="${s(F.modelId)}">${s(F.displayName)} (${s(F.modelId)})</option>`);D&&!d.some(F=>F.modelId===D)&&W.unshift(`<option value="${s(D)}">${s(D)}</option>`),q.innerHTML=W.join("")||'<option value="pro">pro</option>',D?q.value=D:O.config.defaultModel&&d.some(F=>F.modelId===O.config.defaultModel)&&(q.value=O.config.defaultModel)},ce=(P,D,d)=>{if(!O)return;let W=[...new Set([O.config.defaultAdapter,...O.adapters.map(E=>E.name)])];w.innerHTML=W.map(E=>`<option value="${s(E)}">${s(E)}</option>`).join("");let F=P||O.config.defaultAdapter||"antigravity";w.value=F,oe(F,D);let y=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];l.innerHTML=y.map(E=>`<option value="${s(E)}">${E==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":E==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(E)}</option>`).join(""),l.value=d||"default";let C=Le(O.snapshot.tags||[]);if(C.length===0){j.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}j.innerHTML=C.map(({tag:E,depth:u})=>`
      <label class="picker-row" style="padding-left:${u*14+4}px;">
        <input type="checkbox" data-sch-tag="${E.id}" ${z.has(E.id)?"checked":""} />
        <span class="color-dot" style="background:${s(E.color)};"></span>
        <span class="picker-text">${s(E.name)}</span>
      </label>
    `).join(""),j.querySelectorAll("[data-sch-tag]").forEach(E=>{E.onchange=()=>{let u=Number(E.dataset.schTag);E.checked?z.add(u):z.delete(u)}})},se=()=>{U=null,z=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),f.value="Interval",h.value="60",$.value="0 9 * * *",m.value="",c.value="",S.value="120",k.value="50",I.value="AutoImplement",L.value=O?.config.autoMergeByDefault===!1?"false":"true",b.checked=!0,x.checked=!0,ne(),ce()},ve=P=>{U=P.id,z=new Set(P.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${P.id}\uFF1A${P.name}`,g.value=P.name,f.value=P.scheduleKind,h.value=String(P.intervalMinutes||60),$.value=P.cronExpression||"0 9 * * *",m.value="",c.value=P.precheckCommand||"",S.value=String(P.precheckTimeoutSeconds||120),H.value=P.taskTitleTemplate,A.value=P.taskDescription||"",k.value=String(P.priority),I.value=P.executionMode,L.value=P.autoMerge?"true":"false",b.checked=P.enabled,x.checked=P.publishImmediately,ne(),ce(P.adapterName,P.model,P.verifyPreset)},ae=P=>{if(P.scheduleKind==="Cron")return`Cron: ${P.cronExpression||"-"}`;let D=P.intervalMinutes;return D%1440===0?`\u6BCF ${D/1440} \u5929`:D%60===0?`\u6BCF ${D/60} \u5C0F\u65F6`:`\u6BCF ${D} \u5206\u949F`},ue=P=>{let D=!!(P.precheckCommand&&P.precheckCommand.trim()),d=P.lastPrecheckOutcome&&P.lastPrecheckOutcome!=="None";if(!D&&!d&&(P.healthySkipCount||0)<=0)return"";let W=Ue(P.lastPrecheckOutcome),F=`${P.precheckTimeoutSeconds||120}s`,y=P.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(ye(P.lastPrecheckAtUtc))}</span>`:"",C=D?`<div class="schedule-precheck-cmd" title="${s(P.precheckCommand)}">\u547D\u4EE4 (${F})\uFF1A${s(P.precheckCommand)}</div>`:"",E=P.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(P.lastPrecheckSummary)}">${s(P.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${W.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${W.tagClass}">${s(W.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${P.healthySkipCount||0} \u6B21</span>
          </span>
          ${y}
        </div>
        ${C}
        ${E}
      </div>
    `},xe=()=>{if(!O)return;let P=O.snapshot.scheduledTasks||[];if(P.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}r.innerHTML=P.map(d=>{let W=d.lastTaskStatus?de[d.lastTaskStatus]||d.lastTaskStatus:"\u5DF2\u79FB\u9664",F=!!(d.lastTaskId&&d.lastTaskStatus&&!["Done","Cancelled"].includes(d.lastTaskStatus)),y=!!(d.precheckCommand&&d.precheckCommand.trim()),C=Ue(d.lastPrecheckOutcome),E=d.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${d.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${d.lastTaskId} [${s(W)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',u=ue(d),R=d.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(d.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${d.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${d.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${d.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${d.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",G=y||d.lastPrecheckOutcome&&d.lastPrecheckOutcome!=="None"?`<span class="tag ${C.tagClass}">${s(C.label)}</span>`:"",ie=y||(d.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${d.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${d.hasOverlapWarning||d.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(d.name)}</strong>
              <span class="tag ${d.enabled?"tag-hash":""}">${d.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ae(d))}</span>
              ${G}
              ${!y&&F?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${d.id} \xB7 \u5EFA\u5355 ${d.triggerCount} \u6B21${ie}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(d.taskTitleTemplate)} \xB7 ${s(d.model)} \xB7 P${d.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${d.enabled?s(ye(d.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${d.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(ye(d.lastTriggeredAtUtc))}`:""}
          </div>
          ${u}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${E}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${d.id}" data-next-enabled="${d.enabled?"false":"true"}">${d.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${d.id}">${y?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${d.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${d.id}">\u5220\u9664</button>
            </div>
          </div>
          ${R}
        </div>
      `}).join("");let D=new Map(P.map(d=>[d.id,d]));r.querySelectorAll("[data-jump-sch-task]").forEach(d=>{d.onclick=()=>{a.classList.add("hidden"),n(Number(d.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.toggleSch),F=d.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(W,F),B(F?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(y){B(`\u5207\u6362\u5931\u8D25\uFF1A${y.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.triggerSch),F=d.textContent||"\u7ACB\u5373\u89E6\u53D1";d.disabled=!0,d.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let y=await e.triggerScheduleNow(W);B(y.message||(y.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(y){B(`\u89E6\u53D1\u5931\u8D25\uFF1A${y.message}`)}finally{d.disabled=!1,d.textContent=F}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(W),B("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(F){B(`\u6D88\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(d=>{d.onclick=()=>{let W=D.get(Number(d.dataset.editSch));W&&ve(W)}}),r.querySelectorAll("[data-del-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.delSch);(async()=>{try{await e.deleteSchedule(W),B("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),U===W&&se(),await t()}catch(F){B(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}})};return f.onchange=ne,w.onchange=()=>oe(w.value),m.onchange=()=>{m.value&&($.value=m.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>se(),i.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let D=c.value.trim(),d=Number(S.value),W=Number.isFinite(d)&&S.value.trim()!==""?Math.round(d):120,F={name:g.value.trim(),enabled:b.checked,scheduleKind:f.value,intervalMinutes:Number(h.value)||60,cronExpression:f.value==="Cron"?$.value.trim():null,taskTitleTemplate:H.value.trim(),taskDescription:A.value.trim(),priority:Number(k.value)||50,executionMode:I.value,autoMerge:L.value==="true",adapterName:w.value,model:q.value,verifyPreset:l.value,tagIds:[...z],publishImmediately:x.checked,precheckCommand:D||null,clearPrecheckCommand:U!==null&&!D,precheckTimeoutSeconds:W};U!==null?(await e.updateSchedule(U,F),B("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(F),B("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),se(),await t()}catch(D){B(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${D.message}`)}})()}),{open(P){O=P,se(),xe(),a.classList.remove("hidden")},refresh(P){O=P,a.classList.contains("hidden")||xe()}}}function Ot(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),g=document.getElementById("tagParent"),f=document.getElementById("tagColor"),M=document.getElementById("tagDesc"),v=document.getElementById("tagDefaultModel"),h=document.getElementById("tagDefaultPreset"),$=document.getElementById("tagPromptHint"),m=document.getElementById("tagSortOrder"),c=document.getElementById("tagDeletePolicy"),S=null,H=null,A=w=>{if(!S)return;let q=Le(S.snapshot.tags||[]);g.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...q.filter(x=>x.tag.id!==w).map(x=>`<option value="${x.tag.id}">${"\u3000".repeat(x.depth)}${s(x.tag.name)}</option>`)].join("");let l=S.config.defaultAdapter||"antigravity",j=S.modelsByAdapter?.[l]||[];v.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...j.map(x=>`<option value="${s(x.modelId)}">${s(x.displayName)} (${s(x.modelId)})</option>`)].join("");let b=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...b.map(x=>`<option value="${s(x)}">${x==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":x==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(x)}</option>`)].join("")},k=(w=null)=>{H=null,i.textContent=w?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${w}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),f.value="#4f8cff",m.value="0",A(null),g.value=w?String(w):""},I=w=>{H=w.id,i.textContent=`\u7F16\u8F91\u6807\u7B7E #${w.id}\uFF1A${w.name}`,A(w.id),o.value=w.name,g.value=w.parentId?String(w.parentId):"",f.value=w.color||"#4f8cff",M.value=w.description||"",v.value=w.defaultModel||"",h.value=w.defaultVerifyPreset||"",$.value=w.promptHint||"",m.value=String(w.sortOrder||0)},L=()=>{if(!S)return;let w=Le(S.snapshot.tags||[]);if(w.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=w.map(({tag:l,depth:j})=>`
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
    `).join("");let q=new Map((S.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>k(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let j=q.get(Number(l.dataset.editTag));j&&I(j)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let j=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(j,c.value),B("\u6807\u7B7E\u5DF2\u79FB\u9664"),H===j&&k(),await t()}catch(b){B(`\u5220\u9664\u5931\u8D25\uFF1A${b.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>k(),r.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let q=g.value?Number(g.value):null,l={name:o.value.trim(),color:f.value||"#4f8cff",description:M.value.trim(),sortOrder:Number(m.value)||0};H!==null?(q!==null?l.parentId=q:l.clearParentId=!0,v.value?l.defaultModel=v.value:l.clearDefaultModel=!0,h.value?l.defaultVerifyPreset=h.value:l.clearDefaultVerifyPreset=!0,$.value.trim()?l.promptHint=$.value.trim():l.clearPromptHint=!0,await e.updateTag(H,l),B("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(q!==null&&(l.parentId=q),v.value&&(l.defaultModel=v.value),h.value&&(l.defaultVerifyPreset=h.value),$.value.trim()&&(l.promptHint=$.value.trim()),await e.createTag(l),B("\u6807\u7B7E\u5DF2\u521B\u5EFA")),k(),await t()}catch(q){B(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${q.message}`)}})()}),{open(w){S=w,k(),L(),n.classList.remove("hidden")},refresh(w){S=w,n.classList.contains("hidden")||L()}}}function Wt(e,t){let n=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),o=document.getElementById("inDesc"),g=document.getElementById("inPriority"),f=document.getElementById("inMode"),M=document.getElementById("inAutoMerge"),v=document.getElementById("inParentTask"),h=document.getElementById("inAdapter"),$=document.getElementById("inModelSelect"),m=document.getElementById("customModelWrap"),c=document.getElementById("inCustomModel"),S=document.getElementById("inSaveCustomModel"),H=document.getElementById("inPreset"),A=document.getElementById("publishFieldWrap"),k=document.getElementById("inPublish"),I=document.getElementById("tagPicker"),L=document.getElementById("depSearchInput"),w=document.getElementById("depShowDone"),q=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),j=document.getElementById("submitTaskBtn"),b=null,x=null,O=new Set,U=new Set,z=!1,ne=!1,oe=(D,d)=>{if(!b)return;let W=b.modelsByAdapter?.[D]||[],F=W.some(C=>C.modelId.toLowerCase()===d.toLowerCase()),y=W.map(C=>`<option value="${s(C.modelId)}">${s(C.displayName)} (${s(C.modelId)})</option>`).join("");if($.innerHTML=`${y}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,F){let C=W.find(E=>E.modelId.toLowerCase()===d.toLowerCase());$.value=C.modelId,m.classList.add("hidden"),c.value=""}else d?($.value="__custom__",m.classList.remove("hidden"),c.value=d):W.length>0&&($.value=W[0].modelId,m.classList.add("hidden"))},ce=()=>{if(!b)return;let D=Le(b.snapshot.tags||[]);if(D.length===0){I.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}I.innerHTML=D.map(({tag:d,depth:W})=>{let F=U.has(d.id)?"checked":"",y=[d.defaultModel?`\u6A21\u578B:${d.defaultModel}`:"",d.defaultVerifyPreset?`\u9A8C\u8BC1:${d.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${W*14+4}px;">
          <input type="checkbox" value="${d.id}" ${F} />
          <span class="color-dot" style="background:${s(d.color)};"></span>
          <span>${s(d.name)}</span>
          ${y?`<span class="task-id">(${s(y)})</span>`:""}
        </label>
      `}).join(""),I.querySelectorAll('input[type="checkbox"]').forEach(d=>{d.onchange=()=>{let W=Number(d.value);d.checked?U.add(W):U.delete(W),!x&&b&&se(b.snapshot.tags)}})},se=D=>{let d=new Map(D.map(y=>[y.id,y])),W=null,F=null;for(let y of U){let C=y,E=new Set;for(;C&&!E.has(C);){E.add(C);let u=d.get(C);if(!u)break;!W&&u.defaultModel&&(W=u.defaultModel),!F&&u.defaultVerifyPreset&&(F=u.defaultVerifyPreset),C=u.parentId}}!z&&W&&oe(h.value,W),!ne&&F&&(H.value=F)},ve=()=>{if(!b)return;let D=b.snapshot.tasks,d=new Map((b.snapshot.tags||[]).map(u=>[u.id,u])),W=new Map(D.map(u=>[u.id,u])),F=L.value.trim().toLowerCase(),y=w.checked,C=x?.id??-1;O.size===0?q.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(q.innerHTML=[...O].map(u=>{let R=W.get(u),G=R?`#${R.id} ${R.title}`:`#${u}`;return`<span class="chip">#${u} ${s(R?R.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${u}" title="${s(G)}">\xD7</button></span>`}).join(""),q.querySelectorAll("[data-remove-dep]").forEach(u=>{u.onclick=()=>{O.delete(Number(u.dataset.removeDep)),ve()}}));let E=D.filter(u=>u.id!==C&&u.status!=="Cancelled").filter(u=>y||u.status!=="Done"||O.has(u.id)).filter(u=>{if(!F)return!0;let R=F.startsWith("#")?F.slice(1):F,G=(u.tagIds||[]).map(ie=>d.get(ie)?.name||"").join(" ").toLowerCase();return String(u.id).includes(R)||u.title.toLowerCase().includes(F)||(de[u.status]||u.status).toLowerCase().includes(F)||G.includes(F)}).sort((u,R)=>{let G=u.status==="Done"?1:0,ie=R.status==="Done"?1:0;return G!==ie?G-ie:R.id-u.id});l.innerHTML=E.length>0?E.slice(0,80).map(u=>{let R=O.has(u.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${u.id}" ${R} />
              <span class="status-badge st-${s(u.status)}">${s(de[u.status]||u.status)}</span>
              <span class="task-key task-key-sm">#${u.id}</span>
              <span class="picker-text">${s(u.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(u=>{u.onchange=()=>{let R=Number(u.value);u.checked?O.add(R):O.delete(R),ve()}})};h.onchange=()=>{let D=$.value==="__custom__"?c.value.trim():$.value;oe(h.value,D)},$.onchange=()=>{z=!0,$.value==="__custom__"?(m.classList.remove("hidden"),c.focus()):m.classList.add("hidden")},H.onchange=()=>{ne=!0},L.oninput=ve,w.onchange=ve;let ae=(D,d,W,F,y,C)=>{b=D,h.innerHTML=D.adapters.map(R=>`<option value="${s(R.name)}">${s(R.name)} (${R.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),h.value=F;let E=[...new Set(["default",...D.config.verifyPresets||[],"skip"])];H.innerHTML=E.map(R=>`<option value="${s(R)}">${R==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":R==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(R)}</option>`).join(""),H.value=E.includes(C)?C:"default";let u=D.snapshot.tasks.filter(R=>R.id!==d&&R.status!=="Cancelled");v.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...u.map(R=>`<option value="${R.id}">#${R.id} [${s(de[R.status]||R.status)}] ${s(R.title)}</option>`)].join(""),v.value=W?String(W):"",oe(F,y),L.value="",w.checked=!1,S.checked=!1,ce(),ve()},ue=(D,d=null)=>{x=null,z=!1,ne=!1,O=new Set,U=new Set,a.textContent=d?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${d}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",j.textContent="\u521B\u5EFA\u5DE5\u5355",A.classList.remove("hidden"),r.reset(),g.value="50",f.value="AutoImplement",M.value=D.config.autoMergeByDefault?"true":"false",k.checked=!0,ae(D,null,d,D.config.defaultAdapter||"antigravity",D.config.defaultModel||"pro","default"),n.classList.remove("hidden"),i.focus()},xe=(D,d)=>{x=d,z=!0,ne=!0,O=new Set(d.dependencyIds||[]),U=new Set(d.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${d.id}`,j.textContent="\u4FDD\u5B58\u4FEE\u6539",A.classList.add("hidden"),i.value=d.title,o.value=d.description,g.value=String(d.priority),f.value=d.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",M.value=d.autoMerge?"true":"false",ae(D,d.id,d.parentTaskId??null,d.adapterName,d.model,d.verifyPreset),n.classList.remove("hidden")},P=()=>{n.classList.add("hidden"),x=null};return document.getElementById("closeTaskModalBtn").onclick=P,document.getElementById("cancelTaskModalBtn").onclick=P,r.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let d=h.value,W=$.value==="__custom__",F=W?c.value.trim():$.value;if(!F){B("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}W&&S.checked&&await e.saveModel(d,F,F,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let y=v.value,C=y?Number(y):void 0,E={title:i.value.trim(),description:o.value.trim(),priority:Number(g.value),executionMode:f.value,autoMerge:M.value==="true",adapterName:d,model:F,verifyPreset:H.value,dependencyIds:[...O],tagIds:[...U]};if(x)C?E.parentTaskId=C:E.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(x.status)||delete E.dependencyIds,await e.updateTask(x.id,E),B(`\u5DE5\u5355 #${x.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{C&&(E.parentTaskId=C),E.publishImmediately=k.checked;let u=await e.createTask(E);B(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${u.id}`)}P(),await t()}catch(d){B(`\u64CD\u4F5C\u5931\u8D25\uFF1A${d.message}`)}})()}),{openCreate:ue,openEdit:xe,close:P}}function jt(e,t,n,a,r){let{snapshot:i,mergeQueue:o}=n,g=new Map(i.tags.map(b=>[b.id,b])),f=new Map((i.scheduledTasks||[]).map(b=>[b.id,b])),M=new Map;for(let b of i.scheduledTasks||[])if(b.hasOverlapWarning&&b.lastTaskId){let x=M.get(b.lastTaskId)||[];x.push(b),M.set(b.lastTaskId,x)}let v=new Set(i.staleSessionTaskIds||[]),h=i.sessionActivities||{},$=i.unreadMessageCounts||{},m=sn(i.tasks,i.subtaskProgressByTaskId),c=$t(n.testQueue),S=St(o),H=o?.active??null,A=H?.taskId??i.activeMergeTaskId??null,k=i.tasks.filter(b=>b.status==="Failed"||b.status==="PlanReady"||v.has(b.id)||M.has(b.id));t.innerHTML=[`<button class="tab-btn ${k.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${k.length})</button>`,...nt.map(b=>{let x=i.tasks.filter(O=>b.statuses.includes(O.status)).length;return`<button class="tab-btn ${a.activeMobileTab===b.key?"active":""}" data-tab="${b.key}">${s(b.title)} (${x})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${i.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(b=>{b.onclick=()=>r.onMobileTabChange(b.dataset.tab||"attention")});let I={boardState:n,tagById:g,scheduleById:f,blockingSchedulesByTaskId:M,staleSet:v,sessionActivities:h,unreadCounts:$,subtaskProgressMap:m,testRunByTaskMap:c,mergeEntryByTaskMap:S,activeMerge:H,activeMergeTaskId:A};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let b=qe(k,"attention",I),x=b.map(O=>je(O,I)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${b.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${x}</div>
      </section>
    `,qt(e,r);return}e.innerHTML=nt.map(b=>{let x=i.tasks.filter(oe=>b.statuses.includes(oe.status)),O=a.activeMobileTab!=="all"&&a.activeMobileTab!==b.key?"mobile-hidden":"";if(b.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${O}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${x.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let U="",z="";if(b.key==="active"){let oe=qe(x.filter(ae=>ae.status==="Planning"||ae.status==="Running"),"active",I),ce=qe(x.filter(ae=>ae.status==="Waiting"),"waiting",I),se=oe.map(ae=>je(ae,I)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ve=ce.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${ce.length}</span>
          </div>
          ${ce.map(ae=>je(ae,I)).join("")}
        `:"";U=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${i.activeSlotCount}/${i.maxConcurrency}</span>
        </div>
        ${se}
        ${ve}
      `}else if(b.key==="done"){let oe=qe(x.filter(ue=>ue.status==="Done"),"done",I),ce=qe(x.filter(ue=>ue.status==="Cancelled"),"done",I),se=oe.map(ue=>ue.id);se.length>0&&(z+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${se.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),z+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ve=oe.map(ue=>je(ue,I)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',ae=ce.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${ce.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?ce.map(ue=>je(ue,I)).join(""):""}
        `:"";U=`${ve}${ae}`}else U=qe(x,b.key,I).map(ce=>je(ce,I)).join("")||`<div class="empty-col">${b.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${b.columnClass||""} ${O}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${b.dotColor};"></i>
            <span>${s(b.title)}</span>
            <span class="column-count">${x.length}</span>
          </span>
          <span class="column-actions">${z}</span>
        </div>
        <div class="column-list" data-col-scroll="${b.key}">${U}</div>
      </section>
    `}).join(""),qt(e,r);let w=e.querySelector("#expandDoneColBtn");w&&(w.onclick=()=>r.onToggleDoneCollapsed());let q=e.querySelector("#collapseDoneColBtn");q&&(q.onclick=()=>r.onToggleDoneCollapsed());let l=e.querySelector("#toggleCancelledBtn");l&&(l.onclick=()=>r.onToggleCancelledExpanded());let j=e.querySelector("#bulkArchiveDoneBtn");j&&(j.onclick=()=>{let b=i.tasks.filter(x=>x.status==="Done"&&!x.isArchived).map(x=>x.id);b.length!==0&&(async()=>await Ne(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&r.onBulkArchiveDone(b))()})}function qe(e,t,n){let a=[...e];if(t==="merge")return a.sort((i,o)=>{let g=n.activeMergeTaskId===i.id?0:1,f=n.activeMergeTaskId===o.id?0:1;if(g!==f)return g-f;let M=n.mergeEntryByTaskMap.get(i.id)?.queuePosition??9999,v=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return M-v||o.priority-i.priority||i.id-o.id}),a;if(t==="done")return a.sort((i,o)=>{let g=new Date(i.completedAtUtc||i.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-g||o.id-i.id}),a;if(t==="backlog"){let i=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,g)=>i(o.status)-i(g.status)||g.priority-o.priority||o.id-g.id),a}let r=i=>{let o=0;return i.status==="Failed"&&(o+=40),n.blockingSchedulesByTaskId.has(i.id)&&(o+=30),n.staleSet.has(i.id)&&(o+=25),n.boardState.snapshot.mergeLockTaskId===i.id&&(o+=20),i.status==="PlanReady"&&(o+=15),(n.unreadCounts[String(i.id)]||0)>0&&(o+=10),n.testRunByTaskMap.get(i.id)?.status==="Running"&&(o+=5),o};return a.sort((i,o)=>r(o)-r(i)||o.priority-i.priority||i.id-o.id),a}function qt(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}})}function sn(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Oe(i);o&&n.set(r,o)}return n}function je(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),r=t.sessionActivities[String(e.id)],i=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.mergeLockTaskId===e.id,g=t.testRunByTaskMap.get(e.id),f=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",M=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",v=[];e.status==="Failed"&&e.lastError?v.push(`<div class="card-excerpt card-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&v.push(`<div class="card-excerpt card-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let h=We(t.subtaskProgressMap.get(e.id),"card");if(h&&v.push(h),e.status==="MergeQueued"){let k=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,I=t.mergeEntryByTaskMap.get(e.id),L=Ge(k,I,g);L&&v.push(L)}else{let k=Qe(g,e.status);k&&v.push(k)}let $=[];e.parentTaskId&&$.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),i>0&&$.push(`<span class="tag tag-msg">\u2709 ${i} \u672A\u8BFB</span>`),o&&$.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let m=an(r,a);m&&$.push(m);for(let k of n)$.push(`<span class="tag tag-err" title="${s(k.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${s(k.name)}</span>`);if(e.status==="Waiting"){let k=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(I=>`#${I}`).join(","):"\u4FE1\u7BB1";$.push(`<span class="tag tag-wait">\u7B49 ${k} \xB7 ${s(ze(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&$.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&$.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(k=>`#${k}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let c=(e.tagIds||[]).map(k=>t.tagById.get(k)).filter(k=>!!k);for(let k of c.slice(0,2))$.push(`<span class="tag tag-custom" style="border-color:${s(k.color)};color:${s(k.color)};">${s(k.name)}</span>`);c.length>2&&$.push(`<span class="tag">+${c.length-2}</span>`);let S=[];e.status==="Failed"&&S.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&S.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&S.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&S.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let H=S.length>0?`<div class="card-actions">${S.join("")}</div>`:"",A=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${f} ${A}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${M}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(de[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${s(e.title)}">${s(e.title)}</div>
      ${v.join("")}
      <div class="card-footer">
        <div class="card-meta">${$.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
      </div>
      ${H}
    </article>
  `}function an(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${a}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var ct=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ut=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],mt=80,Re=new Set,we="full",Ut="",he=0,Se=0,pt=0,Ve=null;function on(e,t,n){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=a/r,o=ut[ut.length-1];for(let v of ut)if(v>=i){o=v;break}let g=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/o)*o,M=[];for(let v=f;v<=t;v+=o){let h=(v-e)/a*100;h>=0&&h<=100&&M.push({ms:v,pct:h,label:Ke(v,g)})}return(M.length===0||M[0].pct>14)&&M.unshift({ms:e,pct:0,label:Ke(e,g)}),M[M.length-1].pct<86&&M.push({ms:t,pct:100,label:Ke(t,g)}),M}function _t(e,t,n,a){Ve&&(Ve.disconnect(),Ve=null),e.className="timeline-page";let r=new Map(n.map(y=>[y.id,y])),i=new Date(t.windowStartUtc).getTime(),o=Math.max(i+6e4,new Date(t.windowEndUtc).getTime()),g=`${t.windowStartUtc}|${a.includeArchived}`;Ut!==g||Se<=he||he<i-6e4||Se>o+3e5?(Ut=g,he=i,Se=o):Math.abs(Se-o)<3e4&&Math.abs(he-i)<3e4&&(he=i,Se=o);let f=t.excludedArchivedTaskCount??0,M=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':f>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${f} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",v=ct.map(y=>`
      <button type="button" class="legend-item legend-toggle ${Re.has(y.key)?"is-hidden":""}" data-series-toggle="${y.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${y.swatchClass}" style="border-top-color:${y.color};"></i>
        <span>${s(y.label)}</span>
      </button>
    `).join(""),h=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(y=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Fe[y]};"></i>
      ${s(de[y])}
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
      ${M}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${v}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${we==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${we==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${we==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${we==="mini"?"is-mini":we==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${h}
    </div>
  `;let $=e.querySelector("#tlWorkspace"),m=e.querySelector("#tlChartBand"),c=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),H=e.querySelector("#tlTopAxisTrack"),A=e.querySelector("#tlTopTicks"),k=e.querySelector("#tlBottomTicks"),I=e.querySelector("#tlScroll"),L=e.querySelector("#tlRowsHost"),w=e.querySelector("#tlCrosshairLine"),q=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),j=Date.now(),b=t.concurrencySeries||[],x=b.map(y=>new Date(y.atUtc).getTime()),O=[],U=()=>H.getBoundingClientRect(),z=()=>window.innerWidth<=640?60:44,ne=()=>{let y=Math.max(240,H.clientWidth||640);O=on(he,Se,y);let C=O.map((E,u)=>`<span class="tl-tick-label ${u===0&&E.pct<4?"is-first":u===O.length-1&&E.pct>96?"is-last":""}" style="left:${E.pct.toFixed(3)}%;">${s(E.label)}</span>`).join("");A.innerHTML=C,k.innerHTML=C},oe=()=>{if(we==="collapsed")return;let y=Math.max(240,Math.floor(S.clientWidth||H.clientWidth||640)),C=we==="mini"?64:154,E=10,R=Math.max(24,C-E-8),G=Math.max(1,Se-he),ie=ct.filter(J=>!Re.has(J.key)),pe=b.reduce((J,Z)=>Math.max(J,Z.activeExecutionCount,Z.activeTestCount??0,Z.queuedTestCount??0,Z.waitingCount,Z.mergeQueuedCount,Z.planReadyCount),0),_=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),Q=J=>(J-he)/G*y,Y=J=>E+R-J/_*R;c.innerHTML=`<span>${_}</span>${we==="full"?`<span>${Math.round(_/2)}</span>`:""}<span>0</span>`;let V=R/_,ee=Math.min(3.2,Math.max(1.8,V*.22)),me=E+2,p=E+R-1.5,T=new Map;for(let J of ie)T.set(J.key,new Array(b.length));for(let J=0;J<b.length;J++){let Z=b[J],ke=new Map;for(let ge of ie){let $e=ge.pick(Z),Ie=ke.get($e)||[];Ie.push(ge),ke.set($e,Ie)}for(let[ge,$e]of ke.entries()){let Ie=Y(ge),Me=$e.length;for(let Be=0;Be<Me;Be++){let Ae=Ie;Me>1?Ae=ge===0?p-(Me-1-Be)*ee:Ie+(Be-(Me-1)/2)*ee:ge===0&&(Ae=p),T.get($e[Be].key)[J]=Math.max(me,Math.min(p,Ae))}}}let N=J=>{if(b.length===0)return"";let Z=T.get(J.key);if(!Z||Z.length===0)return"";let ke=`M ${Q(x[0]).toFixed(1)} ${Z[0].toFixed(1)}`;for(let ge=1;ge<b.length;ge++){let $e=Z[ge-1].toFixed(1),Ie=Q(x[ge]).toFixed(1),Me=Z[ge].toFixed(1);ke+=` L ${Ie} ${$e} L ${Ie} ${Me}`}return ke},te=()=>{if(b.length===0||Re.has("active"))return"";let J=`M ${Q(x[0]).toFixed(1)} ${Y(b[0].activeExecutionCount).toFixed(1)}`;for(let $e=1;$e<b.length;$e++){let Ie=Y(b[$e-1].activeExecutionCount).toFixed(1),Me=Q(x[$e]).toFixed(1),Be=Y(b[$e].activeExecutionCount).toFixed(1);J+=` L ${Me} ${Ie} L ${Me} ${Be}`}let Z=Q(x[b.length-1]).toFixed(1),ke=Q(x[0]).toFixed(1),ge=(E+R).toFixed(1);return`${J} L ${Z} ${ge} L ${ke} ${ge} Z`},X=O.map(J=>{let Z=J.pct/100*y;return`<line x1="${Z.toFixed(1)}" y1="${E}" x2="${Z.toFixed(1)}" y2="${(E+R).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),re=[0,Math.round(_/2),_].filter((J,Z,ke)=>ke.indexOf(J)===Z).map(J=>{let Z=Y(J);return`<line x1="0" y1="${Z.toFixed(1)}" x2="${y}" y2="${Z.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),le=Y(t.maxConcurrency),Ee=te(),Pe=ie.map(J=>{let Z=N(J);if(!Z)return"";let ke=J.dashArray?` stroke-dasharray="${J.dashArray}"`:"";return`<path d="${Z}" fill="none" stroke="${J.color}" stroke-width="${J.strokeWidth}"${ke} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${y}" height="${C}" viewBox="0 0 ${y} ${C}" class="concurrency-svg" preserveAspectRatio="none">
        ${re}
        ${X}
        <line x1="0" y1="${le.toFixed(1)}" x2="${y}" y2="${le.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Ee?`<path d="${Ee}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Pe}
      </svg>
    `},ce=()=>{let y=t.tasks.length;if(y===0){L.style.paddingTop="0px",L.style.paddingBottom="0px",L.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let C=z(),E=Math.max(1,Se-he),u=y>mt,R=0,G=y;if(u){let _=I.clientHeight||480,Q=Math.ceil(_/C);R=Math.max(0,Math.floor(I.scrollTop/C)-8),G=Math.min(y,R+Q+16),L.style.paddingTop=`${R*C}px`,L.style.paddingBottom=`${Math.max(0,y-G)*C}px`}else L.style.paddingTop="0px",L.style.paddingBottom="0px";let ie=O.map(_=>`<span class="gantt-gridline" style="left:${_.pct.toFixed(3)}%;"></span>`).join(""),pe=t.tasks.slice(R,G);L.innerHTML=pe.map(_=>{let Q=_.tagIds.slice(0,1).map(ee=>{let me=r.get(ee);return me?`<span class="tag tag-custom" style="border-color:${s(me.color)};color:${s(me.color)};">${s(me.name)}</span>`:""}).join(""),Y=_.spans.map(ee=>{let me=new Date(ee.startedAtUtc).getTime(),p=ee.endedAtUtc?new Date(ee.endedAtUtc).getTime():j;if(p<=he||me>=Se)return"";let T=Math.max(he,me),N=Math.min(Se,p);if(N<=T)return"";let te=(T-he)/E*100,X=Math.max(.45,(N-T)/E*100),re=Fe[ee.status]||"#64748b",le=Math.max(0,(p-me)/1e3),Ee=`${de[ee.status]||ee.status}\uFF08\u7B2C ${ee.attempt} \u6B21\uFF09
${ye(ee.startedAtUtc)} ~ ${ee.endedAtUtc?ye(ee.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Te(le)}${ee.note?`
\u8BF4\u660E\uFF1A${ee.note}`:""}`;return`<div class="gantt-seg" style="left:${te.toFixed(3)}%;width:${X.toFixed(3)}%;background:${re};" title="${s(Ee)}"></div>`}).join(""),V=_.currentStatus==="Failed"?"task-key-err":_.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${_.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${V}">#${_.taskId}</span>
              <span class="gantt-title" title="${s(_.title)}">${s(_.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(_.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(de[_.currentStatus]||_.currentStatus)}</span>
              ${Q}
            </div>
          </div>
          <div class="gantt-track">
            ${ie}
            <div class="gantt-bar-wrap">${Y}</div>
          </div>
        </div>
      `}).join("")},se=()=>{ne(),oe(),ce()},ve=(y,C)=>{let E=U(),u=$.getBoundingClientRect();if(E.width<=0)return;let R=y-E.left;if(R<0||R>E.width){ae();return}let G=E.left-u.left+R,ie=(we==="collapsed"?H:m).getBoundingClientRect().top-u.top,pe=I.getBoundingClientRect().bottom-u.top;w.style.top=`${Math.max(0,Math.round(ie))}px`,w.style.height=`${Math.max(0,Math.round(pe-ie))}px`,w.style.transform=`translateX(${G.toFixed(1)}px)`,w.classList.remove("hidden");let _=R/E.width,Q=he+_*(Se-he);q.textContent=st(Q);let Y=Math.max(58,Math.min(E.width-58,R));if(q.style.left=`${Y.toFixed(0)}px`,q.classList.remove("hidden"),C&&b.length>0&&we!=="collapsed"){let V=0;for(let X=0;X<x.length&&x[X]<=Q;X++)V=X;let ee=b[V],me=ct.map(X=>`
        <div class="chart-tooltip-row" ${Re.has(X.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${X.color};"></i>${s(X.label)}</span>
          <span class="chart-tooltip-val">${X.pick(ee)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${s(st(Q))}</div>
        ${me}
      `,l.classList.remove("hidden");let p=l.offsetWidth||180,T=m.getBoundingClientRect().top-u.top+8,N=G+12,te=N+p>u.width-8?Math.max(8,G-p-12):N;l.style.top=`${Math.round(T)}px`,l.style.left=`${Math.round(te)}px`}else l.classList.add("hidden")},ae=()=>{w.classList.add("hidden"),q.classList.add("hidden"),l.classList.add("hidden")},ue=(y,C=.5)=>{let E=Math.max(6e4,o-i),u=Se-he,R=Math.min(E,6e4),G=Math.max(R,Math.min(E,u*y)),pe=he+u*C-G*C,_=pe+G;pe<i&&(pe=i,_=Math.min(o,pe+G)),_>o&&(_=o,pe=Math.max(i,_-G)),he=pe,Se=_,se()},xe=()=>{he=i,Se=o,se()},P=e.querySelector("#tlToggleArchivedBtn");P&&(P.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(y=>{y.onclick=()=>{let C=y.dataset.seriesToggle;Re.has(C)?(Re.delete(C),y.classList.remove("is-hidden")):(Re.add(C),y.classList.add("is-hidden")),oe()}}),e.querySelectorAll("[data-chart-mode]").forEach(y=>{y.onclick=()=>{we=y.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(C=>C.classList.toggle("active",C===y)),m.classList.toggle("is-mini",we==="mini"),m.classList.toggle("is-collapsed",we==="collapsed"),se()}}),e.querySelector("#tlZoomInBtn").onclick=()=>ue(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>ue(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>xe(),H.ondblclick=()=>xe();let D=null,d=0,W=0;H.onmousedown=y=>{D=y.clientX,d=he,W=Se;let C=u=>{if(D===null)return;let R=Math.max(1,H.clientWidth),G=u.clientX-D,ie=W-d,pe=-(G/R)*ie,_=d+pe,Q=W+pe;_<i&&(_=i,Q=i+ie),Q>o&&(Q=o,_=Math.max(i,o-ie)),he=_,Se=Q,se()},E=()=>{D=null,window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",E)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",E)};let F=(y,C)=>{if(C&&!y.ctrlKey&&!y.metaKey)return;y.preventDefault();let E=U(),u=E.width>0?Math.max(0,Math.min(1,(y.clientX-E.left)/E.width)):.5;ue(y.deltaY>0?1.35:.74,u)};if(H.addEventListener("wheel",y=>F(y,!1),{passive:!1}),$.addEventListener("wheel",y=>F(y,!0),{passive:!1}),S.onmousemove=y=>ve(y.clientX,!0),I.onmousemove=y=>ve(y.clientX,!1),$.onmouseleave=()=>ae(),L.onclick=y=>{let C=y.target.closest(".gantt-row");C&&C.dataset.taskId&&a.onSelectTask(Number(C.dataset.taskId))},I.onscroll=()=>{pt=I.scrollTop,t.tasks.length>mt&&ce()},se(),I.scrollTop=pt,t.tasks.length>mt&&pt>0&&ce(),typeof ResizeObserver<"u"){let y=Math.floor(H.clientWidth);Ve=new ResizeObserver(()=>{let C=Math.floor(H.clientWidth);C>0&&Math.abs(C-y)>=6&&(y=C,se())}),Ve.observe(H)}}var Je="topo";function gt(e,t,n){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let r=a.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":n?"\u2197":"\u23F3",g=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${de[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${i}" data-tree-jump="${a.id}" title="${s(g)}">${o} #${a.id}</button>`}function ht(e,t,n,a){e.className="tree-page";let r=t.snapshot.tasks,i=new Map(t.snapshot.tags.map(c=>[c.id,c])),o=new Map(r.map(c=>[c.id,c])),g=new Map;for(let c of r){let S=c.parentTaskId&&o.has(c.parentTaskId)?c.parentTaskId:null,H=g.get(S)||[];H.push(c),g.set(S,H)}let f=new Set,M=t.snapshot.subtaskProgressByTaskId||{},v=(c,S)=>{if(c.length===0)return"";if(Je==="priority")return[...c].sort((q,l)=>l.priority-q.priority||q.id-l.id).map(q=>h(q,null,!1)).join("");let H=Ye(c,o),A=H.hasInternalDeps&&H.waveCount>1&&!S,k=new Map;for(let w of H.nodes)k.set(w.waveIndex,(k.get(w.waveIndex)||0)+1);let I=-1,L=[];H.hasCycle&&L.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let w of H.nodes){if(A&&w.waveIndex!==I){I=w.waveIndex;let l=k.get(w.waveIndex)||1,j=w.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${w.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;L.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${s(j)}</span>
            ${w.waveIndex>0&&!w.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let q=H.hasInternalDeps&&!A?`S${w.waveIndex+1}`:null;L.push(h(w.task,q,w.inCycle,w.inSiblingDeps,w.externalDeps))}return L.join("")},h=(c,S,H,A=[],k=[])=>{if(f.has(c.id))return"";f.add(c.id);let I=g.get(c.id)||[],L=M[String(c.id)]||Oe(I),w=We(L,"tree"),q=(c.tagIds||[]).map(z=>{let ne=i.get(z);return ne?`<span class="tag tag-custom" style="border-color:${s(ne.color)};color:${s(ne.color)};">${s(ne.name)}</span>`:""}).join(""),l=Je==="topo"?[...A.map(z=>gt(z,o,!1)),...k.map(z=>gt(z,o,!0))]:(c.dependencyIds||[]).map(z=>gt(z,o,!1)),j=l.length>0?l.join(""):"",b=c.mergedCommitHash?`<span class="tag tag-hash">${s(Ce(c.mergedCommitHash))}</span>`:c.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ce(c.deliveredBranchHash))}</span>`:"",x=c.status==="Failed"?"is-failed":c.status==="PlanReady"?"is-plan":"",O=c.status==="Failed"?"task-key-err":c.status==="PlanReady"?"task-key-warn":"",U=I.length>0?`<div class="tree-children">${v(I,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${x} ${H?"is-cycle":""}" data-task-id="${c.id}">
          <div class="tree-node-left">
            ${S?`<span class="wave-pill">${s(S)}</span>`:""}
            <span class="task-key task-key-sm ${O}">#${c.id}</span>
            <span class="status-badge st-${s(c.status)}">${s(de[c.status]||c.status)}</span>
            <strong class="tree-node-title">${s(c.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${j}
            ${w}
            ${q}
            ${b}
            <span class="text-faint mono">P${c.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${c.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${U}
      </div>
    `},$=g.get(null)||[],m=$.length>0?v($,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${r.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${Je==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${Je==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${m}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(c=>{c.onclick=()=>{Je=c.dataset.treeSort||"topo",ht(e,t,n,a)}}),e.querySelectorAll(".tree-node-card").forEach(c=>{c.onclick=()=>n(Number(c.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(c=>{c.onclick=S=>{S.stopPropagation(),n(Number(c.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(c=>{c.onclick=S=>{S.stopPropagation(),a(Number(c.dataset.parentId))}})}function Qt(e){let t=null,n=null,a=null,r="board",i="attention",o=!1,g=!1,f=!1,M=!1,v=!1,h,$="",m="",c={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),H=document.getElementById("filterTabs"),A=document.getElementById("systemAlertBar"),k=document.getElementById("queuePopover"),I=document.getElementById("resourcePopover"),L=document.getElementById("toolsMenuPopover"),w=document.getElementById("filterPopover"),q=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),j=document.getElementById("toolsMenuBtn"),b=document.getElementById("moreFilterBtn"),x=document.getElementById("filterTimePreset"),O=document.getElementById("customTimeWrap"),U=document.getElementById("filterCustomFrom"),z=document.getElementById("filterCustomTo"),ne=document.getElementById("filterTerminalOnly"),oe=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),se=document.getElementById("filterSearch"),ve=document.getElementById("filterCountBadge"),ae=document.getElementById("clearFilterBtn"),ue=document.getElementById("activeFilterCount"),xe=document.getElementById("archiveBoxBtn");Rt();let P=p=>{for(let T of[k,I,L,w])T!==p&&T.classList.add("hidden")},D=()=>{a=null,Ct(),document.getElementById("detailDrawer").classList.add("hidden")},d=Wt(e,async()=>{await V(!1,!0)}),W=Ot(e,async()=>{await V(!1,!0)}),F=Dt(e,async()=>{await V(!1,!0)}),y=Nt(e,async()=>{await V(!1,!0)},p=>{Y(p,!1)}),C=kt(e,{onSelectTask:p=>{Y(p,!1)},onBoardChanged:async()=>{await V(!1,!0)}}),E={onSelectTask:p=>{Y(p,!1)},onUpdateRuntime:async(p,T,N,te,X)=>{try{await e.updateRuntime(p,T,N,te,X),X&&B("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await V(!1,!0)}catch(re){B(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${re.message}`)}},onProbeAntigravity:async()=>{try{let p=await e.probeAntigravity();return B(p.message||(p.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await V(!1,!0),p}catch(p){return B(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${p.message}`),null}},onConnectAntigravity:async p=>{try{let T=await e.connectAntigravity(p);return B(T.message||(T.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),T.connected&&await V(!1,!0),T}catch(T){return B(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${T.message}`),null}},onShowToast:p=>{B(p)}};function u(p){let{generatedAtUtc:T,...N}=p.snapshot;return JSON.stringify({snapshot:N,adapters:p.adapters,connectedWaiterTaskIds:p.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:p.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:p.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:p.pendingMergeRetryTaskIds,testQueue:p.testQueue,mergeQueue:p.mergeQueue})}function R(p,T){if(t){B(`${p}\uFF1A${T}`);return}S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(p)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let N=document.getElementById("retryBootBtn");N&&(N.onclick=()=>{V(!1,!0)})}function G(){if(!t)return;let{snapshot:p,testQueue:T,mergeQueue:N}=t;document.getElementById("repoBadge").textContent=`${p.repositoryName} \xB7 ${p.baseBranch}`;let te=Math.max(1,p.totalLogicalProcessors??16),X=p.testMaxCpuCores??0,re=X>0&&X<te?`${X}\u6838`:"\u6EE1\u6838",le=document.getElementById("slotLiveDot");le.className=p.dispatchPaused?"live-dot is-warn":p.activeSlotCount>0?"live-dot is-run":"live-dot",document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${p.activeSlotCount}/${p.maxConcurrency} \xB7 ${re}`;let Ee=N?.active,Pe=N?.queued?.length??0,J=T?.running||[],Z=T?.queued?.length??0,ke=document.getElementById("queueLiveDot"),ge=document.getElementById("queuePillText");if(q.classList.remove("is-active","is-test-running","is-warn"),Ee){q.classList.add("is-active"),ke.className="live-dot is-merge";let fe=Pe+Z;ge.textContent=`\u{1F500} #${Ee.taskId} ${Ee.stageLabel}${fe>0?` (+${fe})`:""}`}else if(J.length>0){q.classList.add("is-test-running"),ke.className="live-dot is-test";let fe=J[0],zt=(fe.totalStepCount||0)>0?` ${Math.min(fe.currentStepIndex||(fe.completedStepCount||0)+1,fe.totalStepCount)}/${fe.totalStepCount}`:"",Yt=fe.estimatedRemainingMs?` ~${be(fe.estimatedRemainingMs)}`:"",yt=Math.max(0,J.length-1)+Z+Pe;ge.textContent=`\u{1F9EA} #${fe.taskId}${zt}${Yt}${yt>0?` (+${yt})`:""}`}else Pe>0||Z>0?(q.classList.add("is-warn"),ke.className="live-dot is-warn",ge.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Pe+Z}`):(ke.className="live-dot",ge.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let $e=document.getElementById("pauseDispatchBtn");$e.textContent=p.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",$e.className=p.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Ie=p.scheduledTasks||[],Me=Ie.filter(fe=>fe.hasOverlapWarning),Be=Ie.filter(fe=>fe.enabled).length;document.getElementById("menuScheduleMeta").textContent=Me.length>0?`\u26A0 ${Me.length} \u544A\u8B66`:Be>0?`${Be} \u542F\u7528`:"";let Ae=document.getElementById("toolsAlertBadge");Me.length>0?(Ae.textContent=String(Me.length),Ae.classList.remove("hidden")):Ae.classList.add("hidden");let ft=p.archivedTaskCount??0;xe.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${ft})`,document.getElementById("menuArchiveMeta").textContent=`${ft} \u6761`;let Vt=Le(p.tags||[]),Jt=c.selectedTagId!==null?String(c.selectedTagId):"";oe.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Vt.map(fe=>`<option value="${fe.tag.id}">${"\u3000".repeat(fe.depth)}${s(fe.tag.name)}</option>`)].join(""),oe.value=Jt;let De=0;c.timePreset!=="all"&&De++,c.filterTerminalOnly||De++,c.includeChildTags||De++,ue.textContent=String(De),ue.classList.toggle("hidden",De===0);let Kt=De>0||!!c.search.trim()||c.selectedTagId!==null;ae.classList.toggle("hidden",!Kt);let tt=p.activeTotalTaskCount??p.tasks.length;ve.textContent=p.tasks.length===tt?`\u5F53\u524D ${tt} \u6761`:`\u663E\u793A ${p.tasks.length} / ${tt} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",r==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),ie(Me),k.classList.contains("hidden")||lt(k,t,E),I.classList.contains("hidden")||dt(I,t,E)}function ie(p){if(!t)return;let{snapshot:T}=t,N=[];T.mergeLockTaskId&&N.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${T.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${T.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let re of p)N.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${re.lastTaskId||0}" title="${s(re.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${s(re.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${re.skippedCount} \u6B21\uFF09
        </button>
      `);let te=T.staleSessionTaskIds||[];if(te.length>0&&N.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${te[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${te.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${te.slice(0,3).join(", #")}${te.length>3?"\u2026":""}\uFF09
        </button>
      `),N.length===0){A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML=`
      <div class="alert-strip-items">${N.join("")}</div>
      ${p.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,A.querySelectorAll("[data-alert-unlock-lock]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertUnlockLock);(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${le} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&E.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),A.querySelectorAll("[data-alert-schedule-task]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertScheduleTask);le>0?Y(le,!1):t&&y.open(t)}}),A.querySelectorAll("[data-alert-jump-task]").forEach(re=>{re.onclick=()=>{Y(Number(re.dataset.alertJumpTask),!1)}});let X=A.querySelector("#alertOpenScheduleBtn");X&&(X.onclick=()=>{t&&y.open(t)})}function pe(){let p=new Map;return S.querySelectorAll("[data-col-scroll]").forEach(T=>{T.dataset.colScroll&&p.set(T.dataset.colScroll,T.scrollTop)}),{mainLeft:S.scrollLeft,mainTop:S.scrollTop,colScrolls:p}}function _(p){S.scrollLeft=p.mainLeft,S.scrollTop=p.mainTop,S.querySelectorAll("[data-col-scroll]").forEach(T=>{let N=T.dataset.colScroll;N&&p.colScrolls.has(N)&&(T.scrollTop=p.colScrolls.get(N))})}function Q(){if(!t)return;G(),o||(o=!0,i=t.snapshot.tasks.some(N=>N.status==="Failed"||N.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let p=pe();r==="board"?(H.classList.remove("force-hidden"),jt(S,H,t,{activeMobileTab:i,doneColumnCollapsed:g,cancelledExpanded:f},{onSelectTask:T=>{Y(T,!1)},onForceWake:T=>{(async()=>{try{await e.forceWake(T,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),B(`\u5DE5\u5355 #${T} \u5DF2\u5F3A\u5236\u5524\u9192`),await V(!1,!0)}catch(N){B(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${N.message}`)}})()},onApprovePlan:T=>{(async()=>{try{await e.approvePlan(T,!0),B(`\u5DE5\u5355 #${T} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await V(!1,!0)}catch(N){B(`\u6279\u51C6\u5931\u8D25\uFF1A${N.message}`)}})()},onRetryTask:T=>{(async()=>{try{await e.retryTask(T),B(`\u5DE5\u5355 #${T} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await V(!1,!0)}catch(N){B(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${N.message}`)}})()},onArchiveTask:(T,N)=>{(async()=>{try{let te=await e.archiveTask(T,N);B(te.message||(N?`\u5DE5\u5355 #${T} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${T} \u5DF2\u53D6\u6D88\u5F52\u6863`)),N&&a===T&&D(),await V(!1,!0),C.refreshIfOpen()}catch(te){B(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()},onBulkArchiveDone:T=>{T.length&&(async()=>{B(`\u6B63\u5728\u5F52\u6863 ${T.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let N=await e.archiveTasksBatch(T,!0);a!==null&&T.includes(a)&&D(),B(N.message||`\u5DF2\u5F52\u6863 ${N.archivedTaskCount??T.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await V(!1,!0),C.refreshIfOpen()}catch(N){B(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${N.message}`)}})()},onMobileTabChange:T=>{i=T,Q()},onToggleDoneCollapsed:()=>{g=!g,Q()},onToggleCancelledExpanded:()=>{f=!f,Q()}}),_(p)):r==="tree"?(H.classList.add("force-hidden"),ht(S,t,T=>{Y(T,!1)},T=>{t&&d.openCreate(t,T)}),_(p)):(H.classList.add("force-hidden"),n?_t(S,n,t.snapshot.tags||[],{onSelectTask:T=>{Y(T,!1)},includeArchived:M,onToggleIncludeArchived:()=>{M=!M,V(!1,!0)}}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Ze(),W.refresh(t),F.refresh(t),y.refresh(t)}async function Y(p,T){try{a=p;let N=await e.getTask(p),te=new Map((t?.snapshot.tasks||[]).map(le=>[le.id,le])),X=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(le=>le.taskId===p);Pt(N,e,{onRefresh:()=>V(!0,!0),onSelectTask:le=>{Y(le,!1)},onEditTask:le=>{t&&d.openEdit(t,le)},onCreateSubtask:le=>{t&&d.openCreate(t,le)},onCloseDrawer:D},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:te,activeMerge:X,mergeQueueEntry:re}),Ze()}catch(N){T||B(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${N.message}`)}}async function V(p=!1,T=!1){if(!v){v=!0;try{let N=ot(c,!1),te=await e.getSnapshot(N),X=u(te),re=T||!t||X!==$;t=te,$=X;let le=!1;if(r==="timeline"){let Ee=ot(c,M),Pe=await e.getTimeline(Ee),J=JSON.stringify(Pe);le=T||!n||J!==m,n=Pe,m=J}re||le?Q():G(),a!==null&&await Y(a,!0)}catch(N){let te=N.message||String(N);t?p||B(`\u5237\u65B0\u5931\u8D25\uFF1A${te}`):R("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",te)}finally{v=!1}}}let ee=(p,T,N)=>{let te=p.classList.contains("hidden");if(P(p),!te){p.classList.add("hidden");return}N&&N(),p.classList.remove("hidden"),Ft(p,T)};q.onclick=p=>{p.stopPropagation(),ee(k,q,()=>{t&&lt(k,t,E)})},l.onclick=p=>{p.stopPropagation(),ee(I,l,()=>{t&&dt(I,t,E)})},j.onclick=p=>{p.stopPropagation(),ee(L,j)},b.onclick=p=>{p.stopPropagation(),ee(w,b)},document.addEventListener("click",p=>{let T=p.target;!k.contains(T)&&!I.contains(T)&&!L.contains(T)&&!w.contains(T)&&P()}),document.getElementById("refreshBtn").onclick=()=>{V(!1,!0)},document.getElementById("createBtn").onclick=()=>{P(),t&&d.openCreate(t,null)},xe.onclick=()=>{P(),C.open()},document.getElementById("menuArchiveBtn").onclick=()=>{P(),C.open()},document.getElementById("menuScheduleBtn").onclick=()=>{P(),t&&y.open(t)},document.getElementById("menuTagBtn").onclick=()=>{P(),t&&W.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{P(),t&&F.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{P(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=D,document.getElementById("detailDrawer").addEventListener("click",p=>{p.target===document.getElementById("detailDrawer")&&D()});let me=p=>{r!==p&&(r=p,Q(),p==="timeline"&&V(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>me("board"),document.getElementById("viewTreeBtn").onclick=()=>me("tree"),document.getElementById("viewTimelineBtn").onclick=()=>me("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let p=!t.snapshot.dispatchPaused;E.onUpdateRuntime(p).then(()=>{B(p?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},x.onchange=()=>{c.timePreset=x.value,O.classList.toggle("hidden",c.timePreset!=="custom"),V(!1,!0)},U.onchange=()=>{c.customFrom=U.value,V(!1,!0)},z.onchange=()=>{c.customTo=z.value,V(!1,!0)},ne.onchange=()=>{c.filterTerminalOnly=ne.checked,V(!1,!0)},oe.onchange=()=>{c.selectedTagId=oe.value?Number(oe.value):null,V(!1,!0)},ce.onchange=()=>{c.includeChildTags=ce.checked,V(!1,!0)},se.oninput=()=>{c.search=se.value,window.clearTimeout(h),h=window.setTimeout(()=>{V(!0,!0)},250)},ae.onclick=()=>{c.timePreset="all",c.customFrom="",c.customTo="",c.filterTerminalOnly=!0,c.search="",c.selectedTagId=null,c.includeChildTags=!0,x.value="all",O.classList.add("hidden"),U.value="",z.value="",ne.checked=!0,oe.value="",ce.checked=!0,se.value="",V(!1,!0)},document.getElementById("attachForm").addEventListener("submit",p=>{p.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),B(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await V(!1,!0)}catch(T){B(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("keydown",p=>{let T=p.target?.tagName,N=T==="INPUT"||T==="TEXTAREA"||T==="SELECT";if(p.key==="Escape"){P();for(let te of["taskModal","attachModal","scheduleModal","tagModal","maintModal"]){let X=document.getElementById(te);if(X&&!X.classList.contains("hidden")){X.classList.add("hidden");return}}if(a!==null){D();return}C.isOpen()&&C.close();return}N||p.ctrlKey||p.metaKey||p.altKey||(p.key==="/"?(p.preventDefault(),se.focus(),se.select()):p.key==="1"?me("board"):p.key==="2"?me("tree"):p.key==="3"&&me("timeline"))}),window.addEventListener("error",p=>{R("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",p.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",p=>{let T=p.reason instanceof Error?p.reason.message:String(p.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");R("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(p=>{t=p,$=u(p),Q()},()=>{V(!0,!1)},p=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=p)}),t||await V(!1,!0)}catch(p){R("\u8FDE\u63A5 AgentBoard \u5931\u8D25",p.message||String(p))}})()}function vt(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let n=t.toString();return n?`?${n}`:""}async function K(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),r=a?JSON.parse(a):{};if(!n.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return r}var et=class{mode="web";async connect(t,n){let a=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>n()),r.onerror=()=>{r.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return K(`/api/board${vt(t)}`)}listArchivedTasks(t){return K(`/api/tasks/archived${vt(t)}`)}getTask(t){return K(`/api/tasks/${t}`)}createTask(t){return K("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return K(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return K("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return K(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return K(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return K(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return K(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return K(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return K(`/api/tasks/${t}/retry`,{method:"POST"})}requeueTask(t,n){return K(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return K(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return K("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a){return K(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a})})}forceWake(t,n){return K(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return K(`/api/analytics/timeline${vt(t)}`)}inspectCommits(t){return K(`/api/tasks/${t}/commits`)}sendMessage(t,n,a){return K(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n})})}ackMessages(t){return K(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return K("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return K(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return K(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,a,r){return K("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:r})})}deleteModel(t,n){return K(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,r,i){return K("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i})})}listOrphanWorktrees(){return K("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return K("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}createSchedule(t){return K("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return K(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return K(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return K(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return K(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return K(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return K("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return K("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}};Qt(new et);})();
