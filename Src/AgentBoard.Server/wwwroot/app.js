(()=>{var kt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],ve={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ue={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},Ut={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ae(e){return e?e.slice(0,10):""}function ke(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function dt(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let r=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${r}-${o} ${a}:${i}`}function St(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${r}:${o}`}function we(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),r=n%60;return r>0?`${i}h ${r}m`:`${i}h`}function Me(e){return e==null||!Number.isFinite(e)?"":we(Math.max(0,e)/1e3)}function ct(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${we(t)}`}var Wt=4500,Pn=1e4;function Mn(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function S(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Mn(e),i=t?.durationMs??(a?Pn:Wt);n._duration=i;let r=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{r(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Wt)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,r()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a),n.innerHTML=`<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let l=n.querySelector(".toast-close-btn");l&&(l.onclick=()=>{r(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function je(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){S(e);return}navigator.clipboard.writeText(e).then(()=>S(`${t}\uFF1A${e}`)).catch(()=>S(e))}function Le(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let l=o.parentId&&n.has(o.parentId)?o.parentId:null,b=t.get(l)||[];b.push(o),t.set(l,b)}for(let o of t.values())o.sort((l,b)=>l.sortOrder-b.sortOrder||l.id-b.id);let a=[],i=new Set,r=(o,l,b)=>{let T=t.get(o)||[];for(let $ of T){if(i.has($.id))continue;i.add($.id);let f=b?`${b} / ${$.name}`:$.name;a.push({tag:$,depth:l,fullPath:f}),r($.id,l+1,f)}};return r(null,0,""),a}function Pt(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date;if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(a.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(a.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function Ne(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let a=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),o=document.getElementById("confirmModalOkBtn"),l=document.getElementById("confirmModalCancelBtn"),b=document.getElementById("confirmModalCloseBtn");return!a||!i||!r||!o||!l||!b?Promise.resolve(!1):(i.textContent=t,r.textContent=e,o.textContent=n,a.classList.remove("hidden"),new Promise(T=>{let $=!1,f=u=>{$||($=!0,a.classList.add("hidden"),o.onclick=null,l.onclick=null,b.onclick=null,a.onclick=null,window.removeEventListener("keydown",A,!0),T(u))},A=u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),f(!1))};o.onclick=()=>f(!0),l.onclick=()=>f(!1),b.onclick=()=>f(!1),a.onclick=u=>{u.target===a&&f(!1)},window.addEventListener("keydown",A,!0),o.focus()}))}function Ze(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var Oe=40;function jt(e,t){let n=document.getElementById("archiveDrawer"),a=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),r=document.getElementById("archiveSummaryText"),o=document.getElementById("archiveListContainer"),l=document.getElementById("archivePrevBtn"),b=document.getElementById("archiveNextBtn"),T=document.getElementById("archivePageInfo"),$=0,f=0,A="",u,v=!1,y=()=>!n.classList.contains("hidden");async function g(){if(!v){v=!0,o.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let I=await e.listArchivedTasks({search:A.trim()||void 0,limit:Oe,offset:$});f=I.totalCount,a.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${f} \u6761\uFF09`,C(I.tasks)}catch(I){o.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${s(I.message)}</div>`}finally{v=!1}}}function C(I){let w=f===0?0:$+1,x=Math.min(f,$+I.length);r.textContent=f>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${w}\u2013${x} \u6761\uFF0C\u5171 ${f} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:A.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let E=Math.max(1,Math.ceil(f/Oe)),_=Math.floor($/Oe)+1;if(T.textContent=`\u7B2C ${_} / ${E} \u9875`,l.disabled=$<=0,b.disabled=$+Oe>=f,I.length===0){o.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}o.innerHTML=I.map(d=>`
      <div class="archive-row" data-archive-open="${d.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${d.id}</span>
            <span class="status-badge st-${s(d.status)}">${s(ve[d.status]||d.status)}</span>
            <span class="archive-row-title" title="${s(d.title)}">${s(d.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${s(ke(d.archivedAtUtc||d.updatedAtUtc))}</span>
            ${d.mergedCommitHash?`<span class="tag tag-hash">${s(Ae(d.mergedCommitHash))}</span>`:""}
            ${d.deliveredBranchHash&&!d.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ae(d.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${d.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),o.querySelectorAll("[data-archive-open]").forEach(d=>{d.onclick=()=>t.onSelectTask(Number(d.dataset.archiveOpen))}),o.querySelectorAll("[data-unarchive-id]").forEach(d=>{d.onclick=R=>{R.stopPropagation();let m=Number(d.dataset.unarchiveId);(async()=>{try{let p=await e.archiveTask(m,!1,!1);S(p.message||`\u5DE5\u5355 #${m} \u5DF2\u53D6\u6D88\u5F52\u6863`),await g(),await t.onBoardChanged()}catch(p){S(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${p.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{g()},n.addEventListener("click",I=>{I.target===n&&n.classList.add("hidden")}),l.onclick=()=>{$<=0||($=Math.max(0,$-Oe),g())},b.onclick=()=>{$+Oe>=f||($+=Oe,g())},i.oninput=()=>{A=i.value,$=0,window.clearTimeout(u),u=window.setTimeout(()=>{g()},260)},{open:()=>{$=0,n.classList.remove("hidden"),g()},close:()=>{n.classList.add("hidden")},isOpen:y,refreshIfOpen:()=>{y()&&g()}}}function _t(e,t){return t.priority-e.priority||e.id-t.id}function ut(e,t){if(e.length<=1)return{nodes:e.map(d=>({task:d,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(d.dependencyIds||[]).filter(R=>R!==d.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(d=>d.id)),a=new Map(e.map(d=>[d.id,d])),i=new Map,r=new Map,o=new Map,l=new Map,b=new Map;for(let d of e)i.set(d.id,[]),r.set(d.id,[]),o.set(d.id,[]),l.set(d.id,0),b.set(d.id,[]);let T=new Map,$=(d,R)=>{let m=T.get(d);if(m)return m;if(R.has(d))return new Set;R.add(d);let p=new Set,B=t?.get(d);if(B)for(let q of B.dependencyIds||[])if(n.has(q))p.add(q);else for(let Z of $(q,R))p.add(Z);return R.delete(d),T.set(d,p),p},f=!1;for(let d of e){let R=new Set,m=i.get(d.id),p=r.get(d.id),B=o.get(d.id);for(let q of d.dependencyIds||[])if(q!==d.id){if(n.has(q))m.includes(q)||m.push(q),R.add(q);else if(B.includes(q)||B.push(q),t){let Z=$(q,new Set);for(let oe of Z)oe!==d.id&&!m.includes(oe)&&!p.includes(oe)&&(p.push(oe),R.add(oe))}}for(let q of R)f=!0,b.get(q).push(d.id),l.set(d.id,(l.get(d.id)||0)+1)}let A=new Map,u=[];for(let d of e)A.set(d.id,0),(l.get(d.id)||0)===0&&u.push(d);let v=()=>{u.sort((d,R)=>(A.get(d.id)||0)-(A.get(R.id)||0)||_t(d,R))};v();let y=[];for(;u.length>0;){let d=u.shift();y.push(d.id);let R=A.get(d.id)||0,m=!1;for(let p of b.get(d.id)||[]){let B=Math.max(A.get(p)||0,R+1);A.set(p,B);let q=(l.get(p)||0)-1;l.set(p,q),q===0&&(u.push(a.get(p)),m=!0)}m&&v()}let g=new Set(y),C=y.reduce((d,R)=>Math.max(d,A.get(R)||0),0),I=e.filter(d=>!g.has(d.id)),w=I.length>0;w&&I.sort((d,R)=>(l.get(d.id)||0)-(l.get(R.id)||0)||_t(d,R));let x=[];for(let d of y)x.push({task:a.get(d),waveIndex:A.get(d)||0,inSiblingDeps:i.get(d)||[],indirectSiblingDeps:r.get(d)||[],externalDeps:o.get(d)||[],inCycle:!1});let E=y.length>0?C+1:0;for(let d of I)x.push({task:d,waveIndex:E,inSiblingDeps:i.get(d.id)||[],indirectSiblingDeps:r.get(d.id)||[],externalDeps:o.get(d.id)||[],inCycle:!0});let _=x.length>0?Math.max(...x.map(d=>d.waveIndex))+1:0;return{nodes:x,waveCount:_,hasInternalDeps:f,hasCycle:w}}var wn=25*1024*1024;function et(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Vt(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Qt(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=In(e.type,t),r=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${r}_${a}${i}`,{type:e.type||"application/octet-stream"})}function In(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function mt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(Qt(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Qt(a))}return t}function xn(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function tt(e,t,n){let a=[],i=n?.maxCount??50,r=n?.currentCount??0;for(let o of e){if(r>=i){S(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(o.size<=0){S(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${o.name}`,{isError:!0});continue}if(o.size>wn){S(`\u6587\u4EF6 ${o.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(o,{taskId:n?.taskId});a.push(l),r++}return a}function Mt(e,t,n){if(!e||e.length===0)return"";let a=e.filter(T=>T.isImage),i=e.filter(T=>!T.isImage),r=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",l=a.length>0?`
      <div class="att-image-grid ${o}">
        ${a.map(T=>{let $=t.getCachedAttachmentPreviewUrl(T),f=$?`src="${s($)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(T.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(T.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(T.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(T.id)}" ${f} alt="${s(T.fileName)}" loading="lazy" />
                ${$?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(T.fileName)} (${et(T.sizeBytes)})">${s(T.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(T.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B\u4F1A\u8BDD read_file \u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(T.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${r?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(T.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",b=i.length>0?`
      <div class="att-file-list">
        ${i.map(T=>`
          <div class="att-file-row" data-att-id="${s(T.id)}">
            <span class="att-file-icon">${Vt(T)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(T.fileName)}">${s(T.fileName)}</span>
              <span class="att-size">${et(T.sizeBytes)} \xB7 ${s(T.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(T.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(T.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${r?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(T.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${b}</div>`}function pt(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Vt(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${et(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${et(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function En(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let r=i.dataset.attImgId;if(!r)return;let o=a.get(r);if(!o||!o.isImage)return;let l=n.getCachedAttachmentPreviewUrl(o);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(b=>{i.src=b,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let b=i.parentElement?.querySelector(".att-img-loading");b&&(b.textContent="\u9884\u89C8\u5931\u8D25")}))})}function _e(e,t,n,a){let i=new Map(t.map(r=>[r.id,r]));En(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let l=i.get(r.dataset.attPreview||"");l&&(l.isImage?Bn(l,n):n.downloadAttachment(l).catch(b=>S(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${b.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let l=i.get(r.dataset.attCopyPath||"");l&&je(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let l=i.get(r.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(b=>S(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${b.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let l=i.get(r.dataset.attDelete||"");l&&Promise.resolve(a.onDelete(l)).catch(b=>S(`\u5220\u9664\u5931\u8D25\uFF1A${b.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(r=>{r.onclick=o=>{o.stopPropagation();let l=i.get(r.dataset.attRemovePending||"");l&&Promise.resolve(a.onRemovePending(l)).catch(b=>S(`\u79FB\u9664\u5931\u8D25\uFF1A${b.message}`))}})}var zt=!1;function Bn(e,t){let n=document.getElementById("imageLightbox"),a=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),o=document.getElementById("lightboxCopyPathBtn"),l=document.getElementById("lightboxDownloadBtn"),b=document.getElementById("closeLightboxBtn");if(!n||!a||!i||!r)return;i.textContent=`${e.fileName} (${et(e.sizeBytes)})`,r.textContent=e.storagePath,a.alt=e.fileName;let T=t.getCachedAttachmentPreviewUrl(e);T?a.src=T:(a.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(f=>{a.src=f}).catch(f=>{S(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${f.message}`)}));let $=()=>{n.classList.add("hidden")};b&&(b.onclick=$),n.onclick=f=>{f.target===n&&$()},o&&(o.onclick=()=>je(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),l&&(l.onclick=()=>{t.downloadAttachment(e).catch(f=>S(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${f.message}`))}),zt||(zt=!0,window.addEventListener("keydown",f=>{f.key==="Escape"&&!n.classList.contains("hidden")&&$()})),n.classList.remove("hidden")}function Qe(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=xn(a.dataTransfer);i.length>0&&t(i)}}function ze(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?a++:i++;let r=e.length-n,o=r>0?Math.round(t*1e3/r)/10:0;return{totalCount:e.length,effectiveTotalCount:r,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:o}}function Ve(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,r=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&o.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&o.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&o.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=o.join(" \xB7 "),b=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",T=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${s(l)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${r}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(T)} \xB7 ${n}%</span>
        ${b}
      </span>
    `;if(t==="detail"){let $=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&$.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&$.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&$.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(l)}">
        <div class="subtask-progress-head">
          <span>${$.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${r}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(T)} ${b}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${r}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Jt(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Kt(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Gt(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Yt(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,r=1/n*100,l=t.find(T=>T.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let T=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),$=Math.min(.95,Math.max(.08,T/l));return{pct:Math.min(97,Math.max(5,Math.round(i+r*$))),basePct:i,spanPct:r,currentStepEstMs:l}}let b=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(b/n*100))),basePct:i,spanPct:r,currentStepEstMs:l}}function nt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return we(Math.max(0,(a-n)/1e3))}function Cn(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${Me(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Me(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}</span>`}).join("")}
    </div>
  `}function gt(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),r=Array.from({length:a},($,f)=>`<span class="merge-stage-seg ${f+1<i?"is-done":f+1===i?"is-active":""}"></span>`).join(""),o=nt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",b=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",T=n&&n.status==="Running"?st(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(l)}">${s(o)}${s(l)}</span>
        </div>
        <div class="merge-stage-segs">${r}</div>
        ${b}
      </div>
      ${T}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Me(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function st(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Gt(e);if(e.status==="Running"){let r=Yt(e),o=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),b=o>0?`${l}/${o}`:"\u6267\u884C\u4E2D",$=e.plannedSteps?.find(g=>g.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,f=e.startedAtUtc||"",A=e.estimatedTotalMs||0,u=nt(f),v=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",y=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${b}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||$}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s($)}</strong> (${s(b)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(f)}"
            data-live-est-ms="${A>0?A:""}">${s(u)}${s(v)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${y}"
            style="width:${r.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||f)}"
            data-live-bar-est-ms="${r.currentStepEstMs}"
            data-live-bar-base-pct="${r.basePct.toFixed(1)}"
            data-live-bar-span-pct="${r.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Cn(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let r=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Me(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${r}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(r)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let r=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",o=nt(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Xt(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,b)=>`<span class="merge-stage-seg ${b+1<a?"is-done":b+1===a?"is-active":""}"></span>`).join(""),r=nt(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Me(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function Zt(e){if(!e)return"";let t=Gt(e),n=Yt(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,r=nt(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",b=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,T=b?`
      <div class="test-step-list">
        ${b.map(f=>{let A=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",u=f.status==="Succeeded"?"\u2713":f.status==="Running"?"\u27F3":f.status==="Failed"?"\u2715":"\u25CB",v="";if(f.actualDurationMs)v=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` \xB7 exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let y=f.estimatedDurationMs?` / \u9884\u8BA1 ~${Me(f.estimatedDurationMs)}`:"";v=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(y)}">\u8FDB\u884C\u4E2D${s(y)}</span>`}else f.estimatedDurationMs?v=`\u9884\u8BA1 ~${Me(f.estimatedDurationMs)}`:v=f.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${A}" title="${s(f.command)}">
              <span>${u} [${f.index}] <strong>${s(f.shortLabel)}</strong> <span class="text-faint mono">${s(f.command)}</span></span>
              <span class="test-progress-meta">${v}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,A)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"\u2713":"\u2715"} [${A+1}] ${s(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} \xB7 ${(f.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",$=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Me(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(o)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${r?` \xB7 ${s(r)}`:""}${s($)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${s(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${s(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${i}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${l}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`<div class="text-faint mono" style="margin-top:2px;">\u65E5\u5FD7\uFF1A${s(e.logFilePath)}</div>`:""}
        ${T}
      </div>
    </div>
  `}var wt=null,tn=new Map,ft=new Set,ht=new Map,Fe=0;function nn(){wt=null,Fe=0}function sn(e,t,n,a){let{detail:i,sessionOpenHint:r}=e,o=i.task,l=document.getElementById("detailBody"),b=document.getElementById("detailId");b.textContent=`#${o.id}`,b.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"?"task-key-warn":""}`,b.onclick=()=>je(`#${o.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let T=document.getElementById("detailStatus");if(T.textContent=ve[o.status]||o.status,T.className=`status-badge st-${o.status}`,document.getElementById("detailTitle").textContent=o.title,!(wt===o.id&&!!l.querySelector("#detailSlotTop"))){wt=o.id,l.innerHTML=`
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
    `;let v=tn.get(o.id);if(v){let y=document.getElementById("commitInspectArea");y&&(y.innerHTML=on(v))}Ln(o.id,t,n)}let f=l.scrollTop,A=document.getElementById("detailMsgList"),u=A.scrollTop;an(e,t,n,a,r),l.scrollTop=f,A.scrollTop=u,document.getElementById("detailDrawer").classList.remove("hidden")}function an(e,t,n,a,i){let{detail:r,liveSessionState:o,waiterConnected:l,collabWaiterConnected:b,mergeWaiterConnected:T,pendingMergeRetry:$,isStaleSession:f,sessionActivity:A}=e,u=r.task,v=[];if(["Done","Cancelled"].includes(u.status)||v.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),u.status==="Draft"&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),u.status==="Queued"){let M=(r.prerequisites||[]).filter(W=>W.status!=="Done"&&W.status!=="Cancelled"),D=M.length>0,H=D?`\u524D\u7F6E\u4F9D\u8D56 ${M.map(W=>`#${W.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";v.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${D?"disabled":""} title="${s(H)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}u.status==="Waiting"&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),u.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(u.status)&&v.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),u.status==="PlanReady"&&v.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),u.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(u.status)&&v.push(`<button type="button" class="btn btn-sm" id="actMerge">${u.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(u.status)&&v.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let y=u.executionMode!=="ExternalSession"&&["Running","Planning"].includes(u.status)&&!u.sessionId,g=o==="NotFound";u.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(u.status)&&(f||y||g)&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(u.status==="Failed"||u.status==="Cancelled")&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),v.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let I=(r.subtasks?.length||0)>0;u.isArchived?(v.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),I&&v.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${r.subtasks.length})</button>`)):(v.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),I&&v.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${r.subtasks.length})</button>`));let w=[];u.isArchived&&w.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${ke(u.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),$&&w.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let x=a.schedules.filter(M=>M.hasOverlapWarning&&M.lastTaskId===u.id);for(let M of x)w.push(`<div class="banner banner-err">\u26A0 ${s(M.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${M.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);y?w.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):g?w.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&w.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),r.unreadMessageCount>0&&!b&&w.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${r.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let E=a.activeMerge&&a.activeMerge.taskId===u.id?a.activeMerge:null,_=u.status==="MergeQueued"||E?Xt(E,a.mergeQueueEntry):"",d=Zt(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${v.join("")}</div>
    ${w.join("")}
    ${_}
    ${d}
  `;let R=r.tags?.length?r.tags.map(M=>`<span class="tag tag-custom" style="border-color:${s(M.color)};color:${s(M.color)};">${s(M.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',m=r.parentTask?`<button type="button" class="link-chip" data-jump-task="${r.parentTask.id}">\u2191 #${r.parentTask.id} [${s(ve[r.parentTask.status]||r.parentTask.status)}] ${s(r.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',p=u.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${u.waitingForTaskIds?.length?u.waitingForTaskIds.map(M=>`#${M}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(u.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${s(ct(u.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${b?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${u.waitReason?`<br/>\u539F\u56E0\uFF1A${s(u.waitReason)}`:""}
      </div>
    `:"",B=u.scheduledTaskId?a.schedules.find(M=>M.id===u.scheduledTaskId):null,q=u.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(B?`${B.name} (#${B.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${u.scheduledTaskId}`)}</span>
        ${u.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(u.scheduledIssueKey)}</span>`:""}
        ${Dn(B)}
      </div>
    `:"",Z=u.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${T?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",oe=Array.from(new Set([...u.sessionIds||[],...u.sessionId?[u.sessionId]:[]].filter(Boolean))),pe=oe.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${oe.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${oe.map(M=>`<code>${s(M)}</code>`).join("\u3001")}</div>`:"",ie=An(r.stageSpans||[]),Y=r.attachments||[],ce=["Done","Cancelled"].includes(u.status),ye=Y.length>0?Mt(Y,t,{canDelete:!ce}):`<div class="text-muted" style="font-size:12px;">${ce?"\u8BE5\u5DE5\u5355\u672A\u9644\u5E26\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6":"\u6682\u65E0\u53C2\u8003\u56FE\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u6309\u94AE\u6216\u76F4\u63A5\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\u6DFB\u52A0"}</div>`;document.getElementById("detailSlotInfo").innerHTML=`
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(u.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u53C2\u8003\u56FE\u4E0E\u6587\u4EF6\u9644\u4EF6\uFF08${Y.length}\uFF09</h3>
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
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${R}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${m}</div>
        ${q}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${u.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${u.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${u.priority}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(u.adapterName)} / <strong>${s(u.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${s(u.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${u.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${Z}
        ${p}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(u.sessionTitle||"-")}${o?` [${s(o)}]`:""}${Rn(A)}<br/>
          ${A?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(ke(A.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${pe}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(u.branchName||"-")}<br/>${s(u.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${u.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(u.mergedCommitHash)}`:u.deliveredBranchHash?`\u5206\u652F\uFF1A${s(u.deliveredBranchHash)}`:"-"}
        </div>
        ${u.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(u.planSummary)}${u.planDocPath?`
${s(u.planDocPath)}`:""}</div>`:""}
        ${u.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(u.completionSummary)}</div>`:""}
        ${u.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(u.lastError)}</div>`:""}
      </div>
    </div>
    ${ie}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${r.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(r.messages||[]).some(M=>!M.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let re=document.getElementById("detailMsgList"),le=[];re.innerHTML=(r.messages||[]).length>0?r.messages.map(M=>{let D=M.senderRole==="User"?"\u7528\u6237":M.fromTaskId?`\u5DE5\u5355 #${M.fromTaskId}`:M.senderRole,H=M.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':M.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',W=M.attachments||[];W.length>0&&le.push(...W);let Q=W.length>0?`<div class="msg-attachments">${Mt(W,t,{canDelete:!1,compact:!0})}</div>`:"",te=M.content?`<div class="msg-body">${s(M.content)}</div>`:W.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${M.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(D)}</strong> \xB7 <span class="tag">${s(Ut[M.kind]||M.kind)}</span> ${H}</span>
              <span class="text-muted">${ke(M.createdAtUtc)}</span>
            </div>
            ${te}
            ${Q}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',le.length>0&&_e(re,le,t);let F=new Map(a.allTasksById);for(let M of r.subtasks||[])F.set(M.id,M);let ne=(r.subtasks||[]).filter(M=>!M.isArchived),k=(r.subtasks||[]).filter(M=>M.isArchived),X=r.subtaskProgress||ze(r.subtasks||[]),ee=Ve(X,"detail"),L=M=>{if(M.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let D=ut(M,F),H=D.hasInternalDeps&&D.waveCount>1,W=new Map;for(let U of D.nodes)W.set(U.waveIndex,(W.get(U.waveIndex)||0)+1);let Q=-1,te=[];D.hasCycle&&te.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let U of D.nodes){if(H&&U.waveIndex!==Q){Q=U.waveIndex;let j=W.get(U.waveIndex)||1,ue=U.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${U.waveIndex+1} \u6279${j>1?` \xB7 \u53EF\u5E76\u884C \xD7${j}`:""}`;te.push(`<div class="wave-group-head"><span class="wave-pill">${s(ue)}</span></div>`)}let G=U.task,P=[...U.inSiblingDeps.map(j=>en(j,F,!1)),...U.externalDeps.map(j=>en(j,F,!0))].join("");te.push(`
        <div class="subtask-row" data-jump-task="${G.id}">
          <span class="task-key task-key-sm">#${G.id}</span>
          <span class="status-badge st-${s(G.status)}">${s(ve[G.status]||G.status)}</span>
          <span style="flex:1;min-width:120px;">${s(G.title)}</span>
          ${P}
          ${G.mergedCommitHash?`<span class="tag tag-hash">${s(Ae(G.mergedCommitHash))}</span>`:""}
          ${!G.mergedCommitHash&&G.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ae(G.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return te.join("")},z=ft.has(u.id),O=k.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${k.length})</span>
        <span>${z?"\u25BE":"\u25B8"}</span>
      </button>
      ${z?`<div class="stack-sm">${L(k)}</div>`:""}
    `:"",se=r.prerequisites.length?r.prerequisites.map(M=>`
        <div class="subtask-row" data-jump-task="${M.taskId}">
          <span class="task-key task-key-sm">#${M.taskId}</span>
          <span class="status-badge st-${s(M.status)}">${s(ve[M.status]||M.status)}</span>
          <span>${s(M.title)}</span>
          ${M.mergedCommitHash?`<span class="tag tag-hash">${s(Ae(M.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',ae=r.dependents.length?r.dependents.map(M=>`<button type="button" class="link-chip" data-jump-task="${M.id}">#${M.id} ${s(M.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ne.length}${k.length>0?` \xB7 \u5DF2\u5F52\u6863 ${k.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ee}
      <div class="stack-sm">${L(ne)}</div>
      ${O}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${se}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${ae}</div>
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
    `:ge||(be.innerHTML="");let Te=r.events.slice().reverse().map(M=>`
    <div class="event-item">
      <div class="event-time">${ke(M.createdAtUtc)} \xB7 ${s(M.kind)}</div>
      <div>${s(M.message)}</div>
      ${M.detail?`<pre class="event-detail">${s(M.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${r.events.length} \u6761\uFF09</h3>
      <div>${Te}</div>
    </div>
  `,Hn(u,i,t,n,e,a)}function en(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${r}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${ve[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function An(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let l=new Date(o.startedAtUtc).getTime(),b=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(b-l)/1e3)}}),a=n.reduce((o,l)=>o+l.sec,0)||1,i=n.map(({span:o,sec:l})=>{let b=l/a*100,T=Ue[o.status]||"#64748b",$=`${ve[o.status]||o.status}\uFF08\u7B2C${o.attempt}\u6B21\uFF09\uFF1A${we(l)}`;return`<div style="width:${b.toFixed(2)}%;background:${T};height:100%;" title="${s($)}"></div>`}).join(""),r=n.map(({span:o,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ue[o.status]||"#64748b"};margin-right:5px;"></i>${s(ve[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${ke(o.startedAtUtc)} \u2192 ${o.endedAtUtc?ke(o.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${we(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${we(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${r}</div>
    </div>
  `}function on(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${ke(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Ln(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let y=document.getElementById("commitInspectArea");y.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let g=await t.inspectCommits(e);tn.set(e,g),y.innerHTML=on(g)}catch(g){y.innerHTML=`<div class="banner banner-err">${s(g.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),r=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),b=document.getElementById("msgAddImgBtn"),T=document.getElementById("msgAddFileBtn"),$=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),A=()=>ht.get(e)||[],u=()=>{if(!o)return;let y=A();o.classList.toggle("hidden",y.length===0&&Fe===0);let g=Fe>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Fe} \u4E2A\u9644\u4EF6...</span>`:"";o.innerHTML=pt(y,t)+g,_e(o,y,t,{onRemovePending:async C=>{let I=A().filter(w=>w.id!==C.id);ht.set(e,I),u(),await t.deleteAttachment(C.id).catch(()=>{})}})},v=async y=>{if(y.length!==0){Fe+=y.length,u();try{let g=A(),C=await tt(y,t,{maxCount:10,currentCount:g.length});C.length>0&&(ht.set(e,[...g,...C]),S(`\u5DF2\u9644\u52A0 ${C.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(g){S(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${g.message}`)}finally{Fe=Math.max(0,Fe-y.length),u()}}};u(),b&&$&&(b.onclick=()=>{$.value="",$.click()},$.onchange=()=>{let y=$.files?Array.from($.files):[];y.length>0&&v(y)}),T&&f&&(T.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let y=f.files?Array.from(f.files):[];y.length>0&&v(y)}),r&&Qe(r,y=>{v(y)}),l&&l.addEventListener("paste",y=>{let g=mt(y.clipboardData);g.length>0&&(y.preventDefault(),v(g))}),i&&(i.onsubmit=y=>{y.preventDefault(),(async()=>{try{if(Fe>0){S("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let g=document.getElementById("msgKind").value,C=document.getElementById("msgContent"),I=C.value.trim(),w=A();if(!I&&w.length===0){S("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,I,g,w.map(x=>x.id)),C.value="",ht.delete(e),u(),S(w.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${w.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(g){S(`\u53D1\u9001\u5931\u8D25\uFF1A${g.message}`)}})()})}function Hn(e,t,n,a,i,r){let o=(y,g)=>{let C=document.getElementById(y);C&&(C.onclick=()=>{g().catch(I=>S(I.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let b=document.getElementById("detailTaskAttSection"),T=document.getElementById("detailTaskAttGallery"),$=i.detail.attachments||[];if(T&&$.length>0&&_e(T,$,n,{onDelete:async y=>{await n.deleteAttachment(y.id),S(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${y.fileName}`),await a.onRefresh()}}),!["Done","Cancelled"].includes(e.status)&&b){let y=async x=>{if(x.length!==0)try{let E=await tt(x,n,{taskId:e.id,maxCount:50,currentCount:$.length});E.length>0&&(S(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${E.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(E){S(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${E.message}`)}};Qe(b,x=>{y(x)});let g=document.getElementById("detailAddImgBtn"),C=document.getElementById("detailAddFileBtn"),I=document.getElementById("detailAttImgInput"),w=document.getElementById("detailAttFileInput");g&&I&&(g.onclick=()=>{I.value="",I.click()},I.onchange=()=>{let x=I.files?Array.from(I.files):[];x.length>0&&y(x)}),C&&w&&(C.onclick=()=>{w.value="",w.click()},w.onchange=()=>{let x=w.files?Array.from(w.files):[];x.length>0&&y(x)})}let A=document.getElementById("actCreateSub");A&&(A.onclick=()=>a.onCreateSubtask(e.id));let u=document.getElementById("copySessionBtn");u&&(u.onclick=()=>je(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let v=document.getElementById("toggleArchivedSubsBtn");v&&(v.onclick=()=>{ft.has(e.id)?ft.delete(e.id):ft.add(e.id),an(i,n,a,r,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(y=>{y.onclick=()=>a.onSelectTask(Number(y.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(y=>{y.onclick=g=>{g.stopPropagation(),a.onSelectTask(Number(y.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),S(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),S(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),S(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),S(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),o("actApprove",async()=>{await n.approvePlan(e.id,!0),S(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),o("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),S(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),S(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),o("actRetry",async()=>{await n.retryTask(e.id),S(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),o("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),S(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),o("actArchive",async()=>{let y=await n.archiveTask(e.id,!0,!1);S(y.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let y=await n.archiveTask(e.id,!0,!0);S(y.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let y=await n.archiveTask(e.id,!1,!1);S(y.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let y=await n.archiveTask(e.id,!1,!0);S(y.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),o("actCancel",async()=>{let y=document.getElementById("cancelPolicy").value,g=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,y,g),S(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),S("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function Rn(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Dn(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=Ze(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${ke(e.lastPrecheckAtUtc)}`:"",r=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}var rn=null;function ln(){rn===null&&(rn=window.setInterval(vt,1e3))}function vt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),r=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let b=l/1e3,T=Math.max(0,b-i);i>b*1.5?(t.classList.add("is-overtime"),t.textContent=`${r}${we(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${we(b)})${o}`):T>=2?(t.classList.remove("is-overtime"),t.textContent=`${r}${we(i)} \xB7 \u7EA6\u5269 ${we(T)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${r}${we(i)} \xB7 \u5373\u5C06\u5B8C\u6210${o}`)}else t.textContent=`${r}${we(i)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),r=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||r<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let l=Math.min(.95,Math.max(.08,(e-o)/a)),b=Math.min(97,Math.max(4,Math.round(i+r*l)));t.style.width=`${b}%`})}function dn(e,t){let n=document.getElementById("maintModal"),a=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),r=document.getElementById("maintModelForm"),o=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),b=document.getElementById("maintModelDesc"),T=document.getElementById("maintWorktreeList"),$=document.getElementById("scanWorktreesBtn"),f=document.getElementById("cleanAllWorktreesBtn"),A=document.getElementById("cleanDeleteBranches"),u=null,v=[],y=()=>{if(!u)return;let I=a.value||u.config.defaultAdapter||"antigravity",w=u.modelsByAdapter?.[I]||[];i.innerHTML=w.length>0?w.map(x=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(x.displayName)}</strong>
              <span class="tag mono">${s(x.modelId)}</span>
              <span class="tag">${s(x.source)}</span>
              ${x.description?`<span class="task-id">${s(x.description)}</span>`:""}
            </div>
            ${x.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(x.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(x=>{x.onclick=()=>{let E=x.dataset.delModel;(async()=>{try{await e.deleteModel(I,E),S(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${E}`),await t()}catch(_){S(`\u5220\u9664\u5931\u8D25\uFF1A${_.message}`)}})()}})},g=()=>{if(v.length===0){T.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}T.innerHTML=v.map((I,w)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(I.worktreePath)}</div>
          <div class="task-id">${s(I.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(I.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${w}">\u6E05\u7406</button>
      </div>
    `).join(""),T.querySelectorAll("[data-clean-idx]").forEach(I=>{I.onclick=()=>{let w=v[Number(I.dataset.cleanIdx)];w&&(async()=>{try{let x=await e.cleanupOrphanWorktrees([w.worktreePath],A.checked);S(`\u5DF2\u6E05\u7406 ${x.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await C()}catch(x){S(`\u6E05\u7406\u5931\u8D25\uFF1A${x.message}`)}})()}})},C=async()=>{T.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{v=await e.listOrphanWorktrees(),g()}catch(I){T.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(I.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),a.onchange=y,$.onclick=()=>{C()},f.onclick=()=>{(async()=>{try{let I=await e.cleanupOrphanWorktrees([],A.checked);S(`\u5171\u6E05\u7406 ${I.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await C()}catch(I){S(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${I.message}`)}})()},r.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let w=a.value||u?.config.defaultAdapter||"antigravity";await e.saveModel(w,o.value.trim(),l.value.trim(),b.value.trim()),r.reset(),S("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(w){S(`\u4FDD\u5B58\u5931\u8D25\uFF1A${w.message}`)}})()}),{open(I){u=I,a.innerHTML=I.adapters.map(w=>`<option value="${s(w.name)}" ${w.name===I.config.defaultAdapter?"selected":""}>${s(w.name)}</option>`).join(""),y(),n.classList.remove("hidden"),C()},refresh(I){u=I,n.classList.contains("hidden")||y()}}}var Fn=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],He=null,Je=!1,Re=null,Ke=!1;function Nn(e){let t=[...new Set(e)].sort((r,o)=>r-o),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(r=>t.includes(r)).map(r=>i[r]).join("\u3001")}function On(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ie(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",r=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${r}`);let o=He&&e.presets.find(m=>m.id===He)||null,l=Re&&e.rules.find(m=>m.id===Re)||null,b=e.presets.length>0?e.presets.map(m=>{let p=e.activePresetId===m.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${p?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(m.name)}</strong>
                ${p?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${m.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(m.description)}</div>`:""}
              <div class="card-meta">${On(m)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(m.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',T=new Map(e.presets.map(m=>[m.id,m])),$=e.rules.length>0?e.rules.map(m=>{let p=T.get(m.presetId),B=m.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":m.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${m.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(B)}</span>
                <span class="tag">${s(Nn(m.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(p?p.name:m.presetId)}</strong>
                ${m.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(m.name||"")}${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${ke(m.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(m.id)}" data-next-enabled="${m.enabled?"0":"1"}">${m.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',f=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(m=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${m.triggerSource==="schedule"?"tag-branch":""}">${m.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(m.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(m.summary)}</span>
            ${m.errorMessage?`<div style="color:var(--danger);font-size:11px;margin-top:2px;">\u26A0 ${s(m.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${ke(m.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',A=o?.dispatchPaused===!0?"pause":o?.dispatchPaused===!1?"resume":"keep",u=Je?`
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
            <option value="keep" ${A==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${A==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${A==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",v=l?.daysOfWeek||[1,2,3,4,5],y=Ke?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${l?`\u7F16\u8F91\u89C4\u5219\uFF1A${s(l.name||l.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${s(l?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(m=>`<option value="${s(m.id)}" ${l?.presetId===m.id?"selected":""}>${s(m.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${s(l?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${Fn.map(m=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${m.value}" ${v.includes(m.value)?"checked":""} />
              <span>${m.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${l?.notifyOnTrigger??!0?"checked":""} />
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
      ${b}
      ${u}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${$}
      ${y}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${f}
    </div>
  `;let g=n.querySelector("#perfPlanGlobalEnabled");g&&(g.onchange=()=>{t.onSetEnabled(g.checked).then(m=>{t.onShowToast(m.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ie(m,t)}).catch(m=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${m.message}`))});let C=n.querySelector("#perfApplyTemplateBtn");C&&(C.onclick=async()=>{let m=e.presets.length>0||e.rules.length>0,p=!1;if(m){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;p=!1}try{let B=await t.onApplyTemplate(p);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ie(B,t)}catch(B){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${B.message}`)}});let I=n.querySelector("#perfAddPresetBtn");I&&(I.onclick=()=>{He=null,Je=!0,Ie(e,t)});let w=n.querySelector("#perfCancelPresetFormBtn");w&&(w.onclick=()=>{He=null,Je=!1,Ie(e,t)});let x=n.querySelector("#perfPresetForm");x&&(x.onsubmit=async m=>{m.preventDefault();let p=(n.querySelector("#perfPresetName")?.value||"").trim(),B=(n.querySelector("#perfPresetDesc")?.value||"").trim(),q=n.querySelector("#perfPresetDispatch")?.value||"keep",Z=(n.querySelector("#perfPresetCpu")?.value||"").trim(),oe=(n.querySelector("#perfPresetCores")?.value||"").trim(),pe=(n.querySelector("#perfPresetConc")?.value||"").trim(),ie=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),Y={id:He||"",name:p,description:B,dispatchPaused:q==="pause"?!0:q==="resume"?!1:null,maxCpuPerformancePercent:Z!==""?Number(Z):null,testMaxCpuCores:oe!==""?Number(oe):null,maxConcurrency:pe!==""?Number(pe):null,maxConcurrentTestRuns:ie!==""?Number(ie):null};try{let ce=await t.onSavePreset(Y);He=null,Je=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${p}\u300D`),Ie(ce,t)}catch(ce){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ce.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(m=>{m.onclick=async()=>{let p=m.dataset.presetId||"";m.disabled=!0;try{let B=await t.onApplyPreset(p,!1);t.onShowToast(B.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${B.record.presetName}\u300D\uFF1A${B.record.summary}`:`\u9884\u8BBE\u300C${B.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${B.record.errorMessage||B.record.summary}`),Ie(B.snapshot,t)}catch(B){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${B.message}`)}finally{m.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(m=>{m.onclick=()=>{He=m.dataset.presetId||null,Je=!0,Ie(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(m=>{m.onclick=async()=>{let p=m.dataset.presetId||"",B=e.presets.find(Z=>Z.id===p);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${B?.name||p}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let Z=await t.onDeletePreset(p);He===p&&(He=null,Je=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ie(Z,t)}catch(Z){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${Z.message}`)}}});let E=n.querySelector("#perfAddRuleBtn");E&&(E.onclick=()=>{Re=null,Ke=!0,Ie(e,t)});let _=n.querySelector("#perfCancelRuleFormBtn");_&&(_.onclick=()=>{Re=null,Ke=!1,Ie(e,t)});let d=m=>{n.querySelectorAll(".perf-rule-day-cb").forEach(p=>{p.checked=m.includes(Number(p.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>d([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>d([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>d([0,6]));let R=n.querySelector("#perfRuleForm");R&&(R.onsubmit=async m=>{m.preventDefault();let p=(n.querySelector("#perfRuleTime")?.value||"").trim(),B=n.querySelector("#perfRulePreset")?.value||"",q=(n.querySelector("#perfRuleName")?.value||"").trim(),Z=n.querySelector("#perfRuleNotify")?.checked??!0,oe=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(pe=>pe.checked).map(pe=>Number(pe.value));try{let pe=await t.onSaveRule({id:Re||"",name:q,enabled:l?.enabled??!0,presetId:B,daysOfWeek:oe,timeOfDay:p,notifyOnTrigger:Z});Re=null,Ke=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ie(pe,t)}catch(pe){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${pe.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(m=>{m.onclick=async()=>{let p=m.dataset.ruleId||"",B=m.dataset.nextEnabled==="1";try{let q=await t.onToggleRule(p,B);t.onShowToast(B?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ie(q,t)}catch(q){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${q.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(m=>{m.onclick=()=>{Re=m.dataset.ruleId||null,Ke=!0,Ie(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(m=>{m.onclick=async()=>{let p=m.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let q=await t.onDeleteRule(p);Re===p&&(Re=null,Ke=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ie(q,t)}catch(q){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}}})}function qn(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot.repositoryRoot?.trim()??"";if(!n)return"Tools/AgentBoard/SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Wn(e){return`pwsh -File "${e}"`}function Un(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function cn(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let a=e.offsetWidth||320,i=n.right-a;i>=10&&i+a<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function It(e,t,n){let a=t.mergeQueue,i=t.testQueue,r=a?.active,o=a?.queued||[],l=i?.running||[],b=i?.queued||[],T=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,$=r?l.find(C=>C.taskId===r.taskId&&C.kind==="MergeVerify"):void 0,f=r?`<div class="queue-entry" data-pop-task="${r.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${r.taskId}</span> <strong>${s(r.taskTitle)}</strong></span>
         </div>
         ${gt(r,void 0,$)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',A=o.length>0?o.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${C.queuePosition}</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${s(C.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${C.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${C.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${C.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Me(C.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${C.priority}</span>
          </div>
        </div>
      `).join(""):"",u=l.length>0?l.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${C.taskId}</span> <strong>${s(C.taskTitle)}</strong></span>
          </div>
          ${st(C,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',v=b.length>0?b.map(C=>`
        <div class="queue-entry" data-pop-task="${C.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${C.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${C.taskId}</span> ${s(C.taskTitle)}</span>
            <span class="test-progress-meta">${C.estimatedRemainingMs?`\u7EA6\u7B49 ~${Me(C.estimatedRemainingMs)}`:s(C.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",y=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${T}</span>
    </div>
    ${y}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(r?1:0)+o.length}</span>
        </div>
        ${f}
        ${A?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${o.length}\uFF09</div>${A}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${T} \xB7 \u961F ${b.length}</span>
        </div>
        ${u}
        ${v?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${b.length}\uFF09</div>${v}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(C=>{C.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(C.dataset.popTask))}});let g=e.querySelector("#popUnlockMergeBtn");if(g&&a?.mergeLockTaskId){let C=a.mergeLockTaskId;g.onclick=()=>{(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${C} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function xt(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:r,testQueue:o}=t,l=i.maxConcurrency,b=o?.maxConcurrentTestRuns??i.maxConcurrentTestRuns??1,T=Math.max(1,i.totalLogicalProcessors??16),$=i.testMaxCpuCores??0,f=$>0&&$<T?`${$}/${T}`:`\u4E0D\u9650(${T})`,A=r.find(R=>R.name==="antigravity"),u=e.dataset.antigravityConnectOpen==="1",v=qn(t),y=Wn(v),g=Un(v),C=r.map(R=>`
    <span class="tag ${R.isAvailable?"tag-hash":"tag-warn"}" title="${s(R.statusSummary)}">
      ${s(R.name)}: ${R.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
        <span class="stepper-val">${l}</span>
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
        <span class="stepper-val">${b}</span>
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
        <span class="stepper-val">${f}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    ${jn(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u8FD0\u884C\u73AF\u5883\u72B6\u6001</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="btn btn-sm" id="resProbeAntigravityBtn" title="\u68C0\u6D4B\u6216\u4ECE\u6301\u4E45\u5316\u7F13\u5B58\u91CD\u8FDE Antigravity">\u91CD\u8FDE\u68C0\u6D4B</button>
          <button type="button" class="btn btn-sm ${A?.isAvailable?"":"btn-primary"}" id="resToggleConnectBtn" title="\u624B\u52A8\u8FDE\u63A5\u6216\u540C\u6B65 Antigravity">
            ${u?"\u6536\u8D77\u8FDE\u63A5":A?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"}
          </button>
        </div>
      </div>
      <div class="card-meta">${C}</div>
      <div id="resAntigravityForm" class="${u?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">\u540C\u6B65\u6216\u624B\u52A8\u8FDE\u63A5 Antigravity</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-sm ${A?.isAvailable?"":"btn-primary"}" id="resCopyChatPromptBtn" title="${s(g)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-sm" id="resCopySyncCmdBtn" title="${s(y)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          Antigravity GUI \u7528\u6237\u8BF7\u70B9\u300C\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u300D\u5E76\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u4E2D\u6267\u884C\uFF08\u5916\u90E8\u7CFB\u7EDF\u7EC8\u7AEF\u65E0\u8FDE\u63A5\u73AF\u5883\u53D8\u91CF\uFF09\uFF1B\u4E5F\u53EF\u76F4\u63A5\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:rgba(0,0,0,0.18);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(v)}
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
  `,e.querySelector("#resDecConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,l-1))},e.querySelector("#resIncConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,l+1))},e.querySelector("#resDecTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,b-1))},e.querySelector("#resIncTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,b+1))},e.querySelector("#resDecCores").onclick=()=>{if(T<=1)return;let R=$<=0||$>=T?T-1:Math.max(1,$-1);n.onUpdateRuntime(void 0,void 0,void 0,R)},e.querySelector("#resIncCores").onclick=()=>{if($<=0||$>=T)return;let R=$+1>=T?0:$+1;n.onUpdateRuntime(void 0,void 0,void 0,R)},e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(R=>{R.onclick=()=>{let m=R.dataset.presetId||"";!m||!n.onApplyPerformancePreset||(R.disabled=!0,n.onApplyPerformancePreset(m).finally(()=>{R.disabled=!1}))}});let I=e.querySelector("#resProbeAntigravityBtn");I&&(I.onclick=()=>{n.onProbeAntigravity&&(I.disabled=!0,I.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{I.disabled=!1,I.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let w=e.querySelector("#resToggleConnectBtn"),x=e.querySelector("#resAntigravityForm");w&&x&&(w.onclick=()=>{let R=x.classList.contains("hidden");e.dataset.antigravityConnectOpen=R?"1":"0",x.classList.toggle("hidden",!R),w.textContent=R?"\u6536\u8D77\u8FDE\u63A5":A?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"});let E=e.querySelector("#resCopyChatPromptBtn");E&&(E.onclick=()=>{navigator.clipboard?.writeText(g).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${g}`)})});let _=e.querySelector("#resCopySyncCmdBtn");_&&(_.onclick=()=>{navigator.clipboard?.writeText(y).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${y}`)})});let d=e.querySelector("#resAgSubmitBtn");d&&(d.onclick=()=>{if(!n.onConnectAntigravity)return;let R=e.querySelector("#resAgAddress")?.value.trim()??"",m=e.querySelector("#resAgToken")?.value.trim()??"",p=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!R||!m){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}d.disabled=!0,d.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:R,csrfToken:m,projectId:p||void 0}).then(B=>{B?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{d.disabled=!1,d.textContent="\u8FDE\u63A5"})})}function jn(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(r=>`<button type="button" class="btn btn-xs ${t.activePresetId===r.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(r.id)}" title="${s(r.description||r.name)}">${s(r.name)}</button>`).join("");return`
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
  `}function un(e,t,n){let a=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),o=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),b=document.getElementById("schKind"),T=document.getElementById("schIntervalWrap"),$=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),A=document.getElementById("schCronExpr"),u=document.getElementById("schCronPreset"),v=document.getElementById("schPrecheckCommand"),y=document.getElementById("schPrecheckTimeout"),g=document.getElementById("schTitleTemplate"),C=document.getElementById("schDesc"),I=document.getElementById("schPriority"),w=document.getElementById("schMode"),x=document.getElementById("schAutoMerge"),E=document.getElementById("schAdapter"),_=document.getElementById("schModel"),d=document.getElementById("schPreset"),R=document.getElementById("schTagPicker"),m=document.getElementById("schEnabled"),p=document.getElementById("schPublish"),B=null,q=null,Z=new Set,oe=()=>{let F=b.value==="Cron";T.classList.toggle("hidden",F),$.classList.toggle("hidden",!F)},pe=(F,ne)=>{if(!B)return;let k=B.modelsByAdapter?.[F]||[],X=k.map(ee=>`<option value="${s(ee.modelId)}">${s(ee.displayName)} (${s(ee.modelId)})</option>`);ne&&!k.some(ee=>ee.modelId===ne)&&X.unshift(`<option value="${s(ne)}">${s(ne)}</option>`),_.innerHTML=X.join("")||'<option value="pro">pro</option>',ne?_.value=ne:B.config.defaultModel&&k.some(ee=>ee.modelId===B.config.defaultModel)&&(_.value=B.config.defaultModel)},ie=(F,ne,k)=>{if(!B)return;let X=[...new Set([B.config.defaultAdapter,...B.adapters.map(O=>O.name)])];E.innerHTML=X.map(O=>`<option value="${s(O)}">${s(O)}</option>`).join("");let ee=F||B.config.defaultAdapter||"antigravity";E.value=ee,pe(ee,ne);let L=[...new Set(["default",...B.config.verifyPresets||[],"skip"])];d.innerHTML=L.map(O=>`<option value="${s(O)}">${O==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":O==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(O)}</option>`).join(""),d.value=k||"default";let z=Le(B.snapshot.tags||[]);if(z.length===0){R.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}R.innerHTML=z.map(({tag:O,depth:se})=>`
      <label class="picker-row" style="padding-left:${se*14+4}px;">
        <input type="checkbox" data-sch-tag="${O.id}" ${Z.has(O.id)?"checked":""} />
        <span class="color-dot" style="background:${s(O.color)};"></span>
        <span class="picker-text">${s(O.name)}</span>
      </label>
    `).join(""),R.querySelectorAll("[data-sch-tag]").forEach(O=>{O.onchange=()=>{let se=Number(O.dataset.schTag);O.checked?Z.add(se):Z.delete(se)}})},Y=()=>{q=null,Z=new Set,o.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),b.value="Interval",f.value="60",A.value="0 9 * * *",u.value="",v.value="",y.value="120",I.value="50",w.value="AutoImplement",x.value=B?.config.autoMergeByDefault===!1?"false":"true",m.checked=!0,p.checked=!0,oe(),ie()},ce=F=>{q=F.id,Z=new Set(F.tagIds||[]),o.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${F.id}\uFF1A${F.name}`,l.value=F.name,b.value=F.scheduleKind,f.value=String(F.intervalMinutes||60),A.value=F.cronExpression||"0 9 * * *",u.value="",v.value=F.precheckCommand||"",y.value=String(F.precheckTimeoutSeconds||120),g.value=F.taskTitleTemplate,C.value=F.taskDescription||"",I.value=String(F.priority),w.value=F.executionMode,x.value=F.autoMerge?"true":"false",m.checked=F.enabled,p.checked=F.publishImmediately,oe(),ie(F.adapterName,F.model,F.verifyPreset)},ye=F=>{if(F.scheduleKind==="Cron")return`Cron: ${F.cronExpression||"-"}`;let ne=F.intervalMinutes;return ne%1440===0?`\u6BCF ${ne/1440} \u5929`:ne%60===0?`\u6BCF ${ne/60} \u5C0F\u65F6`:`\u6BCF ${ne} \u5206\u949F`},re=F=>{let ne=!!(F.precheckCommand&&F.precheckCommand.trim()),k=F.lastPrecheckOutcome&&F.lastPrecheckOutcome!=="None";if(!ne&&!k&&(F.healthySkipCount||0)<=0)return"";let X=Ze(F.lastPrecheckOutcome),ee=`${F.precheckTimeoutSeconds||120}s`,L=F.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(ke(F.lastPrecheckAtUtc))}</span>`:"",z=ne?`<div class="schedule-precheck-cmd" title="${s(F.precheckCommand)}">\u547D\u4EE4 (${ee})\uFF1A${s(F.precheckCommand)}</div>`:"",O=F.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(F.lastPrecheckSummary)}">${s(F.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${X.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${X.tagClass}">${s(X.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${F.healthySkipCount||0} \u6B21</span>
          </span>
          ${L}
        </div>
        ${z}
        ${O}
      </div>
    `},le=()=>{if(!B)return;let F=B.snapshot.scheduledTasks||[];if(F.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=F.map(k=>{let X=k.lastTaskStatus?ve[k.lastTaskStatus]||k.lastTaskStatus:"\u5DF2\u79FB\u9664",ee=!!(k.lastTaskId&&k.lastTaskStatus&&!["Done","Cancelled"].includes(k.lastTaskStatus)),L=!!(k.precheckCommand&&k.precheckCommand.trim()),z=Ze(k.lastPrecheckOutcome),O=k.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${k.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${k.lastTaskId} [${s(X)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',se=re(k),ae=k.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(k.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${k.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${k.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${k.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${k.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",ge=L||k.lastPrecheckOutcome&&k.lastPrecheckOutcome!=="None"?`<span class="tag ${z.tagClass}">${s(z.label)}</span>`:"",be=L||(k.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${k.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${k.hasOverlapWarning||k.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(k.name)}</strong>
              <span class="tag ${k.enabled?"tag-hash":""}">${k.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ye(k))}</span>
              ${ge}
              ${!L&&ee?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${k.id} \xB7 \u5EFA\u5355 ${k.triggerCount} \u6B21${be}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(k.taskTitleTemplate)} \xB7 ${s(k.model)} \xB7 P${k.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${k.enabled?s(ke(k.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${k.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(ke(k.lastTriggeredAtUtc))}`:""}
          </div>
          ${se}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${O}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${k.id}" data-next-enabled="${k.enabled?"false":"true"}">${k.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${k.id}">${L?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${k.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${k.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ae}
        </div>
      `}).join("");let ne=new Map(F.map(k=>[k.id,k]));i.querySelectorAll("[data-jump-sch-task]").forEach(k=>{k.onclick=()=>{a.classList.add("hidden"),n(Number(k.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(k=>{k.onclick=()=>{let X=Number(k.dataset.toggleSch),ee=k.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(X,ee),S(ee?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(L){S(`\u5207\u6362\u5931\u8D25\uFF1A${L.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(k=>{k.onclick=()=>{let X=Number(k.dataset.triggerSch),ee=k.textContent||"\u7ACB\u5373\u89E6\u53D1";k.disabled=!0,k.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let L=await e.triggerScheduleNow(X);S(L.message||(L.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(L){S(`\u89E6\u53D1\u5931\u8D25\uFF1A${L.message}`)}finally{k.disabled=!1,k.textContent=ee}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(k=>{k.onclick=()=>{let X=Number(k.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(X),S("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(ee){S(`\u6D88\u9664\u5931\u8D25\uFF1A${ee.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(k=>{k.onclick=()=>{let X=ne.get(Number(k.dataset.editSch));X&&ce(X)}}),i.querySelectorAll("[data-del-sch]").forEach(k=>{k.onclick=()=>{let X=Number(k.dataset.delSch);(async()=>{try{await e.deleteSchedule(X),S("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),q===X&&Y(),await t()}catch(ee){S(`\u5220\u9664\u5931\u8D25\uFF1A${ee.message}`)}})()}})};return b.onchange=oe,E.onchange=()=>pe(E.value),u.onchange=()=>{u.value&&(A.value=u.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>a.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>Y(),r.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let ne=v.value.trim(),k=Number(y.value),X=Number.isFinite(k)&&y.value.trim()!==""?Math.round(k):120,ee={name:l.value.trim(),enabled:m.checked,scheduleKind:b.value,intervalMinutes:Number(f.value)||60,cronExpression:b.value==="Cron"?A.value.trim():null,taskTitleTemplate:g.value.trim(),taskDescription:C.value.trim(),priority:Number(I.value)||50,executionMode:w.value,autoMerge:x.value==="true",adapterName:E.value,model:_.value,verifyPreset:d.value,tagIds:[...Z],publishImmediately:p.checked,precheckCommand:ne||null,clearPrecheckCommand:q!==null&&!ne,precheckTimeoutSeconds:X};q!==null?(await e.updateSchedule(q,ee),S("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(ee),S("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),Y(),await t()}catch(ne){S(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${ne.message}`)}})()}),{open(F){B=F,Y(),le(),a.classList.remove("hidden")},refresh(F){B=F,a.classList.contains("hidden")||le()}}}function mn(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),r=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),l=document.getElementById("tagParent"),b=document.getElementById("tagColor"),T=document.getElementById("tagDesc"),$=document.getElementById("tagDefaultModel"),f=document.getElementById("tagDefaultPreset"),A=document.getElementById("tagPromptHint"),u=document.getElementById("tagSortOrder"),v=document.getElementById("tagDeletePolicy"),y=null,g=null,C=E=>{if(!y)return;let _=Le(y.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',..._.filter(p=>p.tag.id!==E).map(p=>`<option value="${p.tag.id}">${"\u3000".repeat(p.depth)}${s(p.tag.name)}</option>`)].join("");let d=y.config.defaultAdapter||"antigravity",R=y.modelsByAdapter?.[d]||[];$.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...R.map(p=>`<option value="${s(p.modelId)}">${s(p.displayName)} (${s(p.modelId)})</option>`)].join("");let m=[...new Set(["default",...y.config.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...m.map(p=>`<option value="${s(p)}">${p==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":p==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(p)}</option>`)].join("")},I=(E=null)=>{g=null,r.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),b.value="#4f8cff",u.value="0",C(null),l.value=E?String(E):""},w=E=>{g=E.id,r.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,C(E.id),o.value=E.name,l.value=E.parentId?String(E.parentId):"",b.value=E.color||"#4f8cff",T.value=E.description||"",$.value=E.defaultModel||"",f.value=E.defaultVerifyPreset||"",A.value=E.promptHint||"",u.value=String(E.sortOrder||0)},x=()=>{if(!y)return;let E=Le(y.snapshot.tags||[]);if(E.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=E.map(({tag:d,depth:R})=>`
      <div class="tag-tree-row" style="padding-left:${R*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(d.color)};"></span>
          <strong>${s(d.name)}</strong>
          ${d.defaultModel?`<span class="tag">${s(d.defaultModel)}</span>`:""}
          ${d.defaultVerifyPreset?`<span class="tag">${s(d.defaultVerifyPreset)}</span>`:""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${d.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${d.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${d.id}">\u5220</button>
        </div>
      </div>
    `).join("");let _=new Map((y.snapshot.tags||[]).map(d=>[d.id,d]));a.querySelectorAll("[data-add-child]").forEach(d=>{d.onclick=()=>I(Number(d.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(d=>{d.onclick=()=>{let R=_.get(Number(d.dataset.editTag));R&&w(R)}}),a.querySelectorAll("[data-del-tag]").forEach(d=>{d.onclick=()=>{let R=Number(d.dataset.delTag);(async()=>{try{await e.deleteTag(R,v.value),S("\u6807\u7B7E\u5DF2\u79FB\u9664"),g===R&&I(),await t()}catch(m){S(`\u5220\u9664\u5931\u8D25\uFF1A${m.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>I(),i.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let _=l.value?Number(l.value):null,d={name:o.value.trim(),color:b.value||"#4f8cff",description:T.value.trim(),sortOrder:Number(u.value)||0};g!==null?(_!==null?d.parentId=_:d.clearParentId=!0,$.value?d.defaultModel=$.value:d.clearDefaultModel=!0,f.value?d.defaultVerifyPreset=f.value:d.clearDefaultVerifyPreset=!0,A.value.trim()?d.promptHint=A.value.trim():d.clearPromptHint=!0,await e.updateTag(g,d),S("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(_!==null&&(d.parentId=_),$.value&&(d.defaultModel=$.value),f.value&&(d.defaultVerifyPreset=f.value),A.value.trim()&&(d.promptHint=A.value.trim()),await e.createTag(d),S("\u6807\u7B7E\u5DF2\u521B\u5EFA")),I(),await t()}catch(_){S(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${_.message}`)}})()}),{open(E){y=E,I(),x(),n.classList.remove("hidden")},refresh(E){y=E,n.classList.contains("hidden")||x()}}}function pn(e,t){let n=document.getElementById("taskModal"),a=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),r=document.getElementById("inTitle"),o=document.getElementById("inDesc"),l=document.getElementById("inPriority"),b=document.getElementById("inMode"),T=document.getElementById("inAutoMerge"),$=document.getElementById("inParentTask"),f=document.getElementById("inAdapter"),A=document.getElementById("inModelSelect"),u=document.getElementById("customModelWrap"),v=document.getElementById("inCustomModel"),y=document.getElementById("inSaveCustomModel"),g=document.getElementById("inPreset"),C=document.getElementById("publishFieldWrap"),I=document.getElementById("inPublish"),w=document.getElementById("tagPicker"),x=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),_=document.getElementById("depSelectedChips"),d=document.getElementById("depPicker"),R=document.getElementById("submitTaskBtn"),m=document.getElementById("taskAddImgBtn"),p=document.getElementById("taskAddFileBtn"),B=document.getElementById("taskAttImageInput"),q=document.getElementById("taskAttFileInput"),Z=document.getElementById("taskAttDropZone"),oe=document.getElementById("taskAttEmptyHint"),pe=document.getElementById("taskAttList"),ie=null,Y=null,ce=new Set,ye=new Set,re=[],le=new Set,F=0,ne=!1,k=!1,X=()=>{oe.classList.toggle("hidden",re.length>0||F>0);let D=F>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${F} \u4E2A\u9644\u4EF6...</span>`:"";pe.innerHTML=pt(re,e)+D,_e(pe,re,e,{onRemovePending:async H=>{re=re.filter(W=>W.id!==H.id),X(),le.has(H.id)&&(le.delete(H.id),await e.deleteAttachment(H.id).catch(()=>{}))}})},ee=async D=>{if(D.length!==0){F+=D.length,X();try{let H=await tt(D,e,{maxCount:50,currentCount:re.length});for(let W of H)re.push(W),le.add(W.id);H.length>0&&S(`\u5DF2\u6DFB\u52A0 ${H.length} \u4E2A\u9644\u4EF6`)}catch(H){S(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${H.message}`)}finally{F=Math.max(0,F-D.length),X()}}};m.onclick=()=>{B.value="",B.click()},p.onclick=()=>{q.value="",q.click()},B.onchange=()=>{let D=B.files?Array.from(B.files):[];D.length>0&&ee(D)},q.onchange=()=>{let D=q.files?Array.from(q.files):[];D.length>0&&ee(D)},Qe(Z,D=>{ee(D)}),Qe(o,D=>{ee(D)}),o.addEventListener("paste",D=>{let H=mt(D.clipboardData);H.length>0&&(D.preventDefault(),ee(H))});let L=(D,H)=>{if(!ie)return;let W=ie.modelsByAdapter?.[D]||[],Q=W.some(U=>U.modelId.toLowerCase()===H.toLowerCase()),te=W.map(U=>`<option value="${s(U.modelId)}">${s(U.displayName)} (${s(U.modelId)})</option>`).join("");if(A.innerHTML=`${te}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,Q){let U=W.find(G=>G.modelId.toLowerCase()===H.toLowerCase());A.value=U.modelId,u.classList.add("hidden"),v.value=""}else H?(A.value="__custom__",u.classList.remove("hidden"),v.value=H):W.length>0&&(A.value=W[0].modelId,u.classList.add("hidden"))},z=()=>{if(!ie)return;let D=Le(ie.snapshot.tags||[]);if(D.length===0){w.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}w.innerHTML=D.map(({tag:H,depth:W})=>{let Q=ye.has(H.id)?"checked":"",te=[H.defaultModel?`\u6A21\u578B:${H.defaultModel}`:"",H.defaultVerifyPreset?`\u9A8C\u8BC1:${H.defaultVerifyPreset}`:""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${W*14+4}px;">
          <input type="checkbox" value="${H.id}" ${Q} />
          <span class="color-dot" style="background:${s(H.color)};"></span>
          <span>${s(H.name)}</span>
          ${te?`<span class="task-id">(${s(te)})</span>`:""}
        </label>
      `}).join(""),w.querySelectorAll('input[type="checkbox"]').forEach(H=>{H.onchange=()=>{let W=Number(H.value);H.checked?ye.add(W):ye.delete(W),!Y&&ie&&O(ie.snapshot.tags)}})},O=D=>{let H=new Map(D.map(te=>[te.id,te])),W=null,Q=null;for(let te of ye){let U=te,G=new Set;for(;U&&!G.has(U);){G.add(U);let P=H.get(U);if(!P)break;!W&&P.defaultModel&&(W=P.defaultModel),!Q&&P.defaultVerifyPreset&&(Q=P.defaultVerifyPreset),U=P.parentId}}!ne&&W&&L(f.value,W),!k&&Q&&(g.value=Q)},se=()=>{if(!ie)return;let D=ie.snapshot.tasks,H=new Map((ie.snapshot.tags||[]).map(P=>[P.id,P])),W=new Map(D.map(P=>[P.id,P])),Q=x.value.trim().toLowerCase(),te=E.checked,U=Y?.id??-1;ce.size===0?_.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(_.innerHTML=[...ce].map(P=>{let j=W.get(P),ue=j?`#${j.id} ${j.title}`:`#${P}`;return`<span class="chip">#${P} ${s(j?j.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${P}" title="${s(ue)}">\xD7</button></span>`}).join(""),_.querySelectorAll("[data-remove-dep]").forEach(P=>{P.onclick=()=>{ce.delete(Number(P.dataset.removeDep)),se()}}));let G=D.filter(P=>P.id!==U&&P.status!=="Cancelled").filter(P=>te||P.status!=="Done"||ce.has(P.id)).filter(P=>{if(!Q)return!0;let j=Q.startsWith("#")?Q.slice(1):Q,ue=(P.tagIds||[]).map(c=>H.get(c)?.name||"").join(" ").toLowerCase();return String(P.id).includes(j)||P.title.toLowerCase().includes(Q)||(ve[P.status]||P.status).toLowerCase().includes(Q)||ue.includes(Q)}).sort((P,j)=>{let ue=P.status==="Done"?1:0,c=j.status==="Done"?1:0;return ue!==c?ue-c:j.id-P.id});d.innerHTML=G.length>0?G.slice(0,80).map(P=>{let j=ce.has(P.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${P.id}" ${j} />
              <span class="status-badge st-${s(P.status)}">${s(ve[P.status]||P.status)}</span>
              <span class="task-key task-key-sm">#${P.id}</span>
              <span class="picker-text">${s(P.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',d.querySelectorAll('input[type="checkbox"]').forEach(P=>{P.onchange=()=>{let j=Number(P.value);P.checked?ce.add(j):ce.delete(j),se()}})};f.onchange=()=>{let D=A.value==="__custom__"?v.value.trim():A.value;L(f.value,D)},A.onchange=()=>{ne=!0,A.value==="__custom__"?(u.classList.remove("hidden"),v.focus()):u.classList.add("hidden")},g.onchange=()=>{k=!0},x.oninput=se,E.onchange=se;let ae=(D,H,W,Q,te,U)=>{ie=D,f.innerHTML=D.adapters.map(j=>`<option value="${s(j.name)}">${s(j.name)} (${j.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),f.value=Q;let G=[...new Set(["default",...D.config.verifyPresets||[],"skip"])];g.innerHTML=G.map(j=>`<option value="${s(j)}">${j==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":j==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(j)}</option>`).join(""),g.value=G.includes(U)?U:"default";let P=D.snapshot.tasks.filter(j=>j.id!==H&&j.status!=="Cancelled");$.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...P.map(j=>`<option value="${j.id}">#${j.id} [${s(ve[j.status]||j.status)}] ${s(j.title)}</option>`)].join(""),$.value=W?String(W):"",L(Q,te),x.value="",E.checked=!1,y.checked=!1,z(),se()},ge=(D,H=null)=>{Y=null,ne=!1,k=!1,ce=new Set,ye=new Set,re=[],le=new Set,F=0,a.textContent=H?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${H}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",R.textContent="\u521B\u5EFA\u5DE5\u5355",C.classList.remove("hidden"),i.reset(),l.value="50",b.value="AutoImplement",T.value=D.config.autoMergeByDefault?"true":"false",I.checked=!0,ae(D,null,H,D.config.defaultAdapter||"antigravity",D.config.defaultModel||"pro","default"),X(),n.classList.remove("hidden"),r.focus()},be=(D,H,W)=>{if(Y=H,ne=!0,k=!0,ce=new Set(H.dependencyIds||[]),ye=new Set(H.tagIds||[]),re=W?[...W]:[],le=new Set,F=0,a.textContent=`\u7F16\u8F91\u5DE5\u5355 #${H.id}`,R.textContent="\u4FDD\u5B58\u4FEE\u6539",C.classList.add("hidden"),r.value=H.title,o.value=H.description,l.value=String(H.priority),b.value=H.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",T.value=H.autoMerge?"true":"false",ae(D,H.id,H.parentTaskId??null,H.adapterName,H.model,H.verifyPreset),X(),n.classList.remove("hidden"),!W){let Q=H.id;e.getTask(Q).then(te=>{if(Y?.id===Q&&te.detail.attachments){let U=re.filter(G=>le.has(G.id));re=[...te.detail.attachments,...U],X()}}).catch(()=>{})}},Te=()=>{let D=[...le];le.clear();for(let H of D)e.deleteAttachment(H).catch(()=>{})},M=()=>{Te(),n.classList.add("hidden"),Y=null,re=[]};return document.getElementById("closeTaskModalBtn").onclick=M,document.getElementById("cancelTaskModalBtn").onclick=M,i.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let H=f.value,W=A.value==="__custom__",Q=W?v.value.trim():A.value;if(!Q){S("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(W&&y.checked&&await e.saveModel(H,Q,Q,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),F>0){S("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let te=$.value,U=te?Number(te):void 0,G=re.map(j=>j.id),P={title:r.value.trim(),description:o.value.trim(),priority:Number(l.value),executionMode:b.value,autoMerge:T.value==="true",adapterName:H,model:Q,verifyPreset:g.value,dependencyIds:[...ce],tagIds:[...ye],attachmentIds:G};if(Y)U?P.parentTaskId=U:P.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(Y.status)||delete P.dependencyIds,await e.updateTask(Y.id,P),le.clear(),S(`\u5DE5\u5355 #${Y.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{U&&(P.parentTaskId=U),P.publishImmediately=I.checked;let j=await e.createTask(P);le.clear(),S(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${j.id}`)}M(),await t()}catch(H){S(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}})()}),{openCreate:ge,openEdit:be,close:M}}function hn(e,t,n,a,i){let{snapshot:r,mergeQueue:o}=n,l=new Map(r.tags.map(p=>[p.id,p])),b=new Map((r.scheduledTasks||[]).map(p=>[p.id,p])),T=new Map;for(let p of r.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let B=T.get(p.lastTaskId)||[];B.push(p),T.set(p.lastTaskId,B)}let $=new Set(r.staleSessionTaskIds||[]),f=r.sessionActivities||{},A=r.unreadMessageCounts||{},u=_n(r.tasks,r.subtaskProgressByTaskId),v=Jt(n.testQueue),y=Kt(o),g=o?.active??null,C=g?.taskId??r.activeMergeTaskId??null,I=r.tasks.filter(p=>p.status==="Failed"||p.status==="PlanReady"||$.has(p.id)||T.has(p.id));t.innerHTML=[`<button class="tab-btn ${I.length>0?"is-alert":""} ${a.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${I.length})</button>`,...kt.map(p=>{let B=r.tasks.filter(q=>p.statuses.includes(q.status)).length;return`<button class="tab-btn ${a.activeMobileTab===p.key?"active":""}" data-tab="${p.key}">${s(p.title)} (${B})</button>`}),`<button class="tab-btn ${a.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${r.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(p=>{p.onclick=()=>i.onMobileTabChange(p.dataset.tab||"attention")});let w=new Map(r.tasks.map(p=>[p.id,p])),x={boardState:n,taskById:w,tagById:l,scheduleById:b,blockingSchedulesByTaskId:T,staleSet:$,sessionActivities:f,unreadCounts:A,subtaskProgressMap:u,testRunByTaskMap:v,mergeEntryByTaskMap:y,activeMerge:g,activeMergeTaskId:C};if(e.className="board-grid",a.activeMobileTab==="attention"&&window.innerWidth<=780){let p=Ge(I,"attention",x),B=p.map(q=>Ye(q,x)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${p.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${B}</div>
      </section>
    `,gn(e,i);return}e.innerHTML=kt.map(p=>{let B=r.tasks.filter(ie=>p.statuses.includes(ie.status)),q=a.activeMobileTab!=="all"&&a.activeMobileTab!==p.key?"mobile-hidden":"";if(p.key==="done"&&a.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${q}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${B.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let Z="",oe="";if(p.key==="active"){let ie=Ge(B.filter(re=>re.status==="Planning"||re.status==="Running"),"active",x),Y=Ge(B.filter(re=>re.status==="Waiting"),"waiting",x),ce=ie.map(re=>Ye(re,x)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',ye=Y.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${Y.length}</span>
          </div>
          ${Y.map(re=>Ye(re,x)).join("")}
        `:"";Z=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${r.activeSlotCount}/${r.maxConcurrency}</span>
        </div>
        ${ce}
        ${ye}
      `}else if(p.key==="done"){let ie=Ge(B.filter(le=>le.status==="Done"),"done",x),Y=Ge(B.filter(le=>le.status==="Cancelled"),"done",x),ce=ie.map(le=>le.id);ce.length>0&&(oe+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ce.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),oe+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let ye=ie.map(le=>Ye(le,x)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',re=Y.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${Y.length})</span>
            <span>${a.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${a.cancelledExpanded?Y.map(le=>Ye(le,x)).join(""):""}
        `:"";Z=`${ye}${re}`}else Z=Ge(B,p.key,x).map(Y=>Ye(Y,x)).join("")||`<div class="empty-col">${p.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${p.columnClass||""} ${q}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${p.dotColor};"></i>
            <span>${s(p.title)}</span>
            <span class="column-count">${B.length}</span>
          </span>
          <span class="column-actions">${oe}</span>
        </div>
        <div class="column-list" data-col-scroll="${p.key}">${Z}</div>
      </section>
    `}).join(""),gn(e,i);let _=e.querySelector("#expandDoneColBtn");_&&(_.onclick=()=>i.onToggleDoneCollapsed());let d=e.querySelector("#collapseDoneColBtn");d&&(d.onclick=()=>i.onToggleDoneCollapsed());let R=e.querySelector("#toggleCancelledBtn");R&&(R.onclick=()=>i.onToggleCancelledExpanded());let m=e.querySelector("#bulkArchiveDoneBtn");m&&(m.onclick=()=>{let p=r.tasks.filter(B=>B.status==="Done"&&!B.isArchived).map(B=>B.id);p.length!==0&&(async()=>await Ne(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${p.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(p))()})}function Ge(e,t,n){let a=[...e];if(t==="merge")return a.sort((r,o)=>{let l=n.activeMergeTaskId===r.id?0:1,b=n.activeMergeTaskId===o.id?0:1;if(l!==b)return l-b;let T=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999,$=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999;return T-$||o.priority-r.priority||r.id-o.id}),a;if(t==="done")return a.sort((r,o)=>{let l=new Date(r.completedAtUtc||r.updatedAtUtc).getTime();return new Date(o.completedAtUtc||o.updatedAtUtc).getTime()-l||o.id-r.id}),a;if(t==="backlog"){let r=o=>o==="Queued"?0:o==="Blocked"?1:2;return a.sort((o,l)=>r(o.status)-r(l.status)||l.priority-o.priority||o.id-l.id),a}let i=r=>{let o=0;return r.status==="Failed"&&(o+=40),n.blockingSchedulesByTaskId.has(r.id)&&(o+=30),n.staleSet.has(r.id)&&(o+=25),n.boardState.snapshot.mergeLockTaskId===r.id&&(o+=20),r.status==="PlanReady"&&(o+=15),(n.unreadCounts[String(r.id)]||0)>0&&(o+=10),n.testRunByTaskMap.get(r.id)?.status==="Running"&&(o+=5),o};return a.sort((r,o)=>i(o)-i(r)||o.priority-r.priority||r.id-o.id),a}function gn(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=a=>{a.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function _n(e,t){let n=new Map;if(t){for(let[i,r]of Object.entries(t)){let o=Number(i);Number.isFinite(o)&&r&&r.totalCount>0&&n.set(o,r)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let r=a.get(i.parentTaskId)||[];r.push(i),a.set(i.parentTaskId,r)}for(let[i,r]of a.entries()){let o=ze(r);o&&n.set(i,o)}return n}function Qn(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Ye(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],a=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,o=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,l=t.boardState.snapshot.mergeLockTaskId===e.id,b=t.testRunByTaskMap.get(e.id),T=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",$=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",f=[];e.status==="Failed"&&e.lastError?f.push(`<div class="card-excerpt card-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&f.push(`<div class="card-excerpt card-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let A=Ve(t.subtaskProgressMap.get(e.id),"card");if(A&&f.push(A),e.status==="MergeQueued"){let w=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,x=t.mergeEntryByTaskMap.get(e.id),E=gt(w,x,b);E&&f.push(E)}else{let w=st(b,e.status);w&&f.push(w)}let u=[];e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),r>0&&u.push(`<span class="tag tag-msg">\u2709 ${r} \u672A\u8BFB</span>`),o>0&&u.push(`<span class="tag" title="\u5305\u542B ${o} \u4E2A\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6">\u{1F4CE} ${o}</span>`),l&&u.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let v=zn(i,a);v&&u.push(v);for(let w of n)u.push(`<span class="tag tag-err" title="${s(w.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${s(w.name)}</span>`);if(e.status==="Waiting"){let w=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(x=>`#${x}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${w} \xB7 ${s(ct(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(w=>`#${w}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let y=(e.tagIds||[]).map(w=>t.tagById.get(w)).filter(w=>!!w);for(let w of y.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${s(w.color)};color:${s(w.color)};">${s(w.name)}</span>`);y.length>2&&u.push(`<span class="tag">+${y.length-2}</span>`);let g=[];Qn(e,t)&&g.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&g.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&g.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&g.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&g.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let C=g.length>0?`<div class="card-actions">${g.join("")}</div>`:"",I=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${T} ${I}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${$}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(ve[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${s(e.title)}">${s(e.title)}</div>
      ${f.join("")}
      <div class="card-footer">
        <div class="card-meta">${u.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
      </div>
      ${C}
    </article>
  `}function zn(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${a}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var Et=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Bt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ct=80,qe=new Set,Be="full",fn="",Se=0,xe=0,At=0,at=null;function Vn(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),r=a/i,o=Bt[Bt.length-1];for(let $ of Bt)if($>=r){o=$;break}let l=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),b=Math.ceil(e/o)*o,T=[];for(let $=b;$<=t;$+=o){let f=($-e)/a*100;f>=0&&f<=100&&T.push({ms:$,pct:f,label:dt($,l)})}return(T.length===0||T[0].pct>14)&&T.unshift({ms:e,pct:0,label:dt(e,l)}),T[T.length-1].pct<86&&T.push({ms:t,pct:100,label:dt(t,l)}),T}function vn(e,t,n,a){at&&(at.disconnect(),at=null),e.className="timeline-page";let i=new Map(n.map(L=>[L.id,L])),r=new Date(t.windowStartUtc).getTime(),o=Math.max(r+6e4,new Date(t.windowEndUtc).getTime()),l=`${t.windowStartUtc}|${a.includeArchived}`;fn!==l||xe<=Se||Se<r-6e4||xe>o+3e5?(fn=l,Se=r,xe=o):Math.abs(xe-o)<3e4&&Math.abs(Se-r)<3e4&&(Se=r,xe=o);let b=t.excludedArchivedTaskCount??0,T=a.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':b>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${b} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",$=Et.map(L=>`
      <button type="button" class="legend-item legend-toggle ${qe.has(L.key)?"is-hidden":""}" data-series-toggle="${L.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${L.swatchClass}" style="border-top-color:${L.color};"></i>
        <span>${s(L.label)}</span>
      </button>
    `).join(""),f=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(L=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ue[L]};"></i>
      ${s(ve[L])}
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
          ${$}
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
      ${f}
    </div>
  `;let A=e.querySelector("#tlWorkspace"),u=e.querySelector("#tlChartBand"),v=e.querySelector("#tlYAxisCol"),y=e.querySelector("#tlChartWrap"),g=e.querySelector("#tlTopAxisTrack"),C=e.querySelector("#tlTopTicks"),I=e.querySelector("#tlBottomTicks"),w=e.querySelector("#tlScroll"),x=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),_=e.querySelector("#tlCrosshairPill"),d=e.querySelector("#tlChartTooltip"),R=Date.now(),m=t.concurrencySeries||[],p=m.map(L=>new Date(L.atUtc).getTime()),B=[],q=()=>g.getBoundingClientRect(),Z=()=>window.innerWidth<=640?60:44,oe=()=>{let L=Math.max(240,g.clientWidth||640);B=Vn(Se,xe,L);let z=B.map((O,se)=>`<span class="tl-tick-label ${se===0&&O.pct<4?"is-first":se===B.length-1&&O.pct>96?"is-last":""}" style="left:${O.pct.toFixed(3)}%;">${s(O.label)}</span>`).join("");C.innerHTML=z,I.innerHTML=z},pe=()=>{if(Be==="collapsed")return;let L=Math.max(240,Math.floor(y.clientWidth||g.clientWidth||640)),z=Be==="mini"?64:154,O=10,ae=Math.max(24,z-O-8),ge=Math.max(1,xe-Se),be=Et.filter(V=>!qe.has(V.key)),Te=m.reduce((V,J)=>Math.max(V,J.activeExecutionCount,J.activeTestCount??0,J.queuedTestCount??0,J.waitingCount,J.mergeQueuedCount,J.planReadyCount),0),M=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,Te+1,2),D=V=>(V-Se)/ge*L,H=V=>O+ae-V/M*ae;v.innerHTML=`<span>${M}</span>${Be==="full"?`<span>${Math.round(M/2)}</span>`:""}<span>0</span>`;let W=ae/M,Q=Math.min(3.2,Math.max(1.8,W*.22)),te=O+2,U=O+ae-1.5,G=new Map;for(let V of be)G.set(V.key,new Array(m.length));for(let V=0;V<m.length;V++){let J=m[V],de=new Map;for(let fe of be){let Pe=fe.pick(J),$e=de.get(Pe)||[];$e.push(fe),de.set(Pe,$e)}for(let[fe,Pe]of de.entries()){let $e=H(fe),Ee=Pe.length;for(let Ce=0;Ce<Ee;Ce++){let De=$e;Ee>1?De=fe===0?U-(Ee-1-Ce)*Q:$e+(Ce-(Ee-1)/2)*Q:fe===0&&(De=U),G.get(Pe[Ce].key)[V]=Math.max(te,Math.min(U,De))}}}let P=V=>{if(m.length===0)return"";let J=G.get(V.key);if(!J||J.length===0)return"";let de=`M ${D(p[0]).toFixed(1)} ${J[0].toFixed(1)}`;for(let fe=1;fe<m.length;fe++){let Pe=J[fe-1].toFixed(1),$e=D(p[fe]).toFixed(1),Ee=J[fe].toFixed(1);de+=` L ${$e} ${Pe} L ${$e} ${Ee}`}return de},j=()=>{if(m.length===0||qe.has("active"))return"";let V=`M ${D(p[0]).toFixed(1)} ${H(m[0].activeExecutionCount).toFixed(1)}`;for(let Pe=1;Pe<m.length;Pe++){let $e=H(m[Pe-1].activeExecutionCount).toFixed(1),Ee=D(p[Pe]).toFixed(1),Ce=H(m[Pe].activeExecutionCount).toFixed(1);V+=` L ${Ee} ${$e} L ${Ee} ${Ce}`}let J=D(p[m.length-1]).toFixed(1),de=D(p[0]).toFixed(1),fe=(O+ae).toFixed(1);return`${V} L ${J} ${fe} L ${de} ${fe} Z`},ue=B.map(V=>{let J=V.pct/100*L;return`<line x1="${J.toFixed(1)}" y1="${O}" x2="${J.toFixed(1)}" y2="${(O+ae).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),c=[0,Math.round(M/2),M].filter((V,J,de)=>de.indexOf(V)===J).map(V=>{let J=H(V);return`<line x1="0" y1="${J.toFixed(1)}" x2="${L}" y2="${J.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),h=H(t.maxConcurrency),N=j(),me=be.map(V=>{let J=P(V);if(!J)return"";let de=V.dashArray?` stroke-dasharray="${V.dashArray}"`:"";return`<path d="${J}" fill="none" stroke="${V.color}" stroke-width="${V.strokeWidth}"${de} stroke-linejoin="round" stroke-linecap="round" />`}).join("");y.innerHTML=`
      <svg width="${L}" height="${z}" viewBox="0 0 ${L} ${z}" class="concurrency-svg" preserveAspectRatio="none">
        ${c}
        ${ue}
        <line x1="0" y1="${h.toFixed(1)}" x2="${L}" y2="${h.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${N?`<path d="${N}" fill="rgba(94,139,255,0.14)" />`:""}
        ${me}
      </svg>
    `},ie=()=>{let L=t.tasks.length;if(L===0){x.style.paddingTop="0px",x.style.paddingBottom="0px",x.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let z=Z(),O=Math.max(1,xe-Se),se=L>Ct,ae=0,ge=L;if(se){let M=w.clientHeight||480,D=Math.ceil(M/z);ae=Math.max(0,Math.floor(w.scrollTop/z)-8),ge=Math.min(L,ae+D+16),x.style.paddingTop=`${ae*z}px`,x.style.paddingBottom=`${Math.max(0,L-ge)*z}px`}else x.style.paddingTop="0px",x.style.paddingBottom="0px";let be=B.map(M=>`<span class="gantt-gridline" style="left:${M.pct.toFixed(3)}%;"></span>`).join(""),Te=t.tasks.slice(ae,ge);x.innerHTML=Te.map(M=>{let D=M.tagIds.slice(0,1).map(Q=>{let te=i.get(Q);return te?`<span class="tag tag-custom" style="border-color:${s(te.color)};color:${s(te.color)};">${s(te.name)}</span>`:""}).join(""),H=M.spans.map(Q=>{let te=new Date(Q.startedAtUtc).getTime(),U=Q.endedAtUtc?new Date(Q.endedAtUtc).getTime():R;if(U<=Se||te>=xe)return"";let G=Math.max(Se,te),P=Math.min(xe,U);if(P<=G)return"";let j=(G-Se)/O*100,ue=Math.max(.45,(P-G)/O*100),c=Ue[Q.status]||"#64748b",h=Math.max(0,(U-te)/1e3),N=`${ve[Q.status]||Q.status}\uFF08\u7B2C ${Q.attempt} \u6B21\uFF09
${ke(Q.startedAtUtc)} ~ ${Q.endedAtUtc?ke(Q.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${we(h)}${Q.note?`
\u8BF4\u660E\uFF1A${Q.note}`:""}`;return`<div class="gantt-seg" style="left:${j.toFixed(3)}%;width:${ue.toFixed(3)}%;background:${c};" title="${s(N)}"></div>`}).join(""),W=M.currentStatus==="Failed"?"task-key-err":M.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${M.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${W}">#${M.taskId}</span>
              <span class="gantt-title" title="${s(M.title)}">${s(M.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(M.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(ve[M.currentStatus]||M.currentStatus)}</span>
              ${D}
            </div>
          </div>
          <div class="gantt-track">
            ${be}
            <div class="gantt-bar-wrap">${H}</div>
          </div>
        </div>
      `}).join("")},Y=()=>{oe(),pe(),ie()},ce=(L,z)=>{let O=q(),se=A.getBoundingClientRect();if(O.width<=0)return;let ae=L-O.left;if(ae<0||ae>O.width){ye();return}let ge=O.left-se.left+ae,be=(Be==="collapsed"?g:u).getBoundingClientRect().top-se.top,Te=w.getBoundingClientRect().bottom-se.top;E.style.top=`${Math.max(0,Math.round(be))}px`,E.style.height=`${Math.max(0,Math.round(Te-be))}px`,E.style.transform=`translateX(${ge.toFixed(1)}px)`,E.classList.remove("hidden");let M=ae/O.width,D=Se+M*(xe-Se);_.textContent=St(D);let H=Math.max(58,Math.min(O.width-58,ae));if(_.style.left=`${H.toFixed(0)}px`,_.classList.remove("hidden"),z&&m.length>0&&Be!=="collapsed"){let W=0;for(let ue=0;ue<p.length&&p[ue]<=D;ue++)W=ue;let Q=m[W],te=Et.map(ue=>`
        <div class="chart-tooltip-row" ${qe.has(ue.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${ue.color};"></i>${s(ue.label)}</span>
          <span class="chart-tooltip-val">${ue.pick(Q)}</span>
        </div>
      `).join("");d.innerHTML=`
        <div class="chart-tooltip-time">${s(St(D))}</div>
        ${te}
      `,d.classList.remove("hidden");let U=d.offsetWidth||180,G=u.getBoundingClientRect().top-se.top+8,P=ge+12,j=P+U>se.width-8?Math.max(8,ge-U-12):P;d.style.top=`${Math.round(G)}px`,d.style.left=`${Math.round(j)}px`}else d.classList.add("hidden")},ye=()=>{E.classList.add("hidden"),_.classList.add("hidden"),d.classList.add("hidden")},re=(L,z=.5)=>{let O=Math.max(6e4,o-r),se=xe-Se,ae=Math.min(O,6e4),ge=Math.max(ae,Math.min(O,se*L)),Te=Se+se*z-ge*z,M=Te+ge;Te<r&&(Te=r,M=Math.min(o,Te+ge)),M>o&&(M=o,Te=Math.max(r,M-ge)),Se=Te,xe=M,Y()},le=()=>{Se=r,xe=o,Y()},F=e.querySelector("#tlToggleArchivedBtn");F&&(F.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(L=>{L.onclick=()=>{let z=L.dataset.seriesToggle;qe.has(z)?(qe.delete(z),L.classList.remove("is-hidden")):(qe.add(z),L.classList.add("is-hidden")),pe()}}),e.querySelectorAll("[data-chart-mode]").forEach(L=>{L.onclick=()=>{Be=L.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(z=>z.classList.toggle("active",z===L)),u.classList.toggle("is-mini",Be==="mini"),u.classList.toggle("is-collapsed",Be==="collapsed"),Y()}}),e.querySelector("#tlZoomInBtn").onclick=()=>re(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>re(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>le(),g.ondblclick=()=>le();let ne=null,k=0,X=0;g.onmousedown=L=>{ne=L.clientX,k=Se,X=xe;let z=se=>{if(ne===null)return;let ae=Math.max(1,g.clientWidth),ge=se.clientX-ne,be=X-k,Te=-(ge/ae)*be,M=k+Te,D=X+Te;M<r&&(M=r,D=r+be),D>o&&(D=o,M=Math.max(r,o-be)),Se=M,xe=D,Y()},O=()=>{ne=null,window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",O)};window.addEventListener("mousemove",z),window.addEventListener("mouseup",O)};let ee=(L,z)=>{if(z&&!L.ctrlKey&&!L.metaKey)return;L.preventDefault();let O=q(),se=O.width>0?Math.max(0,Math.min(1,(L.clientX-O.left)/O.width)):.5;re(L.deltaY>0?1.35:.74,se)};if(g.addEventListener("wheel",L=>ee(L,!1),{passive:!1}),A.addEventListener("wheel",L=>ee(L,!0),{passive:!1}),y.onmousemove=L=>ce(L.clientX,!0),w.onmousemove=L=>ce(L.clientX,!1),A.onmouseleave=()=>ye(),x.onclick=L=>{let z=L.target.closest(".gantt-row");z&&z.dataset.taskId&&a.onSelectTask(Number(z.dataset.taskId))},w.onscroll=()=>{At=w.scrollTop,t.tasks.length>Ct&&ie()},Y(),w.scrollTop=At,t.tasks.length>Ct&&At>0&&ie(),typeof ResizeObserver<"u"){let L=Math.floor(g.clientWidth);at=new ResizeObserver(()=>{let z=Math.floor(g.clientWidth);z>0&&Math.abs(z-L)>=6&&(L=z,Y())}),at.observe(g)}}var ot="topo";function Lt(e,t,n){let a=t.get(e);if(!a)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=a.status==="Done",r=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=i?"\u2713":n?"\u2197":"\u23F3",l=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${a.id} [${ve[a.status]||a.status}] ${a.title}`;return`<button type="button" class="dep-pill ${r}" data-tree-jump="${a.id}" title="${s(l)}">${o} #${a.id}</button>`}function Ht(e,t,n,a){e.className="tree-page";let i=t.snapshot.tasks,r=new Map(t.snapshot.tags.map(v=>[v.id,v])),o=new Map(i.map(v=>[v.id,v])),l=new Map;for(let v of i){let y=v.parentTaskId&&o.has(v.parentTaskId)?v.parentTaskId:null,g=l.get(y)||[];g.push(v),l.set(y,g)}let b=new Set,T=t.snapshot.subtaskProgressByTaskId||{},$=(v,y)=>{if(v.length===0)return"";if(ot==="priority")return[...v].sort((_,d)=>d.priority-_.priority||_.id-d.id).map(_=>f(_,null,!1)).join("");let g=ut(v,o),C=g.hasInternalDeps&&g.waveCount>1&&!y,I=new Map;for(let E of g.nodes)I.set(E.waveIndex,(I.get(E.waveIndex)||0)+1);let w=-1,x=[];g.hasCycle&&x.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let E of g.nodes){if(C&&E.waveIndex!==w){w=E.waveIndex;let d=I.get(E.waveIndex)||1,R=E.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${E.waveIndex+1}${d>1?` \xB7 \u53EF\u5E76\u884C \xD7${d}`:""}`;x.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${s(R)}</span>
            ${E.waveIndex>0&&!E.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let _=g.hasInternalDeps&&!C?`S${E.waveIndex+1}`:null;x.push(f(E.task,_,E.inCycle,E.inSiblingDeps,E.externalDeps))}return x.join("")},f=(v,y,g,C=[],I=[])=>{if(b.has(v.id))return"";b.add(v.id);let w=l.get(v.id)||[],x=T[String(v.id)]||ze(w),E=Ve(x,"tree"),_=(v.tagIds||[]).map(Z=>{let oe=r.get(Z);return oe?`<span class="tag tag-custom" style="border-color:${s(oe.color)};color:${s(oe.color)};">${s(oe.name)}</span>`:""}).join(""),d=ot==="topo"?[...C.map(Z=>Lt(Z,o,!1)),...I.map(Z=>Lt(Z,o,!0))]:(v.dependencyIds||[]).map(Z=>Lt(Z,o,!1)),R=d.length>0?d.join(""):"",m=v.mergedCommitHash?`<span class="tag tag-hash">${s(Ae(v.mergedCommitHash))}</span>`:v.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ae(v.deliveredBranchHash))}</span>`:"",p=v.status==="Failed"?"is-failed":v.status==="PlanReady"?"is-plan":"",B=v.status==="Failed"?"task-key-err":v.status==="PlanReady"?"task-key-warn":"",q=w.length>0?`<div class="tree-children">${$(w,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${p} ${g?"is-cycle":""}" data-task-id="${v.id}">
          <div class="tree-node-left">
            ${y?`<span class="wave-pill">${s(y)}</span>`:""}
            <span class="task-key task-key-sm ${B}">#${v.id}</span>
            <span class="status-badge st-${s(v.status)}">${s(ve[v.status]||v.status)}</span>
            <strong class="tree-node-title">${s(v.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${R}
            ${E}
            ${_}
            ${m}
            <span class="text-faint mono">P${v.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${v.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${q}
      </div>
    `},A=l.get(null)||[],u=A.length>0?$(A,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${ot==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${ot==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${u}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(v=>{v.onclick=()=>{ot=v.dataset.treeSort||"topo",Ht(e,t,n,a)}}),e.querySelectorAll(".tree-node-card").forEach(v=>{v.onclick=()=>n(Number(v.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(v=>{v.onclick=y=>{y.stopPropagation(),n(Number(v.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(v=>{v.onclick=y=>{y.stopPropagation(),a(Number(v.dataset.parentId))}})}function yn(e){let t=null,n=null,a=null,i="board",r="attention",o=!1,l=!1,b=!1,T=!1,$=!1,f,A="",u="",v=null,y=!1,g={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},C=document.getElementById("mainContent"),I=document.getElementById("filterTabs"),w=document.getElementById("systemAlertBar"),x=document.getElementById("queuePopover"),E=document.getElementById("resourcePopover"),_=document.getElementById("toolsMenuPopover"),d=document.getElementById("filterPopover"),R=document.getElementById("queuePillBtn"),m=document.getElementById("resourcePillBtn"),p=document.getElementById("toolsMenuBtn"),B=document.getElementById("moreFilterBtn"),q=document.getElementById("filterTimePreset"),Z=document.getElementById("customTimeWrap"),oe=document.getElementById("filterCustomFrom"),pe=document.getElementById("filterCustomTo"),ie=document.getElementById("filterTerminalOnly"),Y=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),ye=document.getElementById("filterSearch"),re=document.getElementById("filterCountBadge"),le=document.getElementById("clearFilterBtn"),F=document.getElementById("activeFilterCount"),ne=document.getElementById("archiveBoxBtn");ln();let k=c=>{for(let h of[x,E,_,d])h!==c&&h.classList.add("hidden")},X=()=>{a=null,nn(),document.getElementById("detailDrawer").classList.add("hidden")},ee=pn(e,async()=>{await P(!1,!0)}),L=mn(e,async()=>{await P(!1,!0)}),z=dn(e,async()=>{await P(!1,!0)}),O=un(e,async()=>{await P(!1,!0)},c=>{G(c,!1)}),se=jt(e,{onSelectTask:c=>{G(c,!1)},onBoardChanged:async()=>{await P(!1,!0)}}),ae={onSelectTask:c=>{G(c,!1)},onUpdateRuntime:async(c,h,N,me,V)=>{try{await e.updateRuntime(c,h,N,me,V),V&&S("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await P(!1,!0)}catch(J){S(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${J.message}`)}},onProbeAntigravity:async()=>{try{let c=await e.probeAntigravity();return S(c.message||(c.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await P(!1,!0),c}catch(c){return S(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${c.message}`),null}},onConnectAntigravity:async c=>{try{let h=await e.connectAntigravity(c);return S(h.message||(h.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),h.connected&&await P(!1,!0),h}catch(h){return S(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${h.message}`),null}},onApplyPerformancePreset:async c=>{try{let h=await e.applyPerformancePreset(c,!1);S(h.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${h.record.presetName}\u300D\uFF1A${h.record.summary}`:`\u9884\u8BBE\u300C${h.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${h.record.errorMessage||h.record.summary}`),await P(!1,!0)}catch(h){S(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${h.message}`)}},onOpenPerformancePlanModal:()=>{k(),be()},onShowToast:c=>{S(c)}},ge={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async c=>{let h=await e.setPerformancePlanEnabled(c);return await P(!0,!0),h},onSavePreset:async c=>{let h=await e.savePerformancePreset(c);return await P(!0,!0),h.snapshot},onDeletePreset:async c=>{let h=await e.deletePerformancePreset(c);return await P(!0,!0),h},onApplyPreset:async(c,h)=>{let N=await e.applyPerformancePreset(c,h);return await P(!0,!0),N},onSaveRule:async c=>{let h=await e.savePerformanceRule(c);return await P(!0,!0),h.snapshot},onDeleteRule:async c=>{let h=await e.deletePerformanceRule(c);return await P(!0,!0),h},onToggleRule:async(c,h)=>{let N=await e.togglePerformanceRule(c,h);return await P(!0,!0),N.snapshot},onApplyTemplate:async c=>{let h=await e.applyPerformanceTemplate(c);return await P(!0,!0),h},onConfirm:(c,h,N="\u786E\u5B9A",me=!1)=>Ne(h,c,N,me),onShowToast:c=>S(c)};async function be(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&Ie(t.performancePlan,ge);try{let h=await e.getPerformancePlans();Ie(h,ge)}catch(h){S(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${h.message}`)}}function Te(){let c=document.getElementById("fastForwardModal"),h=document.getElementById("fastForwardTargetHint");h&&t&&(h.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,c.classList.remove("hidden")}function M(c){let{generatedAtUtc:h,...N}=c.snapshot;return JSON.stringify({snapshot:N,adapters:c.adapters,connectedWaiterTaskIds:c.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:c.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:c.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:c.pendingMergeRetryTaskIds,testQueue:c.testQueue,mergeQueue:c.mergeQueue,performancePlan:c.performancePlan})}function D(c,h){if(t){S(`${c}\uFF1A${h}`);return}C.className="tree-page",C.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(h)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let N=document.getElementById("retryBootBtn");N&&(N.onclick=()=>{P(!1,!0)})}function H(){if(!t)return;let{snapshot:c,testQueue:h,mergeQueue:N}=t;document.getElementById("repoBadge").textContent=`${c.repositoryName} \xB7 ${c.baseBranch}`;let me=Math.max(1,c.totalLogicalProcessors??16),V=c.testMaxCpuCores??0,J=V>0&&V<me?`${V}\u6838`:"\u6EE1\u6838",de=document.getElementById("slotLiveDot");de.className=c.dispatchPaused?"live-dot is-warn":c.activeSlotCount>0?"live-dot is-run":"live-dot";let fe=t.performancePlan?.currentMaxCpuPerformancePercent,Pe=fe!=null&&fe<100?` \xB7 CPU ${fe}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${c.activeSlotCount}/${c.maxConcurrency} \xB7 ${J}${Pe}`;let $e=t.performancePlan?.recentEvents?.[0];y?$e&&$e.eventId!==v&&(v=$e.eventId,$e.triggerSource==="schedule"&&S(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${$e.presetName}\u300D\uFF1A${$e.summary}`)):(y=!0,v=$e?.eventId||null);let Ee=document.getElementById("menuPerfPlanMeta");if(Ee){let he=t.performancePlan;he?he.enabled?he.nextTrigger?Ee.textContent=`\u4E0B\u6B21 ${he.nextTrigger.displayText}`:Ee.textContent=he.presets.length>0?`${he.presets.length} \u9884\u8BBE`:"":Ee.textContent="\u5DF2\u505C\u7528":Ee.textContent=""}let Ce=N?.active,De=N?.queued?.length??0,bt=h?.running||[],rt=h?.queued?.length??0,it=document.getElementById("queueLiveDot"),lt=document.getElementById("queuePillText");if(R.classList.remove("is-active","is-test-running","is-warn"),Ce){R.classList.add("is-active"),it.className="live-dot is-merge";let he=De+rt;lt.textContent=`\u{1F500} #${Ce.taskId} ${Ce.stageLabel}${he>0?` (+${he})`:""}`}else if(bt.length>0){R.classList.add("is-test-running"),it.className="live-dot is-test";let he=bt[0],kn=(he.totalStepCount||0)>0?` ${Math.min(he.currentStepIndex||(he.completedStepCount||0)+1,he.totalStepCount)}/${he.totalStepCount}`:"",Sn=he.estimatedRemainingMs?` ~${Me(he.estimatedRemainingMs)}`:"",qt=Math.max(0,bt.length-1)+rt+De;lt.textContent=`\u{1F9EA} #${he.taskId}${kn}${Sn}${qt>0?` (+${qt})`:""}`}else De>0||rt>0?(R.classList.add("is-warn"),it.className="live-dot is-warn",lt.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${De+rt}`):(it.className="live-dot",lt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Dt=document.getElementById("pauseDispatchBtn");Dt.textContent=c.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",Dt.className=c.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Ft=c.scheduledTasks||[],Xe=Ft.filter(he=>he.hasOverlapWarning),Nt=Ft.filter(he=>he.enabled).length;document.getElementById("menuScheduleMeta").textContent=Xe.length>0?`\u26A0 ${Xe.length} \u544A\u8B66`:Nt>0?`${Nt} \u542F\u7528`:"";let Tt=document.getElementById("toolsAlertBadge");Xe.length>0?(Tt.textContent=String(Xe.length),Tt.classList.remove("hidden")):Tt.classList.add("hidden");let Ot=c.archivedTaskCount??0;ne.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${Ot})`,document.getElementById("menuArchiveMeta").textContent=`${Ot} \u6761`;let bn=Le(c.tags||[]),Tn=g.selectedTagId!==null?String(g.selectedTagId):"";Y.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...bn.map(he=>`<option value="${he.tag.id}">${"\u3000".repeat(he.depth)}${s(he.tag.name)}</option>`)].join(""),Y.value=Tn;let We=0;g.timePreset!=="all"&&We++,g.filterTerminalOnly||We++,g.includeChildTags||We++,F.textContent=String(We),F.classList.toggle("hidden",We===0);let $n=We>0||!!g.search.trim()||g.selectedTagId!==null;le.classList.toggle("hidden",!$n);let $t=c.activeTotalTaskCount??c.tasks.length;re.textContent=c.tasks.length===$t?`\u5F53\u524D ${$t} \u6761`:`\u663E\u793A ${c.tasks.length} / ${$t} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),W(Xe),x.classList.contains("hidden")||It(x,t,ae),E.classList.contains("hidden")||xt(E,t,ae)}function W(c){if(!t)return;let{snapshot:h}=t,N=[];h.mergeLockTaskId&&N.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${h.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${h.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let J of c)N.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${J.lastTaskId||0}" title="${s(J.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${s(J.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${J.skippedCount} \u6B21\uFF09
        </button>
      `);let me=h.staleSessionTaskIds||[];if(me.length>0&&N.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${me[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${me.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${me.slice(0,3).join(", #")}${me.length>3?"\u2026":""}\uFF09
        </button>
      `),N.length===0){w.classList.add("hidden"),w.innerHTML="";return}w.classList.remove("hidden"),w.innerHTML=`
      <div class="alert-strip-items">${N.join("")}</div>
      ${c.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,w.querySelectorAll("[data-alert-unlock-lock]").forEach(J=>{J.onclick=()=>{let de=Number(J.dataset.alertUnlockLock);(async()=>await Ne(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${de} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&ae.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),w.querySelectorAll("[data-alert-schedule-task]").forEach(J=>{J.onclick=()=>{let de=Number(J.dataset.alertScheduleTask);de>0?G(de,!1):t&&O.open(t)}}),w.querySelectorAll("[data-alert-jump-task]").forEach(J=>{J.onclick=()=>{G(Number(J.dataset.alertJumpTask),!1)}});let V=w.querySelector("#alertOpenScheduleBtn");V&&(V.onclick=()=>{t&&O.open(t)})}function Q(){let c=new Map;return C.querySelectorAll("[data-col-scroll]").forEach(h=>{h.dataset.colScroll&&c.set(h.dataset.colScroll,h.scrollTop)}),{mainLeft:C.scrollLeft,mainTop:C.scrollTop,colScrolls:c}}function te(c){C.scrollLeft=c.mainLeft,C.scrollTop=c.mainTop,C.querySelectorAll("[data-col-scroll]").forEach(h=>{let N=h.dataset.colScroll;N&&c.colScrolls.has(N)&&(h.scrollTop=c.colScrolls.get(N))})}function U(){if(!t)return;H(),o||(o=!0,r=t.snapshot.tasks.some(N=>N.status==="Failed"||N.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let c=Q();i==="board"?(I.classList.remove("force-hidden"),hn(C,I,t,{activeMobileTab:r,doneColumnCollapsed:l,cancelledExpanded:b},{onSelectTask:h=>{G(h,!1)},onForceWake:h=>{(async()=>{try{await e.forceWake(h,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),S(`\u5DE5\u5355 #${h} \u5DF2\u5F3A\u5236\u5524\u9192`),await P(!1,!0)}catch(N){S(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${N.message}`)}})()},onApprovePlan:h=>{(async()=>{try{await e.approvePlan(h,!0),S(`\u5DE5\u5355 #${h} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await P(!1,!0)}catch(N){S(`\u6279\u51C6\u5931\u8D25\uFF1A${N.message}`)}})()},onRetryTask:h=>{(async()=>{try{await e.retryTask(h),S(`\u5DE5\u5355 #${h} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await P(!1,!0)}catch(N){S(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${N.message}`)}})()},onStartTaskNow:h=>{(async()=>{try{await e.startTaskNow(h),S(`\u5DE5\u5355 #${h} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await P(!1,!0)}catch(N){S(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${N.message}`)}})()},onArchiveTask:(h,N)=>{(async()=>{try{let me=await e.archiveTask(h,N);S(me.message||(N?`\u5DE5\u5355 #${h} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`)),N&&a===h&&X(),await P(!1,!0),se.refreshIfOpen()}catch(me){S(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${me.message}`)}})()},onBulkArchiveDone:h=>{h.length&&(async()=>{S(`\u6B63\u5728\u5F52\u6863 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let N=await e.archiveTasksBatch(h,!0);a!==null&&h.includes(a)&&X(),S(N.message||`\u5DF2\u5F52\u6863 ${N.archivedTaskCount??h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await P(!1,!0),se.refreshIfOpen()}catch(N){S(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${N.message}`)}})()},onMobileTabChange:h=>{r=h,U()},onToggleDoneCollapsed:()=>{l=!l,U()},onToggleCancelledExpanded:()=>{b=!b,U()}}),te(c)):i==="tree"?(I.classList.add("force-hidden"),Ht(C,t,h=>{G(h,!1)},h=>{t&&ee.openCreate(t,h)}),te(c)):(I.classList.add("force-hidden"),n?vn(C,n,t.snapshot.tags||[],{onSelectTask:h=>{G(h,!1)},includeArchived:T,onToggleIncludeArchived:()=>{T=!T,P(!1,!0)}}):(C.className="tree-page",C.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),vt(),L.refresh(t),z.refresh(t),O.refresh(t)}async function G(c,h){try{a=c;let N=await e.getTask(c),me=new Map((t?.snapshot.tasks||[]).map(de=>[de.id,de])),V=t?.mergeQueue?.active??null,J=t?.mergeQueue?.queued?.find(de=>de.taskId===c);sn(N,e,{onRefresh:()=>P(!0,!0),onSelectTask:de=>{G(de,!1)},onEditTask:(de,fe)=>{t&&ee.openEdit(t,de,fe)},onCreateSubtask:de=>{t&&ee.openCreate(t,de)},onCloseDrawer:X},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:me,activeMerge:V,mergeQueueEntry:J}),vt()}catch(N){h||S(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${N.message}`)}}async function P(c=!1,h=!1){if(!$){$=!0;try{let N=Pt(g,!1),me=await e.getSnapshot(N),V=M(me),J=h||!t||V!==A;t=me,A=V;let de=!1;if(i==="timeline"){let fe=Pt(g,T),Pe=await e.getTimeline(fe),$e=JSON.stringify(Pe);de=h||!n||$e!==u,n=Pe,u=$e}J||de?U():H(),a!==null&&await G(a,!0)}catch(N){let me=N.message||String(N);t?c||S(`\u5237\u65B0\u5931\u8D25\uFF1A${me}`):D("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",me)}finally{$=!1}}}let j=(c,h,N)=>{let me=c.classList.contains("hidden");if(k(c),!me){c.classList.add("hidden");return}N&&N(),c.classList.remove("hidden"),cn(c,h)};R.onclick=c=>{c.stopPropagation(),j(x,R,()=>{t&&It(x,t,ae)})},m.onclick=c=>{c.stopPropagation(),j(E,m,()=>{t&&xt(E,t,ae)})},p.onclick=c=>{c.stopPropagation(),j(_,p)},B.onclick=c=>{c.stopPropagation(),j(d,B)},document.addEventListener("click",c=>{let h=c.target;!x.contains(h)&&!E.contains(h)&&!_.contains(h)&&!d.contains(h)&&k()}),document.getElementById("refreshBtn").onclick=()=>{P(!1,!0)},document.getElementById("createBtn").onclick=()=>{k(),t&&ee.openCreate(t,null)},ne.onclick=()=>{k(),se.open()},document.getElementById("menuArchiveBtn").onclick=()=>{k(),se.open()},document.getElementById("menuPerfPlanBtn").onclick=()=>{k(),be()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{k(),Te()},document.getElementById("menuScheduleBtn").onclick=()=>{k(),t&&O.open(t)},document.getElementById("menuTagBtn").onclick=()=>{k(),t&&L.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{k(),t&&z.open(t)},document.getElementById("menuAttachBtn").onclick=()=>{k(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",c=>{c.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",c=>{c.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let c=document.getElementById("confirmFastForwardBtn"),h=document.getElementById("fastForwardCleanUntracked").checked;c.disabled=!0,c.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(h).then(N=>(document.getElementById("fastForwardModal").classList.add("hidden"),S(N.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),P(!1,!0))).catch(N=>{S(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${N.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=X,document.getElementById("detailDrawer").addEventListener("click",c=>{c.target===document.getElementById("detailDrawer")&&X()});let ue=c=>{i!==c&&(i=c,U(),c==="timeline"&&P(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>ue("board"),document.getElementById("viewTreeBtn").onclick=()=>ue("tree"),document.getElementById("viewTimelineBtn").onclick=()=>ue("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;ae.onUpdateRuntime(c).then(()=>{S(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},q.onchange=()=>{g.timePreset=q.value,Z.classList.toggle("hidden",g.timePreset!=="custom"),P(!1,!0)},oe.onchange=()=>{g.customFrom=oe.value,P(!1,!0)},pe.onchange=()=>{g.customTo=pe.value,P(!1,!0)},ie.onchange=()=>{g.filterTerminalOnly=ie.checked,P(!1,!0)},Y.onchange=()=>{g.selectedTagId=Y.value?Number(Y.value):null,P(!1,!0)},ce.onchange=()=>{g.includeChildTags=ce.checked,P(!1,!0)},ye.oninput=()=>{g.search=ye.value,window.clearTimeout(f),f=window.setTimeout(()=>{P(!0,!0)},250)},le.onclick=()=>{g.timePreset="all",g.customFrom="",g.customTo="",g.filterTerminalOnly=!0,g.search="",g.selectedTagId=null,g.includeChildTags=!0,q.value="all",Z.classList.add("hidden"),oe.value="",pe.value="",ie.checked=!0,Y.value="",ce.checked=!0,ye.value="",P(!1,!0)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let h=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),S(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${h.id}`),await P(!1,!0)}catch(h){S(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${h.message}`)}})()}),window.addEventListener("keydown",c=>{let h=c.target?.tagName,N=h==="INPUT"||h==="TEXTAREA"||h==="SELECT";if(c.key==="Escape"){k();for(let me of["taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let V=document.getElementById(me);if(V&&!V.classList.contains("hidden")){V.classList.add("hidden");return}}if(a!==null){X();return}se.isOpen()&&se.close();return}N||c.ctrlKey||c.metaKey||c.altKey||(c.key==="/"?(c.preventDefault(),ye.focus(),ye.select()):c.key==="1"?ue("board"):c.key==="2"?ue("tree"):c.key==="3"&&ue("timeline"))}),window.addEventListener("error",c=>{D("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let h=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");D("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",h)}),(async()=>{try{await e.connect(c=>{t=c,A=M(c),U()},()=>{P(!0,!1)},c=>{let h=document.getElementById("bootSubText");h&&!t&&(h.textContent=c)}),t||await P(!1,!0)}catch(c){D("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function Rt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function K(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var yt=class{mode="web";async connect(t,n){let a=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(a,3e3)}};a()}getSnapshot(t){return K(`/api/board${Rt(t)}`)}listArchivedTasks(t){return K(`/api/tasks/archived${Rt(t)}`)}getTask(t){return K(`/api/tasks/${t}`)}createTask(t){return K("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return K(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return K("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return K(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return K(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return K(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return K(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return K(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return K(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return K(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return K(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return K(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return K("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a){return K(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a})})}forceWake(t,n){return K(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return K(`/api/analytics/timeline${Rt(t)}`)}inspectCommits(t){return K(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return K(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return K(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption);let i=await fetch("/api/attachments",{method:"POST",body:a}),r=await i.text(),o=r?JSON.parse(r):{};if(!i.ok)throw new Error(o.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return o}deleteAttachment(t){return K(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}createTag(t){return K("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return K(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return K(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,a,i){return K("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return K(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,r){return K("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:r})})}listOrphanWorktrees(){return K("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return K("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return K("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return K("/api/performance-plans")}setPerformancePlanEnabled(t){return K("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return K("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return K("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return K("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return K("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return K(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return K(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return K(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return K(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return K(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return K("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return K("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}};yn(new yt);})();
