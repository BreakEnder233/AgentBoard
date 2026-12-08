(()=>{function Ae(e){let t=e?.config?.defaultAdapter?.trim();if(t)return t;let n=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(n)return n;let s=e?.adapters?.[0]?.name?.trim();return s||"antigravity"}var St=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],ve={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},je={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},jt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Le(e){return e?e.slice(0,10):""}function ke(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ct(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let r=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${r}-${o} ${s}:${i}`}function Pt(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${r}:${o}`}function xe(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),r=n%60;return r>0?`${i}h ${r}m`:`${i}h`}function Me(e){return e==null||!Number.isFinite(e)?"":xe(Math.max(0,e)/1e3)}function ut(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${xe(t)}`}var Ut=4500,wn=1e4;function In(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function k(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??In(e),i=t?.durationMs??(s?wn:Ut);n._duration=i;let r=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{r(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ut)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,r()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",s),n.innerHTML=`<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{r(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function _e(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){k(e);return}navigator.clipboard.writeText(e).then(()=>k(`${t}\uFF1A${e}`)).catch(()=>k(e))}function He(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let d=o.parentId&&n.has(o.parentId)?o.parentId:null,y=t.get(d)||[];y.push(o),t.set(d,y)}for(let o of t.values())o.sort((d,y)=>d.sortOrder-y.sortOrder||d.id-y.id);let s=[],i=new Set,r=(o,d,y)=>{let $=t.get(o)||[];for(let T of $){if(i.has(T.id))continue;i.add(T.id);let h=y?`${y} / ${T.name}`:T.name;s.push({tag:T,depth:d,fullPath:h}),r(T.id,d+1,h)}};return r(null,0,""),s}function Mt(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date;if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function Oe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let s=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),y=document.getElementById("confirmModalCloseBtn");return!s||!i||!r||!o||!d||!y?Promise.resolve(!1):(i.textContent=t,r.textContent=e,o.textContent=n,s.classList.remove("hidden"),new Promise($=>{let T=!1,h=u=>{T||(T=!0,s.classList.add("hidden"),o.onclick=null,d.onclick=null,y.onclick=null,s.onclick=null,window.removeEventListener("keydown",I,!0),$(u))},I=u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),h(!1))};o.onclick=()=>h(!0),d.onclick=()=>h(!1),y.onclick=()=>h(!1),s.onclick=u=>{u.target===s&&h(!1)},window.addEventListener("keydown",I,!0),o.focus()}))}function et(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var qe=40;function _t(e,t){let n=document.getElementById("archiveDrawer"),s=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),r=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),d=document.getElementById("archivePrevBtn"),y=document.getElementById("archiveNextBtn"),$=document.getElementById("archivePageInfo"),T=0,h=0,I="",u,v=!1,b=()=>!n.classList.contains("hidden");async function f(){if(!v){v=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let A=await e.listArchivedTasks({search:I.trim()||void 0,limit:qe,offset:T});h=A.totalCount,s.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${h} \u6761\uFF09`,B(A.tasks)}catch(A){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${a(A.message)}</div>`}finally{v=!1}}}function B(A){let M=h===0?0:T+1,w=Math.min(h,T+A.length);r.textContent=h>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${M}\u2013${w} \u6761\uFF0C\u5171 ${h} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:I.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let E=Math.max(1,Math.ceil(h/qe)),j=Math.floor(T/qe)+1;if($.textContent=`\u7B2C ${j} / ${E} \u9875`,d.disabled=T<=0,y.disabled=T+qe>=h,A.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=A.map(c=>`
      <div class="archive-row" data-archive-open="${c.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${c.id}</span>
            <span class="status-badge st-${a(c.status)}">${a(ve[c.status]||c.status)}</span>
            <span class="archive-row-title" title="${a(c.title)}">${a(c.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${a(ke(c.archivedAtUtc||c.updatedAtUtc))}</span>
            ${c.mergedCommitHash?`<span class="tag tag-hash">${a(Le(c.mergedCommitHash))}</span>`:""}
            ${c.deliveredBranchHash&&!c.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${a(Le(c.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${c.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(c=>{c.onclick=()=>t.onSelectTask(Number(c.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(c=>{c.onclick=N=>{N.stopPropagation();let m=Number(c.dataset.unarchiveId);(async()=>{try{let g=await e.archiveTask(m,!1,!1);k(g.message||`\u5DE5\u5355 #${m} \u5DF2\u53D6\u6D88\u5F52\u6863`),await f(),await t.onBoardChanged()}catch(g){k(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${g.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{f()},n.addEventListener("click",A=>{A.target===n&&n.classList.add("hidden")}),d.onclick=()=>{T<=0||(T=Math.max(0,T-qe),f())},y.onclick=()=>{T+qe>=h||(T+=qe,f())},i.oninput=()=>{I=i.value,T=0,window.clearTimeout(u),u=window.setTimeout(()=>{f()},260)},{open:()=>{T=0,n.classList.remove("hidden"),f()},close:()=>{n.classList.add("hidden")},isOpen:b,refreshIfOpen:()=>{b()&&f()}}}function Qt(e,t){return t.priority-e.priority||e.id-t.id}function mt(e,t){if(e.length<=1)return{nodes:e.map(c=>({task:c,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(c.dependencyIds||[]).filter(N=>N!==c.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(c=>c.id)),s=new Map(e.map(c=>[c.id,c])),i=new Map,r=new Map,o=new Map,d=new Map,y=new Map;for(let c of e)i.set(c.id,[]),r.set(c.id,[]),o.set(c.id,[]),d.set(c.id,0),y.set(c.id,[]);let $=new Map,T=(c,N)=>{let m=$.get(c);if(m)return m;if(N.has(c))return new Set;N.add(c);let g=new Set,C=t?.get(c);if(C)for(let O of C.dependencyIds||[])if(n.has(O))g.add(O);else for(let ee of T(O,N))g.add(ee);return N.delete(c),$.set(c,g),g},h=!1;for(let c of e){let N=new Set,m=i.get(c.id),g=r.get(c.id),C=o.get(c.id);for(let O of c.dependencyIds||[])if(O!==c.id){if(n.has(O))m.includes(O)||m.push(O),N.add(O);else if(C.includes(O)||C.push(O),t){let ee=T(O,new Set);for(let oe of ee)oe!==c.id&&!m.includes(oe)&&!g.includes(oe)&&(g.push(oe),N.add(oe))}}for(let O of N)h=!0,y.get(O).push(c.id),d.set(c.id,(d.get(c.id)||0)+1)}let I=new Map,u=[];for(let c of e)I.set(c.id,0),(d.get(c.id)||0)===0&&u.push(c);let v=()=>{u.sort((c,N)=>(I.get(c.id)||0)-(I.get(N.id)||0)||Qt(c,N))};v();let b=[];for(;u.length>0;){let c=u.shift();b.push(c.id);let N=I.get(c.id)||0,m=!1;for(let g of y.get(c.id)||[]){let C=Math.max(I.get(g)||0,N+1);I.set(g,C);let O=(d.get(g)||0)-1;d.set(g,O),O===0&&(u.push(s.get(g)),m=!0)}m&&v()}let f=new Set(b),B=b.reduce((c,N)=>Math.max(c,I.get(N)||0),0),A=e.filter(c=>!f.has(c.id)),M=A.length>0;M&&A.sort((c,N)=>(d.get(c.id)||0)-(d.get(N.id)||0)||Qt(c,N));let w=[];for(let c of b)w.push({task:s.get(c),waveIndex:I.get(c)||0,inSiblingDeps:i.get(c)||[],indirectSiblingDeps:r.get(c)||[],externalDeps:o.get(c)||[],inCycle:!1});let E=b.length>0?B+1:0;for(let c of A)w.push({task:c,waveIndex:E,inSiblingDeps:i.get(c.id)||[],indirectSiblingDeps:r.get(c.id)||[],externalDeps:o.get(c.id)||[],inCycle:!0});let j=w.length>0?Math.max(...w.map(c=>c.waveIndex))+1:0;return{nodes:w,waveCount:j,hasInternalDeps:h,hasCycle:M}}var En=25*1024*1024;function tt(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Jt(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function zt(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=Bn(e.type,t),r=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${r}_${s}${i}`,{type:e.type||"application/octet-stream"})}function Bn(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function pt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(zt(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(zt(s))}return t}function Cn(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function nt(e,t,n){let s=[],i=n?.maxCount??50,r=n?.currentCount??0;for(let o of e){if(r>=i){k(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(o.size<=0){k(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${o.name}`,{isError:!0});continue}if(o.size>En){k(`\u6587\u4EF6 ${o.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let d=await t.uploadAttachment(o,{taskId:n?.taskId});s.push(d),r++}return s}function xt(e,t,n){if(!e||e.length===0)return"";let s=e.filter($=>$.isImage),i=e.filter($=>!$.isImage),r=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",d=s.length>0?`
      <div class="att-image-grid ${o}">
        ${s.map($=>{let T=t.getCachedAttachmentPreviewUrl($),h=T?`src="${a(T)}"`:"";return`
            <div class="att-img-card" data-att-id="${a($.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a($.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${a($.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a($.id)}" ${h} alt="${a($.fileName)}" loading="lazy" />
                ${T?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a($.fileName)} (${tt($.sizeBytes)})">${a($.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a($.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B\u4F1A\u8BDD read_file \u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a($.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${r?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a($.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",y=i.length>0?`
      <div class="att-file-list">
        ${i.map($=>`
          <div class="att-file-row" data-att-id="${a($.id)}">
            <span class="att-file-icon">${Jt($)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a($.fileName)}">${a($.fileName)}</span>
              <span class="att-size">${tt($.sizeBytes)} \xB7 ${a($.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a($.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${a($.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${r?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a($.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${y}</div>`}function gt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${Jt(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${tt(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${i}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${tt(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function An(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let r=i.dataset.attImgId;if(!r)return;let o=s.get(r);if(!o||!o.isImage)return;let d=n.getCachedAttachmentPreviewUrl(o);if(d){i.getAttribute("src")!==d&&(i.src=d),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(y=>{i.src=y,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let y=i.parentElement?.querySelector(".att-img-loading");y&&(y.textContent="\u9884\u89C8\u5931\u8D25")}))})}function Qe(e,t,n,s){let i=new Map(t.map(r=>[r.id,r]));An(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let d=i.get(r.dataset.attPreview||"");d&&(d.isImage?Ln(d,n):n.downloadAttachment(d).catch(y=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${y.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let d=i.get(r.dataset.attCopyPath||"");d&&_e(d.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let d=i.get(r.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(y=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${y.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let d=i.get(r.dataset.attDelete||"");d&&Promise.resolve(s.onDelete(d)).catch(y=>k(`\u5220\u9664\u5931\u8D25\uFF1A${y.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let d=i.get(r.dataset.attRemovePending||"");d&&Promise.resolve(s.onRemovePending(d)).catch(y=>k(`\u79FB\u9664\u5931\u8D25\uFF1A${y.message}`))}})}var Vt=!1;function Ln(e,t){let n=document.getElementById("imageLightbox"),s=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),o=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),y=document.getElementById("closeLightboxBtn");if(!n||!s||!i||!r)return;i.textContent=`${e.fileName} (${tt(e.sizeBytes)})`,r.textContent=e.storagePath,s.alt=e.fileName;let $=t.getCachedAttachmentPreviewUrl(e);$?s.src=$:(s.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(h=>{s.src=h}).catch(h=>{k(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${h.message}`)}));let T=()=>{n.classList.add("hidden")};y&&(y.onclick=T),n.onclick=h=>{h.target===n&&T()},o&&(o.onclick=()=>_e(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(h=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${h.message}`))}),Vt||(Vt=!0,window.addEventListener("keydown",h=>{h.key==="Escape"&&!n.classList.contains("hidden")&&T()})),n.classList.remove("hidden")}function ze(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=Cn(s.dataTransfer);i.length>0&&t(i)}}function Ve(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?s++:i++;let r=e.length-n,o=r>0?Math.round(t*1e3/r)/10:0;return{totalCount:e.length,effectiveTotalCount:r,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:o}}function Je(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,r=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let d=o.join(" \xB7 "),y=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",$=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${a(d)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${r}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a($)} \xB7 ${n}%</span>
        ${y}
      </span>
    `;if(t==="detail"){let T=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&T.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&T.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&T.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(d)}">
        <div class="subtask-progress-head">
          <span>${T.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${r}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(d)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${a($)} ${y}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${r}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Kt(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Gt(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Yt(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Xt(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,r=1/n*100,d=t.find($=>$.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let $=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),T=Math.min(.95,Math.max(.08,$/d));return{pct:Math.min(97,Math.max(5,Math.round(i+r*T))),basePct:i,spanPct:r,currentStepEstMs:d}}let y=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(y/n*100))),basePct:i,spanPct:r,currentStepEstMs:d}}function st(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return xe(Math.max(0,(s-n)/1e3))}function Hn(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${Me(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Me(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(i)}</span>`}).join("")}
    </div>
  `}function ft(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),r=Array.from({length:s},(T,h)=>`<span class="merge-stage-seg ${h+1<i?"is-done":h+1===i?"is-active":""}"></span>`).join(""),o=st(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",y=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${a(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",$=n&&n.status==="Running"?at(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${a(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(d)}">${a(o)}${a(d)}</span>
        </div>
        <div class="merge-stage-segs">${r}</div>
        ${y}
      </div>
      ${$}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Me(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function at(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Yt(e);if(e.status==="Running"){let r=Xt(e),o=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),y=o>0?`${d}/${o}`:"\u6267\u884C\u4E2D",T=e.plannedSteps?.find(f=>f.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,h=e.startedAtUtc||"",I=e.estimatedTotalMs||0,u=st(h),v=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",b=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${i} ${y}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||T}`)}">
        <div class="test-progress-head">
          <span>${a(i)} \xB7 <strong>${a(T)}</strong> (${a(y)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(h)}"
            data-live-est-ms="${I>0?I:""}">${a(u)}${a(v)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${b}"
            style="width:${r.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||h)}"
            data-live-bar-est-ms="${r.currentStepEstMs}"
            data-live-bar-base-pct="${r.basePct.toFixed(1)}"
            data-live-bar-span-pct="${r.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Hn(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let r=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Me(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${i}\u6392\u961F ${r}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${a(i)}\u6392\u961F <strong>${a(r)}</strong></span>
          <span class="test-progress-meta">${a(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let r=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=st(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${a(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${a(i)}\u901A\u8FC7${a(r)}</span>
          <span class="test-progress-meta">${o?a(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${a(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${a(i)}\u5931\u8D25</span>
          <span class="test-progress-meta">${a(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${a(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Zt(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(d,y)=>`<span class="merge-stage-seg ${y+1<s?"is-done":y+1===s?"is-active":""}"></span>`).join(""),r=st(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${s}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(o)}">${a(r)}${a(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${a(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${a(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${i}</div>
          ${e.detailNote?`<div class="text-muted">${a(e.detailNote)}</div>`:""}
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Me(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function en(e){if(!e)return"";let t=Yt(e),n=Xt(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,r=st(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",y=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,$=y?`
      <div class="test-step-list">
        ${y.map(h=>{let I=h.status==="Succeeded"?"is-pass":h.status==="Running"?"is-run":h.status==="Failed"?"is-fail":"is-pending",u=h.status==="Succeeded"?"\u2713":h.status==="Running"?"\u27F3":h.status==="Failed"?"\u2715":"\u25CB",v="";if(h.actualDurationMs)v=`${(h.actualDurationMs/1e3).toFixed(1)}s${h.exitCode!==null&&h.exitCode!==void 0&&h.exitCode!==0?` \xB7 exit=${h.exitCode}`:""}`;else if(h.status==="Running"){let b=h.estimatedDurationMs?` / \u9884\u8BA1 ~${Me(h.estimatedDurationMs)}`:"";v=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(b)}">\u8FDB\u884C\u4E2D${a(b)}</span>`}else h.estimatedDurationMs?v=`\u9884\u8BA1 ~${Me(h.estimatedDurationMs)}`:v=h.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${I}" title="${a(h.command)}">
              <span>${u} [${h.index}] <strong>${a(h.shortLabel)}</strong> <span class="text-faint mono">${a(h.command)}</span></span>
              <span class="test-progress-meta">${v}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((h,I)=>`
            <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
              <span>${h.succeeded?"\u2713":"\u2715"} [${I+1}] ${a(h.command)}</span>
              <span class="test-progress-meta">exit=${h.exitCode} \xB7 ${(h.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",T=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Me(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}\u8FDB\u5EA6\uFF08${a(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${r?` \xB7 ${a(r)}`:""}${a(T)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${a(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${a(e.filter)}</code>`:""}${s>0?` \xB7 \u6B65\u9AA4 ${i}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${d}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${a(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${a(e.logFilePath)}</div>`:""}
        ${$}
      </div>
    </div>
  `}var wt=null,nn=new Map,vt=new Set,ht=new Map,Ne=0;function sn(){wt=null,Ne=0}function an(e,t,n,s){let{detail:i,sessionOpenHint:r}=e,o=i.task,d=document.getElementById("detailBody"),y=document.getElementById("detailId");y.textContent=`#${o.id}`,y.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,y.onclick=()=>_e(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let $=document.getElementById("detailStatus");if($.textContent=ve[o.status]||o.status,$.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(wt===o.id&&!!d.querySelector("#detailSlotTop"))){wt=o.id,d.innerHTML=`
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
        <div id="msgComposerWrap" class="msg-composer-wrap">
          <div id="msgPendingAtts" class="att-pending-strip hidden"></div>
          <form id="sendMsgForm" class="msg-form">
            <select id="msgKind" class="inline-select">
              <option value="Instruction">\u7D27\u6025\u6307\u4EE4\uFF08\u5408\u5165\u524D\u62E6\u622A\u63D0\u9192\uFF09</option>
              <option value="Question">\u63D0\u95EE\u786E\u8BA4</option>
              <option value="Reply">\u56DE\u590D\u8BF4\u660E</option>
              <option value="Notice">\u666E\u901A\u63D0\u9192</option>
            </select>
            <input id="msgContent" type="text" placeholder="\u53D1\u9001\u6D88\u606F\u3001Ctrl+V \u7C98\u8D34\u53C2\u8003\u56FE\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904..." />
            <button type="button" class="btn btn-sm" id="msgAddImgBtn" title="\u6DFB\u52A0\u53C2\u8003\u56FE / \u56FE\u7247">\u{1F5BC}</button>
            <button type="button" class="btn btn-sm" id="msgAddFileBtn" title="\u6DFB\u52A0\u6587\u4EF6\u9644\u4EF6">\u{1F4CE}</button>
            <input id="msgAttImageInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="msgAttFileInput" type="file" multiple class="hidden" />
            <button type="submit" class="btn btn-primary btn-sm" id="msgSendBtn">\u53D1\u9001</button>
          </form>
        </div>
      </div>
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotCancel"></div>
      <div id="detailSlotEvents"></div>
    `;let v=nn.get(o.id);if(v){let b=document.getElementById("commitInspectArea");b&&(b.innerHTML=rn(v))}Dn(o.id,t,n)}let h=d.scrollTop,I=document.getElementById("detailMsgList"),u=I.scrollTop;on(e,t,n,s,r),d.scrollTop=h,I.scrollTop=u,document.getElementById("detailDrawer").classList.remove("hidden")}function on(e,t,n,s,i){let{detail:r,liveSessionState:o,waiterConnected:d,collabWaiterConnected:y,mergeWaiterConnected:$,pendingMergeRetry:T,isStaleSession:h,sessionActivity:I}=e,u=r.task,v=[];if(["Done","Cancelled"].includes(u.status)||v.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),u.status==="Draft"&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),u.status==="Queued"){let x=(r.prerequisites||[]).filter(q=>q.status!=="Done"&&q.status!=="Cancelled"),R=x.length>0,H=R?`\u524D\u7F6E\u4F9D\u8D56 ${x.map(q=>`#${q.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";v.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${R?"disabled":""} title="${a(H)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}u.status==="Waiting"&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),u.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(u.status)&&v.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),u.status==="PlanReady"&&v.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),u.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(u.status)&&v.push(`<button type="button" class="btn btn-sm" id="actMerge">${u.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(u.status)&&v.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let b=u.executionMode!=="ExternalSession"&&["Running","Planning"].includes(u.status)&&!u.sessionId,f=o==="NotFound";u.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(u.status)&&(h||b||f)&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(u.status==="Failed"||u.status==="Cancelled")&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),v.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let A=(r.subtasks?.length||0)>0;u.isArchived?(v.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),A&&v.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${r.subtasks.length})</button>`)):(v.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),A&&v.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${r.subtasks.length})</button>`));let M=[];u.isArchived&&M.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${ke(u.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),T&&M.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let w=s.schedules.filter(x=>x.hasOverlapWarning&&x.lastTaskId===u.id);for(let x of w)M.push(`<div class="banner banner-err">\u26A0 ${a(x.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${x.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);b?M.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):f?M.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):h&&M.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),r.unreadMessageCount>0&&!y&&M.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${r.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let E=s.activeMerge&&s.activeMerge.taskId===u.id?s.activeMerge:null,j=u.status==="MergeQueued"||E?Zt(E,s.mergeQueueEntry):"",c=en(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${v.join("")}</div>
    ${M.join("")}
    ${j}
    ${c}
  `;let N=r.tags?.length?r.tags.map(x=>`<span class="tag tag-custom" style="border-color:${a(x.color)};color:${a(x.color)};">${a(x.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',m=r.parentTask?`<button type="button" class="link-chip" data-jump-task="${r.parentTask.id}">\u2191 #${r.parentTask.id} [${a(ve[r.parentTask.status]||r.parentTask.status)}] ${a(r.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',g=u.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${u.waitingForTaskIds?.length?u.waitingForTaskIds.map(x=>`#${x}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${a(u.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${a(ut(u.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${y?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${u.waitReason?`<br/>\u539F\u56E0\uFF1A${a(u.waitReason)}`:""}
      </div>
    `:"",C=u.scheduledTaskId?s.schedules.find(x=>x.id===u.scheduledTaskId):null,O=u.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${a(C?`${C.name} (#${C.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${u.scheduledTaskId}`)}</span>
        ${u.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${a(u.scheduledIssueKey)}</span>`:""}
        ${On(C)}
      </div>
    `:"",ee=u.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${$?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",oe=Array.from(new Set([...u.sessionIds||[],...u.sessionId?[u.sessionId]:[]].filter(Boolean))),pe=oe.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${oe.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${oe.map(x=>`<code>${a(x)}</code>`).join("\u3001")}</div>`:"",ie=Rn(r.stageSpans||[]),X=r.attachments||[],ce=["Done","Cancelled"].includes(u.status),ye=X.length>0?xt(X,t,{canDelete:!ce}):`<div class="text-muted" style="font-size:12px;">${ce?"\u8BE5\u5DE5\u5355\u672A\u9644\u5E26\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6":"\u6682\u65E0\u53C2\u8003\u56FE\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u6309\u94AE\u6216\u76F4\u63A5\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\u6DFB\u52A0"}</div>`;document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${a(u.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u53C2\u8003\u56FE\u4E0E\u6587\u4EF6\u9644\u4EF6\uFF08${X.length}\uFF09</h3>
        ${ce?"":`
          <div class="action-bar">
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          </div>
        `}
      </div>
      <div id="detailTaskAttGallery">${ye}</div>
    </div>
    <div class="section">
      <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${N}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${m}</div>
        ${O}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${u.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${u.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${u.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${a(u.adapterName)} / <strong>${a(u.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${a(u.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${u.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${ee}
        ${g}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${a(u.sessionTitle||"-")}${o?` [${a(o)}]`:""}${Nn(I)}<br/>
          ${I?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${a(ke(I.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${a(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${pe}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${a(u.branchName||"-")}<br/>${a(u.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${u.mergedCommitHash?`\u4E3B\u5E72\uFF1A${a(u.mergedCommitHash)}`:u.deliveredBranchHash?`\u5206\u652F\uFF1A${a(u.deliveredBranchHash)}`:"-"}
        </div>
        ${u.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${a(u.planSummary)}${u.planDocPath?`
${a(u.planDocPath)}`:""}</div>`:""}
        ${u.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${a(u.completionSummary)}</div>`:""}
        ${u.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${a(u.lastError)}</div>`:""}
      </div>
    </div>
    ${ie}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${r.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(r.messages||[]).some(x=>!x.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let re=document.getElementById("detailMsgList"),le=[];re.innerHTML=(r.messages||[]).length>0?r.messages.map(x=>{let R=x.senderRole==="User"?"\u7528\u6237":x.fromTaskId?`\u5DE5\u5355 #${x.fromTaskId}`:x.senderRole,H=x.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':x.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',q=x.attachments||[];q.length>0&&le.push(...q);let Q=q.length>0?`<div class="msg-attachments">${xt(q,t,{canDelete:!1,compact:!0})}</div>`:"",te=x.content?`<div class="msg-body">${a(x.content)}</div>`:q.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${x.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(R)}</strong> \xB7 <span class="tag">${a(jt[x.kind]||x.kind)}</span> ${H}</span>
              <span class="text-muted">${ke(x.createdAtUtc)}</span>
            </div>
            ${te}
            ${Q}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',le.length>0&&Qe(re,le,t);let D=new Map(s.allTasksById);for(let x of r.subtasks||[])D.set(x.id,x);let ae=(r.subtasks||[]).filter(x=>!x.isArchived),S=(r.subtasks||[]).filter(x=>x.isArchived),Z=r.subtaskProgress||Ve(r.subtasks||[]),ne=Je(Z,"detail"),L=x=>{if(x.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let R=mt(x,D),H=R.hasInternalDeps&&R.waveCount>1,q=new Map;for(let U of R.nodes)q.set(U.waveIndex,(q.get(U.waveIndex)||0)+1);let Q=-1,te=[];R.hasCycle&&te.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let U of R.nodes){if(H&&U.waveIndex!==Q){Q=U.waveIndex;let W=q.get(U.waveIndex)||1,me=U.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${U.waveIndex+1} \u6279${W>1?` \xB7 \u53EF\u5E76\u884C \xD7${W}`:""}`;te.push(`<div class="wave-group-head"><span class="wave-pill">${a(me)}</span></div>`)}let Y=U.task,P=[...U.inSiblingDeps.map(W=>tn(W,D,!1)),...U.externalDeps.map(W=>tn(W,D,!0))].join("");te.push(`
        <div class="subtask-row" data-jump-task="${Y.id}">
          <span class="task-key task-key-sm">#${Y.id}</span>
          <span class="status-badge st-${a(Y.status)}">${a(ve[Y.status]||Y.status)}</span>
          <span style="flex:1;min-width:120px;">${a(Y.title)}</span>
          ${P}
          ${Y.mergedCommitHash?`<span class="tag tag-hash">${a(Le(Y.mergedCommitHash))}</span>`:""}
          ${!Y.mergedCommitHash&&Y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Le(Y.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return te.join("")},z=vt.has(u.id),G=S.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${S.length})</span>
        <span>${z?"\u25BE":"\u25B8"}</span>
      </button>
      ${z?`<div class="stack-sm">${L(S)}</div>`:""}
    `:"",_=r.prerequisites.length?r.prerequisites.map(x=>`
        <div class="subtask-row" data-jump-task="${x.taskId}">
          <span class="task-key task-key-sm">#${x.taskId}</span>
          <span class="status-badge st-${a(x.status)}">${a(ve[x.status]||x.status)}</span>
          <span>${a(x.title)}</span>
          ${x.mergedCommitHash?`<span class="tag tag-hash">${a(Le(x.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',se=r.dependents.length?r.dependents.map(x=>`<button type="button" class="link-chip" data-jump-task="${x.id}">#${x.id} ${a(x.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ae.length}${S.length>0?` \xB7 \u5DF2\u5F52\u6863 ${S.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ne}
      <div class="stack-sm">${L(ae)}</div>
      ${G}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${_}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${se}</div>
    </div>
  `;let ge=u.status!=="Done"&&u.status!=="Cancelled",be=document.getElementById("detailSlotCancel");ge&&!be.querySelector("#actCancel")?be.innerHTML=`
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
    `:ge||(be.innerHTML="");let $e=r.events.slice().reverse().map(x=>`
    <div class="event-item">
      <div class="event-time">${ke(x.createdAtUtc)} \xB7 ${a(x.kind)}</div>
      <div>${a(x.message)}</div>
      ${x.detail?`<pre class="event-detail">${a(x.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${r.events.length} \u6761\uFF09</h3>
      <div>${$e}</div>
    </div>
  `,Fn(u,i,t,n,e,s)}function tn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${r}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${ve[s.status]||s.status}] ${s.title}`)}">${o} #${s.id}</span>`}function Rn(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let d=new Date(o.startedAtUtc).getTime(),y=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(y-d)/1e3)}}),s=n.reduce((o,d)=>o+d.sec,0)||1,i=n.map(({span:o,sec:d})=>{let y=d/s*100,$=je[o.status]||"#64748b",T=`${ve[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${xe(d)}`;return`<div style="width:${y.toFixed(2)}%;background:${$};height:100%;" title="${a(T)}"></div>`}).join(""),r=n.map(({span:o,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${je[o.status]||"#64748b"};margin-right:5px;"></i>${a(ve[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${ke(o.startedAtUtc)} \u2192 ${o.endedAtUtc?ke(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${xe(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${xe(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${r}</div>
    </div>
  `}function rn(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${a(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(s.shortHash)}</span>
          <span>${a(s.subject)}</span>
          <span class="text-muted">${a(s.author)} \xB7 ${ke(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${a(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function Dn(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let b=document.getElementById("commitInspectArea");b.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let f=await t.inspectCommits(e);nn.set(e,f),b.innerHTML=rn(f)}catch(f){b.innerHTML=`<div class="banner banner-err">${a(f.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),r=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),y=document.getElementById("msgAddImgBtn"),$=document.getElementById("msgAddFileBtn"),T=document.getElementById("msgAttImageInput"),h=document.getElementById("msgAttFileInput"),I=()=>ht.get(e)||[],u=()=>{if(!o)return;let b=I();o.classList.toggle("hidden",b.length===0&&Ne===0);let f=Ne>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Ne} \u4E2A\u9644\u4EF6...</span>`:"";o.innerHTML=gt(b,t)+f,Qe(o,b,t,{onRemovePending:async B=>{let A=I().filter(M=>M.id!==B.id);ht.set(e,A),u(),await t.deleteAttachment(B.id).catch(()=>{})}})},v=async b=>{if(b.length!==0){Ne+=b.length,u();try{let f=I(),B=await nt(b,t,{maxCount:10,currentCount:f.length});B.length>0&&(ht.set(e,[...f,...B]),k(`\u5DF2\u9644\u52A0 ${B.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(f){k(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${f.message}`)}finally{Ne=Math.max(0,Ne-b.length),u()}}};u(),y&&T&&(y.onclick=()=>{T.value="",T.click()},T.onchange=()=>{let b=T.files?Array.from(T.files):[];b.length>0&&v(b)}),$&&h&&($.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let b=h.files?Array.from(h.files):[];b.length>0&&v(b)}),r&&ze(r,b=>{v(b)}),d&&d.addEventListener("paste",b=>{let f=pt(b.clipboardData);f.length>0&&(b.preventDefault(),v(f))}),i&&(i.onsubmit=b=>{b.preventDefault(),(async()=>{try{if(Ne>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let f=document.getElementById("msgKind").value,B=document.getElementById("msgContent"),A=B.value.trim(),M=I();if(!A&&M.length===0){k("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,A,f,M.map(w=>w.id)),B.value="",ht.delete(e),u(),k(M.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${M.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(f){k(`\u53D1\u9001\u5931\u8D25\uFF1A${f.message}`)}})()})}function Fn(e,t,n,s,i,r){let o=(b,f)=>{let B=document.getElementById(b);B&&(B.onclick=()=>{f().catch(A=>k(A.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let y=document.getElementById("detailTaskAttSection"),$=document.getElementById("detailTaskAttGallery"),T=i.detail.attachments||[];if($&&T.length>0&&Qe($,T,n,{onDelete:async b=>{await n.deleteAttachment(b.id),k(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${b.fileName}`),await s.onRefresh()}}),!["Done","Cancelled"].includes(e.status)&&y){let b=async w=>{if(w.length!==0)try{let E=await nt(w,n,{taskId:e.id,maxCount:50,currentCount:T.length});E.length>0&&(k(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${E.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(E){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${E.message}`)}};ze(y,w=>{b(w)});let f=document.getElementById("detailAddImgBtn"),B=document.getElementById("detailAddFileBtn"),A=document.getElementById("detailAttImgInput"),M=document.getElementById("detailAttFileInput");f&&A&&(f.onclick=()=>{A.value="",A.click()},A.onchange=()=>{let w=A.files?Array.from(A.files):[];w.length>0&&b(w)}),B&&M&&(B.onclick=()=>{M.value="",M.click()},M.onchange=()=>{let w=M.files?Array.from(M.files):[];w.length>0&&b(w)})}let I=document.getElementById("actCreateSub");I&&(I.onclick=()=>s.onCreateSubtask(e.id));let u=document.getElementById("copySessionBtn");u&&(u.onclick=()=>_e(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let v=document.getElementById("toggleArchivedSubsBtn");v&&(v.onclick=()=>{vt.has(e.id)?vt.delete(e.id):vt.add(e.id),on(i,n,s,r,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(b=>{b.onclick=()=>s.onSelectTask(Number(b.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(b=>{b.onclick=f=>{f.stopPropagation(),s.onSelectTask(Number(b.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),o("actApprove",async()=>{await n.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),o("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),o("actRetry",async()=>{await n.retryTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),o("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),o("actArchive",async()=>{let b=await n.archiveTask(e.id,!0,!1);k(b.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),o("actArchiveTree",async()=>{let b=await n.archiveTask(e.id,!0,!0);k(b.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),o("actUnarchive",async()=>{let b=await n.archiveTask(e.id,!1,!1);k(b.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),o("actUnarchiveTree",async()=>{let b=await n.archiveTask(e.id,!1,!0);k(b.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),o("actCancel",async()=>{let b=document.getElementById("cancelPolicy").value,f=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,b,f),k(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function Nn(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function On(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=et(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${ke(e.lastPrecheckAtUtc)}`:"",r=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${a(s.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${a(i||"\uFF1A-")}</span>
      </div>
      ${r}
    </div>
  `}var ln=null;function dn(){ln===null&&(ln=window.setInterval(yt,1e3))}function yt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),r=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let y=d/1e3,$=Math.max(0,y-i);i>y*1.5?(t.classList.add("is-overtime"),t.textContent=`${r}${xe(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${xe(y)})${o}`):$>=2?(t.classList.remove("is-overtime"),t.textContent=`${r}${xe(i)} \xB7 \u7EA6\u5269 ${xe($)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${r}${xe(i)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${r}${xe(i)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),r=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||r<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let d=Math.min(.95,Math.max(.08,(e-o)/s)),y=Math.min(97,Math.max(4,Math.round(i+r*d)));t.style.width=`${y}%`})}function cn(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),r=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),d=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),T=document.getElementById("scanWorktreesBtn"),h=document.getElementById("cleanAllWorktreesBtn"),I=document.getElementById("cleanDeleteBranches"),u=null,v=[],b=()=>{if(!u)return;let A=s.value||Ae(u),M=u.modelsByAdapter?.[A]||[];i.innerHTML=M.length>0?M.map(w=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(w.displayName)}</strong>
              <span class="tag mono">${a(w.modelId)}</span>
              <span class="tag">${a(w.source)}</span>
              ${w.description?`<span class="task-id">${a(w.description)}</span>`:""}
            </div>
            ${w.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(w.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(w=>{w.onclick=()=>{let E=w.dataset.delModel;(async()=>{try{await e.deleteModel(A,E),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${E}`),await t()}catch(j){k(`\u5220\u9664\u5931\u8D25\uFF1A${j.message}`)}})()}})},f=()=>{if(v.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=v.map((A,M)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(A.worktreePath)}</div>
          <div class="task-id">${a(A.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${a(A.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${M}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(A=>{A.onclick=()=>{let M=v[Number(A.dataset.cleanIdx)];M&&(async()=>{try{let w=await e.cleanupOrphanWorktrees([M.worktreePath],I.checked);k(`\u5DF2\u6E05\u7406 ${w.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await B()}catch(w){k(`\u6E05\u7406\u5931\u8D25\uFF1A${w.message}`)}})()}})},B=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{v=await e.listOrphanWorktrees(),f()}catch(A){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${a(A.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),s.onchange=b,T.onclick=()=>{B()},h.onclick=()=>{(async()=>{try{let A=await e.cleanupOrphanWorktrees([],I.checked);k(`\u5171\u6E05\u7406 ${A.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await B()}catch(A){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${A.message}`)}})()},r.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let M=s.value||Ae(u);await e.saveModel(M,o.value.trim(),d.value.trim(),y.value.trim()),r.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(M){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${M.message}`)}})()}),{open(A){u=A;let M=Ae(A);s.innerHTML=A.adapters.map(w=>`<option value="${a(w.name)}" ${w.name===M?"selected":""}>${a(w.displayName||w.name)}</option>`).join(""),b(),n.classList.remove("hidden"),B()},refresh(A){u=A,n.classList.contains("hidden")||b()}}}var qn=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Re=null,Ke=!1,De=null,Ge=!1;function Wn(e){let t=[...new Set(e)].sort((r,o)=>r-o),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(r=>t.includes(r)).map(r=>i[r]).join("\u3001")}function Un(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function we(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",r=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${r}`);let o=Re&&e.presets.find(m=>m.id===Re)||null,d=De&&e.rules.find(m=>m.id===De)||null,y=e.presets.length>0?e.presets.map(m=>{let g=e.activePresetId===m.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${g?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(m.name)}</strong>
                ${g?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${m.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(m.description)}</div>`:""}
              <div class="card-meta">${Un(m)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(m.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',$=new Map(e.presets.map(m=>[m.id,m])),T=e.rules.length>0?e.rules.map(m=>{let g=$.get(m.presetId),C=m.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":m.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${m.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(C)}</span>
                <span class="tag">${a(Wn(m.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${a(g?g.name:m.presetId)}</strong>
                ${m.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(m.name||"")}${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${ke(m.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(m.id)}" data-next-enabled="${m.enabled?"0":"1"}">${m.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',h=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(m=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${m.triggerSource==="schedule"?"tag-branch":""}">${m.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${a(m.presetName)}</strong>
            <span class="text-muted"> \xB7 ${a(m.summary)}</span>
            ${m.errorMessage?`<div style="color:var(--danger);font-size:11px;margin-top:2px;">\u26A0 ${a(m.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${ke(m.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',I=o?.dispatchPaused===!0?"pause":o?.dispatchPaused===!1?"resume":"keep",u=Ke?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${o?`\u7F16\u8F91\u9884\u8BBE\uFF1A${a(o.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${a(o?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
        </label>
        <label class="field">
          <span>\u6D3E\u53D1\u5DE5\u5355\u52A8\u4F5C</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${I==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${I==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${I==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
        <input id="perfPresetDesc" type="text" value="${a(o?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",v=d?.daysOfWeek||[1,2,3,4,5],b=Ge?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${d?`\u7F16\u8F91\u89C4\u5219\uFF1A${a(d.name||d.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${a(d?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(m=>`<option value="${a(m.id)}" ${d?.presetId===m.id?"selected":""}>${a(m.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${a(d?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${qn.map(m=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${m.value}" ${v.includes(m.value)?"checked":""} />
              <span>${m.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${d?.notifyOnTrigger??!0?"checked":""} />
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
        <span class="tag">\u5F53\u524D\u6700\u5927 CPU\uFF1A${a(i)}</span>
        ${e.nextTrigger?`<span class="tag tag-branch">\u4E0B\u6B21\uFF1A${a(e.nextTrigger.displayText)} \xB7 ${a(e.nextTrigger.presetName)}</span>`:""}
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
      ${y}
      ${u}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${T}
      ${b}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${h}
    </div>
  `;let f=n.querySelector("#perfPlanGlobalEnabled");f&&(f.onchange=()=>{t.onSetEnabled(f.checked).then(m=>{t.onShowToast(m.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),we(m,t)}).catch(m=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${m.message}`))});let B=n.querySelector("#perfApplyTemplateBtn");B&&(B.onclick=async()=>{let m=e.presets.length>0||e.rules.length>0,g=!1;if(m){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;g=!1}try{let C=await t.onApplyTemplate(g);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),we(C,t)}catch(C){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${C.message}`)}});let A=n.querySelector("#perfAddPresetBtn");A&&(A.onclick=()=>{Re=null,Ke=!0,we(e,t)});let M=n.querySelector("#perfCancelPresetFormBtn");M&&(M.onclick=()=>{Re=null,Ke=!1,we(e,t)});let w=n.querySelector("#perfPresetForm");w&&(w.onsubmit=async m=>{m.preventDefault();let g=(n.querySelector("#perfPresetName")?.value||"").trim(),C=(n.querySelector("#perfPresetDesc")?.value||"").trim(),O=n.querySelector("#perfPresetDispatch")?.value||"keep",ee=(n.querySelector("#perfPresetCpu")?.value||"").trim(),oe=(n.querySelector("#perfPresetCores")?.value||"").trim(),pe=(n.querySelector("#perfPresetConc")?.value||"").trim(),ie=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),X={id:Re||"",name:g,description:C,dispatchPaused:O==="pause"?!0:O==="resume"?!1:null,maxCpuPerformancePercent:ee!==""?Number(ee):null,testMaxCpuCores:oe!==""?Number(oe):null,maxConcurrency:pe!==""?Number(pe):null,maxConcurrentTestRuns:ie!==""?Number(ie):null};try{let ce=await t.onSavePreset(X);Re=null,Ke=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${g}\u300D`),we(ce,t)}catch(ce){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ce.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(m=>{m.onclick=async()=>{let g=m.dataset.presetId||"";m.disabled=!0;try{let C=await t.onApplyPreset(g,!1);t.onShowToast(C.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${C.record.presetName}\u300D\uFF1A${C.record.summary}`:`\u9884\u8BBE\u300C${C.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${C.record.errorMessage||C.record.summary}`),we(C.snapshot,t)}catch(C){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${C.message}`)}finally{m.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(m=>{m.onclick=()=>{Re=m.dataset.presetId||null,Ke=!0,we(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(m=>{m.onclick=async()=>{let g=m.dataset.presetId||"",C=e.presets.find(ee=>ee.id===g);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${C?.name||g}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let ee=await t.onDeletePreset(g);Re===g&&(Re=null,Ke=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),we(ee,t)}catch(ee){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${ee.message}`)}}});let E=n.querySelector("#perfAddRuleBtn");E&&(E.onclick=()=>{De=null,Ge=!0,we(e,t)});let j=n.querySelector("#perfCancelRuleFormBtn");j&&(j.onclick=()=>{De=null,Ge=!1,we(e,t)});let c=m=>{n.querySelectorAll(".perf-rule-day-cb").forEach(g=>{g.checked=m.includes(Number(g.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>c([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>c([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>c([0,6]));let N=n.querySelector("#perfRuleForm");N&&(N.onsubmit=async m=>{m.preventDefault();let g=(n.querySelector("#perfRuleTime")?.value||"").trim(),C=n.querySelector("#perfRulePreset")?.value||"",O=(n.querySelector("#perfRuleName")?.value||"").trim(),ee=n.querySelector("#perfRuleNotify")?.checked??!0,oe=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(pe=>pe.checked).map(pe=>Number(pe.value));try{let pe=await t.onSaveRule({id:De||"",name:O,enabled:d?.enabled??!0,presetId:C,daysOfWeek:oe,timeOfDay:g,notifyOnTrigger:ee});De=null,Ge=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),we(pe,t)}catch(pe){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${pe.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(m=>{m.onclick=async()=>{let g=m.dataset.ruleId||"",C=m.dataset.nextEnabled==="1";try{let O=await t.onToggleRule(g,C);t.onShowToast(C?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),we(O,t)}catch(O){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${O.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(m=>{m.onclick=()=>{De=m.dataset.ruleId||null,Ge=!0,we(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(m=>{m.onclick=async()=>{let g=m.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let O=await t.onDeleteRule(g);De===g&&(De=null,Ge=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),we(O,t)}catch(O){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}}})}function un(e){let t=e.filter(s=>s.name!=="antigravity");return t.length===0?"":`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${t.map(s=>{let i=s.displayName?.trim()||s.name,r=!!s.capabilities?.supportsLiveProbe,o=!!s.capabilities?.supportsDynamicModelSync,d=s.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${a(s.transportKind)}</span>`:"",y=r||o?`<div style="display:flex;gap:4px;flex-shrink:0;">
           ${r?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(s.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${a(i)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${o?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(s.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${a(i)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${s.isAvailable?"tag-hash":"tag-warn"}" title="${a(s.statusSummary)}">
              ${a(i)}: ${s.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${d}
          </div>
          ${y}
        </div>
        ${s.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(s.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function mn(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function jn(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot.repositoryRoot?.trim()??"";if(!n)return"Tools/AgentBoard/SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function _n(e){return`pwsh -File "${e}"`}function Qn(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function pn(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let s=e.offsetWidth||320,i=n.right-s;i>=10&&i+s<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function It(e,t,n){let s=t.mergeQueue,i=t.testQueue,r=s?.active,o=s?.queued||[],d=i?.running||[],y=i?.queued||[],$=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,T=r?d.find(B=>B.taskId===r.taskId&&B.kind==="MergeVerify"):void 0,h=r?`<div class="queue-entry" data-pop-task="${r.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${r.taskId}</span> <strong>${a(r.taskTitle)}</strong></span>
         </div>
         ${ft(r,void 0,T)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',I=o.length>0?o.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${B.queuePosition}</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${a(B.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${B.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${B.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${B.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Me(B.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${B.priority}</span>
          </div>
        </div>
      `).join(""):"",u=d.length>0?d.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${B.taskId}</span> <strong>${a(B.taskTitle)}</strong></span>
          </div>
          ${at(B,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',v=y.length>0?y.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${B.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${a(B.taskTitle)}</span>
            <span class="test-progress-meta">${B.estimatedRemainingMs?`\u7EA6\u7B49 ~${Me(B.estimatedRemainingMs)}`:a(B.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",b=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${d.length}/${$}</span>
    </div>
    ${b}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(r?1:0)+o.length}</span>
        </div>
        ${h}
        ${I?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${I}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${d.length}/${$} \xB7 \u961F ${y.length}</span>
        </div>
        ${u}
        ${v?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${y.length}\uFF09</div>${v}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(B=>{B.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(B.dataset.popTask))}});let f=e.querySelector("#popUnlockMergeBtn");if(f&&s?.mergeLockTaskId){let B=s.mergeLockTaskId;f.onclick=()=>{(async()=>await Oe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${B} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function Et(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:r,testQueue:o}=t,d=i.maxConcurrency,y=o?.maxConcurrentTestRuns??i.maxConcurrentTestRuns??1,$=Math.max(1,i.totalLogicalProcessors??16),T=i.testMaxCpuCores??0,h=T>0&&T<$?`${T}/${$}`:`\u4E0D\u9650(${$})`,I=r.find(m=>m.name==="antigravity"),u=e.dataset.antigravityConnectOpen==="1",v=jn(t),b=_n(v),f=Qn(v),B=I?`<span class="tag ${I.isAvailable?"tag-hash":"tag-warn"}" title="${a(I.statusSummary)}">
         ${a(I.displayName||I.name)}: ${I.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
       </span>`:"",A=un(r);e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8D44\u6E90\u63A7\u5236</h3>
      <span class="text-muted">${a(i.repositoryName)} (${a(i.baseBranch)})</span>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
        <div class="text-muted">\u5F53\u524D\u5360\u69FD ${i.activeSlotCount} \u4E2A</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecConc">-</button>
        <span class="stepper-val">${d}</span>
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
        <span class="stepper-val">${y}</span>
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
    ${zn(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="btn btn-sm" id="resProbeAntigravityBtn" title="\u68C0\u6D4B\u6216\u4ECE\u6301\u4E45\u5316\u7F13\u5B58\u91CD\u8FDE Antigravity">\u91CD\u8FDE\u68C0\u6D4B</button>
          <button type="button" class="btn btn-sm ${I?.isAvailable?"":"btn-primary"}" id="resToggleConnectBtn" title="\u624B\u52A8\u8FDE\u63A5\u6216\u540C\u6B65 Antigravity">
            ${u?"\u6536\u8D77\u8FDE\u63A5":I?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"}
          </button>
        </div>
      </div>
      ${B?`<div class="card-meta">${B}</div>`:""}
      ${A}
      <div id="resAntigravityForm" class="${u?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">\u540C\u6B65\u6216\u624B\u52A8\u8FDE\u63A5 Antigravity</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-sm ${I?.isAvailable?"":"btn-primary"}" id="resCopyChatPromptBtn" title="${a(f)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-sm" id="resCopySyncCmdBtn" title="${a(b)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          Antigravity GUI \u7528\u6237\u8BF7\u70B9\u300C\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u300D\u5E76\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u4E2D\u6267\u884C\uFF08\u5916\u90E8\u7CFB\u7EDF\u7EC8\u7AEF\u65E0\u8FDE\u63A5\u73AF\u5883\u53D8\u91CF\uFF09\uFF1B\u4E5F\u53EF\u76F4\u63A5\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:rgba(0,0,0,0.18);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${a(v)}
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
  `,e.querySelector("#resDecConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))},e.querySelector("#resIncConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))},e.querySelector("#resDecTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,y-1))},e.querySelector("#resIncTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,y+1))},e.querySelector("#resDecCores").onclick=()=>{if($<=1)return;let m=T<=0||T>=$?$-1:Math.max(1,T-1);n.onUpdateRuntime(void 0,void 0,void 0,m)},e.querySelector("#resIncCores").onclick=()=>{if(T<=0||T>=$)return;let m=T+1>=$?0:T+1;n.onUpdateRuntime(void 0,void 0,void 0,m)},e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(m=>{m.onclick=()=>{let g=m.dataset.presetId||"";!g||!n.onApplyPerformancePreset||(m.disabled=!0,n.onApplyPerformancePreset(g).finally(()=>{m.disabled=!1}))}});let M=e.querySelector("#resProbeAntigravityBtn");M&&(M.onclick=()=>{n.onProbeAntigravity&&(M.disabled=!0,M.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{M.disabled=!1,M.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let w=e.querySelector("#resToggleConnectBtn"),E=e.querySelector("#resAntigravityForm");w&&E&&(w.onclick=()=>{let m=E.classList.contains("hidden");e.dataset.antigravityConnectOpen=m?"1":"0",E.classList.toggle("hidden",!m),w.textContent=m?"\u6536\u8D77\u8FDE\u63A5":I?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"});let j=e.querySelector("#resCopyChatPromptBtn");j&&(j.onclick=()=>{navigator.clipboard?.writeText(f).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${f}`)})});let c=e.querySelector("#resCopySyncCmdBtn");c&&(c.onclick=()=>{navigator.clipboard?.writeText(b).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${b}`)})});let N=e.querySelector("#resAgSubmitBtn");N&&(N.onclick=()=>{if(!n.onConnectAntigravity)return;let m=e.querySelector("#resAgAddress")?.value.trim()??"",g=e.querySelector("#resAgToken")?.value.trim()??"",C=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!m||!g){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}N.disabled=!0,N.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:m,csrfToken:g,projectId:C||void 0}).then(O=>{O?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{N.disabled=!1,N.textContent="\u8FDE\u63A5"})}),mn(e,n)}function zn(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(r=>`<button type="button" class="btn btn-xs ${t.activePresetId===r.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(r.id)}" title="${a(r.description||r.name)}">${a(r.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">\u6027\u80FD\u8BA1\u5212 \xB7 \u6700\u5927 CPU ${a(n)}</div>
          <div class="text-muted" style="font-size:11px;">${a(s)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">\u2699 \u7BA1\u7406\u8BA1\u5212</button>
      </div>
      ${i?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${i}</div>`:""}
    </div>
  `}function gn(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),y=document.getElementById("schKind"),$=document.getElementById("schIntervalWrap"),T=document.getElementById("schCronWrap"),h=document.getElementById("schIntervalMinutes"),I=document.getElementById("schCronExpr"),u=document.getElementById("schCronPreset"),v=document.getElementById("schPrecheckCommand"),b=document.getElementById("schPrecheckTimeout"),f=document.getElementById("schTitleTemplate"),B=document.getElementById("schDesc"),A=document.getElementById("schPriority"),M=document.getElementById("schMode"),w=document.getElementById("schAutoMerge"),E=document.getElementById("schAdapter"),j=document.getElementById("schModel"),c=document.getElementById("schPreset"),N=document.getElementById("schTagPicker"),m=document.getElementById("schEnabled"),g=document.getElementById("schPublish"),C=null,O=null,ee=new Set,oe=()=>{let D=y.value==="Cron";$.classList.toggle("hidden",D),T.classList.toggle("hidden",!D)},pe=(D,ae)=>{if(!C)return;let S=C.modelsByAdapter?.[D]||[],Z=S.map(ne=>`<option value="${a(ne.modelId)}">${a(ne.displayName)} (${a(ne.modelId)})</option>`);ae&&!S.some(ne=>ne.modelId===ae)&&Z.unshift(`<option value="${a(ae)}">${a(ae)}</option>`),j.innerHTML=Z.join("")||'<option value="pro">pro</option>',ae?j.value=ae:C.config.defaultModel&&S.some(ne=>ne.modelId===C.config.defaultModel)&&(j.value=C.config.defaultModel)},ie=(D,ae,S)=>{if(!C)return;let Z=Ae(C),ne=[...new Set([Z,...C.adapters.map(_=>_.name)].filter(Boolean))];E.innerHTML=ne.map(_=>`<option value="${a(_)}">${a(_)}</option>`).join("");let L=D||Z;E.value=L,pe(L,ae);let z=[...new Set(["default",...C.config.verifyPresets||[],"skip"])];c.innerHTML=z.map(_=>`<option value="${a(_)}">${_==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":_==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(_)}</option>`).join(""),c.value=S||"default";let G=He(C.snapshot.tags||[]);if(G.length===0){N.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}N.innerHTML=G.map(({tag:_,depth:se})=>`
      <label class="picker-row" style="padding-left:${se*14+4}px;">
        <input type="checkbox" data-sch-tag="${_.id}" ${ee.has(_.id)?"checked":""} />
        <span class="color-dot" style="background:${a(_.color)};"></span>
        <span class="picker-text">${a(_.name)}</span>
      </label>
    `).join(""),N.querySelectorAll("[data-sch-tag]").forEach(_=>{_.onchange=()=>{let se=Number(_.dataset.schTag);_.checked?ee.add(se):ee.delete(se)}})},X=()=>{O=null,ee=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),y.value="Interval",h.value="60",I.value="0 9 * * *",u.value="",v.value="",b.value="120",A.value="50",M.value="AutoImplement",w.value=C?.config.autoMergeByDefault===!1?"false":"true",m.checked=!0,g.checked=!0,oe(),ie()},ce=D=>{O=D.id,ee=new Set(D.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${D.id}\uFF1A${D.name}`,d.value=D.name,y.value=D.scheduleKind,h.value=String(D.intervalMinutes||60),I.value=D.cronExpression||"0 9 * * *",u.value="",v.value=D.precheckCommand||"",b.value=String(D.precheckTimeoutSeconds||120),f.value=D.taskTitleTemplate,B.value=D.taskDescription||"",A.value=String(D.priority),M.value=D.executionMode,w.value=D.autoMerge?"true":"false",m.checked=D.enabled,g.checked=D.publishImmediately,oe(),ie(D.adapterName,D.model,D.verifyPreset)},ye=D=>{if(D.scheduleKind==="Cron")return`Cron: ${D.cronExpression||"-"}`;let ae=D.intervalMinutes;return ae%1440===0?`\u6BCF ${ae/1440} \u5929`:ae%60===0?`\u6BCF ${ae/60} \u5C0F\u65F6`:`\u6BCF ${ae} \u5206\u949F`},re=D=>{let ae=!!(D.precheckCommand&&D.precheckCommand.trim()),S=D.lastPrecheckOutcome&&D.lastPrecheckOutcome!=="None";if(!ae&&!S&&(D.healthySkipCount||0)<=0)return"";let Z=et(D.lastPrecheckOutcome),ne=`${D.precheckTimeoutSeconds||120}s`,L=D.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${a(ke(D.lastPrecheckAtUtc))}</span>`:"",z=ae?`<div class="schedule-precheck-cmd" title="${a(D.precheckCommand)}">\u547D\u4EE4 (${ne})\uFF1A${a(D.precheckCommand)}</div>`:"",G=D.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(D.lastPrecheckSummary)}">${a(D.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${Z.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${Z.tagClass}">${a(Z.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${D.healthySkipCount||0} \u6B21</span>
          </span>
          ${L}
        </div>
        ${z}
        ${G}
      </div>
    `},le=()=>{if(!C)return;let D=C.snapshot.scheduledTasks||[];if(D.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=D.map(S=>{let Z=S.lastTaskStatus?ve[S.lastTaskStatus]||S.lastTaskStatus:"\u5DF2\u79FB\u9664",ne=!!(S.lastTaskId&&S.lastTaskStatus&&!["Done","Cancelled"].includes(S.lastTaskStatus)),L=!!(S.precheckCommand&&S.precheckCommand.trim()),z=et(S.lastPrecheckOutcome),G=S.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${S.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${S.lastTaskId} [${a(Z)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',_=re(S),se=S.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${a(S.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${S.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${S.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${S.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${S.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",ge=L||S.lastPrecheckOutcome&&S.lastPrecheckOutcome!=="None"?`<span class="tag ${z.tagClass}">${a(z.label)}</span>`:"",be=L||(S.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${S.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${S.hasOverlapWarning||S.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(S.name)}</strong>
              <span class="tag ${S.enabled?"tag-hash":""}">${S.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${a(ye(S))}</span>
              ${ge}
              ${!L&&ne?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${S.id} \xB7 \u5EFA\u5355 ${S.triggerCount} \u6B21${be}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${a(S.taskTitleTemplate)} \xB7 ${a(S.model)} \xB7 P${S.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${S.enabled?a(ke(S.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${S.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${a(ke(S.lastTriggeredAtUtc))}`:""}
          </div>
          ${_}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${G}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${S.id}" data-next-enabled="${S.enabled?"false":"true"}">${S.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${S.id}">${L?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${S.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${S.id}">\u5220\u9664</button>
            </div>
          </div>
          ${se}
        </div>
      `}).join("");let ae=new Map(D.map(S=>[S.id,S]));i.querySelectorAll("[data-jump-sch-task]").forEach(S=>{S.onclick=()=>{s.classList.add("hidden"),n(Number(S.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(S=>{S.onclick=()=>{let Z=Number(S.dataset.toggleSch),ne=S.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(Z,ne),k(ne?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(L){k(`\u5207\u6362\u5931\u8D25\uFF1A${L.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(S=>{S.onclick=()=>{let Z=Number(S.dataset.triggerSch),ne=S.textContent||"\u7ACB\u5373\u89E6\u53D1";S.disabled=!0,S.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let L=await e.triggerScheduleNow(Z);k(L.message||(L.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(L){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${L.message}`)}finally{S.disabled=!1,S.textContent=ne}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(S=>{S.onclick=()=>{let Z=Number(S.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(Z),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(ne){k(`\u6D88\u9664\u5931\u8D25\uFF1A${ne.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(S=>{S.onclick=()=>{let Z=ae.get(Number(S.dataset.editSch));Z&&ce(Z)}}),i.querySelectorAll("[data-del-sch]").forEach(S=>{S.onclick=()=>{let Z=Number(S.dataset.delSch);(async()=>{try{await e.deleteSchedule(Z),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),O===Z&&X(),await t()}catch(ne){k(`\u5220\u9664\u5931\u8D25\uFF1A${ne.message}`)}})()}})};return y.onchange=oe,E.onchange=()=>pe(E.value),u.onchange=()=>{u.value&&(I.value=u.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>X(),r.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let ae=v.value.trim(),S=Number(b.value),Z=Number.isFinite(S)&&b.value.trim()!==""?Math.round(S):120,ne={name:d.value.trim(),enabled:m.checked,scheduleKind:y.value,intervalMinutes:Number(h.value)||60,cronExpression:y.value==="Cron"?I.value.trim():null,taskTitleTemplate:f.value.trim(),taskDescription:B.value.trim(),priority:Number(A.value)||50,executionMode:M.value,autoMerge:w.value==="true",adapterName:E.value,model:j.value,verifyPreset:c.value,tagIds:[...ee],publishImmediately:g.checked,precheckCommand:ae||null,clearPrecheckCommand:O!==null&&!ae,precheckTimeoutSeconds:Z};O!==null?(await e.updateSchedule(O,ne),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(ne),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),X(),await t()}catch(ae){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${ae.message}`)}})()}),{open(D){C=D,X(),le(),s.classList.remove("hidden")},refresh(D){C=D,s.classList.contains("hidden")||le()}}}function fn(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),r=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),d=document.getElementById("tagParent"),y=document.getElementById("tagColor"),$=document.getElementById("tagDesc"),T=document.getElementById("tagDefaultModel"),h=document.getElementById("tagDefaultPreset"),I=document.getElementById("tagPromptHint"),u=document.getElementById("tagSortOrder"),v=document.getElementById("tagDeletePolicy"),b=null,f=null,B=E=>{if(!b)return;let j=He(b.snapshot.tags||[]);d.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...j.filter(g=>g.tag.id!==E).map(g=>`<option value="${g.tag.id}">${"\u3000".repeat(g.depth)}${a(g.tag.name)}</option>`)].join("");let c=Ae(b),N=b.modelsByAdapter?.[c]||[];T.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...N.map(g=>`<option value="${a(g.modelId)}">${a(g.displayName)} (${a(g.modelId)})</option>`)].join("");let m=[...new Set(["default",...b.config.verifyPresets||[],"skip"])];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...m.map(g=>`<option value="${a(g)}">${g==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":g==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(g)}</option>`)].join("")},A=(E=null)=>{f=null,r.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),y.value="#4f8cff",u.value="0",B(null),d.value=E?String(E):""},M=E=>{f=E.id,r.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,B(E.id),o.value=E.name,d.value=E.parentId?String(E.parentId):"",y.value=E.color||"#4f8cff",$.value=E.description||"",T.value=E.defaultModel||"",h.value=E.defaultVerifyPreset||"",I.value=E.promptHint||"",u.value=String(E.sortOrder||0)},w=()=>{if(!b)return;let E=He(b.snapshot.tags||[]);if(E.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=E.map(({tag:c,depth:N})=>`
      <div class="tag-tree-row" style="padding-left:${N*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(c.color)};"></span>
          <strong>${a(c.name)}</strong>
          ${c.defaultModel?`<span class="tag">${a(c.defaultModel)}</span>`:""}
          ${c.defaultVerifyPreset?`<span class="tag">${a(c.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${c.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${c.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${c.id}">\u5220</button>
        </div>
      </div>
    `).join("");let j=new Map((b.snapshot.tags||[]).map(c=>[c.id,c]));s.querySelectorAll("[data-add-child]").forEach(c=>{c.onclick=()=>A(Number(c.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(c=>{c.onclick=()=>{let N=j.get(Number(c.dataset.editTag));N&&M(N)}}),s.querySelectorAll("[data-del-tag]").forEach(c=>{c.onclick=()=>{let N=Number(c.dataset.delTag);(async()=>{try{await e.deleteTag(N,v.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),f===N&&A(),await t()}catch(m){k(`\u5220\u9664\u5931\u8D25\uFF1A${m.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>A(),i.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let j=d.value?Number(d.value):null,c={name:o.value.trim(),color:y.value||"#4f8cff",description:$.value.trim(),sortOrder:Number(u.value)||0};f!==null?(j!==null?c.parentId=j:c.clearParentId=!0,T.value?c.defaultModel=T.value:c.clearDefaultModel=!0,h.value?c.defaultVerifyPreset=h.value:c.clearDefaultVerifyPreset=!0,I.value.trim()?c.promptHint=I.value.trim():c.clearPromptHint=!0,await e.updateTag(f,c),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(j!==null&&(c.parentId=j),T.value&&(c.defaultModel=T.value),h.value&&(c.defaultVerifyPreset=h.value),I.value.trim()&&(c.promptHint=I.value.trim()),await e.createTag(c),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),A(),await t()}catch(j){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${j.message}`)}})()}),{open(E){b=E,A(),w(),n.classList.remove("hidden")},refresh(E){b=E,n.classList.contains("hidden")||w()}}}function hn(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),r=document.getElementById("inTitle"),o=document.getElementById("inDesc"),d=document.getElementById("inPriority"),y=document.getElementById("inMode"),$=document.getElementById("inAutoMerge"),T=document.getElementById("inParentTask"),h=document.getElementById("inAdapter"),I=document.getElementById("inModelSelect"),u=document.getElementById("customModelWrap"),v=document.getElementById("inCustomModel"),b=document.getElementById("inSaveCustomModel"),f=document.getElementById("inPreset"),B=document.getElementById("publishFieldWrap"),A=document.getElementById("inPublish"),M=document.getElementById("tagPicker"),w=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),j=document.getElementById("depSelectedChips"),c=document.getElementById("depPicker"),N=document.getElementById("submitTaskBtn"),m=document.getElementById("taskAddImgBtn"),g=document.getElementById("taskAddFileBtn"),C=document.getElementById("taskAttImageInput"),O=document.getElementById("taskAttFileInput"),ee=document.getElementById("taskAttDropZone"),oe=document.getElementById("taskAttEmptyHint"),pe=document.getElementById("taskAttList"),ie=null,X=null,ce=new Set,ye=new Set,re=[],le=new Set,D=0,ae=!1,S=!1,Z=()=>{oe.classList.toggle("hidden",re.length>0||D>0);let R=D>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${D} \u4E2A\u9644\u4EF6...</span>`:"";pe.innerHTML=gt(re,e)+R,Qe(pe,re,e,{onRemovePending:async H=>{re=re.filter(q=>q.id!==H.id),Z(),le.has(H.id)&&(le.delete(H.id),await e.deleteAttachment(H.id).catch(()=>{}))}})},ne=async R=>{if(R.length!==0){D+=R.length,Z();try{let H=await nt(R,e,{maxCount:50,currentCount:re.length});for(let q of H)re.push(q),le.add(q.id);H.length>0&&k(`\u5DF2\u6DFB\u52A0 ${H.length} \u4E2A\u9644\u4EF6`)}catch(H){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${H.message}`)}finally{D=Math.max(0,D-R.length),Z()}}};m.onclick=()=>{C.value="",C.click()},g.onclick=()=>{O.value="",O.click()},C.onchange=()=>{let R=C.files?Array.from(C.files):[];R.length>0&&ne(R)},O.onchange=()=>{let R=O.files?Array.from(O.files):[];R.length>0&&ne(R)},ze(ee,R=>{ne(R)}),ze(o,R=>{ne(R)}),o.addEventListener("paste",R=>{let H=pt(R.clipboardData);H.length>0&&(R.preventDefault(),ne(H))});let L=(R,H)=>{if(!ie)return;let q=ie.modelsByAdapter?.[R]||[],Q=q.some(U=>U.modelId.toLowerCase()===H.toLowerCase()),te=q.map(U=>`<option value="${a(U.modelId)}">${a(U.displayName)} (${a(U.modelId)})</option>`).join("");if(I.innerHTML=`${te}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,Q){let U=q.find(Y=>Y.modelId.toLowerCase()===H.toLowerCase());I.value=U.modelId,u.classList.add("hidden"),v.value=""}else H?(I.value="__custom__",u.classList.remove("hidden"),v.value=H):q.length>0&&(I.value=q[0].modelId,u.classList.add("hidden"))},z=()=>{if(!ie)return;let R=He(ie.snapshot.tags||[]);if(R.length===0){M.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}M.innerHTML=R.map(({tag:H,depth:q})=>{let Q=ye.has(H.id)?"checked":"",te=[H.defaultModel?`\u6A21\u578B:${H.defaultModel}`:"",H.defaultVerifyPreset?`\u9A8C\u8BC1:${H.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${q*14+4}px;">
          <input type="checkbox" value="${H.id}" ${Q} />
          <span class="color-dot" style="background:${a(H.color)};"></span>
          <span>${a(H.name)}</span>
          ${te?`<span class="task-id">(${a(te)})</span>`:""}
        </label>
      `}).join(""),M.querySelectorAll('input[type="checkbox"]').forEach(H=>{H.onchange=()=>{let q=Number(H.value);H.checked?ye.add(q):ye.delete(q),!X&&ie&&G(ie.snapshot.tags)}})},G=R=>{let H=new Map(R.map(te=>[te.id,te])),q=null,Q=null;for(let te of ye){let U=te,Y=new Set;for(;U&&!Y.has(U);){Y.add(U);let P=H.get(U);if(!P)break;!q&&P.defaultModel&&(q=P.defaultModel),!Q&&P.defaultVerifyPreset&&(Q=P.defaultVerifyPreset),U=P.parentId}}!ae&&q&&L(h.value,q),!S&&Q&&(f.value=Q)},_=()=>{if(!ie)return;let R=ie.snapshot.tasks,H=new Map((ie.snapshot.tags||[]).map(P=>[P.id,P])),q=new Map(R.map(P=>[P.id,P])),Q=w.value.trim().toLowerCase(),te=E.checked,U=X?.id??-1;ce.size===0?j.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(j.innerHTML=[...ce].map(P=>{let W=q.get(P),me=W?`#${W.id} ${W.title}`:`#${P}`;return`<span class="chip">#${P} ${a(W?W.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${P}" title="${a(me)}">\xD7</button></span>`}).join(""),j.querySelectorAll("[data-remove-dep]").forEach(P=>{P.onclick=()=>{ce.delete(Number(P.dataset.removeDep)),_()}}));let Y=R.filter(P=>P.id!==U&&P.status!=="Cancelled").filter(P=>te||P.status!=="Done"||ce.has(P.id)).filter(P=>{if(!Q)return!0;let W=Q.startsWith("#")?Q.slice(1):Q,me=(P.tagIds||[]).map(l=>H.get(l)?.name||"").join(" ").toLowerCase();return String(P.id).includes(W)||P.title.toLowerCase().includes(Q)||(ve[P.status]||P.status).toLowerCase().includes(Q)||me.includes(Q)}).sort((P,W)=>{let me=P.status==="Done"?1:0,l=W.status==="Done"?1:0;return me!==l?me-l:W.id-P.id});c.innerHTML=Y.length>0?Y.slice(0,80).map(P=>{let W=ce.has(P.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${P.id}" ${W} />
              <span class="status-badge st-${a(P.status)}">${a(ve[P.status]||P.status)}</span>
              <span class="task-key task-key-sm">#${P.id}</span>
              <span class="picker-text">${a(P.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',c.querySelectorAll('input[type="checkbox"]').forEach(P=>{P.onchange=()=>{let W=Number(P.value);P.checked?ce.add(W):ce.delete(W),_()}})};h.onchange=()=>{let R=I.value==="__custom__"?v.value.trim():I.value;L(h.value,R)},I.onchange=()=>{ae=!0,I.value==="__custom__"?(u.classList.remove("hidden"),v.focus()):u.classList.add("hidden")},f.onchange=()=>{S=!0},w.oninput=_,E.onchange=_;let se=(R,H,q,Q,te,U)=>{ie=R,h.innerHTML=R.adapters.map(W=>`<option value="${a(W.name)}">${a(W.displayName||W.name)} (${W.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),h.value=Q;let Y=[...new Set(["default",...R.config.verifyPresets||[],"skip"])];f.innerHTML=Y.map(W=>`<option value="${a(W)}">${W==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":W==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(W)}</option>`).join(""),f.value=Y.includes(U)?U:"default";let P=R.snapshot.tasks.filter(W=>W.id!==H&&W.status!=="Cancelled");T.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...P.map(W=>`<option value="${W.id}">#${W.id} [${a(ve[W.status]||W.status)}] ${a(W.title)}</option>`)].join(""),T.value=q?String(q):"",L(Q,te),w.value="",E.checked=!1,b.checked=!1,z(),_()},ge=(R,H=null)=>{X=null,ae=!1,S=!1,ce=new Set,ye=new Set,re=[],le=new Set,D=0,s.textContent=H?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${H}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",N.textContent="\u521B\u5EFA\u5DE5\u5355",B.classList.remove("hidden"),i.reset(),d.value="50",y.value="AutoImplement",$.value=R.config.autoMergeByDefault?"true":"false",A.checked=!0,se(R,null,H,Ae(R),R.config.defaultModel||"pro","default"),Z(),n.classList.remove("hidden"),r.focus()},be=(R,H,q)=>{if(X=H,ae=!0,S=!0,ce=new Set(H.dependencyIds||[]),ye=new Set(H.tagIds||[]),re=q?[...q]:[],le=new Set,D=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${H.id}`,N.textContent="\u4FDD\u5B58\u4FEE\u6539",B.classList.add("hidden"),r.value=H.title,o.value=H.description,d.value=String(H.priority),y.value=H.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",$.value=H.autoMerge?"true":"false",se(R,H.id,H.parentTaskId??null,H.adapterName,H.model,H.verifyPreset),Z(),n.classList.remove("hidden"),!q){let Q=H.id;e.getTask(Q).then(te=>{if(X?.id===Q&&te.detail.attachments){let U=re.filter(Y=>le.has(Y.id));re=[...te.detail.attachments,...U],Z()}}).catch(()=>{})}},$e=()=>{let R=[...le];le.clear();for(let H of R)e.deleteAttachment(H).catch(()=>{})},x=()=>{$e(),n.classList.add("hidden"),X=null,re=[]};return document.getElementById("closeTaskModalBtn").onclick=x,document.getElementById("cancelTaskModalBtn").onclick=x,i.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let H=h.value,q=I.value==="__custom__",Q=q?v.value.trim():I.value;if(!Q){k("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(q&&b.checked&&await e.saveModel(H,Q,Q,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),D>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let te=T.value,U=te?Number(te):void 0,Y=re.map(W=>W.id),P={title:r.value.trim(),description:o.value.trim(),priority:Number(d.value),executionMode:y.value,autoMerge:$.value==="true",adapterName:H,model:Q,verifyPreset:f.value,dependencyIds:[...ce],tagIds:[...ye],attachmentIds:Y};if(X)U?P.parentTaskId=U:P.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(X.status)||delete P.dependencyIds,await e.updateTask(X.id,P),le.clear(),k(`\u5DE5\u5355 #${X.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{U&&(P.parentTaskId=U),P.publishImmediately=A.checked;let W=await e.createTask(P);le.clear(),k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${W.id}`)}x(),await t()}catch(H){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}})()}),{openCreate:ge,openEdit:be,close:x}}function yn(e,t,n,s,i){let{snapshot:r,mergeQueue:o}=n,d=new Map(r.tags.map(g=>[g.id,g])),y=new Map((r.scheduledTasks||[]).map(g=>[g.id,g])),$=new Map;for(let g of r.scheduledTasks||[])if(g.hasOverlapWarning&&g.lastTaskId){let C=$.get(g.lastTaskId)||[];C.push(g),$.set(g.lastTaskId,C)}let T=new Set(r.staleSessionTaskIds||[]),h=r.sessionActivities||{},I=r.unreadMessageCounts||{},u=Vn(r.tasks,r.subtaskProgressByTaskId),v=Kt(n.testQueue),b=Gt(o),f=o?.active??null,B=f?.taskId??r.activeMergeTaskId??null,A=r.tasks.filter(g=>g.status==="Failed"||g.status==="PlanReady"||T.has(g.id)||$.has(g.id));t.innerHTML=[`<button class="tab-btn ${A.length>0?"is-alert":""} ${s.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${A.length})</button>`,...St.map(g=>{let C=r.tasks.filter(O=>g.statuses.includes(O.status)).length;return`<button class="tab-btn ${s.activeMobileTab===g.key?"active":""}" data-tab="${g.key}">${a(g.title)} (${C})</button>`}),`<button class="tab-btn ${s.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${r.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(g=>{g.onclick=()=>i.onMobileTabChange(g.dataset.tab||"attention")});let M=new Map(r.tasks.map(g=>[g.id,g])),w={boardState:n,taskById:M,tagById:d,scheduleById:y,blockingSchedulesByTaskId:$,staleSet:T,sessionActivities:h,unreadCounts:I,subtaskProgressMap:u,testRunByTaskMap:v,mergeEntryByTaskMap:b,activeMerge:f,activeMergeTaskId:B};if(e.className="board-grid",s.activeMobileTab==="attention"&&window.innerWidth<=780){let g=Ye(A,"attention",w),C=g.map(O=>Xe(O,w)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${g.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${C}</div>
      </section>
    `,vn(e,i);return}e.innerHTML=St.map(g=>{let C=r.tasks.filter(ie=>g.statuses.includes(ie.status)),O=s.activeMobileTab!=="all"&&s.activeMobileTab!==g.key?"mobile-hidden":"";if(g.key==="done"&&s.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${O}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${C.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let ee="",oe="";if(g.key==="active"){let ie=Ye(C.filter(re=>re.status==="Planning"||re.status==="Running"),"active",w),X=Ye(C.filter(re=>re.status==="Waiting"),"waiting",w),ce=ie.map(re=>Xe(re,w)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ye=X.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${X.length}</span>
          </div>
          ${X.map(re=>Xe(re,w)).join("")}
        `:"";ee=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${r.activeSlotCount}/${r.maxConcurrency}</span>
        </div>
        ${ce}
        ${ye}
      `}else if(g.key==="done"){let ie=Ye(C.filter(le=>le.status==="Done"),"done",w),X=Ye(C.filter(le=>le.status==="Cancelled"),"done",w),ce=ie.map(le=>le.id);ce.length>0&&(oe+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ce.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),oe+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ye=ie.map(le=>Xe(le,w)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',re=X.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${X.length})</span>
            <span>${s.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${s.cancelledExpanded?X.map(le=>Xe(le,w)).join(""):""}
        `:"";ee=`${ye}${re}`}else ee=Ye(C,g.key,w).map(X=>Xe(X,w)).join("")||`<div class="empty-col">${g.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${g.columnClass||""} ${O}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${g.dotColor};"></i>
            <span>${a(g.title)}</span>
            <span class="column-count">${C.length}</span>
          </span>
          <span class="column-actions">${oe}</span>
        </div>
        <div class="column-list" data-col-scroll="${g.key}">${ee}</div>
      </section>
    `}).join(""),vn(e,i);let j=e.querySelector("#expandDoneColBtn");j&&(j.onclick=()=>i.onToggleDoneCollapsed());let c=e.querySelector("#collapseDoneColBtn");c&&(c.onclick=()=>i.onToggleDoneCollapsed());let N=e.querySelector("#toggleCancelledBtn");N&&(N.onclick=()=>i.onToggleCancelledExpanded());let m=e.querySelector("#bulkArchiveDoneBtn");m&&(m.onclick=()=>{let g=r.tasks.filter(C=>C.status==="Done"&&!C.isArchived).map(C=>C.id);g.length!==0&&(async()=>await Oe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${g.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(g))()})}function Ye(e,t,n){let s=[...e];if(t==="merge")return s.sort((r,o)=>{let d=n.activeMergeTaskId===r.id?0:1,y=n.activeMergeTaskId===o.id?0:1;if(d!==y)return d-y;let $=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999,T=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return $-T||o.priority-r.priority||r.id-o.id}),s;if(t==="done")return s.sort((r,o)=>{let d=new Date(r.completedAtUtc||r.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-d||o.id-r.id}),s;if(t==="backlog"){let r=o=>o==="Queued"?0:o==="Blocked"?1:2;return s.sort((o,d)=>r(o.status)-r(d.status)||d.priority-o.priority||o.id-d.id),s}let i=r=>{let o=0;return r.status==="Failed"&&(o+=40),n.blockingSchedulesByTaskId.has(r.id)&&(o+=30),n.staleSet.has(r.id)&&(o+=25),n.boardState.snapshot.mergeLockTaskId===r.id&&(o+=20),r.status==="PlanReady"&&(o+=15),(n.unreadCounts[String(r.id)]||0)>0&&(o+=10),n.testRunByTaskMap.get(r.id)?.status==="Running"&&(o+=5),o};return s.sort((r,o)=>i(o)-i(r)||o.priority-r.priority||r.id-o.id),s}function vn(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function Vn(e,t){let n=new Map;if(t){for(let[i,r]of Object.entries(t)){let o=Number(i);Number.isFinite(o)&&r&&r.totalCount>0&&n.set(o,r)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let r=s.get(i.parentTaskId)||[];r.push(i),s.set(i.parentTaskId,r)}for(let[i,r]of s.entries()){let o=Ve(r);o&&n.set(i,o)}return n}function Jn(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Xe(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],s=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,y=t.testRunByTaskMap.get(e.id),$=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",T=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",h=[];e.status==="Failed"&&e.lastError?h.push(`<div class="card-excerpt card-excerpt-err" title="${a(e.lastError)}">${a(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&h.push(`<div class="card-excerpt card-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`);let I=Je(t.subtaskProgressMap.get(e.id),"card");if(I&&h.push(I),e.status==="MergeQueued"){let M=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,w=t.mergeEntryByTaskMap.get(e.id),E=ft(M,w,y);E&&h.push(E)}else{let M=at(y,e.status);M&&h.push(M)}let u=[];e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),r>0&&u.push(`<span class="tag tag-msg">\u2709 ${r} \u672A\u8BFB</span>`),o>0&&u.push(`<span class="tag" title="\u5305\u542B ${o} \u4E2A\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6">\u{1F4CE} ${o}</span>`),d&&u.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let v=Kn(i,s);v&&u.push(v);for(let M of n)u.push(`<span class="tag tag-err" title="${a(M.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${a(M.name)}</span>`);if(e.status==="Waiting"){let M=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(w=>`#${w}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${M} \xB7 ${a(ut(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(M=>`#${M}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let b=(e.tagIds||[]).map(M=>t.tagById.get(M)).filter(M=>!!M);for(let M of b.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${a(M.color)};color:${a(M.color)};">${a(M.name)}</span>`);b.length>2&&u.push(`<span class="tag">+${b.length-2}</span>`);let f=[];Jn(e,t)&&f.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&f.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&f.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&f.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&f.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let B=f.length>0?`<div class="card-actions">${f.join("")}</div>`:"",A=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${$} ${A}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${T}">#${e.id}</span>
        <span class="status-badge st-${a(e.status)}">${a(ve[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${a(e.title)}">${a(e.title)}</div>
      ${h.join("")}
      <div class="card-footer">
        <div class="card-meta">${u.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${a(e.model)}">P${e.priority} \xB7 ${a(e.model)}</span>
      </div>
      ${B}
    </article>
  `}function Kn(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${s}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var Bt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Ct=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],At=80,We=new Set,Be="full",bn="",Se=0,Ie=0,Lt=0,ot=null;function Gn(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),r=s/i,o=Ct[Ct.length-1];for(let T of Ct)if(T>=r){o=T;break}let d=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),y=Math.ceil(e/o)*o,$=[];for(let T=y;T<=t;T+=o){let h=(T-e)/s*100;h>=0&&h<=100&&$.push({ms:T,pct:h,label:ct(T,d)})}return($.length===0||$[0].pct>14)&&$.unshift({ms:e,pct:0,label:ct(e,d)}),$[$.length-1].pct<86&&$.push({ms:t,pct:100,label:ct(t,d)}),$}function $n(e,t,n,s){ot&&(ot.disconnect(),ot=null),e.className="timeline-page";let i=new Map(n.map(L=>[L.id,L])),r=new Date(t.windowStartUtc).getTime(),o=Math.max(r+6e4,new Date(t.windowEndUtc).getTime()),d=`${t.windowStartUtc}|${s.includeArchived}`;bn!==d||Ie<=Se||Se<r-6e4||Ie>o+3e5?(bn=d,Se=r,Ie=o):Math.abs(Ie-o)<3e4&&Math.abs(Se-r)<3e4&&(Se=r,Ie=o);let y=t.excludedArchivedTaskCount??0,$=s.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':y>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${y} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",T=Bt.map(L=>`
      <button type="button" class="legend-item legend-toggle ${We.has(L.key)?"is-hidden":""}" data-series-toggle="${L.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${L.swatchClass}" style="border-top-color:${L.color};"></i>
        <span>${a(L.label)}</span>
      </button>
    `).join(""),h=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(L=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${je[L]};"></i>
      ${a(ve[L])}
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
      ${$}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${T}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Be==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Be==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Be==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Be==="mini"?"is-mini":Be==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let I=e.querySelector("#tlWorkspace"),u=e.querySelector("#tlChartBand"),v=e.querySelector("#tlYAxisCol"),b=e.querySelector("#tlChartWrap"),f=e.querySelector("#tlTopAxisTrack"),B=e.querySelector("#tlTopTicks"),A=e.querySelector("#tlBottomTicks"),M=e.querySelector("#tlScroll"),w=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),j=e.querySelector("#tlCrosshairPill"),c=e.querySelector("#tlChartTooltip"),N=Date.now(),m=t.concurrencySeries||[],g=m.map(L=>new Date(L.atUtc).getTime()),C=[],O=()=>f.getBoundingClientRect(),ee=()=>window.innerWidth<=640?60:44,oe=()=>{let L=Math.max(240,f.clientWidth||640);C=Gn(Se,Ie,L);let z=C.map((G,_)=>`<span class="tl-tick-label ${_===0&&G.pct<4?"is-first":_===C.length-1&&G.pct>96?"is-last":""}" style="left:${G.pct.toFixed(3)}%;">${a(G.label)}</span>`).join("");B.innerHTML=z,A.innerHTML=z},pe=()=>{if(Be==="collapsed")return;let L=Math.max(240,Math.floor(b.clientWidth||f.clientWidth||640)),z=Be==="mini"?64:154,G=10,se=Math.max(24,z-G-8),ge=Math.max(1,Ie-Se),be=Bt.filter(J=>!We.has(J.key)),$e=m.reduce((J,K)=>Math.max(J,K.activeExecutionCount,K.activeTestCount??0,K.queuedTestCount??0,K.waitingCount,K.mergeQueuedCount,K.planReadyCount),0),x=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,$e+1,2),R=J=>(J-Se)/ge*L,H=J=>G+se-J/x*se;v.innerHTML=`<span>${x}</span>${Be==="full"?`<span>${Math.round(x/2)}</span>`:""}<span>0</span>`;let q=se/x,Q=Math.min(3.2,Math.max(1.8,q*.22)),te=G+2,U=G+se-1.5,Y=new Map;for(let J of be)Y.set(J.key,new Array(m.length));for(let J=0;J<m.length;J++){let K=m[J],de=new Map;for(let he of be){let Pe=he.pick(K),Te=de.get(Pe)||[];Te.push(he),de.set(Pe,Te)}for(let[he,Pe]of de.entries()){let Te=H(he),Ee=Pe.length;for(let Ce=0;Ce<Ee;Ce++){let Fe=Te;Ee>1?Fe=he===0?U-(Ee-1-Ce)*Q:Te+(Ce-(Ee-1)/2)*Q:he===0&&(Fe=U),Y.get(Pe[Ce].key)[J]=Math.max(te,Math.min(U,Fe))}}}let P=J=>{if(m.length===0)return"";let K=Y.get(J.key);if(!K||K.length===0)return"";let de=`M ${R(g[0]).toFixed(1)} ${K[0].toFixed(1)}`;for(let he=1;he<m.length;he++){let Pe=K[he-1].toFixed(1),Te=R(g[he]).toFixed(1),Ee=K[he].toFixed(1);de+=` L ${Te} ${Pe} L ${Te} ${Ee}`}return de},W=()=>{if(m.length===0||We.has("active"))return"";let J=`M ${R(g[0]).toFixed(1)} ${H(m[0].activeExecutionCount).toFixed(1)}`;for(let Pe=1;Pe<m.length;Pe++){let Te=H(m[Pe-1].activeExecutionCount).toFixed(1),Ee=R(g[Pe]).toFixed(1),Ce=H(m[Pe].activeExecutionCount).toFixed(1);J+=` L ${Ee} ${Te} L ${Ee} ${Ce}`}let K=R(g[m.length-1]).toFixed(1),de=R(g[0]).toFixed(1),he=(G+se).toFixed(1);return`${J} L ${K} ${he} L ${de} ${he} Z`},me=C.map(J=>{let K=J.pct/100*L;return`<line x1="${K.toFixed(1)}" y1="${G}" x2="${K.toFixed(1)}" y2="${(G+se).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),l=[0,Math.round(x/2),x].filter((J,K,de)=>de.indexOf(J)===K).map(J=>{let K=H(J);return`<line x1="0" y1="${K.toFixed(1)}" x2="${L}" y2="${K.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),p=H(t.maxConcurrency),F=W(),ue=be.map(J=>{let K=P(J);if(!K)return"";let de=J.dashArray?` stroke-dasharray="${J.dashArray}"`:"";return`<path d="${K}" fill="none" stroke="${J.color}" stroke-width="${J.strokeWidth}"${de} stroke-linejoin="round" stroke-linecap="round" />`}).join("");b.innerHTML=`
      <svg width="${L}" height="${z}" viewBox="0 0 ${L} ${z}" class="concurrency-svg" preserveAspectRatio="none">
        ${l}
        ${me}
        <line x1="0" y1="${p.toFixed(1)}" x2="${L}" y2="${p.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${F?`<path d="${F}" fill="rgba(94,139,255,0.14)" />`:""}
        ${ue}
      </svg>
    `},ie=()=>{let L=t.tasks.length;if(L===0){w.style.paddingTop="0px",w.style.paddingBottom="0px",w.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let z=ee(),G=Math.max(1,Ie-Se),_=L>At,se=0,ge=L;if(_){let x=M.clientHeight||480,R=Math.ceil(x/z);se=Math.max(0,Math.floor(M.scrollTop/z)-8),ge=Math.min(L,se+R+16),w.style.paddingTop=`${se*z}px`,w.style.paddingBottom=`${Math.max(0,L-ge)*z}px`}else w.style.paddingTop="0px",w.style.paddingBottom="0px";let be=C.map(x=>`<span class="gantt-gridline" style="left:${x.pct.toFixed(3)}%;"></span>`).join(""),$e=t.tasks.slice(se,ge);w.innerHTML=$e.map(x=>{let R=x.tagIds.slice(0,1).map(Q=>{let te=i.get(Q);return te?`<span class="tag tag-custom" style="border-color:${a(te.color)};color:${a(te.color)};">${a(te.name)}</span>`:""}).join(""),H=x.spans.map(Q=>{let te=new Date(Q.startedAtUtc).getTime(),U=Q.endedAtUtc?new Date(Q.endedAtUtc).getTime():N;if(U<=Se||te>=Ie)return"";let Y=Math.max(Se,te),P=Math.min(Ie,U);if(P<=Y)return"";let W=(Y-Se)/G*100,me=Math.max(.45,(P-Y)/G*100),l=je[Q.status]||"#64748b",p=Math.max(0,(U-te)/1e3),F=`${ve[Q.status]||Q.status}\uFF08\u7B2C ${Q.attempt} \u6B21\uFF09
${ke(Q.startedAtUtc)} ~ ${Q.endedAtUtc?ke(Q.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${xe(p)}${Q.note?`
\u8BF4\u660E\uFF1A${Q.note}`:""}`;return`<div class="gantt-seg" style="left:${W.toFixed(3)}%;width:${me.toFixed(3)}%;background:${l};" title="${a(F)}"></div>`}).join(""),q=x.currentStatus==="Failed"?"task-key-err":x.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${x.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${q}">#${x.taskId}</span>
              <span class="gantt-title" title="${a(x.title)}">${a(x.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(x.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(ve[x.currentStatus]||x.currentStatus)}</span>
              ${R}
            </div>
          </div>
          <div class="gantt-track">
            ${be}
            <div class="gantt-bar-wrap">${H}</div>
          </div>
        </div>
      `}).join("")},X=()=>{oe(),pe(),ie()},ce=(L,z)=>{let G=O(),_=I.getBoundingClientRect();if(G.width<=0)return;let se=L-G.left;if(se<0||se>G.width){ye();return}let ge=G.left-_.left+se,be=(Be==="collapsed"?f:u).getBoundingClientRect().top-_.top,$e=M.getBoundingClientRect().bottom-_.top;E.style.top=`${Math.max(0,Math.round(be))}px`,E.style.height=`${Math.max(0,Math.round($e-be))}px`,E.style.transform=`translateX(${ge.toFixed(1)}px)`,E.classList.remove("hidden");let x=se/G.width,R=Se+x*(Ie-Se);j.textContent=Pt(R);let H=Math.max(58,Math.min(G.width-58,se));if(j.style.left=`${H.toFixed(0)}px`,j.classList.remove("hidden"),z&&m.length>0&&Be!=="collapsed"){let q=0;for(let me=0;me<g.length&&g[me]<=R;me++)q=me;let Q=m[q],te=Bt.map(me=>`
        <div class="chart-tooltip-row" ${We.has(me.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${me.color};"></i>${a(me.label)}</span>
          <span class="chart-tooltip-val">${me.pick(Q)}</span>
        </div>
      `).join("");c.innerHTML=`
        <div class="chart-tooltip-time">${a(Pt(R))}</div>
        ${te}
      `,c.classList.remove("hidden");let U=c.offsetWidth||180,Y=u.getBoundingClientRect().top-_.top+8,P=ge+12,W=P+U>_.width-8?Math.max(8,ge-U-12):P;c.style.top=`${Math.round(Y)}px`,c.style.left=`${Math.round(W)}px`}else c.classList.add("hidden")},ye=()=>{E.classList.add("hidden"),j.classList.add("hidden"),c.classList.add("hidden")},re=(L,z=.5)=>{let G=Math.max(6e4,o-r),_=Ie-Se,se=Math.min(G,6e4),ge=Math.max(se,Math.min(G,_*L)),$e=Se+_*z-ge*z,x=$e+ge;$e<r&&($e=r,x=Math.min(o,$e+ge)),x>o&&(x=o,$e=Math.max(r,x-ge)),Se=$e,Ie=x,X()},le=()=>{Se=r,Ie=o,X()},D=e.querySelector("#tlToggleArchivedBtn");D&&(D.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(L=>{L.onclick=()=>{let z=L.dataset.seriesToggle;We.has(z)?(We.delete(z),L.classList.remove("is-hidden")):(We.add(z),L.classList.add("is-hidden")),pe()}}),e.querySelectorAll("[data-chart-mode]").forEach(L=>{L.onclick=()=>{Be=L.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(z=>z.classList.toggle("active",z===L)),u.classList.toggle("is-mini",Be==="mini"),u.classList.toggle("is-collapsed",Be==="collapsed"),X()}}),e.querySelector("#tlZoomInBtn").onclick=()=>re(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>re(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>le(),f.ondblclick=()=>le();let ae=null,S=0,Z=0;f.onmousedown=L=>{ae=L.clientX,S=Se,Z=Ie;let z=_=>{if(ae===null)return;let se=Math.max(1,f.clientWidth),ge=_.clientX-ae,be=Z-S,$e=-(ge/se)*be,x=S+$e,R=Z+$e;x<r&&(x=r,R=r+be),R>o&&(R=o,x=Math.max(r,o-be)),Se=x,Ie=R,X()},G=()=>{ae=null,window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",G)};window.addEventListener("mousemove",z),window.addEventListener("mouseup",G)};let ne=(L,z)=>{if(z&&!L.ctrlKey&&!L.metaKey)return;L.preventDefault();let G=O(),_=G.width>0?Math.max(0,Math.min(1,(L.clientX-G.left)/G.width)):.5;re(L.deltaY>0?1.35:.74,_)};if(f.addEventListener("wheel",L=>ne(L,!1),{passive:!1}),I.addEventListener("wheel",L=>ne(L,!0),{passive:!1}),b.onmousemove=L=>ce(L.clientX,!0),M.onmousemove=L=>ce(L.clientX,!1),I.onmouseleave=()=>ye(),w.onclick=L=>{let z=L.target.closest(".gantt-row");z&&z.dataset.taskId&&s.onSelectTask(Number(z.dataset.taskId))},M.onscroll=()=>{Lt=M.scrollTop,t.tasks.length>At&&ie()},X(),M.scrollTop=Lt,t.tasks.length>At&&Lt>0&&ie(),typeof ResizeObserver<"u"){let L=Math.floor(f.clientWidth);ot=new ResizeObserver(()=>{let z=Math.floor(f.clientWidth);z>0&&Math.abs(z-L)>=6&&(L=z,X())}),ot.observe(f)}}var rt="topo";function Ht(e,t,n){let s=t.get(e);if(!s)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=s.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3",d=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${s.id} [${ve[s.status]||s.status}] ${s.title}`;return`<button type="button" class="dep-pill ${r}" data-tree-jump="${s.id}" title="${a(d)}">${o} #${s.id}</button>`}function Rt(e,t,n,s){e.className="tree-page";let i=t.snapshot.tasks,r=new Map(t.snapshot.tags.map(v=>[v.id,v])),o=new Map(i.map(v=>[v.id,v])),d=new Map;for(let v of i){let b=v.parentTaskId&&o.has(v.parentTaskId)?v.parentTaskId:null,f=d.get(b)||[];f.push(v),d.set(b,f)}let y=new Set,$=t.snapshot.subtaskProgressByTaskId||{},T=(v,b)=>{if(v.length===0)return"";if(rt==="priority")return[...v].sort((j,c)=>c.priority-j.priority||j.id-c.id).map(j=>h(j,null,!1)).join("");let f=mt(v,o),B=f.hasInternalDeps&&f.waveCount>1&&!b,A=new Map;for(let E of f.nodes)A.set(E.waveIndex,(A.get(E.waveIndex)||0)+1);let M=-1,w=[];f.hasCycle&&w.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let E of f.nodes){if(B&&E.waveIndex!==M){M=E.waveIndex;let c=A.get(E.waveIndex)||1,N=E.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${E.waveIndex+1}${c>1?` \xB7 \u53EF\u5E76\u884C \xD7${c}`:""}`;w.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${a(N)}</span>
            ${E.waveIndex>0&&!E.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let j=f.hasInternalDeps&&!B?`S${E.waveIndex+1}`:null;w.push(h(E.task,j,E.inCycle,E.inSiblingDeps,E.externalDeps))}return w.join("")},h=(v,b,f,B=[],A=[])=>{if(y.has(v.id))return"";y.add(v.id);let M=d.get(v.id)||[],w=$[String(v.id)]||Ve(M),E=Je(w,"tree"),j=(v.tagIds||[]).map(ee=>{let oe=r.get(ee);return oe?`<span class="tag tag-custom" style="border-color:${a(oe.color)};color:${a(oe.color)};">${a(oe.name)}</span>`:""}).join(""),c=rt==="topo"?[...B.map(ee=>Ht(ee,o,!1)),...A.map(ee=>Ht(ee,o,!0))]:(v.dependencyIds||[]).map(ee=>Ht(ee,o,!1)),N=c.length>0?c.join(""):"",m=v.mergedCommitHash?`<span class="tag tag-hash">${a(Le(v.mergedCommitHash))}</span>`:v.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Le(v.deliveredBranchHash))}</span>`:"",g=v.status==="Failed"?"is-failed":v.status==="PlanReady"?"is-plan":"",C=v.status==="Failed"?"task-key-err":v.status==="PlanReady"?"task-key-warn":"",O=M.length>0?`<div class="tree-children">${T(M,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${g} ${f?"is-cycle":""}" data-task-id="${v.id}">
          <div class="tree-node-left">
            ${b?`<span class="wave-pill">${a(b)}</span>`:""}
            <span class="task-key task-key-sm ${C}">#${v.id}</span>
            <span class="status-badge st-${a(v.status)}">${a(ve[v.status]||v.status)}</span>
            <strong class="tree-node-title">${a(v.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${N}
            ${E}
            ${j}
            ${m}
            <span class="text-faint mono">P${v.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${v.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${O}
      </div>
    `},I=d.get(null)||[],u=I.length>0?T(I,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${rt==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${rt==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${u}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(v=>{v.onclick=()=>{rt=v.dataset.treeSort||"topo",Rt(e,t,n,s)}}),e.querySelectorAll(".tree-node-card").forEach(v=>{v.onclick=()=>n(Number(v.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(v=>{v.onclick=b=>{b.stopPropagation(),n(Number(v.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(v=>{v.onclick=b=>{b.stopPropagation(),s(Number(v.dataset.parentId))}})}function Tn(e){let t=null,n=null,s=null,i="board",r="attention",o=!1,d=!1,y=!1,$=!1,T=!1,h,I="",u="",v=null,b=!1,f={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},B=document.getElementById("mainContent"),A=document.getElementById("filterTabs"),M=document.getElementById("systemAlertBar"),w=document.getElementById("queuePopover"),E=document.getElementById("resourcePopover"),j=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),N=document.getElementById("queuePillBtn"),m=document.getElementById("resourcePillBtn"),g=document.getElementById("toolsMenuBtn"),C=document.getElementById("moreFilterBtn"),O=document.getElementById("filterTimePreset"),ee=document.getElementById("customTimeWrap"),oe=document.getElementById("filterCustomFrom"),pe=document.getElementById("filterCustomTo"),ie=document.getElementById("filterTerminalOnly"),X=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),ye=document.getElementById("filterSearch"),re=document.getElementById("filterCountBadge"),le=document.getElementById("clearFilterBtn"),D=document.getElementById("activeFilterCount"),ae=document.getElementById("archiveBoxBtn");dn();let S=l=>{for(let p of[w,E,j,c])p!==l&&p.classList.add("hidden")},Z=()=>{s=null,sn(),document.getElementById("detailDrawer").classList.add("hidden")},ne=hn(e,async()=>{await P(!1,!0)}),L=fn(e,async()=>{await P(!1,!0)}),z=cn(e,async()=>{await P(!1,!0)}),G=gn(e,async()=>{await P(!1,!0)},l=>{Y(l,!1)}),_=_t(e,{onSelectTask:l=>{Y(l,!1)},onBoardChanged:async()=>{await P(!1,!0)}}),se={onSelectTask:l=>{Y(l,!1)},onUpdateRuntime:async(l,p,F,ue,J)=>{try{await e.updateRuntime(l,p,F,ue,J),J&&k("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await P(!1,!0)}catch(K){k(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${K.message}`)}},onProbeAntigravity:async()=>{try{let l=await e.probeAntigravity();return k(l.message||(l.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await P(!1,!0),l}catch(l){return k(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${l.message}`),null}},onConnectAntigravity:async l=>{try{let p=await e.connectAntigravity(l);return k(p.message||(p.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),p.connected&&await P(!1,!0),p}catch(p){return k(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${p.message}`),null}},onProbeAdapter:async l=>{try{let p=await e.probeAdapter(l),F=p.connected?`${l} \u8FDE\u63A5\u6B63\u5E38`:`${l} \u672A\u8FDE\u63A5`,ue=typeof p.syncedModelCount=="number"&&p.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${p.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return k(`${p.message||F}${ue}`),await P(!1,!0),p}catch(p){return k(`\u68C0\u6D4B ${l} \u8FDE\u63A5\u5931\u8D25\uFF1A${p.message}`),null}},onRefreshAdapterModels:async l=>{try{let p=await e.refreshAdapterModels(l),F=p.models?.length??0;return k(`\u5DF2\u5237\u65B0 ${p.adapterName||l} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${F} \u4E2A\u6A21\u578B\uFF09`),await P(!1,!0),p}catch(p){return k(`\u5237\u65B0 ${l} \u6A21\u578B\u5931\u8D25\uFF1A${p.message}`),null}},onApplyPerformancePreset:async l=>{try{let p=await e.applyPerformancePreset(l,!1);k(p.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${p.record.presetName}\u300D\uFF1A${p.record.summary}`:`\u9884\u8BBE\u300C${p.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${p.record.errorMessage||p.record.summary}`),await P(!1,!0)}catch(p){k(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${p.message}`)}},onOpenPerformancePlanModal:()=>{S(),be()},onShowToast:l=>{k(l)}},ge={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async l=>{let p=await e.setPerformancePlanEnabled(l);return await P(!0,!0),p},onSavePreset:async l=>{let p=await e.savePerformancePreset(l);return await P(!0,!0),p.snapshot},onDeletePreset:async l=>{let p=await e.deletePerformancePreset(l);return await P(!0,!0),p},onApplyPreset:async(l,p)=>{let F=await e.applyPerformancePreset(l,p);return await P(!0,!0),F},onSaveRule:async l=>{let p=await e.savePerformanceRule(l);return await P(!0,!0),p.snapshot},onDeleteRule:async l=>{let p=await e.deletePerformanceRule(l);return await P(!0,!0),p},onToggleRule:async(l,p)=>{let F=await e.togglePerformanceRule(l,p);return await P(!0,!0),F.snapshot},onApplyTemplate:async l=>{let p=await e.applyPerformanceTemplate(l);return await P(!0,!0),p},onConfirm:(l,p,F="\u786E\u5B9A",ue=!1)=>Oe(p,l,F,ue),onShowToast:l=>k(l)};async function be(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&we(t.performancePlan,ge);try{let p=await e.getPerformancePlans();we(p,ge)}catch(p){k(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${p.message}`)}}function $e(){let l=document.getElementById("fastForwardModal"),p=document.getElementById("fastForwardTargetHint");p&&t&&(p.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,l.classList.remove("hidden")}function x(l){let{generatedAtUtc:p,...F}=l.snapshot;return JSON.stringify({snapshot:F,adapters:l.adapters,modelsByAdapter:l.modelsByAdapter,connectedWaiterTaskIds:l.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:l.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:l.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:l.pendingMergeRetryTaskIds,testQueue:l.testQueue,mergeQueue:l.mergeQueue,performancePlan:l.performancePlan})}function R(l,p){if(t){k(`${l}\uFF1A${p}`);return}B.className="tree-page",B.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(l)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(p)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let F=document.getElementById("retryBootBtn");F&&(F.onclick=()=>{P(!1,!0)})}function H(){if(!t)return;let{snapshot:l,testQueue:p,mergeQueue:F}=t;document.getElementById("repoBadge").textContent=`${l.repositoryName} \xB7 ${l.baseBranch}`;let ue=Math.max(1,l.totalLogicalProcessors??16),J=l.testMaxCpuCores??0,K=J>0&&J<ue?`${J}\u6838`:"\u6EE1\u6838",de=document.getElementById("slotLiveDot");de.className=l.dispatchPaused?"live-dot is-warn":l.activeSlotCount>0?"live-dot is-run":"live-dot";let he=t.performancePlan?.currentMaxCpuPerformancePercent,Pe=he!=null&&he<100?` \xB7 CPU ${he}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${l.activeSlotCount}/${l.maxConcurrency} \xB7 ${K}${Pe}`;let Te=t.performancePlan?.recentEvents?.[0];b?Te&&Te.eventId!==v&&(v=Te.eventId,Te.triggerSource==="schedule"&&k(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${Te.presetName}\u300D\uFF1A${Te.summary}`)):(b=!0,v=Te?.eventId||null);let Ee=document.getElementById("menuPerfPlanMeta");if(Ee){let fe=t.performancePlan;fe?fe.enabled?fe.nextTrigger?Ee.textContent=`\u4E0B\u6B21 ${fe.nextTrigger.displayText}`:Ee.textContent=fe.presets.length>0?`${fe.presets.length} \u9884\u8BBE`:"":Ee.textContent="\u5DF2\u505C\u7528":Ee.textContent=""}let Ce=F?.active,Fe=F?.queued?.length??0,$t=p?.running||[],it=p?.queued?.length??0,lt=document.getElementById("queueLiveDot"),dt=document.getElementById("queuePillText");if(N.classList.remove("is-active","is-test-running","is-warn"),Ce){N.classList.add("is-active"),lt.className="live-dot is-merge";let fe=Fe+it;dt.textContent=`\u{1F500} #${Ce.taskId} ${Ce.stageLabel}${fe>0?` (+${fe})`:""}`}else if($t.length>0){N.classList.add("is-test-running"),lt.className="live-dot is-test";let fe=$t[0],Mn=(fe.totalStepCount||0)>0?` ${Math.min(fe.currentStepIndex||(fe.completedStepCount||0)+1,fe.totalStepCount)}/${fe.totalStepCount}`:"",xn=fe.estimatedRemainingMs?` ~${Me(fe.estimatedRemainingMs)}`:"",Wt=Math.max(0,$t.length-1)+it+Fe;dt.textContent=`\u{1F9EA} #${fe.taskId}${Mn}${xn}${Wt>0?` (+${Wt})`:""}`}else Fe>0||it>0?(N.classList.add("is-warn"),lt.className="live-dot is-warn",dt.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${Fe+it}`):(lt.className="live-dot",dt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Ft=document.getElementById("pauseDispatchBtn");Ft.textContent=l.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",Ft.className=l.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Nt=l.scheduledTasks||[],Ze=Nt.filter(fe=>fe.hasOverlapWarning),Ot=Nt.filter(fe=>fe.enabled).length;document.getElementById("menuScheduleMeta").textContent=Ze.length>0?`\u26A0 ${Ze.length} \u544A\u8B66`:Ot>0?`${Ot} \u542F\u7528`:"";let Tt=document.getElementById("toolsAlertBadge");Ze.length>0?(Tt.textContent=String(Ze.length),Tt.classList.remove("hidden")):Tt.classList.add("hidden");let qt=l.archivedTaskCount??0;ae.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${qt})`,document.getElementById("menuArchiveMeta").textContent=`${qt} \u6761`;let kn=He(l.tags||[]),Sn=f.selectedTagId!==null?String(f.selectedTagId):"";X.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...kn.map(fe=>`<option value="${fe.tag.id}">${"\u3000".repeat(fe.depth)}${a(fe.tag.name)}</option>`)].join(""),X.value=Sn;let Ue=0;f.timePreset!=="all"&&Ue++,f.filterTerminalOnly||Ue++,f.includeChildTags||Ue++,D.textContent=String(Ue),D.classList.toggle("hidden",Ue===0);let Pn=Ue>0||!!f.search.trim()||f.selectedTagId!==null;le.classList.toggle("hidden",!Pn);let kt=l.activeTotalTaskCount??l.tasks.length;re.textContent=l.tasks.length===kt?`\u5F53\u524D ${kt} \u6761`:`\u663E\u793A ${l.tasks.length} / ${kt} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),q(Ze),w.classList.contains("hidden")||It(w,t,se),E.classList.contains("hidden")||Et(E,t,se)}function q(l){if(!t)return;let{snapshot:p}=t,F=[];p.mergeLockTaskId&&F.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${p.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${p.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let K of l)F.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${K.lastTaskId||0}" title="${a(K.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${a(K.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${K.skippedCount} \u6B21\uFF09
        </button>
      `);let ue=p.staleSessionTaskIds||[];if(ue.length>0&&F.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ue[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${ue.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ue.slice(0,3).join(", #")}${ue.length>3?"\u2026":""}\uFF09
        </button>
      `),F.length===0){M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML=`
      <div class="alert-strip-items">${F.join("")}</div>
      ${l.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,M.querySelectorAll("[data-alert-unlock-lock]").forEach(K=>{K.onclick=()=>{let de=Number(K.dataset.alertUnlockLock);(async()=>await Oe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${de} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&se.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),M.querySelectorAll("[data-alert-schedule-task]").forEach(K=>{K.onclick=()=>{let de=Number(K.dataset.alertScheduleTask);de>0?Y(de,!1):t&&G.open(t)}}),M.querySelectorAll("[data-alert-jump-task]").forEach(K=>{K.onclick=()=>{Y(Number(K.dataset.alertJumpTask),!1)}});let J=M.querySelector("#alertOpenScheduleBtn");J&&(J.onclick=()=>{t&&G.open(t)})}function Q(){let l=new Map;return B.querySelectorAll("[data-col-scroll]").forEach(p=>{p.dataset.colScroll&&l.set(p.dataset.colScroll,p.scrollTop)}),{mainLeft:B.scrollLeft,mainTop:B.scrollTop,colScrolls:l}}function te(l){B.scrollLeft=l.mainLeft,B.scrollTop=l.mainTop,B.querySelectorAll("[data-col-scroll]").forEach(p=>{let F=p.dataset.colScroll;F&&l.colScrolls.has(F)&&(p.scrollTop=l.colScrolls.get(F))})}function U(){if(!t)return;H(),o||(o=!0,r=t.snapshot.tasks.some(F=>F.status==="Failed"||F.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let l=Q();i==="board"?(A.classList.remove("force-hidden"),yn(B,A,t,{activeMobileTab:r,doneColumnCollapsed:d,cancelledExpanded:y},{onSelectTask:p=>{Y(p,!1)},onForceWake:p=>{(async()=>{try{await e.forceWake(p,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${p} \u5DF2\u5F3A\u5236\u5524\u9192`),await P(!1,!0)}catch(F){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${F.message}`)}})()},onApprovePlan:p=>{(async()=>{try{await e.approvePlan(p,!0),k(`\u5DE5\u5355 #${p} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await P(!1,!0)}catch(F){k(`\u6279\u51C6\u5931\u8D25\uFF1A${F.message}`)}})()},onRetryTask:p=>{(async()=>{try{await e.retryTask(p),k(`\u5DE5\u5355 #${p} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await P(!1,!0)}catch(F){k(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${F.message}`)}})()},onStartTaskNow:p=>{(async()=>{try{await e.startTaskNow(p),k(`\u5DE5\u5355 #${p} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await P(!1,!0)}catch(F){k(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${F.message}`)}})()},onArchiveTask:(p,F)=>{(async()=>{try{let ue=await e.archiveTask(p,F);k(ue.message||(F?`\u5DE5\u5355 #${p} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${p} \u5DF2\u53D6\u6D88\u5F52\u6863`)),F&&s===p&&Z(),await P(!1,!0),_.refreshIfOpen()}catch(ue){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ue.message}`)}})()},onBulkArchiveDone:p=>{p.length&&(async()=>{k(`\u6B63\u5728\u5F52\u6863 ${p.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let F=await e.archiveTasksBatch(p,!0);s!==null&&p.includes(s)&&Z(),k(F.message||`\u5DF2\u5F52\u6863 ${F.archivedTaskCount??p.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await P(!1,!0),_.refreshIfOpen()}catch(F){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${F.message}`)}})()},onMobileTabChange:p=>{r=p,U()},onToggleDoneCollapsed:()=>{d=!d,U()},onToggleCancelledExpanded:()=>{y=!y,U()}}),te(l)):i==="tree"?(A.classList.add("force-hidden"),Rt(B,t,p=>{Y(p,!1)},p=>{t&&ne.openCreate(t,p)}),te(l)):(A.classList.add("force-hidden"),n?$n(B,n,t.snapshot.tags||[],{onSelectTask:p=>{Y(p,!1)},includeArchived:$,onToggleIncludeArchived:()=>{$=!$,P(!1,!0)}}):(B.className="tree-page",B.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),yt(),L.refresh(t),z.refresh(t),G.refresh(t)}async function Y(l,p){try{s=l;let F=await e.getTask(l),ue=new Map((t?.snapshot.tasks||[]).map(de=>[de.id,de])),J=t?.mergeQueue?.active??null,K=t?.mergeQueue?.queued?.find(de=>de.taskId===l);an(F,e,{onRefresh:()=>P(!0,!0),onSelectTask:de=>{Y(de,!1)},onEditTask:(de,he)=>{t&&ne.openEdit(t,de,he)},onCreateSubtask:de=>{t&&ne.openCreate(t,de)},onCloseDrawer:Z},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:ue,activeMerge:J,mergeQueueEntry:K}),yt()}catch(F){p||k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${F.message}`)}}async function P(l=!1,p=!1){if(!T){T=!0;try{let F=Mt(f,!1),ue=await e.getSnapshot(F),J=x(ue),K=p||!t||J!==I;t=ue,I=J;let de=!1;if(i==="timeline"){let he=Mt(f,$),Pe=await e.getTimeline(he),Te=JSON.stringify(Pe);de=p||!n||Te!==u,n=Pe,u=Te}K||de?U():H(),s!==null&&await Y(s,!0)}catch(F){let ue=F.message||String(F);t?l||k(`\u5237\u65B0\u5931\u8D25\uFF1A${ue}`):R("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ue)}finally{T=!1}}}let W=(l,p,F)=>{let ue=l.classList.contains("hidden");if(S(l),!ue){l.classList.add("hidden");return}F&&F(),l.classList.remove("hidden"),pn(l,p)};N.onclick=l=>{l.stopPropagation(),W(w,N,()=>{t&&It(w,t,se)})},m.onclick=l=>{l.stopPropagation(),W(E,m,()=>{t&&Et(E,t,se)})},g.onclick=l=>{l.stopPropagation(),W(j,g)},C.onclick=l=>{l.stopPropagation(),W(c,C)},document.addEventListener("click",l=>{let p=l.target;!w.contains(p)&&!E.contains(p)&&!j.contains(p)&&!c.contains(p)&&S()}),document.getElementById("refreshBtn").onclick=()=>{P(!1,!0)},document.getElementById("createBtn").onclick=()=>{S(),t&&ne.openCreate(t,null)},ae.onclick=()=>{S(),_.open()},document.getElementById("menuArchiveBtn").onclick=()=>{S(),_.open()},document.getElementById("menuPerfPlanBtn").onclick=()=>{S(),be()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{S(),$e()},document.getElementById("menuScheduleBtn").onclick=()=>{S(),t&&G.open(t)},document.getElementById("menuTagBtn").onclick=()=>{S(),t&&L.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{S(),t&&z.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{S(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",l=>{l.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",l=>{l.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let l=document.getElementById("confirmFastForwardBtn"),p=document.getElementById("fastForwardCleanUntracked").checked;l.disabled=!0,l.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(p).then(F=>(document.getElementById("fastForwardModal").classList.add("hidden"),k(F.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),P(!1,!0))).catch(F=>{k(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${F.message}`)}).finally(()=>{l.disabled=!1,l.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=Z,document.getElementById("detailDrawer").addEventListener("click",l=>{l.target===document.getElementById("detailDrawer")&&Z()});let me=l=>{i!==l&&(i=l,U(),l==="timeline"&&P(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>me("board"),document.getElementById("viewTreeBtn").onclick=()=>me("tree"),document.getElementById("viewTimelineBtn").onclick=()=>me("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let l=!t.snapshot.dispatchPaused;se.onUpdateRuntime(l).then(()=>{k(l?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},O.onchange=()=>{f.timePreset=O.value,ee.classList.toggle("hidden",f.timePreset!=="custom"),P(!1,!0)},oe.onchange=()=>{f.customFrom=oe.value,P(!1,!0)},pe.onchange=()=>{f.customTo=pe.value,P(!1,!0)},ie.onchange=()=>{f.filterTerminalOnly=ie.checked,P(!1,!0)},X.onchange=()=>{f.selectedTagId=X.value?Number(X.value):null,P(!1,!0)},ce.onchange=()=>{f.includeChildTags=ce.checked,P(!1,!0)},ye.oninput=()=>{f.search=ye.value,window.clearTimeout(h),h=window.setTimeout(()=>{P(!0,!0)},250)},le.onclick=()=>{f.timePreset="all",f.customFrom="",f.customTo="",f.filterTerminalOnly=!0,f.search="",f.selectedTagId=null,f.includeChildTags=!0,O.value="all",ee.classList.add("hidden"),oe.value="",pe.value="",ie.checked=!0,X.value="",ce.checked=!0,ye.value="",P(!1,!0)},document.getElementById("attachForm").addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let p=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${p.id}`),await P(!1,!0)}catch(p){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${p.message}`)}})()}),window.addEventListener("keydown",l=>{let p=l.target?.tagName,F=p==="INPUT"||p==="TEXTAREA"||p==="SELECT";if(l.key==="Escape"){S();for(let ue of["taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let J=document.getElementById(ue);if(J&&!J.classList.contains("hidden")){J.classList.add("hidden");return}}if(s!==null){Z();return}_.isOpen()&&_.close();return}F||l.ctrlKey||l.metaKey||l.altKey||(l.key==="/"?(l.preventDefault(),ye.focus(),ye.select()):l.key==="1"?me("board"):l.key==="2"?me("tree"):l.key==="3"&&me("timeline"))}),window.addEventListener("error",l=>{R("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",l.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",l=>{let p=l.reason instanceof Error?l.reason.message:String(l.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");R("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",p)}),(async()=>{try{await e.connect(l=>{t=l,I=x(l),U()},()=>{P(!0,!1)},l=>{let p=document.getElementById("bootSubText");p&&!t&&(p.textContent=l)}),t||await P(!1,!0)}catch(l){R("\u8FDE\u63A5 AgentBoard \u5931\u8D25",l.message||String(l))}})()}function Dt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function V(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var bt=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return V(`/api/board${Dt(t)}`)}listArchivedTasks(t){return V(`/api/tasks/archived${Dt(t)}`)}getTask(t){return V(`/api/tasks/${t}`)}createTask(t){return V("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return V(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return V("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return V(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return V(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return V(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return V(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return V(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return V(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return V(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return V(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return V(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return V("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return V(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return V(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return V(`/api/analytics/timeline${Dt(t)}`)}inspectCommits(t){return V(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return V(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return V(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption);let i=await fetch("/api/attachments",{method:"POST",body:s}),r=await i.text(),o=r?JSON.parse(r):{};if(!i.ok)throw new Error(o.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return o}deleteAttachment(t){return V(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}createTag(t){return V("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return V(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return V(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,s,i){return V("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return V(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,r){return V("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:r})})}listOrphanWorktrees(){return V("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return V("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return V("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return V("/api/performance-plans")}setPerformancePlanEnabled(t){return V("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return V("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return V(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return V(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return V("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return V(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return V(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return V("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return V("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return V(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return V(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return V(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return V(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return V(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return V("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return V("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return V(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return V(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}};Tn(new bt);})();
