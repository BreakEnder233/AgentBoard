(()=>{function Re(e){let t=e?.config?.defaultAdapter?.trim();if(t)return t;let n=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(n)return n;let s=e?.adapters?.[0]?.name?.trim();return s||"antigravity"}var Bt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],$e={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ke={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},Gt={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function De(e){return e?e.slice(0,10):""}function Te(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ft(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${s}:${i}`}function Ct(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${o}:${r}`}function Me(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function xe(e){return e==null||!Number.isFinite(e)?"":Me(Math.max(0,e)/1e3)}function vt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Me(t)}`}var Jt=4500,Wn=1e4;function qn(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function P(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??qn(e),i=t?.durationMs??(s?Wn:Jt);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Jt)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s),n.innerHTML=`<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Ae(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){P(e);return}navigator.clipboard.writeText(e).then(()=>P(`${t}\uFF1A${e}`)).catch(()=>P(e))}function Fe(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let c=r.parentId&&n.has(r.parentId)?r.parentId:null,v=t.get(c)||[];v.push(r),t.set(c,v)}for(let r of t.values())r.sort((c,v)=>c.sortOrder-v.sortOrder||c.id-v.id);let s=[],i=new Set,o=(r,c,v)=>{let k=t.get(r)||[];for(let f of k){if(i.has(f.id))continue;i.add(f.id);let g=v?`${v} / ${f.name}`:f.name;s.push({tag:f,depth:c,fullPath:g}),o(f.id,c+1,g)}};return o(null,0,""),s}function Lt(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date;if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function Ue(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let s=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),r=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),v=document.getElementById("confirmModalCloseBtn");return!s||!i||!o||!r||!c||!v?Promise.resolve(!1):(i.textContent=t,o.textContent=e,r.textContent=n,s.classList.remove("hidden"),new Promise(k=>{let f=!1,g=u=>{f||(f=!0,s.classList.add("hidden"),r.onclick=null,c.onclick=null,v.onclick=null,s.onclick=null,window.removeEventListener("keydown",I,!0),k(u))},I=u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),g(!1))};r.onclick=()=>g(!0),c.onclick=()=>g(!1),v.onclick=()=>g(!1),s.onclick=u=>{u.target===s&&g(!1)},window.addEventListener("keydown",I,!0),r.focus()}))}function ot(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var je=40;function Yt(e,t){let n=document.getElementById("archiveDrawer"),s=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),o=document.getElementById("archiveSummaryText"),r=document.getElementById("archiveListContainer"),c=document.getElementById("archivePrevBtn"),v=document.getElementById("archiveNextBtn"),k=document.getElementById("archivePageInfo"),f=0,g=0,I="",u,y=!1,x=()=>!n.classList.contains("hidden");async function $(){if(!y){y=!0,r.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let D=await e.listArchivedTasks({search:I.trim()||void 0,limit:je,offset:f});g=D.totalCount,s.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${g} \u6761\uFF09`,L(D.tasks)}catch(D){r.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${a(D.message)}</div>`}finally{y=!1}}}function L(D){let E=g===0?0:f+1,A=Math.min(g,f+D.length);o.textContent=g>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${E}\u2013${A} \u6761\uFF0C\u5171 ${g} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:I.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let U=Math.max(1,Math.ceil(g/je)),F=Math.floor(f/je)+1;if(k.textContent=`\u7B2C ${F} / ${U} \u9875`,c.disabled=f<=0,v.disabled=f+je>=g,D.length===0){r.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}r.innerHTML=D.map(h=>`
      <div class="archive-row" data-archive-open="${h.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${h.id}</span>
            <span class="status-badge st-${a(h.status)}">${a($e[h.status]||h.status)}</span>
            <span class="archive-row-title" title="${a(h.title)}">${a(h.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${a(Te(h.archivedAtUtc||h.updatedAtUtc))}</span>
            ${h.mergedCommitHash?`<span class="tag tag-hash">${a(De(h.mergedCommitHash))}</span>`:""}
            ${h.deliveredBranchHash&&!h.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${a(De(h.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${h.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),r.querySelectorAll("[data-archive-open]").forEach(h=>{h.onclick=()=>t.onSelectTask(Number(h.dataset.archiveOpen))}),r.querySelectorAll("[data-unarchive-id]").forEach(h=>{h.onclick=M=>{M.stopPropagation();let l=Number(h.dataset.unarchiveId);(async()=>{try{let p=await e.archiveTask(l,!1,!1);P(p.message||`\u5DE5\u5355 #${l} \u5DF2\u53D6\u6D88\u5F52\u6863`),await $(),await t.onBoardChanged()}catch(p){P(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${p.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{$()},n.addEventListener("click",D=>{D.target===n&&n.classList.add("hidden")}),c.onclick=()=>{f<=0||(f=Math.max(0,f-je),$())},v.onclick=()=>{f+je>=g||(f+=je,$())},i.oninput=()=>{I=i.value,f=0,window.clearTimeout(u),u=window.setTimeout(()=>{$()},260)},{open:()=>{f=0,n.classList.remove("hidden"),$()},close:()=>{n.classList.add("hidden")},isOpen:x,refreshIfOpen:()=>{x()&&$()}}}function Zt(e,t){return t.priority-e.priority||e.id-t.id}function yt(e,t){if(e.length<=1)return{nodes:e.map(h=>({task:h,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(h.dependencyIds||[]).filter(M=>M!==h.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(h=>h.id)),s=new Map(e.map(h=>[h.id,h])),i=new Map,o=new Map,r=new Map,c=new Map,v=new Map;for(let h of e)i.set(h.id,[]),o.set(h.id,[]),r.set(h.id,[]),c.set(h.id,0),v.set(h.id,[]);let k=new Map,f=(h,M)=>{let l=k.get(h);if(l)return l;if(M.has(h))return new Set;M.add(h);let p=new Set,T=t?.get(h);if(T)for(let N of T.dependencyIds||[])if(n.has(N))p.add(N);else for(let _ of f(N,M))p.add(_);return M.delete(h),k.set(h,p),p},g=!1;for(let h of e){let M=new Set,l=i.get(h.id),p=o.get(h.id),T=r.get(h.id);for(let N of h.dependencyIds||[])if(N!==h.id){if(n.has(N))l.includes(N)||l.push(N),M.add(N);else if(T.includes(N)||T.push(N),t){let _=f(N,new Set);for(let G of _)G!==h.id&&!l.includes(G)&&!p.includes(G)&&(p.push(G),M.add(G))}}for(let N of M)g=!0,v.get(N).push(h.id),c.set(h.id,(c.get(h.id)||0)+1)}let I=new Map,u=[];for(let h of e)I.set(h.id,0),(c.get(h.id)||0)===0&&u.push(h);let y=()=>{u.sort((h,M)=>(I.get(h.id)||0)-(I.get(M.id)||0)||Zt(h,M))};y();let x=[];for(;u.length>0;){let h=u.shift();x.push(h.id);let M=I.get(h.id)||0,l=!1;for(let p of v.get(h.id)||[]){let T=Math.max(I.get(p)||0,M+1);I.set(p,T);let N=(c.get(p)||0)-1;c.set(p,N),N===0&&(u.push(s.get(p)),l=!0)}l&&y()}let $=new Set(x),L=x.reduce((h,M)=>Math.max(h,I.get(M)||0),0),D=e.filter(h=>!$.has(h.id)),E=D.length>0;E&&D.sort((h,M)=>(c.get(h.id)||0)-(c.get(M.id)||0)||Zt(h,M));let A=[];for(let h of x)A.push({task:s.get(h),waveIndex:I.get(h)||0,inSiblingDeps:i.get(h)||[],indirectSiblingDeps:o.get(h)||[],externalDeps:r.get(h)||[],inCycle:!1});let U=x.length>0?L+1:0;for(let h of D)A.push({task:h,waveIndex:U,inSiblingDeps:i.get(h.id)||[],indirectSiblingDeps:o.get(h.id)||[],externalDeps:r.get(h.id)||[],inCycle:!0});let F=A.length>0?Math.max(...A.map(h=>h.waveIndex))+1:0;return{nodes:A,waveCount:F,hasInternalDeps:g,hasCycle:E}}var Un=25*1024*1024;function rt(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function tn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Xt(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=jn(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${s}${i}`,{type:e.type||"application/octet-stream"})}function jn(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Je(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(Xt(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Xt(s))}return t}function _n(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function it(e,t,n){let s=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){P(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){P(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>Un){P(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let c=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(c),o++}return s}function At(e,t,n){if(!e||e.length===0)return"";let s=e.filter(k=>k.isImage),i=e.filter(k=>!k.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",c=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(k=>{let f=t.getCachedAttachmentPreviewUrl(k),g=f?`src="${a(f)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(k.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(k.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${a(k.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(k.id)}" ${g} alt="${a(k.fileName)}" loading="lazy" />
                ${f?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(k.fileName)} (${rt(k.sizeBytes)})">${a(k.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B\u4F1A\u8BDD read_file \u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(k.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",v=i.length>0?`
      <div class="att-file-list">
        ${i.map(k=>`
          <div class="att-file-row" data-att-id="${a(k.id)}">
            <span class="att-file-icon">${tn(k)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(k.fileName)}">${a(k.fileName)}</span>
              <span class="att-size">${rt(k.sizeBytes)} \xB7 ${a(k.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(k.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${c}${v}</div>`}function bt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${tn(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${rt(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${i}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${rt(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function Vn(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=s.get(o);if(!r||!r.isImage)return;let c=n.getCachedAttachmentPreviewUrl(r);if(c){i.getAttribute("src")!==c&&(i.src=c),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(v=>{i.src=v,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let v=i.parentElement?.querySelector(".att-img-loading");v&&(v.textContent="\u9884\u89C8\u5931\u8D25")}))})}function Ge(e,t,n,s){let i=new Map(t.map(o=>[o.id,o]));Vn(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attPreview||"");c&&(c.isImage?lt(c,n):n.downloadAttachment(c).catch(v=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${v.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attCopyPath||"");c&&Ae(c.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDownload||"");c&&n.downloadAttachment(c).catch(v=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${v.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDelete||"");c&&Promise.resolve(s.onDelete(c)).catch(v=>P(`\u5220\u9664\u5931\u8D25\uFF1A${v.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attRemovePending||"");c&&Promise.resolve(s.onRemovePending(c)).catch(v=>P(`\u79FB\u9664\u5931\u8D25\uFF1A${v.message}`))}})}var en=!1;function lt(e,t){let n=document.getElementById("imageLightbox"),s=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),r=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),v=document.getElementById("closeLightboxBtn");if(!n||!s||!i||!o)return;i.textContent=`${e.fileName} (${rt(e.sizeBytes)})`,o.textContent=e.storagePath,s.alt=e.fileName;let k=t.getCachedAttachmentPreviewUrl(e);k?s.src=k:(s.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{s.src=g}).catch(g=>{P(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${g.message}`)}));let f=()=>{n.classList.add("hidden")};v&&(v.onclick=f),n.onclick=g=>{g.target===n&&f()},r&&(r.onclick=()=>Ae(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch(g=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${g.message}`))}),en||(en=!0,window.addEventListener("keydown",g=>{g.key==="Escape"&&!n.classList.contains("hidden")&&f()})),n.classList.remove("hidden")}function We(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=_n(s.dataTransfer);i.length>0&&t(i)}}function Ye(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?n++:c.status==="Failed"?s++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function Ze(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let c=r.join(" \xB7 "),v=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",k=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${a(c)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(k)} \xB7 ${n}%</span>
        ${v}
      </span>
    `;if(t==="detail"){let f=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&f.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&f.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&f.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(c)}">
        <div class="subtask-progress-head">
          <span>${f.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(c)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${a(k)} ${v}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function nn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function sn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function an(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function on(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,o=1/n*100,c=t.find(k=>k.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let k=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),f=Math.min(.95,Math.max(.08,k/c));return{pct:Math.min(97,Math.max(5,Math.round(i+o*f))),basePct:i,spanPct:o,currentStepEstMs:c}}let v=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(v/n*100))),basePct:i,spanPct:o,currentStepEstMs:c}}function dt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Me(Math.max(0,(s-n)/1e3))}function zn(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${xe(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${xe(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(i)}</span>`}).join("")}
    </div>
  `}function kt(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),o=Array.from({length:s},(f,g)=>`<span class="merge-stage-seg ${g+1<i?"is-done":g+1===i?"is-active":""}"></span>`).join(""),r=dt(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${xe(e.estimatedRemainingMs)}`:"",v=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${a(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",k=n&&n.status==="Running"?ct(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${a(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(c)}">${a(r)}${a(c)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${v}
      </div>
      ${k}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${xe(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function ct(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=an(e);if(e.status==="Running"){let o=on(e),r=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),v=r>0?`${c}/${r}`:"\u6267\u884C\u4E2D",f=e.plannedSteps?.find($=>$.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,g=e.startedAtUtc||"",I=e.estimatedTotalMs||0,u=dt(g),y=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${xe(e.estimatedRemainingMs)}`:"",x=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${i} ${v}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||f}`)}">
        <div class="test-progress-head">
          <span>${a(i)} \xB7 <strong>${a(f)}</strong> (${a(v)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(g)}"
            data-live-est-ms="${I>0?I:""}">${a(u)}${a(y)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${x}"
            style="width:${o.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?zn(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${xe(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${a(i)}\u6392\u961F <strong>${a(o)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=dt(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${a(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${a(i)}\u901A\u8FC7${a(o)}</span>
          <span class="test-progress-meta">${r?a(r):""}</span>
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
    `:""}function rn(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(c,v)=>`<span class="merge-stage-seg ${v+1<s?"is-done":v+1===s?"is-active":""}"></span>`).join(""),o=dt(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${xe(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${s}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(r)}">${a(o)}${a(r)}</span>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${xe(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function ln(e){if(!e)return"";let t=an(e),n=on(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=dt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,k=v?`
      <div class="test-step-list">
        ${v.map(g=>{let I=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",u=g.status==="Succeeded"?"\u2713":g.status==="Running"?"\u27F3":g.status==="Failed"?"\u2715":"\u25CB",y="";if(g.actualDurationMs)y=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` \xB7 exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let x=g.estimatedDurationMs?` / \u9884\u8BA1 ~${xe(g.estimatedDurationMs)}`:"";y=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(x)}">\u8FDB\u884C\u4E2D${a(x)}</span>`}else g.estimatedDurationMs?y=`\u9884\u8BA1 ~${xe(g.estimatedDurationMs)}`:y=g.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${I}" title="${a(g.command)}">
              <span>${u} [${g.index}] <strong>${a(g.shortLabel)}</strong> <span class="text-faint mono">${a(g.command)}</span></span>
              <span class="test-progress-meta">${y}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,I)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"\u2713":"\u2715"} [${I+1}] ${a(g.command)}</span>
              <span class="test-progress-meta">exit=${g.exitCode} \xB7 ${(g.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",f=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${xe(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${xe(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}\u8FDB\u5EA6\uFF08${a(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${o?` \xB7 ${a(o)}`:""}${a(f)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${a(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${a(e.filter)}</code>`:""}${s>0?` \xB7 \u6B65\u9AA4 ${i}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${c}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${a(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(e.logFilePath)}">\u65E5\u5FD7\uFF1A${a(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${a(e.runId)}">\u{1F4CB} \u67E5\u770B\u6D4B\u8BD5\u65E5\u5FD7</button>
          </div>
        `:""}
        ${k}
      </div>
    </div>
  `}var Ht=null,cn=new Map,Tt=new Set,$t=new Map,qe=0;function un(){Ht=null,qe=0}function mn(e,t,n,s){let{detail:i,sessionOpenHint:o}=e,r=i.task,c=document.getElementById("detailBody"),v=document.getElementById("detailId");v.textContent=`#${r.id}`,v.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,v.onclick=()=>Ae(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let k=document.getElementById("detailStatus");if(k.textContent=$e[r.status]||r.status,k.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(Ht===r.id&&!!c.querySelector("#detailSlotTop"))){Ht=r.id,c.innerHTML=`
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
    `;let y=cn.get(r.id);if(y){let x=document.getElementById("commitInspectArea");x&&(x.innerHTML=gn(y))}Kn(r.id,t,n)}let g=c.scrollTop,I=document.getElementById("detailMsgList"),u=I.scrollTop;pn(e,t,n,s,o),c.scrollTop=g,I.scrollTop=u,document.getElementById("detailDrawer").classList.remove("hidden")}function pn(e,t,n,s,i){let{detail:o,liveSessionState:r,waiterConnected:c,collabWaiterConnected:v,mergeWaiterConnected:k,pendingMergeRetry:f,isStaleSession:g,sessionActivity:I}=e,u=o.task,y=[];if(["Done","Cancelled"].includes(u.status)||y.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),u.status==="Draft"&&y.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),u.status==="Queued"){let d=(o.prerequisites||[]).filter(Y=>Y.status!=="Done"&&Y.status!=="Cancelled"),j=d.length>0,de=j?`\u524D\u7F6E\u4F9D\u8D56 ${d.map(Y=>`#${Y.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";y.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${j?"disabled":""} title="${a(de)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}u.status==="Waiting"&&y.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),u.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(u.status)&&y.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),u.status==="PlanReady"&&y.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),u.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(u.status)&&y.push(`<button type="button" class="btn btn-sm" id="actMerge">${u.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(u.status)&&y.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let x=u.executionMode!=="ExternalSession"&&["Running","Planning"].includes(u.status)&&!u.sessionId,$=r==="NotFound";u.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(u.status)&&(g||x||$)&&y.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(u.status==="Failed"||u.status==="Cancelled")&&y.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),y.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let D=(o.subtasks?.length||0)>0;u.isArchived?(y.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),D&&y.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(y.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),D&&y.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let E=[];u.isArchived&&E.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Te(u.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),f&&E.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let A=s.schedules.filter(d=>d.hasOverlapWarning&&d.lastTaskId===u.id);for(let d of A)E.push(`<div class="banner banner-err">\u26A0 ${a(d.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${d.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);x?E.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):$?E.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):g&&E.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!v&&E.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let U=s.activeMerge&&s.activeMerge.taskId===u.id?s.activeMerge:null,F=u.status==="MergeQueued"||U?rn(U,s.mergeQueueEntry):"",h=ln(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${y.join("")}</div>
    ${E.join("")}
    ${F}
    ${h}
  `;let M=o.tags?.length?o.tags.map(d=>`<span class="tag tag-custom" style="border-color:${a(d.color)};color:${a(d.color)};">${a(d.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',l=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${a($e[o.parentTask.status]||o.parentTask.status)}] ${a(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',p=u.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${u.waitingForTaskIds?.length?u.waitingForTaskIds.map(d=>`#${d}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${a(u.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${a(vt(u.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${v?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${u.waitReason?`<br/>\u539F\u56E0\uFF1A${a(u.waitReason)}`:""}
      </div>
    `:"",T=u.scheduledTaskId?s.schedules.find(d=>d.id===u.scheduledTaskId):null,N=u.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${a(T?`${T.name} (#${T.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${u.scheduledTaskId}`)}</span>
        ${u.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${a(u.scheduledIssueKey)}</span>`:""}
        ${Yn(T)}
      </div>
    `:"",_=u.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${k?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",G=Array.from(new Set([...u.sessionIds||[],...u.sessionId?[u.sessionId]:[]].filter(Boolean))),le=G.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${G.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${G.map(d=>`<code>${a(d)}</code>`).join("\u3001")}</div>`:"",ge=Qn(o.stageSpans||[]),Z=o.attachments||[],ae=o.workspaceFiles||[],w=o.storageDirPath||"",W=!["Done","Cancelled"].includes(u.status)&&!u.isArchived,B=u.walkthroughDocPath?ae.find(d=>d.relativePath.toLowerCase()===u.walkthroughDocPath.toLowerCase()):ae.find(d=>d.role==="walkthrough"),q=u.planDocPath?ae.find(d=>d.relativePath.toLowerCase()===u.planDocPath.toLowerCase()):ae.find(d=>d.role==="plan"),S=u.requireWalkthrough||B?`
      <div class="section">
        <div class="wt-banner-card ${B?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${B?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${B?`${a(B.relativePath)} \xB7 ${(B.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${a(Te(B.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${B?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${W?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${B?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",J=ae.filter(d=>!d.isImage),te=J.length>0?`
      <div class="ws-file-list">
        ${J.map(d=>{let j=d.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':d.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':d.isMarkdown?'<span class="tag">MD</span>':d.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',de=d.sizeBytes<1024?`${d.sizeBytes} B`:`${(d.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(d.relativePath)}" data-ws-istext="${d.isText?"1":"0"}" title="${a(d.storagePath)}">
                ${j}
                <span class="ws-file-path">${a(d.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${de}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${d.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(d.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${d.isText&&W?`<button type="button" class="btn btn-xs" data-ws-edit="${a(d.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(d.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${W?`<button type="button" class="btn btn-xs" data-ws-delete="${a(d.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",R=Z.filter(d=>d.isImage),K=ae.filter(d=>d.isImage&&!R.some(j=>j.id===d.attachmentId)),ne=Z.filter(d=>!d.isImage&&!ae.some(j=>j.attachmentId===d.id)),ee=[...R,...ne],ce=ee.length>0?At(ee,t,{canDelete:W}):"",pe=K.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${K.map(d=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(d.relativePath)}" title="${a(d.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${a(d.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(d.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(d.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(d.relativePath)}">\u2B07</button>
              ${W?`<button type="button" class="btn btn-xs" data-ws-delete="${a(d.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ve=Math.max(ae.length,Z.length),Pe=ve===0?`<div class="text-muted" style="font-size:12px;">${W?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${S}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${a(u.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${ve}\uFF09</h3>
        <div class="action-bar">
          ${q?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${W?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${w?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(w)}">\u{1F4C1} ${a(w)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${te}
      <div id="detailTaskAttGallery">${ce}</div>
      ${pe}
      ${Pe}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${M}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${l}</div>
        ${N}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${u.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${u.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${u.priority} \xB7 ${u.requireWalkthrough?"\u5F3A\u5236 Walkthrough":"Walkthrough \u53EF\u9009"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${a(u.adapterName)} / <strong>${a(u.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${a(u.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${u.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${_}
        ${p}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${a(u.sessionTitle||"-")}${r?` [${a(r)}]`:""}${Gn(I)}<br/>
          ${I?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${a(Te(I.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${a(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${le}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${a(u.branchName||"-")}<br/>${a(u.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${u.mergedCommitHash?`\u4E3B\u5E72\uFF1A${a(u.mergedCommitHash)}`:u.deliveredBranchHash?`\u5206\u652F\uFF1A${a(u.deliveredBranchHash)}`:"-"}
        </div>
        ${u.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${a(u.planSummary)}${u.planDocPath?`
${a(u.planDocPath)}`:""}</div>`:""}
        ${u.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(u.walkthroughDocPath)}</div>`:""}
        ${u.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${a(u.completionSummary)}</div>`:""}
        ${u.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${a(u.lastError)}</div>`:""}
      </div>
    </div>
    ${ge}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(d=>!d.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let oe=document.getElementById("detailMsgList"),ye=[];oe.innerHTML=(o.messages||[]).length>0?o.messages.map(d=>{let j=d.senderRole==="User"?"\u7528\u6237":d.fromTaskId?`\u5DE5\u5355 #${d.fromTaskId}`:d.senderRole,de=d.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':d.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',Y=d.attachments||[];Y.length>0&&ye.push(...Y);let se=Y.length>0?`<div class="msg-attachments">${At(Y,t,{canDelete:!1,compact:!0})}</div>`:"",fe=d.content?`<div class="msg-body">${a(d.content)}</div>`:Y.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${d.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(j)}</strong> \xB7 <span class="tag">${a(Gt[d.kind]||d.kind)}</span> ${de}</span>
              <span class="text-muted">${Te(d.createdAtUtc)}</span>
            </div>
            ${fe}
            ${se}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ye.length>0&&Ge(oe,ye,t);let we=new Map(s.allTasksById);for(let d of o.subtasks||[])we.set(d.id,d);let V=(o.subtasks||[]).filter(d=>!d.isArchived),H=(o.subtasks||[]).filter(d=>d.isArchived),X=o.subtaskProgress||Ye(o.subtasks||[]),re=Ze(X,"detail"),me=d=>{if(d.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let j=yt(d,we),de=j.hasInternalDeps&&j.waveCount>1,Y=new Map;for(let be of j.nodes)Y.set(be.waveIndex,(Y.get(be.waveIndex)||0)+1);let se=-1,fe=[];j.hasCycle&&fe.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let be of j.nodes){if(de&&be.waveIndex!==se){se=be.waveIndex;let He=Y.get(be.waveIndex)||1,ze=be.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${be.waveIndex+1} \u6279${He>1?` \xB7 \u53EF\u5E76\u884C \xD7${He}`:""}`;fe.push(`<div class="wave-group-head"><span class="wave-pill">${a(ze)}</span></div>`)}let he=be.task,Le=[...be.inSiblingDeps.map(He=>dn(He,we,!1)),...be.externalDeps.map(He=>dn(He,we,!0))].join("");fe.push(`
        <div class="subtask-row" data-jump-task="${he.id}">
          <span class="task-key task-key-sm">#${he.id}</span>
          <span class="status-badge st-${a(he.status)}">${a($e[he.status]||he.status)}</span>
          <span style="flex:1;min-width:120px;">${a(he.title)}</span>
          ${Le}
          ${he.mergedCommitHash?`<span class="tag tag-hash">${a(De(he.mergedCommitHash))}</span>`:""}
          ${!he.mergedCommitHash&&he.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(De(he.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return fe.join("")},ie=Tt.has(u.id),ue=H.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${H.length})</span>
        <span>${ie?"\u25BE":"\u25B8"}</span>
      </button>
      ${ie?`<div class="stack-sm">${me(H)}</div>`:""}
    `:"",C=o.prerequisites.length?o.prerequisites.map(d=>`
        <div class="subtask-row" data-jump-task="${d.taskId}">
          <span class="task-key task-key-sm">#${d.taskId}</span>
          <span class="status-badge st-${a(d.status)}">${a($e[d.status]||d.status)}</span>
          <span>${a(d.title)}</span>
          ${d.mergedCommitHash?`<span class="tag tag-hash">${a(De(d.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',z=o.dependents.length?o.dependents.map(d=>`<button type="button" class="link-chip" data-jump-task="${d.id}">#${d.id} ${a(d.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${V.length}${H.length>0?` \xB7 \u5DF2\u5F52\u6863 ${H.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${re}
      <div class="stack-sm">${me(V)}</div>
      ${ue}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${C}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${z}</div>
    </div>
  `;let Se=u.status!=="Done"&&u.status!=="Cancelled",m=document.getElementById("detailSlotCancel");Se&&!m.querySelector("#actCancel")?m.innerHTML=`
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
    `:Se||(m.innerHTML="");let b=o.events.slice().reverse().map(d=>`
    <div class="event-item">
      <div class="event-time">${Te(d.createdAtUtc)} \xB7 ${a(d.kind)}</div>
      <div>${a(d.message)}</div>
      ${d.detail?`<pre class="event-detail">${a(d.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${b}</div>
    </div>
  `,Jn(u,i,t,n,e,s)}function dn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${$e[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function Qn(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let c=new Date(r.startedAtUtc).getTime(),v=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(v-c)/1e3)}}),s=n.reduce((r,c)=>r+c.sec,0)||1,i=n.map(({span:r,sec:c})=>{let v=c/s*100,k=Ke[r.status]||"#64748b",f=`${$e[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Me(c)}`;return`<div style="width:${v.toFixed(2)}%;background:${k};height:100%;" title="${a(f)}"></div>`}).join(""),o=n.map(({span:r,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ke[r.status]||"#64748b"};margin-right:5px;"></i>${a($e[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Te(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Te(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Me(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Me(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function gn(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${a(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(s.shortHash)}</span>
          <span>${a(s.subject)}</span>
          <span class="text-muted">${a(s.author)} \xB7 ${Te(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${a(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function Kn(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let x=document.getElementById("commitInspectArea");x.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let $=await t.inspectCommits(e);cn.set(e,$),x.innerHTML=gn($)}catch($){x.innerHTML=`<div class="banner banner-err">${a($.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),c=document.getElementById("msgContent"),v=document.getElementById("msgAddImgBtn"),k=document.getElementById("msgAddFileBtn"),f=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),I=()=>$t.get(e)||[],u=()=>{if(!r)return;let x=I();r.classList.toggle("hidden",x.length===0&&qe===0);let $=qe>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${qe} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=bt(x,t)+$,Ge(r,x,t,{onRemovePending:async L=>{let D=I().filter(E=>E.id!==L.id);$t.set(e,D),u(),await t.deleteAttachment(L.id).catch(()=>{})}})},y=async x=>{if(x.length!==0){qe+=x.length,u();try{let $=I(),L=await it(x,t,{maxCount:10,currentCount:$.length});L.length>0&&($t.set(e,[...$,...L]),P(`\u5DF2\u9644\u52A0 ${L.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch($){P(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${$.message}`)}finally{qe=Math.max(0,qe-x.length),u()}}};u(),v&&f&&(v.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let x=f.files?Array.from(f.files):[];x.length>0&&y(x)}),k&&g&&(k.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let x=g.files?Array.from(g.files):[];x.length>0&&y(x)}),o&&We(o,x=>{y(x)}),c&&c.addEventListener("paste",x=>{let $=Je(x.clipboardData);$.length>0&&(x.preventDefault(),y($))}),i&&(i.onsubmit=x=>{x.preventDefault(),(async()=>{try{if(qe>0){P("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let $=document.getElementById("msgKind").value,L=document.getElementById("msgContent"),D=L.value.trim(),E=I();if(!D&&E.length===0){P("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,D,$,E.map(A=>A.id)),L.value="",$t.delete(e),u(),P(E.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${E.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch($){P(`\u53D1\u9001\u5931\u8D25\uFF1A${$.message}`)}})()})}function Jn(e,t,n,s,i,o){let r=(l,p)=>{let T=document.getElementById(l);T&&(T.onclick=()=>{p().catch(N=>P(N.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let v=document.getElementById("detailTaskAttSection"),k=document.getElementById("detailTaskAttGallery"),f=i.detail.attachments||[];k&&f.length>0&&Ge(k,f,n,{onDelete:async l=>{await n.deleteAttachment(l.id),P(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${l.fileName}`),await s.onRefresh()}});let I=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,u=i.detail.workspaceFiles||[],y=e.walkthroughDocPath?u.find(l=>l.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):u.find(l=>l.role==="walkthrough"),x=e.planDocPath?u.find(l=>l.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):u.find(l=>l.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(l=>{l.onclick=()=>{let p=l.dataset.openTestLog;p&&s.onOpenTestLogFile(p)}});let $=document.getElementById("detailOpenTaskLogsBtn");$&&($.onclick=()=>s.onOpenTaskLogs(e.id));let L=document.getElementById("detailCopyStorageDirBtn");L&&i.detail.storageDirPath&&(L.onclick=()=>Ae(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let D=document.getElementById("detailReadWalkthroughBtn");D&&y&&(D.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y.relativePath,mode:"preview",readOnly:!I,onSaved:s.onRefresh}));let E=document.getElementById("detailEditWalkthroughBtn");E&&(E.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let A=document.getElementById("detailReadPlanBtn");A&&x&&(A.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x.relativePath,mode:"preview",readOnly:!I,onSaved:s.onRefresh}));let U=document.getElementById("detailNewDocBtn");if(U&&(U.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),v&&(v.querySelectorAll("[data-ws-open]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsOpen||"",T=l.dataset.wsIstext==="1";p&&(T?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"preview",readOnly:!I,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,p).catch(N=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.message}`)))}}),v.querySelectorAll("[data-ws-preview]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsPreview||"";p&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"preview",readOnly:!I,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-edit]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsEdit||"";p&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-open-img]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsOpenImg||"",T=u.find(N=>N.relativePath===p);!p||!T||n.getTaskFileUrl(e.id,p,T.mimeType).then(N=>{let _={id:T.attachmentId||`file:${e.id}:${p}`,taskId:e.id,ownerKind:"Task",fileName:T.fileName,mimeType:T.mimeType,sizeBytes:T.sizeBytes,isImage:!0,storagePath:T.storagePath,relativePath:T.relativePath,createdAtUtc:T.updatedAtUtc,downloadUrl:N};lt(_,n,N)}).catch(N=>P(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${N.message}`))}}),v.querySelectorAll("[data-ws-download]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsDownload||"";p&&n.downloadTaskFile(e.id,p).catch(T=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${T.message}`))}}),v.querySelectorAll("[data-ws-delete]").forEach(l=>{l.onclick=()=>{let p=l.dataset.wsDelete||"";p&&n.deleteTaskFile(e.id,p).then(()=>(P(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${p}`),s.onRefresh())).catch(T=>P(`\u5220\u9664\u5931\u8D25\uFF1A${T.message}`))}})),I&&v){let l=async G=>{if(G.length!==0)try{let le=await it(G,n,{taskId:e.id,maxCount:50,currentCount:f.length});le.length>0&&(P(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${le.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(le){P(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${le.message}`)}};We(v,G=>{l(G)});let p=document.getElementById("detailAddImgBtn"),T=document.getElementById("detailAddFileBtn"),N=document.getElementById("detailAttImgInput"),_=document.getElementById("detailAttFileInput");p&&N&&(p.onclick=()=>{N.value="",N.click()},N.onchange=()=>{let G=N.files?Array.from(N.files):[];G.length>0&&l(G)}),T&&_&&(T.onclick=()=>{_.value="",_.click()},_.onchange=()=>{let G=_.files?Array.from(_.files):[];G.length>0&&l(G)})}let F=document.getElementById("actCreateSub");F&&(F.onclick=()=>s.onCreateSubtask(e.id));let h=document.getElementById("copySessionBtn");h&&(h.onclick=()=>Ae(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let M=document.getElementById("toggleArchivedSubsBtn");M&&(M.onclick=()=>{Tt.has(e.id)?Tt.delete(e.id):Tt.add(e.id),pn(i,n,s,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(l=>{l.onclick=()=>s.onSelectTask(Number(l.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(l=>{l.onclick=p=>{p.stopPropagation(),s.onSelectTask(Number(l.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),P(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),P(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),P(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let l=await n.archiveTask(e.id,!0,!1);P(l.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let l=await n.archiveTask(e.id,!0,!0);P(l.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let l=await n.archiveTask(e.id,!1,!1);P(l.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let l=await n.archiveTask(e.id,!1,!0);P(l.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let l=document.getElementById("cancelPolicy").value,p=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,l,p),P(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),P("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function Gn(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Yn(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=ot(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Te(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${a(s.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${a(i||"\uFF1A-")}</span>
      </div>
      ${o}
    </div>
  `}function hn(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let c of o)if(!(!c||c===".")){if(c===".."){if(r.length===0)return null;r.pop();continue}r.push(c)}return r.length>0?r.join("/"):null}function fn(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function _e(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(o,r)=>{let c=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${c}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,v)=>{let k=i.length,f=hn(t,c),g=a(r||""),I=v?` title="${a(v)}"`:"";return f?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(f)}" alt="${g}"${I} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):fn(c)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${a(c)}" alt="${g}"${I} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${g||a(c)}]</span>`),`\0MEDIA${k}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,v)=>{let k=i.length,f=a(r),g=v?` title="${a(v)}"`:"",I=hn(t,c);return I?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(I)}"${g}>${f}</a>`):fn(c)?i.push(`<a href="${a(c)}" target="_blank" rel="noopener noreferrer"${g}>${f}</a>`):c.startsWith("#")?i.push(`<a href="${a(c)}"${g}>${f}</a>`):i.push(`<span class="md-file-ref"${g}>${f} <span class="text-faint mono">(${a(c)})</span></span>`),`\0MEDIA${k}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),s}function Rt(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function vn(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Rt(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function wt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<s.length;){let r=s[o];if(!r.trim()){o++;continue}let c=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(c){let f=c[1],g=c[2]||"",I=[];for(o++;o<s.length&&!new RegExp(`^\\s*${f[0]}{${f.length},}\\s*$`).test(s[o]);)I.push(s[o]),o++;o<s.length&&o++;let u=g?`<div class="md-code-head"><span>${a(g)}</span></div>`:"";i.push(`<div class="md-code-block">${u}<pre><code>${a(I.join(`
`))}</code></pre></div>`);continue}let v=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(v){let f=v[1].length;i.push(`<h${f}>${_e(v[2],n)}</h${f}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let f=[];for(;o<s.length&&/^\s*>\s?/.test(s[o]);)f.push(s[o].replace(/^\s*>\s?/,"")),o++;let g=f[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let I=g[1].toUpperCase(),u={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},y=[g[2],...f.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${I.toLowerCase()}"><div class="md-alert-title">${u[I]||I}</div><div class="md-alert-body">${wt(y,t)}</div></div>`)}else i.push(`<blockquote>${wt(f.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<s.length&&vn(s[o+1])){let f=Rt(r);o+=2;let g=[];for(;o<s.length&&s[o].trim()&&s[o].includes("|");)g.push(Rt(s[o])),o++;let I=f.map(y=>`<th>${_e(y,n)}</th>`).join(""),u=g.map(y=>`<tr>${f.map((x,$)=>`<td>${_e(y[$]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${I}</tr></thead><tbody>${u}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let f=[];for(;o<s.length&&/^\s*[-*+]\s+/.test(s[o]);){let g=s[o].replace(/^\s*[-*+]\s+/,""),I=g.match(/^\[( |x|X)\]\s+(.*)$/);if(I){let u=I[1].toLowerCase()==="x";f.push(`<li class="md-task-item"><input type="checkbox" disabled ${u?"checked":""} /> <span>${_e(I[2],n)}</span></li>`)}else f.push(`<li>${_e(g,n)}</li>`);o++}i.push(`<ul>${f.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let f=[];for(;o<s.length&&/^\s*\d+\.\s+/.test(s[o]);){let g=s[o].replace(/^\s*\d+\.\s+/,"");f.push(`<li>${_e(g,n)}</li>`),o++}i.push(`<ol>${f.join("")}</ol>`);continue}let k=[];for(;o<s.length&&s[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[o])&&!/^#{1,6}\s+/.test(s[o])&&!/^\s*>\s?/.test(s[o])&&!/^\s*[-*+]\s+/.test(s[o])&&!/^\s*\d+\.\s+/.test(s[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[o])&&!(s[o].includes("|")&&o+1<s.length&&vn(s[o+1]));)k.push(s[o]),o++;i.push(`<p>${k.map(f=>_e(f,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Pt=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA
- **\u89E3\u51B3\u4E86\u4EC0\u4E48\u95EE\u9898**\uFF1A\u7528 1~2 \u53E5\u76F4\u767D\u8BF4\u660E\u672C\u6B21\u53D8\u66F4\u7684\u8D77\u56E0\u4E0E\u76EE\u6807\u3002
- **\u6700\u7EC8\u6548\u679C**\uFF1A\u7B80\u8FF0\u4E0A\u7EBF/\u5408\u5165\u540E\u7684\u5B9E\u9645\u8868\u73B0\u4E0E\u5F71\u54CD\u9762\u3002

## \u4E8C\u3001\u6838\u5FC3\u8BBE\u8BA1\u4E0E\u5173\u952E\u5B9E\u73B0
1. **\u673A\u5236 / \u6A21\u5757\u62C6\u89E3**\uFF1A\u8BF4\u660E\u65B0\u589E\u6216\u8C03\u6574\u4E86\u54EA\u4E9B\u6A21\u5757\u3001\u6570\u636E\u6D41\u5982\u4F55\u8854\u63A5\u3002
2. **\u8FB9\u754C\u4E0E\u517C\u5BB9\u6027\u5904\u7406**\uFF1A\u8BF4\u660E\u5F02\u5E38\u8DEF\u5F84\u3001\u65E7\u6570\u636E/\u65E7\u914D\u7F6E\u517C\u5BB9\u53CA\u56DE\u9000\u4FDD\u62A4\u3002

## \u4E09\u3001\u6D89\u53CA\u6587\u4EF6\u4E0E\u6539\u52A8\u5BF9\u7167
| \u6587\u4EF6 | \u6539\u52A8\u6458\u8981 |
| --- | --- |
| \`path/to/file.cs\` | \u8BF4\u660E\u8BE5\u6587\u4EF6\u7684\u5173\u952E\u53D8\u5316 |

## \u56DB\u3001\u9A8C\u8BC1\u65B9\u5F0F\u4E0E\u5B9E\u6D4B\u7ED3\u679C
- \u6784\u5EFA\u547D\u4EE4\uFF1A\`dotnet build ...\`\uFF080 \u8B66\u544A 0 \u9519\u8BEF\uFF09
- \u6D4B\u8BD5\u547D\u4EE4\uFF1A\`dotnet test ...\`\uFF08\u5168\u90E8\u901A\u8FC7\uFF0C\u8BF4\u660E\u65B0\u589E/\u66F4\u65B0\u7684\u5173\u952E\u7528\u4F8B\uFF09

## \u4E94\u3001\u6548\u679C\u622A\u56FE\u4E0E\u8FD0\u884C\u8BC1\u636E\uFF08\u53EF\u9009\uFF09
<!-- \u5C06\u622A\u56FE\u62D6\u62FD\u6216\u7C98\u8D34\u5230\u7F16\u8F91\u5668\uFF0C\u4F1A\u81EA\u52A8\u5B58\u5165 ./assets/ \u5E76\u751F\u6210\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528 -->
`,yn=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

## \u4E00\u3001\u76EE\u6807\u4E0E\u8303\u56F4
- **\u76EE\u6807**\uFF1A
- **\u4E0D\u6D89\u53CA\u8303\u56F4**\uFF1A

## \u4E8C\u3001\u65B9\u6848\u8BBE\u8BA1
1. **\u6570\u636E\u6A21\u578B\u4E0E\u5B58\u50A8**
2. **\u6838\u5FC3\u6D41\u7A0B\u4E0E\u63A5\u53E3**
3. **\u524D\u7AEF\u4EA4\u4E92 / \u8868\u73B0**

## \u4E09\u3001\u98CE\u9669\u70B9\u4E0E\u6D4B\u8BD5\u5F71\u54CD\u9762
- **\u53D7\u5F71\u54CD\u65E2\u6709\u6D4B\u8BD5**\uFF1A
- **\u65B0\u589E\u6D4B\u8BD5\u8BA1\u5212**\uFF1A
`;function bn(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docModePreviewBtn"),r=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),v=document.getElementById("docInsertImgBtn"),k=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),I=document.getElementById("docRoleFlagsWrap"),u=document.getElementById("docPreviewPane"),y=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),$=document.getElementById("docSaveBtn"),L=document.getElementById("docCopyPathBtn"),D=document.getElementById("docDownloadBtn"),E=document.getElementById("closeDocViewerBtn"),A=0,U="",F=null,h="preview",M=!1,l=!1,p,T=(w,O)=>{w.querySelectorAll("img[data-md-rel-img]").forEach(W=>{let B=W.dataset.mdRelImg||"";B&&e.getTaskFileUrl(O,B).then(q=>{W.src=q,W.style.cursor="zoom-in",W.onclick=()=>{let S={id:`file:${O}:${B}`,ownerKind:"Task",fileName:B.split("/").pop()||B,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:B,createdAtUtc:"",downloadUrl:q};lt(S,e,q)}}).catch(()=>{W.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${B}]`})}),w.querySelectorAll("a[data-md-rel-link]").forEach(W=>{W.onclick=B=>{B.preventDefault();let q=W.dataset.mdRelLink||"";if(!q)return;let S=q.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(S)?Z({taskId:O,taskTitle:U,relativePath:q,mode:"preview",readOnly:M,onSaved:p}):e.downloadTaskFile(O,q).catch(te=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${te.message}`))}})},N=()=>{let w=(i.value||F?.relativePath||"").trim(),O=x.value;!w||/\.(md|markdown)$/i.test(w)?(u.innerHTML=O.trim()?`<article class="md-body">${wt(O,{currentRelativePath:w})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',T(u,A)):u.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(w)}</span></div><pre><code>${a(O)}</code></pre></div>`},_=()=>{let w=!M;r.classList.toggle("hidden",!w),$.classList.toggle("hidden",!w||h!=="edit"),c.classList.toggle("hidden",!w||h!=="edit"),v.classList.toggle("hidden",!w||h!=="edit"),I.classList.toggle("hidden",!w||h!=="edit"),o.classList.toggle("active",h==="preview"),r.classList.toggle("active",h==="edit"),i.readOnly=!w||!l&&h==="preview",h==="preview"?(u.classList.remove("hidden"),y.classList.add("hidden"),N()):(u.classList.add("hidden"),y.classList.remove("hidden"),x.focus())},G=w=>{let O=x.selectionStart??x.value.length,W=x.selectionEnd??x.value.length,B=x.value.slice(0,O),q=x.value.slice(W);x.value=`${B}${w}${q}`;let S=O+w.length;x.selectionStart=S,x.selectionEnd=S,x.focus()},le=async w=>{if(!A||M||w.length===0)return;let O=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let W of w)try{let B=(W.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),q=O?`${O}/assets/${B}`:`assets/${B}`,S=await e.uploadAttachment(W,{taskId:A,relativePath:q,overwrite:!0}),J=S.relativePath||q,te=O&&J.startsWith(`${O}/`)?`./${J.slice(O.length+1)}`:`./${J}`,R=S.isImage?`
![${S.fileName}](${te})
`:`
[${S.fileName}](${te})
`;G(R),P(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${J}`)}catch(B){P(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${B.message}`)}},ge=async()=>{let w=i.value.trim();if(!w){P("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}$.disabled=!0;try{let O=await e.writeTaskTextFile(A,w,{content:x.value,markAsPlan:f.checked,markAsWalkthrough:g.checked});F=O.file,l=!1,i.value=O.file.relativePath,s.textContent=O.file.storagePath,P(`\u5DF2\u4FDD\u5B58 ${O.file.relativePath}`),p&&await p(),h="preview",_()}catch(O){P(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${O.message}`)}finally{$.disabled=!1}},Z=async w=>{if(A=w.taskId,U=w.taskTitle,M=!!w.readOnly,p=w.onSaved,F=null,n.textContent=`\u5DE5\u5355 #${w.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${w.taskTitle}`,f.checked=!!w.defaultMarkAsPlan,g.checked=!!w.defaultMarkAsWalkthrough,w.relativePath){i.value=w.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",u.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',t.classList.remove("hidden");try{let O=await e.readTaskTextFile(w.taskId,w.relativePath);F=O.file,l=!1,i.value=O.file.relativePath,s.textContent=O.file.storagePath,x.value=O.content,f.checked=w.defaultMarkAsPlan||O.file.role==="plan",g.checked=w.defaultMarkAsWalkthrough||O.file.role==="walkthrough",h=M?"preview":w.mode||"preview"}catch(O){!M&&w.mode==="edit"?(l=!0,x.value=w.initialTemplate==="walkthrough"?Pt:w.initialTemplate==="plan"?yn:"",s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",h="edit"):(u.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${a(O.message)}</div>`,h="preview")}}else l=!0,i.value=w.initialTemplate==="walkthrough"?"walkthrough.md":w.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=w.initialTemplate==="walkthrough"?Pt:w.initialTemplate==="plan"?yn:`# \u6587\u6863\u6807\u9898

`,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",h=M?"preview":"edit",t.classList.remove("hidden");_()},ae=()=>{t.classList.add("hidden")};return o.onclick=()=>{h="preview",_()},r.onclick=()=>{M||(h="edit",_())},c.onclick=()=>{x.value.trim()&&!x.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?G(`

${Pt}`):x.value.trim()||(x.value=Pt),g.checked=!0,i.value.trim()||(i.value="walkthrough.md")},v.onclick=()=>{k.value="",k.click()},k.onchange=()=>{let w=k.files?Array.from(k.files):[];w.length>0&&le(w)},We(x,w=>{le(w)}),x.addEventListener("paste",w=>{let O=Je(w.clipboardData);O.length>0&&(w.preventDefault(),le(O))}),x.addEventListener("keydown",w=>{(w.ctrlKey||w.metaKey)&&w.key.toLowerCase()==="s"&&(w.preventDefault(),!M&&h==="edit"&&ge())}),$.onclick=()=>{ge()},L.onclick=()=>{let w=F?.storagePath||i.value.trim();w&&Ae(w,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},D.onclick=()=>{let w=F?.relativePath||i.value.trim();!w||!A||e.downloadTaskFile(A,w).catch(O=>P(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${O.message}`))},E.onclick=ae,t.addEventListener("click",w=>{w.target===t&&ae()}),{openDocument:Z,close:ae}}var kn=null;function $n(){kn===null&&(kn=window.setInterval(St,1e3))}function St(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let v=c/1e3,k=Math.max(0,v-i);i>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${Me(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Me(v)})${r}`):k>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${Me(i)} \xB7 \u7EA6\u5269 ${Me(k)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${Me(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${Me(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let c=Math.min(.95,Math.max(.08,(e-r)/s)),v=Math.min(97,Math.max(4,Math.round(i+o*c)));t.style.width=`${v}%`})}function Tn(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),c=document.getElementById("logTaskIdInput"),v=document.getElementById("logSearchInput"),k=document.getElementById("logAutoRefreshCb"),f=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),I=document.getElementById("logLiveList"),u=document.getElementById("logFileKindSelect"),y=document.getElementById("logFileSelect"),x=document.getElementById("logTailLinesSelect"),$=document.getElementById("logRefreshFileBtn"),L=document.getElementById("logCopyPathBtn"),D=document.getElementById("logFileMeta"),E=document.getElementById("logFileContent"),A=document.getElementById("closeLogViewerBtn"),U="live",F=null,h=[],M="",l=()=>{F!==null&&(window.clearInterval(F),F=null)},p=()=>{l(),!t.classList.contains("hidden")&&U==="live"&&k.checked&&(F=window.setInterval(()=>{_()},3e3))},T=w=>{U=w,n.classList.toggle("active",w==="live"),s.classList.toggle("active",w==="files"),i.classList.toggle("hidden",w!=="live"),o.classList.toggle("hidden",w!=="files"),p()},N=w=>{if(w.length===0){I.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let O=[...w].reverse();I.innerHTML=O.map(W=>{let B=(W.level||"Information").toLowerCase(),q=B==="error"||B==="critical"?"log-lvl-err":B==="warning"?"log-lvl-warn":B==="debug"||B==="trace"?"log-lvl-dbg":"log-lvl-inf",S=(W.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(Te(W.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(W.level)}</span>
            <span class="mono text-muted" title="${a(W.category)}">${a(S)}</span>
            ${W.taskId?`<span class="tag tag-parent">#${W.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(W.message)}</div>
          ${W.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${a(W.exception)}</pre></details>`:""}
        </div>
      `}).join("")},_=async()=>{try{let w=c.value.trim().replace(/^#/,""),O=w&&/^\d+$/.test(w)?Number(w):void 0,W=await e.queryLogs({level:r.value||void 0,search:v.value.trim()||void 0,taskId:O,limit:300});g.textContent=`\u5171 ${W.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${W.logsDirectory}`,N(W.entries||[])}catch(w){g.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${w.message}`}},G=async(w,O)=>{try{let W=u.value||"all",B=await e.listLogFiles(W);if(h=B.files||[],h.length===0){y.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',D.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${B.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${B.testLogsDirectory}`,E.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(y.innerHTML=h.map(q=>{let S=(q.sizeBytes/1024).toFixed(1),J=q.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",te=`${q.kind}::${q.fileName}`;return`<option value="${a(te)}">${a(J)} ${a(q.fileName)} (${S} KB)</option>`}).join(""),w&&O){let q=`${w}::${O}`,S=h.find(J=>`${J.kind}::${J.fileName}`.toLowerCase()===q.toLowerCase());S&&(y.value=`${S.kind}::${S.fileName}`)}await le()}catch(W){D.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${W.message}`}},le=async()=>{let w=y.value;if(!w||!w.includes("::"))return;let[O,W]=w.split("::"),B=Number(x.value)||400;E.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let q=await e.readLogFileTail(O==="test"?"test":"server",W,B);M=q.file.fullPath,D.textContent=`${q.file.fullPath} \xB7 \u5171 ${q.totalLines} \u884C${q.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${B} \u884C\uFF09`:""}`,E.textContent=q.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",E.scrollTop=E.scrollHeight}catch(q){E.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${q.message}`}},ge=async w=>{c.value=w?String(w):"",t.classList.remove("hidden"),T("live"),await _()},Z=async(w,O)=>{u.value=w,t.classList.remove("hidden"),T("files"),await G(w,O)},ae=()=>{l(),t.classList.add("hidden")};return n.onclick=()=>{T("live"),_()},s.onclick=()=>{T("files"),G()},r.onchange=()=>{_()},f.onclick=()=>{_()},k.onchange=p,v.addEventListener("keydown",w=>{w.key==="Enter"&&_()}),c.addEventListener("keydown",w=>{w.key==="Enter"&&_()}),u.onchange=()=>{G()},y.onchange=()=>{le()},x.onchange=()=>{le()},$.onclick=()=>{le()},L.onclick=()=>{M?Ae(M,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):P("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},A.onclick=ae,t.addEventListener("click",w=>{w.target===t&&ae()}),{openLiveLogs:ge,openLogFile:Z,close:ae}}function wn(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),o=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),v=document.getElementById("maintModelDesc"),k=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),g=document.getElementById("cleanAllWorktreesBtn"),I=document.getElementById("cleanDeleteBranches"),u=null,y=[],x=()=>{if(!u)return;let D=s.value||Re(u),E=u.modelsByAdapter?.[D]||[];i.innerHTML=E.length>0?E.map(A=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(A.displayName)}</strong>
              <span class="tag mono">${a(A.modelId)}</span>
              <span class="tag">${a(A.source)}</span>
              ${A.description?`<span class="task-id">${a(A.description)}</span>`:""}
            </div>
            ${A.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(A.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(A=>{A.onclick=()=>{let U=A.dataset.delModel;(async()=>{try{await e.deleteModel(D,U),P(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${U}`),await t()}catch(F){P(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}})()}})},$=()=>{if(y.length===0){k.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}k.innerHTML=y.map((D,E)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(D.worktreePath)}</div>
          <div class="task-id">${a(D.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${a(D.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${E}">\u6E05\u7406</button>
      </div>
    `).join(""),k.querySelectorAll("[data-clean-idx]").forEach(D=>{D.onclick=()=>{let E=y[Number(D.dataset.cleanIdx)];E&&(async()=>{try{let A=await e.cleanupOrphanWorktrees([E.worktreePath],I.checked);P(`\u5DF2\u6E05\u7406 ${A.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await L()}catch(A){P(`\u6E05\u7406\u5931\u8D25\uFF1A${A.message}`)}})()}})},L=async()=>{k.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{y=await e.listOrphanWorktrees(),$()}catch(D){k.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${a(D.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),s.onchange=x,f.onclick=()=>{L()},g.onclick=()=>{(async()=>{try{let D=await e.cleanupOrphanWorktrees([],I.checked);P(`\u5171\u6E05\u7406 ${D.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await L()}catch(D){P(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()},o.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let E=s.value||Re(u);await e.saveModel(E,r.value.trim(),c.value.trim(),v.value.trim()),o.reset(),P("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(E){P(`\u4FDD\u5B58\u5931\u8D25\uFF1A${E.message}`)}})()}),{open(D){u=D;let E=Re(D);s.innerHTML=D.adapters.map(A=>`<option value="${a(A.name)}" ${A.name===E?"selected":""}>${a(A.displayName||A.name)}</option>`).join(""),x(),n.classList.remove("hidden"),L()},refresh(D){u=D,n.classList.contains("hidden")||x()}}}var Zn=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Ne=null,Xe=!1,Oe=null,et=!1;function Xn(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function es(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ee(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Ne&&e.presets.find(l=>l.id===Ne)||null,c=Oe&&e.rules.find(l=>l.id===Oe)||null,v=e.presets.length>0?e.presets.map(l=>{let p=e.activePresetId===l.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${p?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(l.name)}</strong>
                ${p?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${l.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(l.description)}</div>`:""}
              <div class="card-meta">${es(l)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(l.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(l.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(l.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',k=new Map(e.presets.map(l=>[l.id,l])),f=e.rules.length>0?e.rules.map(l=>{let p=k.get(l.presetId),T=l.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":l.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${l.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(T)}</span>
                <span class="tag">${a(Xn(l.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${a(p?p.name:l.presetId)}</strong>
                ${l.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(l.name||"")}${l.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Te(l.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(l.id)}" data-next-enabled="${l.enabled?"0":"1"}">${l.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(l.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(l.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',g=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(l=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${l.triggerSource==="schedule"?"tag-branch":""}">${l.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${a(l.presetName)}</strong>
            <span class="text-muted"> \xB7 ${a(l.summary)}</span>
            ${l.errorMessage?`<div style="color:var(--danger);font-size:11px;margin-top:2px;">\u26A0 ${a(l.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Te(l.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',I=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",u=Xe?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${r?`\u7F16\u8F91\u9884\u8BBE\uFF1A${a(r.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${a(r?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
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
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${r?.maxCpuPerformancePercent??""}" placeholder="\u5982 75 \u6216 100" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5 CPU \u6838\u5FC3\u6570\uFF080=\u6EE1\u6838\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${r?.testMaxCpuCores??""}" placeholder="\u5982 8 \u6216 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI \u4F1A\u8BDD\u5E76\u53D1\u69FD\uFF081~32\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${r?.maxConcurrency??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5\u5E76\u53D1\u6570\uFF081~16\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${r?.maxConcurrentTestRuns??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
      </div>
      <label class="field">
        <span>\u8BF4\u660E\u5907\u6CE8\uFF08\u53EF\u9009\uFF09</span>
        <input id="perfPresetDesc" type="text" value="${a(r?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",y=c?.daysOfWeek||[1,2,3,4,5],x=et?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${c?`\u7F16\u8F91\u89C4\u5219\uFF1A${a(c.name||c.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${a(c?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(l=>`<option value="${a(l.id)}" ${c?.presetId===l.id?"selected":""}>${a(l.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${a(c?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${Zn.map(l=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${l.value}" ${y.includes(l.value)?"checked":""} />
              <span>${l.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${c?.notifyOnTrigger??!0?"checked":""} />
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
      ${v}
      ${u}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${f}
      ${x}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${g}
    </div>
  `;let $=n.querySelector("#perfPlanGlobalEnabled");$&&($.onchange=()=>{t.onSetEnabled($.checked).then(l=>{t.onShowToast(l.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ee(l,t)}).catch(l=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${l.message}`))});let L=n.querySelector("#perfApplyTemplateBtn");L&&(L.onclick=async()=>{let l=e.presets.length>0||e.rules.length>0,p=!1;if(l){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;p=!1}try{let T=await t.onApplyTemplate(p);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ee(T,t)}catch(T){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${T.message}`)}});let D=n.querySelector("#perfAddPresetBtn");D&&(D.onclick=()=>{Ne=null,Xe=!0,Ee(e,t)});let E=n.querySelector("#perfCancelPresetFormBtn");E&&(E.onclick=()=>{Ne=null,Xe=!1,Ee(e,t)});let A=n.querySelector("#perfPresetForm");A&&(A.onsubmit=async l=>{l.preventDefault();let p=(n.querySelector("#perfPresetName")?.value||"").trim(),T=(n.querySelector("#perfPresetDesc")?.value||"").trim(),N=n.querySelector("#perfPresetDispatch")?.value||"keep",_=(n.querySelector("#perfPresetCpu")?.value||"").trim(),G=(n.querySelector("#perfPresetCores")?.value||"").trim(),le=(n.querySelector("#perfPresetConc")?.value||"").trim(),ge=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),Z={id:Ne||"",name:p,description:T,dispatchPaused:N==="pause"?!0:N==="resume"?!1:null,maxCpuPerformancePercent:_!==""?Number(_):null,testMaxCpuCores:G!==""?Number(G):null,maxConcurrency:le!==""?Number(le):null,maxConcurrentTestRuns:ge!==""?Number(ge):null};try{let ae=await t.onSavePreset(Z);Ne=null,Xe=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${p}\u300D`),Ee(ae,t)}catch(ae){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ae.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(l=>{l.onclick=async()=>{let p=l.dataset.presetId||"";l.disabled=!0;try{let T=await t.onApplyPreset(p,!1);t.onShowToast(T.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${T.record.presetName}\u300D\uFF1A${T.record.summary}`:`\u9884\u8BBE\u300C${T.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${T.record.errorMessage||T.record.summary}`),Ee(T.snapshot,t)}catch(T){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${T.message}`)}finally{l.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(l=>{l.onclick=()=>{Ne=l.dataset.presetId||null,Xe=!0,Ee(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(l=>{l.onclick=async()=>{let p=l.dataset.presetId||"",T=e.presets.find(_=>_.id===p);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${T?.name||p}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let _=await t.onDeletePreset(p);Ne===p&&(Ne=null,Xe=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ee(_,t)}catch(_){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${_.message}`)}}});let U=n.querySelector("#perfAddRuleBtn");U&&(U.onclick=()=>{Oe=null,et=!0,Ee(e,t)});let F=n.querySelector("#perfCancelRuleFormBtn");F&&(F.onclick=()=>{Oe=null,et=!1,Ee(e,t)});let h=l=>{n.querySelectorAll(".perf-rule-day-cb").forEach(p=>{p.checked=l.includes(Number(p.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>h([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>h([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>h([0,6]));let M=n.querySelector("#perfRuleForm");M&&(M.onsubmit=async l=>{l.preventDefault();let p=(n.querySelector("#perfRuleTime")?.value||"").trim(),T=n.querySelector("#perfRulePreset")?.value||"",N=(n.querySelector("#perfRuleName")?.value||"").trim(),_=n.querySelector("#perfRuleNotify")?.checked??!0,G=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(le=>le.checked).map(le=>Number(le.value));try{let le=await t.onSaveRule({id:Oe||"",name:N,enabled:c?.enabled??!0,presetId:T,daysOfWeek:G,timeOfDay:p,notifyOnTrigger:_});Oe=null,et=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ee(le,t)}catch(le){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${le.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(l=>{l.onclick=async()=>{let p=l.dataset.ruleId||"",T=l.dataset.nextEnabled==="1";try{let N=await t.onToggleRule(p,T);t.onShowToast(T?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ee(N,t)}catch(N){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${N.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(l=>{l.onclick=()=>{Oe=l.dataset.ruleId||null,et=!0,Ee(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(l=>{l.onclick=async()=>{let p=l.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let N=await t.onDeleteRule(p);Oe===p&&(Oe=null,et=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ee(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}})}function Pn(e){let t=e.filter(s=>s.name!=="antigravity");return t.length===0?"":`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${t.map(s=>{let i=s.displayName?.trim()||s.name,o=!!s.capabilities?.supportsLiveProbe,r=!!s.capabilities?.supportsDynamicModelSync,c=s.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${a(s.transportKind)}</span>`:"",v=o||r?`<div style="display:flex;gap:4px;flex-shrink:0;">
           ${o?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(s.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${a(i)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${r?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(s.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${a(i)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${s.isAvailable?"tag-hash":"tag-warn"}" title="${a(s.statusSummary)}">
              ${a(i)}: ${s.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${c}
          </div>
          ${v}
        </div>
        ${s.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(s.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Sn(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function ts(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot.repositoryRoot?.trim()??"";if(!n)return"Tools/AgentBoard/SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function ns(e){return`pwsh -File "${e}"`}function ss(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function In(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let s=e.offsetWidth||320,i=n.right-s;i>=10&&i+s<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function Dt(e,t,n){let s=t.mergeQueue,i=t.testQueue,o=s?.active,r=s?.queued||[],c=i?.running||[],v=i?.queued||[],k=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,f=o?c.find(L=>L.taskId===o.taskId&&L.kind==="MergeVerify"):void 0,g=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${a(o.taskTitle)}</strong></span>
         </div>
         ${kt(o,void 0,f)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',I=r.length>0?r.map(L=>`
        <div class="queue-entry" data-pop-task="${L.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${L.queuePosition}</strong> <span class="task-key task-key-sm">#${L.taskId}</span> ${a(L.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${L.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${L.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${L.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${xe(L.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${L.priority}</span>
          </div>
        </div>
      `).join(""):"",u=c.length>0?c.map(L=>`
        <div class="queue-entry" data-pop-task="${L.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${L.taskId}</span> <strong>${a(L.taskTitle)}</strong></span>
          </div>
          ${ct(L,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',y=v.length>0?v.map(L=>`
        <div class="queue-entry" data-pop-task="${L.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${L.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${L.taskId}</span> ${a(L.taskTitle)}</span>
            <span class="test-progress-meta">${L.estimatedRemainingMs?`\u7EA6\u7B49 ~${xe(L.estimatedRemainingMs)}`:a(L.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",x=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${c.length}/${k}</span>
    </div>
    ${x}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${g}
        ${I?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${I}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${c.length}/${k} \xB7 \u961F ${v.length}</span>
        </div>
        ${u}
        ${y?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${v.length}\uFF09</div>${y}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(L=>{L.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(L.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&s?.mergeLockTaskId){let L=s.mergeLockTaskId;$.onclick=()=>{(async()=>await Ue(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${L} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function Ft(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,c=i.maxConcurrency,v=r?.maxConcurrentTestRuns??i.maxConcurrentTestRuns??1,k=Math.max(1,i.totalLogicalProcessors??16),f=i.testMaxCpuCores??0,g=f>0&&f<k?`${f}/${k}`:`\u4E0D\u9650(${k})`,I=o.find(l=>l.name==="antigravity"),u=e.dataset.antigravityConnectOpen==="1",y=ts(t),x=ns(y),$=ss(y),L=I?`<span class="tag ${I.isAvailable?"tag-hash":"tag-warn"}" title="${a(I.statusSummary)}">
         ${a(I.displayName||I.name)}: ${I.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
       </span>`:"",D=Pn(o);e.innerHTML=`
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
        <span class="stepper-val">${c}</span>
        <button type="button" class="btn btn-sm" id="resIncConc">+</button>
      </div>
    </div>
    <div class="resource-row">
      <div>
        <div style="font-size:12px;font-weight:600;">\u6D4B\u8BD5 / \u5408\u5E76\u9A8C\u8BC1\u5E76\u53D1</div>
        <div class="text-muted">\u8FD0\u884C\u4E2D ${r?.activeCount??0} \xB7 \u6392\u961F ${r?.queuedCount??0}</div>
      </div>
      <div class="stepper">
        <button type="button" class="btn btn-sm" id="resDecTest">-</button>
        <span class="stepper-val">${v}</span>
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
        <span class="stepper-val">${g}</span>
        <button type="button" class="btn btn-sm" id="resIncCores">+</button>
      </div>
    </div>
    ${as(t)}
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
      ${L?`<div class="card-meta">${L}</div>`:""}
      ${D}
      <div id="resAntigravityForm" class="${u?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">\u540C\u6B65\u6216\u624B\u52A8\u8FDE\u63A5 Antigravity</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-sm ${I?.isAvailable?"":"btn-primary"}" id="resCopyChatPromptBtn" title="${a($)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-sm" id="resCopySyncCmdBtn" title="${a(x)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          Antigravity GUI \u7528\u6237\u8BF7\u70B9\u300C\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u300D\u5E76\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u4E2D\u6267\u884C\uFF08\u5916\u90E8\u7CFB\u7EDF\u7EC8\u7AEF\u65E0\u8FDE\u63A5\u73AF\u5883\u53D8\u91CF\uFF09\uFF1B\u4E5F\u53EF\u76F4\u63A5\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:rgba(0,0,0,0.18);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${a(y)}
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
  `,e.querySelector("#resDecConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))},e.querySelector("#resIncConc").onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))},e.querySelector("#resDecTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,v-1))},e.querySelector("#resIncTest").onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,v+1))},e.querySelector("#resDecCores").onclick=()=>{if(k<=1)return;let l=f<=0||f>=k?k-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,l)},e.querySelector("#resIncCores").onclick=()=>{if(f<=0||f>=k)return;let l=f+1>=k?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,l)},e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(l=>{l.onclick=()=>{let p=l.dataset.presetId||"";!p||!n.onApplyPerformancePreset||(l.disabled=!0,n.onApplyPerformancePreset(p).finally(()=>{l.disabled=!1}))}});let E=e.querySelector("#resProbeAntigravityBtn");E&&(E.onclick=()=>{n.onProbeAntigravity&&(E.disabled=!0,E.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{E.disabled=!1,E.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let A=e.querySelector("#resToggleConnectBtn"),U=e.querySelector("#resAntigravityForm");A&&U&&(A.onclick=()=>{let l=U.classList.contains("hidden");e.dataset.antigravityConnectOpen=l?"1":"0",U.classList.toggle("hidden",!l),A.textContent=l?"\u6536\u8D77\u8FDE\u63A5":I?.isAvailable?"\u66F4\u65B0\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5"});let F=e.querySelector("#resCopyChatPromptBtn");F&&(F.onclick=()=>{navigator.clipboard?.writeText($).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${$}`)})});let h=e.querySelector("#resCopySyncCmdBtn");h&&(h.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${x}`)})});let M=e.querySelector("#resAgSubmitBtn");M&&(M.onclick=()=>{if(!n.onConnectAntigravity)return;let l=e.querySelector("#resAgAddress")?.value.trim()??"",p=e.querySelector("#resAgToken")?.value.trim()??"",T=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!l||!p){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}M.disabled=!0,M.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:l,csrfToken:p,projectId:T||void 0}).then(N=>{N?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{M.disabled=!1,M.textContent="\u8FDE\u63A5"})}),Sn(e,n)}function as(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(o.id)}" title="${a(o.description||o.name)}">${a(o.name)}</button>`).join("");return`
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
  `}function xn(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),v=document.getElementById("schKind"),k=document.getElementById("schIntervalWrap"),f=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),I=document.getElementById("schCronExpr"),u=document.getElementById("schCronPreset"),y=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),$=document.getElementById("schTitleTemplate"),L=document.getElementById("schDesc"),D=document.getElementById("schPriority"),E=document.getElementById("schMode"),A=document.getElementById("schAutoMerge"),U=document.getElementById("schAdapter"),F=document.getElementById("schModel"),h=document.getElementById("schPreset"),M=document.getElementById("schTagPicker"),l=document.getElementById("schEnabled"),p=document.getElementById("schPublish"),T=null,N=null,_=new Set,G=()=>{let B=v.value==="Cron";k.classList.toggle("hidden",B),f.classList.toggle("hidden",!B)},le=(B,q)=>{if(!T)return;let S=T.modelsByAdapter?.[B]||[],J=S.map(te=>`<option value="${a(te.modelId)}">${a(te.displayName)} (${a(te.modelId)})</option>`);q&&!S.some(te=>te.modelId===q)&&J.unshift(`<option value="${a(q)}">${a(q)}</option>`),F.innerHTML=J.join("")||'<option value="pro">pro</option>',q?F.value=q:T.config.defaultModel&&S.some(te=>te.modelId===T.config.defaultModel)&&(F.value=T.config.defaultModel)},ge=(B,q,S)=>{if(!T)return;let J=Re(T),te=[...new Set([J,...T.adapters.map(ee=>ee.name)].filter(Boolean))];U.innerHTML=te.map(ee=>`<option value="${a(ee)}">${a(ee)}</option>`).join("");let R=B||J;U.value=R,le(R,q);let K=[...new Set(["default",...T.config.verifyPresets||[],"skip"])];h.innerHTML=K.map(ee=>`<option value="${a(ee)}">${ee==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ee==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(ee)}</option>`).join(""),h.value=S||"default";let ne=Fe(T.snapshot.tags||[]);if(ne.length===0){M.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}M.innerHTML=ne.map(({tag:ee,depth:ce})=>`
      <label class="picker-row" style="padding-left:${ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${ee.id}" ${_.has(ee.id)?"checked":""} />
        <span class="color-dot" style="background:${a(ee.color)};"></span>
        <span class="picker-text">${a(ee.name)}</span>
      </label>
    `).join(""),M.querySelectorAll("[data-sch-tag]").forEach(ee=>{ee.onchange=()=>{let ce=Number(ee.dataset.schTag);ee.checked?_.add(ce):_.delete(ce)}})},Z=()=>{N=null,_=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",o.reset(),v.value="Interval",g.value="60",I.value="0 9 * * *",u.value="",y.value="",x.value="120",D.value="50",E.value="AutoImplement",A.value=T?.config.autoMergeByDefault===!1?"false":"true",l.checked=!0,p.checked=!0,G(),ge()},ae=B=>{N=B.id,_=new Set(B.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${B.id}\uFF1A${B.name}`,c.value=B.name,v.value=B.scheduleKind,g.value=String(B.intervalMinutes||60),I.value=B.cronExpression||"0 9 * * *",u.value="",y.value=B.precheckCommand||"",x.value=String(B.precheckTimeoutSeconds||120),$.value=B.taskTitleTemplate,L.value=B.taskDescription||"",D.value=String(B.priority),E.value=B.executionMode,A.value=B.autoMerge?"true":"false",l.checked=B.enabled,p.checked=B.publishImmediately,G(),ge(B.adapterName,B.model,B.verifyPreset)},w=B=>{if(B.scheduleKind==="Cron")return`Cron: ${B.cronExpression||"-"}`;let q=B.intervalMinutes;return q%1440===0?`\u6BCF ${q/1440} \u5929`:q%60===0?`\u6BCF ${q/60} \u5C0F\u65F6`:`\u6BCF ${q} \u5206\u949F`},O=B=>{let q=!!(B.precheckCommand&&B.precheckCommand.trim()),S=B.lastPrecheckOutcome&&B.lastPrecheckOutcome!=="None";if(!q&&!S&&(B.healthySkipCount||0)<=0)return"";let J=ot(B.lastPrecheckOutcome),te=`${B.precheckTimeoutSeconds||120}s`,R=B.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${a(Te(B.lastPrecheckAtUtc))}</span>`:"",K=q?`<div class="schedule-precheck-cmd" title="${a(B.precheckCommand)}">\u547D\u4EE4 (${te})\uFF1A${a(B.precheckCommand)}</div>`:"",ne=B.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(B.lastPrecheckSummary)}">${a(B.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${J.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${J.tagClass}">${a(J.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${B.healthySkipCount||0} \u6B21</span>
          </span>
          ${R}
        </div>
        ${K}
        ${ne}
      </div>
    `},W=()=>{if(!T)return;let B=T.snapshot.scheduledTasks||[];if(B.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=B.map(S=>{let J=S.lastTaskStatus?$e[S.lastTaskStatus]||S.lastTaskStatus:"\u5DF2\u79FB\u9664",te=!!(S.lastTaskId&&S.lastTaskStatus&&!["Done","Cancelled"].includes(S.lastTaskStatus)),R=!!(S.precheckCommand&&S.precheckCommand.trim()),K=ot(S.lastPrecheckOutcome),ne=S.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${S.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${S.lastTaskId} [${a(J)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',ee=O(S),ce=S.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${a(S.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${S.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${S.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${S.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${S.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",pe=R||S.lastPrecheckOutcome&&S.lastPrecheckOutcome!=="None"?`<span class="tag ${K.tagClass}">${a(K.label)}</span>`:"",ve=R||(S.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${S.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${S.hasOverlapWarning||S.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(S.name)}</strong>
              <span class="tag ${S.enabled?"tag-hash":""}">${S.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${a(w(S))}</span>
              ${pe}
              ${!R&&te?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${S.id} \xB7 \u5EFA\u5355 ${S.triggerCount} \u6B21${ve}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${a(S.taskTitleTemplate)} \xB7 ${a(S.model)} \xB7 P${S.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${S.enabled?a(Te(S.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${S.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${a(Te(S.lastTriggeredAtUtc))}`:""}
          </div>
          ${ee}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ne}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${S.id}" data-next-enabled="${S.enabled?"false":"true"}">${S.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${S.id}">${R?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${S.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${S.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ce}
        </div>
      `}).join("");let q=new Map(B.map(S=>[S.id,S]));i.querySelectorAll("[data-jump-sch-task]").forEach(S=>{S.onclick=()=>{s.classList.add("hidden"),n(Number(S.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(S=>{S.onclick=()=>{let J=Number(S.dataset.toggleSch),te=S.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(J,te),P(te?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(R){P(`\u5207\u6362\u5931\u8D25\uFF1A${R.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(S=>{S.onclick=()=>{let J=Number(S.dataset.triggerSch),te=S.textContent||"\u7ACB\u5373\u89E6\u53D1";S.disabled=!0,S.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let R=await e.triggerScheduleNow(J);P(R.message||(R.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(R){P(`\u89E6\u53D1\u5931\u8D25\uFF1A${R.message}`)}finally{S.disabled=!1,S.textContent=te}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(S=>{S.onclick=()=>{let J=Number(S.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(J),P("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(te){P(`\u6D88\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(S=>{S.onclick=()=>{let J=q.get(Number(S.dataset.editSch));J&&ae(J)}}),i.querySelectorAll("[data-del-sch]").forEach(S=>{S.onclick=()=>{let J=Number(S.dataset.delSch);(async()=>{try{await e.deleteSchedule(J),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),N===J&&Z(),await t()}catch(te){P(`\u5220\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}})};return v.onchange=G,U.onchange=()=>le(U.value),u.onchange=()=>{u.value&&(I.value=u.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>Z(),o.addEventListener("submit",B=>{B.preventDefault(),(async()=>{try{let q=y.value.trim(),S=Number(x.value),J=Number.isFinite(S)&&x.value.trim()!==""?Math.round(S):120,te={name:c.value.trim(),enabled:l.checked,scheduleKind:v.value,intervalMinutes:Number(g.value)||60,cronExpression:v.value==="Cron"?I.value.trim():null,taskTitleTemplate:$.value.trim(),taskDescription:L.value.trim(),priority:Number(D.value)||50,executionMode:E.value,autoMerge:A.value==="true",adapterName:U.value,model:F.value,verifyPreset:h.value,tagIds:[..._],publishImmediately:p.checked,precheckCommand:q||null,clearPrecheckCommand:N!==null&&!q,precheckTimeoutSeconds:J};N!==null?(await e.updateSchedule(N,te),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(te),P("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),Z(),await t()}catch(q){P(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${q.message}`)}})()}),{open(B){T=B,Z(),W(),s.classList.remove("hidden")},refresh(B){T=B,s.classList.contains("hidden")||W()}}}function Mn(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),c=document.getElementById("tagParent"),v=document.getElementById("tagColor"),k=document.getElementById("tagDesc"),f=document.getElementById("tagDefaultModel"),g=document.getElementById("tagDefaultPreset"),I=document.getElementById("tagDefaultWalkthrough"),u=document.getElementById("tagPromptHint"),y=document.getElementById("tagSortOrder"),x=document.getElementById("tagDeletePolicy"),$=null,L=null,D=F=>{if(!$)return;let h=Fe($.snapshot.tags||[]);c.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...h.filter(T=>T.tag.id!==F).map(T=>`<option value="${T.tag.id}">${"\u3000".repeat(T.depth)}${a(T.tag.name)}</option>`)].join("");let M=Re($),l=$.modelsByAdapter?.[M]||[];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...l.map(T=>`<option value="${a(T.modelId)}">${a(T.displayName)} (${a(T.modelId)})</option>`)].join("");let p=[...new Set(["default",...$.config.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...p.map(T=>`<option value="${a(T)}">${T==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":T==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(T)}</option>`)].join("")},E=(F=null)=>{L=null,o.textContent=F?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${F}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),v.value="#4f8cff",y.value="0",I.value="",D(null),c.value=F?String(F):""},A=F=>{L=F.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${F.id}\uFF1A${F.name}`,D(F.id),r.value=F.name,c.value=F.parentId?String(F.parentId):"",v.value=F.color||"#4f8cff",k.value=F.description||"",f.value=F.defaultModel||"",g.value=F.defaultVerifyPreset||"",I.value=F.defaultRequireWalkthrough===!0?"true":F.defaultRequireWalkthrough===!1?"false":"",u.value=F.promptHint||"",y.value=String(F.sortOrder||0)},U=()=>{if(!$)return;let F=Fe($.snapshot.tags||[]);if(F.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=F.map(({tag:M,depth:l})=>`
      <div class="tag-tree-row" style="padding-left:${l*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(M.color)};"></span>
          <strong>${a(M.name)}</strong>
          ${M.defaultModel?`<span class="tag">${a(M.defaultModel)}</span>`:""}
          ${M.defaultVerifyPreset?`<span class="tag">${a(M.defaultVerifyPreset)}</span>`:""}
          ${M.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':M.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${M.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${M.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${M.id}">\u5220</button>
        </div>
      </div>
    `).join("");let h=new Map(($.snapshot.tags||[]).map(M=>[M.id,M]));s.querySelectorAll("[data-add-child]").forEach(M=>{M.onclick=()=>E(Number(M.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(M=>{M.onclick=()=>{let l=h.get(Number(M.dataset.editTag));l&&A(l)}}),s.querySelectorAll("[data-del-tag]").forEach(M=>{M.onclick=()=>{let l=Number(M.dataset.delTag);(async()=>{try{await e.deleteTag(l,x.value),P("\u6807\u7B7E\u5DF2\u79FB\u9664"),L===l&&E(),await t()}catch(p){P(`\u5220\u9664\u5931\u8D25\uFF1A${p.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>E(),i.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let h=c.value?Number(c.value):null,M={name:r.value.trim(),color:v.value||"#4f8cff",description:k.value.trim(),sortOrder:Number(y.value)||0};L!==null?(h!==null?M.parentId=h:M.clearParentId=!0,f.value?M.defaultModel=f.value:M.clearDefaultModel=!0,g.value?M.defaultVerifyPreset=g.value:M.clearDefaultVerifyPreset=!0,I.value==="true"?M.defaultRequireWalkthrough=!0:I.value==="false"?M.defaultRequireWalkthrough=!1:M.clearDefaultRequireWalkthrough=!0,u.value.trim()?M.promptHint=u.value.trim():M.clearPromptHint=!0,await e.updateTag(L,M),P("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(h!==null&&(M.parentId=h),f.value&&(M.defaultModel=f.value),g.value&&(M.defaultVerifyPreset=g.value),I.value==="true"?M.defaultRequireWalkthrough=!0:I.value==="false"&&(M.defaultRequireWalkthrough=!1),u.value.trim()&&(M.promptHint=u.value.trim()),await e.createTag(M),P("\u6807\u7B7E\u5DF2\u521B\u5EFA")),E(),await t()}catch(h){P(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${h.message}`)}})()}),{open(F){$=F,E(),U(),n.classList.remove("hidden")},refresh(F){$=F,n.classList.contains("hidden")||U()}}}function En(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),r=document.getElementById("inDesc"),c=document.getElementById("inPriority"),v=document.getElementById("inMode"),k=document.getElementById("inAutoMerge"),f=document.getElementById("inParentTask"),g=document.getElementById("inAdapter"),I=document.getElementById("inModelSelect"),u=document.getElementById("customModelWrap"),y=document.getElementById("inCustomModel"),x=document.getElementById("inSaveCustomModel"),$=document.getElementById("inPreset"),L=document.getElementById("inRequireWalkthrough"),D=document.getElementById("publishFieldWrap"),E=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),U=document.getElementById("depSearchInput"),F=document.getElementById("depShowDone"),h=document.getElementById("depSelectedChips"),M=document.getElementById("depPicker"),l=document.getElementById("submitTaskBtn"),p=document.getElementById("taskAddImgBtn"),T=document.getElementById("taskAddFileBtn"),N=document.getElementById("taskAttImageInput"),_=document.getElementById("taskAttFileInput"),G=document.getElementById("taskAttDropZone"),le=document.getElementById("taskAttEmptyHint"),ge=document.getElementById("taskAttList"),Z=null,ae=null,w=new Set,O=new Set,W=[],B=new Set,q=0,S=!1,J=!1,te=!1;L.onchange=()=>{te=!0};let R=()=>{le.classList.toggle("hidden",W.length>0||q>0);let V=q>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${q} \u4E2A\u9644\u4EF6...</span>`:"";ge.innerHTML=bt(W,e)+V,Ge(ge,W,e,{onRemovePending:async H=>{W=W.filter(X=>X.id!==H.id),R(),B.has(H.id)&&(B.delete(H.id),await e.deleteAttachment(H.id).catch(()=>{}))}})},K=async V=>{if(V.length!==0){q+=V.length,R();try{let H=await it(V,e,{maxCount:50,currentCount:W.length});for(let X of H)W.push(X),B.add(X.id);H.length>0&&P(`\u5DF2\u6DFB\u52A0 ${H.length} \u4E2A\u9644\u4EF6`)}catch(H){P(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${H.message}`)}finally{q=Math.max(0,q-V.length),R()}}};p.onclick=()=>{N.value="",N.click()},T.onclick=()=>{_.value="",_.click()},N.onchange=()=>{let V=N.files?Array.from(N.files):[];V.length>0&&K(V)},_.onchange=()=>{let V=_.files?Array.from(_.files):[];V.length>0&&K(V)},We(G,V=>{K(V)}),We(r,V=>{K(V)}),r.addEventListener("paste",V=>{let H=Je(V.clipboardData);H.length>0&&(V.preventDefault(),K(H))});let ne=(V,H)=>{if(!Z)return;let X=Z.modelsByAdapter?.[V]||[],re=X.some(ie=>ie.modelId.toLowerCase()===H.toLowerCase()),me=X.map(ie=>`<option value="${a(ie.modelId)}">${a(ie.displayName)} (${a(ie.modelId)})</option>`).join("");if(I.innerHTML=`${me}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,re){let ie=X.find(ue=>ue.modelId.toLowerCase()===H.toLowerCase());I.value=ie.modelId,u.classList.add("hidden"),y.value=""}else H?(I.value="__custom__",u.classList.remove("hidden"),y.value=H):X.length>0&&(I.value=X[0].modelId,u.classList.add("hidden"))},ee=()=>{if(!Z)return;let V=Fe(Z.snapshot.tags||[]);if(V.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=V.map(({tag:H,depth:X})=>{let re=O.has(H.id)?"checked":"",me=[H.defaultModel?`\u6A21\u578B:${H.defaultModel}`:"",H.defaultVerifyPreset?`\u9A8C\u8BC1:${H.defaultVerifyPreset}`:"",H.defaultRequireWalkthrough===!0?"\u9700WT":H.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${X*14+4}px;">
          <input type="checkbox" value="${H.id}" ${re} />
          <span class="color-dot" style="background:${a(H.color)};"></span>
          <span>${a(H.name)}</span>
          ${me?`<span class="task-id">(${a(me)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(H=>{H.onchange=()=>{let X=Number(H.value);H.checked?O.add(X):O.delete(X),!ae&&Z&&ce(Z.snapshot.tags)}})},ce=V=>{let H=new Map(V.map(ie=>[ie.id,ie])),X=null,re=null,me=null;for(let ie of O){let ue=ie,C=new Set;for(;ue&&!C.has(ue);){C.add(ue);let z=H.get(ue);if(!z)break;!X&&z.defaultModel&&(X=z.defaultModel),!re&&z.defaultVerifyPreset&&(re=z.defaultVerifyPreset),me===null&&typeof z.defaultRequireWalkthrough=="boolean"&&(me=z.defaultRequireWalkthrough),ue=z.parentId}}!S&&X&&ne(g.value,X),!J&&re&&($.value=re),!te&&me!==null&&(L.checked=me)},pe=()=>{if(!Z)return;let V=Z.snapshot.tasks,H=new Map((Z.snapshot.tags||[]).map(C=>[C.id,C])),X=new Map(V.map(C=>[C.id,C])),re=U.value.trim().toLowerCase(),me=F.checked,ie=ae?.id??-1;w.size===0?h.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(h.innerHTML=[...w].map(C=>{let z=X.get(C),Se=z?`#${z.id} ${z.title}`:`#${C}`;return`<span class="chip">#${C} ${a(z?z.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${C}" title="${a(Se)}">\xD7</button></span>`}).join(""),h.querySelectorAll("[data-remove-dep]").forEach(C=>{C.onclick=()=>{w.delete(Number(C.dataset.removeDep)),pe()}}));let ue=V.filter(C=>C.id!==ie&&C.status!=="Cancelled").filter(C=>me||C.status!=="Done"||w.has(C.id)).filter(C=>{if(!re)return!0;let z=re.startsWith("#")?re.slice(1):re,Se=(C.tagIds||[]).map(m=>H.get(m)?.name||"").join(" ").toLowerCase();return String(C.id).includes(z)||C.title.toLowerCase().includes(re)||($e[C.status]||C.status).toLowerCase().includes(re)||Se.includes(re)}).sort((C,z)=>{let Se=C.status==="Done"?1:0,m=z.status==="Done"?1:0;return Se!==m?Se-m:z.id-C.id});M.innerHTML=ue.length>0?ue.slice(0,80).map(C=>{let z=w.has(C.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${C.id}" ${z} />
              <span class="status-badge st-${a(C.status)}">${a($e[C.status]||C.status)}</span>
              <span class="task-key task-key-sm">#${C.id}</span>
              <span class="picker-text">${a(C.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',M.querySelectorAll('input[type="checkbox"]').forEach(C=>{C.onchange=()=>{let z=Number(C.value);C.checked?w.add(z):w.delete(z),pe()}})};g.onchange=()=>{let V=I.value==="__custom__"?y.value.trim():I.value;ne(g.value,V)},I.onchange=()=>{S=!0,I.value==="__custom__"?(u.classList.remove("hidden"),y.focus()):u.classList.add("hidden")},$.onchange=()=>{J=!0},U.oninput=pe,F.onchange=pe;let ve=(V,H,X,re,me,ie)=>{Z=V,g.innerHTML=V.adapters.map(z=>`<option value="${a(z.name)}">${a(z.displayName||z.name)} (${z.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),g.value=re;let ue=[...new Set(["default",...V.config.verifyPresets||[],"skip"])];$.innerHTML=ue.map(z=>`<option value="${a(z)}">${z==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":z==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(z)}</option>`).join(""),$.value=ue.includes(ie)?ie:"default";let C=V.snapshot.tasks.filter(z=>z.id!==H&&z.status!=="Cancelled");f.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...C.map(z=>`<option value="${z.id}">#${z.id} [${a($e[z.status]||z.status)}] ${a(z.title)}</option>`)].join(""),f.value=X?String(X):"",ne(re,me),U.value="",F.checked=!1,x.checked=!1,ee(),pe()},Pe=(V,H=null)=>{ae=null,S=!1,J=!1,te=!1,w=new Set,O=new Set,W=[],B=new Set,q=0,s.textContent=H?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${H}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",l.textContent="\u521B\u5EFA\u5DE5\u5355",D.classList.remove("hidden"),i.reset(),c.value="50",v.value="AutoImplement",k.value=V.config.autoMergeByDefault?"true":"false",E.checked=!0,ve(V,null,H,Re(V),V.config.defaultModel||"pro","default"),R(),n.classList.remove("hidden"),o.focus()},oe=(V,H,X)=>{if(ae=H,S=!0,J=!0,te=!0,w=new Set(H.dependencyIds||[]),O=new Set(H.tagIds||[]),W=X?[...X]:[],B=new Set,q=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${H.id}`,l.textContent="\u4FDD\u5B58\u4FEE\u6539",D.classList.add("hidden"),o.value=H.title,r.value=H.description,c.value=String(H.priority),v.value=H.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",k.value=H.autoMerge?"true":"false",L.checked=!!H.requireWalkthrough,ve(V,H.id,H.parentTaskId??null,H.adapterName,H.model,H.verifyPreset),R(),n.classList.remove("hidden"),!X){let re=H.id;e.getTask(re).then(me=>{if(ae?.id===re&&me.detail.attachments){let ie=W.filter(ue=>B.has(ue.id));W=[...me.detail.attachments,...ie],R()}}).catch(()=>{})}},ye=()=>{let V=[...B];B.clear();for(let H of V)e.deleteAttachment(H).catch(()=>{})},we=()=>{ye(),n.classList.add("hidden"),ae=null,W=[]};return document.getElementById("closeTaskModalBtn").onclick=we,document.getElementById("cancelTaskModalBtn").onclick=we,i.addEventListener("submit",V=>{V.preventDefault(),(async()=>{try{let H=g.value,X=I.value==="__custom__",re=X?y.value.trim():I.value;if(!re){P("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(X&&x.checked&&await e.saveModel(H,re,re,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),q>0){P("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let me=f.value,ie=me?Number(me):void 0,ue=W.map(z=>z.id),C={title:o.value.trim(),description:r.value.trim(),priority:Number(c.value),executionMode:v.value,autoMerge:k.value==="true",requireWalkthrough:L.checked,adapterName:H,model:re,verifyPreset:$.value,dependencyIds:[...w],tagIds:[...O],attachmentIds:ue};if(ae)ie?C.parentTaskId=ie:C.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(ae.status)||delete C.dependencyIds,await e.updateTask(ae.id,C),B.clear(),P(`\u5DE5\u5355 #${ae.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{ie&&(C.parentTaskId=ie),C.publishImmediately=E.checked;let z=await e.createTask(C);B.clear(),P(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${z.id}`)}we(),await t()}catch(H){P(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}})()}),{openCreate:Pe,openEdit:oe,close:we}}function Cn(e,t,n,s,i){let{snapshot:o,mergeQueue:r}=n,c=new Map(o.tags.map(p=>[p.id,p])),v=new Map((o.scheduledTasks||[]).map(p=>[p.id,p])),k=new Map;for(let p of o.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let T=k.get(p.lastTaskId)||[];T.push(p),k.set(p.lastTaskId,T)}let f=new Set(o.staleSessionTaskIds||[]),g=o.sessionActivities||{},I=o.unreadMessageCounts||{},u=os(o.tasks,o.subtaskProgressByTaskId),y=nn(n.testQueue),x=sn(r),$=r?.active??null,L=$?.taskId??o.activeMergeTaskId??null,D=o.tasks.filter(p=>p.status==="Failed"||p.status==="PlanReady"||f.has(p.id)||k.has(p.id));t.innerHTML=[`<button class="tab-btn ${D.length>0?"is-alert":""} ${s.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${D.length})</button>`,...Bt.map(p=>{let T=o.tasks.filter(N=>p.statuses.includes(N.status)).length;return`<button class="tab-btn ${s.activeMobileTab===p.key?"active":""}" data-tab="${p.key}">${a(p.title)} (${T})</button>`}),`<button class="tab-btn ${s.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${o.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(p=>{p.onclick=()=>i.onMobileTabChange(p.dataset.tab||"attention")});let E=new Map(o.tasks.map(p=>[p.id,p])),A={boardState:n,taskById:E,tagById:c,scheduleById:v,blockingSchedulesByTaskId:k,staleSet:f,sessionActivities:g,unreadCounts:I,subtaskProgressMap:u,testRunByTaskMap:y,mergeEntryByTaskMap:x,activeMerge:$,activeMergeTaskId:L};if(e.className="board-grid",s.activeMobileTab==="attention"&&window.innerWidth<=780){let p=tt(D,"attention",A),T=p.map(N=>nt(N,A)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${p.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${T}</div>
      </section>
    `,Bn(e,i);return}e.innerHTML=Bt.map(p=>{let T=o.tasks.filter(ge=>p.statuses.includes(ge.status)),N=s.activeMobileTab!=="all"&&s.activeMobileTab!==p.key?"mobile-hidden":"";if(p.key==="done"&&s.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${N}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${T.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let _="",G="";if(p.key==="active"){let ge=tt(T.filter(O=>O.status==="Planning"||O.status==="Running"),"active",A),Z=tt(T.filter(O=>O.status==="Waiting"),"waiting",A),ae=ge.map(O=>nt(O,A)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',w=Z.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${Z.length}</span>
          </div>
          ${Z.map(O=>nt(O,A)).join("")}
        `:"";_=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${o.activeSlotCount}/${o.maxConcurrency}</span>
        </div>
        ${ae}
        ${w}
      `}else if(p.key==="done"){let ge=tt(T.filter(W=>W.status==="Done"),"done",A),Z=tt(T.filter(W=>W.status==="Cancelled"),"done",A),ae=ge.map(W=>W.id);ae.length>0&&(G+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ae.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),G+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let w=ge.map(W=>nt(W,A)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',O=Z.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${Z.length})</span>
            <span>${s.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${s.cancelledExpanded?Z.map(W=>nt(W,A)).join(""):""}
        `:"";_=`${w}${O}`}else _=tt(T,p.key,A).map(Z=>nt(Z,A)).join("")||`<div class="empty-col">${p.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${p.columnClass||""} ${N}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${p.dotColor};"></i>
            <span>${a(p.title)}</span>
            <span class="column-count">${T.length}</span>
          </span>
          <span class="column-actions">${G}</span>
        </div>
        <div class="column-list" data-col-scroll="${p.key}">${_}</div>
      </section>
    `}).join(""),Bn(e,i);let F=e.querySelector("#expandDoneColBtn");F&&(F.onclick=()=>i.onToggleDoneCollapsed());let h=e.querySelector("#collapseDoneColBtn");h&&(h.onclick=()=>i.onToggleDoneCollapsed());let M=e.querySelector("#toggleCancelledBtn");M&&(M.onclick=()=>i.onToggleCancelledExpanded());let l=e.querySelector("#bulkArchiveDoneBtn");l&&(l.onclick=()=>{let p=o.tasks.filter(T=>T.status==="Done"&&!T.isArchived).map(T=>T.id);p.length!==0&&(async()=>await Ue(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${p.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(p))()})}function tt(e,t,n){let s=[...e];if(t==="merge")return s.sort((o,r)=>{let c=n.activeMergeTaskId===o.id?0:1,v=n.activeMergeTaskId===r.id?0:1;if(c!==v)return c-v;let k=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999,f=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999;return k-f||r.priority-o.priority||o.id-r.id}),s;if(t==="done")return s.sort((o,r)=>{let c=new Date(o.completedAtUtc||o.updatedAtUtc).getTime();return new Date(r.completedAtUtc||r.updatedAtUtc).getTime()-c||r.id-o.id}),s;if(t==="backlog"){let o=r=>r==="Queued"?0:r==="Blocked"?1:2;return s.sort((r,c)=>o(r.status)-o(c.status)||c.priority-r.priority||r.id-c.id),s}let i=o=>{let r=0;return o.status==="Failed"&&(r+=40),n.blockingSchedulesByTaskId.has(o.id)&&(r+=30),n.staleSet.has(o.id)&&(r+=25),n.boardState.snapshot.mergeLockTaskId===o.id&&(r+=20),o.status==="PlanReady"&&(r+=15),(n.unreadCounts[String(o.id)]||0)>0&&(r+=10),n.testRunByTaskMap.get(o.id)?.status==="Running"&&(r+=5),r};return s.sort((o,r)=>i(r)-i(o)||r.priority-o.priority||o.id-r.id),s}function Bn(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function os(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=s.get(i.parentTaskId)||[];o.push(i),s.set(i.parentTaskId,o)}for(let[i,o]of s.entries()){let r=Ye(o);r&&n.set(i,r)}return n}function rs(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function nt(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],s=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],o=t.unreadCounts[String(e.id)]||0,r=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,c=t.boardState.snapshot.mergeLockTaskId===e.id,v=t.testRunByTaskMap.get(e.id),k=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",f=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",g=[];e.status==="Failed"&&e.lastError?g.push(`<div class="card-excerpt card-excerpt-err" title="${a(e.lastError)}">${a(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&g.push(`<div class="card-excerpt card-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`);let I=Ze(t.subtaskProgressMap.get(e.id),"card");if(I&&g.push(I),e.status==="MergeQueued"){let E=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,A=t.mergeEntryByTaskMap.get(e.id),U=kt(E,A,v);U&&g.push(U)}else{let E=ct(v,e.status);E&&g.push(E)}let u=[];e.parentTaskId&&u.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),o>0&&u.push(`<span class="tag tag-msg">\u2709 ${o} \u672A\u8BFB</span>`),r>0&&u.push(`<span class="tag" title="\u5305\u542B ${r} \u4E2A\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6">\u{1F4CE} ${r}</span>`),e.requireWalkthrough?u.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u2705 WT</span>`:'<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">\u{1F4DD} \u9700WT</span>'):e.walkthroughDocPath&&u.push(`<span class="tag" title="Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u{1F4D6} WT</span>`),c&&u.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let y=is(i,s);y&&u.push(y);for(let E of n)u.push(`<span class="tag tag-err" title="${a(E.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${a(E.name)}</span>`);if(e.status==="Waiting"){let E=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(A=>`#${A}`).join(","):"\u4FE1\u7BB1";u.push(`<span class="tag tag-wait">\u7B49 ${E} \xB7 ${a(vt(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(E=>`#${E}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let x=(e.tagIds||[]).map(E=>t.tagById.get(E)).filter(E=>!!E);for(let E of x.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${a(E.color)};color:${a(E.color)};">${a(E.name)}</span>`);x.length>2&&u.push(`<span class="tag">+${x.length-2}</span>`);let $=[];rs(e,t)&&$.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&$.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&$.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&$.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&$.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let L=$.length>0?`<div class="card-actions">${$.join("")}</div>`:"",D=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${k} ${D}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${f}">#${e.id}</span>
        <span class="status-badge st-${a(e.status)}">${a($e[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${a(e.title)}">${a(e.title)}</div>
      ${g.join("")}
      <div class="card-footer">
        <div class="card-meta">${u.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${a(e.model)}">P${e.priority} \xB7 ${a(e.model)}</span>
      </div>
      ${L}
    </article>
  `}function is(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${s}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var Nt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Ot=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Wt=80,Ve=new Set,Ce="full",Ln="",Ie=0,Be=0,qt=0,ut=null;function ls(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=s/i,r=Ot[Ot.length-1];for(let f of Ot)if(f>=o){r=f;break}let c=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/r)*r,k=[];for(let f=v;f<=t;f+=r){let g=(f-e)/s*100;g>=0&&g<=100&&k.push({ms:f,pct:g,label:ft(f,c)})}return(k.length===0||k[0].pct>14)&&k.unshift({ms:e,pct:0,label:ft(e,c)}),k[k.length-1].pct<86&&k.push({ms:t,pct:100,label:ft(t,c)}),k}function An(e,t,n,s){ut&&(ut.disconnect(),ut=null),e.className="timeline-page";let i=new Map(n.map(R=>[R.id,R])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),c=`${t.windowStartUtc}|${s.includeArchived}`;Ln!==c||Be<=Ie||Ie<o-6e4||Be>r+3e5?(Ln=c,Ie=o,Be=r):Math.abs(Be-r)<3e4&&Math.abs(Ie-o)<3e4&&(Ie=o,Be=r);let v=t.excludedArchivedTaskCount??0,k=s.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':v>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${v} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",f=Nt.map(R=>`
      <button type="button" class="legend-item legend-toggle ${Ve.has(R.key)?"is-hidden":""}" data-series-toggle="${R.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${R.swatchClass}" style="border-top-color:${R.color};"></i>
        <span>${a(R.label)}</span>
      </button>
    `).join(""),g=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(R=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ke[R]};"></i>
      ${a($e[R])}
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
      ${k}
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Ce==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Ce==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Ce==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ce==="mini"?"is-mini":Ce==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let I=e.querySelector("#tlWorkspace"),u=e.querySelector("#tlChartBand"),y=e.querySelector("#tlYAxisCol"),x=e.querySelector("#tlChartWrap"),$=e.querySelector("#tlTopAxisTrack"),L=e.querySelector("#tlTopTicks"),D=e.querySelector("#tlBottomTicks"),E=e.querySelector("#tlScroll"),A=e.querySelector("#tlRowsHost"),U=e.querySelector("#tlCrosshairLine"),F=e.querySelector("#tlCrosshairPill"),h=e.querySelector("#tlChartTooltip"),M=Date.now(),l=t.concurrencySeries||[],p=l.map(R=>new Date(R.atUtc).getTime()),T=[],N=()=>$.getBoundingClientRect(),_=()=>window.innerWidth<=640?60:44,G=()=>{let R=Math.max(240,$.clientWidth||640);T=ls(Ie,Be,R);let K=T.map((ne,ee)=>`<span class="tl-tick-label ${ee===0&&ne.pct<4?"is-first":ee===T.length-1&&ne.pct>96?"is-last":""}" style="left:${ne.pct.toFixed(3)}%;">${a(ne.label)}</span>`).join("");L.innerHTML=K,D.innerHTML=K},le=()=>{if(Ce==="collapsed")return;let R=Math.max(240,Math.floor(x.clientWidth||$.clientWidth||640)),K=Ce==="mini"?64:154,ne=10,ce=Math.max(24,K-ne-8),pe=Math.max(1,Be-Ie),ve=Nt.filter(d=>!Ve.has(d.key)),Pe=l.reduce((d,j)=>Math.max(d,j.activeExecutionCount,j.activeTestCount??0,j.queuedTestCount??0,j.waitingCount,j.mergeQueuedCount,j.planReadyCount),0),oe=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,Pe+1,2),ye=d=>(d-Ie)/pe*R,we=d=>ne+ce-d/oe*ce;y.innerHTML=`<span>${oe}</span>${Ce==="full"?`<span>${Math.round(oe/2)}</span>`:""}<span>0</span>`;let V=ce/oe,H=Math.min(3.2,Math.max(1.8,V*.22)),X=ne+2,re=ne+ce-1.5,me=new Map;for(let d of ve)me.set(d.key,new Array(l.length));for(let d=0;d<l.length;d++){let j=l[d],de=new Map;for(let Y of ve){let se=Y.pick(j),fe=de.get(se)||[];fe.push(Y),de.set(se,fe)}for(let[Y,se]of de.entries()){let fe=we(Y),be=se.length;for(let he=0;he<be;he++){let Le=fe;be>1?Le=Y===0?re-(be-1-he)*H:fe+(he-(be-1)/2)*H:Y===0&&(Le=re),me.get(se[he].key)[d]=Math.max(X,Math.min(re,Le))}}}let ie=d=>{if(l.length===0)return"";let j=me.get(d.key);if(!j||j.length===0)return"";let de=`M ${ye(p[0]).toFixed(1)} ${j[0].toFixed(1)}`;for(let Y=1;Y<l.length;Y++){let se=j[Y-1].toFixed(1),fe=ye(p[Y]).toFixed(1),be=j[Y].toFixed(1);de+=` L ${fe} ${se} L ${fe} ${be}`}return de},ue=()=>{if(l.length===0||Ve.has("active"))return"";let d=`M ${ye(p[0]).toFixed(1)} ${we(l[0].activeExecutionCount).toFixed(1)}`;for(let se=1;se<l.length;se++){let fe=we(l[se-1].activeExecutionCount).toFixed(1),be=ye(p[se]).toFixed(1),he=we(l[se].activeExecutionCount).toFixed(1);d+=` L ${be} ${fe} L ${be} ${he}`}let j=ye(p[l.length-1]).toFixed(1),de=ye(p[0]).toFixed(1),Y=(ne+ce).toFixed(1);return`${d} L ${j} ${Y} L ${de} ${Y} Z`},C=T.map(d=>{let j=d.pct/100*R;return`<line x1="${j.toFixed(1)}" y1="${ne}" x2="${j.toFixed(1)}" y2="${(ne+ce).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),z=[0,Math.round(oe/2),oe].filter((d,j,de)=>de.indexOf(d)===j).map(d=>{let j=we(d);return`<line x1="0" y1="${j.toFixed(1)}" x2="${R}" y2="${j.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Se=we(t.maxConcurrency),m=ue(),b=ve.map(d=>{let j=ie(d);if(!j)return"";let de=d.dashArray?` stroke-dasharray="${d.dashArray}"`:"";return`<path d="${j}" fill="none" stroke="${d.color}" stroke-width="${d.strokeWidth}"${de} stroke-linejoin="round" stroke-linecap="round" />`}).join("");x.innerHTML=`
      <svg width="${R}" height="${K}" viewBox="0 0 ${R} ${K}" class="concurrency-svg" preserveAspectRatio="none">
        ${z}
        ${C}
        <line x1="0" y1="${Se.toFixed(1)}" x2="${R}" y2="${Se.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${m?`<path d="${m}" fill="rgba(94,139,255,0.14)" />`:""}
        ${b}
      </svg>
    `},ge=()=>{let R=t.tasks.length;if(R===0){A.style.paddingTop="0px",A.style.paddingBottom="0px",A.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let K=_(),ne=Math.max(1,Be-Ie),ee=R>Wt,ce=0,pe=R;if(ee){let oe=E.clientHeight||480,ye=Math.ceil(oe/K);ce=Math.max(0,Math.floor(E.scrollTop/K)-8),pe=Math.min(R,ce+ye+16),A.style.paddingTop=`${ce*K}px`,A.style.paddingBottom=`${Math.max(0,R-pe)*K}px`}else A.style.paddingTop="0px",A.style.paddingBottom="0px";let ve=T.map(oe=>`<span class="gantt-gridline" style="left:${oe.pct.toFixed(3)}%;"></span>`).join(""),Pe=t.tasks.slice(ce,pe);A.innerHTML=Pe.map(oe=>{let ye=oe.tagIds.slice(0,1).map(H=>{let X=i.get(H);return X?`<span class="tag tag-custom" style="border-color:${a(X.color)};color:${a(X.color)};">${a(X.name)}</span>`:""}).join(""),we=oe.spans.map(H=>{let X=new Date(H.startedAtUtc).getTime(),re=H.endedAtUtc?new Date(H.endedAtUtc).getTime():M;if(re<=Ie||X>=Be)return"";let me=Math.max(Ie,X),ie=Math.min(Be,re);if(ie<=me)return"";let ue=(me-Ie)/ne*100,C=Math.max(.45,(ie-me)/ne*100),z=Ke[H.status]||"#64748b",Se=Math.max(0,(re-X)/1e3),m=`${$e[H.status]||H.status}\uFF08\u7B2C ${H.attempt} \u6B21\uFF09
${Te(H.startedAtUtc)} ~ ${H.endedAtUtc?Te(H.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Me(Se)}${H.note?`
\u8BF4\u660E\uFF1A${H.note}`:""}`;return`<div class="gantt-seg" style="left:${ue.toFixed(3)}%;width:${C.toFixed(3)}%;background:${z};" title="${a(m)}"></div>`}).join(""),V=oe.currentStatus==="Failed"?"task-key-err":oe.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${oe.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${V}">#${oe.taskId}</span>
              <span class="gantt-title" title="${a(oe.title)}">${a(oe.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(oe.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a($e[oe.currentStatus]||oe.currentStatus)}</span>
              ${ye}
            </div>
          </div>
          <div class="gantt-track">
            ${ve}
            <div class="gantt-bar-wrap">${we}</div>
          </div>
        </div>
      `}).join("")},Z=()=>{G(),le(),ge()},ae=(R,K)=>{let ne=N(),ee=I.getBoundingClientRect();if(ne.width<=0)return;let ce=R-ne.left;if(ce<0||ce>ne.width){w();return}let pe=ne.left-ee.left+ce,ve=(Ce==="collapsed"?$:u).getBoundingClientRect().top-ee.top,Pe=E.getBoundingClientRect().bottom-ee.top;U.style.top=`${Math.max(0,Math.round(ve))}px`,U.style.height=`${Math.max(0,Math.round(Pe-ve))}px`,U.style.transform=`translateX(${pe.toFixed(1)}px)`,U.classList.remove("hidden");let oe=ce/ne.width,ye=Ie+oe*(Be-Ie);F.textContent=Ct(ye);let we=Math.max(58,Math.min(ne.width-58,ce));if(F.style.left=`${we.toFixed(0)}px`,F.classList.remove("hidden"),K&&l.length>0&&Ce!=="collapsed"){let V=0;for(let C=0;C<p.length&&p[C]<=ye;C++)V=C;let H=l[V],X=Nt.map(C=>`
        <div class="chart-tooltip-row" ${Ve.has(C.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${C.color};"></i>${a(C.label)}</span>
          <span class="chart-tooltip-val">${C.pick(H)}</span>
        </div>
      `).join("");h.innerHTML=`
        <div class="chart-tooltip-time">${a(Ct(ye))}</div>
        ${X}
      `,h.classList.remove("hidden");let re=h.offsetWidth||180,me=u.getBoundingClientRect().top-ee.top+8,ie=pe+12,ue=ie+re>ee.width-8?Math.max(8,pe-re-12):ie;h.style.top=`${Math.round(me)}px`,h.style.left=`${Math.round(ue)}px`}else h.classList.add("hidden")},w=()=>{U.classList.add("hidden"),F.classList.add("hidden"),h.classList.add("hidden")},O=(R,K=.5)=>{let ne=Math.max(6e4,r-o),ee=Be-Ie,ce=Math.min(ne,6e4),pe=Math.max(ce,Math.min(ne,ee*R)),Pe=Ie+ee*K-pe*K,oe=Pe+pe;Pe<o&&(Pe=o,oe=Math.min(r,Pe+pe)),oe>r&&(oe=r,Pe=Math.max(o,oe-pe)),Ie=Pe,Be=oe,Z()},W=()=>{Ie=o,Be=r,Z()},B=e.querySelector("#tlToggleArchivedBtn");B&&(B.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(R=>{R.onclick=()=>{let K=R.dataset.seriesToggle;Ve.has(K)?(Ve.delete(K),R.classList.remove("is-hidden")):(Ve.add(K),R.classList.add("is-hidden")),le()}}),e.querySelectorAll("[data-chart-mode]").forEach(R=>{R.onclick=()=>{Ce=R.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(K=>K.classList.toggle("active",K===R)),u.classList.toggle("is-mini",Ce==="mini"),u.classList.toggle("is-collapsed",Ce==="collapsed"),Z()}}),e.querySelector("#tlZoomInBtn").onclick=()=>O(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>O(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>W(),$.ondblclick=()=>W();let q=null,S=0,J=0;$.onmousedown=R=>{q=R.clientX,S=Ie,J=Be;let K=ee=>{if(q===null)return;let ce=Math.max(1,$.clientWidth),pe=ee.clientX-q,ve=J-S,Pe=-(pe/ce)*ve,oe=S+Pe,ye=J+Pe;oe<o&&(oe=o,ye=o+ve),ye>r&&(ye=r,oe=Math.max(o,r-ve)),Ie=oe,Be=ye,Z()},ne=()=>{q=null,window.removeEventListener("mousemove",K),window.removeEventListener("mouseup",ne)};window.addEventListener("mousemove",K),window.addEventListener("mouseup",ne)};let te=(R,K)=>{if(K&&!R.ctrlKey&&!R.metaKey)return;R.preventDefault();let ne=N(),ee=ne.width>0?Math.max(0,Math.min(1,(R.clientX-ne.left)/ne.width)):.5;O(R.deltaY>0?1.35:.74,ee)};if($.addEventListener("wheel",R=>te(R,!1),{passive:!1}),I.addEventListener("wheel",R=>te(R,!0),{passive:!1}),x.onmousemove=R=>ae(R.clientX,!0),E.onmousemove=R=>ae(R.clientX,!1),I.onmouseleave=()=>w(),A.onclick=R=>{let K=R.target.closest(".gantt-row");K&&K.dataset.taskId&&s.onSelectTask(Number(K.dataset.taskId))},E.onscroll=()=>{qt=E.scrollTop,t.tasks.length>Wt&&ge()},Z(),E.scrollTop=qt,t.tasks.length>Wt&&qt>0&&ge(),typeof ResizeObserver<"u"){let R=Math.floor($.clientWidth);ut=new ResizeObserver(()=>{let K=Math.floor($.clientWidth);K>0&&Math.abs(K-R)>=6&&(R=K,Z())}),ut.observe($)}}var mt="topo";function Ut(e,t,n){let s=t.get(e);if(!s)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3",c=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${s.id} [${$e[s.status]||s.status}] ${s.title}`;return`<button type="button" class="dep-pill ${o}" data-tree-jump="${s.id}" title="${a(c)}">${r} #${s.id}</button>`}function jt(e,t,n,s){e.className="tree-page";let i=t.snapshot.tasks,o=new Map(t.snapshot.tags.map(y=>[y.id,y])),r=new Map(i.map(y=>[y.id,y])),c=new Map;for(let y of i){let x=y.parentTaskId&&r.has(y.parentTaskId)?y.parentTaskId:null,$=c.get(x)||[];$.push(y),c.set(x,$)}let v=new Set,k=t.snapshot.subtaskProgressByTaskId||{},f=(y,x)=>{if(y.length===0)return"";if(mt==="priority")return[...y].sort((F,h)=>h.priority-F.priority||F.id-h.id).map(F=>g(F,null,!1)).join("");let $=yt(y,r),L=$.hasInternalDeps&&$.waveCount>1&&!x,D=new Map;for(let U of $.nodes)D.set(U.waveIndex,(D.get(U.waveIndex)||0)+1);let E=-1,A=[];$.hasCycle&&A.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let U of $.nodes){if(L&&U.waveIndex!==E){E=U.waveIndex;let h=D.get(U.waveIndex)||1,M=U.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${U.waveIndex+1}${h>1?` \xB7 \u53EF\u5E76\u884C \xD7${h}`:""}`;A.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${a(M)}</span>
            ${U.waveIndex>0&&!U.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let F=$.hasInternalDeps&&!L?`S${U.waveIndex+1}`:null;A.push(g(U.task,F,U.inCycle,U.inSiblingDeps,U.externalDeps))}return A.join("")},g=(y,x,$,L=[],D=[])=>{if(v.has(y.id))return"";v.add(y.id);let E=c.get(y.id)||[],A=k[String(y.id)]||Ye(E),U=Ze(A,"tree"),F=(y.tagIds||[]).map(_=>{let G=o.get(_);return G?`<span class="tag tag-custom" style="border-color:${a(G.color)};color:${a(G.color)};">${a(G.name)}</span>`:""}).join(""),h=mt==="topo"?[...L.map(_=>Ut(_,r,!1)),...D.map(_=>Ut(_,r,!0))]:(y.dependencyIds||[]).map(_=>Ut(_,r,!1)),M=h.length>0?h.join(""):"",l=y.mergedCommitHash?`<span class="tag tag-hash">${a(De(y.mergedCommitHash))}</span>`:y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(De(y.deliveredBranchHash))}</span>`:"",p=y.status==="Failed"?"is-failed":y.status==="PlanReady"?"is-plan":"",T=y.status==="Failed"?"task-key-err":y.status==="PlanReady"?"task-key-warn":"",N=E.length>0?`<div class="tree-children">${f(E,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${p} ${$?"is-cycle":""}" data-task-id="${y.id}">
          <div class="tree-node-left">
            ${x?`<span class="wave-pill">${a(x)}</span>`:""}
            <span class="task-key task-key-sm ${T}">#${y.id}</span>
            <span class="status-badge st-${a(y.status)}">${a($e[y.status]||y.status)}</span>
            <strong class="tree-node-title">${a(y.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${M}
            ${U}
            ${F}
            ${l}
            <span class="text-faint mono">P${y.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${y.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${N}
      </div>
    `},I=c.get(null)||[],u=I.length>0?f(I,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${mt==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${mt==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${u}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(y=>{y.onclick=()=>{mt=y.dataset.treeSort||"topo",jt(e,t,n,s)}}),e.querySelectorAll(".tree-node-card").forEach(y=>{y.onclick=()=>n(Number(y.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(y=>{y.onclick=x=>{x.stopPropagation(),n(Number(y.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(y=>{y.onclick=x=>{x.stopPropagation(),s(Number(y.dataset.parentId))}})}function Hn(e){let t=null,n=null,s=null,i="board",o="attention",r=!1,c=!1,v=!1,k=!1,f=!1,g,I="",u="",y=null,x=!1,$={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},L=document.getElementById("mainContent"),D=document.getElementById("filterTabs"),E=document.getElementById("systemAlertBar"),A=document.getElementById("queuePopover"),U=document.getElementById("resourcePopover"),F=document.getElementById("toolsMenuPopover"),h=document.getElementById("filterPopover"),M=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),p=document.getElementById("toolsMenuBtn"),T=document.getElementById("moreFilterBtn"),N=document.getElementById("filterTimePreset"),_=document.getElementById("customTimeWrap"),G=document.getElementById("filterCustomFrom"),le=document.getElementById("filterCustomTo"),ge=document.getElementById("filterTerminalOnly"),Z=document.getElementById("filterTagSelect"),ae=document.getElementById("filterIncludeChildTags"),w=document.getElementById("filterSearch"),O=document.getElementById("filterCountBadge"),W=document.getElementById("clearFilterBtn"),B=document.getElementById("activeFilterCount"),q=document.getElementById("archiveBoxBtn");$n();let S=m=>{for(let b of[A,U,F,h])b!==m&&b.classList.add("hidden")},J=()=>{s=null,un(),document.getElementById("detailDrawer").classList.add("hidden")},te=En(e,async()=>{await C(!1,!0)}),R=Mn(e,async()=>{await C(!1,!0)}),K=wn(e,async()=>{await C(!1,!0)}),ne=bn(e),ee=Tn(e),ce=xn(e,async()=>{await C(!1,!0)},m=>{ue(m,!1)}),pe=Yt(e,{onSelectTask:m=>{ue(m,!1)},onBoardChanged:async()=>{await C(!1,!0)}}),ve={onSelectTask:m=>{ue(m,!1)},onUpdateRuntime:async(m,b,d,j,de)=>{try{await e.updateRuntime(m,b,d,j,de),de&&P("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await C(!1,!0)}catch(Y){P(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Y.message}`)}},onProbeAntigravity:async()=>{try{let m=await e.probeAntigravity();return P(m.message||(m.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await C(!1,!0),m}catch(m){return P(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${m.message}`),null}},onConnectAntigravity:async m=>{try{let b=await e.connectAntigravity(m);return P(b.message||(b.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),b.connected&&await C(!1,!0),b}catch(b){return P(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${b.message}`),null}},onProbeAdapter:async m=>{try{let b=await e.probeAdapter(m),d=b.connected?`${m} \u8FDE\u63A5\u6B63\u5E38`:`${m} \u672A\u8FDE\u63A5`,j=typeof b.syncedModelCount=="number"&&b.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${b.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return P(`${b.message||d}${j}`),await C(!1,!0),b}catch(b){return P(`\u68C0\u6D4B ${m} \u8FDE\u63A5\u5931\u8D25\uFF1A${b.message}`),null}},onRefreshAdapterModels:async m=>{try{let b=await e.refreshAdapterModels(m),d=b.models?.length??0;return P(`\u5DF2\u5237\u65B0 ${b.adapterName||m} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${d} \u4E2A\u6A21\u578B\uFF09`),await C(!1,!0),b}catch(b){return P(`\u5237\u65B0 ${m} \u6A21\u578B\u5931\u8D25\uFF1A${b.message}`),null}},onApplyPerformancePreset:async m=>{try{let b=await e.applyPerformancePreset(m,!1);P(b.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${b.record.presetName}\u300D\uFF1A${b.record.summary}`:`\u9884\u8BBE\u300C${b.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${b.record.errorMessage||b.record.summary}`),await C(!1,!0)}catch(b){P(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${b.message}`)}},onOpenPerformancePlanModal:()=>{S(),oe()},onShowToast:m=>{P(m)}},Pe={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async m=>{let b=await e.setPerformancePlanEnabled(m);return await C(!0,!0),b},onSavePreset:async m=>{let b=await e.savePerformancePreset(m);return await C(!0,!0),b.snapshot},onDeletePreset:async m=>{let b=await e.deletePerformancePreset(m);return await C(!0,!0),b},onApplyPreset:async(m,b)=>{let d=await e.applyPerformancePreset(m,b);return await C(!0,!0),d},onSaveRule:async m=>{let b=await e.savePerformanceRule(m);return await C(!0,!0),b.snapshot},onDeleteRule:async m=>{let b=await e.deletePerformanceRule(m);return await C(!0,!0),b},onToggleRule:async(m,b)=>{let d=await e.togglePerformanceRule(m,b);return await C(!0,!0),d.snapshot},onApplyTemplate:async m=>{let b=await e.applyPerformanceTemplate(m);return await C(!0,!0),b},onConfirm:(m,b,d="\u786E\u5B9A",j=!1)=>Ue(b,m,d,j),onShowToast:m=>P(m)};async function oe(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&Ee(t.performancePlan,Pe);try{let b=await e.getPerformancePlans();Ee(b,Pe)}catch(b){P(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${b.message}`)}}function ye(){let m=document.getElementById("fastForwardModal"),b=document.getElementById("fastForwardTargetHint");b&&t&&(b.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,m.classList.remove("hidden")}function we(m){let{generatedAtUtc:b,...d}=m.snapshot;return JSON.stringify({snapshot:d,adapters:m.adapters,modelsByAdapter:m.modelsByAdapter,connectedWaiterTaskIds:m.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:m.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:m.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:m.pendingMergeRetryTaskIds,testQueue:m.testQueue,mergeQueue:m.mergeQueue,performancePlan:m.performancePlan})}function V(m,b){if(t){P(`${m}\uFF1A${b}`);return}L.className="tree-page",L.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(m)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(b)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let d=document.getElementById("retryBootBtn");d&&(d.onclick=()=>{C(!1,!0)})}function H(){if(!t)return;let{snapshot:m,testQueue:b,mergeQueue:d}=t;document.getElementById("repoBadge").textContent=`${m.repositoryName} \xB7 ${m.baseBranch}`;let j=Math.max(1,m.totalLogicalProcessors??16),de=m.testMaxCpuCores??0,Y=de>0&&de<j?`${de}\u6838`:"\u6EE1\u6838",se=document.getElementById("slotLiveDot");se.className=m.dispatchPaused?"live-dot is-warn":m.activeSlotCount>0?"live-dot is-run":"live-dot";let fe=t.performancePlan?.currentMaxCpuPerformancePercent,be=fe!=null&&fe<100?` \xB7 CPU ${fe}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${m.activeSlotCount}/${m.maxConcurrency} \xB7 ${Y}${be}`;let he=t.performancePlan?.recentEvents?.[0];x?he&&he.eventId!==y&&(y=he.eventId,he.triggerSource==="schedule"&&P(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${he.presetName}\u300D\uFF1A${he.summary}`)):(x=!0,y=he?.eventId||null);let Le=document.getElementById("menuPerfPlanMeta");if(Le){let ke=t.performancePlan;ke?ke.enabled?ke.nextTrigger?Le.textContent=`\u4E0B\u6B21 ${ke.nextTrigger.displayText}`:Le.textContent=ke.presets.length>0?`${ke.presets.length} \u9884\u8BBE`:"":Le.textContent="\u5DF2\u505C\u7528":Le.textContent=""}let He=d?.active,ze=d?.queued?.length??0,xt=b?.running||[],pt=b?.queued?.length??0,gt=document.getElementById("queueLiveDot"),ht=document.getElementById("queuePillText");if(M.classList.remove("is-active","is-test-running","is-warn"),He){M.classList.add("is-active"),gt.className="live-dot is-merge";let ke=ze+pt;ht.textContent=`\u{1F500} #${He.taskId} ${He.stageLabel}${ke>0?` (+${ke})`:""}`}else if(xt.length>0){M.classList.add("is-test-running"),gt.className="live-dot is-test";let ke=xt[0],Nn=(ke.totalStepCount||0)>0?` ${Math.min(ke.currentStepIndex||(ke.completedStepCount||0)+1,ke.totalStepCount)}/${ke.totalStepCount}`:"",On=ke.estimatedRemainingMs?` ~${xe(ke.estimatedRemainingMs)}`:"",Kt=Math.max(0,xt.length-1)+pt+ze;ht.textContent=`\u{1F9EA} #${ke.taskId}${Nn}${On}${Kt>0?` (+${Kt})`:""}`}else ze>0||pt>0?(M.classList.add("is-warn"),gt.className="live-dot is-warn",ht.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${ze+pt}`):(gt.className="live-dot",ht.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let _t=document.getElementById("pauseDispatchBtn");_t.textContent=m.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",_t.className=m.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Vt=m.scheduledTasks||[],at=Vt.filter(ke=>ke.hasOverlapWarning),zt=Vt.filter(ke=>ke.enabled).length;document.getElementById("menuScheduleMeta").textContent=at.length>0?`\u26A0 ${at.length} \u544A\u8B66`:zt>0?`${zt} \u542F\u7528`:"";let Mt=document.getElementById("toolsAlertBadge");at.length>0?(Mt.textContent=String(at.length),Mt.classList.remove("hidden")):Mt.classList.add("hidden");let Qt=m.archivedTaskCount??0;q.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${Qt})`,document.getElementById("menuArchiveMeta").textContent=`${Qt} \u6761`;let Rn=Fe(m.tags||[]),Dn=$.selectedTagId!==null?String($.selectedTagId):"";Z.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Rn.map(ke=>`<option value="${ke.tag.id}">${"\u3000".repeat(ke.depth)}${a(ke.tag.name)}</option>`)].join(""),Z.value=Dn;let Qe=0;$.timePreset!=="all"&&Qe++,$.filterTerminalOnly||Qe++,$.includeChildTags||Qe++,B.textContent=String(Qe),B.classList.toggle("hidden",Qe===0);let Fn=Qe>0||!!$.search.trim()||$.selectedTagId!==null;W.classList.toggle("hidden",!Fn);let Et=m.activeTotalTaskCount??m.tasks.length;O.textContent=m.tasks.length===Et?`\u5F53\u524D ${Et} \u6761`:`\u663E\u793A ${m.tasks.length} / ${Et} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),X(at),A.classList.contains("hidden")||Dt(A,t,ve),U.classList.contains("hidden")||Ft(U,t,ve)}function X(m){if(!t)return;let{snapshot:b}=t,d=[];b.mergeLockTaskId&&d.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${b.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${b.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let Y of m)d.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Y.lastTaskId||0}" title="${a(Y.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${a(Y.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Y.skippedCount} \u6B21\uFF09
        </button>
      `);let j=b.staleSessionTaskIds||[];if(j.length>0&&d.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${j[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${j.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${j.slice(0,3).join(", #")}${j.length>3?"\u2026":""}\uFF09
        </button>
      `),d.length===0){E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML=`
      <div class="alert-strip-items">${d.join("")}</div>
      ${m.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,E.querySelectorAll("[data-alert-unlock-lock]").forEach(Y=>{Y.onclick=()=>{let se=Number(Y.dataset.alertUnlockLock);(async()=>await Ue(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${se} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&ve.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),E.querySelectorAll("[data-alert-schedule-task]").forEach(Y=>{Y.onclick=()=>{let se=Number(Y.dataset.alertScheduleTask);se>0?ue(se,!1):t&&ce.open(t)}}),E.querySelectorAll("[data-alert-jump-task]").forEach(Y=>{Y.onclick=()=>{ue(Number(Y.dataset.alertJumpTask),!1)}});let de=E.querySelector("#alertOpenScheduleBtn");de&&(de.onclick=()=>{t&&ce.open(t)})}function re(){let m=new Map;return L.querySelectorAll("[data-col-scroll]").forEach(b=>{b.dataset.colScroll&&m.set(b.dataset.colScroll,b.scrollTop)}),{mainLeft:L.scrollLeft,mainTop:L.scrollTop,colScrolls:m}}function me(m){L.scrollLeft=m.mainLeft,L.scrollTop=m.mainTop,L.querySelectorAll("[data-col-scroll]").forEach(b=>{let d=b.dataset.colScroll;d&&m.colScrolls.has(d)&&(b.scrollTop=m.colScrolls.get(d))})}function ie(){if(!t)return;H(),r||(r=!0,o=t.snapshot.tasks.some(d=>d.status==="Failed"||d.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let m=re();i==="board"?(D.classList.remove("force-hidden"),Cn(L,D,t,{activeMobileTab:o,doneColumnCollapsed:c,cancelledExpanded:v},{onSelectTask:b=>{ue(b,!1)},onForceWake:b=>{(async()=>{try{await e.forceWake(b,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),P(`\u5DE5\u5355 #${b} \u5DF2\u5F3A\u5236\u5524\u9192`),await C(!1,!0)}catch(d){P(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${d.message}`)}})()},onApprovePlan:b=>{(async()=>{try{await e.approvePlan(b,!0),P(`\u5DE5\u5355 #${b} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await C(!1,!0)}catch(d){P(`\u6279\u51C6\u5931\u8D25\uFF1A${d.message}`)}})()},onRetryTask:b=>{(async()=>{try{await e.retryTask(b),P(`\u5DE5\u5355 #${b} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await C(!1,!0)}catch(d){P(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${d.message}`)}})()},onStartTaskNow:b=>{(async()=>{try{await e.startTaskNow(b),P(`\u5DE5\u5355 #${b} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await C(!1,!0)}catch(d){P(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${d.message}`)}})()},onArchiveTask:(b,d)=>{(async()=>{try{let j=await e.archiveTask(b,d);P(j.message||(d?`\u5DE5\u5355 #${b} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${b} \u5DF2\u53D6\u6D88\u5F52\u6863`)),d&&s===b&&J(),await C(!1,!0),pe.refreshIfOpen()}catch(j){P(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${j.message}`)}})()},onBulkArchiveDone:b=>{b.length&&(async()=>{P(`\u6B63\u5728\u5F52\u6863 ${b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let d=await e.archiveTasksBatch(b,!0);s!==null&&b.includes(s)&&J(),P(d.message||`\u5DF2\u5F52\u6863 ${d.archivedTaskCount??b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await C(!1,!0),pe.refreshIfOpen()}catch(d){P(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${d.message}`)}})()},onMobileTabChange:b=>{o=b,ie()},onToggleDoneCollapsed:()=>{c=!c,ie()},onToggleCancelledExpanded:()=>{v=!v,ie()}}),me(m)):i==="tree"?(D.classList.add("force-hidden"),jt(L,t,b=>{ue(b,!1)},b=>{t&&te.openCreate(t,b)}),me(m)):(D.classList.add("force-hidden"),n?An(L,n,t.snapshot.tags||[],{onSelectTask:b=>{ue(b,!1)},includeArchived:k,onToggleIncludeArchived:()=>{k=!k,C(!1,!0)}}):(L.className="tree-page",L.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),St(),R.refresh(t),K.refresh(t),ce.refresh(t)}async function ue(m,b){try{s=m;let d=await e.getTask(m),j=new Map((t?.snapshot.tasks||[]).map(se=>[se.id,se])),de=t?.mergeQueue?.active??null,Y=t?.mergeQueue?.queued?.find(se=>se.taskId===m);mn(d,e,{onRefresh:()=>C(!0,!0),onSelectTask:se=>{ue(se,!1)},onEditTask:(se,fe)=>{t&&te.openEdit(t,se,fe)},onCreateSubtask:se=>{t&&te.openCreate(t,se)},onOpenDocument:se=>{ne.openDocument(se)},onOpenTaskLogs:se=>{ee.openLiveLogs(se)},onOpenTestLogFile:se=>{let fe=se.startsWith("run-")?`${se}.log`:`run-${se}.log`;ee.openLogFile("test",fe)},onCloseDrawer:J},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:j,activeMerge:de,mergeQueueEntry:Y}),St()}catch(d){b||P(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${d.message}`)}}async function C(m=!1,b=!1){if(!f){f=!0;try{let d=Lt($,!1),j=await e.getSnapshot(d),de=we(j),Y=b||!t||de!==I;t=j,I=de;let se=!1;if(i==="timeline"){let fe=Lt($,k),be=await e.getTimeline(fe),he=JSON.stringify(be);se=b||!n||he!==u,n=be,u=he}Y||se?ie():H(),s!==null&&await ue(s,!0)}catch(d){let j=d.message||String(d);t?m||P(`\u5237\u65B0\u5931\u8D25\uFF1A${j}`):V("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",j)}finally{f=!1}}}let z=(m,b,d)=>{let j=m.classList.contains("hidden");if(S(m),!j){m.classList.add("hidden");return}d&&d(),m.classList.remove("hidden"),In(m,b)};M.onclick=m=>{m.stopPropagation(),z(A,M,()=>{t&&Dt(A,t,ve)})},l.onclick=m=>{m.stopPropagation(),z(U,l,()=>{t&&Ft(U,t,ve)})},p.onclick=m=>{m.stopPropagation(),z(F,p)},T.onclick=m=>{m.stopPropagation(),z(h,T)},document.addEventListener("click",m=>{let b=m.target;!A.contains(b)&&!U.contains(b)&&!F.contains(b)&&!h.contains(b)&&S()}),document.getElementById("refreshBtn").onclick=()=>{C(!1,!0)},document.getElementById("createBtn").onclick=()=>{S(),t&&te.openCreate(t,null)},q.onclick=()=>{S(),pe.open()},document.getElementById("menuArchiveBtn").onclick=()=>{S(),pe.open()},document.getElementById("menuPerfPlanBtn").onclick=()=>{S(),oe()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{S(),ye()},document.getElementById("menuScheduleBtn").onclick=()=>{S(),t&&ce.open(t)},document.getElementById("menuTagBtn").onclick=()=>{S(),t&&R.open(t)},document.getElementById("menuMaintBtn").onclick=()=>{S(),t&&K.open(t)},document.getElementById("menuLogsBtn").onclick=()=>{S(),ee.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{S(),document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",m=>{m.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",m=>{m.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let m=document.getElementById("confirmFastForwardBtn"),b=document.getElementById("fastForwardCleanUntracked").checked;m.disabled=!0,m.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(b).then(d=>(document.getElementById("fastForwardModal").classList.add("hidden"),P(d.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),C(!1,!0))).catch(d=>{P(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{m.disabled=!1,m.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=J,document.getElementById("detailDrawer").addEventListener("click",m=>{m.target===document.getElementById("detailDrawer")&&J()});let Se=m=>{i!==m&&(i=m,ie(),m==="timeline"&&C(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Se("board"),document.getElementById("viewTreeBtn").onclick=()=>Se("tree"),document.getElementById("viewTimelineBtn").onclick=()=>Se("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let m=!t.snapshot.dispatchPaused;ve.onUpdateRuntime(m).then(()=>{P(m?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},N.onchange=()=>{$.timePreset=N.value,_.classList.toggle("hidden",$.timePreset!=="custom"),C(!1,!0)},G.onchange=()=>{$.customFrom=G.value,C(!1,!0)},le.onchange=()=>{$.customTo=le.value,C(!1,!0)},ge.onchange=()=>{$.filterTerminalOnly=ge.checked,C(!1,!0)},Z.onchange=()=>{$.selectedTagId=Z.value?Number(Z.value):null,C(!1,!0)},ae.onchange=()=>{$.includeChildTags=ae.checked,C(!1,!0)},w.oninput=()=>{$.search=w.value,window.clearTimeout(g),g=window.setTimeout(()=>{C(!0,!0)},250)},W.onclick=()=>{$.timePreset="all",$.customFrom="",$.customTo="",$.filterTerminalOnly=!0,$.search="",$.selectedTagId=null,$.includeChildTags=!0,N.value="all",_.classList.add("hidden"),G.value="",le.value="",ge.checked=!0,Z.value="",ae.checked=!0,w.value="",C(!1,!0)},document.getElementById("attachForm").addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let b=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),P(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${b.id}`),await C(!1,!0)}catch(b){P(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${b.message}`)}})()}),window.addEventListener("keydown",m=>{let b=m.target?.tagName,d=b==="INPUT"||b==="TEXTAREA"||b==="SELECT";if(m.key==="Escape"){S();for(let j of["taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let de=document.getElementById(j);if(de&&!de.classList.contains("hidden")){de.classList.add("hidden");return}}if(s!==null){J();return}pe.isOpen()&&pe.close();return}d||m.ctrlKey||m.metaKey||m.altKey||(m.key==="/"?(m.preventDefault(),w.focus(),w.select()):m.key==="1"?Se("board"):m.key==="2"?Se("tree"):m.key==="3"&&Se("timeline"))}),window.addEventListener("error",m=>{V("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",m.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",m=>{let b=m.reason instanceof Error?m.reason.message:String(m.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");V("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",b)}),(async()=>{try{await e.connect(m=>{t=m,I=we(m),ie()},()=>{C(!0,!1)},m=>{let b=document.getElementById("bootSubText");b&&!t&&(b.textContent=m)}),t||await C(!1,!0)}catch(m){V("\u8FDE\u63A5 AgentBoard \u5931\u8D25",m.message||String(m))}})()}function st(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function Q(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var It=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return Q(`/api/board${st(t)}`)}listArchivedTasks(t){return Q(`/api/tasks/archived${st(t)}`)}getTask(t){return Q(`/api/tasks/${t}`)}createTask(t){return Q("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return Q(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return Q("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return Q(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return Q(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return Q(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return Q(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return Q(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return Q(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return Q(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return Q(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return Q(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return Q("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return Q(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return Q(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return Q(`/api/analytics/timeline${st(t)}`)}inspectCommits(t){return Q(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return Q(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return Q(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return Q(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return Q(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return Q(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return Q(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return Q(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=s||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return Q(`/api/logs${st(t)}`)}listLogFiles(t="all"){return Q(`/api/logs/files${st({kind:t})}`)}readLogFileTail(t,n,s=400){return Q(`/api/logs/files/content${st({kind:t,file:n,tailLines:s})}`)}createTag(t){return Q("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return Q(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return Q(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,s,i){return Q("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return Q(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,o){return Q("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return Q("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return Q("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return Q("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return Q("/api/performance-plans")}setPerformancePlanEnabled(t){return Q("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return Q("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return Q(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return Q(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return Q("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return Q(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return Q(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return Q("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return Q("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return Q(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return Q(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return Q(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return Q(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return Q(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return Q("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return Q("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return Q(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return Q(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}};Hn(new It);})();
