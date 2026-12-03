(()=>{var et=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],de={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Fe={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},vt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ce(e){return e?e.slice(0,10):""}function Ie(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Ve(e,t){let s=new Date(e),a=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(s.getMonth()+1).padStart(2,"0"),o=String(s.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function tt(e){let t=new Date(e),s=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${s}-${a} ${r}:${i}:${o}`}function Te(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let s=Math.floor(t/60),a=t%60;if(s<60)return a>0?`${s}m ${a}s`:`${s}m`;let r=Math.floor(s/60),i=s%60;return i>0?`${r}h ${i}m`:`${r}h`}function be(e){return e==null||!Number.isFinite(e)?"":Te(Math.max(0,e)/1e3)}function Je(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Te(t)}`}function x(e){let t=document.getElementById("toast");t&&(t.textContent=e,t.classList.remove("hidden"),window.clearTimeout(t._t),t._t=window.setTimeout(()=>t.classList.add("hidden"),3200))}function st(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){x(e);return}navigator.clipboard.writeText(e).then(()=>x(`${t}\uFF1A${e}`)).catch(()=>x(e))}function Le(e){let t=new Map,s=new Set(e.map(o=>o.id));for(let o of e){let c=o.parentId&&s.has(o.parentId)?o.parentId:null,h=t.get(c)||[];h.push(o),t.set(c,h)}for(let o of t.values())o.sort((c,h)=>c.sortOrder-h.sortOrder||c.id-h.id);let a=[],r=new Set,i=(o,c,h)=>{let f=t.get(o)||[];for(let k of f){if(r.has(k.id))continue;r.add(k.id);let u=h?`${h} / ${k.name}`:k.name;a.push({tag:k,depth:c,fullPath:u}),i(k.id,c+1,u)}};return i(null,0,""),a}function nt(e,t){let s={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let r=new Date(a.getFullYear(),a.getMonth(),a.getDate());s.fromUtc=r.toISOString()}else if(e.timePreset==="7d")s.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")s.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(s.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),s.toUtc=r.toISOString()}return e.search.trim()&&(s.search=e.search.trim()),e.selectedTagId!==null&&(s.tagIds=[e.selectedTagId]),s}var Ae=40;function ft(e,t){let s=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),r=document.getElementById("archiveSearchInput"),i=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),c=document.getElementById("archivePrevBtn"),h=document.getElementById("archiveNextBtn"),f=document.getElementById("archivePageInfo"),k=0,u=0,d="",w,m=!1,E=()=>!s.classList.contains("hidden");async function M(){if(!m){m=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let b=await e.listArchivedTasks({search:d.trim()||void 0,limit:Ae,offset:k});u=b.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${u} \u6761\uFF09`,B(b.tasks)}catch(b){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${n(b.message)}</div>`}finally{m=!1}}}function B(b){let W=u===0?0:k+1,D=Math.min(u,k+b.length);i.textContent=u>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${W}\u2013${D} \u6761\uFF0C\u5171 ${u} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:d.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let I=Math.max(1,Math.ceil(u/Ae)),q=Math.floor(k/Ae)+1;if(f.textContent=`\u7B2C ${q} / ${I} \u9875`,c.disabled=k<=0,h.disabled=k+Ae>=u,b.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=b.map(l=>`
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
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(l=>{l.onclick=()=>t.onSelectTask(Number(l.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(l=>{l.onclick=v=>{v.stopPropagation();let $=Number(l.dataset.unarchiveId);(async()=>{try{let C=await e.archiveTask($,!1,!1);x(C.message||`\u5DE5\u5355 #${$} \u5DF2\u53D6\u6D88\u5F52\u6863`),await M(),await t.onBoardChanged()}catch(C){x(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${C.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{M()},s.addEventListener("click",b=>{b.target===s&&s.classList.add("hidden")}),c.onclick=()=>{k<=0||(k=Math.max(0,k-Ae),M())},h.onclick=()=>{k+Ae>=u||(k+=Ae,M())},r.oninput=()=>{d=r.value,k=0,window.clearTimeout(w),w=window.setTimeout(()=>{M()},260)},{open:()=>{k=0,s.classList.remove("hidden"),M()},close:()=>{s.classList.add("hidden")},isOpen:E,refreshIfOpen:()=>{E()&&M()}}}function yt(e,t){return t.priority-e.priority||e.id-t.id}function Ke(e,t){if(e.length<=1)return{nodes:e.map(l=>({task:l,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(l.dependencyIds||[]).filter(v=>v!==l.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let s=new Set(e.map(l=>l.id)),a=new Map(e.map(l=>[l.id,l])),r=new Map,i=new Map,o=new Map,c=new Map,h=new Map;for(let l of e)r.set(l.id,[]),i.set(l.id,[]),o.set(l.id,[]),c.set(l.id,0),h.set(l.id,[]);let f=new Map,k=(l,v)=>{let $=f.get(l);if($)return $;if(v.has(l))return new Set;v.add(l);let C=new Set,_=t?.get(l);if(_)for(let U of _.dependencyIds||[])if(s.has(U))C.add(U);else for(let se of k(U,v))C.add(se);return v.delete(l),f.set(l,C),C},u=!1;for(let l of e){let v=new Set,$=r.get(l.id),C=i.get(l.id),_=o.get(l.id);for(let U of l.dependencyIds||[])if(U!==l.id){if(s.has(U))$.includes(U)||$.push(U),v.add(U);else if(_.includes(U)||_.push(U),t){let se=k(U,new Set);for(let X of se)X!==l.id&&!$.includes(X)&&!C.includes(X)&&(C.push(X),v.add(X))}}for(let U of v)u=!0,h.get(U).push(l.id),c.set(l.id,(c.get(l.id)||0)+1)}let d=new Map,w=[];for(let l of e)d.set(l.id,0),(c.get(l.id)||0)===0&&w.push(l);let m=()=>{w.sort((l,v)=>(d.get(l.id)||0)-(d.get(v.id)||0)||yt(l,v))};m();let E=[];for(;w.length>0;){let l=w.shift();E.push(l.id);let v=d.get(l.id)||0,$=!1;for(let C of h.get(l.id)||[]){let _=Math.max(d.get(C)||0,v+1);d.set(C,_);let U=(c.get(C)||0)-1;c.set(C,U),U===0&&(w.push(a.get(C)),$=!0)}$&&m()}let M=new Set(E),B=E.reduce((l,v)=>Math.max(l,d.get(v)||0),0),b=e.filter(l=>!M.has(l.id)),W=b.length>0;W&&b.sort((l,v)=>(c.get(l.id)||0)-(c.get(v.id)||0)||yt(l,v));let D=[];for(let l of E)D.push({task:a.get(l),waveIndex:d.get(l)||0,inSiblingDeps:r.get(l)||[],indirectSiblingDeps:i.get(l)||[],externalDeps:o.get(l)||[],inCycle:!1});let I=E.length>0?B+1:0;for(let l of b)D.push({task:l,waveIndex:I,inSiblingDeps:r.get(l.id)||[],indirectSiblingDeps:i.get(l.id)||[],externalDeps:o.get(l.id)||[],inCycle:!0});let q=D.length>0?Math.max(...D.map(l=>l.waveIndex))+1:0;return{nodes:D,waveCount:q,hasInternalDeps:u,hasCycle:W}}function Ne(e){if(!e||e.length===0)return null;let t=0,s=0,a=0,r=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?s++:c.status==="Failed"?a++:r++;let i=e.length-s,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:s,activeCount:r,failedCount:a,completionPercent:o}}function We(e,t){if(!e||e.totalCount<=0)return"";let s=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${s}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let c=o.join(" \xB7 "),h=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",f=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${n(c)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${s}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${n(f)} \xB7 ${s}%</span>
        ${h}
      </span>
    `;if(t==="detail"){let k=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&k.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&k.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&k.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${n(c)}">
        <div class="subtask-progress-head">
          <span>${k.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${s}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${n(c)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${n(f)} ${h}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${s}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${s}%;"></div>
      </div>
    </div>
  `}function bt(e){let t=new Map;if(!e)return t;for(let s of e.recentCompleted||[])t.has(s.taskId)||t.set(s.taskId,s);for(let s of e.queued||[])t.set(s.taskId,s);for(let s of e.running||[])t.set(s.taskId,s);return t}function kt(e){let t=new Map;if(!e)return t;for(let s of e.queued||[])t.set(s.taskId,s);return t}function Tt(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function $t(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],s=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(s<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/s*100,i=1/s*100,c=t.find(f=>f.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let f=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),k=Math.min(.95,Math.max(.08,f/c));return{pct:Math.min(97,Math.max(5,Math.round(r+i*k))),basePct:r,spanPct:i,currentStepEstMs:c}}let h=e.status==="Running"&&a<s?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(h/s*100))),basePct:r,spanPct:i,currentStepEstMs:c}}function je(e,t){if(!e)return"";let s=new Date(e).getTime();if(!Number.isFinite(s))return"";let a=t?new Date(t).getTime():Date.now();return Te(Math.max(0,(a-s)/1e3))}function Kt(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let s=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${be(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${be(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${s}" title="${n(t.command)}">${a} ${n(t.shortLabel)}${n(r)}</span>`}).join("")}
    </div>
  `}function ze(e,t,s){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(k,u)=>`<span class="merge-stage-seg ${u+1<r?"is-done":u+1===r?"is-active":""}"></span>`).join(""),o=je(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",h=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${n(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${n(e.detailNote)}</div>`:"",f=s&&s.status==="Running"?Ue(s,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${n(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${n(e.startedAtUtc)}" data-live-suffix="${n(c)}">${n(o)}${n(c)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${h}
      </div>
      ${f}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${be(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Ue(e,t,s=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Tt(e);if(e.status==="Running"){let i=$t(e),o=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),h=o>0?`${c}/${o}`:"\u6267\u884C\u4E2D",k=e.plannedSteps?.find(M=>M.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,u=e.startedAtUtc||"",d=e.estimatedTotalMs||0,w=je(u),m=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${be(e.estimatedRemainingMs)}`:"",E=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${n(`${r} ${h}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||k}`)}">
        <div class="test-progress-head">
          <span>${n(r)} \xB7 <strong>${n(k)}</strong> (${n(h)})</span>
          <span class="test-progress-meta"
            data-live-since="${n(u)}"
            data-live-est-ms="${d>0?d:""}">${n(w)}${n(m)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${E}"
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
  `}function St(e){if(!e)return"";let t=Tt(e),s=$t(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=je(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",h=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,f=h?`
      <div class="test-step-list">
        ${h.map(u=>{let d=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",w=u.status==="Succeeded"?"\u2713":u.status==="Running"?"\u27F3":u.status==="Failed"?"\u2715":"\u25CB",m="";if(u.actualDurationMs)m=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` \xB7 exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let E=u.estimatedDurationMs?` / \u9884\u8BA1 ~${be(u.estimatedDurationMs)}`:"";m=`<span data-live-since="${n(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${n(E)}">\u8FDB\u884C\u4E2D${n(E)}</span>`}else u.estimatedDurationMs?m=`\u9884\u8BA1 ~${be(u.estimatedDurationMs)}`:m=u.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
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
          <div class="${c}" style="width:${s.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${n(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${n(e.logFilePath)}</div>`:""}
        ${f}
      </div>
    </div>
  `}var at=null,wt=new Map,Ye=new Set;function Et(){at=null}function Bt(e,t,s,a){let{detail:r,sessionOpenHint:i}=e,o=r.task,c=document.getElementById("detailBody"),h=document.getElementById("detailId");h.textContent=`#${o.id}`,h.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,h.onclick=()=>st(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let f=document.getElementById("detailStatus");if(f.textContent=de[o.status]||o.status,f.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(at===o.id&&!!c.querySelector("#detailSlotTop"))){at=o.id,c.innerHTML=`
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
    `;let m=wt.get(o.id);if(m){let E=document.getElementById("commitInspectArea");E&&(E.innerHTML=Ct(m))}Yt(o.id,t,s)}let u=c.scrollTop,d=document.getElementById("detailMsgList"),w=d.scrollTop;xt(e,t,s,a,i),c.scrollTop=u,d.scrollTop=w,document.getElementById("detailDrawer").classList.remove("hidden")}function xt(e,t,s,a,r){let{detail:i,liveSessionState:o,waiterConnected:c,collabWaiterConnected:h,mergeWaiterConnected:f,pendingMergeRetry:k,isStaleSession:u}=e,d=i.task,w=[];["Done","Cancelled"].includes(d.status)||w.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&w.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Waiting"&&w.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&w.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&w.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&w.push(`<button type="button" class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&w.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let m=d.executionMode!=="ExternalSession"&&["Running","Planning"].includes(d.status)&&!d.sessionId,E=o==="NotFound";d.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(d.status)&&(u||m||E)&&w.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(d.status==="Failed"||d.status==="Cancelled")&&w.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),w.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let B=(i.subtasks?.length||0)>0;d.isArchived?(w.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),B&&w.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${i.subtasks.length})</button>`)):(w.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),B&&w.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${i.subtasks.length})</button>`));let b=[];d.isArchived&&b.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Ie(d.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),k&&b.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let W=a.schedules.filter(g=>g.hasOverlapWarning&&g.lastTaskId===d.id);for(let g of W)b.push(`<div class="banner banner-err">\u26A0 ${n(g.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${g.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);m?b.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):E?b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):u&&b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),i.unreadMessageCount>0&&!h&&b.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${i.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let D=a.activeMerge&&a.activeMerge.taskId===d.id?a.activeMerge:null,I=d.status==="MergeQueued"||D?Mt(D,a.mergeQueueEntry):"",q=St(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${w.join("")}</div>
    ${b.join("")}
    ${I}
    ${q}
  `;let l=i.tags?.length?i.tags.map(g=>`<span class="tag tag-custom" style="border-color:${n(g.color)};color:${n(g.color)};">${n(g.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',v=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">\u2191 #${i.parentTask.id} [${n(de[i.parentTask.status]||i.parentTask.status)}] ${n(i.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',$=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(g=>`#${g}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${n(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${n(Je(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${h?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${n(d.waitReason)}`:""}
      </div>
    `:"",C=d.scheduledTaskId?a.schedules.find(g=>g.id===d.scheduledTaskId):null,_=d.scheduledTaskId?`<div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div><div><span class="tag tag-schedule">\u23F1 ${n(C?`${C.name} (#${C.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span></div>`:"",U=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${f?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",se=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),X=se.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${se.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${se.map(g=>`<code>${n(g)}</code>`).join("\u3001")}</div>`:"",ne=zt(i.stageSpans||[]);document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${n(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${l}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${v}</div>
        ${_}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${n(d.adapterName)} / <strong>${n(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${n(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${U}
        ${$}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${n(d.sessionTitle||"-")}${o?` [${n(o)}]`:""}<br/>
          ${r?`${n(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${X}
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
    ${ne}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${i.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(i.messages||[]).some(g=>!g.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"",document.getElementById("detailMsgList").innerHTML=(i.messages||[]).length>0?i.messages.map(g=>{let S=g.senderRole==="User"?"\u7528\u6237":g.fromTaskId?`\u5DE5\u5355 #${g.fromTaskId}`:g.senderRole,H=g.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':g.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>';return`
          <div class="msg-item ${g.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${n(S)}</strong> \xB7 <span class="tag">${n(vt[g.kind]||g.kind)}</span> ${H}</span>
              <span class="text-muted">${Ie(g.createdAtUtc)}</span>
            </div>
            <div class="msg-body">${n(g.content)}</div>
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>';let ge=new Map(a.allTasksById);for(let g of i.subtasks||[])ge.set(g.id,g);let ce=(i.subtasks||[]).filter(g=>!g.isArchived),ae=(i.subtasks||[]).filter(g=>g.isArchived),F=i.subtaskProgress||Ne(i.subtasks||[]),G=We(F,"detail"),P=g=>{if(g.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let S=Ke(g,ge),H=S.hasInternalDeps&&S.waveCount>1,oe=new Map;for(let j of S.nodes)oe.set(j.waveIndex,(oe.get(j.waveIndex)||0)+1);let ue=-1,pe=[];S.hasCycle&&pe.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let j of S.nodes){if(H&&j.waveIndex!==ue){ue=j.waveIndex;let Q=oe.get(j.waveIndex)||1,ie=j.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${j.waveIndex+1} \u6279${Q>1?` \xB7 \u53EF\u5E76\u884C \xD7${Q}`:""}`;pe.push(`<div class="wave-group-head"><span class="wave-pill">${n(ie)}</span></div>`)}let J=j.task,me=[...j.inSiblingDeps.map(Q=>It(Q,ge,!1)),...j.externalDeps.map(Q=>It(Q,ge,!0))].join("");pe.push(`
        <div class="subtask-row" data-jump-task="${J.id}">
          <span class="task-key task-key-sm">#${J.id}</span>
          <span class="status-badge st-${n(J.status)}">${n(de[J.status]||J.status)}</span>
          <span style="flex:1;min-width:120px;">${n(J.title)}</span>
          ${me}
          ${J.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(J.mergedCommitHash))}</span>`:""}
          ${!J.mergedCommitHash&&J.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(J.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return pe.join("")},V=Ye.has(d.id),A=ae.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${ae.length})</span>
        <span>${V?"\u25BE":"\u25B8"}</span>
      </button>
      ${V?`<div class="stack-sm">${P(ae)}</div>`:""}
    `:"",R=i.prerequisites.length?i.prerequisites.map(g=>`
        <div class="subtask-row" data-jump-task="${g.taskId}">
          <span class="task-key task-key-sm">#${g.taskId}</span>
          <span class="status-badge st-${n(g.status)}">${n(de[g.status]||g.status)}</span>
          <span>${n(g.title)}</span>
          ${g.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(g.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',z=i.dependents.length?i.dependents.map(g=>`<button type="button" class="link-chip" data-jump-task="${g.id}">#${g.id} ${n(g.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ce.length}${ae.length>0?` \xB7 \u5DF2\u5F52\u6863 ${ae.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${G}
      <div class="stack-sm">${P(ce)}</div>
      ${A}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${R}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${z}</div>
    </div>
  `;let O=d.status!=="Done"&&d.status!=="Cancelled",y=document.getElementById("detailSlotCancel");O&&!y.querySelector("#actCancel")?y.innerHTML=`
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
    `:O||(y.innerHTML="");let L=i.events.slice().reverse().map(g=>`
    <div class="event-item">
      <div class="event-time">${Ie(g.createdAtUtc)} \xB7 ${n(g.kind)}</div>
      <div>${n(g.message)}</div>
      ${g.detail?`<pre class="event-detail">${n(g.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${i.events.length} \u6761\uFF09</h3>
      <div>${L}</div>
    </div>
  `,Xt(d,r,t,s,e,a)}function It(e,t,s){let a=t.get(e);if(!a)return`<span class="dep-pill ${s?"dep-pill-ext":""}" data-dep-jump="${e}">${s?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${n(`#${a.id} [${de[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function zt(e){if(!e||e.length===0)return"";let t=Date.now(),s=e.map(o=>{let c=new Date(o.startedAtUtc).getTime(),h=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(h-c)/1e3)}}),a=s.reduce((o,c)=>o+c.sec,0)||1,r=s.map(({span:o,sec:c})=>{let h=c/a*100,f=Fe[o.status]||"#64748b",k=`${de[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${Te(c)}`;return`<div style="width:${h.toFixed(2)}%;background:${f};height:100%;" title="${n(k)}"></div>`}).join(""),i=s.map(({span:o,sec:c})=>`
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
  `}function Yt(e,t,s){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let i=document.getElementById("commitInspectArea");i.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let o=await t.inspectCommits(e);wt.set(e,o),i.innerHTML=Ct(o)}catch(o){i.innerHTML=`<div class="banner banner-err">${n(o.message)}</div>`}})()});let r=document.getElementById("sendMsgForm");r&&(r.onsubmit=i=>{i.preventDefault(),(async()=>{try{let o=document.getElementById("msgKind").value,c=document.getElementById("msgContent"),h=c.value.trim();if(!h)return;await t.sendMessage(e,h,o),c.value="",x("\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await s.onRefresh()}catch(o){x(`\u53D1\u9001\u5931\u8D25\uFF1A${o.message}`)}})()})}function Xt(e,t,s,a,r,i){let o=(u,d)=>{let w=document.getElementById(u);w&&(w.onclick=()=>{d().catch(m=>x(m.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e));let h=document.getElementById("actCreateSub");h&&(h.onclick=()=>a.onCreateSubtask(e.id));let f=document.getElementById("copySessionBtn");f&&(f.onclick=()=>st(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let k=document.getElementById("toggleArchivedSubsBtn");k&&(k.onclick=()=>{Ye.has(e.id)?Ye.delete(e.id):Ye.add(e.id),xt(r,s,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(u=>{u.onclick=()=>a.onSelectTask(Number(u.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(u=>{u.onclick=d=>{d.stopPropagation(),a.onSelectTask(Number(u.dataset.depJump))}}),o("actPublish",async()=>{await s.publishTask(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actForceWake",async()=>{await s.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),x(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await s.switchToNewSession(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await s.approvePlan(e.id,!0),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await s.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),x(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await s.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),x(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await s.retryTask(e.id),x(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await s.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),x(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let u=await s.archiveTask(e.id,!0,!1);x(u.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let u=await s.archiveTask(e.id,!0,!0);x(u.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let u=await s.archiveTask(e.id,!1,!1);x(u.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let u=await s.archiveTask(e.id,!1,!0);x(u.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let u=document.getElementById("cancelPolicy").value,d=document.getElementById("cancelCleanWt").checked;await s.cancelTask(e.id,u,d),x(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await s.ackMessages(e.id),x("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}var Pt=null;function Lt(){Pt===null&&(Pt=window.setInterval(Xe,1e3))}function Xe(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let s=t.dataset.liveSince;if(!s)return;let a=new Date(s).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let h=c/1e3,f=Math.max(0,h-r);r>h*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Te(h)})${o}`):f>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u7EA6\u5269 ${Te(f)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Te(r)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${i}${Te(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let s=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!s||a<=0||i<=0)return;let o=new Date(s).getTime();if(!Number.isFinite(o))return;let c=Math.min(.95,Math.max(.08,(e-o)/a)),h=Math.min(97,Math.max(4,Math.round(r+i*c)));t.style.width=`${h}%`})}function Ht(e,t){let s=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),r=document.getElementById("maintModelList"),i=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),h=document.getElementById("maintModelDesc"),f=document.getElementById("maintWorktreeList"),k=document.getElementById("scanWorktreesBtn"),u=document.getElementById("cleanAllWorktreesBtn"),d=document.getElementById("cleanDeleteBranches"),w=null,m=[],E=()=>{if(!w)return;let b=a.value||w.config.defaultAdapter||"antigravity",W=w.modelsByAdapter?.[b]||[];r.innerHTML=W.length>0?W.map(D=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${n(D.displayName)}</strong>
              <span class="tag mono">${n(D.modelId)}</span>
              <span class="tag">${n(D.source)}</span>
              ${D.description?`<span class="task-id">${n(D.description)}</span>`:""}
            </div>
            ${D.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${n(D.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',r.querySelectorAll("[data-del-model]").forEach(D=>{D.onclick=()=>{let I=D.dataset.delModel;(async()=>{try{await e.deleteModel(b,I),x(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${I}`),await t()}catch(q){x(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}})()}})},M=()=>{if(m.length===0){f.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}f.innerHTML=m.map((b,W)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${n(b.worktreePath)}</div>
          <div class="task-id">${n(b.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${n(b.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${W}">\u6E05\u7406</button>
      </div>
    `).join(""),f.querySelectorAll("[data-clean-idx]").forEach(b=>{b.onclick=()=>{let W=m[Number(b.dataset.cleanIdx)];W&&(async()=>{try{let D=await e.cleanupOrphanWorktrees([W.worktreePath],d.checked);x(`\u5DF2\u6E05\u7406 ${D.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await B()}catch(D){x(`\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()}})},B=async()=>{f.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{m=await e.listOrphanWorktrees(),M()}catch(b){f.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${n(b.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>s.classList.add("hidden"),a.onchange=E,k.onclick=()=>{B()},u.onclick=()=>{(async()=>{try{let b=await e.cleanupOrphanWorktrees([],d.checked);x(`\u5171\u6E05\u7406 ${b.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await B()}catch(b){x(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${b.message}`)}})()},i.addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let W=a.value||w?.config.defaultAdapter||"antigravity";await e.saveModel(W,o.value.trim(),c.value.trim(),h.value.trim()),i.reset(),x("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(W){x(`\u4FDD\u5B58\u5931\u8D25\uFF1A${W.message}`)}})()}),{open(b){w=b,a.innerHTML=b.adapters.map(W=>`<option value="${n(W.name)}" ${W.name===b.config.defaultAdapter?"selected":""}>${n(W.name)}</option>`).join(""),E(),s.classList.remove("hidden"),B()},refresh(b){w=b,s.classList.contains("hidden")||E()}}}function At(e,t){let s=t.getBoundingClientRect();e.style.top=`${Math.round(s.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,r=s.right-a;r>=10&&r+a<=window.innerWidth-10?(e.style.left=`${Math.round(r)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function ot(e,t,s){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],c=r?.running||[],h=r?.queued||[],f=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,k=i?c.find(B=>B.taskId===i.taskId&&B.kind==="MergeVerify"):void 0,u=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${n(i.taskTitle)}</strong></span>
         </div>
         ${ze(i,void 0,k)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',d=o.length>0?o.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${B.queuePosition}</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${n(B.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${B.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${B.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${B.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${be(B.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${B.priority}</span>
          </div>
        </div>
      `).join(""):"",w=c.length>0?c.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${B.taskId}</span> <strong>${n(B.taskTitle)}</strong></span>
          </div>
          ${Ue(B,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',m=h.length>0?h.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${B.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${n(B.taskTitle)}</span>
            <span class="test-progress-meta">${B.estimatedRemainingMs?`\u7EA6\u7B49 ~${be(B.estimatedRemainingMs)}`:n(B.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",E=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${c.length}/${f}</span>
    </div>
    ${E}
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
          <span class="column-count">${c.length}/${f} \xB7 \u961F ${h.length}</span>
        </div>
        ${w}
        ${m?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${h.length}\uFF09</div>${m}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(B=>{B.onclick=()=>{e.classList.add("hidden"),s.onSelectTask(Number(B.dataset.popTask))}});let M=e.querySelector("#popUnlockMergeBtn");if(M&&a?.mergeLockTaskId){let B=a.mergeLockTaskId;M.onclick=()=>{window.confirm(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${B} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`)&&s.onUpdateRuntime(void 0,void 0,void 0,void 0,!0)}}}function it(e,t,s){let{snapshot:a,adapters:r,testQueue:i}=t,o=a.maxConcurrency,c=i?.maxConcurrentTestRuns??a.maxConcurrentTestRuns??1,h=Math.max(1,a.totalLogicalProcessors??16),f=a.testMaxCpuCores??0,k=f>0&&f<h?`${f}/${h}`:`\u4E0D\u9650(${h})`,u=r.map(d=>`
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
        <span class="stepper-val">${k}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div class="text-muted" style="margin-bottom:5px;">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</div>
      <div class="card-meta">${u}</div>
    </div>
  `,e.querySelector("#resDecConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.max(1,o-1))},e.querySelector("#resIncConc").onclick=()=>{s.onUpdateRuntime(void 0,Math.min(32,o+1))},e.querySelector("#resDecTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.max(1,c-1))},e.querySelector("#resIncTest").onclick=()=>{s.onUpdateRuntime(void 0,void 0,Math.min(16,c+1))},e.querySelector("#resDecCores").onclick=()=>{if(h<=1)return;let d=f<=0||f>=h?h-1:Math.max(1,f-1);s.onUpdateRuntime(void 0,void 0,void 0,d)},e.querySelector("#resIncCores").onclick=()=>{if(f<=0||f>=h)return;let d=f+1>=h?0:f+1;s.onUpdateRuntime(void 0,void 0,void 0,d)}}function Rt(e,t,s){let a=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),h=document.getElementById("schKind"),f=document.getElementById("schIntervalWrap"),k=document.getElementById("schCronWrap"),u=document.getElementById("schIntervalMinutes"),d=document.getElementById("schCronExpr"),w=document.getElementById("schCronPreset"),m=document.getElementById("schTitleTemplate"),E=document.getElementById("schDesc"),M=document.getElementById("schPriority"),B=document.getElementById("schMode"),b=document.getElementById("schAutoMerge"),W=document.getElementById("schAdapter"),D=document.getElementById("schModel"),I=document.getElementById("schPreset"),q=document.getElementById("schTagPicker"),l=document.getElementById("schEnabled"),v=document.getElementById("schPublish"),$=null,C=null,_=new Set,U=()=>{let F=h.value==="Cron";f.classList.toggle("hidden",F),k.classList.toggle("hidden",!F)},se=(F,G)=>{if(!$)return;let P=$.modelsByAdapter?.[F]||[],V=P.map(A=>`<option value="${n(A.modelId)}">${n(A.displayName)} (${n(A.modelId)})</option>`);G&&!P.some(A=>A.modelId===G)&&V.unshift(`<option value="${n(G)}">${n(G)}</option>`),D.innerHTML=V.join("")||'<option value="pro">pro</option>',G?D.value=G:$.config.defaultModel&&P.some(A=>A.modelId===$.config.defaultModel)&&(D.value=$.config.defaultModel)},X=(F,G,P)=>{if(!$)return;let V=[...new Set([$.config.defaultAdapter,...$.adapters.map(O=>O.name)])];W.innerHTML=V.map(O=>`<option value="${n(O)}">${n(O)}</option>`).join("");let A=F||$.config.defaultAdapter||"antigravity";W.value=A,se(A,G);let R=[...new Set(["default",...$.config.verifyPresets||[],"skip"])];I.innerHTML=R.map(O=>`<option value="${n(O)}">${O==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":O==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(O)}</option>`).join(""),I.value=P||"default";let z=Le($.snapshot.tags||[]);if(z.length===0){q.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}q.innerHTML=z.map(({tag:O,depth:y})=>`
      <label class="picker-row" style="padding-left:${y*14+4}px;">
        <input type="checkbox" data-sch-tag="${O.id}" ${_.has(O.id)?"checked":""} />
        <span class="color-dot" style="background:${n(O.color)};"></span>
        <span class="picker-text">${n(O.name)}</span>
      </label>
    `).join(""),q.querySelectorAll("[data-sch-tag]").forEach(O=>{O.onchange=()=>{let y=Number(O.dataset.schTag);O.checked?_.add(y):_.delete(y)}})},ne=()=>{C=null,_=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),h.value="Interval",u.value="60",d.value="0 9 * * *",w.value="",M.value="50",B.value="AutoImplement",b.value=$?.config.autoMergeByDefault===!1?"false":"true",l.checked=!0,v.checked=!0,U(),X()},ge=F=>{C=F.id,_=new Set(F.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${F.id}\uFF1A${F.name}`,c.value=F.name,h.value=F.scheduleKind,u.value=String(F.intervalMinutes||60),d.value=F.cronExpression||"0 9 * * *",w.value="",m.value=F.taskTitleTemplate,E.value=F.taskDescription||"",M.value=String(F.priority),B.value=F.executionMode,b.value=F.autoMerge?"true":"false",l.checked=F.enabled,v.checked=F.publishImmediately,U(),X(F.adapterName,F.model,F.verifyPreset)},ce=F=>{if(F.scheduleKind==="Cron")return`Cron: ${F.cronExpression||"-"}`;let G=F.intervalMinutes;return G%1440===0?`\u6BCF ${G/1440} \u5929`:G%60===0?`\u6BCF ${G/60} \u5C0F\u65F6`:`\u6BCF ${G} \u5206\u949F`},ae=()=>{if(!$)return;let F=$.snapshot.scheduledTasks||[];if(F.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}r.innerHTML=F.map(P=>{let V=P.lastTaskStatus?de[P.lastTaskStatus]||P.lastTaskStatus:"\u5DF2\u79FB\u9664",A=!!(P.lastTaskId&&P.lastTaskStatus&&!["Done","Cancelled"].includes(P.lastTaskStatus)),R=P.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${P.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${P.lastTaskId} [${n(V)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u8FC7</span>',z=P.hasOverlapWarning?`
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
              <span class="tag tag-schedule">${n(ce(P))}</span>
              ${A?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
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
            <div>${R}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${P.id}" data-next-enabled="${P.enabled?"false":"true"}">${P.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${P.id}">\u7ACB\u5373\u89E6\u53D1</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${P.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${P.id}">\u5220\u9664</button>
            </div>
          </div>
          ${z}
        </div>
      `}).join("");let G=new Map(F.map(P=>[P.id,P]));r.querySelectorAll("[data-jump-sch-task]").forEach(P=>{P.onclick=()=>{a.classList.add("hidden"),s(Number(P.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(P=>{P.onclick=()=>{let V=Number(P.dataset.toggleSch),A=P.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(V,A),x(A?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(R){x(`\u5207\u6362\u5931\u8D25\uFF1A${R.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(P=>{P.onclick=()=>{let V=Number(P.dataset.triggerSch);(async()=>{try{let A=await e.triggerScheduleNow(V);x(A.message||(A.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA")),await t()}catch(A){x(`\u89E6\u53D1\u5931\u8D25\uFF1A${A.message}`)}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(P=>{P.onclick=()=>{let V=Number(P.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(V),x("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(A){x(`\u6D88\u9664\u5931\u8D25\uFF1A${A.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(P=>{P.onclick=()=>{let V=G.get(Number(P.dataset.editSch));V&&ge(V)}}),r.querySelectorAll("[data-del-sch]").forEach(P=>{P.onclick=()=>{let V=Number(P.dataset.delSch);(async()=>{try{await e.deleteSchedule(V),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),C===V&&ne(),await t()}catch(A){x(`\u5220\u9664\u5931\u8D25\uFF1A${A.message}`)}})()}})};return h.onchange=U,W.onchange=()=>se(W.value),w.onchange=()=>{w.value&&(d.value=w.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>ne(),i.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let G={name:c.value.trim(),enabled:l.checked,scheduleKind:h.value,intervalMinutes:Number(u.value)||60,cronExpression:h.value==="Cron"?d.value.trim():null,taskTitleTemplate:m.value.trim(),taskDescription:E.value.trim(),priority:Number(M.value)||50,executionMode:B.value,autoMerge:b.value==="true",adapterName:W.value,model:D.value,verifyPreset:I.value,tagIds:[..._],publishImmediately:v.checked};C!==null?(await e.updateSchedule(C,G),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(G),x("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),ne(),await t()}catch(G){x(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${G.message}`)}})()}),{open(F){$=F,ne(),ae(),a.classList.remove("hidden")},refresh(F){$=F,a.classList.contains("hidden")||ae()}}}function Dt(e,t){let s=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),c=document.getElementById("tagParent"),h=document.getElementById("tagColor"),f=document.getElementById("tagDesc"),k=document.getElementById("tagDefaultModel"),u=document.getElementById("tagDefaultPreset"),d=document.getElementById("tagPromptHint"),w=document.getElementById("tagSortOrder"),m=document.getElementById("tagDeletePolicy"),E=null,M=null,B=I=>{if(!E)return;let q=Le(E.snapshot.tags||[]);c.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...q.filter(C=>C.tag.id!==I).map(C=>`<option value="${C.tag.id}">${"\u3000".repeat(C.depth)}${n(C.tag.name)}</option>`)].join("");let l=E.config.defaultAdapter||"antigravity",v=E.modelsByAdapter?.[l]||[];k.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...v.map(C=>`<option value="${n(C.modelId)}">${n(C.displayName)} (${n(C.modelId)})</option>`)].join("");let $=[...new Set(["default",...E.config.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...$.map(C=>`<option value="${n(C)}">${C==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":C==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(C)}</option>`)].join("")},b=(I=null)=>{M=null,i.textContent=I?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${I}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),h.value="#4f8cff",w.value="0",B(null),c.value=I?String(I):""},W=I=>{M=I.id,i.textContent=`\u7F16\u8F91\u6807\u7B7E #${I.id}\uFF1A${I.name}`,B(I.id),o.value=I.name,c.value=I.parentId?String(I.parentId):"",h.value=I.color||"#4f8cff",f.value=I.description||"",k.value=I.defaultModel||"",u.value=I.defaultVerifyPreset||"",d.value=I.promptHint||"",w.value=String(I.sortOrder||0)},D=()=>{if(!E)return;let I=Le(E.snapshot.tags||[]);if(I.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=I.map(({tag:l,depth:v})=>`
      <div class="tag-tree-row" style="padding-left:${v*16+8}px;">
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
    `).join("");let q=new Map((E.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>b(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let v=q.get(Number(l.dataset.editTag));v&&W(v)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let v=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(v,m.value),x("\u6807\u7B7E\u5DF2\u79FB\u9664"),M===v&&b(),await t()}catch($){x(`\u5220\u9664\u5931\u8D25\uFF1A${$.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>b(),r.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let q=c.value?Number(c.value):null,l={name:o.value.trim(),color:h.value||"#4f8cff",description:f.value.trim(),sortOrder:Number(w.value)||0};M!==null?(q!==null?l.parentId=q:l.clearParentId=!0,k.value?l.defaultModel=k.value:l.clearDefaultModel=!0,u.value?l.defaultVerifyPreset=u.value:l.clearDefaultVerifyPreset=!0,d.value.trim()?l.promptHint=d.value.trim():l.clearPromptHint=!0,await e.updateTag(M,l),x("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(q!==null&&(l.parentId=q),k.value&&(l.defaultModel=k.value),u.value&&(l.defaultVerifyPreset=u.value),d.value.trim()&&(l.promptHint=d.value.trim()),await e.createTag(l),x("\u6807\u7B7E\u5DF2\u521B\u5EFA")),b(),await t()}catch(q){x(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${q.message}`)}})()}),{open(I){E=I,b(),D(),s.classList.remove("hidden")},refresh(I){E=I,s.classList.contains("hidden")||D()}}}function Ft(e,t){let s=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),o=document.getElementById("inDesc"),c=document.getElementById("inPriority"),h=document.getElementById("inMode"),f=document.getElementById("inAutoMerge"),k=document.getElementById("inParentTask"),u=document.getElementById("inAdapter"),d=document.getElementById("inModelSelect"),w=document.getElementById("customModelWrap"),m=document.getElementById("inCustomModel"),E=document.getElementById("inSaveCustomModel"),M=document.getElementById("inPreset"),B=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),W=document.getElementById("tagPicker"),D=document.getElementById("depSearchInput"),I=document.getElementById("depShowDone"),q=document.getElementById("depSelectedChips"),l=document.getElementById("depPicker"),v=document.getElementById("submitTaskBtn"),$=null,C=null,_=new Set,U=new Set,se=!1,X=!1,ne=(A,R)=>{if(!$)return;let z=$.modelsByAdapter?.[A]||[],O=z.some(L=>L.modelId.toLowerCase()===R.toLowerCase()),y=z.map(L=>`<option value="${n(L.modelId)}">${n(L.displayName)} (${n(L.modelId)})</option>`).join("");if(d.innerHTML=`${y}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,O){let L=z.find(g=>g.modelId.toLowerCase()===R.toLowerCase());d.value=L.modelId,w.classList.add("hidden"),m.value=""}else R?(d.value="__custom__",w.classList.remove("hidden"),m.value=R):z.length>0&&(d.value=z[0].modelId,w.classList.add("hidden"))},ge=()=>{if(!$)return;let A=Le($.snapshot.tags||[]);if(A.length===0){W.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}W.innerHTML=A.map(({tag:R,depth:z})=>{let O=U.has(R.id)?"checked":"",y=[R.defaultModel?`\u6A21\u578B:${R.defaultModel}`:"",R.defaultVerifyPreset?`\u9A8C\u8BC1:${R.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${z*14+4}px;">
          <input type="checkbox" value="${R.id}" ${O} />
          <span class="color-dot" style="background:${n(R.color)};"></span>
          <span>${n(R.name)}</span>
          ${y?`<span class="task-id">(${n(y)})</span>`:""}
        </label>
      `}).join(""),W.querySelectorAll('input[type="checkbox"]').forEach(R=>{R.onchange=()=>{let z=Number(R.value);R.checked?U.add(z):U.delete(z),!C&&$&&ce($.snapshot.tags)}})},ce=A=>{let R=new Map(A.map(y=>[y.id,y])),z=null,O=null;for(let y of U){let L=y,g=new Set;for(;L&&!g.has(L);){g.add(L);let S=R.get(L);if(!S)break;!z&&S.defaultModel&&(z=S.defaultModel),!O&&S.defaultVerifyPreset&&(O=S.defaultVerifyPreset),L=S.parentId}}!se&&z&&ne(u.value,z),!X&&O&&(M.value=O)},ae=()=>{if(!$)return;let A=$.snapshot.tasks,R=new Map(($.snapshot.tags||[]).map(S=>[S.id,S])),z=new Map(A.map(S=>[S.id,S])),O=D.value.trim().toLowerCase(),y=I.checked,L=C?.id??-1;_.size===0?q.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(q.innerHTML=[..._].map(S=>{let H=z.get(S),oe=H?`#${H.id} ${H.title}`:`#${S}`;return`<span class="chip">#${S} ${n(H?H.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${S}" title="${n(oe)}">\xD7</button></span>`}).join(""),q.querySelectorAll("[data-remove-dep]").forEach(S=>{S.onclick=()=>{_.delete(Number(S.dataset.removeDep)),ae()}}));let g=A.filter(S=>S.id!==L&&S.status!=="Cancelled").filter(S=>y||S.status!=="Done"||_.has(S.id)).filter(S=>{if(!O)return!0;let H=O.startsWith("#")?O.slice(1):O,oe=(S.tagIds||[]).map(ue=>R.get(ue)?.name||"").join(" ").toLowerCase();return String(S.id).includes(H)||S.title.toLowerCase().includes(O)||(de[S.status]||S.status).toLowerCase().includes(O)||oe.includes(O)}).sort((S,H)=>{let oe=S.status==="Done"?1:0,ue=H.status==="Done"?1:0;return oe!==ue?oe-ue:H.id-S.id});l.innerHTML=g.length>0?g.slice(0,80).map(S=>{let H=_.has(S.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${S.id}" ${H} />
              <span class="status-badge st-${n(S.status)}">${n(de[S.status]||S.status)}</span>
              <span class="task-key task-key-sm">#${S.id}</span>
              <span class="picker-text">${n(S.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',l.querySelectorAll('input[type="checkbox"]').forEach(S=>{S.onchange=()=>{let H=Number(S.value);S.checked?_.add(H):_.delete(H),ae()}})};u.onchange=()=>{let A=d.value==="__custom__"?m.value.trim():d.value;ne(u.value,A)},d.onchange=()=>{se=!0,d.value==="__custom__"?(w.classList.remove("hidden"),m.focus()):w.classList.add("hidden")},M.onchange=()=>{X=!0},D.oninput=ae,I.onchange=ae;let F=(A,R,z,O,y,L)=>{$=A,u.innerHTML=A.adapters.map(H=>`<option value="${n(H.name)}">${n(H.name)} (${H.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),u.value=O;let g=[...new Set(["default",...A.config.verifyPresets||[],"skip"])];M.innerHTML=g.map(H=>`<option value="${n(H)}">${H==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":H==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":n(H)}</option>`).join(""),M.value=g.includes(L)?L:"default";let S=A.snapshot.tasks.filter(H=>H.id!==R&&H.status!=="Cancelled");k.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...S.map(H=>`<option value="${H.id}">#${H.id} [${n(de[H.status]||H.status)}] ${n(H.title)}</option>`)].join(""),k.value=z?String(z):"",ne(O,y),D.value="",I.checked=!1,E.checked=!1,ge(),ae()},G=(A,R=null)=>{C=null,se=!1,X=!1,_=new Set,U=new Set,a.textContent=R?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${R}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",v.textContent="\u521B\u5EFA\u5DE5\u5355",B.classList.remove("hidden"),r.reset(),c.value="50",h.value="AutoImplement",f.value=A.config.autoMergeByDefault?"true":"false",b.checked=!0,F(A,null,R,A.config.defaultAdapter||"antigravity",A.config.defaultModel||"pro","default"),s.classList.remove("hidden"),i.focus()},P=(A,R)=>{C=R,se=!0,X=!0,_=new Set(R.dependencyIds||[]),U=new Set(R.tagIds||[]),a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${R.id}`,v.textContent="\u4FDD\u5B58\u4FEE\u6539",B.classList.add("hidden"),i.value=R.title,o.value=R.description,c.value=String(R.priority),h.value=R.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",f.value=R.autoMerge?"true":"false",F(A,R.id,R.parentTaskId??null,R.adapterName,R.model,R.verifyPreset),s.classList.remove("hidden")},V=()=>{s.classList.add("hidden"),C=null};return document.getElementById("closeTaskModalBtn").onclick=V,document.getElementById("cancelTaskModalBtn").onclick=V,r.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let R=u.value,z=d.value==="__custom__",O=z?m.value.trim():d.value;if(!O){x("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}z&&E.checked&&await e.saveModel(R,O,O,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B");let y=k.value,L=y?Number(y):void 0,g={title:i.value.trim(),description:o.value.trim(),priority:Number(c.value),executionMode:h.value,autoMerge:f.value==="true",adapterName:R,model:O,verifyPreset:M.value,dependencyIds:[..._],tagIds:[...U]};if(C)L?g.parentTaskId=L:g.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(C.status)||delete g.dependencyIds,await e.updateTask(C.id,g),x(`\u5DE5\u5355 #${C.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{L&&(g.parentTaskId=L),g.publishImmediately=b.checked;let S=await e.createTask(g);x(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${S.id}`)}V(),await t()}catch(R){x(`\u64CD\u4F5C\u5931\u8D25\uFF1A${R.message}`)}})()}),{openCreate:G,openEdit:P,close:V}}function Wt(e,t,s,a,r){let{snapshot:i,mergeQueue:o}=s,c=new Map(i.tags.map(v=>[v.id,v])),h=new Map((i.scheduledTasks||[]).map(v=>[v.id,v])),f=new Map;for(let v of i.scheduledTasks||[])if(v.hasOverlapWarning&&v.lastTaskId){let $=f.get(v.lastTaskId)||[];$.push(v),f.set(v.lastTaskId,$)}let k=new Set(i.staleSessionTaskIds||[]),u=i.unreadMessageCounts||{},d=Gt(i.tasks,i.subtaskProgressByTaskId),w=bt(s.testQueue),m=kt(o),E=o?.active??null,M=E?.taskId??i.activeMergeTaskId??null,B=i.tasks.filter(v=>v.status==="Failed"||v.status==="PlanReady"||k.has(v.id)||f.has(v.id));t.innerHTML=[`<button class="tab-btn ${B.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${B.length})</button>`,...et.map(v=>{let $=i.tasks.filter(C=>v.statuses.includes(C.status)).length;return`<button class="tab-btn ${a.activeMobileTab===v.key?"active":""}" data-tab="${v.key}">${n(v.title)} (${$})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${i.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(v=>{v.onclick=()=>r.onMobileTabChange(v.dataset.tab||"attention")});let b={boardState:s,tagById:c,scheduleById:h,blockingSchedulesByTaskId:f,staleSet:k,unreadCounts:u,subtaskProgressMap:d,testRunByTaskMap:w,mergeEntryByTaskMap:m,activeMerge:E,activeMergeTaskId:M};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let v=Oe(B,"attention",b),$=v.map(C=>qe(C,b)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${v.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${$}</div>
      </section>
    `,Nt(e,r);return}e.innerHTML=et.map(v=>{let $=i.tasks.filter(X=>v.statuses.includes(X.status)),C=a.activeMobileTab!=="all"&&a.activeMobileTab!==v.key?"mobile-hidden":"";if(v.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${C}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${$.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let _="",U="";if(v.key==="active"){let X=Oe($.filter(ae=>ae.status==="Planning"||ae.status==="Running"),"active",b),ne=Oe($.filter(ae=>ae.status==="Waiting"),"waiting",b),ge=X.map(ae=>qe(ae,b)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ce=ne.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${ne.length}</span>
          </div>
          ${ne.map(ae=>qe(ae,b)).join("")}
        `:"";_=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${i.activeSlotCount}/${i.maxConcurrency}</span>
        </div>
        ${ge}
        ${ce}
      `}else if(v.key==="done"){let X=Oe($.filter(F=>F.status==="Done"),"done",b),ne=Oe($.filter(F=>F.status==="Cancelled"),"done",b),ge=X.map(F=>F.id);ge.length>0&&(U+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ge.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),U+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ce=X.map(F=>qe(F,b)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',ae=ne.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${ne.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?ne.map(F=>qe(F,b)).join(""):""}
        `:"";_=`${ce}${ae}`}else _=Oe($,v.key,b).map(ne=>qe(ne,b)).join("")||`<div class="empty-col">${v.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${v.columnClass||""} ${C}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${v.dotColor};"></i>
            <span>${n(v.title)}</span>
            <span class="column-count">${$.length}</span>
          </span>
          <span class="column-actions">${U}</span>
        </div>
        <div class="column-list" data-col-scroll="${v.key}">${_}</div>
      </section>
    `}).join(""),Nt(e,r);let D=e.querySelector("#expandDoneColBtn");D&&(D.onclick=()=>r.onToggleDoneCollapsed());let I=e.querySelector("#collapseDoneColBtn");I&&(I.onclick=()=>r.onToggleDoneCollapsed());let q=e.querySelector("#toggleCancelledBtn");q&&(q.onclick=()=>r.onToggleCancelledExpanded());let l=e.querySelector("#bulkArchiveDoneBtn");l&&(l.onclick=()=>{let v=i.tasks.filter($=>$.status==="Done"&&!$.isArchived).map($=>$.id);v.length!==0&&window.confirm(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${v.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`)&&r.onBulkArchiveDone(v)})}function Oe(e,t,s){let a=[...e];if(t==="merge")return a.sort((i,o)=>{let c=s.activeMergeTaskId===i.id?0:1,h=s.activeMergeTaskId===o.id?0:1;if(c!==h)return c-h;let f=s.mergeEntryByTaskMap.get(i.id)?.queuePosition??9999,k=s.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return f-k||o.priority-i.priority||i.id-o.id}),a;if(t==="done")return a.sort((i,o)=>{let c=new Date(i.completedAtUtc||i.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-c||o.id-i.id}),a;if(t==="backlog"){let i=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,c)=>i(o.status)-i(c.status)||c.priority-o.priority||o.id-c.id),a}let r=i=>{let o=0;return i.status==="Failed"&&(o+=40),s.blockingSchedulesByTaskId.has(i.id)&&(o+=30),s.staleSet.has(i.id)&&(o+=25),s.boardState.snapshot.mergeLockTaskId===i.id&&(o+=20),i.status==="PlanReady"&&(o+=15),(s.unreadCounts[String(i.id)]||0)>0&&(o+=10),s.testRunByTaskMap.get(i.id)?.status==="Running"&&(o+=5),o};return a.sort((i,o)=>r(o)-r(i)||o.priority-i.priority||i.id-o.id),a}function Nt(e,t){e.querySelectorAll(".card").forEach(s=>{s.onclick=()=>t.onSelectTask(Number(s.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(s.dataset.taskId),s.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(s.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(s=>{s.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(s.dataset.taskId))}})}function Gt(e,t){let s=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&s.set(o,i)}return s}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Ne(i);o&&s.set(r,o)}return s}function qe(e,t){let s=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),r=t.unreadCounts[String(e.id)]||0,i=t.boardState.snapshot.mergeLockTaskId===e.id,o=t.testRunByTaskMap.get(e.id),c=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",h=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",f=[];e.status==="Failed"&&e.lastError?f.push(`<div class="card-excerpt card-excerpt-err" title="${n(e.lastError)}">${n(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&f.push(`<div class="card-excerpt card-excerpt-warn" title="${n(e.planSummary)}">${n(e.planSummary)}</div>`);let k=We(t.subtaskProgressMap.get(e.id),"card");if(k&&f.push(k),e.status==="MergeQueued"){let M=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,B=t.mergeEntryByTaskMap.get(e.id),b=ze(M,B,o);b&&f.push(b)}else{let M=Ue(o,e.status);M&&f.push(M)}let u=[];e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),r>0&&u.push(`<span class="tag tag-msg">\u2709 ${r} \u672A\u8BFB</span>`),i&&u.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>'),a&&u.push('<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>');for(let M of s)u.push(`<span class="tag tag-err" title="${n(M.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${n(M.name)}</span>`);if(e.status==="Waiting"){let M=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(B=>`#${B}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${M} \xB7 ${n(Je(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(M=>`#${M}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let d=(e.tagIds||[]).map(M=>t.tagById.get(M)).filter(M=>!!M);for(let M of d.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${n(M.color)};color:${n(M.color)};">${n(M.name)}</span>`);d.length>2&&u.push(`<span class="tag">+${d.length-2}</span>`);let w=[];e.status==="Failed"&&w.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&w.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&w.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&w.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let m=w.length>0?`<div class="card-actions">${w.join("")}</div>`:"",E=s.length>0?"card-schedule-warn":"";return`
    <article class="card ${c} ${E}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${h}">#${e.id}</span>
        <span class="status-badge st-${n(e.status)}">${n(de[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${n(e.title)}">${n(e.title)}</div>
      ${f.join("")}
      <div class="card-footer">
        <div class="card-meta">${u.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${n(e.model)}">P${e.priority} \xB7 ${n(e.model)}</span>
      </div>
      ${m}
    </article>
  `}var rt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],lt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],dt=80,Re=new Set,Ee="full",Ot="",ve=0,Me=0,ct=0,_e=null;function Zt(e,t,s){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(s/108))),i=a/r,o=lt[lt.length-1];for(let k of lt)if(k>=i){o=k;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),h=Math.ceil(e/o)*o,f=[];for(let k=h;k<=t;k+=o){let u=(k-e)/a*100;u>=0&&u<=100&&f.push({ms:k,pct:u,label:Ve(k,c)})}return(f.length===0||f[0].pct>14)&&f.unshift({ms:e,pct:0,label:Ve(e,c)}),f[f.length-1].pct<86&&f.push({ms:t,pct:100,label:Ve(t,c)}),f}function qt(e,t,s,a){_e&&(_e.disconnect(),_e=null),e.className="timeline-page";let r=new Map(s.map(y=>[y.id,y])),i=new Date(t.windowStartUtc).getTime(),o=Math.max(i+6e4,new Date(t.windowEndUtc).getTime()),c=`${t.windowStartUtc}|${a.includeArchived}`;Ot!==c||Me<=ve||ve<i-6e4||Me>o+3e5?(Ot=c,ve=i,Me=o):Math.abs(Me-o)<3e4&&Math.abs(ve-i)<3e4&&(ve=i,Me=o);let h=t.excludedArchivedTaskCount??0,f=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':h>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${h} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",k=rt.map(y=>`
      <button type="button" class="legend-item legend-toggle ${Re.has(y.key)?"is-hidden":""}" data-series-toggle="${y.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${y.swatchClass}" style="border-top-color:${y.color};"></i>
        <span>${n(y.label)}</span>
      </button>
    `).join(""),u=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(y=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Fe[y]};"></i>
      ${n(de[y])}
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
      ${f}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${k}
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
  `;let d=e.querySelector("#tlWorkspace"),w=e.querySelector("#tlChartBand"),m=e.querySelector("#tlYAxisCol"),E=e.querySelector("#tlChartWrap"),M=e.querySelector("#tlTopAxisTrack"),B=e.querySelector("#tlTopTicks"),b=e.querySelector("#tlBottomTicks"),W=e.querySelector("#tlScroll"),D=e.querySelector("#tlRowsHost"),I=e.querySelector("#tlCrosshairLine"),q=e.querySelector("#tlCrosshairPill"),l=e.querySelector("#tlChartTooltip"),v=Date.now(),$=t.concurrencySeries||[],C=$.map(y=>new Date(y.atUtc).getTime()),_=[],U=()=>M.getBoundingClientRect(),se=()=>window.innerWidth<=640?60:44,X=()=>{let y=Math.max(240,M.clientWidth||640);_=Zt(ve,Me,y);let L=_.map((g,S)=>`<span class="tl-tick-label ${S===0&&g.pct<4?"is-first":S===_.length-1&&g.pct>96?"is-last":""}" style="left:${g.pct.toFixed(3)}%;">${n(g.label)}</span>`).join("");B.innerHTML=L,b.innerHTML=L},ne=()=>{if(Ee==="collapsed")return;let y=Math.max(240,Math.floor(E.clientWidth||M.clientWidth||640)),L=Ee==="mini"?64:154,g=10,H=Math.max(24,L-g-8),oe=Math.max(1,Me-ve),ue=rt.filter(K=>!Re.has(K.key)),pe=$.reduce((K,ee)=>Math.max(K,ee.activeExecutionCount,ee.activeTestCount??0,ee.queuedTestCount??0,ee.waitingCount,ee.mergeQueuedCount,ee.planReadyCount),0),j=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),J=K=>(K-ve)/oe*y,me=K=>g+H-K/j*H;m.innerHTML=`<span>${j}</span>${Ee==="full"?`<span>${Math.round(j/2)}</span>`:""}<span>0</span>`;let Q=H/j,ie=Math.min(3.2,Math.max(1.8,Q*.22)),fe=g+2,p=g+H-1.5,T=new Map;for(let K of ue)T.set(K.key,new Array($.length));for(let K=0;K<$.length;K++){let ee=$[K],ke=new Map;for(let he of ue){let $e=he.pick(ee),we=ke.get($e)||[];we.push(he),ke.set($e,we)}for(let[he,$e]of ke.entries()){let we=me(he),Se=$e.length;for(let xe=0;xe<Se;xe++){let He=we;Se>1?He=he===0?p-(Se-1-xe)*ie:we+(xe-(Se-1)/2)*ie:he===0&&(He=p),T.get($e[xe].key)[K]=Math.max(fe,Math.min(p,He))}}}let N=K=>{if($.length===0)return"";let ee=T.get(K.key);if(!ee||ee.length===0)return"";let ke=`M ${J(C[0]).toFixed(1)} ${ee[0].toFixed(1)}`;for(let he=1;he<$.length;he++){let $e=ee[he-1].toFixed(1),we=J(C[he]).toFixed(1),Se=ee[he].toFixed(1);ke+=` L ${we} ${$e} L ${we} ${Se}`}return ke},te=()=>{if($.length===0||Re.has("active"))return"";let K=`M ${J(C[0]).toFixed(1)} ${me($[0].activeExecutionCount).toFixed(1)}`;for(let $e=1;$e<$.length;$e++){let we=me($[$e-1].activeExecutionCount).toFixed(1),Se=J(C[$e]).toFixed(1),xe=me($[$e].activeExecutionCount).toFixed(1);K+=` L ${Se} ${we} L ${Se} ${xe}`}let ee=J(C[$.length-1]).toFixed(1),ke=J(C[0]).toFixed(1),he=(g+H).toFixed(1);return`${K} L ${ee} ${he} L ${ke} ${he} Z`},Z=_.map(K=>{let ee=K.pct/100*y;return`<line x1="${ee.toFixed(1)}" y1="${g}" x2="${ee.toFixed(1)}" y2="${(g+H).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),re=[0,Math.round(j/2),j].filter((K,ee,ke)=>ke.indexOf(K)===ee).map(K=>{let ee=me(K);return`<line x1="0" y1="${ee.toFixed(1)}" x2="${y}" y2="${ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),le=me(t.maxConcurrency),Be=te(),Pe=ue.map(K=>{let ee=N(K);if(!ee)return"";let ke=K.dashArray?` stroke-dasharray="${K.dashArray}"`:"";return`<path d="${ee}" fill="none" stroke="${K.color}" stroke-width="${K.strokeWidth}"${ke} stroke-linejoin="round" stroke-linecap="round" />`}).join("");E.innerHTML=`
      <svg width="${y}" height="${L}" viewBox="0 0 ${y} ${L}" class="concurrency-svg" preserveAspectRatio="none">
        ${re}
        ${Z}
        <line x1="0" y1="${le.toFixed(1)}" x2="${y}" y2="${le.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Pe}
      </svg>
    `},ge=()=>{let y=t.tasks.length;if(y===0){D.style.paddingTop="0px",D.style.paddingBottom="0px",D.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let L=se(),g=Math.max(1,Me-ve),S=y>dt,H=0,oe=y;if(S){let j=W.clientHeight||480,J=Math.ceil(j/L);H=Math.max(0,Math.floor(W.scrollTop/L)-8),oe=Math.min(y,H+J+16),D.style.paddingTop=`${H*L}px`,D.style.paddingBottom=`${Math.max(0,y-oe)*L}px`}else D.style.paddingTop="0px",D.style.paddingBottom="0px";let ue=_.map(j=>`<span class="gantt-gridline" style="left:${j.pct.toFixed(3)}%;"></span>`).join(""),pe=t.tasks.slice(H,oe);D.innerHTML=pe.map(j=>{let J=j.tagIds.slice(0,1).map(ie=>{let fe=r.get(ie);return fe?`<span class="tag tag-custom" style="border-color:${n(fe.color)};color:${n(fe.color)};">${n(fe.name)}</span>`:""}).join(""),me=j.spans.map(ie=>{let fe=new Date(ie.startedAtUtc).getTime(),p=ie.endedAtUtc?new Date(ie.endedAtUtc).getTime():v;if(p<=ve||fe>=Me)return"";let T=Math.max(ve,fe),N=Math.min(Me,p);if(N<=T)return"";let te=(T-ve)/g*100,Z=Math.max(.45,(N-T)/g*100),re=Fe[ie.status]||"#64748b",le=Math.max(0,(p-fe)/1e3),Be=`${de[ie.status]||ie.status}\uFF08\u7B2C ${ie.attempt} \u6B21\uFF09
${Ie(ie.startedAtUtc)} ~ ${ie.endedAtUtc?Ie(ie.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Te(le)}${ie.note?`
\u8BF4\u660E\uFF1A${ie.note}`:""}`;return`<div class="gantt-seg" style="left:${te.toFixed(3)}%;width:${Z.toFixed(3)}%;background:${re};" title="${n(Be)}"></div>`}).join(""),Q=j.currentStatus==="Failed"?"task-key-err":j.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${j.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Q}">#${j.taskId}</span>
              <span class="gantt-title" title="${n(j.title)}">${n(j.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${n(j.currentStatus)}" style="padding:1px 6px;font-size:10px;">${n(de[j.currentStatus]||j.currentStatus)}</span>
              ${J}
            </div>
          </div>
          <div class="gantt-track">
            ${ue}
            <div class="gantt-bar-wrap">${me}</div>
          </div>
        </div>
      `}).join("")},ce=()=>{X(),ne(),ge()},ae=(y,L)=>{let g=U(),S=d.getBoundingClientRect();if(g.width<=0)return;let H=y-g.left;if(H<0||H>g.width){F();return}let oe=g.left-S.left+H,ue=(Ee==="collapsed"?M:w).getBoundingClientRect().top-S.top,pe=W.getBoundingClientRect().bottom-S.top;I.style.top=`${Math.max(0,Math.round(ue))}px`,I.style.height=`${Math.max(0,Math.round(pe-ue))}px`,I.style.transform=`translateX(${oe.toFixed(1)}px)`,I.classList.remove("hidden");let j=H/g.width,J=ve+j*(Me-ve);q.textContent=tt(J);let me=Math.max(58,Math.min(g.width-58,H));if(q.style.left=`${me.toFixed(0)}px`,q.classList.remove("hidden"),L&&$.length>0&&Ee!=="collapsed"){let Q=0;for(let Z=0;Z<C.length&&C[Z]<=J;Z++)Q=Z;let ie=$[Q],fe=rt.map(Z=>`
        <div class="chart-tooltip-row" ${Re.has(Z.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Z.color};"></i>${n(Z.label)}</span>
          <span class="chart-tooltip-val">${Z.pick(ie)}</span>
        </div>
      `).join("");l.innerHTML=`
        <div class="chart-tooltip-time">${n(tt(J))}</div>
        ${fe}
      `,l.classList.remove("hidden");let p=l.offsetWidth||180,T=w.getBoundingClientRect().top-S.top+8,N=oe+12,te=N+p>S.width-8?Math.max(8,oe-p-12):N;l.style.top=`${Math.round(T)}px`,l.style.left=`${Math.round(te)}px`}else l.classList.add("hidden")},F=()=>{I.classList.add("hidden"),q.classList.add("hidden"),l.classList.add("hidden")},G=(y,L=.5)=>{let g=Math.max(6e4,o-i),S=Me-ve,H=Math.min(g,6e4),oe=Math.max(H,Math.min(g,S*y)),pe=ve+S*L-oe*L,j=pe+oe;pe<i&&(pe=i,j=Math.min(o,pe+oe)),j>o&&(j=o,pe=Math.max(i,j-oe)),ve=pe,Me=j,ce()},P=()=>{ve=i,Me=o,ce()},V=e.querySelector("#tlToggleArchivedBtn");V&&(V.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(y=>{y.onclick=()=>{let L=y.dataset.seriesToggle;Re.has(L)?(Re.delete(L),y.classList.remove("is-hidden")):(Re.add(L),y.classList.add("is-hidden")),ne()}}),e.querySelectorAll("[data-chart-mode]").forEach(y=>{y.onclick=()=>{Ee=y.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(L=>L.classList.toggle("active",L===y)),w.classList.toggle("is-mini",Ee==="mini"),w.classList.toggle("is-collapsed",Ee==="collapsed"),ce()}}),e.querySelector("#tlZoomInBtn").onclick=()=>G(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>G(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),M.ondblclick=()=>P();let A=null,R=0,z=0;M.onmousedown=y=>{A=y.clientX,R=ve,z=Me;let L=S=>{if(A===null)return;let H=Math.max(1,M.clientWidth),oe=S.clientX-A,ue=z-R,pe=-(oe/H)*ue,j=R+pe,J=z+pe;j<i&&(j=i,J=i+ue),J>o&&(J=o,j=Math.max(i,o-ue)),ve=j,Me=J,ce()},g=()=>{A=null,window.removeEventListener("mousemove",L),window.removeEventListener("mouseup",g)};window.addEventListener("mousemove",L),window.addEventListener("mouseup",g)};let O=(y,L)=>{if(L&&!y.ctrlKey&&!y.metaKey)return;y.preventDefault();let g=U(),S=g.width>0?Math.max(0,Math.min(1,(y.clientX-g.left)/g.width)):.5;G(y.deltaY>0?1.35:.74,S)};if(M.addEventListener("wheel",y=>O(y,!1),{passive:!1}),d.addEventListener("wheel",y=>O(y,!0),{passive:!1}),E.onmousemove=y=>ae(y.clientX,!0),W.onmousemove=y=>ae(y.clientX,!1),d.onmouseleave=()=>F(),D.onclick=y=>{let L=y.target.closest(".gantt-row");L&&L.dataset.taskId&&a.onSelectTask(Number(L.dataset.taskId))},W.onscroll=()=>{ct=W.scrollTop,t.tasks.length>dt&&ge()},ce(),W.scrollTop=ct,t.tasks.length>dt&&ct>0&&ge(),typeof ResizeObserver<"u"){let y=Math.floor(M.clientWidth);_e=new ResizeObserver(()=>{let L=Math.floor(M.clientWidth);L>0&&Math.abs(L-y)>=6&&(y=L,ce())}),_e.observe(M)}}var Qe="topo";function ut(e,t,s){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${s?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${s?"\u2197 ":"\u2190 "}#${e}</button>`;let r=a.status==="Done",i=r?"dep-pill-done":s?"dep-pill-ext":"dep-pill-wait",o=r?"\u2713":s?"\u2197":"\u23F3",c=`${s?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${de[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${i}" data-tree-jump="${a.id}" title="${n(c)}">${o} #${a.id}</button>`}function mt(e,t,s,a){e.className="tree-page";let r=t.snapshot.tasks,i=new Map(t.snapshot.tags.map(m=>[m.id,m])),o=new Map(r.map(m=>[m.id,m])),c=new Map;for(let m of r){let E=m.parentTaskId&&o.has(m.parentTaskId)?m.parentTaskId:null,M=c.get(E)||[];M.push(m),c.set(E,M)}let h=new Set,f=t.snapshot.subtaskProgressByTaskId||{},k=(m,E)=>{if(m.length===0)return"";if(Qe==="priority")return[...m].sort((q,l)=>l.priority-q.priority||q.id-l.id).map(q=>u(q,null,!1)).join("");let M=Ke(m,o),B=M.hasInternalDeps&&M.waveCount>1&&!E,b=new Map;for(let I of M.nodes)b.set(I.waveIndex,(b.get(I.waveIndex)||0)+1);let W=-1,D=[];M.hasCycle&&D.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let I of M.nodes){if(B&&I.waveIndex!==W){W=I.waveIndex;let l=b.get(I.waveIndex)||1,v=I.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${I.waveIndex+1}${l>1?` \xB7 \u53EF\u5E76\u884C \xD7${l}`:""}`;D.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${n(v)}</span>
            ${I.waveIndex>0&&!I.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let q=M.hasInternalDeps&&!B?`S${I.waveIndex+1}`:null;D.push(u(I.task,q,I.inCycle,I.inSiblingDeps,I.externalDeps))}return D.join("")},u=(m,E,M,B=[],b=[])=>{if(h.has(m.id))return"";h.add(m.id);let W=c.get(m.id)||[],D=f[String(m.id)]||Ne(W),I=We(D,"tree"),q=(m.tagIds||[]).map(se=>{let X=i.get(se);return X?`<span class="tag tag-custom" style="border-color:${n(X.color)};color:${n(X.color)};">${n(X.name)}</span>`:""}).join(""),l=Qe==="topo"?[...B.map(se=>ut(se,o,!1)),...b.map(se=>ut(se,o,!0))]:(m.dependencyIds||[]).map(se=>ut(se,o,!1)),v=l.length>0?l.join(""):"",$=m.mergedCommitHash?`<span class="tag tag-hash">${n(Ce(m.mergedCommitHash))}</span>`:m.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${n(Ce(m.deliveredBranchHash))}</span>`:"",C=m.status==="Failed"?"is-failed":m.status==="PlanReady"?"is-plan":"",_=m.status==="Failed"?"task-key-err":m.status==="PlanReady"?"task-key-warn":"",U=W.length>0?`<div class="tree-children">${k(W,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${C} ${M?"is-cycle":""}" data-task-id="${m.id}">
          <div class="tree-node-left">
            ${E?`<span class="wave-pill">${n(E)}</span>`:""}
            <span class="task-key task-key-sm ${_}">#${m.id}</span>
            <span class="status-badge st-${n(m.status)}">${n(de[m.status]||m.status)}</span>
            <strong class="tree-node-title">${n(m.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${v}
            ${I}
            ${q}
            ${$}
            <span class="text-faint mono">P${m.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${m.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${U}
      </div>
    `},d=c.get(null)||[],w=d.length>0?k(d,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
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
  `,e.querySelectorAll("[data-tree-sort]").forEach(m=>{m.onclick=()=>{Qe=m.dataset.treeSort||"topo",mt(e,t,s,a)}}),e.querySelectorAll(".tree-node-card").forEach(m=>{m.onclick=()=>s(Number(m.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(m=>{m.onclick=E=>{E.stopPropagation(),s(Number(m.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(m=>{m.onclick=E=>{E.stopPropagation(),a(Number(m.dataset.parentId))}})}function jt(e){let t=null,s=null,a=null,r="board",i="attention",o=!1,c=!1,h=!1,f=!1,k=!1,u,d="",w="",m={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},E=document.getElementById("mainContent"),M=document.getElementById("filterTabs"),B=document.getElementById("systemAlertBar"),b=document.getElementById("queuePopover"),W=document.getElementById("resourcePopover"),D=document.getElementById("toolsMenuPopover"),I=document.getElementById("filterPopover"),q=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),v=document.getElementById("toolsMenuBtn"),$=document.getElementById("moreFilterBtn"),C=document.getElementById("filterTimePreset"),_=document.getElementById("customTimeWrap"),U=document.getElementById("filterCustomFrom"),se=document.getElementById("filterCustomTo"),X=document.getElementById("filterTerminalOnly"),ne=document.getElementById("filterTagSelect"),ge=document.getElementById("filterIncludeChildTags"),ce=document.getElementById("filterSearch"),ae=document.getElementById("filterCountBadge"),F=document.getElementById("clearFilterBtn"),G=document.getElementById("activeFilterCount"),P=document.getElementById("archiveBoxBtn");Lt();let V=p=>{for(let T of[b,W,D,I])T!==p&&T.classList.add("hidden")},A=()=>{a=null,Et(),document.getElementById("detailDrawer").classList.add("hidden")},R=Ft(e,async()=>{await Q(!1,!0)}),z=Dt(e,async()=>{await Q(!1,!0)}),O=Ht(e,async()=>{await Q(!1,!0)}),y=Rt(e,async()=>{await Q(!1,!0)},p=>{me(p,!1)}),L=ft(e,{onSelectTask:p=>{me(p,!1)},onBoardChanged:async()=>{await Q(!1,!0)}}),g={onSelectTask:p=>{me(p,!1)},onUpdateRuntime:async(p,T,N,te,Z)=>{try{await e.updateRuntime(p,T,N,te,Z),Z&&x("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await Q(!1,!0)}catch(re){x(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${re.message}`)}}};function S(p){let{generatedAtUtc:T,...N}=p.snapshot;return JSON.stringify({snapshot:N,adapters:p.adapters,connectedWaiterTaskIds:p.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:p.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:p.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:p.pendingMergeRetryTaskIds,testQueue:p.testQueue,mergeQueue:p.mergeQueue})}function H(p,T){if(t){x(`${p}\uFF1A${T}`);return}E.className="tree-page",E.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${n(p)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${n(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let N=document.getElementById("retryBootBtn");N&&(N.onclick=()=>{Q(!1,!0)})}function oe(){if(!t)return;let{snapshot:p,testQueue:T,mergeQueue:N}=t;document.getElementById("repoBadge").textContent=`${p.repositoryName} \xB7 ${p.baseBranch}`;let te=Math.max(1,p.totalLogicalProcessors??16),Z=p.testMaxCpuCores??0,re=Z>0&&Z<te?`${Z}\u6838`:"\u6EE1\u6838",le=document.getElementById("slotLiveDot");le.className=p.dispatchPaused?"live-dot is-warn":p.activeSlotCount>0?"live-dot is-run":"live-dot",document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${p.activeSlotCount}/${p.maxConcurrency} \xB7 ${re}`;let Be=N?.active,Pe=N?.queued?.length??0,K=T?.running||[],ee=T?.queued?.length??0,ke=document.getElementById("queueLiveDot"),he=document.getElementById("queuePillText");if(q.classList.remove("is-active","is-test-running","is-warn"),Be){q.classList.add("is-active"),ke.className="live-dot is-merge";let ye=Pe+ee;he.textContent=`\u{1F500} #${Be.taskId} ${Be.stageLabel}${ye>0?` (+${ye})`:""}`}else if(K.length>0){q.classList.add("is-test-running"),ke.className="live-dot is-test";let ye=K[0],Vt=(ye.totalStepCount||0)>0?` ${Math.min(ye.currentStepIndex||(ye.completedStepCount||0)+1,ye.totalStepCount)}/${ye.totalStepCount}`:"",Jt=ye.estimatedRemainingMs?` ~${be(ye.estimatedRemainingMs)}`:"",ht=Math.max(0,K.length-1)+ee+Pe;he.textContent=`\u{1F9EA} #${ye.taskId}${Vt}${Jt}${ht>0?` (+${ht})`:""}`}else Pe>0||ee>0?(q.classList.add("is-warn"),ke.className="live-dot is-warn",he.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Pe+ee}`):(ke.className="live-dot",he.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let $e=document.getElementById("pauseDispatchBtn");$e.textContent=p.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",$e.className=p.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let we=p.scheduledTasks||[],Se=we.filter(ye=>ye.hasOverlapWarning),xe=we.filter(ye=>ye.enabled).length;document.getElementById("menuScheduleMeta").textContent=Se.length>0?`\u26A0 ${Se.length} \u544A\u8B66`:xe>0?`${xe} \u542F\u7528`:"";let He=document.getElementById("toolsAlertBadge");Se.length>0?(He.textContent=String(Se.length),He.classList.remove("hidden")):He.classList.add("hidden");let gt=p.archivedTaskCount??0;P.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${gt})`,document.getElementById("menuArchiveMeta").textContent=`${gt} \u6761`;let Ut=Le(p.tags||[]),_t=m.selectedTagId!==null?String(m.selectedTagId):"";ne.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Ut.map(ye=>`<option value="${ye.tag.id}">${"\u3000".repeat(ye.depth)}${n(ye.tag.name)}</option>`)].join(""),ne.value=_t;let De=0;m.timePreset!=="all"&&De++,m.filterTerminalOnly||De++,m.includeChildTags||De++,G.textContent=String(De),G.classList.toggle("hidden",De===0);let Qt=De>0||!!m.search.trim()||m.selectedTagId!==null;F.classList.toggle("hidden",!Qt);let Ze=p.activeTotalTaskCount??p.tasks.length;ae.textContent=p.tasks.length===Ze?`\u5F53\u524D ${Ze} \u6761`:`\u663E\u793A ${p.tasks.length} / ${Ze} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",r==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),ue(Se),b.classList.contains("hidden")||ot(b,t,g),W.classList.contains("hidden")||it(W,t,g)}function ue(p){if(!t)return;let{snapshot:T}=t,N=[];T.mergeLockTaskId&&N.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${T.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${T.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let re of p)N.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${re.lastTaskId||0}" title="${n(re.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${n(re.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${re.skippedCount} \u6B21\uFF09
        </button>
      `);let te=T.staleSessionTaskIds||[];if(te.length>0&&N.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${te[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${te.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${te.slice(0,3).join(", #")}${te.length>3?"\u2026":""}\uFF09
        </button>
      `),N.length===0){B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML=`
      <div class="alert-strip-items">${N.join("")}</div>
      ${p.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,B.querySelectorAll("[data-alert-unlock-lock]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertUnlockLock);window.confirm(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${le} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`)&&g.onUpdateRuntime(void 0,void 0,void 0,void 0,!0)}}),B.querySelectorAll("[data-alert-schedule-task]").forEach(re=>{re.onclick=()=>{let le=Number(re.dataset.alertScheduleTask);le>0?me(le,!1):t&&y.open(t)}}),B.querySelectorAll("[data-alert-jump-task]").forEach(re=>{re.onclick=()=>{me(Number(re.dataset.alertJumpTask),!1)}});let Z=B.querySelector("#alertOpenScheduleBtn");Z&&(Z.onclick=()=>{t&&y.open(t)})}function pe(){let p=new Map;return E.querySelectorAll("[data-col-scroll]").forEach(T=>{T.dataset.colScroll&&p.set(T.dataset.colScroll,T.scrollTop)}),{mainLeft:E.scrollLeft,mainTop:E.scrollTop,colScrolls:p}}function j(p){E.scrollLeft=p.mainLeft,E.scrollTop=p.mainTop,E.querySelectorAll("[data-col-scroll]").forEach(T=>{let N=T.dataset.colScroll;N&&p.colScrolls.has(N)&&(T.scrollTop=p.colScrolls.get(N))})}function J(){if(!t)return;oe(),o||(o=!0,i=t.snapshot.tasks.some(N=>N.status==="Failed"||N.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let p=pe();r==="board"?(M.classList.remove("force-hidden"),Wt(E,M,t,{activeMobileTab:i,doneColumnCollapsed:c,cancelledExpanded:h},{onSelectTask:T=>{me(T,!1)},onForceWake:T=>{(async()=>{try{await e.forceWake(T,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),x(`\u5DE5\u5355 #${T} \u5DF2\u5F3A\u5236\u5524\u9192`),await Q(!1,!0)}catch(N){x(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${N.message}`)}})()},onApprovePlan:T=>{(async()=>{try{await e.approvePlan(T,!0),x(`\u5DE5\u5355 #${T} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await Q(!1,!0)}catch(N){x(`\u6279\u51C6\u5931\u8D25\uFF1A${N.message}`)}})()},onRetryTask:T=>{(async()=>{try{await e.retryTask(T),x(`\u5DE5\u5355 #${T} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await Q(!1,!0)}catch(N){x(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${N.message}`)}})()},onArchiveTask:(T,N)=>{(async()=>{try{let te=await e.archiveTask(T,N);x(te.message||(N?`\u5DE5\u5355 #${T} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${T} \u5DF2\u53D6\u6D88\u5F52\u6863`)),N&&a===T&&A(),await Q(!1,!0),L.refreshIfOpen()}catch(te){x(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()},onBulkArchiveDone:T=>{T.length&&(async()=>{x(`\u6B63\u5728\u5F52\u6863 ${T.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let N=await e.archiveTasksBatch(T,!0);a!==null&&T.includes(a)&&A(),x(N.message||`\u5DF2\u5F52\u6863 ${N.archivedTaskCount??T.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await Q(!1,!0),L.refreshIfOpen()}catch(N){x(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${N.message}`)}})()},onMobileTabChange:T=>{i=T,J()},onToggleDoneCollapsed:()=>{c=!c,J()},onToggleCancelledExpanded:()=>{h=!h,J()}}),j(p)):r==="tree"?(M.classList.add("force-hidden"),mt(E,t,T=>{me(T,!1)},T=>{t&&R.openCreate(t,T)}),j(p)):(M.classList.add("force-hidden"),s?qt(E,s,t.snapshot.tags||[],{onSelectTask:T=>{me(T,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,Q(!1,!0)}}):(E.className="tree-page",E.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Xe(),z.refresh(t),O.refresh(t),y.refresh(t)}async function me(p,T){try{a=p;let N=await e.getTask(p),te=new Map((t?.snapshot.tasks||[]).map(le=>[le.id,le])),Z=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(le=>le.taskId===p);Bt(N,e,{onRefresh:()=>Q(!0,!0),onSelectTask:le=>{me(le,!1)},onEditTask:le=>{t&&R.openEdit(t,le)},onCreateSubtask:le=>{t&&R.openCreate(t,le)},onCloseDrawer:A},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:te,activeMerge:Z,mergeQueueEntry:re}),Xe()}catch(N){T||x(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${N.message}`)}}async function Q(p=!1,T=!1){if(!k){k=!0;try{let N=nt(m,!1),te=await e.getSnapshot(N),Z=S(te),re=T||!t||Z!==d;t=te,d=Z;let le=!1;if(r==="timeline"){let Be=nt(m,f),Pe=await e.getTimeline(Be),K=JSON.stringify(Pe);le=T||!s||K!==w,s=Pe,w=K}re||le?J():oe(),a!==null&&await me(a,!0)}catch(N){let te=N.message||String(N);t?p||x(`\u5237\u65B0\u5931\u8D25\uFF1A${te}`):H("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",te)}finally{k=!1}}}let ie=(p,T,N)=>{let te=p.classList.contains("hidden");if(V(p),!te){p.classList.add("hidden");return}N&&N(),p.classList.remove("hidden"),At(p,T)};q.onclick=p=>{p.stopPropagation(),ie(b,q,()=>{t&&ot(b,t,g)})},l.onclick=p=>{p.stopPropagation(),ie(W,l,()=>{t&&it(W,t,g)})},v.onclick=p=>{p.stopPropagation(),ie(D,v)},$.onclick=p=>{p.stopPropagation(),ie(I,$)},document.addEventListener("click",p=>{let T=p.target;!b.contains(T)&&!W.contains(T)&&!D.contains(T)&&!I.contains(T)&&V()}),document.getElementById("refreshBtn").onclick=()=>{Q(!1,!0)},document.getElementById("createBtn").onclick=()=>{V(),t&&R.openCreate(t,null)},P.onclick=()=>{V(),L.open()},document.getElementById("menuArchiveBtn").onclick=()=>{V(),L.open()},document.getElementById("menuScheduleBtn").onclick=()=>{V(),t&&y.open(t)},document.getElementById("menuTagBtn").onclick=()=>{V(),t&&z.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{V(),t&&O.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{V(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closeDetailBtn").onclick=A,document.getElementById("detailDrawer").addEventListener("click",p=>{p.target===document.getElementById("detailDrawer")&&A()});let fe=p=>{r!==p&&(r=p,J(),p==="timeline"&&Q(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>fe("board"),document.getElementById("viewTreeBtn").onclick=()=>fe("tree"),document.getElementById("viewTimelineBtn").onclick=()=>fe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let p=!t.snapshot.dispatchPaused;g.onUpdateRuntime(p).then(()=>{x(p?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},C.onchange=()=>{m.timePreset=C.value,_.classList.toggle("hidden",m.timePreset!=="custom"),Q(!1,!0)},U.onchange=()=>{m.customFrom=U.value,Q(!1,!0)},se.onchange=()=>{m.customTo=se.value,Q(!1,!0)},X.onchange=()=>{m.filterTerminalOnly=X.checked,Q(!1,!0)},ne.onchange=()=>{m.selectedTagId=ne.value?Number(ne.value):null,Q(!1,!0)},ge.onchange=()=>{m.includeChildTags=ge.checked,Q(!1,!0)},ce.oninput=()=>{m.search=ce.value,window.clearTimeout(u),u=window.setTimeout(()=>{Q(!0,!0)},250)},F.onclick=()=>{m.timePreset="all",m.customFrom="",m.customTo="",m.filterTerminalOnly=!0,m.search="",m.selectedTagId=null,m.includeChildTags=!0,C.value="all",_.classList.add("hidden"),U.value="",se.value="",X.checked=!0,ne.value="",ge.checked=!0,ce.value="",Q(!1,!0)},document.getElementById("attachForm").addEventListener("submit",p=>{p.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),x(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await Q(!1,!0)}catch(T){x(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("keydown",p=>{let T=p.target?.tagName,N=T==="INPUT"||T==="TEXTAREA"||T==="SELECT";if(p.key==="Escape"){V();for(let te of["taskModal","attachModal","scheduleModal","tagModal","maintModal"]){let Z=document.getElementById(te);if(Z&&!Z.classList.contains("hidden")){Z.classList.add("hidden");return}}if(a!==null){A();return}L.isOpen()&&L.close();return}N||p.ctrlKey||p.metaKey||p.altKey||(p.key==="/"?(p.preventDefault(),ce.focus(),ce.select()):p.key==="1"?fe("board"):p.key==="2"?fe("tree"):p.key==="3"&&fe("timeline"))}),window.addEventListener("error",p=>{H("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",p.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",p=>{let T=p.reason instanceof Error?p.reason.message:String(p.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");H("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(p=>{t=p,d=S(p),J()},()=>{Q(!0,!1)},p=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=p)}),t||await Q(!1,!0)}catch(p){H("\u8FDE\u63A5 AgentBoard \u5931\u8D25",p.message||String(p))}})()}function pt(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let s=t.toString();return s?`?${s}`:""}async function Y(e,t={}){let s=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await s.text(),r=a?JSON.parse(a):{};if(!s.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${s.status}\uFF09`);return r}var Ge=class{mode="web";async connect(t,s){let a=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>s()),r.onerror=()=>{r.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return Y(`/api/board${pt(t)}`)}listArchivedTasks(t){return Y(`/api/tasks/archived${pt(t)}`)}getTask(t){return Y(`/api/tasks/${t}`)}createTask(t){return Y("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,s){return Y(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(s)})}attachSession(t){return Y("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return Y(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return Y(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,s){return Y(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:s})})}submitForMerge(t,s){return Y(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:s})})}completeTask(t,s){return Y(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:s})})}retryTask(t){return Y(`/api/tasks/${t}/retry`,{method:"POST"})}requeueTask(t,s){return Y(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:s})})}archiveTask(t,s,a=!1){return Y(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:s,includeSubtasks:a})})}archiveTasksBatch(t,s){return Y("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:s})})}cancelTask(t,s,a){return Y(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:s,cleanupWorktree:a})})}forceWake(t,s){return Y(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:s})})}getTimeline(t){return Y(`/api/analytics/timeline${pt(t)}`)}inspectCommits(t){return Y(`/api/tasks/${t}/commits`)}sendMessage(t,s,a){return Y(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:s})})}ackMessages(t){return Y(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}createTag(t){return Y("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,s){return Y(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteTag(t,s){return Y(`/api/tags/${t}?policy=${encodeURIComponent(s)}`,{method:"DELETE"})}saveModel(t,s,a,r){return Y("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:s,displayName:a,description:r})})}deleteModel(t,s){return Y(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(s)}`,{method:"DELETE"})}updateRuntime(t,s,a,r,i){return Y("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:s,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i})})}listOrphanWorktrees(){return Y("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,s){return Y("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:s})})}createSchedule(t){return Y("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,s){return Y(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(s)})}deleteSchedule(t){return Y(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,s){return Y(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:s})})}triggerScheduleNow(t){return Y(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return Y(`/api/schedules/${t}/clear-warning`,{method:"POST"})}};jt(new Ge);})();
