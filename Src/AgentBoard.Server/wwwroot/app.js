(()=>{var st=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],de={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ne={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},yt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ce(e){return e?e.slice(0,10):""}function ye(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Ke(e,t){let s=new Date(e),a=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(s.getMonth()+1).padStart(2,"0"),o=String(s.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function nt(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${s}-${a} ${r}:${i}:${o}`}function $e(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),a=t%60;if(s<60)return a>0?`${s}m ${a}s`:`${s}m`;let r=Math.floor(s/60),i=s%60;return i>0?`${r}h ${i}m`:`${r}h`}function be(e){return e==null||!Number.isFinite(e)?"":$e(Math.max(0,e)/1e3)}function ze(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${$e(t)}`}function P(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function at(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){P(e);return}navigator.clipboard.writeText(e).then(()=>P(`${t}\uFF1A${e}`)).catch(()=>P(e))}function Le(e){let t=new Map,s=new Set(e.map(o=>o.id));for(let o of e){let p=o.parentId&&s.has(o.parentId)?o.parentId:null,v=t.get(p)||[];v.push(o),t.set(p,v)}for(let o of t.values())o.sort((p,v)=>p.sortOrder-v.sortOrder||p.id-v.id);let a=[],r=new Set,i=(o,p,v)=>{let T=t.get(o)||[];for(let k of T){if(r.has(k.id))continue;r.add(k.id);let h=v?`${v} / ${k.name}`:k.name;a.push({tag:k,depth:p,fullPath:h}),i(k.id,p+1,h)}};return i(null,0,""),a}function ot(e,t){let s={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());s.fromUtc=r.toISOString()}else if(e.timePreset==="7d")s.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")s.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(s.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),s.toUtc=r.toISOString()}return e.search.trim()&&(s.search=e.search.trim()),e.selectedTagId!==null&&(s.tagIds=[e.selectedTagId]),s}function Fe(e,t="\u786E\u8BA4\u64CD\u4F5C",s="\u786E\u5B9A"){let a=document.getElementById("confirmModal"),r=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),p=document.getElementById("confirmModalCancelBtn"),v=document.getElementById("confirmModalCloseBtn");return!a||!r||!i||!o||!p||!v?Promise.resolve(!1):(r.textContent=t,i.textContent=e,o.textContent=s,a.classList.remove("hidden"),new Promise(T=>{let k=!1,h=m=>{k||(k=!0,a.classList.add("hidden"),o.onclick=null,p.onclick=null,v.onclick=null,a.onclick=null,window.removeEventListener("keydown",y,!0),T(m))},y=m=>{m.key==="Escape"&&(m.preventDefault(),m.stopPropagation(),h(!1))};o.onclick=()=>h(!0),p.onclick=()=>h(!1),v.onclick=()=>h(!1),a.onclick=m=>{m.target===a&&h(!1)},window.addEventListener("keydown",y,!0),o.focus()}))}function je(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var He=40;function bt(e,t){let s=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),r=document.getElementById("archiveSearchInput"),i=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),p=document.getElementById("archivePrevBtn"),v=document.getElementById("archiveNextBtn"),T=document.getElementById("archivePageInfo"),k=0,h=0,y="",m,u=!1,I=()=>!s.classList.contains("hidden");async function H(){if(!u){u=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let $=await e.listArchivedTasks({search:y.trim()||void 0,limit:He,offset:k});h=$.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${h} \u6761\uFF09`,A($.tasks)}catch($){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${n($.message)}</div>`}finally{u=!1}}}function A($){let C=h===0?0:k+1,D=Math.min(h,k+$.length);i.textContent=h>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${C}\u2013${D} \u6761\uFF0C\u5171 ${h} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:y.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let E=Math.max(1,Math.ceil(h/He)),U=Math.floor(k/He)+1;if(T.textContent=`\u7B2C ${U} / ${E} \u9875`,p.disabled=k<=0,v.disabled=k+He>=h,$.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=$.map(l=>`
      <div class="archive-row" data-archive-open="${l.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${l.id}</span>
            <span class="status-badge st-${n(l.status)}">${n(de[l.status]||l.status)}</span>
            <span class="archive-row-title" title="${n(l.title)}">${n(l.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${n(ye(l.archivedAtUtc||l.updatedAtUtc))}</span>
            ${l.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(l.mergedCommitHash))}</span>`:""}
            ${l.deliveredBranchHash&&!l.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(l.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${l.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=q=>{q.stopPropagation();let b=Number(l.dataset.unarchiveId);(async()=>{try{let M=await e.archiveTask(b,!1,!1);P(M.message||`\u5DE5\u5355 #${b} \u5DF2\u53D6\u6D88\u5F52\u6863`),await H(),await t.onBoardChanged()}catch(M){P(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${M.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{H()},s.addEventListener("click",$=>{$.target===s&&s.classList.add("hidden")}),p.onclick=()=>{k<=0||(k=Math.max(0,k-He),H())},v.onclick=()=>{k+He>=h||(k+=He,H())},r.oninput=()=>{y=r.value,k=0,window.clearTimeout(m),m=window.setTimeout(()=>{H()},260)},{open:()=>{k=0,s.classList.remove("hidden"),H()},close:()=>{s.classList.add("hidden")},isOpen:I,refreshIfOpen:()=>{I()&&H()}}}function kt(e,t){return t.priority-e.priority||e.id-t.id}function Ye(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(q=>q!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let s=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),r=new Map,i=new Map,o=new Map,p=new Map,v=new Map;for(let l of e)r.set(l.id,[]),i.set(l.id,[]),o.set(l.id,[]),p.set(l.id,0),v.set(l.id,[]);let T=new Map,k=(l,q)=>{let b=T.get(l);if(b)return b;if(q.has(l))return new Set;q.add(l);let M=new Set,O=t?.get(l);if(O)for(let j of O.dependencyIds||[])if(s.has(j))M.add(j);else for(let K of k(j,q))M.add(K);return q.delete(l),T.set(l,M),M},h=!1;for(let l of e){let q=new Set,b=r.get(l.id),M=i.get(l.id),O=o.get(l.id);for(let j of l.dependencyIds||[])if(j!==l.id){if(s.has(j))b.includes(j)||b.push(j),q.add(j);else if(O.includes(j)||O.push(j),t){let K=k(j,new Set);for(let se of K)se!==l.id&&!b.includes(se)&&!M.includes(se)&&(M.push(se),q.add(se))}}for(let j of q)h=!0,v.get(j).push(l.id),p.set(l.id,(p.get(l.id)||0)+1)}let y=new Map,m=[];for(let l of e)y.set(l.id,0),(p.get(l.id)||0)===0&&m.push(l);let u=()=>{m.sort((l,q)=>(y.get(l.id)||0)-(y.get(q.id)||0)||kt(l,q))};u();let I=[];for(;m.length>0;){let l=m.shift();I.push(l.id);let q=y.get(l.id)||0,b=!1;for(let M of v.get(l.id)||[]){let O=Math.max(y.get(M)||0,q+1);y.set(M,O);let j=(p.get(M)||0)-1;p.set(M,j),j===0&&(m.push(a.get(M)),b=!0)}b&&u()}let H=new Set(I),A=I.reduce((l,q)=>Math.max(l,y.get(q)||0),0),$=e.filter(l=>!H.has(l.id)),C=$.length>0;C&&$.sort((l,q)=>(p.get(l.id)||0)-(p.get(q.id)||0)||kt(l,q));let D=[];for(let l of I)D.push({task:a.get(l),waveIndex:y.get(l)||0,inSiblingDeps:r.get(l)||[],indirectSiblingDeps:i.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let E=I.length>0?A+1:0;for(let l of $)D.push({task:l,waveIndex:E,inSiblingDeps:r.get(l.id)||[],indirectSiblingDeps:i.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let U=D.length>0?Math.max(...D.map(l=>l.waveIndex))+1:0;return{nodes:D,waveCount:U,hasInternalDeps:h,hasCycle:C}}function Oe(e){if(!e||e.length===0)return null;let t=0,s=0,a=0,r=0;for(let p of e)p.status==="Done"?t++:p.status==="Cancelled"?s++:p.status==="Failed"?a++:r++;let i=e.length-s,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:s,activeCount:r,failedCount:a,completionPercent:o}}function We(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let p=o.join(" \xB7 "),v=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",T=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(p)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${n(T)} \xB7 ${s}%</span>
        ${v}
      </span>
    `;if(t==="detail"){let k=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&k.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&k.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&k.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(p)}">
        <div class="subtask-progress-head">
          <span>${k.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(p)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(T)} ${v}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function $t(e){let t=new Map;if(!e)return t;for(let s of e.recentCompleted||[])t.has(s.taskId)||t.set(s.taskId,s);for(let s of e.queued||[])t.set(s.taskId,s);for(let s of e.running||[])t.set(s.taskId,s);return t}function Tt(e){let t=new Map;if(!e)return t;for(let s of e.queued||[])t.set(s.taskId,s);return t}function St(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Mt(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],s=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(s<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/s*100,i=1/s*100,p=t.find(T=>T.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&p>0&&e.currentStepStartedAtUtc){let T=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),k=Math.min(.95,Math.max(.08,T/p));return{pct:Math.min(97,Math.max(5,Math.round(r+i*k))),basePct:r,spanPct:i,currentStepEstMs:p}}let v=e.status==="Running"&&a<s?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(v/s*100))),basePct:r,spanPct:i,currentStepEstMs:p}}function _e(e,t){if(!e)return"";let s=new Date(e).getTime();if(!Number.isFinite(s))return"";let a=t?new Date(t).getTime():Date.now();return $e(Math.max(0,(a-s)/1e3))}function Yt(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let s=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${be(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${be(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${s}" title="${n(t.command)}">${a} ${n(t.shortLabel)}${n(r)}</span>`}).join("")}
    </div>
  `}function Xe(e,t,s){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(k,h)=>`<span class="merge-stage-seg ${h+1<r?"is-done":h+1===r?"is-active":""}"></span>`).join(""),o=_e(e.startedAtUtc),p=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",v=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${n(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${n(e.detailNote)}</div>`:"",T=s&&s.status==="Running"?Qe(s,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${n(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${n(e.startedAtUtc)}" data-live-suffix="${n(p)}">${n(o)}${n(p)}</span>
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
    `}return""}function Qe(e,t,s=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=St(e);if(e.status==="Running"){let i=Mt(e),o=e.totalStepCount||e.plannedSteps?.length||0,p=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),v=o>0?`${p}/${o}`:"\u6267\u884C\u4E2D",k=e.plannedSteps?.find(H=>H.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,h=e.startedAtUtc||"",y=e.estimatedTotalMs||0,m=_e(h),u=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",I=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${v}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||k}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(k)}</strong> (${n(v)})</span>
          <span class="test-progress-meta"
            data-live-since="${n(h)}"
            data-live-est-ms="${y>0?y:""}">${n(m)}${n(u)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${I}"
            style="width:${i.pct}%;"
            data-live-bar-since="${n(e.currentStepStartedAtUtc||h)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!s&&e.plannedSteps?.length?Yt(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${be(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${n(`${r}\u6392\u961F ${i}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${n(r)}\u6392\u961F <strong>${n(i)}</strong></span>
          <span class="test-progress-meta">${n(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=_e(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function It(e,t){if(!e&&!t)return"";if(e){let s=Math.max(1,e.totalStages||8),a=Math.min(s,Math.max(1,e.stageIndex||1)),r=Array.from({length:s},(p,v)=>`<span class="merge-stage-seg ${v+1<a?"is-done":v+1===a?"is-active":""}"></span>`).join(""),i=_e(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"";return`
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
  `}function wt(e){if(!e)return"";let t=St(e),s=Mt(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=_e(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",p=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,T=v?`
      <div class="test-step-list">
        ${v.map(h=>{let y=h.status==="Succeeded"?"is-pass":h.status==="Running"?"is-run":h.status==="Failed"?"is-fail":"is-pending",m=h.status==="Succeeded"?"\u2713":h.status==="Running"?"\u27F3":h.status==="Failed"?"\u2715":"\u25CB",u="";if(h.actualDurationMs)u=`${(h.actualDurationMs/1e3).toFixed(1)}s${h.exitCode!==null&&h.exitCode!==void 0&&h.exitCode!==0?` \xB7 exit=${h.exitCode}`:""}`;else if(h.status==="Running"){let I=h.estimatedDurationMs?` / \u9884\u8BA1 ~${be(h.estimatedDurationMs)}`:"";u=`<span data-live-since="${n(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${n(I)}">\u8FDB\u884C\u4E2D${n(I)}</span>`}else h.estimatedDurationMs?u=`\u9884\u8BA1 ~${be(h.estimatedDurationMs)}`:u=h.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${y}" title="${n(h.command)}">
              <span>${m} [${h.index}] <strong>${n(h.shortLabel)}</strong> <span class="text-faint mono">${n(h.command)}</span></span>
              <span class="test-progress-meta">${u}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((h,y)=>`
            <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
              <span>${h.succeeded?"\u2713":"\u2715"} [${y+1}] ${n(h.command)}</span>
              <span class="test-progress-meta">exit=${h.exitCode} \xB7 ${(h.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",k=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${be(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${n(t)}\u8FDB\u5EA6\uFF08${n(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${n(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${n(e.runId)}${i?` \xB7 ${n(i)}`:""}${n(k)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${n(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${n(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${s.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${p}" style="width:${s.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${T}
      </div>
    </div>
  `}var it=null,Bt=new Map,Ge=new Set;function xt(){it=null}function Ct(e,t,s,a){let{detail:r,sessionOpenHint:i}=e,o=r.task,p=document.getElementById("detailBody"),v=document.getElementById("detailId");v.textContent=`#${o.id}`,v.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,v.onclick=()=>at(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let T=document.getElementById("detailStatus");if(T.textContent=de[o.status]||o.status,T.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(it===o.id&&!!p.querySelector("#detailSlotTop"))){it=o.id,p.innerHTML=`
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
    `;let u=Bt.get(o.id);if(u){let I=document.getElementById("commitInspectArea");I&&(I.innerHTML=Lt(u))}Gt(o.id,t,s)}let h=p.scrollTop,y=document.getElementById("detailMsgList"),m=y.scrollTop;Pt(e,t,s,a,i),p.scrollTop=h,y.scrollTop=m,document.getElementById("detailDrawer").classList.remove("hidden")}function Pt(e,t,s,a,r){let{detail:i,liveSessionState:o,waiterConnected:p,collabWaiterConnected:v,mergeWaiterConnected:T,pendingMergeRetry:k,isStaleSession:h,sessionActivity:y}=e,m=i.task,u=[];["Done","Cancelled"].includes(m.status)||u.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&u.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Waiting"&&u.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&u.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),m.status==="PlanReady"&&u.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&u.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&u.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let I=m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,H=o==="NotFound";m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(h||I||H)&&u.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(m.status==="Failed"||m.status==="Cancelled")&&u.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),u.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let $=(i.subtasks?.length||0)>0;m.isArchived?(u.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),$&&u.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${i.subtasks.length})</button>`)):(u.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),$&&u.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${i.subtasks.length})</button>`));let C=[];m.isArchived&&C.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${ye(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),k&&C.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let D=a.schedules.filter(c=>c.hasOverlapWarning&&c.lastTaskId===m.id);for(let c of D)C.push(`<div class="banner banner-err">\u26A0 ${n(c.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${c.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);I?C.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):H?C.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):h&&C.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),i.unreadMessageCount>0&&!v&&C.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${i.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let E=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,U=m.status==="MergeQueued"||E?It(E,a.mergeQueueEntry):"",l=wt(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${u.join("")}</div>
    ${C.join("")}
    ${U}
    ${l}
  `;let q=i.tags?.length?i.tags.map(c=>`<span class="tag tag-custom" style="border-color:${n(c.color)};color:${n(c.color)};">${n(c.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',b=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">\u2191 #${i.parentTask.id} [${n(de[i.parentTask.status]||i.parentTask.status)}] ${n(i.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',M=m.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(c=>`#${c}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(m.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(ze(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${v?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${n(m.waitReason)}`:""}
      </div>
    `:"",O=m.scheduledTaskId?a.schedules.find(c=>c.id===m.scheduledTaskId):null,j=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${n(O?`${O.name} (#${O.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${n(m.scheduledIssueKey)}</span>`:""}
        ${ts(O)}
      </div>
    `:"",K=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${T?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",se=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),oe=se.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${se.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${se.map(c=>`<code>${n(c)}</code>`).join("\u3001")}</div>`:"",ce=Xt(i.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${q}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${b}</div>
        ${j}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(m.adapterName)} / <strong>${n(m.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${p?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${K}
        ${M}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(m.sessionTitle||"-")}${o?` [${n(o)}]`:""}${es(y)}<br/>
          ${y?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${n(ye(y.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${n(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${oe}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${n(m.branchName||"-")}<br/>${n(m.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${m.mergedCommitHash?`\u4E3B\u5E72\uFF1A${n(m.mergedCommitHash)}`:m.deliveredBranchHash?`\u5206\u652F\uFF1A${n(m.deliveredBranchHash)}`:"-"}
        </div>
        ${m.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${n(m.planSummary)}${m.planDocPath?`
${n(m.planDocPath)}`:""}</div>`:""}
        ${m.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${n(m.completionSummary)}</div>`:""}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${n(m.lastError)}</div>`:""}
      </div>
    </div>
    ${ce}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${i.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(i.messages||[]).some(c=>!c.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(i.messages||[]).length>0?i.messages.map(c=>{let L=c.senderRole==="User"?"\u7528\u6237":c.fromTaskId?`\u5DE5\u5355 #${c.fromTaskId}`:c.senderRole,X=c.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':c.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${c.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(L)}</strong> \xB7 <span class="tag">${n(yt[c.kind]||c.kind)}</span> ${X}</span>
              <span class="text-muted">${ye(c.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(c.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let ne=new Map(a.allTasksById);for(let c of i.subtasks||[])ne.set(c.id,c);let ve=(i.subtasks||[]).filter(c=>!c.isArchived),ae=(i.subtasks||[]).filter(c=>c.isArchived),ue=i.subtaskProgress||Oe(i.subtasks||[]),Ee=We(ue,"detail"),x=c=>{if(c.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let L=Ye(c,ne),X=L.hasInternalDeps&&L.waveCount>1,ie=new Map;for(let Q of L.nodes)ie.set(Q.waveIndex,(ie.get(Q.waveIndex)||0)+1);let pe=-1,_=[];L.hasCycle&&_.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let Q of L.nodes){if(X&&Q.waveIndex!==pe){pe=Q.waveIndex;let ee=ie.get(Q.waveIndex)||1,me=Q.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${Q.waveIndex+1} \u6279${ee>1?` \xB7 \u53EF\u5E76\u884C \xD7${ee}`:""}`;_.push(`<div class="wave-group-head"><span class="wave-pill">${n(me)}</span></div>`)}let Y=Q.task,J=[...Q.inSiblingDeps.map(ee=>Et(ee,ne,!1)),...Q.externalDeps.map(ee=>Et(ee,ne,!0))].join("");_.push(`
        <div class="subtask-row" data-jump-task="${Y.id}">
          <span class="task-key task-key-sm">#${Y.id}</span>
          <span class="status-badge st-${n(Y.status)}">${n(de[Y.status]||Y.status)}</span>
          <span style="flex:1;min-width:120px;">${n(Y.title)}</span>
          ${J}
          ${Y.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(Y.mergedCommitHash))}</span>`:""}
          ${!Y.mergedCommitHash&&Y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(Y.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return _.join("")},R=Ge.has(m.id),d=ae.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${ae.length})</span>
        <span>${R?"\u25BE":"\u25B8"}</span>
      </button>
      ${R?`<div class="stack-sm">${x(ae)}</div>`:""}
    `:"",W=i.prerequisites.length?i.prerequisites.map(c=>`
        <div class="subtask-row" data-jump-task="${c.taskId}">
          <span class="task-key task-key-sm">#${c.taskId}</span>
          <span class="status-badge st-${n(c.status)}">${n(de[c.status]||c.status)}</span>
          <span>${n(c.title)}</span>
          ${c.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(c.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',N=i.dependents.length?i.dependents.map(c=>`<button type="button" class="link-chip" data-jump-task="${c.id}">#${c.id} ${n(c.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ve.length}${ae.length>0?` \xB7 \u5DF2\u5F52\u6863 ${ae.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${Ee}
      <div class="stack-sm">${x(ve)}</div>
      ${d}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${W}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${N}</div>
    </div>
  `;let f=m.status!=="Done"&&m.status!=="Cancelled",B=document.getElementById("detailSlotCancel");f&&!B.querySelector("#actCancel")?B.innerHTML=`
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
    `:f||(B.innerHTML="");let w=i.events.slice().reverse().map(c=>`
    <div class="event-item">
      <div class="event-time">${ye(c.createdAtUtc)} \xB7 ${n(c.kind)}</div>
      <div>${n(c.message)}</div>
      ${c.detail?`<pre class="event-detail">${n(c.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${i.events.length} \u6761\uFF09</h3>
      <div>${w}</div>
    </div>
  `,Zt(m,r,t,s,e,a)}function Et(e,t,s){let a=t.get(e);if(!a)return`<span class="dep-pill ${s?"dep-pill-ext":""}" data-dep-jump="${e}">${s?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${n(`#${a.id} [${de[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function Xt(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(o=>{let p=new Date(o.startedAtUtc).getTime(),v=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(v-p)/1e3)}}),a=s.reduce((o,p)=>o+p.sec,0)||1,r=s.map(({span:o,sec:p})=>{let v=p/a*100,T=Ne[o.status]||"#64748b",k=`${de[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${$e(p)}`;return`<div style="width:${v.toFixed(2)}%;background:${T};height:100%;" title="${n(k)}"></div>`}).join(""),i=s.map(({span:o,sec:p})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ne[o.status]||"#64748b"};margin-right:5px;"></i>${n(de[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${ye(o.startedAtUtc)} \u2192 ${o.endedAtUtc?ye(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${$e(p)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${$e(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Lt(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${n(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',s=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${n(a.shortHash)}</span>
          <span>${n(a.subject)}</span>
          <span class="text-muted">${n(a.author)} \xB7 ${ye(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${n(e.branchName||"-")} vs ${n(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${n(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${s}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${n(e.diffStat)}</pre>`:""}
  `}function Gt(e,t,s){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let i=document.getElementById("commitInspectArea");i.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);Bt.set(e,o),i.innerHTML=Lt(o)}catch(o){i.innerHTML=`<div class="banner banner-err">${n(o.message)}</div>`}})()});let r=document.getElementById("sendMsgForm");r&&(r.onsubmit=i=>{i.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,p=document.getElementById("msgContent"),v=p.value.trim();if(!v)return;await t.sendMessage(e,v,o),p.value="",P("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await s.onRefresh()}catch(o){P(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function Zt(e,t,s,a,r,i){let o=(h,y)=>{let m=document.getElementById(h);m&&(m.onclick=()=>{y().catch(u=>P(u.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>a.onEditTask(e));let v=document.getElementById("actCreateSub");v&&(v.onclick=()=>a.onCreateSubtask(e.id));let T=document.getElementById("copySessionBtn");T&&(T.onclick=()=>at(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let k=document.getElementById("toggleArchivedSubsBtn");k&&(k.onclick=()=>{Ge.has(e.id)?Ge.delete(e.id):Ge.add(e.id),Pt(r,s,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>a.onSelectTask(Number(h.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(h=>{h.onclick=y=>{y.stopPropagation(),a.onSelectTask(Number(h.dataset.depJump))}}),o("actPublish",async()=>{await s.publishTask(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),P(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await s.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let h=await s.archiveTask(e.id,!0,!1);P(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let h=await s.archiveTask(e.id,!0,!0);P(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let h=await s.archiveTask(e.id,!1,!1);P(h.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let h=await s.archiveTask(e.id,!1,!0);P(h.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,h,y),P(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),P("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function es(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${n(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ts(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),s=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!s&&(e.healthySkipCount||0)<=0)return"";let a=je(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` \xB7 ${ye(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${n(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${n(a.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${n(r||"\uFF1A-")}</span>
      </div>
      ${i}
    </div>
  `}var At=null;function Ht(){At===null&&(At=window.setInterval(Ze,1e3))}function Ze(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let s=t.dataset.liveSince;if(!s)return;let a=new Date(s).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",p=Number(t.dataset.liveEstMs||0);if(p>0){let v=p/1e3,T=Math.max(0,v-r);r>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${$e(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${$e(v)})${o}`):T>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${$e(r)} \xB7 \u7EA6\u5269 ${$e(T)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${$e(r)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${i}${$e(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let s=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!s||a<=0||i<=0)return;let o=new Date(s).getTime();if(!Number.isFinite(o))return;let p=Math.min(.95,Math.max(.08,(e-o)/a)),v=Math.min(97,Math.max(4,Math.round(r+i*p)));t.style.width=`${v}%`})}function Rt(e,t){let s=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),r=document.getElementById("maintModelList"),i=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),p=document.getElementById("maintModelName"),v=document.getElementById("maintModelDesc"),T=document.getElementById("maintWorktreeList"),k=document.getElementById("scanWorktreesBtn"),h=document.getElementById("cleanAllWorktreesBtn"),y=document.getElementById("cleanDeleteBranches"),m=null,u=[],I=()=>{if(!m)return;let $=a.value||m.config.defaultAdapter||"antigravity",C=m.modelsByAdapter?.[$]||[];r.innerHTML=C.length>0?C.map(D=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(D.displayName)}</strong>
              <span class="tag mono">${n(D.modelId)}</span>
              <span class="tag">${n(D.source)}</span>
              ${D.description?`<span class="task-id">${n(D.description)}</span>`:""}
            </div>
            ${D.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(D.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',r.querySelectorAll("[data-del-model]").forEach(D=>{D.onclick=()=>{let E=D.dataset.delModel;(async()=>{try{await e.deleteModel($,E),P(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${E}`),await t()}catch(U){P(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}})()}})},H=()=>{if(u.length===0){T.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}T.innerHTML=u.map(($,C)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n($.worktreePath)}</div>
          <div class="task-id">${n($.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n($.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${C}">\u6E05\u7406</button>
      </div>
    `).join(""),T.querySelectorAll("[data-clean-idx]").forEach($=>{$.onclick=()=>{let C=u[Number($.dataset.cleanIdx)];C&&(async()=>{try{let D=await e.cleanupOrphanWorktrees([C.worktreePath],y.checked);P(`\u5DF2\u6E05\u7406 ${D.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await A()}catch(D){P(`\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()}})},A=async()=>{T.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{u=await e.listOrphanWorktrees(),H()}catch($){T.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n($.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),a.onchange=I,k.onclick=()=>{A()},h.onclick=()=>{(async()=>{try{let $=await e.cleanupOrphanWorktrees([],y.checked);P(`\u5171\u6E05\u7406 ${$.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await A()}catch($){P(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${$.message}`)}})()},i.addEventListener("submit",$=>{$.preventDefault(),(async()=>{try{let C=a.value||m?.config.defaultAdapter||"antigravity";await e.saveModel(C,o.value.trim(),p.value.trim(),v.value.trim()),i.reset(),P("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(C){P(`\u4FDD\u5B58\u5931\u8D25\uFF1A${C.message}`)}})()}),{open($){m=$,a.innerHTML=$.adapters.map(C=>`<option value="${n(C.name)}" ${C.name===$.config.defaultAdapter?"selected":""}>${n(C.name)}</option>`).join(""),I(),s.classList.remove("hidden"),A()},refresh($){m=$,s.classList.contains("hidden")||I()}}}function Dt(e,t){let s=t.getBoundingClientRect();e.style.top=`${Math.round(s.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,r=s.right-a;r>=10&&r+a<=window.innerWidth-10?(e.style.left=`${Math.round(r)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function rt(e,t,s){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],p=r?.running||[],v=r?.queued||[],T=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,k=i?p.find(A=>A.taskId===i.taskId&&A.kind==="MergeVerify"):void 0,h=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${n(i.taskTitle)}</strong></span>
         </div>
         ${Xe(i,void 0,k)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',y=o.length>0?o.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${A.queuePosition}</strong> <span class="task-key task-key-sm">#${A.taskId}</span> ${n(A.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${A.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${A.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${A.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${be(A.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${A.priority}</span>
          </div>
        </div>
      `).join(""):"",m=p.length>0?p.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${A.taskId}</span> <strong>${n(A.taskTitle)}</strong></span>
          </div>
          ${Qe(A,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',u=v.length>0?v.map(A=>`
        <div class="queue-entry" data-pop-task="${A.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${A.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${A.taskId}</span> ${n(A.taskTitle)}</span>
            <span class="test-progress-meta">${A.estimatedRemainingMs?`\u7EA6\u7B49 ~${be(A.estimatedRemainingMs)}`:n(A.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",I=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${p.length}/${T}</span>
    </div>
    ${I}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${h}
        ${y?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${y}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${p.length}/${T} \xB7 \u961F ${v.length}</span>
        </div>
        ${m}
        ${u?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${v.length}\uFF09</div>${u}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(A=>{A.onclick=()=>{e.classList.add("hidden"),s.onSelectTask(Number(A.dataset.popTask))}});let H=e.querySelector("#popUnlockMergeBtn");if(H&&a?.mergeLockTaskId){let A=a.mergeLockTaskId;H.onclick=()=>{(async()=>await Fe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${A} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&s.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function lt(e,t,s){let{snapshot:a,adapters:r,testQueue:i}=t,o=a.maxConcurrency,p=i?.maxConcurrentTestRuns??a.maxConcurrentTestRuns??1,v=Math.max(1,a.totalLogicalProcessors??16),T=a.testMaxCpuCores??0,k=T>0&&T<v?`${T}/${v}`:`\u4E0D\u9650(${v})`,h=r.map(y=>`
    <span class="tag ${y.isAvailable?"tag-hash":"tag-warn"}" title="${n(y.statusSummary)}">
      ${n(y.name)}: ${y.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
        <span class="stepper-val">${p}</span>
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
        <span class="stepper-val">${k}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div class="text-muted" style="margin-bottom:5px;">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</div>
      <div class="card-meta">${h}</div>
    </div>
  `,e.querySelector("#resDecConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.max(1,o-1))},e.querySelector("#resIncConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.min(32,o+1))},e.querySelector("#resDecTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.max(1,p-1))},e.querySelector("#resIncTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.min(16,p+1))},e.querySelector("#resDecCores").onclick=()=>{if(v<=1)return;let y=T<=0||T>=v?v-1:Math.max(1,T-1);s.onUpdateRuntime(void 0,void 0,void 0,y)},e.querySelector("#resIncCores").onclick=()=>{if(T<=0||T>=v)return;let y=T+1>=v?0:T+1;s.onUpdateRuntime(void 0,void 0,void 0,y)}}function Nt(e,t,s){let a=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),p=document.getElementById("schName"),v=document.getElementById("schKind"),T=document.getElementById("schIntervalWrap"),k=document.getElementById("schCronWrap"),h=document.getElementById("schIntervalMinutes"),y=document.getElementById("schCronExpr"),m=document.getElementById("schCronPreset"),u=document.getElementById("schPrecheckCommand"),I=document.getElementById("schPrecheckTimeout"),H=document.getElementById("schTitleTemplate"),A=document.getElementById("schDesc"),$=document.getElementById("schPriority"),C=document.getElementById("schMode"),D=document.getElementById("schAutoMerge"),E=document.getElementById("schAdapter"),U=document.getElementById("schModel"),l=document.getElementById("schPreset"),q=document.getElementById("schTagPicker"),b=document.getElementById("schEnabled"),M=document.getElementById("schPublish"),O=null,j=null,K=new Set,se=()=>{let x=v.value==="Cron";T.classList.toggle("hidden",x),k.classList.toggle("hidden",!x)},oe=(x,R)=>{if(!O)return;let d=O.modelsByAdapter?.[x]||[],W=d.map(N=>`<option value="${n(N.modelId)}">${n(N.displayName)} (${n(N.modelId)})</option>`);R&&!d.some(N=>N.modelId===R)&&W.unshift(`<option value="${n(R)}">${n(R)}</option>`),U.innerHTML=W.join("")||'<option value="pro">pro</option>',R?U.value=R:O.config.defaultModel&&d.some(N=>N.modelId===O.config.defaultModel)&&(U.value=O.config.defaultModel)},ce=(x,R,d)=>{if(!O)return;let W=[...new Set([O.config.defaultAdapter,...O.adapters.map(w=>w.name)])];E.innerHTML=W.map(w=>`<option value="${n(w)}">${n(w)}</option>`).join("");let N=x||O.config.defaultAdapter||"antigravity";E.value=N,oe(N,R);let f=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];l.innerHTML=f.map(w=>`<option value="${n(w)}">${w==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":w==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(w)}</option>`).join(""),l.value=d||"default";let B=Le(O.snapshot.tags||[]);if(B.length===0){q.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}q.innerHTML=B.map(({tag:w,depth:c})=>`
      <label class="picker-row" style="padding-left:${c*14+4}px;">
        <input type="checkbox" data-sch-tag="${w.id}" ${K.has(w.id)?"checked":""} />
        <span class="color-dot" style="background:${n(w.color)};"></span>
        <span class="picker-text">${n(w.name)}</span>
      </label>
    `).join(""),q.querySelectorAll("[data-sch-tag]").forEach(w=>{w.onchange=()=>{let c=Number(w.dataset.schTag);w.checked?K.add(c):K.delete(c)}})},ne=()=>{j=null,K=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),v.value="Interval",h.value="60",y.value="0 9 * * *",m.value="",u.value="",I.value="120",$.value="50",C.value="AutoImplement",D.value=O?.config.autoMergeByDefault===!1?"false":"true",b.checked=!0,M.checked=!0,se(),ce()},ve=x=>{j=x.id,K=new Set(x.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${x.id}\uFF1A${x.name}`,p.value=x.name,v.value=x.scheduleKind,h.value=String(x.intervalMinutes||60),y.value=x.cronExpression||"0 9 * * *",m.value="",u.value=x.precheckCommand||"",I.value=String(x.precheckTimeoutSeconds||120),H.value=x.taskTitleTemplate,A.value=x.taskDescription||"",$.value=String(x.priority),C.value=x.executionMode,D.value=x.autoMerge?"true":"false",b.checked=x.enabled,M.checked=x.publishImmediately,se(),ce(x.adapterName,x.model,x.verifyPreset)},ae=x=>{if(x.scheduleKind==="Cron")return`Cron: ${x.cronExpression||"-"}`;let R=x.intervalMinutes;return R%1440===0?`\u6BCF ${R/1440} \u5929`:R%60===0?`\u6BCF ${R/60} \u5C0F\u65F6`:`\u6BCF ${R} \u5206\u949F`},ue=x=>{let R=!!(x.precheckCommand&&x.precheckCommand.trim()),d=x.lastPrecheckOutcome&&x.lastPrecheckOutcome!=="None";if(!R&&!d&&(x.healthySkipCount||0)<=0)return"";let W=je(x.lastPrecheckOutcome),N=`${x.precheckTimeoutSeconds||120}s`,f=x.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${n(ye(x.lastPrecheckAtUtc))}</span>`:"",B=R?`<div class="schedule-precheck-cmd" title="${n(x.precheckCommand)}">\u547D\u4EE4 (${N})\uFF1A${n(x.precheckCommand)}</div>`:"",w=x.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${n(x.lastPrecheckSummary)}">${n(x.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${W.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${W.tagClass}">${n(W.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${x.healthySkipCount||0} \u6B21</span>
          </span>
          ${f}
        </div>
        ${B}
        ${w}
      </div>
    `},Ee=()=>{if(!O)return;let x=O.snapshot.scheduledTasks||[];if(x.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}r.innerHTML=x.map(d=>{let W=d.lastTaskStatus?de[d.lastTaskStatus]||d.lastTaskStatus:"\u5DF2\u79FB\u9664",N=!!(d.lastTaskId&&d.lastTaskStatus&&!["Done","Cancelled"].includes(d.lastTaskStatus)),f=!!(d.precheckCommand&&d.precheckCommand.trim()),B=je(d.lastPrecheckOutcome),w=d.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${d.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${d.lastTaskId} [${n(W)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',c=ue(d),L=d.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${n(d.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${d.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${d.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${d.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${d.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",X=f||d.lastPrecheckOutcome&&d.lastPrecheckOutcome!=="None"?`<span class="tag ${B.tagClass}">${n(B.label)}</span>`:"",ie=f||(d.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${d.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${d.hasOverlapWarning||d.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${n(d.name)}</strong>
              <span class="tag ${d.enabled?"tag-hash":""}">${d.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${n(ae(d))}</span>
              ${X}
              ${!f&&N?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${d.id} \xB7 \u5EFA\u5355 ${d.triggerCount} \u6B21${ie}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${n(d.taskTitleTemplate)} \xB7 ${n(d.model)} \xB7 P${d.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${d.enabled?n(ye(d.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${d.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${n(ye(d.lastTriggeredAtUtc))}`:""}
          </div>
          ${c}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${w}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${d.id}" data-next-enabled="${d.enabled?"false":"true"}">${d.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${d.id}">${f?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${d.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${d.id}">\u5220\u9664</button>
            </div>
          </div>
          ${L}
        </div>
      `}).join("");let R=new Map(x.map(d=>[d.id,d]));r.querySelectorAll("[data-jump-sch-task]").forEach(d=>{d.onclick=()=>{a.classList.add("hidden"),s(Number(d.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.toggleSch),N=d.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(W,N),P(N?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(f){P(`\u5207\u6362\u5931\u8D25\uFF1A${f.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.triggerSch),N=d.textContent||"\u7ACB\u5373\u89E6\u53D1";d.disabled=!0,d.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let f=await e.triggerScheduleNow(W);P(f.message||(f.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(f){P(`\u89E6\u53D1\u5931\u8D25\uFF1A${f.message}`)}finally{d.disabled=!1,d.textContent=N}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(W),P("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(N){P(`\u6D88\u9664\u5931\u8D25\uFF1A${N.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(d=>{d.onclick=()=>{let W=R.get(Number(d.dataset.editSch));W&&ve(W)}}),r.querySelectorAll("[data-del-sch]").forEach(d=>{d.onclick=()=>{let W=Number(d.dataset.delSch);(async()=>{try{await e.deleteSchedule(W),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),j===W&&ne(),await t()}catch(N){P(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}})()}})};return v.onchange=se,E.onchange=()=>oe(E.value),m.onchange=()=>{m.value&&(y.value=m.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>ne(),i.addEventListener("submit",x=>{x.preventDefault(),(async()=>{try{let R=u.value.trim(),d=Number(I.value),W=Number.isFinite(d)&&I.value.trim()!==""?Math.round(d):120,N={name:p.value.trim(),enabled:b.checked,scheduleKind:v.value,intervalMinutes:Number(h.value)||60,cronExpression:v.value==="Cron"?y.value.trim():null,taskTitleTemplate:H.value.trim(),taskDescription:A.value.trim(),priority:Number($.value)||50,executionMode:C.value,autoMerge:D.value==="true",adapterName:E.value,model:U.value,verifyPreset:l.value,tagIds:[...K],publishImmediately:M.checked,precheckCommand:R||null,clearPrecheckCommand:j!==null&&!R,precheckTimeoutSeconds:W};j!==null?(await e.updateSchedule(j,N),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(N),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),ne(),await t()}catch(R){P(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${R.message}`)}})()}),{open(x){O=x,ne(),Ee(),a.classList.remove("hidden")},refresh(x){O=x,a.classList.contains("hidden")||Ee()}}}function Ft(e,t){let s=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),p=document.getElementById("tagParent"),v=document.getElementById("tagColor"),T=document.getElementById("tagDesc"),k=document.getElementById("tagDefaultModel"),h=document.getElementById("tagDefaultPreset"),y=document.getElementById("tagPromptHint"),m=document.getElementById("tagSortOrder"),u=document.getElementById("tagDeletePolicy"),I=null,H=null,A=E=>{if(!I)return;let U=Le(I.snapshot.tags||[]);p.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...U.filter(M=>M.tag.id!==E).map(M=>`<option value="${M.tag.id}">${"\u3000".repeat(M.depth)}${n(M.tag.name)}</option>`)].join("");let l=I.config.defaultAdapter||"antigravity",q=I.modelsByAdapter?.[l]||[];k.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...q.map(M=>`<option value="${n(M.modelId)}">${n(M.displayName)} (${n(M.modelId)})</option>`)].join("");let b=[...new Set(["default",...I.config.verifyPresets||[],"skip"])];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...b.map(M=>`<option value="${n(M)}">${M==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":M==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(M)}</option>`)].join("")},$=(E=null)=>{H=null,i.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),v.value="#4f8cff",m.value="0",A(null),p.value=E?String(E):""},C=E=>{H=E.id,i.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,A(E.id),o.value=E.name,p.value=E.parentId?String(E.parentId):"",v.value=E.color||"#4f8cff",T.value=E.description||"",k.value=E.defaultModel||"",h.value=E.defaultVerifyPreset||"",y.value=E.promptHint||"",m.value=String(E.sortOrder||0)},D=()=>{if(!I)return;let E=Le(I.snapshot.tags||[]);if(E.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=E.map(({tag:l,depth:q})=>`
      <div class="tag-tree-row" style="padding-left:${q*16+8}px;">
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
    `).join("");let U=new Map((I.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>$(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let q=U.get(Number(l.dataset.editTag));q&&C(q)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let q=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(q,u.value),P("\u6807\u7B7E\u5DF2\u79FB\u9664"),H===q&&$(),await t()}catch(b){P(`\u5220\u9664\u5931\u8D25\uFF1A${b.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>$(),r.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let U=p.value?Number(p.value):null,l={name:o.value.trim(),color:v.value||"#4f8cff",description:T.value.trim(),sortOrder:Number(m.value)||0};H!==null?(U!==null?l.parentId=U:l.clearParentId=!0,k.value?l.defaultModel=k.value:l.clearDefaultModel=!0,h.value?l.defaultVerifyPreset=h.value:l.clearDefaultVerifyPreset=!0,y.value.trim()?l.promptHint=y.value.trim():l.clearPromptHint=!0,await e.updateTag(H,l),P("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(U!==null&&(l.parentId=U),k.value&&(l.defaultModel=k.value),h.value&&(l.defaultVerifyPreset=h.value),y.value.trim()&&(l.promptHint=y.value.trim()),await e.createTag(l),P("\u6807\u7B7E\u5DF2\u521B\u5EFA")),$(),await t()}catch(U){P(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(E){I=E,$(),D(),s.classList.remove("hidden")},refresh(E){I=E,s.classList.contains("hidden")||D()}}}function Ot(e,t){let s=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),o=document.getElementById("inDesc"),p=document.getElementById("inPriority"),v=document.getElementById("inMode"),T=document.getElementById("inAutoMerge"),k=document.getElementById("inParentTask"),h=document.getElementById("inAdapter"),y=document.getElementById("inModelSelect"),m=document.getElementById("customModelWrap"),u=document.getElementById("inCustomModel"),I=document.getElementById("inSaveCustomModel"),H=document.getElementById("inPreset"),A=document.getElementById("publishFieldWrap"),$=document.getElementById("inPublish"),C=document.getElementById("tagPicker"),D=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),U=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),q=document.getElementById("submitTaskBtn"),b=null,M=null,O=new Set,j=new Set,K=!1,se=!1,oe=(R,d)=>{if(!b)return;let W=b.modelsByAdapter?.[R]||[],N=W.some(B=>B.modelId.toLowerCase()===d.toLowerCase()),f=W.map(B=>`<option value="${n(B.modelId)}">${n(B.displayName)} (${n(B.modelId)})</option>`).join("");if(y.innerHTML=`${f}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,N){let B=W.find(w=>w.modelId.toLowerCase()===d.toLowerCase());y.value=B.modelId,m.classList.add("hidden"),u.value=""}else d?(y.value="__custom__",m.classList.remove("hidden"),u.value=d):W.length>0&&(y.value=W[0].modelId,m.classList.add("hidden"))},ce=()=>{if(!b)return;let R=Le(b.snapshot.tags||[]);if(R.length===0){C.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}C.innerHTML=R.map(({tag:d,depth:W})=>{let N=j.has(d.id)?"checked":"",f=[d.defaultModel?`\u6A21\u578B:${d.defaultModel}`:"",d.defaultVerifyPreset?`\u9A8C\u8BC1:${d.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${W*14+4}px;">
          <input type="checkbox" value="${d.id}" ${N} />
          <span class="color-dot" style="background:${n(d.color)};"></span>
          <span>${n(d.name)}</span>
          ${f?`<span class="task-id">(${n(f)})</span>`:""}
        </label>
      `}).join(""),C.querySelectorAll('input[type="checkbox"]').forEach(d=>{d.onchange=()=>{let W=Number(d.value);d.checked?j.add(W):j.delete(W),!M&&b&&ne(b.snapshot.tags)}})},ne=R=>{let d=new Map(R.map(f=>[f.id,f])),W=null,N=null;for(let f of j){let B=f,w=new Set;for(;B&&!w.has(B);){w.add(B);let c=d.get(B);if(!c)break;!W&&c.defaultModel&&(W=c.defaultModel),!N&&c.defaultVerifyPreset&&(N=c.defaultVerifyPreset),B=c.parentId}}!K&&W&&oe(h.value,W),!se&&N&&(H.value=N)},ve=()=>{if(!b)return;let R=b.snapshot.tasks,d=new Map((b.snapshot.tags||[]).map(c=>[c.id,c])),W=new Map(R.map(c=>[c.id,c])),N=D.value.trim().toLowerCase(),f=E.checked,B=M?.id??-1;O.size===0?U.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(U.innerHTML=[...O].map(c=>{let L=W.get(c),X=L?`#${L.id} ${L.title}`:`#${c}`;return`<span class="chip">#${c} ${n(L?L.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${c}" title="${n(X)}">\xD7</button></span>`}).join(""),U.querySelectorAll("[data-remove-dep]").forEach(c=>{c.onclick=()=>{O.delete(Number(c.dataset.removeDep)),ve()}}));let w=R.filter(c=>c.id!==B&&c.status!=="Cancelled").filter(c=>f||c.status!=="Done"||O.has(c.id)).filter(c=>{if(!N)return!0;let L=N.startsWith("#")?N.slice(1):N,X=(c.tagIds||[]).map(ie=>d.get(ie)?.name||"").join(" ").toLowerCase();return String(c.id).includes(L)||c.title.toLowerCase().includes(N)||(de[c.status]||c.status).toLowerCase().includes(N)||X.includes(N)}).sort((c,L)=>{let X=c.status==="Done"?1:0,ie=L.status==="Done"?1:0;return X!==ie?X-ie:L.id-c.id});l.innerHTML=w.length>0?w.slice(0,80).map(c=>{let L=O.has(c.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${c.id}" ${L} />
              <span class="status-badge st-${n(c.status)}">${n(de[c.status]||c.status)}</span>
              <span class="task-key task-key-sm">#${c.id}</span>
              <span class="picker-text">${n(c.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(c=>{c.onchange=()=>{let L=Number(c.value);c.checked?O.add(L):O.delete(L),ve()}})};h.onchange=()=>{let R=y.value==="__custom__"?u.value.trim():y.value;oe(h.value,R)},y.onchange=()=>{K=!0,y.value==="__custom__"?(m.classList.remove("hidden"),u.focus()):m.classList.add("hidden")},H.onchange=()=>{se=!0},D.oninput=ve,E.onchange=ve;let ae=(R,d,W,N,f,B)=>{b=R,h.innerHTML=R.adapters.map(L=>`<option value="${n(L.name)}">${n(L.name)} (${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),h.value=N;let w=[...new Set(["default",...R.config.verifyPresets||[],"skip"])];H.innerHTML=w.map(L=>`<option value="${n(L)}">${L==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":L==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(L)}</option>`).join(""),H.value=w.includes(B)?B:"default";let c=R.snapshot.tasks.filter(L=>L.id!==d&&L.status!=="Cancelled");k.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...c.map(L=>`<option value="${L.id}">#${L.id} [${n(de[L.status]||L.status)}] ${n(L.title)}</option>`)].join(""),k.value=W?String(W):"",oe(N,f),D.value="",E.checked=!1,I.checked=!1,ce(),ve()},ue=(R,d=null)=>{M=null,K=!1,se=!1,O=new Set,j=new Set,a.textContent=d?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${d}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",q.textContent="\u521B\u5EFA\u5DE5\u5355",A.classList.remove("hidden"),r.reset(),p.value="50",v.value="AutoImplement",T.value=R.config.autoMergeByDefault?"true":"false",$.checked=!0,ae(R,null,d,R.config.defaultAdapter||"antigravity",R.config.defaultModel||"pro","default"),s.classList.remove("hidden"),i.focus()},Ee=(R,d)=>{M=d,K=!0,se=!0,O=new Set(d.dependencyIds||[]),j=new Set(d.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${d.id}`,q.textContent="\u4FDD\u5B58\u4FEE\u6539",A.classList.add("hidden"),i.value=d.title,o.value=d.description,p.value=String(d.priority),v.value=d.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",T.value=d.autoMerge?"true":"false",ae(R,d.id,d.parentTaskId??null,d.adapterName,d.model,d.verifyPreset),s.classList.remove("hidden")},x=()=>{s.classList.add("hidden"),M=null};return document.getElementById("closeTaskModalBtn").onclick=x,document.getElementById("cancelTaskModalBtn").onclick=x,r.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let d=h.value,W=y.value==="__custom__",N=W?u.value.trim():y.value;if(!N){P("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}W&&I.checked&&await e.saveModel(d,N,N,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let f=k.value,B=f?Number(f):void 0,w={title:i.value.trim(),description:o.value.trim(),priority:Number(p.value),executionMode:v.value,autoMerge:T.value==="true",adapterName:d,model:N,verifyPreset:H.value,dependencyIds:[...O],tagIds:[...j]};if(M)B?w.parentTaskId=B:w.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(M.status)||delete w.dependencyIds,await e.updateTask(M.id,w),P(`\u5DE5\u5355 #${M.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{B&&(w.parentTaskId=B),w.publishImmediately=$.checked;let c=await e.createTask(w);P(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${c.id}`)}x(),await t()}catch(d){P(`\u64CD\u4F5C\u5931\u8D25\uFF1A${d.message}`)}})()}),{openCreate:ue,openEdit:Ee,close:x}}function qt(e,t,s,a,r){let{snapshot:i,mergeQueue:o}=s,p=new Map(i.tags.map(b=>[b.id,b])),v=new Map((i.scheduledTasks||[]).map(b=>[b.id,b])),T=new Map;for(let b of i.scheduledTasks||[])if(b.hasOverlapWarning&&b.lastTaskId){let M=T.get(b.lastTaskId)||[];M.push(b),T.set(b.lastTaskId,M)}let k=new Set(i.staleSessionTaskIds||[]),h=i.sessionActivities||{},y=i.unreadMessageCounts||{},m=ss(i.tasks,i.subtaskProgressByTaskId),u=$t(s.testQueue),I=Tt(o),H=o?.active??null,A=H?.taskId??i.activeMergeTaskId??null,$=i.tasks.filter(b=>b.status==="Failed"||b.status==="PlanReady"||k.has(b.id)||T.has(b.id));t.innerHTML=[`<button class="tab-btn ${$.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${$.length})</button>`,...st.map(b=>{let M=i.tasks.filter(O=>b.statuses.includes(O.status)).length;return`<button class="tab-btn ${a.activeMobileTab===b.key?"active":""}" data-tab="${b.key}">${n(b.title)} (${M})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${i.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(b=>{b.onclick=()=>r.onMobileTabChange(b.dataset.tab||"attention")});let C={boardState:s,tagById:p,scheduleById:v,blockingSchedulesByTaskId:T,staleSet:k,sessionActivities:h,unreadCounts:y,subtaskProgressMap:m,testRunByTaskMap:u,mergeEntryByTaskMap:I,activeMerge:H,activeMergeTaskId:A};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let b=qe($,"attention",C),M=b.map(O=>Ue(O,C)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${b.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${M}</div>
      </section>
    `,Wt(e,r);return}e.innerHTML=st.map(b=>{let M=i.tasks.filter(oe=>b.statuses.includes(oe.status)),O=a.activeMobileTab!=="all"&&a.activeMobileTab!==b.key?"mobile-hidden":"";if(b.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${O}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${M.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let j="",K="";if(b.key==="active"){let oe=qe(M.filter(ae=>ae.status==="Planning"||ae.status==="Running"),"active",C),ce=qe(M.filter(ae=>ae.status==="Waiting"),"waiting",C),ne=oe.map(ae=>Ue(ae,C)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ve=ce.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${ce.length}</span>
          </div>
          ${ce.map(ae=>Ue(ae,C)).join("")}
        `:"";j=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${i.activeSlotCount}/${i.maxConcurrency}</span>
        </div>
        ${ne}
        ${ve}
      `}else if(b.key==="done"){let oe=qe(M.filter(ue=>ue.status==="Done"),"done",C),ce=qe(M.filter(ue=>ue.status==="Cancelled"),"done",C),ne=oe.map(ue=>ue.id);ne.length>0&&(K+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ne.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),K+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ve=oe.map(ue=>Ue(ue,C)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',ae=ce.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${ce.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?ce.map(ue=>Ue(ue,C)).join(""):""}
        `:"";j=`${ve}${ae}`}else j=qe(M,b.key,C).map(ce=>Ue(ce,C)).join("")||`<div class="empty-col">${b.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${b.columnClass||""} ${O}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${b.dotColor};"></i>
            <span>${n(b.title)}</span>
            <span class="column-count">${M.length}</span>
          </span>
          <span class="column-actions">${K}</span>
        </div>
        <div class="column-list" data-col-scroll="${b.key}">${j}</div>
      </section>
    `}).join(""),Wt(e,r);let E=e.querySelector("#expandDoneColBtn");E&&(E.onclick=()=>r.onToggleDoneCollapsed());let U=e.querySelector("#collapseDoneColBtn");U&&(U.onclick=()=>r.onToggleDoneCollapsed());let l=e.querySelector("#toggleCancelledBtn");l&&(l.onclick=()=>r.onToggleCancelledExpanded());let q=e.querySelector("#bulkArchiveDoneBtn");q&&(q.onclick=()=>{let b=i.tasks.filter(M=>M.status==="Done"&&!M.isArchived).map(M=>M.id);b.length!==0&&(async()=>await Fe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&r.onBulkArchiveDone(b))()})}function qe(e,t,s){let a=[...e];if(t==="merge")return a.sort((i,o)=>{let p=s.activeMergeTaskId===i.id?0:1,v=s.activeMergeTaskId===o.id?0:1;if(p!==v)return p-v;let T=s.mergeEntryByTaskMap.get(i.id)?.queuePosition??9999,k=s.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return T-k||o.priority-i.priority||i.id-o.id}),a;if(t==="done")return a.sort((i,o)=>{let p=new Date(i.completedAtUtc||i.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-p||o.id-i.id}),a;if(t==="backlog"){let i=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,p)=>i(o.status)-i(p.status)||p.priority-o.priority||o.id-p.id),a}let r=i=>{let o=0;return i.status==="Failed"&&(o+=40),s.blockingSchedulesByTaskId.has(i.id)&&(o+=30),s.staleSet.has(i.id)&&(o+=25),s.boardState.snapshot.mergeLockTaskId===i.id&&(o+=20),i.status==="PlanReady"&&(o+=15),(s.unreadCounts[String(i.id)]||0)>0&&(o+=10),s.testRunByTaskMap.get(i.id)?.status==="Running"&&(o+=5),o};return a.sort((i,o)=>r(o)-r(i)||o.priority-i.priority||i.id-o.id),a}function Wt(e,t){e.querySelectorAll(".card").forEach(s=>{s.onclick=()=>t.onSelectTask(Number(s.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(s.dataset.taskId),s.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(s.dataset.taskId))}})}function ss(e,t){let s=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&s.set(o,i)}return s}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Oe(i);o&&s.set(r,o)}return s}function Ue(e,t){let s=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),r=t.sessionActivities[String(e.id)],i=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.mergeLockTaskId===e.id,p=t.testRunByTaskMap.get(e.id),v=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",T=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",k=[];e.status==="Failed"&&e.lastError?k.push(`<div class="card-excerpt card-excerpt-err" title="${n(e.lastError)}">${n(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&k.push(`<div class="card-excerpt card-excerpt-warn" title="${n(e.planSummary)}">${n(e.planSummary)}</div>`);let h=We(t.subtaskProgressMap.get(e.id),"card");if(h&&k.push(h),e.status==="MergeQueued"){let $=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,C=t.mergeEntryByTaskMap.get(e.id),D=Xe($,C,p);D&&k.push(D)}else{let $=Qe(p,e.status);$&&k.push($)}let y=[];e.parentTaskId&&y.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),i>0&&y.push(`<span class="tag tag-msg">\u2709 ${i} \u672A\u8BFB</span>`),o&&y.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let m=ns(r,a);m&&y.push(m);for(let $ of s)y.push(`<span class="tag tag-err" title="${n($.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${n($.name)}</span>`);if(e.status==="Waiting"){let $=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(C=>`#${C}`).join(","):"\u4FE1\u7BB1";y.push(`<span class="tag tag-wait">\u7B49 ${$} \xB7 ${n(ze(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&y.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&y.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map($=>`#${$}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let u=(e.tagIds||[]).map($=>t.tagById.get($)).filter($=>!!$);for(let $ of u.slice(0,2))y.push(`<span class="tag tag-custom" style="border-color:${n($.color)};color:${n($.color)};">${n($.name)}</span>`);u.length>2&&y.push(`<span class="tag">+${u.length-2}</span>`);let I=[];e.status==="Failed"&&I.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&I.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&I.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&I.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let H=I.length>0?`<div class="card-actions">${I.join("")}</div>`:"",A=s.length>0?"card-schedule-warn":"";return`
    <article class="card ${v} ${A}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${T}">#${e.id}</span>
        <span class="status-badge st-${n(e.status)}">${n(de[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${n(e.title)}">${n(e.title)}</div>
      ${k.join("")}
      <div class="card-footer">
        <div class="card-meta">${y.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${n(e.model)}">P${e.priority} \xB7 ${n(e.model)}</span>
      </div>
      ${H}
    </article>
  `}function ns(e,t){let s=e?.detail?` title="${n(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${s}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${s}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${a}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${s}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${s}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var dt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ct=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],ut=80,Re=new Set,we="full",Ut="",he=0,Se=0,mt=0,Ve=null;function as(e,t,s){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(s/108))),i=a/r,o=ct[ct.length-1];for(let k of ct)if(k>=i){o=k;break}let p=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/o)*o,T=[];for(let k=v;k<=t;k+=o){let h=(k-e)/a*100;h>=0&&h<=100&&T.push({ms:k,pct:h,label:Ke(k,p)})}return(T.length===0||T[0].pct>14)&&T.unshift({ms:e,pct:0,label:Ke(e,p)}),T[T.length-1].pct<86&&T.push({ms:t,pct:100,label:Ke(t,p)}),T}function jt(e,t,s,a){Ve&&(Ve.disconnect(),Ve=null),e.className="timeline-page";let r=new Map(s.map(f=>[f.id,f])),i=new Date(t.windowStartUtc).getTime(),o=Math.max(i+6e4,new Date(t.windowEndUtc).getTime()),p=`${t.windowStartUtc}|${a.includeArchived}`;Ut!==p||Se<=he||he<i-6e4||Se>o+3e5?(Ut=p,he=i,Se=o):Math.abs(Se-o)<3e4&&Math.abs(he-i)<3e4&&(he=i,Se=o);let v=t.excludedArchivedTaskCount??0,T=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':v>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${v} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",k=dt.map(f=>`
      <button type="button" class="legend-item legend-toggle ${Re.has(f.key)?"is-hidden":""}" data-series-toggle="${f.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${f.swatchClass}" style="border-top-color:${f.color};"></i>
        <span>${n(f.label)}</span>
      </button>
    `).join(""),h=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(f=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ne[f]};"></i>
      ${n(de[f])}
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
          ${k}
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
  `;let y=e.querySelector("#tlWorkspace"),m=e.querySelector("#tlChartBand"),u=e.querySelector("#tlYAxisCol"),I=e.querySelector("#tlChartWrap"),H=e.querySelector("#tlTopAxisTrack"),A=e.querySelector("#tlTopTicks"),$=e.querySelector("#tlBottomTicks"),C=e.querySelector("#tlScroll"),D=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),U=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),q=Date.now(),b=t.concurrencySeries||[],M=b.map(f=>new Date(f.atUtc).getTime()),O=[],j=()=>H.getBoundingClientRect(),K=()=>window.innerWidth<=640?60:44,se=()=>{let f=Math.max(240,H.clientWidth||640);O=as(he,Se,f);let B=O.map((w,c)=>`<span class="tl-tick-label ${c===0&&w.pct<4?"is-first":c===O.length-1&&w.pct>96?"is-last":""}" style="left:${w.pct.toFixed(3)}%;">${n(w.label)}</span>`).join("");A.innerHTML=B,$.innerHTML=B},oe=()=>{if(we==="collapsed")return;let f=Math.max(240,Math.floor(I.clientWidth||H.clientWidth||640)),B=we==="mini"?64:154,w=10,L=Math.max(24,B-w-8),X=Math.max(1,Se-he),ie=dt.filter(V=>!Re.has(V.key)),pe=b.reduce((V,Z)=>Math.max(V,Z.activeExecutionCount,Z.activeTestCount??0,Z.queuedTestCount??0,Z.waitingCount,Z.mergeQueuedCount,Z.planReadyCount),0),_=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),Q=V=>(V-he)/X*f,Y=V=>w+L-V/_*L;u.innerHTML=`<span>${_}</span>${we==="full"?`<span>${Math.round(_/2)}</span>`:""}<span>0</span>`;let J=L/_,ee=Math.min(3.2,Math.max(1.8,J*.22)),me=w+2,g=w+L-1.5,S=new Map;for(let V of ie)S.set(V.key,new Array(b.length));for(let V=0;V<b.length;V++){let Z=b[V],ke=new Map;for(let ge of ie){let Te=ge.pick(Z),Ie=ke.get(Te)||[];Ie.push(ge),ke.set(Te,Ie)}for(let[ge,Te]of ke.entries()){let Ie=Y(ge),Me=Te.length;for(let xe=0;xe<Me;xe++){let Ae=Ie;Me>1?Ae=ge===0?g-(Me-1-xe)*ee:Ie+(xe-(Me-1)/2)*ee:ge===0&&(Ae=g),S.get(Te[xe].key)[V]=Math.max(me,Math.min(g,Ae))}}}let F=V=>{if(b.length===0)return"";let Z=S.get(V.key);if(!Z||Z.length===0)return"";let ke=`M ${Q(M[0]).toFixed(1)} ${Z[0].toFixed(1)}`;for(let ge=1;ge<b.length;ge++){let Te=Z[ge-1].toFixed(1),Ie=Q(M[ge]).toFixed(1),Me=Z[ge].toFixed(1);ke+=` L ${Ie} ${Te} L ${Ie} ${Me}`}return ke},te=()=>{if(b.length===0||Re.has("active"))return"";let V=`M ${Q(M[0]).toFixed(1)} ${Y(b[0].activeExecutionCount).toFixed(1)}`;for(let Te=1;Te<b.length;Te++){let Ie=Y(b[Te-1].activeExecutionCount).toFixed(1),Me=Q(M[Te]).toFixed(1),xe=Y(b[Te].activeExecutionCount).toFixed(1);V+=` L ${Me} ${Ie} L ${Me} ${xe}`}let Z=Q(M[b.length-1]).toFixed(1),ke=Q(M[0]).toFixed(1),ge=(w+L).toFixed(1);return`${V} L ${Z} ${ge} L ${ke} ${ge} Z`},G=O.map(V=>{let Z=V.pct/100*f;return`<line x1="${Z.toFixed(1)}" y1="${w}" x2="${Z.toFixed(1)}" y2="${(w+L).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),re=[0,Math.round(_/2),_].filter((V,Z,ke)=>ke.indexOf(V)===Z).map(V=>{let Z=Y(V);return`<line x1="0" y1="${Z.toFixed(1)}" x2="${f}" y2="${Z.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),le=Y(t.maxConcurrency),Be=te(),Pe=ie.map(V=>{let Z=F(V);if(!Z)return"";let ke=V.dashArray?` stroke-dasharray="${V.dashArray}"`:"";return`<path d="${Z}" fill="none" stroke="${V.color}" stroke-width="${V.strokeWidth}"${ke} stroke-linejoin="round" stroke-linecap="round" />`}).join("");I.innerHTML=`
      <svg width="${f}" height="${B}" viewBox="0 0 ${f} ${B}" class="concurrency-svg" preserveAspectRatio="none">
        ${re}
        ${G}
        <line x1="0" y1="${le.toFixed(1)}" x2="${f}" y2="${le.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Pe}
      </svg>
    `},ce=()=>{let f=t.tasks.length;if(f===0){D.style.paddingTop="0px",D.style.paddingBottom="0px",D.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let B=K(),w=Math.max(1,Se-he),c=f>ut,L=0,X=f;if(c){let _=C.clientHeight||480,Q=Math.ceil(_/B);L=Math.max(0,Math.floor(C.scrollTop/B)-8),X=Math.min(f,L+Q+16),D.style.paddingTop=`${L*B}px`,D.style.paddingBottom=`${Math.max(0,f-X)*B}px`}else D.style.paddingTop="0px",D.style.paddingBottom="0px";let ie=O.map(_=>`<span class="gantt-gridline" style="left:${_.pct.toFixed(3)}%;"></span>`).join(""),pe=t.tasks.slice(L,X);D.innerHTML=pe.map(_=>{let Q=_.tagIds.slice(0,1).map(ee=>{let me=r.get(ee);return me?`<span class="tag tag-custom" style="border-color:${n(me.color)};color:${n(me.color)};">${n(me.name)}</span>`:""}).join(""),Y=_.spans.map(ee=>{let me=new Date(ee.startedAtUtc).getTime(),g=ee.endedAtUtc?new Date(ee.endedAtUtc).getTime():q;if(g<=he||me>=Se)return"";let S=Math.max(he,me),F=Math.min(Se,g);if(F<=S)return"";let te=(S-he)/w*100,G=Math.max(.45,(F-S)/w*100),re=Ne[ee.status]||"#64748b",le=Math.max(0,(g-me)/1e3),Be=`${de[ee.status]||ee.status}\uFF08\u7B2C ${ee.attempt} \u6B21\uFF09
${ye(ee.startedAtUtc)} ~ ${ee.endedAtUtc?ye(ee.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${$e(le)}${ee.note?`
\u8BF4\u660E\uFF1A${ee.note}`:""}`;return`<div class="gantt-seg" style="left:${te.toFixed(3)}%;width:${G.toFixed(3)}%;background:${re};" title="${n(Be)}"></div>`}).join(""),J=_.currentStatus==="Failed"?"task-key-err":_.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${_.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${J}">#${_.taskId}</span>
              <span class="gantt-title" title="${n(_.title)}">${n(_.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${n(_.currentStatus)}" style="padding:1px 6px;font-size:10px;">${n(de[_.currentStatus]||_.currentStatus)}</span>
              ${Q}
            </div>
          </div>
          <div class="gantt-track">
            ${ie}
            <div class="gantt-bar-wrap">${Y}</div>
          </div>
        </div>
      `}).join("")},ne=()=>{se(),oe(),ce()},ve=(f,B)=>{let w=j(),c=y.getBoundingClientRect();if(w.width<=0)return;let L=f-w.left;if(L<0||L>w.width){ae();return}let X=w.left-c.left+L,ie=(we==="collapsed"?H:m).getBoundingClientRect().top-c.top,pe=C.getBoundingClientRect().bottom-c.top;E.style.top=`${Math.max(0,Math.round(ie))}px`,E.style.height=`${Math.max(0,Math.round(pe-ie))}px`,E.style.transform=`translateX(${X.toFixed(1)}px)`,E.classList.remove("hidden");let _=L/w.width,Q=he+_*(Se-he);U.textContent=nt(Q);let Y=Math.max(58,Math.min(w.width-58,L));if(U.style.left=`${Y.toFixed(0)}px`,U.classList.remove("hidden"),B&&b.length>0&&we!=="collapsed"){let J=0;for(let G=0;G<M.length&&M[G]<=Q;G++)J=G;let ee=b[J],me=dt.map(G=>`
        <div class="chart-tooltip-row" ${Re.has(G.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${G.color};"></i>${n(G.label)}</span>
          <span class="chart-tooltip-val">${G.pick(ee)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${n(nt(Q))}</div>
        ${me}
      `,l.classList.remove("hidden");let g=l.offsetWidth||180,S=m.getBoundingClientRect().top-c.top+8,F=X+12,te=F+g>c.width-8?Math.max(8,X-g-12):F;l.style.top=`${Math.round(S)}px`,l.style.left=`${Math.round(te)}px`}else l.classList.add("hidden")},ae=()=>{E.classList.add("hidden"),U.classList.add("hidden"),l.classList.add("hidden")},ue=(f,B=.5)=>{let w=Math.max(6e4,o-i),c=Se-he,L=Math.min(w,6e4),X=Math.max(L,Math.min(w,c*f)),pe=he+c*B-X*B,_=pe+X;pe<i&&(pe=i,_=Math.min(o,pe+X)),_>o&&(_=o,pe=Math.max(i,_-X)),he=pe,Se=_,ne()},Ee=()=>{he=i,Se=o,ne()},x=e.querySelector("#tlToggleArchivedBtn");x&&(x.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(f=>{f.onclick=()=>{let B=f.dataset.seriesToggle;Re.has(B)?(Re.delete(B),f.classList.remove("is-hidden")):(Re.add(B),f.classList.add("is-hidden")),oe()}}),e.querySelectorAll("[data-chart-mode]").forEach(f=>{f.onclick=()=>{we=f.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(B=>B.classList.toggle("active",B===f)),m.classList.toggle("is-mini",we==="mini"),m.classList.toggle("is-collapsed",we==="collapsed"),ne()}}),e.querySelector("#tlZoomInBtn").onclick=()=>ue(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>ue(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>Ee(),H.ondblclick=()=>Ee();let R=null,d=0,W=0;H.onmousedown=f=>{R=f.clientX,d=he,W=Se;let B=c=>{if(R===null)return;let L=Math.max(1,H.clientWidth),X=c.clientX-R,ie=W-d,pe=-(X/L)*ie,_=d+pe,Q=W+pe;_<i&&(_=i,Q=i+ie),Q>o&&(Q=o,_=Math.max(i,o-ie)),he=_,Se=Q,ne()},w=()=>{R=null,window.removeEventListener("mousemove",B),window.removeEventListener("mouseup",w)};window.addEventListener("mousemove",B),window.addEventListener("mouseup",w)};let N=(f,B)=>{if(B&&!f.ctrlKey&&!f.metaKey)return;f.preventDefault();let w=j(),c=w.width>0?Math.max(0,Math.min(1,(f.clientX-w.left)/w.width)):.5;ue(f.deltaY>0?1.35:.74,c)};if(H.addEventListener("wheel",f=>N(f,!1),{passive:!1}),y.addEventListener("wheel",f=>N(f,!0),{passive:!1}),I.onmousemove=f=>ve(f.clientX,!0),C.onmousemove=f=>ve(f.clientX,!1),y.onmouseleave=()=>ae(),D.onclick=f=>{let B=f.target.closest(".gantt-row");B&&B.dataset.taskId&&a.onSelectTask(Number(B.dataset.taskId))},C.onscroll=()=>{mt=C.scrollTop,t.tasks.length>ut&&ce()},ne(),C.scrollTop=mt,t.tasks.length>ut&&mt>0&&ce(),typeof ResizeObserver<"u"){let f=Math.floor(H.clientWidth);Ve=new ResizeObserver(()=>{let B=Math.floor(H.clientWidth);B>0&&Math.abs(B-f)>=6&&(f=B,ne())}),Ve.observe(H)}}var Je="topo";function pt(e,t,s){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${s?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${s?"\u2197 ":"\u2190 "}#${e}</button>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3",p=`${s?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${de[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${i}" data-tree-jump="${a.id}" title="${n(p)}">${o} #${a.id}</button>`}function gt(e,t,s,a){e.className="tree-page";let r=t.snapshot.tasks,i=new Map(t.snapshot.tags.map(u=>[u.id,u])),o=new Map(r.map(u=>[u.id,u])),p=new Map;for(let u of r){let I=u.parentTaskId&&o.has(u.parentTaskId)?u.parentTaskId:null,H=p.get(I)||[];H.push(u),p.set(I,H)}let v=new Set,T=t.snapshot.subtaskProgressByTaskId||{},k=(u,I)=>{if(u.length===0)return"";if(Je==="priority")return[...u].sort((U,l)=>l.priority-U.priority||U.id-l.id).map(U=>h(U,null,!1)).join("");let H=Ye(u,o),A=H.hasInternalDeps&&H.waveCount>1&&!I,$=new Map;for(let E of H.nodes)$.set(E.waveIndex,($.get(E.waveIndex)||0)+1);let C=-1,D=[];H.hasCycle&&D.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let E of H.nodes){if(A&&E.waveIndex!==C){C=E.waveIndex;let l=$.get(E.waveIndex)||1,q=E.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${E.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;D.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${n(q)}</span>
            ${E.waveIndex>0&&!E.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let U=H.hasInternalDeps&&!A?`S${E.waveIndex+1}`:null;D.push(h(E.task,U,E.inCycle,E.inSiblingDeps,E.externalDeps))}return D.join("")},h=(u,I,H,A=[],$=[])=>{if(v.has(u.id))return"";v.add(u.id);let C=p.get(u.id)||[],D=T[String(u.id)]||Oe(C),E=We(D,"tree"),U=(u.tagIds||[]).map(K=>{let se=i.get(K);return se?`<span class="tag tag-custom" style="border-color:${n(se.color)};color:${n(se.color)};">${n(se.name)}</span>`:""}).join(""),l=Je==="topo"?[...A.map(K=>pt(K,o,!1)),...$.map(K=>pt(K,o,!0))]:(u.dependencyIds||[]).map(K=>pt(K,o,!1)),q=l.length>0?l.join(""):"",b=u.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(u.mergedCommitHash))}</span>`:u.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(u.deliveredBranchHash))}</span>`:"",M=u.status==="Failed"?"is-failed":u.status==="PlanReady"?"is-plan":"",O=u.status==="Failed"?"task-key-err":u.status==="PlanReady"?"task-key-warn":"",j=C.length>0?`<div class="tree-children">${k(C,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${M} ${H?"is-cycle":""}" data-task-id="${u.id}">
          <div class="tree-node-left">
            ${I?`<span class="wave-pill">${n(I)}</span>`:""}
            <span class="task-key task-key-sm ${O}">#${u.id}</span>
            <span class="status-badge st-${n(u.status)}">${n(de[u.status]||u.status)}</span>
            <strong class="tree-node-title">${n(u.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${q}
            ${E}
            ${U}
            ${b}
            <span class="text-faint mono">P${u.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${u.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${j}
      </div>
    `},y=p.get(null)||[],m=y.length>0?k(y,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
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
  `,e.querySelectorAll("[data-tree-sort]").forEach(u=>{u.onclick=()=>{Je=u.dataset.treeSort||"topo",gt(e,t,s,a)}}),e.querySelectorAll(".tree-node-card").forEach(u=>{u.onclick=()=>s(Number(u.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(u=>{u.onclick=I=>{I.stopPropagation(),s(Number(u.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(u=>{u.onclick=I=>{I.stopPropagation(),a(Number(u.dataset.parentId))}})}function _t(e){let t=null,s=null,a=null,r="board",i="attention",o=!1,p=!1,v=!1,T=!1,k=!1,h,y="",m="",u={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},I=document.getElementById("mainContent"),H=document.getElementById("filterTabs"),A=document.getElementById("systemAlertBar"),$=document.getElementById("queuePopover"),C=document.getElementById("resourcePopover"),D=document.getElementById("toolsMenuPopover"),E=document.getElementById("filterPopover"),U=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),q=document.getElementById("toolsMenuBtn"),b=document.getElementById("moreFilterBtn"),M=document.getElementById("filterTimePreset"),O=document.getElementById("customTimeWrap"),j=document.getElementById("filterCustomFrom"),K=document.getElementById("filterCustomTo"),se=document.getElementById("filterTerminalOnly"),oe=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),ne=document.getElementById("filterSearch"),ve=document.getElementById("filterCountBadge"),ae=document.getElementById("clearFilterBtn"),ue=document.getElementById("activeFilterCount"),Ee=document.getElementById("archiveBoxBtn");Ht();let x=g=>{for(let S of[$,C,D,E])S!==g&&S.classList.add("hidden")},R=()=>{a=null,xt(),document.getElementById("detailDrawer").classList.add("hidden")},d=Ot(e,async()=>{await J(!1,!0)}),W=Ft(e,async()=>{await J(!1,!0)}),N=Rt(e,async()=>{await J(!1,!0)}),f=Nt(e,async()=>{await J(!1,!0)},g=>{Y(g,!1)}),B=bt(e,{onSelectTask:g=>{Y(g,!1)},onBoardChanged:async()=>{await J(!1,!0)}}),w={onSelectTask:g=>{Y(g,!1)},onUpdateRuntime:async(g,S,F,te,G)=>{try{await e.updateRuntime(g,S,F,te,G),G&&P("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await J(!1,!0)}catch(re){P(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${re.message}`)}}};function c(g){let{generatedAtUtc:S,...F}=g.snapshot;return JSON.stringify({snapshot:F,adapters:g.adapters,connectedWaiterTaskIds:g.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:g.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:g.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:g.pendingMergeRetryTaskIds,testQueue:g.testQueue,mergeQueue:g.mergeQueue})}function L(g,S){if(t){P(`${g}\uFF1A${S}`);return}I.className="tree-page",I.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(g)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(S)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let F=document.getElementById("retryBootBtn");F&&(F.onclick=()=>{J(!1,!0)})}function X(){if(!t)return;let{snapshot:g,testQueue:S,mergeQueue:F}=t;document.getElementById("repoBadge").textContent=`${g.repositoryName} \xB7 ${g.baseBranch}`;let te=Math.max(1,g.totalLogicalProcessors??16),G=g.testMaxCpuCores??0,re=G>0&&G<te?`${G}\u6838`:"\u6EE1\u6838",le=document.getElementById("slotLiveDot");le.className=g.dispatchPaused?"live-dot is-warn":g.activeSlotCount>0?"live-dot is-run":"live-dot",document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${g.activeSlotCount}/${g.maxConcurrency} \xB7 ${re}`;let Be=F?.active,Pe=F?.queued?.length??0,V=S?.running||[],Z=S?.queued?.length??0,ke=document.getElementById("queueLiveDot"),ge=document.getElementById("queuePillText");if(U.classList.remove("is-active","is-test-running","is-warn"),Be){U.classList.add("is-active"),ke.className="live-dot is-merge";let fe=Pe+Z;ge.textContent=`\u{1F500} #${Be.taskId} ${Be.stageLabel}${fe>0?` (+${fe})`:""}`}else if(V.length>0){U.classList.add("is-test-running"),ke.className="live-dot is-test";let fe=V[0],Kt=(fe.totalStepCount||0)>0?` ${Math.min(fe.currentStepIndex||(fe.completedStepCount||0)+1,fe.totalStepCount)}/${fe.totalStepCount}`:"",zt=fe.estimatedRemainingMs?` ~${be(fe.estimatedRemainingMs)}`:"",ft=Math.max(0,V.length-1)+Z+Pe;ge.textContent=`\u{1F9EA} #${fe.taskId}${Kt}${zt}${ft>0?` (+${ft})`:""}`}else Pe>0||Z>0?(U.classList.add("is-warn"),ke.className="live-dot is-warn",ge.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Pe+Z}`):(ke.className="live-dot",ge.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Te=document.getElementById("pauseDispatchBtn");Te.textContent=g.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",Te.className=g.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Ie=g.scheduledTasks||[],Me=Ie.filter(fe=>fe.hasOverlapWarning),xe=Ie.filter(fe=>fe.enabled).length;document.getElementById("menuScheduleMeta").textContent=Me.length>0?`\u26A0 ${Me.length} \u544A\u8B66`:xe>0?`${xe} \u542F\u7528`:"";let Ae=document.getElementById("toolsAlertBadge");Me.length>0?(Ae.textContent=String(Me.length),Ae.classList.remove("hidden")):Ae.classList.add("hidden");let vt=g.archivedTaskCount??0;Ee.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${vt})`,document.getElementById("menuArchiveMeta").textContent=`${vt} \u6761`;let Qt=Le(g.tags||[]),Vt=u.selectedTagId!==null?String(u.selectedTagId):"";oe.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Qt.map(fe=>`<option value="${fe.tag.id}">${"\u3000".repeat(fe.depth)}${n(fe.tag.name)}</option>`)].join(""),oe.value=Vt;let De=0;u.timePreset!=="all"&&De++,u.filterTerminalOnly||De++,u.includeChildTags||De++,ue.textContent=String(De),ue.classList.toggle("hidden",De===0);let Jt=De>0||!!u.search.trim()||u.selectedTagId!==null;ae.classList.toggle("hidden",!Jt);let tt=g.activeTotalTaskCount??g.tasks.length;ve.textContent=g.tasks.length===tt?`\u5F53\u524D ${tt} \u6761`:`\u663E\u793A ${g.tasks.length} / ${tt} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",r==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),ie(Me),$.classList.contains("hidden")||rt($,t,w),C.classList.contains("hidden")||lt(C,t,w)}function ie(g){if(!t)return;let{snapshot:S}=t,F=[];S.mergeLockTaskId&&F.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${S.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${S.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let re of g)F.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${re.lastTaskId||0}" title="${n(re.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${n(re.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${re.skippedCount} \u6B21\uFF09
        </button>
      `);let te=S.staleSessionTaskIds||[];if(te.length>0&&F.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${te[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${te.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${te.slice(0,3).join(", #")}${te.length>3?"\u2026":""}\uFF09
        </button>
      `),F.length===0){A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML=`
      <div class="alert-strip-items">${F.join("")}</div>
      ${g.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,A.querySelectorAll("[data-alert-unlock-lock]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertUnlockLock);(async()=>await Fe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${le} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&w.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),A.querySelectorAll("[data-alert-schedule-task]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertScheduleTask);le>0?Y(le,!1):t&&f.open(t)}}),A.querySelectorAll("[data-alert-jump-task]").forEach(re=>{re.onclick=()=>{Y(Number(re.dataset.alertJumpTask),!1)}});let G=A.querySelector("#alertOpenScheduleBtn");G&&(G.onclick=()=>{t&&f.open(t)})}function pe(){let g=new Map;return I.querySelectorAll("[data-col-scroll]").forEach(S=>{S.dataset.colScroll&&g.set(S.dataset.colScroll,S.scrollTop)}),{mainLeft:I.scrollLeft,mainTop:I.scrollTop,colScrolls:g}}function _(g){I.scrollLeft=g.mainLeft,I.scrollTop=g.mainTop,I.querySelectorAll("[data-col-scroll]").forEach(S=>{let F=S.dataset.colScroll;F&&g.colScrolls.has(F)&&(S.scrollTop=g.colScrolls.get(F))})}function Q(){if(!t)return;X(),o||(o=!0,i=t.snapshot.tasks.some(F=>F.status==="Failed"||F.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let g=pe();r==="board"?(H.classList.remove("force-hidden"),qt(I,H,t,{activeMobileTab:i,doneColumnCollapsed:p,cancelledExpanded:v},{onSelectTask:S=>{Y(S,!1)},onForceWake:S=>{(async()=>{try{await e.forceWake(S,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),P(`\u5DE5\u5355 #${S} \u5DF2\u5F3A\u5236\u5524\u9192`),await J(!1,!0)}catch(F){P(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${F.message}`)}})()},onApprovePlan:S=>{(async()=>{try{await e.approvePlan(S,!0),P(`\u5DE5\u5355 #${S} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await J(!1,!0)}catch(F){P(`\u6279\u51C6\u5931\u8D25\uFF1A${F.message}`)}})()},onRetryTask:S=>{(async()=>{try{await e.retryTask(S),P(`\u5DE5\u5355 #${S} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await J(!1,!0)}catch(F){P(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${F.message}`)}})()},onArchiveTask:(S,F)=>{(async()=>{try{let te=await e.archiveTask(S,F);P(te.message||(F?`\u5DE5\u5355 #${S} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${S} \u5DF2\u53D6\u6D88\u5F52\u6863`)),F&&a===S&&R(),await J(!1,!0),B.refreshIfOpen()}catch(te){P(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()},onBulkArchiveDone:S=>{S.length&&(async()=>{P(`\u6B63\u5728\u5F52\u6863 ${S.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let F=await e.archiveTasksBatch(S,!0);a!==null&&S.includes(a)&&R(),P(F.message||`\u5DF2\u5F52\u6863 ${F.archivedTaskCount??S.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await J(!1,!0),B.refreshIfOpen()}catch(F){P(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${F.message}`)}})()},onMobileTabChange:S=>{i=S,Q()},onToggleDoneCollapsed:()=>{p=!p,Q()},onToggleCancelledExpanded:()=>{v=!v,Q()}}),_(g)):r==="tree"?(H.classList.add("force-hidden"),gt(I,t,S=>{Y(S,!1)},S=>{t&&d.openCreate(t,S)}),_(g)):(H.classList.add("force-hidden"),s?jt(I,s,t.snapshot.tags||[],{onSelectTask:S=>{Y(S,!1)},includeArchived:T,onToggleIncludeArchived:()=>{T=!T,J(!1,!0)}}):(I.className="tree-page",I.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Ze(),W.refresh(t),N.refresh(t),f.refresh(t)}async function Y(g,S){try{a=g;let F=await e.getTask(g),te=new Map((t?.snapshot.tasks||[]).map(le=>[le.id,le])),G=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(le=>le.taskId===g);Ct(F,e,{onRefresh:()=>J(!0,!0),onSelectTask:le=>{Y(le,!1)},onEditTask:le=>{t&&d.openEdit(t,le)},onCreateSubtask:le=>{t&&d.openCreate(t,le)},onCloseDrawer:R},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:te,activeMerge:G,mergeQueueEntry:re}),Ze()}catch(F){S||P(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${F.message}`)}}async function J(g=!1,S=!1){if(!k){k=!0;try{let F=ot(u,!1),te=await e.getSnapshot(F),G=c(te),re=S||!t||G!==y;t=te,y=G;let le=!1;if(r==="timeline"){let Be=ot(u,T),Pe=await e.getTimeline(Be),V=JSON.stringify(Pe);le=S||!s||V!==m,s=Pe,m=V}re||le?Q():X(),a!==null&&await Y(a,!0)}catch(F){let te=F.message||String(F);t?g||P(`\u5237\u65B0\u5931\u8D25\uFF1A${te}`):L("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",te)}finally{k=!1}}}let ee=(g,S,F)=>{let te=g.classList.contains("hidden");if(x(g),!te){g.classList.add("hidden");return}F&&F(),g.classList.remove("hidden"),Dt(g,S)};U.onclick=g=>{g.stopPropagation(),ee($,U,()=>{t&&rt($,t,w)})},l.onclick=g=>{g.stopPropagation(),ee(C,l,()=>{t&&lt(C,t,w)})},q.onclick=g=>{g.stopPropagation(),ee(D,q)},b.onclick=g=>{g.stopPropagation(),ee(E,b)},document.addEventListener("click",g=>{let S=g.target;!$.contains(S)&&!C.contains(S)&&!D.contains(S)&&!E.contains(S)&&x()}),document.getElementById("refreshBtn").onclick=()=>{J(!1,!0)},document.getElementById("createBtn").onclick=()=>{x(),t&&d.openCreate(t,null)},Ee.onclick=()=>{x(),B.open()},document.getElementById("menuArchiveBtn").onclick=()=>{x(),B.open()},document.getElementById("menuScheduleBtn").onclick=()=>{x(),t&&f.open(t)},document.getElementById("menuTagBtn").onclick=()=>{x(),t&&W.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{x(),t&&N.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{x(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=R,document.getElementById("detailDrawer").addEventListener("click",g=>{g.target===document.getElementById("detailDrawer")&&R()});let me=g=>{r!==g&&(r=g,Q(),g==="timeline"&&J(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>me("board"),document.getElementById("viewTreeBtn").onclick=()=>me("tree"),document.getElementById("viewTimelineBtn").onclick=()=>me("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let g=!t.snapshot.dispatchPaused;w.onUpdateRuntime(g).then(()=>{P(g?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},M.onchange=()=>{u.timePreset=M.value,O.classList.toggle("hidden",u.timePreset!=="custom"),J(!1,!0)},j.onchange=()=>{u.customFrom=j.value,J(!1,!0)},K.onchange=()=>{u.customTo=K.value,J(!1,!0)},se.onchange=()=>{u.filterTerminalOnly=se.checked,J(!1,!0)},oe.onchange=()=>{u.selectedTagId=oe.value?Number(oe.value):null,J(!1,!0)},ce.onchange=()=>{u.includeChildTags=ce.checked,J(!1,!0)},ne.oninput=()=>{u.search=ne.value,window.clearTimeout(h),h=window.setTimeout(()=>{J(!0,!0)},250)},ae.onclick=()=>{u.timePreset="all",u.customFrom="",u.customTo="",u.filterTerminalOnly=!0,u.search="",u.selectedTagId=null,u.includeChildTags=!0,M.value="all",O.classList.add("hidden"),j.value="",K.value="",se.checked=!0,oe.value="",ce.checked=!0,ne.value="",J(!1,!0)},document.getElementById("attachForm").addEventListener("submit",g=>{g.preventDefault(),(async()=>{try{let S=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),P(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${S.id}`),await J(!1,!0)}catch(S){P(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${S.message}`)}})()}),window.addEventListener("keydown",g=>{let S=g.target?.tagName,F=S==="INPUT"||S==="TEXTAREA"||S==="SELECT";if(g.key==="Escape"){x();for(let te of["taskModal","attachModal","scheduleModal","tagModal","maintModal"]){let G=document.getElementById(te);if(G&&!G.classList.contains("hidden")){G.classList.add("hidden");return}}if(a!==null){R();return}B.isOpen()&&B.close();return}F||g.ctrlKey||g.metaKey||g.altKey||(g.key==="/"?(g.preventDefault(),ne.focus(),ne.select()):g.key==="1"?me("board"):g.key==="2"?me("tree"):g.key==="3"&&me("timeline"))}),window.addEventListener("error",g=>{L("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",g.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",g=>{let S=g.reason instanceof Error?g.reason.message:String(g.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");L("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",S)}),(async()=>{try{await e.connect(g=>{t=g,y=c(g),Q()},()=>{J(!0,!1)},g=>{let S=document.getElementById("bootSubText");S&&!t&&(S.textContent=g)}),t||await J(!1,!0)}catch(g){L("\u8FDE\u63A5 AgentBoard \u5931\u8D25",g.message||String(g))}})()}function ht(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let s=t.toString();return s?`?${s}`:""}async function z(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await s.text(),r=a?JSON.parse(a):{};if(!s.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return r}var et=class{mode="web";async connect(t,s){let a=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>s()),r.onerror=()=>{r.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return z(`/api/board${ht(t)}`)}listArchivedTasks(t){return z(`/api/tasks/archived${ht(t)}`)}getTask(t){return z(`/api/tasks/${t}`)}createTask(t){return z("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return z(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return z("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return z(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return z(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return z(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return z(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return z(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return z(`/api/tasks/${t}/retry`,{method:"POST"})}requeueTask(t,s){return z(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:s})})}archiveTask(t,s,a=!1){return z(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s,includeSubtasks:a})})}archiveTasksBatch(t,s){return z("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:s})})}cancelTask(t,s,a){return z(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:a})})}forceWake(t,s){return z(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return z(`/api/analytics/timeline${ht(t)}`)}inspectCommits(t){return z(`/api/tasks/${t}/commits`)}sendMessage(t,s,a){return z(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:s})})}ackMessages(t){return z(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return z("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return z(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return z(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,a,r){return z("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:a,description:r})})}deleteModel(t,s){return z(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s,a,r,i){return z("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i})})}listOrphanWorktrees(){return z("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return z("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return z("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return z(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return z(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return z(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return z(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return z(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};_t(new et);})();
