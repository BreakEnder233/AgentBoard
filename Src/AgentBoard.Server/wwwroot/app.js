(()=>{function Ne(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(s)return s;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var Ut=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],ke={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ye={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},ln={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Oe(e){return e?e.slice(0,10):""}function we(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Pt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${s}:${i}`}function jt(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${o}:${r}`}function Be(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Ee(e){return e==null||!Number.isFinite(e)?"":Be(Math.max(0,e)/1e3)}function xt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Be(t)}`}var rn=4500,Xn=1e4;function es(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function k(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??es(e),i=t?.durationMs??(s?Xn:rn);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??rn)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s),n.innerHTML=`<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let l=n.querySelector(".toast-close-btn");l&&(l.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function De(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){k(e);return}navigator.clipboard.writeText(e).then(()=>k(`${t}\uFF1A${e}`)).catch(()=>k(e))}function We(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,f=t.get(l)||[];f.push(r),t.set(l,f)}for(let r of t.values())r.sort((l,f)=>l.sortOrder-f.sortOrder||l.id-f.id);let s=[],i=new Set,o=(r,l,f)=>{let $=t.get(r)||[];for(let v of $){if(i.has(v.id))continue;i.add(v.id);let m=f?`${f} / ${v.name}`:v.name;s.push({tag:v,depth:l,fullPath:m}),o(v.id,l+1,m)}};return o(null,0,""),s}function _t(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date;if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function qe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let s=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),r=document.getElementById("confirmModalOkBtn"),l=document.getElementById("confirmModalCancelBtn"),f=document.getElementById("confirmModalCloseBtn");return!s||!i||!o||!r||!l||!f?Promise.resolve(!1):(i.textContent=t,o.textContent=e,r.textContent=n,s.classList.remove("hidden"),new Promise($=>{let v=!1,m=d=>{v||(v=!0,s.classList.add("hidden"),r.onclick=null,l.onclick=null,f.onclick=null,s.onclick=null,window.removeEventListener("keydown",M,!0),$(d))},M=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),m(!1))};r.onclick=()=>m(!0),l.onclick=()=>m(!1),f.onclick=()=>m(!1),s.onclick=d=>{d.target===s&&m(!1)},window.addEventListener("keydown",M,!0),r.focus()}))}function dt(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var Qe=40;function dn(e,t){let n=document.getElementById("archiveDrawer"),s=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),o=document.getElementById("archiveSummaryText"),r=document.getElementById("archiveListContainer"),l=document.getElementById("archivePrevBtn"),f=document.getElementById("archiveNextBtn"),$=document.getElementById("archivePageInfo"),v=0,m=0,M="",d,b=!1,x=()=>!n.classList.contains("hidden");async function h(){if(!b){b=!0,r.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let S=await e.listArchivedTasks({search:M.trim()||void 0,limit:Qe,offset:v});m=S.totalCount,s.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${m} \u6761\uFF09`,E(S.tasks)}catch(S){r.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${a(S.message)}</div>`}finally{b=!1}}}function E(S){let P=m===0?0:v+1,B=Math.min(m,v+S.length);o.textContent=m>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${P}\u2013${B} \u6761\uFF0C\u5171 ${m} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:M.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let N=Math.max(1,Math.ceil(m/Qe)),R=Math.floor(v/Qe)+1;if($.textContent=`\u7B2C ${R} / ${N} \u9875`,l.disabled=v<=0,f.disabled=v+Qe>=m,S.length===0){r.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}r.innerHTML=S.map(p=>`
      <div class="archive-row" data-archive-open="${p.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${p.id}</span>
            <span class="status-badge st-${a(p.status)}">${a(ke[p.status]||p.status)}</span>
            <span class="archive-row-title" title="${a(p.title)}">${a(p.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${a(we(p.archivedAtUtc||p.updatedAtUtc))}</span>
            ${p.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(p.mergedCommitHash))}</span>`:""}
            ${p.deliveredBranchHash&&!p.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(p.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${p.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),r.querySelectorAll("[data-archive-open]").forEach(p=>{p.onclick=()=>t.onSelectTask(Number(p.dataset.archiveOpen))}),r.querySelectorAll("[data-unarchive-id]").forEach(p=>{p.onclick=C=>{C.stopPropagation();let c=Number(p.dataset.unarchiveId);(async()=>{try{let g=await e.archiveTask(c,!1,!1);k(g.message||`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`),await h(),await t.onBoardChanged()}catch(g){k(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${g.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{h()},n.addEventListener("click",S=>{S.target===n&&n.classList.add("hidden")}),l.onclick=()=>{v<=0||(v=Math.max(0,v-Qe),h())},f.onclick=()=>{v+Qe>=m||(v+=Qe,h())},i.oninput=()=>{M=i.value,v=0,window.clearTimeout(d),d=window.setTimeout(()=>{h()},260)},{open:()=>{v=0,n.classList.remove("hidden"),h()},close:()=>{n.classList.add("hidden")},isOpen:x,refreshIfOpen:()=>{x()&&h()}}}function cn(e,t){return t.priority-e.priority||e.id-t.id}function St(e,t){if(e.length<=1)return{nodes:e.map(p=>({task:p,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(p.dependencyIds||[]).filter(C=>C!==p.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(p=>p.id)),s=new Map(e.map(p=>[p.id,p])),i=new Map,o=new Map,r=new Map,l=new Map,f=new Map;for(let p of e)i.set(p.id,[]),o.set(p.id,[]),r.set(p.id,[]),l.set(p.id,0),f.set(p.id,[]);let $=new Map,v=(p,C)=>{let c=$.get(p);if(c)return c;if(C.has(p))return new Set;C.add(p);let g=new Set,T=t?.get(p);if(T)for(let F of T.dependencyIds||[])if(n.has(F))g.add(F);else for(let j of v(F,C))g.add(j);return C.delete(p),$.set(p,g),g},m=!1;for(let p of e){let C=new Set,c=i.get(p.id),g=o.get(p.id),T=r.get(p.id);for(let F of p.dependencyIds||[])if(F!==p.id){if(n.has(F))c.includes(F)||c.push(F),C.add(F);else if(T.includes(F)||T.push(F),t){let j=v(F,new Set);for(let Z of j)Z!==p.id&&!c.includes(Z)&&!g.includes(Z)&&(g.push(Z),C.add(Z))}}for(let F of C)m=!0,f.get(F).push(p.id),l.set(p.id,(l.get(p.id)||0)+1)}let M=new Map,d=[];for(let p of e)M.set(p.id,0),(l.get(p.id)||0)===0&&d.push(p);let b=()=>{d.sort((p,C)=>(M.get(p.id)||0)-(M.get(C.id)||0)||cn(p,C))};b();let x=[];for(;d.length>0;){let p=d.shift();x.push(p.id);let C=M.get(p.id)||0,c=!1;for(let g of f.get(p.id)||[]){let T=Math.max(M.get(g)||0,C+1);M.set(g,T);let F=(l.get(g)||0)-1;l.set(g,F),F===0&&(d.push(s.get(g)),c=!0)}c&&b()}let h=new Set(x),E=x.reduce((p,C)=>Math.max(p,M.get(C)||0),0),S=e.filter(p=>!h.has(p.id)),P=S.length>0;P&&S.sort((p,C)=>(l.get(p.id)||0)-(l.get(C.id)||0)||cn(p,C));let B=[];for(let p of x)B.push({task:s.get(p),waveIndex:M.get(p)||0,inSiblingDeps:i.get(p)||[],indirectSiblingDeps:o.get(p)||[],externalDeps:r.get(p)||[],inCycle:!1});let N=x.length>0?E+1:0;for(let p of S)B.push({task:p,waveIndex:N,inSiblingDeps:i.get(p.id)||[],indirectSiblingDeps:o.get(p.id)||[],externalDeps:r.get(p.id)||[],inCycle:!0});let R=B.length>0?Math.max(...B.map(p=>p.waveIndex))+1:0;return{nodes:B,waveCount:R,hasInternalDeps:m,hasCycle:P}}var ts=25*1024*1024;function ct(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function pn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function un(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ns(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${s}${i}`,{type:e.type||"application/octet-stream"})}function ns(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Xe(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(un(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(un(s))}return t}function ss(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function ut(e,t,n){let s=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){k(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){k(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>ts){k(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),o++}return s}function zt(e,t,n){if(!e||e.length===0)return"";let s=e.filter($=>$.isImage),i=e.filter($=>!$.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map($=>{let v=t.getCachedAttachmentPreviewUrl($),m=v?`src="${a(v)}"`:"";return`
            <div class="att-img-card" data-att-id="${a($.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a($.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${a($.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a($.id)}" ${m} alt="${a($.fileName)}" loading="lazy" />
                ${v?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a($.fileName)} (${ct($.sizeBytes)})">${a($.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a($.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a($.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a($.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",f=i.length>0?`
      <div class="att-file-list">
        ${i.map($=>`
          <div class="att-file-row" data-att-id="${a($.id)}">
            <span class="att-file-icon">${pn($)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a($.fileName)}">${a($.fileName)}</span>
              <span class="att-size">${ct($.sizeBytes)} \xB7 ${a($.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a($.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${a($.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a($.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${f}</div>`}function It(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${pn(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${ct(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${i}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${ct(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function as(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=s.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(f=>{i.src=f,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let f=i.parentElement?.querySelector(".att-img-loading");f&&(f.textContent="\u9884\u89C8\u5931\u8D25")}))})}function et(e,t,n,s){let i=new Map(t.map(o=>[o.id,o]));as(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?mt(l,n):n.downloadAttachment(l).catch(f=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${f.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&De(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(f=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${f.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(f=>k(`\u5220\u9664\u5931\u8D25\uFF1A${f.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(f=>k(`\u79FB\u9664\u5931\u8D25\uFF1A${f.message}`))}})}var mn=!1;function mt(e,t){let n=document.getElementById("imageLightbox"),s=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),r=document.getElementById("lightboxCopyPathBtn"),l=document.getElementById("lightboxDownloadBtn"),f=document.getElementById("closeLightboxBtn");if(!n||!s||!i||!o)return;i.textContent=`${e.fileName} (${ct(e.sizeBytes)})`,o.textContent=e.storagePath,s.alt=e.fileName;let $=t.getCachedAttachmentPreviewUrl(e);$?s.src=$:(s.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{s.src=m}).catch(m=>{k(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${m.message}`)}));let v=()=>{n.classList.add("hidden")};f&&(f.onclick=v),n.onclick=m=>{m.target===n&&v()},r&&(r.onclick=()=>De(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),l&&(l.onclick=()=>{t.downloadAttachment(e).catch(m=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${m.message}`))}),mn||(mn=!0,window.addEventListener("keydown",m=>{m.key==="Escape"&&!n.classList.contains("hidden")&&v()})),n.classList.remove("hidden")}function _e(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=ss(s.dataTransfer);i.length>0&&t(i)}}function tt(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function nt(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),f=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",$=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a($)} \xB7 ${n}%</span>
        ${f}
      </span>
    `;if(t==="detail"){let v=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&v.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&v.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&v.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(l)}">
        <div class="subtask-progress-head">
          <span>${v.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${a($)} ${f}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function gn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function hn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function fn(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function vn(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,o=1/n*100,l=t.find($=>$.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let $=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),v=Math.min(.95,Math.max(.08,$/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*v))),basePct:i,spanPct:o,currentStepEstMs:l}}let f=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function pt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Be(Math.max(0,(s-n)/1e3))}function os(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${Ee(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ee(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(i)}</span>`}).join("")}
    </div>
  `}function Mt(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),o=Array.from({length:s},(v,m)=>`<span class="merge-stage-seg ${m+1<i?"is-done":m+1===i?"is-active":""}"></span>`).join(""),r=pt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ee(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${a(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",$=n&&n.status==="Running"?gt(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${a(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(r)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${f}
      </div>
      ${$}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Ee(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function gt(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=fn(e);if(e.status==="Running"){let o=vn(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),f=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",v=e.plannedSteps?.find(h=>h.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,m=e.startedAtUtc||"",M=e.estimatedTotalMs||0,d=pt(m),b=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ee(e.estimatedRemainingMs)}`:"",x=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${i} ${f}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||v}`)}">
        <div class="test-progress-head">
          <span>${a(i)} \xB7 <strong>${a(v)}</strong> (${a(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(m)}"
            data-live-est-ms="${M>0?M:""}">${a(d)}${a(b)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${x}"
            style="width:${o.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||m)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?os(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Ee(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${a(i)}\u6392\u961F <strong>${a(o)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=pt(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function yn(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,f)=>`<span class="merge-stage-seg ${f+1<s?"is-done":f+1===s?"is-active":""}"></span>`).join(""),o=pt(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ee(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Ee(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function bn(e){if(!e)return"";let t=fn(e),n=vn(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=pt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,$=f?`
      <div class="test-step-list">
        ${f.map(m=>{let M=m.status==="Succeeded"?"is-pass":m.status==="Running"?"is-run":m.status==="Failed"?"is-fail":"is-pending",d=m.status==="Succeeded"?"\u2713":m.status==="Running"?"\u27F3":m.status==="Failed"?"\u2715":"\u25CB",b="";if(m.actualDurationMs)b=`${(m.actualDurationMs/1e3).toFixed(1)}s${m.exitCode!==null&&m.exitCode!==void 0&&m.exitCode!==0?` \xB7 exit=${m.exitCode}`:""}`;else if(m.status==="Running"){let x=m.estimatedDurationMs?` / \u9884\u8BA1 ~${Ee(m.estimatedDurationMs)}`:"";b=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(x)}">\u8FDB\u884C\u4E2D${a(x)}</span>`}else m.estimatedDurationMs?b=`\u9884\u8BA1 ~${Ee(m.estimatedDurationMs)}`:b=m.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${M}" title="${a(m.command)}">
              <span>${d} [${m.index}] <strong>${a(m.shortLabel)}</strong> <span class="text-faint mono">${a(m.command)}</span></span>
              <span class="test-progress-meta">${b}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((m,M)=>`
            <div class="test-step-item ${m.succeeded?"is-pass":"is-fail"}">
              <span>${m.succeeded?"\u2713":"\u2715"} [${M+1}] ${a(m.command)}</span>
              <span class="test-progress-meta">exit=${m.exitCode} \xB7 ${(m.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",v=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Ee(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Ee(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}\u8FDB\u5EA6\uFF08${a(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${o?` \xB7 ${a(o)}`:""}${a(v)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${a(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${a(e.filter)}</code>`:""}${s>0?` \xB7 \u6B65\u9AA4 ${i}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${l}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${a(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(e.logFilePath)}">\u65E5\u5FD7\uFF1A${a(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${a(e.runId)}">\u{1F4CB} \u67E5\u770B\u6D4B\u8BD5\u65E5\u5FD7</button>
          </div>
        `:""}
        ${$}
      </div>
    </div>
  `}var Vt=null,$n=new Map,Bt=new Set,Et=new Map,ze=0;function Tn(){Vt=null,ze=0}function wn(e,t,n,s){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),f=document.getElementById("detailId");f.textContent=`#${r.id}`,f.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,f.onclick=()=>De(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let $=document.getElementById("detailStatus");if($.textContent=ke[r.status]||r.status,$.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(Vt===r.id&&!!l.querySelector("#detailSlotTop"))){Vt=r.id,l.innerHTML=`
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
    `;let b=$n.get(r.id);if(b){let x=document.getElementById("commitInspectArea");x&&(x.innerHTML=xn(b))}is(r.id,t,n)}let m=l.scrollTop,M=document.getElementById("detailMsgList"),d=M.scrollTop;Pn(e,t,n,s,o),l.scrollTop=m,M.scrollTop=d,document.getElementById("detailDrawer").classList.remove("hidden")}function Pn(e,t,n,s,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:f,mergeWaiterConnected:$,pendingMergeRetry:v,isStaleSession:m,sessionActivity:M}=e,d=o.task,b=[];if(["Done","Cancelled"].includes(d.status)||b.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&b.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Queued"){let w=(o.prerequisites||[]).filter(me=>me.status!=="Done"&&me.status!=="Cancelled"),Y=w.length>0,V=Y?`\u524D\u7F6E\u4F9D\u8D56 ${w.map(me=>`#${me.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";b.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Y?"disabled":""} title="${a(V)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}d.status==="Waiting"&&b.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&b.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&b.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&b.push(`<button type="button" class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&b.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let x=d.executionMode!=="ExternalSession"&&["Running","Planning"].includes(d.status)&&!d.sessionId,h=r==="NotFound";d.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(d.status)&&(m||x||h)&&b.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(d.status==="Failed"||d.status==="Cancelled")&&b.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),b.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let S=(o.subtasks?.length||0)>0;d.isArchived?(b.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),S&&b.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(b.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),S&&b.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let P=[];d.isArchived&&P.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${we(d.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),v&&P.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let B=s.schedules.filter(w=>w.hasOverlapWarning&&w.lastTaskId===d.id);for(let w of B)P.push(`<div class="banner banner-err">\u26A0 ${a(w.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${w.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);x?P.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):h?P.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):m&&P.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!f&&P.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let N=s.activeMerge&&s.activeMerge.taskId===d.id?s.activeMerge:null,R=d.status==="MergeQueued"||N?yn(N,s.mergeQueueEntry):"",p=bn(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${b.join("")}</div>
    ${P.join("")}
    ${R}
    ${p}
  `;let C=o.tags?.length?o.tags.map(w=>`<span class="tag tag-custom" style="border-color:${a(w.color)};color:${a(w.color)};">${a(w.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',c=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${a(ke[o.parentTask.status]||o.parentTask.status)}] ${a(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',g=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(w=>`#${w}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${a(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${a(xt(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${f?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${a(d.waitReason)}`:""}
      </div>
    `:"",T=d.scheduledTaskId?s.schedules.find(w=>w.id===d.scheduledTaskId):null,F=d.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${a(T?`${T.name} (#${T.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span>
        ${d.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${a(d.scheduledIssueKey)}</span>`:""}
        ${cs(T)}
      </div>
    `:"",j=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${$?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",Z=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),le=Z.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${Z.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${Z.map(w=>`<code>${a(w)}</code>`).join("\u3001")}</div>`:"",ce=rs(o.stageSpans||[]),G=o.attachments||[],ee=o.workspaceFiles||[],I=o.storageDirPath||"",W=!["Done","Cancelled"].includes(d.status)&&!d.isArchived,L=d.walkthroughDocPath?ee.find(w=>w.relativePath.toLowerCase()===d.walkthroughDocPath.toLowerCase()):ee.find(w=>w.role==="walkthrough"),U=d.planDocPath?ee.find(w=>w.relativePath.toLowerCase()===d.planDocPath.toLowerCase()):ee.find(w=>w.role==="plan"),A=d.requireWalkthrough||L?`
      <div class="section">
        <div class="wt-banner-card ${L?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${L?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${L?`${a(L.relativePath)} \xB7 ${(L.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${a(we(L.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${L?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${W?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${L?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",te=ee.filter(w=>!w.isImage),oe=te.length>0?`
      <div class="ws-file-list">
        ${te.map(w=>{let Y=w.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':w.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':w.isMarkdown?'<span class="tag">MD</span>':w.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',V=w.sizeBytes<1024?`${w.sizeBytes} B`:`${(w.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(w.relativePath)}" data-ws-istext="${w.isText?"1":"0"}" title="${a(w.storagePath)}">
                ${Y}
                <span class="ws-file-path">${a(w.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${V}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${w.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(w.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${w.isText&&W?`<button type="button" class="btn btn-xs" data-ws-edit="${a(w.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(w.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${W?`<button type="button" class="btn btn-xs" data-ws-delete="${a(w.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",D=G.filter(w=>w.isImage),z=ee.filter(w=>w.isImage&&!D.some(Y=>Y.id===w.attachmentId)),se=G.filter(w=>!w.isImage&&!ee.some(Y=>Y.attachmentId===w.id)),ae=[...D,...se],de=ae.length>0?zt(ae,t,{canDelete:W}):"",ge=z.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${z.map(w=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(w.relativePath)}" title="${a(w.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${a(w.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(w.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(w.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(w.relativePath)}">\u2B07</button>
              ${W?`<button type="button" class="btn btn-xs" data-ws-delete="${a(w.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",$e=Math.max(ee.length,G.length),Pe=$e===0?`<div class="text-muted" style="font-size:12px;">${W?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${A}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${a(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${$e}\uFF09</h3>
        <div class="action-bar">
          ${U?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${W?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${I?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(I)}">\u{1F4C1} ${a(I)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${oe}
      <div id="detailTaskAttGallery">${de}</div>
      ${ge}
      ${Pe}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${C}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${c}</div>
        ${F}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority} \xB7 ${d.requireWalkthrough?"\u5F3A\u5236 Walkthrough":"Walkthrough \u53EF\u9009"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${a(d.adapterName)} / <strong>${a(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${a(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${j}
        ${g}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${a(d.sessionTitle||"-")}${r?` [${a(r)}]`:""}${ds(M)}<br/>
          ${M?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${a(we(M.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${a(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${le}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${a(d.branchName||"-")}<br/>${a(d.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${d.mergedCommitHash?`\u4E3B\u5E72\uFF1A${a(d.mergedCommitHash)}`:d.deliveredBranchHash?`\u5206\u652F\uFF1A${a(d.deliveredBranchHash)}`:"-"}
        </div>
        ${d.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${a(d.planSummary)}${d.planDocPath?`
${a(d.planDocPath)}`:""}</div>`:""}
        ${d.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(d.walkthroughDocPath)}</div>`:""}
        ${d.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${a(d.completionSummary)}</div>`:""}
        ${d.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${a(d.lastError)}</div>`:""}
      </div>
    </div>
    ${ce}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(w=>!w.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let ie=document.getElementById("detailMsgList"),fe=[];ie.innerHTML=(o.messages||[]).length>0?o.messages.map(w=>{let Y=w.senderRole==="User"?"\u7528\u6237":w.fromTaskId?`\u5DE5\u5355 #${w.fromTaskId}`:w.senderRole,V=w.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':w.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',me=w.attachments||[];me.length>0&&fe.push(...me);let xe=me.length>0?`<div class="msg-attachments">${zt(me,t,{canDelete:!1,compact:!0})}</div>`:"",Te=w.content?`<div class="msg-body">${a(w.content)}</div>`:me.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${w.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(Y)}</strong> \xB7 <span class="tag">${a(ln[w.kind]||w.kind)}</span> ${V}</span>
              <span class="text-muted">${we(w.createdAtUtc)}</span>
            </div>
            ${Te}
            ${xe}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',fe.length>0&&et(ie,fe,t);let be=new Map(s.allTasksById);for(let w of o.subtasks||[])be.set(w.id,w);let Q=(o.subtasks||[]).filter(w=>!w.isArchived),H=(o.subtasks||[]).filter(w=>w.isArchived),ne=o.subtaskProgress||tt(o.subtasks||[]),re=nt(ne,"detail"),pe=w=>{if(w.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Y=St(w,be),V=Y.hasInternalDeps&&Y.waveCount>1,me=new Map;for(let u of Y.nodes)me.set(u.waveIndex,(me.get(u.waveIndex)||0)+1);let xe=-1,Te=[];Y.hasCycle&&Te.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let u of Y.nodes){if(V&&u.waveIndex!==xe){xe=u.waveIndex;let X=me.get(u.waveIndex)||1,Me=u.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${u.waveIndex+1} \u6279${X>1?` \xB7 \u53EF\u5E76\u884C \xD7${X}`:""}`;Te.push(`<div class="wave-group-head"><span class="wave-pill">${a(Me)}</span></div>`)}let y=u.task,_=[...u.inSiblingDeps.map(X=>kn(X,be,!1)),...u.externalDeps.map(X=>kn(X,be,!0))].join("");Te.push(`
        <div class="subtask-row" data-jump-task="${y.id}">
          <span class="task-key task-key-sm">#${y.id}</span>
          <span class="status-badge st-${a(y.status)}">${a(ke[y.status]||y.status)}</span>
          <span style="flex:1;min-width:120px;">${a(y.title)}</span>
          ${_}
          ${y.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(y.mergedCommitHash))}</span>`:""}
          ${!y.mergedCommitHash&&y.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(y.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Te.join("")},ue=Bt.has(d.id),he=H.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${H.length})</span>
        <span>${ue?"\u25BE":"\u25B8"}</span>
      </button>
      ${ue?`<div class="stack-sm">${pe(H)}</div>`:""}
    `:"",O=o.prerequisites.length?o.prerequisites.map(w=>`
        <div class="subtask-row" data-jump-task="${w.taskId}">
          <span class="task-key task-key-sm">#${w.taskId}</span>
          <span class="status-badge st-${a(w.status)}">${a(ke[w.status]||w.status)}</span>
          <span>${a(w.title)}</span>
          ${w.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(w.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',J=o.dependents.length?o.dependents.map(w=>`<button type="button" class="link-chip" data-jump-task="${w.id}">#${w.id} ${a(w.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Q.length}${H.length>0?` \xB7 \u5DF2\u5F52\u6863 ${H.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${re}
      <div class="stack-sm">${pe(Q)}</div>
      ${he}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${O}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${J}</div>
    </div>
  `;let Le=d.status!=="Done"&&d.status!=="Cancelled",Re=document.getElementById("detailSlotCancel");Le&&!Re.querySelector("#actCancel")?Re.innerHTML=`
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
    `:Le||(Re.innerHTML="");let Je=o.events.slice().reverse().map(w=>`
    <div class="event-item">
      <div class="event-time">${we(w.createdAtUtc)} \xB7 ${a(w.kind)}</div>
      <div>${a(w.message)}</div>
      ${w.detail?`<pre class="event-detail">${a(w.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${Je}</div>
    </div>
  `,ls(d,i,t,n,e,s)}function kn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${ke[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function rs(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),f=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(f-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let f=l/s*100,$=Ye[r.status]||"#64748b",v=`${ke[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Be(l)}`;return`<div style="width:${f.toFixed(2)}%;background:${$};height:100%;" title="${a(v)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ye[r.status]||"#64748b"};margin-right:5px;"></i>${a(ke[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${we(r.startedAtUtc)} \u2192 ${r.endedAtUtc?we(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Be(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Be(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function xn(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${a(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(s.shortHash)}</span>
          <span>${a(s.subject)}</span>
          <span class="text-muted">${a(s.author)} \xB7 ${we(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${a(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function is(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let x=document.getElementById("commitInspectArea");x.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let h=await t.inspectCommits(e);$n.set(e,h),x.innerHTML=xn(h)}catch(h){x.innerHTML=`<div class="banner banner-err">${a(h.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),f=document.getElementById("msgAddImgBtn"),$=document.getElementById("msgAddFileBtn"),v=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),M=()=>Et.get(e)||[],d=()=>{if(!r)return;let x=M();r.classList.toggle("hidden",x.length===0&&ze===0);let h=ze>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${ze} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=It(x,t)+h,et(r,x,t,{onRemovePending:async E=>{let S=M().filter(P=>P.id!==E.id);Et.set(e,S),d(),await t.deleteAttachment(E.id).catch(()=>{})}})},b=async x=>{if(x.length!==0){ze+=x.length,d();try{let h=M(),E=await ut(x,t,{maxCount:10,currentCount:h.length});E.length>0&&(Et.set(e,[...h,...E]),k(`\u5DF2\u9644\u52A0 ${E.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(h){k(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${h.message}`)}finally{ze=Math.max(0,ze-x.length),d()}}};d(),f&&v&&(f.onclick=()=>{v.value="",v.click()},v.onchange=()=>{let x=v.files?Array.from(v.files):[];x.length>0&&b(x)}),$&&m&&($.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let x=m.files?Array.from(m.files):[];x.length>0&&b(x)}),o&&_e(o,x=>{b(x)}),l&&l.addEventListener("paste",x=>{let h=Xe(x.clipboardData);h.length>0&&(x.preventDefault(),b(h))}),i&&(i.onsubmit=x=>{x.preventDefault(),(async()=>{try{if(ze>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let h=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),S=E.value.trim(),P=M();if(!S&&P.length===0){k("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,S,h,P.map(B=>B.id)),E.value="",Et.delete(e),d(),k(P.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${P.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(h){k(`\u53D1\u9001\u5931\u8D25\uFF1A${h.message}`)}})()})}function ls(e,t,n,s,i,o){let r=(c,g)=>{let T=document.getElementById(c);T&&(T.onclick=()=>{g().catch(F=>k(F.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let f=document.getElementById("detailTaskAttSection"),$=document.getElementById("detailTaskAttGallery"),v=i.detail.attachments||[];$&&v.length>0&&et($,v,n,{onDelete:async c=>{await n.deleteAttachment(c.id),k(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${c.fileName}`),await s.onRefresh()}});let M=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,d=i.detail.workspaceFiles||[],b=e.walkthroughDocPath?d.find(c=>c.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):d.find(c=>c.role==="walkthrough"),x=e.planDocPath?d.find(c=>c.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):d.find(c=>c.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(c=>{c.onclick=()=>{let g=c.dataset.openTestLog;g&&s.onOpenTestLogFile(g)}});let h=document.getElementById("detailOpenTaskLogsBtn");h&&(h.onclick=()=>s.onOpenTaskLogs(e.id));let E=document.getElementById("detailCopyStorageDirBtn");E&&i.detail.storageDirPath&&(E.onclick=()=>De(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let S=document.getElementById("detailReadWalkthroughBtn");S&&b&&(S.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let P=document.getElementById("detailEditWalkthroughBtn");P&&(P.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let B=document.getElementById("detailReadPlanBtn");B&&x&&(B.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let N=document.getElementById("detailNewDocBtn");if(N&&(N.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),f&&(f.querySelectorAll("[data-ws-open]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsOpen||"",T=c.dataset.wsIstext==="1";g&&(T?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:g,mode:"preview",readOnly:!M,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,g).catch(F=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${F.message}`)))}}),f.querySelectorAll("[data-ws-preview]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsPreview||"";g&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:g,mode:"preview",readOnly:!M,onSaved:s.onRefresh})}}),f.querySelectorAll("[data-ws-edit]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsEdit||"";g&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:g,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),f.querySelectorAll("[data-ws-open-img]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsOpenImg||"",T=d.find(F=>F.relativePath===g);!g||!T||n.getTaskFileUrl(e.id,g,T.mimeType).then(F=>{let j={id:T.attachmentId||`file:${e.id}:${g}`,taskId:e.id,ownerKind:"Task",fileName:T.fileName,mimeType:T.mimeType,sizeBytes:T.sizeBytes,isImage:!0,storagePath:T.storagePath,relativePath:T.relativePath,createdAtUtc:T.updatedAtUtc,downloadUrl:F};mt(j,n,F)}).catch(F=>k(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${F.message}`))}}),f.querySelectorAll("[data-ws-download]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsDownload||"";g&&n.downloadTaskFile(e.id,g).catch(T=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${T.message}`))}}),f.querySelectorAll("[data-ws-delete]").forEach(c=>{c.onclick=()=>{let g=c.dataset.wsDelete||"";g&&n.deleteTaskFile(e.id,g).then(()=>(k(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${g}`),s.onRefresh())).catch(T=>k(`\u5220\u9664\u5931\u8D25\uFF1A${T.message}`))}})),M&&f){let c=async Z=>{if(Z.length!==0)try{let le=await ut(Z,n,{taskId:e.id,maxCount:50,currentCount:v.length});le.length>0&&(k(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${le.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(le){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${le.message}`)}};_e(f,Z=>{c(Z)});let g=document.getElementById("detailAddImgBtn"),T=document.getElementById("detailAddFileBtn"),F=document.getElementById("detailAttImgInput"),j=document.getElementById("detailAttFileInput");g&&F&&(g.onclick=()=>{F.value="",F.click()},F.onchange=()=>{let Z=F.files?Array.from(F.files):[];Z.length>0&&c(Z)}),T&&j&&(T.onclick=()=>{j.value="",j.click()},j.onchange=()=>{let Z=j.files?Array.from(j.files):[];Z.length>0&&c(Z)})}let R=document.getElementById("actCreateSub");R&&(R.onclick=()=>s.onCreateSubtask(e.id));let p=document.getElementById("copySessionBtn");p&&(p.onclick=()=>De(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let C=document.getElementById("toggleArchivedSubsBtn");C&&(C.onclick=()=>{Bt.has(e.id)?Bt.delete(e.id):Bt.add(e.id),Pn(i,n,s,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(c=>{c.onclick=()=>s.onSelectTask(Number(c.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(c=>{c.onclick=g=>{g.stopPropagation(),s.onSelectTask(Number(c.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let c=await n.archiveTask(e.id,!0,!1);k(c.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let c=await n.archiveTask(e.id,!0,!0);k(c.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let c=await n.archiveTask(e.id,!1,!1);k(c.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let c=await n.archiveTask(e.id,!1,!0);k(c.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let c=document.getElementById("cancelPolicy").value,g=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,c,g),k(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function ds(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function cs(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=dt(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${we(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Sn(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function In(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Ge(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,f)=>{let $=i.length,v=Sn(t,l),m=a(r||""),M=f?` title="${a(f)}"`:"";return v?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(v)}" alt="${m}"${M} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):In(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${m}"${M} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${m||a(l)}]</span>`),`\0MEDIA${$}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,f)=>{let $=i.length,v=a(r),m=f?` title="${a(f)}"`:"",M=Sn(t,l);return M?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(M)}"${m}>${v}</a>`):In(l)?i.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${m}>${v}</a>`):l.startsWith("#")?i.push(`<a href="${a(l)}"${m}>${v}</a>`):i.push(`<span class="md-file-ref"${m}>${v} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${$}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),s}function Qt(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Mn(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Qt(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Ct(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<s.length;){let r=s[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let v=l[1],m=l[2]||"",M=[];for(o++;o<s.length&&!new RegExp(`^\\s*${v[0]}{${v.length},}\\s*$`).test(s[o]);)M.push(s[o]),o++;o<s.length&&o++;let d=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";i.push(`<div class="md-code-block">${d}<pre><code>${a(M.join(`
`))}</code></pre></div>`);continue}let f=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(f){let v=f[1].length;i.push(`<h${v}>${Ge(f[2],n)}</h${v}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let v=[];for(;o<s.length&&/^\s*>\s?/.test(s[o]);)v.push(s[o].replace(/^\s*>\s?/,"")),o++;let m=v[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let M=m[1].toUpperCase(),d={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},b=[m[2],...v.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${M.toLowerCase()}"><div class="md-alert-title">${d[M]||M}</div><div class="md-alert-body">${Ct(b,t)}</div></div>`)}else i.push(`<blockquote>${Ct(v.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<s.length&&Mn(s[o+1])){let v=Qt(r);o+=2;let m=[];for(;o<s.length&&s[o].trim()&&s[o].includes("|");)m.push(Qt(s[o])),o++;let M=v.map(b=>`<th>${Ge(b,n)}</th>`).join(""),d=m.map(b=>`<tr>${v.map((x,h)=>`<td>${Ge(b[h]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${M}</tr></thead><tbody>${d}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let v=[];for(;o<s.length&&/^\s*[-*+]\s+/.test(s[o]);){let m=s[o].replace(/^\s*[-*+]\s+/,""),M=m.match(/^\[( |x|X)\]\s+(.*)$/);if(M){let d=M[1].toLowerCase()==="x";v.push(`<li class="md-task-item"><input type="checkbox" disabled ${d?"checked":""} /> <span>${Ge(M[2],n)}</span></li>`)}else v.push(`<li>${Ge(m,n)}</li>`);o++}i.push(`<ul>${v.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let v=[];for(;o<s.length&&/^\s*\d+\.\s+/.test(s[o]);){let m=s[o].replace(/^\s*\d+\.\s+/,"");v.push(`<li>${Ge(m,n)}</li>`),o++}i.push(`<ol>${v.join("")}</ol>`);continue}let $=[];for(;o<s.length&&s[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[o])&&!/^#{1,6}\s+/.test(s[o])&&!/^\s*>\s?/.test(s[o])&&!/^\s*[-*+]\s+/.test(s[o])&&!/^\s*\d+\.\s+/.test(s[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[o])&&!(s[o].includes("|")&&o+1<s.length&&Mn(s[o+1]));)$.push(s[o]),o++;i.push(`<p>${$.map(v=>Ge(v,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Lt=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,En=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function Bn(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docModePreviewBtn"),r=document.getElementById("docModeEditBtn"),l=document.getElementById("docInsertWtTplBtn"),f=document.getElementById("docInsertImgBtn"),$=document.getElementById("docInsertImgInput"),v=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),M=document.getElementById("docRoleFlagsWrap"),d=document.getElementById("docPreviewPane"),b=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),h=document.getElementById("docSaveBtn"),E=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),P=document.getElementById("closeDocViewerBtn"),B=0,N="",R=null,p="preview",C=!1,c=!1,g,T=(I,q)=>{I.querySelectorAll("img[data-md-rel-img]").forEach(W=>{let L=W.dataset.mdRelImg||"";L&&e.getTaskFileUrl(q,L).then(U=>{W.src=U,W.style.cursor="zoom-in",W.onclick=()=>{let A={id:`file:${q}:${L}`,ownerKind:"Task",fileName:L.split("/").pop()||L,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:L,createdAtUtc:"",downloadUrl:U};mt(A,e,U)}}).catch(()=>{W.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${L}]`})}),I.querySelectorAll("a[data-md-rel-link]").forEach(W=>{W.onclick=L=>{L.preventDefault();let U=W.dataset.mdRelLink||"";if(!U)return;let A=U.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(A)?G({taskId:q,taskTitle:N,relativePath:U,mode:"preview",readOnly:C,onSaved:g}):e.downloadTaskFile(q,U).catch(oe=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${oe.message}`))}})},F=()=>{let I=(i.value||R?.relativePath||"").trim(),q=x.value;!I||/\.(md|markdown)$/i.test(I)?(d.innerHTML=q.trim()?`<article class="md-body">${Ct(q,{currentRelativePath:I})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',T(d,B)):d.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(I)}</span></div><pre><code>${a(q)}</code></pre></div>`},j=()=>{let I=!C;r.classList.toggle("hidden",!I),h.classList.toggle("hidden",!I||p!=="edit"),l.classList.toggle("hidden",!I||p!=="edit"),f.classList.toggle("hidden",!I||p!=="edit"),M.classList.toggle("hidden",!I||p!=="edit"),o.classList.toggle("active",p==="preview"),r.classList.toggle("active",p==="edit"),i.readOnly=!I||!c&&p==="preview",p==="preview"?(d.classList.remove("hidden"),b.classList.add("hidden"),F()):(d.classList.add("hidden"),b.classList.remove("hidden"),x.focus())},Z=I=>{let q=x.selectionStart??x.value.length,W=x.selectionEnd??x.value.length,L=x.value.slice(0,q),U=x.value.slice(W);x.value=`${L}${I}${U}`;let A=q+I.length;x.selectionStart=A,x.selectionEnd=A,x.focus()},le=async I=>{if(!B||C||I.length===0)return;let q=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let W of I)try{let L=(W.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),U=q?`${q}/assets/${L}`:`assets/${L}`,A=await e.uploadAttachment(W,{taskId:B,relativePath:U,overwrite:!0}),te=A.relativePath||U,oe=q&&te.startsWith(`${q}/`)?`./${te.slice(q.length+1)}`:`./${te}`,D=A.isImage?`
![${A.fileName}](${oe})
`:`
[${A.fileName}](${oe})
`;Z(D),k(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${te}`)}catch(L){k(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${L.message}`)}},ce=async()=>{let I=i.value.trim();if(!I){k("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}h.disabled=!0;try{let q=await e.writeTaskTextFile(B,I,{content:x.value,markAsPlan:v.checked,markAsWalkthrough:m.checked});R=q.file,c=!1,i.value=q.file.relativePath,s.textContent=q.file.storagePath,k(`\u5DF2\u4FDD\u5B58 ${q.file.relativePath}`),g&&await g(),p="preview",j()}catch(q){k(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${q.message}`)}finally{h.disabled=!1}},G=async I=>{if(B=I.taskId,N=I.taskTitle,C=!!I.readOnly,g=I.onSaved,R=null,n.textContent=`\u5DE5\u5355 #${I.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${I.taskTitle}`,v.checked=!!I.defaultMarkAsPlan,m.checked=!!I.defaultMarkAsWalkthrough,I.relativePath){i.value=I.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",d.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',t.classList.remove("hidden");try{let q=await e.readTaskTextFile(I.taskId,I.relativePath);R=q.file,c=!1,i.value=q.file.relativePath,s.textContent=q.file.storagePath,x.value=q.content,v.checked=I.defaultMarkAsPlan||q.file.role==="plan",m.checked=I.defaultMarkAsWalkthrough||q.file.role==="walkthrough",p=C?"preview":I.mode||"preview"}catch(q){!C&&I.mode==="edit"?(c=!0,x.value=I.initialTemplate==="walkthrough"?Lt:I.initialTemplate==="plan"?En:"",s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",p="edit"):(d.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${a(q.message)}</div>`,p="preview")}}else c=!0,i.value=I.initialTemplate==="walkthrough"?"walkthrough.md":I.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=I.initialTemplate==="walkthrough"?Lt:I.initialTemplate==="plan"?En:`# \u6587\u6863\u6807\u9898

`,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",p=C?"preview":"edit",t.classList.remove("hidden");j()},ee=()=>{t.classList.add("hidden")};return o.onclick=()=>{p="preview",j()},r.onclick=()=>{C||(p="edit",j())},l.onclick=()=>{x.value.trim()&&!x.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?Z(`

${Lt}`):x.value.trim()||(x.value=Lt),m.checked=!0,i.value.trim()||(i.value="walkthrough.md")},f.onclick=()=>{$.value="",$.click()},$.onchange=()=>{let I=$.files?Array.from($.files):[];I.length>0&&le(I)},_e(x,I=>{le(I)}),x.addEventListener("paste",I=>{let q=Xe(I.clipboardData);q.length>0&&(I.preventDefault(),le(q))}),x.addEventListener("keydown",I=>{(I.ctrlKey||I.metaKey)&&I.key.toLowerCase()==="s"&&(I.preventDefault(),!C&&p==="edit"&&ce())}),h.onclick=()=>{ce()},E.onclick=()=>{let I=R?.storagePath||i.value.trim();I&&De(I,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},S.onclick=()=>{let I=R?.relativePath||i.value.trim();!I||!B||e.downloadTaskFile(B,I).catch(q=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${q.message}`))},P.onclick=ee,t.addEventListener("click",I=>{I.target===t&&ee()}),{openDocument:G,close:ee}}var Cn=null;function Ln(){Cn===null&&(Cn=window.setInterval(At,1e3))}function At(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let f=l/1e3,$=Math.max(0,f-i);i>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${Be(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Be(f)})${r}`):$>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${Be(i)} \xB7 \u7EA6\u5269 ${Be($)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${Be(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${Be(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),f=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${f}%`})}function An(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),f=document.getElementById("logSearchInput"),$=document.getElementById("logAutoRefreshCb"),v=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),M=document.getElementById("logLiveList"),d=document.getElementById("logFileKindSelect"),b=document.getElementById("logFileSelect"),x=document.getElementById("logTailLinesSelect"),h=document.getElementById("logRefreshFileBtn"),E=document.getElementById("logCopyPathBtn"),S=document.getElementById("logFileMeta"),P=document.getElementById("logFileContent"),B=document.getElementById("closeLogViewerBtn"),N="live",R=null,p=[],C="",c=()=>{R!==null&&(window.clearInterval(R),R=null)},g=()=>{c(),!t.classList.contains("hidden")&&N==="live"&&$.checked&&(R=window.setInterval(()=>{j()},3e3))},T=I=>{N=I,n.classList.toggle("active",I==="live"),s.classList.toggle("active",I==="files"),i.classList.toggle("hidden",I!=="live"),o.classList.toggle("hidden",I!=="files"),g()},F=I=>{if(I.length===0){M.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let q=[...I].reverse();M.innerHTML=q.map(W=>{let L=(W.level||"Information").toLowerCase(),U=L==="error"||L==="critical"?"log-lvl-err":L==="warning"?"log-lvl-warn":L==="debug"||L==="trace"?"log-lvl-dbg":"log-lvl-inf",A=(W.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${U}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(we(W.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(W.level)}</span>
            <span class="mono text-muted" title="${a(W.category)}">${a(A)}</span>
            ${W.taskId?`<span class="tag tag-parent">#${W.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(W.message)}</div>
          ${W.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${a(W.exception)}</pre></details>`:""}
        </div>
      `}).join("")},j=async()=>{try{let I=l.value.trim().replace(/^#/,""),q=I&&/^\d+$/.test(I)?Number(I):void 0,W=await e.queryLogs({level:r.value||void 0,search:f.value.trim()||void 0,taskId:q,limit:300});m.textContent=`\u5171 ${W.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${W.logsDirectory}`,F(W.entries||[])}catch(I){m.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${I.message}`}},Z=async(I,q)=>{try{let W=d.value||"all",L=await e.listLogFiles(W);if(p=L.files||[],p.length===0){b.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',S.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${L.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${L.testLogsDirectory}`,P.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(b.innerHTML=p.map(U=>{let A=(U.sizeBytes/1024).toFixed(1),te=U.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",oe=`${U.kind}::${U.fileName}`;return`<option value="${a(oe)}">${a(te)} ${a(U.fileName)} (${A} KB)</option>`}).join(""),I&&q){let U=`${I}::${q}`,A=p.find(te=>`${te.kind}::${te.fileName}`.toLowerCase()===U.toLowerCase());A&&(b.value=`${A.kind}::${A.fileName}`)}await le()}catch(W){S.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${W.message}`}},le=async()=>{let I=b.value;if(!I||!I.includes("::"))return;let[q,W]=I.split("::"),L=Number(x.value)||400;P.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let U=await e.readLogFileTail(q==="test"?"test":"server",W,L);C=U.file.fullPath,S.textContent=`${U.file.fullPath} \xB7 \u5171 ${U.totalLines} \u884C${U.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${L} \u884C\uFF09`:""}`,P.textContent=U.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",P.scrollTop=P.scrollHeight}catch(U){P.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${U.message}`}},ce=async I=>{l.value=I?String(I):"",t.classList.remove("hidden"),T("live"),await j()},G=async(I,q)=>{d.value=I,t.classList.remove("hidden"),T("files"),await Z(I,q)},ee=()=>{c(),t.classList.add("hidden")};return n.onclick=()=>{T("live"),j()},s.onclick=()=>{T("files"),Z()},r.onchange=()=>{j()},v.onclick=()=>{j()},$.onchange=g,f.addEventListener("keydown",I=>{I.key==="Enter"&&j()}),l.addEventListener("keydown",I=>{I.key==="Enter"&&j()}),d.onchange=()=>{Z()},b.onchange=()=>{le()},x.onchange=()=>{le()},h.onclick=()=>{le()},E.onclick=()=>{C?De(C,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):k("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},B.onclick=ee,t.addEventListener("click",I=>{I.target===t&&ee()}),{openLiveLogs:ce,openLogFile:G,close:ee}}function Rn(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),o=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),f=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),v=document.getElementById("scanWorktreesBtn"),m=document.getElementById("cleanAllWorktreesBtn"),M=document.getElementById("cleanDeleteBranches"),d=null,b=[],x=()=>{if(!d)return;let S=s.value||Ne(d),P=d.modelsByAdapter?.[S]||[];i.innerHTML=P.length>0?P.map(B=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(B.displayName)}</strong>
              <span class="tag mono">${a(B.modelId)}</span>
              <span class="tag">${a(B.source)}</span>
              ${B.description?`<span class="task-id">${a(B.description)}</span>`:""}
            </div>
            ${B.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(B.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(B=>{B.onclick=()=>{let N=B.dataset.delModel;(async()=>{try{await e.deleteModel(S,N),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${N}`),await t()}catch(R){k(`\u5220\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}})},h=()=>{if(b.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=b.map((S,P)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(S.worktreePath)}</div>
          <div class="task-id">${a(S.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${a(S.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${P}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(S=>{S.onclick=()=>{let P=b[Number(S.dataset.cleanIdx)];P&&(async()=>{try{let B=await e.cleanupOrphanWorktrees([P.worktreePath],M.checked);k(`\u5DF2\u6E05\u7406 ${B.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await E()}catch(B){k(`\u6E05\u7406\u5931\u8D25\uFF1A${B.message}`)}})()}})},E=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{b=await e.listOrphanWorktrees(),h()}catch(S){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${a(S.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),s.onchange=x,v.onclick=()=>{E()},m.onclick=()=>{(async()=>{try{let S=await e.cleanupOrphanWorktrees([],M.checked);k(`\u5171\u6E05\u7406 ${S.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await E()}catch(S){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${S.message}`)}})()},o.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let P=s.value||Ne(d);await e.saveModel(P,r.value.trim(),l.value.trim(),f.value.trim()),o.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(P){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${P.message}`)}})()}),{open(S){d=S;let P=Ne(S);s.innerHTML=S.adapters.map(B=>`<option value="${a(B.name)}" ${B.name===P?"selected":""}>${a(B.displayName||B.name)}</option>`).join(""),x(),n.classList.remove("hidden"),E()},refresh(S){d=S,n.classList.contains("hidden")||x()}}}var us=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Ue=null,st=!1,je=null,at=!1;function ms(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function ps(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ce(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Ue&&e.presets.find(c=>c.id===Ue)||null,l=je&&e.rules.find(c=>c.id===je)||null,f=e.presets.length>0?e.presets.map(c=>{let g=e.activePresetId===c.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${g?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(c.name)}</strong>
                ${g?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${c.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(c.description)}</div>`:""}
              <div class="card-meta">${ps(c)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(c.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(c.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(c.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',$=new Map(e.presets.map(c=>[c.id,c])),v=e.rules.length>0?e.rules.map(c=>{let g=$.get(c.presetId),T=c.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":c.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${c.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(T)}</span>
                <span class="tag">${a(ms(c.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${a(g?g.name:c.presetId)}</strong>
                ${c.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(c.name||"")}${c.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${we(c.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(c.id)}" data-next-enabled="${c.enabled?"0":"1"}">${c.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(c.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(c.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',m=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(c=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${c.triggerSource==="schedule"?"tag-branch":""}">${c.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${a(c.presetName)}</strong>
            <span class="text-muted"> \xB7 ${a(c.summary)}</span>
            ${c.errorMessage?`<div style="color:var(--danger);font-size:11px;margin-top:2px;">\u26A0 ${a(c.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${we(c.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',M=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",d=st?`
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
            <option value="keep" ${M==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${M==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${M==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",b=l?.daysOfWeek||[1,2,3,4,5],x=at?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2, rgba(255,255,255,0.03));">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${l?`\u7F16\u8F91\u89C4\u5219\uFF1A${a(l.name||l.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${a(l?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(c=>`<option value="${a(c.id)}" ${l?.presetId===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${a(l?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${us.map(c=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${c.value}" ${b.includes(c.value)?"checked":""} />
              <span>${c.label}</span>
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
      ${f}
      ${d}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${v}
      ${x}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${m}
    </div>
  `;let h=n.querySelector("#perfPlanGlobalEnabled");h&&(h.onchange=()=>{t.onSetEnabled(h.checked).then(c=>{t.onShowToast(c.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ce(c,t)}).catch(c=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${c.message}`))});let E=n.querySelector("#perfApplyTemplateBtn");E&&(E.onclick=async()=>{let c=e.presets.length>0||e.rules.length>0,g=!1;if(c){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;g=!1}try{let T=await t.onApplyTemplate(g);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ce(T,t)}catch(T){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${T.message}`)}});let S=n.querySelector("#perfAddPresetBtn");S&&(S.onclick=()=>{Ue=null,st=!0,Ce(e,t)});let P=n.querySelector("#perfCancelPresetFormBtn");P&&(P.onclick=()=>{Ue=null,st=!1,Ce(e,t)});let B=n.querySelector("#perfPresetForm");B&&(B.onsubmit=async c=>{c.preventDefault();let g=(n.querySelector("#perfPresetName")?.value||"").trim(),T=(n.querySelector("#perfPresetDesc")?.value||"").trim(),F=n.querySelector("#perfPresetDispatch")?.value||"keep",j=(n.querySelector("#perfPresetCpu")?.value||"").trim(),Z=(n.querySelector("#perfPresetCores")?.value||"").trim(),le=(n.querySelector("#perfPresetConc")?.value||"").trim(),ce=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),G={id:Ue||"",name:g,description:T,dispatchPaused:F==="pause"?!0:F==="resume"?!1:null,maxCpuPerformancePercent:j!==""?Number(j):null,testMaxCpuCores:Z!==""?Number(Z):null,maxConcurrency:le!==""?Number(le):null,maxConcurrentTestRuns:ce!==""?Number(ce):null};try{let ee=await t.onSavePreset(G);Ue=null,st=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${g}\u300D`),Ce(ee,t)}catch(ee){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ee.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(c=>{c.onclick=async()=>{let g=c.dataset.presetId||"";c.disabled=!0;try{let T=await t.onApplyPreset(g,!1);t.onShowToast(T.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${T.record.presetName}\u300D\uFF1A${T.record.summary}`:`\u9884\u8BBE\u300C${T.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${T.record.errorMessage||T.record.summary}`),Ce(T.snapshot,t)}catch(T){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${T.message}`)}finally{c.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(c=>{c.onclick=()=>{Ue=c.dataset.presetId||null,st=!0,Ce(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(c=>{c.onclick=async()=>{let g=c.dataset.presetId||"",T=e.presets.find(j=>j.id===g);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${T?.name||g}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let j=await t.onDeletePreset(g);Ue===g&&(Ue=null,st=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ce(j,t)}catch(j){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${j.message}`)}}});let N=n.querySelector("#perfAddRuleBtn");N&&(N.onclick=()=>{je=null,at=!0,Ce(e,t)});let R=n.querySelector("#perfCancelRuleFormBtn");R&&(R.onclick=()=>{je=null,at=!1,Ce(e,t)});let p=c=>{n.querySelectorAll(".perf-rule-day-cb").forEach(g=>{g.checked=c.includes(Number(g.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>p([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>p([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>p([0,6]));let C=n.querySelector("#perfRuleForm");C&&(C.onsubmit=async c=>{c.preventDefault();let g=(n.querySelector("#perfRuleTime")?.value||"").trim(),T=n.querySelector("#perfRulePreset")?.value||"",F=(n.querySelector("#perfRuleName")?.value||"").trim(),j=n.querySelector("#perfRuleNotify")?.checked??!0,Z=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(le=>le.checked).map(le=>Number(le.value));try{let le=await t.onSaveRule({id:je||"",name:F,enabled:l?.enabled??!0,presetId:T,daysOfWeek:Z,timeOfDay:g,notifyOnTrigger:j});je=null,at=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ce(le,t)}catch(le){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${le.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(c=>{c.onclick=async()=>{let g=c.dataset.ruleId||"",T=c.dataset.nextEnabled==="1";try{let F=await t.onToggleRule(g,T);t.onShowToast(T?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ce(F,t)}catch(F){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${F.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(c=>{c.onclick=()=>{je=c.dataset.ruleId||null,at=!0,Ce(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(c=>{c.onclick=async()=>{let g=c.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let F=await t.onDeleteRule(g);je===g&&(je=null,at=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ce(F,t)}catch(F){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}}})}function Hn(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,f=r.name===t?1:0;if(l!==f)return f-l;let $=o.isAvailable?1:0,v=r.isAvailable?1:0;return $!==v?v-$:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),f=!!o.capabilities?.supportsLiveProbe,$=!!o.capabilities?.supportsDynamicModelSync,v=!!o.capabilities?.supportsConnectionConfig,m=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${a(o.transportKind)}</span>`:"",M=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",d=f||$||v?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${f?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${a(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${$?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${a(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${v?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${a(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${a(o.statusSummary)}">
              ${a(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${M}
            ${m}
          </div>
          ${d}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Dn(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function gs(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function hs(e){return`pwsh -File "${e}"`}function fs(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function Fn(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let s=e.offsetWidth||320,i=n.right-s;i>=10&&i+s<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function Gt(e,t,n){let s=t.mergeQueue,i=t.testQueue,o=s?.active,r=s?.queued||[],l=i?.running||[],f=i?.queued||[],$=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,v=o?l.find(E=>E.taskId===o.taskId&&E.kind==="MergeVerify"):void 0,m=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${a(o.taskTitle)}</strong></span>
         </div>
         ${Mt(o,void 0,v)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',M=r.length>0?r.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${E.queuePosition}</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${a(E.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${E.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${E.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${E.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Ee(E.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${E.priority}</span>
          </div>
        </div>
      `).join(""):"",d=l.length>0?l.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${E.taskId}</span> <strong>${a(E.taskTitle)}</strong></span>
          </div>
          ${gt(E,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',b=f.length>0?f.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${E.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${a(E.taskTitle)}</span>
            <span class="test-progress-meta">${E.estimatedRemainingMs?`\u7EA6\u7B49 ~${Ee(E.estimatedRemainingMs)}`:a(E.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",x=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${$}</span>
    </div>
    ${x}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${m}
        ${M?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${M}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${$} \xB7 \u961F ${f.length}</span>
        </div>
        ${d}
        ${b?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${f.length}\uFF09</div>${b}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(E=>{E.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(E.dataset.popTask))}});let h=e.querySelector("#popUnlockMergeBtn");if(h&&s?.mergeLockTaskId){let E=s.mergeLockTaskId;h.onclick=()=>{(async()=>await qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${E} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function Rt(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,f=i?.maxConcurrency??8,$=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,v=Math.max(1,i?.totalLogicalProcessors??16),m=i?.testMaxCpuCores??0,M=m>0&&m<v?`${m}/${v}`:`\u4E0D\u9650(${v})`,d=o.find(G=>G.name==="antigravity"),b=e.dataset.antigravityConnectOpen==="1",x=gs(t),h=hs(x),E=fs(x),S=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",P=Hn(o,S,b),B=l&&i?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
          <div class="text-muted">\u5F53\u524D\u5360\u69FD ${i.activeSlotCount} \u4E2A</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${f}</span>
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
          <span class="stepper-val">${$}</span>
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
          <span class="stepper-val">${M}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${a(i.repositoryName)} (${a(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${B}
    ${vs(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${S?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${a(S)}</span>`:""}
      </div>
      ${P}
      ${d?`
      <div id="resAntigravityForm" class="${b?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(E)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(h)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:rgba(0,0,0,0.18);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${a(x)}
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
      `:""}
    </div>
  `;let N=e.querySelector("#resDecConc");N&&(N.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,f-1))});let R=e.querySelector("#resIncConc");R&&(R.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,f+1))});let p=e.querySelector("#resDecTest");p&&(p.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,$-1))});let C=e.querySelector("#resIncTest");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,$+1))});let c=e.querySelector("#resDecCores");c&&(c.onclick=()=>{if(v<=1)return;let G=m<=0||m>=v?v-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,G)});let g=e.querySelector("#resIncCores");g&&(g.onclick=()=>{if(m<=0||m>=v)return;let G=m+1>=v?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,G)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(G=>{G.onclick=()=>{let ee=G.dataset.presetId||"";!ee||!n.onApplyPerformancePreset||(G.disabled=!0,n.onApplyPerformancePreset(ee).finally(()=>{G.disabled=!1}))}});let T=e.querySelector("#resProbeAntigravityBtn");T&&(T.onclick=()=>{n.onProbeAntigravity&&(T.disabled=!0,T.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{T.disabled=!1,T.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let F=e.querySelector("#resToggleConnectBtn"),j=e.querySelector("#resAntigravityForm");F&&j&&(F.onclick=()=>{let G=j.classList.contains("hidden");e.dataset.antigravityConnectOpen=G?"1":"0",j.classList.toggle("hidden",!G),F.textContent=G?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let Z=e.querySelector("#resCopyChatPromptBtn");Z&&(Z.onclick=()=>{navigator.clipboard?.writeText(E).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${E}`)})});let le=e.querySelector("#resCopySyncCmdBtn");le&&(le.onclick=()=>{navigator.clipboard?.writeText(h).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${h}`)})});let ce=e.querySelector("#resAgSubmitBtn");ce&&(ce.onclick=()=>{if(!n.onConnectAntigravity)return;let G=e.querySelector("#resAgAddress")?.value.trim()??"",ee=e.querySelector("#resAgToken")?.value.trim()??"",I=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!G||!ee){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}ce.disabled=!0,ce.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:G,csrfToken:ee,projectId:I||void 0}).then(q=>{q?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{ce.disabled=!1,ce.textContent="\u8FDE\u63A5"})}),Dn(e,n)}function vs(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(o.id)}" title="${a(o.description||o.name)}">${a(o.name)}</button>`).join("");return`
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
  `}function Ht(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,o=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),f=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(r.id)}" title="${a(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${a(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${a(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${f}
            </div>
          </div>
          <div class="repo-switcher-path mono">${a(r.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F4C1} \u5207\u6362 Git \u4ED3\u5E93</h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">\u2699 \u7528\u6237\u914D\u7F6E</button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Nn(e,t,n,s){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",f=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${a(l)}\uFF09`:""}</option>`,...i.map(d=>{let b=d.displayName||d.name,x=d.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${a(d.name)}"${r===d.name?" selected":""}>${a(b)} (${x})</option>`})].join(""),$=i.map(d=>`
    <span class="tag ${d.isAvailable?"tag-hash":""}" title="${a(d.statusSummary)}">
      ${a(d.displayName||d.name)}: ${d.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>\u6B22\u8FCE\u4F7F\u7528 AgentBoard \u591A\u4ED3\u5E93\u7F16\u6392\u770B\u677F</h2>
        <p class="text-muted">\u5F53\u524D\u4EE5\u65E0\u4ED3\u5E93\u6A21\u5F0F\u542F\u52A8\u3002\u6BCF\u4E2A Git \u4ED3\u5E93\u62E5\u6709\u72EC\u7ACB\u9694\u79BB\u7684\u5DE5\u5355\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E\u5DE5\u4F5C\u6811\uFF0C\u4F60\u53EF\u4EE5\u968F\u65F6\u6DFB\u52A0\u591A\u4E2A\u4ED3\u5E93\u5E76\u5728\u9876\u680F\u4E00\u952E\u5207\u6362\u3002</p>
        ${o?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">\u7528\u6237\u914D\u7F6E\u6587\u4EF6\uFF1A${a(o.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>\u{1F4C2} \u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">\u5173\u8054\u672C\u673A\u5DF2\u6709\u7684\u4EE3\u7801\u4ED3\u5E93\u76EE\u5F55\uFF0C\u4E0D\u4F1A\u6C61\u67D3\u8BE5\u4ED3\u5E93\u7684 Git \u5DE5\u4F5C\u533A\u3002</p>
          <label class="field">
            <span>\u4ED3\u5E93\u672C\u5730\u76EE\u5F55\u8DEF\u5F84 *</span>
            <input id="emptyAddRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:Projectsmy-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>\u663E\u793A\u540D\u79F0\uFF08\u53EF\u9009\uFF09</span>
              <input id="emptyAddRepoName" type="text" placeholder="\u9ED8\u8BA4\u53D6\u76EE\u5F55\u540D" />
            </label>
            <label class="field">
              <span>\u4E3B\u5206\u652F\uFF08\u53EF\u9009\uFF09</span>
              <input id="emptyAddRepoBranch" type="text" placeholder="\u81EA\u52A8\u68C0\u6D4B\uFF08\u9ED8\u8BA4 main\uFF09" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyAddInitGit" type="checkbox" />
            <span>\u82E5\u76EE\u5F55\u5C1A\u4E0D\u662F Git \u4ED3\u5E93\uFF0C\u81EA\u52A8\u6267\u884C git init</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyAddRepoBtn" class="btn btn-primary">\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F</button>
          </div>
        </form>

        <form id="emptyCreateRepoForm" class="empty-workspace-card">
          <h3>\u2728 \u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">\u81EA\u52A8\u521B\u5EFA\u7A7A\u76EE\u5F55\u3001\u521D\u59CB\u5316 Git \u5E76\u751F\u6210\u521D\u59CB\u63D0\u4EA4\uFF0C\u521B\u5EFA\u5B8C\u5373\u53EF\u7ACB\u5373\u6D3E\u53D1 Worktree \u4EFB\u52A1\u3002</p>
          <label class="field">
            <span>\u65B0\u4ED3\u5E93\u76EE\u5F55\u8DEF\u5F84 *</span>
            <input id="emptyCreateRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:Projects
ew-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>\u663E\u793A\u540D\u79F0\uFF08\u53EF\u9009\uFF09</span>
              <input id="emptyCreateRepoName" type="text" placeholder="\u9ED8\u8BA4\u53D6\u76EE\u5F55\u540D" />
            </label>
            <label class="field">
              <span>\u521D\u59CB\u4E3B\u5206\u652F</span>
              <input id="emptyCreateRepoBranch" type="text" value="main" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyCreateInitCommit" type="checkbox" checked />
            <span>\u81EA\u52A8\u521B\u5EFA\u521D\u59CB\u63D0\u4EA4\uFF08\u652F\u6301\u7ACB\u5373\u521B\u5EFA Git Worktree\uFF09</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyCreateRepoBtn" class="btn btn-primary">\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F</button>
          </div>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:8px;">
          <h3 style="margin:0;font-size:13px;">\u{1F916} \u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</h3>
          <div class="card-meta">${$||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.4;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
            <select id="emptyPrefAdapter">${f}</select>
          </label>
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="emptyPrefModel" type="text" value="${a(o?.defaultModel||"")}" placeholder="\u7559\u7A7A\u6309\u73AF\u5883\u9ED8\u8BA4" />
          </label>
          <button type="submit" class="btn btn-sm">\u4FDD\u5B58\u4E2A\u4EBA\u504F\u597D</button>
        </form>
      </div>
    </div>
  `;let v=e.querySelector("#emptyAddRepoForm");v.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyAddRepoBtn"),x=e.querySelector("#emptyAddRepoPath").value.trim(),h=e.querySelector("#emptyAddRepoName").value.trim(),E=e.querySelector("#emptyAddRepoBranch").value.trim(),S=e.querySelector("#emptyAddInitGit").checked;x&&(b.disabled=!0,b.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:x,name:h||void 0,baseBranch:E||void 0,createDirectory:!1,initializeGit:S,createInitialCommit:!0,activate:!0}).then(async P=>{k(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{k(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyCreateRepoBtn"),x=e.querySelector("#emptyCreateRepoPath").value.trim(),h=e.querySelector("#emptyCreateRepoName").value.trim(),E=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",S=e.querySelector("#emptyCreateInitCommit").checked;x&&(b.disabled=!0,b.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:x,name:h||void 0,baseBranch:E,createDirectory:!0,initializeGit:!0,createInitialCommit:S,activate:!0}).then(async P=>{k(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{k(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let M=e.querySelector("#emptyUserPrefForm");M.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyPrefAdapter").value,x=e.querySelector("#emptyPrefModel").value.trim();n.updateUserConfig({defaultAdapter:b,defaultModel:x}).then(async()=>{k("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(h=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${h.message}`)})}}function On(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,f=[],$=null,v=null,m=()=>n.classList.add("hidden");document.getElementById("closeRepoManagerBtn").onclick=m,n.addEventListener("click",h=>{h.target===n&&m()}),i.onclick=()=>{r="repos",d()},o.onclick=()=>{r="user",d()};async function M(h){l=h;try{let E=await e.listRepositories();f=E.repositories||[],$=E.activeRepositoryId||null,v=E.userConfig||h?.userConfig||null}catch{f=h?.repositories||[],$=h?.activeRepositoryId||null,v=h?.userConfig||null}d()}function d(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?b():x()}function b(){let h=f.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':f.map(S=>{let P=!!($&&S.id===$);return`
          <div class="repo-mgr-row ${P?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(S.name)}</strong>
                <span class="tag">${a(S.baseBranch||"main")}</span>
                ${P?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${S.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${S.loadError?`<span class="tag tag-warn" title="${a(S.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${S.activeTaskCount} \xB7 \u8FD0\u884C ${S.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${a(S.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${a(S.dataDirectory)}</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${a(S.id)}" ${S.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${P?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(S.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(S.id)}" data-mgr-name="${a(S.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${f.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${h}</div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:8px 0;" />
        <form id="mgrAddRepoForm" class="stack-sm">
          <h3 style="margin:0;font-size:13px;">\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93 / \u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</h3>
          <div class="field-row">
            <label class="field" style="flex:2;">
              <span>\u672C\u5730\u4ED3\u5E93\u76EE\u5F55\u8DEF\u5F84 *</span>
              <input id="mgrRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:Projectsanother-repo" />
            </label>
            <label class="field" style="flex:1;">
              <span>\u663E\u793A\u540D\u79F0\uFF08\u53EF\u9009\uFF09</span>
              <input id="mgrRepoName" type="text" placeholder="\u9ED8\u8BA4\u53D6\u76EE\u5F55\u540D" />
            </label>
            <label class="field" style="flex:0.8;">
              <span>\u4E3B\u5206\u652F\uFF08\u53EF\u9009\uFF09</span>
              <input id="mgrRepoBranch" type="text" placeholder="\u81EA\u52A8\u68C0\u6D4B / main" />
            </label>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;">
            <label class="checkbox-inline">
              <input id="mgrCreateDir" type="checkbox" />
              <span>\u76EE\u5F55\u4E0D\u5B58\u5728\u65F6\u81EA\u52A8\u65B0\u5EFA\u76EE\u5F55\u5E76 git init</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitGit" type="checkbox" />
              <span>\u975E Git \u76EE\u5F55\u65F6\u81EA\u52A8\u521D\u59CB\u5316</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitCommit" type="checkbox" checked />
              <span>\u7A7A\u4ED3\u81EA\u52A8\u521B\u5EFA\u521D\u59CB\u63D0\u4EA4</span>
            </label>
          </div>
          <div class="action-bar" style="justify-content:flex-end;">
            <button type="submit" id="mgrAddRepoSubmitBtn" class="btn btn-primary btn-sm">+ \u767B\u8BB0\u5E76\u5207\u6362</button>
          </div>
        </form>
      </div>
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(S=>{S.onchange=()=>{let P=S.dataset.mgrWtToggle||"";if(!P)return;let B=S.checked;S.disabled=!0,e.updateRepositorySettings(P,{requireWalkthrough:B}).then(async N=>{f=N.repositories||f,k(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${N.repository.name}\u300D${B?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(N=>{S.checked=!B,k(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${N.message}`)}).finally(()=>{S.disabled=!1})}}),s.querySelectorAll("[data-mgr-switch]").forEach(S=>{S.onclick=()=>{let P=S.dataset.mgrSwitch||"";P&&(S.disabled=!0,e.switchRepository(P).then(async B=>{k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${B.repository.name}`),m(),await t.onRepositoryChanged()}).catch(B=>{k(`\u5207\u6362\u5931\u8D25\uFF1A${B.message}`),S.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(S=>{S.onclick=()=>{let P=S.dataset.mgrRemove||"",B=S.dataset.mgrName||P;P&&(async()=>{if(await qe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${B}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(P,!1),k(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${B}`),await t.onRepositoryChanged(),await M(l)}catch(R){let p=R.message;if(p.includes("force=true")){if(!await qe(`${p}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(P,!0),k(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${B}`),await t.onRepositoryChanged(),await M(l)}else k(`\u79FB\u9664\u5931\u8D25\uFF1A${p}`)}})()}});let E=s.querySelector("#mgrAddRepoForm");E.onsubmit=S=>{S.preventDefault();let P=s.querySelector("#mgrAddRepoSubmitBtn"),B=s.querySelector("#mgrRepoPath").value.trim(),N=s.querySelector("#mgrRepoName").value.trim(),R=s.querySelector("#mgrRepoBranch").value.trim(),p=s.querySelector("#mgrCreateDir").checked,C=s.querySelector("#mgrInitGit").checked||p,c=s.querySelector("#mgrInitCommit").checked;B&&(P.disabled=!0,P.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:B,name:N||void 0,baseBranch:R||void 0,createDirectory:p,initializeGit:C,createInitialCommit:c,activate:!0}).then(async g=>{k(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${g.repository.name}`),m(),await t.onRepositoryChanged()}).catch(g=>{k(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${g.message}`)}).finally(()=>{P.disabled=!1,P.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function x(){let h=v,E=l?.adapters||[],S=h?.defaultAdapter||"auto",P=h?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",B=[`<option value="auto"${S==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${P?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${a(P)}\uFF09`:""}</option>`,...E.map(R=>{let p=R.displayName||R.name;return`<option value="${a(R.name)}"${S===R.name?" selected":""}>${a(p)}\uFF08${R.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${a(h?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${a(h?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>
        <label class="field">
          <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
          <select id="ucDefaultAdapter">${B}</select>
          <span class="text-muted" style="font-size:11px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\uFF0C\u4E0D\u518D\u7ED1\u5B9A Antigravity\u3002</span>
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultModel" type="text" value="${a(h?.defaultModel||"")}" placeholder="\u7559\u7A7A\u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultWorktreeRoot" type="text" value="${a(h?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
          </label>
        </div>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${a(h?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${h?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let N=s.querySelector("#userConfigForm");N.onsubmit=R=>{R.preventDefault();let p=s.querySelector("#ucSaveBtn"),C=s.querySelector("#ucDefaultAdapter").value,c=s.querySelector("#ucDefaultModel").value.trim(),g=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),T=s.querySelector("#ucServerHost").value.trim(),F=Number(s.querySelector("#ucServerPort").value)||18490;p.disabled=!0,e.updateUserConfig({defaultAdapter:C,defaultModel:c,defaultWorktreeRoot:g,serverHost:T,serverPort:F}).then(async j=>{v=j,k("\u9010\u7528\u6237\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),x()}).catch(j=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${j.message}`)}).finally(()=>{p.disabled=!1})}}return{open(h,E="repos"){r=E,n.classList.remove("hidden"),M(h)},close:m}}function qn(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),f=document.getElementById("schKind"),$=document.getElementById("schIntervalWrap"),v=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),M=document.getElementById("schCronExpr"),d=document.getElementById("schCronPreset"),b=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),h=document.getElementById("schTitleTemplate"),E=document.getElementById("schDesc"),S=document.getElementById("schPriority"),P=document.getElementById("schMode"),B=document.getElementById("schAutoMerge"),N=document.getElementById("schAdapter"),R=document.getElementById("schModel"),p=document.getElementById("schPreset"),C=document.getElementById("schTagPicker"),c=document.getElementById("schEnabled"),g=document.getElementById("schPublish"),T=null,F=null,j=new Set,Z=()=>{let L=f.value==="Cron";$.classList.toggle("hidden",L),v.classList.toggle("hidden",!L)},le=(L,U)=>{if(!T)return;let A=T.modelsByAdapter?.[L]||[],te=A.map(oe=>`<option value="${a(oe.modelId)}">${a(oe.displayName)} (${a(oe.modelId)})</option>`);U&&!A.some(oe=>oe.modelId===U)&&te.unshift(`<option value="${a(U)}">${a(U)}</option>`),R.innerHTML=te.join("")||'<option value="pro">pro</option>',U?R.value=U:T.config.defaultModel&&A.some(oe=>oe.modelId===T.config.defaultModel)&&(R.value=T.config.defaultModel)},ce=(L,U,A)=>{if(!T)return;let te=Ne(T),oe=[...new Set([te,...T.adapters.map(ae=>ae.name)].filter(Boolean))];N.innerHTML=oe.map(ae=>`<option value="${a(ae)}">${a(ae)}</option>`).join("");let D=L||te;N.value=D,le(D,U);let z=[...new Set(["default",...T.config.verifyPresets||[],"skip"])];p.innerHTML=z.map(ae=>`<option value="${a(ae)}">${ae==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ae==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(ae)}</option>`).join(""),p.value=A||"default";let se=We(T.snapshot.tags||[]);if(se.length===0){C.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}C.innerHTML=se.map(({tag:ae,depth:de})=>`
      <label class="picker-row" style="padding-left:${de*14+4}px;">
        <input type="checkbox" data-sch-tag="${ae.id}" ${j.has(ae.id)?"checked":""} />
        <span class="color-dot" style="background:${a(ae.color)};"></span>
        <span class="picker-text">${a(ae.name)}</span>
      </label>
    `).join(""),C.querySelectorAll("[data-sch-tag]").forEach(ae=>{ae.onchange=()=>{let de=Number(ae.dataset.schTag);ae.checked?j.add(de):j.delete(de)}})},G=()=>{F=null,j=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",o.reset(),f.value="Interval",m.value="60",M.value="0 9 * * *",d.value="",b.value="",x.value="120",S.value="50",P.value="AutoImplement",B.value=T?.config.autoMergeByDefault===!1?"false":"true",c.checked=!0,g.checked=!0,Z(),ce()},ee=L=>{F=L.id,j=new Set(L.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${L.id}\uFF1A${L.name}`,l.value=L.name,f.value=L.scheduleKind,m.value=String(L.intervalMinutes||60),M.value=L.cronExpression||"0 9 * * *",d.value="",b.value=L.precheckCommand||"",x.value=String(L.precheckTimeoutSeconds||120),h.value=L.taskTitleTemplate,E.value=L.taskDescription||"",S.value=String(L.priority),P.value=L.executionMode,B.value=L.autoMerge?"true":"false",c.checked=L.enabled,g.checked=L.publishImmediately,Z(),ce(L.adapterName,L.model,L.verifyPreset)},I=L=>{if(L.scheduleKind==="Cron")return`Cron: ${L.cronExpression||"-"}`;let U=L.intervalMinutes;return U%1440===0?`\u6BCF ${U/1440} \u5929`:U%60===0?`\u6BCF ${U/60} \u5C0F\u65F6`:`\u6BCF ${U} \u5206\u949F`},q=L=>{let U=!!(L.precheckCommand&&L.precheckCommand.trim()),A=L.lastPrecheckOutcome&&L.lastPrecheckOutcome!=="None";if(!U&&!A&&(L.healthySkipCount||0)<=0)return"";let te=dt(L.lastPrecheckOutcome),oe=`${L.precheckTimeoutSeconds||120}s`,D=L.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${a(we(L.lastPrecheckAtUtc))}</span>`:"",z=U?`<div class="schedule-precheck-cmd" title="${a(L.precheckCommand)}">\u547D\u4EE4 (${oe})\uFF1A${a(L.precheckCommand)}</div>`:"",se=L.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(L.lastPrecheckSummary)}">${a(L.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${te.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${te.tagClass}">${a(te.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${L.healthySkipCount||0} \u6B21</span>
          </span>
          ${D}
        </div>
        ${z}
        ${se}
      </div>
    `},W=()=>{if(!T)return;let L=T.snapshot.scheduledTasks||[];if(L.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=L.map(A=>{let te=A.lastTaskStatus?ke[A.lastTaskStatus]||A.lastTaskStatus:"\u5DF2\u79FB\u9664",oe=!!(A.lastTaskId&&A.lastTaskStatus&&!["Done","Cancelled"].includes(A.lastTaskStatus)),D=!!(A.precheckCommand&&A.precheckCommand.trim()),z=dt(A.lastPrecheckOutcome),se=A.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${A.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${A.lastTaskId} [${a(te)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',ae=q(A),de=A.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${a(A.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${A.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${A.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${A.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${A.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",ge=D||A.lastPrecheckOutcome&&A.lastPrecheckOutcome!=="None"?`<span class="tag ${z.tagClass}">${a(z.label)}</span>`:"",$e=D||(A.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${A.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${A.hasOverlapWarning||A.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(A.name)}</strong>
              <span class="tag ${A.enabled?"tag-hash":""}">${A.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${a(I(A))}</span>
              ${ge}
              ${!D&&oe?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${A.id} \xB7 \u5EFA\u5355 ${A.triggerCount} \u6B21${$e}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${a(A.taskTitleTemplate)} \xB7 ${a(A.model)} \xB7 P${A.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${A.enabled?a(we(A.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${A.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${a(we(A.lastTriggeredAtUtc))}`:""}
          </div>
          ${ae}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${se}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${A.id}" data-next-enabled="${A.enabled?"false":"true"}">${A.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${A.id}">${D?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${A.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${A.id}">\u5220\u9664</button>
            </div>
          </div>
          ${de}
        </div>
      `}).join("");let U=new Map(L.map(A=>[A.id,A]));i.querySelectorAll("[data-jump-sch-task]").forEach(A=>{A.onclick=()=>{s.classList.add("hidden"),n(Number(A.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(A=>{A.onclick=()=>{let te=Number(A.dataset.toggleSch),oe=A.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(te,oe),k(oe?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(D){k(`\u5207\u6362\u5931\u8D25\uFF1A${D.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(A=>{A.onclick=()=>{let te=Number(A.dataset.triggerSch),oe=A.textContent||"\u7ACB\u5373\u89E6\u53D1";A.disabled=!0,A.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let D=await e.triggerScheduleNow(te);k(D.message||(D.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(D){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${D.message}`)}finally{A.disabled=!1,A.textContent=oe}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(A=>{A.onclick=()=>{let te=Number(A.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(te),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(oe){k(`\u6D88\u9664\u5931\u8D25\uFF1A${oe.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(A=>{A.onclick=()=>{let te=U.get(Number(A.dataset.editSch));te&&ee(te)}}),i.querySelectorAll("[data-del-sch]").forEach(A=>{A.onclick=()=>{let te=Number(A.dataset.delSch);(async()=>{try{await e.deleteSchedule(te),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),F===te&&G(),await t()}catch(oe){k(`\u5220\u9664\u5931\u8D25\uFF1A${oe.message}`)}})()}})};return f.onchange=Z,N.onchange=()=>le(N.value),d.onchange=()=>{d.value&&(M.value=d.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>G(),o.addEventListener("submit",L=>{L.preventDefault(),(async()=>{try{let U=b.value.trim(),A=Number(x.value),te=Number.isFinite(A)&&x.value.trim()!==""?Math.round(A):120,oe={name:l.value.trim(),enabled:c.checked,scheduleKind:f.value,intervalMinutes:Number(m.value)||60,cronExpression:f.value==="Cron"?M.value.trim():null,taskTitleTemplate:h.value.trim(),taskDescription:E.value.trim(),priority:Number(S.value)||50,executionMode:P.value,autoMerge:B.value==="true",adapterName:N.value,model:R.value,verifyPreset:p.value,tagIds:[...j],publishImmediately:g.checked,precheckCommand:U||null,clearPrecheckCommand:F!==null&&!U,precheckTimeoutSeconds:te};F!==null?(await e.updateSchedule(F,oe),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(oe),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),G(),await t()}catch(U){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${U.message}`)}})()}),{open(L){T=L,G(),W(),s.classList.remove("hidden")},refresh(L){T=L,s.classList.contains("hidden")||W()}}}function Wn(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),f=document.getElementById("tagColor"),$=document.getElementById("tagDesc"),v=document.getElementById("tagDefaultModel"),m=document.getElementById("tagDefaultPreset"),M=document.getElementById("tagDefaultWalkthrough"),d=document.getElementById("tagPromptHint"),b=document.getElementById("tagSortOrder"),x=document.getElementById("tagDeletePolicy"),h=null,E=null,S=R=>{if(!h)return;let p=We(h.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...p.filter(T=>T.tag.id!==R).map(T=>`<option value="${T.tag.id}">${"\u3000".repeat(T.depth)}${a(T.tag.name)}</option>`)].join("");let C=Ne(h),c=h.modelsByAdapter?.[C]||[];v.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...c.map(T=>`<option value="${a(T.modelId)}">${a(T.displayName)} (${a(T.modelId)})</option>`)].join("");let g=[...new Set(["default",...h.config.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...g.map(T=>`<option value="${a(T)}">${T==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":T==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(T)}</option>`)].join("")},P=(R=null)=>{E=null,o.textContent=R?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${R}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),f.value="#4f8cff",b.value="0",M.value="",S(null),l.value=R?String(R):""},B=R=>{E=R.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${R.id}\uFF1A${R.name}`,S(R.id),r.value=R.name,l.value=R.parentId?String(R.parentId):"",f.value=R.color||"#4f8cff",$.value=R.description||"",v.value=R.defaultModel||"",m.value=R.defaultVerifyPreset||"",M.value=R.defaultRequireWalkthrough===!0?"true":R.defaultRequireWalkthrough===!1?"false":"",d.value=R.promptHint||"",b.value=String(R.sortOrder||0)},N=()=>{if(!h)return;let R=We(h.snapshot.tags||[]);if(R.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=R.map(({tag:C,depth:c})=>`
      <div class="tag-tree-row" style="padding-left:${c*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(C.color)};"></span>
          <strong>${a(C.name)}</strong>
          ${C.defaultModel?`<span class="tag">${a(C.defaultModel)}</span>`:""}
          ${C.defaultVerifyPreset?`<span class="tag">${a(C.defaultVerifyPreset)}</span>`:""}
          ${C.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':C.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${C.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${C.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${C.id}">\u5220</button>
        </div>
      </div>
    `).join("");let p=new Map((h.snapshot.tags||[]).map(C=>[C.id,C]));s.querySelectorAll("[data-add-child]").forEach(C=>{C.onclick=()=>P(Number(C.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(C=>{C.onclick=()=>{let c=p.get(Number(C.dataset.editTag));c&&B(c)}}),s.querySelectorAll("[data-del-tag]").forEach(C=>{C.onclick=()=>{let c=Number(C.dataset.delTag);(async()=>{try{await e.deleteTag(c,x.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),E===c&&P(),await t()}catch(g){k(`\u5220\u9664\u5931\u8D25\uFF1A${g.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>P(),i.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let p=l.value?Number(l.value):null,C={name:r.value.trim(),color:f.value||"#4f8cff",description:$.value.trim(),sortOrder:Number(b.value)||0};E!==null?(p!==null?C.parentId=p:C.clearParentId=!0,v.value?C.defaultModel=v.value:C.clearDefaultModel=!0,m.value?C.defaultVerifyPreset=m.value:C.clearDefaultVerifyPreset=!0,M.value==="true"?C.defaultRequireWalkthrough=!0:M.value==="false"?C.defaultRequireWalkthrough=!1:C.clearDefaultRequireWalkthrough=!0,d.value.trim()?C.promptHint=d.value.trim():C.clearPromptHint=!0,await e.updateTag(E,C),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(p!==null&&(C.parentId=p),v.value&&(C.defaultModel=v.value),m.value&&(C.defaultVerifyPreset=m.value),M.value==="true"?C.defaultRequireWalkthrough=!0:M.value==="false"&&(C.defaultRequireWalkthrough=!1),d.value.trim()&&(C.promptHint=d.value.trim()),await e.createTag(C),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),P(),await t()}catch(p){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${p.message}`)}})()}),{open(R){h=R,P(),N(),n.classList.remove("hidden")},refresh(R){h=R,n.classList.contains("hidden")||N()}}}function Un(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),r=document.getElementById("inDesc"),l=document.getElementById("inPriority"),f=document.getElementById("inMode"),$=document.getElementById("inAutoMerge"),v=document.getElementById("inParentTask"),m=document.getElementById("inAdapter"),M=document.getElementById("inModelSelect"),d=document.getElementById("customModelWrap"),b=document.getElementById("inCustomModel"),x=document.getElementById("inSaveCustomModel"),h=document.getElementById("inPreset"),E=document.getElementById("inRequireWalkthrough"),S=document.getElementById("publishFieldWrap"),P=document.getElementById("inPublish"),B=document.getElementById("tagPicker"),N=document.getElementById("depSearchInput"),R=document.getElementById("depShowDone"),p=document.getElementById("depSelectedChips"),C=document.getElementById("depPicker"),c=document.getElementById("submitTaskBtn"),g=document.getElementById("taskAddImgBtn"),T=document.getElementById("taskAddFileBtn"),F=document.getElementById("taskAttImageInput"),j=document.getElementById("taskAttFileInput"),Z=document.getElementById("taskAttDropZone"),le=document.getElementById("taskAttEmptyHint"),ce=document.getElementById("taskAttList"),G=null,ee=null,I=new Set,q=new Set,W=[],L=new Set,U=0,A=!1,te=!1,oe=!1;E.onchange=()=>{oe=!0};let D=()=>{le.classList.toggle("hidden",W.length>0||U>0);let Q=U>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${U} \u4E2A\u9644\u4EF6...</span>`:"";ce.innerHTML=It(W,e)+Q,et(ce,W,e,{onRemovePending:async H=>{W=W.filter(ne=>ne.id!==H.id),D(),L.has(H.id)&&(L.delete(H.id),await e.deleteAttachment(H.id).catch(()=>{}))}})},z=async Q=>{if(Q.length!==0){U+=Q.length,D();try{let H=await ut(Q,e,{maxCount:50,currentCount:W.length});for(let ne of H)W.push(ne),L.add(ne.id);H.length>0&&k(`\u5DF2\u6DFB\u52A0 ${H.length} \u4E2A\u9644\u4EF6`)}catch(H){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${H.message}`)}finally{U=Math.max(0,U-Q.length),D()}}};g.onclick=()=>{F.value="",F.click()},T.onclick=()=>{j.value="",j.click()},F.onchange=()=>{let Q=F.files?Array.from(F.files):[];Q.length>0&&z(Q)},j.onchange=()=>{let Q=j.files?Array.from(j.files):[];Q.length>0&&z(Q)},_e(Z,Q=>{z(Q)}),_e(r,Q=>{z(Q)}),r.addEventListener("paste",Q=>{let H=Xe(Q.clipboardData);H.length>0&&(Q.preventDefault(),z(H))});let se=(Q,H)=>{if(!G)return;let ne=G.modelsByAdapter?.[Q]||[],re=ne.some(ue=>ue.modelId.toLowerCase()===H.toLowerCase()),pe=ne.map(ue=>`<option value="${a(ue.modelId)}">${a(ue.displayName)} (${a(ue.modelId)})</option>`).join("");if(M.innerHTML=`${pe}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,re){let ue=ne.find(he=>he.modelId.toLowerCase()===H.toLowerCase());M.value=ue.modelId,d.classList.add("hidden"),b.value=""}else H?(M.value="__custom__",d.classList.remove("hidden"),b.value=H):ne.length>0&&(M.value=ne[0].modelId,d.classList.add("hidden"))},ae=()=>{if(!G)return;let Q=We(G.snapshot.tags||[]);if(Q.length===0){B.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}B.innerHTML=Q.map(({tag:H,depth:ne})=>{let re=q.has(H.id)?"checked":"",pe=[H.defaultModel?`\u6A21\u578B:${H.defaultModel}`:"",H.defaultVerifyPreset?`\u9A8C\u8BC1:${H.defaultVerifyPreset}`:"",H.defaultRequireWalkthrough===!0?"\u9700WT":H.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ne*14+4}px;">
          <input type="checkbox" value="${H.id}" ${re} />
          <span class="color-dot" style="background:${a(H.color)};"></span>
          <span>${a(H.name)}</span>
          ${pe?`<span class="task-id">(${a(pe)})</span>`:""}
        </label>
      `}).join(""),B.querySelectorAll('input[type="checkbox"]').forEach(H=>{H.onchange=()=>{let ne=Number(H.value);H.checked?q.add(ne):q.delete(ne),!ee&&G&&de(G.snapshot.tags)}})},de=Q=>{let H=new Map(Q.map(ue=>[ue.id,ue])),ne=null,re=null,pe=null;for(let ue of q){let he=ue,O=new Set;for(;he&&!O.has(he);){O.add(he);let J=H.get(he);if(!J)break;!ne&&J.defaultModel&&(ne=J.defaultModel),!re&&J.defaultVerifyPreset&&(re=J.defaultVerifyPreset),pe===null&&typeof J.defaultRequireWalkthrough=="boolean"&&(pe=J.defaultRequireWalkthrough),he=J.parentId}}!A&&ne&&se(m.value,ne),!te&&re&&(h.value=re),oe||(E.checked=pe!==null?pe:!!G?.config?.requireWalkthroughByDefault)},ge=()=>{if(!G)return;let Q=G.snapshot.tasks,H=new Map((G.snapshot.tags||[]).map(O=>[O.id,O])),ne=new Map(Q.map(O=>[O.id,O])),re=N.value.trim().toLowerCase(),pe=R.checked,ue=ee?.id??-1;I.size===0?p.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(p.innerHTML=[...I].map(O=>{let J=ne.get(O),Le=J?`#${J.id} ${J.title}`:`#${O}`;return`<span class="chip">#${O} ${a(J?J.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${O}" title="${a(Le)}">\xD7</button></span>`}).join(""),p.querySelectorAll("[data-remove-dep]").forEach(O=>{O.onclick=()=>{I.delete(Number(O.dataset.removeDep)),ge()}}));let he=Q.filter(O=>O.id!==ue&&O.status!=="Cancelled").filter(O=>pe||O.status!=="Done"||I.has(O.id)).filter(O=>{if(!re)return!0;let J=re.startsWith("#")?re.slice(1):re,Le=(O.tagIds||[]).map(Re=>H.get(Re)?.name||"").join(" ").toLowerCase();return String(O.id).includes(J)||O.title.toLowerCase().includes(re)||(ke[O.status]||O.status).toLowerCase().includes(re)||Le.includes(re)}).sort((O,J)=>{let Le=O.status==="Done"?1:0,Re=J.status==="Done"?1:0;return Le!==Re?Le-Re:J.id-O.id});C.innerHTML=he.length>0?he.slice(0,80).map(O=>{let J=I.has(O.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${O.id}" ${J} />
              <span class="status-badge st-${a(O.status)}">${a(ke[O.status]||O.status)}</span>
              <span class="task-key task-key-sm">#${O.id}</span>
              <span class="picker-text">${a(O.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',C.querySelectorAll('input[type="checkbox"]').forEach(O=>{O.onchange=()=>{let J=Number(O.value);O.checked?I.add(J):I.delete(J),ge()}})};m.onchange=()=>{let Q=M.value==="__custom__"?b.value.trim():M.value;se(m.value,Q)},M.onchange=()=>{A=!0,M.value==="__custom__"?(d.classList.remove("hidden"),b.focus()):d.classList.add("hidden")},h.onchange=()=>{te=!0},N.oninput=ge,R.onchange=ge;let $e=(Q,H,ne,re,pe,ue)=>{G=Q,m.innerHTML=Q.adapters.map(J=>`<option value="${a(J.name)}">${a(J.displayName||J.name)} (${J.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),m.value=re;let he=[...new Set(["default",...Q.config.verifyPresets||[],"skip"])];h.innerHTML=he.map(J=>`<option value="${a(J)}">${J==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":J==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(J)}</option>`).join(""),h.value=he.includes(ue)?ue:"default";let O=Q.snapshot.tasks.filter(J=>J.id!==H&&J.status!=="Cancelled");v.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...O.map(J=>`<option value="${J.id}">#${J.id} [${a(ke[J.status]||J.status)}] ${a(J.title)}</option>`)].join(""),v.value=ne?String(ne):"",se(re,pe),N.value="",R.checked=!1,x.checked=!1,ae(),ge()},Pe=(Q,H=null)=>{ee=null,A=!1,te=!1,oe=!1,I=new Set,q=new Set,W=[],L=new Set,U=0,s.textContent=H?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${H}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",c.textContent="\u521B\u5EFA\u5DE5\u5355",S.classList.remove("hidden"),i.reset(),l.value="50",f.value="AutoImplement",$.value=Q.config.autoMergeByDefault?"true":"false",E.checked=!!Q.config.requireWalkthroughByDefault,P.checked=!0,$e(Q,null,H,Ne(Q),Q.config.defaultModel||"pro","default"),D(),n.classList.remove("hidden"),o.focus()},ie=(Q,H,ne)=>{if(ee=H,A=!0,te=!0,oe=!0,I=new Set(H.dependencyIds||[]),q=new Set(H.tagIds||[]),W=ne?[...ne]:[],L=new Set,U=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${H.id}`,c.textContent="\u4FDD\u5B58\u4FEE\u6539",S.classList.add("hidden"),o.value=H.title,r.value=H.description,l.value=String(H.priority),f.value=H.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",$.value=H.autoMerge?"true":"false",E.checked=!!H.requireWalkthrough,$e(Q,H.id,H.parentTaskId??null,H.adapterName,H.model,H.verifyPreset),D(),n.classList.remove("hidden"),!ne){let re=H.id;e.getTask(re).then(pe=>{if(ee?.id===re&&pe.detail.attachments){let ue=W.filter(he=>L.has(he.id));W=[...pe.detail.attachments,...ue],D()}}).catch(()=>{})}},fe=()=>{let Q=[...L];L.clear();for(let H of Q)e.deleteAttachment(H).catch(()=>{})},be=()=>{fe(),n.classList.add("hidden"),ee=null,W=[]};return document.getElementById("closeTaskModalBtn").onclick=be,document.getElementById("cancelTaskModalBtn").onclick=be,i.addEventListener("submit",Q=>{Q.preventDefault(),(async()=>{try{let H=m.value,ne=M.value==="__custom__",re=ne?b.value.trim():M.value;if(!re){k("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ne&&x.checked&&await e.saveModel(H,re,re,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),U>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let pe=v.value,ue=pe?Number(pe):void 0,he=W.map(J=>J.id),O={title:o.value.trim(),description:r.value.trim(),priority:Number(l.value),executionMode:f.value,autoMerge:$.value==="true",requireWalkthrough:E.checked,adapterName:H,model:re,verifyPreset:h.value,dependencyIds:[...I],tagIds:[...q],attachmentIds:he};if(ee)ue?O.parentTaskId=ue:O.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(ee.status)||delete O.dependencyIds,await e.updateTask(ee.id,O),L.clear(),k(`\u5DE5\u5355 #${ee.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{ue&&(O.parentTaskId=ue),O.publishImmediately=P.checked;let J=await e.createTask(O);L.clear(),k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${J.id}`)}be(),await t()}catch(H){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}})()}),{openCreate:Pe,openEdit:ie,close:be}}function _n(e,t,n,s,i){let{snapshot:o,mergeQueue:r}=n,l=new Map(o.tags.map(g=>[g.id,g])),f=new Map((o.scheduledTasks||[]).map(g=>[g.id,g])),$=new Map;for(let g of o.scheduledTasks||[])if(g.hasOverlapWarning&&g.lastTaskId){let T=$.get(g.lastTaskId)||[];T.push(g),$.set(g.lastTaskId,T)}let v=new Set(o.staleSessionTaskIds||[]),m=o.sessionActivities||{},M=o.unreadMessageCounts||{},d=ys(o.tasks,o.subtaskProgressByTaskId),b=gn(n.testQueue),x=hn(r),h=r?.active??null,E=h?.taskId??o.activeMergeTaskId??null,S=o.tasks.filter(g=>g.status==="Failed"||g.status==="PlanReady"||v.has(g.id)||$.has(g.id));t.innerHTML=[`<button class="tab-btn ${S.length>0?"is-alert":""} ${s.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${S.length})</button>`,...Ut.map(g=>{let T=o.tasks.filter(F=>g.statuses.includes(F.status)).length;return`<button class="tab-btn ${s.activeMobileTab===g.key?"active":""}" data-tab="${g.key}">${a(g.title)} (${T})</button>`}),`<button class="tab-btn ${s.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${o.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(g=>{g.onclick=()=>i.onMobileTabChange(g.dataset.tab||"attention")});let P=new Map(o.tasks.map(g=>[g.id,g])),B={boardState:n,taskById:P,tagById:l,scheduleById:f,blockingSchedulesByTaskId:$,staleSet:v,sessionActivities:m,unreadCounts:M,subtaskProgressMap:d,testRunByTaskMap:b,mergeEntryByTaskMap:x,activeMerge:h,activeMergeTaskId:E};if(e.className="board-grid",s.activeMobileTab==="attention"&&window.innerWidth<=780){let g=ot(S,"attention",B),T=g.map(F=>rt(F,B)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${g.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${T}</div>
      </section>
    `,jn(e,i);return}e.innerHTML=Ut.map(g=>{let T=o.tasks.filter(ce=>g.statuses.includes(ce.status)),F=s.activeMobileTab!=="all"&&s.activeMobileTab!==g.key?"mobile-hidden":"";if(g.key==="done"&&s.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${F}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${T.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let j="",Z="";if(g.key==="active"){let ce=ot(T.filter(q=>q.status==="Planning"||q.status==="Running"),"active",B),G=ot(T.filter(q=>q.status==="Waiting"),"waiting",B),ee=ce.map(q=>rt(q,B)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',I=G.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${G.length}</span>
          </div>
          ${G.map(q=>rt(q,B)).join("")}
        `:"";j=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${o.activeSlotCount}/${o.maxConcurrency}</span>
        </div>
        ${ee}
        ${I}
      `}else if(g.key==="done"){let ce=ot(T.filter(W=>W.status==="Done"),"done",B),G=ot(T.filter(W=>W.status==="Cancelled"),"done",B),ee=ce.map(W=>W.id);ee.length>0&&(Z+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ee.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),Z+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let I=ce.map(W=>rt(W,B)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',q=G.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${G.length})</span>
            <span>${s.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${s.cancelledExpanded?G.map(W=>rt(W,B)).join(""):""}
        `:"";j=`${I}${q}`}else j=ot(T,g.key,B).map(G=>rt(G,B)).join("")||`<div class="empty-col">${g.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${g.columnClass||""} ${F}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${g.dotColor};"></i>
            <span>${a(g.title)}</span>
            <span class="column-count">${T.length}</span>
          </span>
          <span class="column-actions">${Z}</span>
        </div>
        <div class="column-list" data-col-scroll="${g.key}">${j}</div>
      </section>
    `}).join(""),jn(e,i);let R=e.querySelector("#expandDoneColBtn");R&&(R.onclick=()=>i.onToggleDoneCollapsed());let p=e.querySelector("#collapseDoneColBtn");p&&(p.onclick=()=>i.onToggleDoneCollapsed());let C=e.querySelector("#toggleCancelledBtn");C&&(C.onclick=()=>i.onToggleCancelledExpanded());let c=e.querySelector("#bulkArchiveDoneBtn");c&&(c.onclick=()=>{let g=o.tasks.filter(T=>T.status==="Done"&&!T.isArchived).map(T=>T.id);g.length!==0&&(async()=>await qe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${g.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(g))()})}function ot(e,t,n){let s=[...e];if(t==="merge")return s.sort((o,r)=>{let l=n.activeMergeTaskId===o.id?0:1,f=n.activeMergeTaskId===r.id?0:1;if(l!==f)return l-f;let $=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999,v=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999;return $-v||r.priority-o.priority||o.id-r.id}),s;if(t==="done")return s.sort((o,r)=>{let l=new Date(o.completedAtUtc||o.updatedAtUtc).getTime();return new Date(r.completedAtUtc||r.updatedAtUtc).getTime()-l||r.id-o.id}),s;if(t==="backlog"){let o=r=>r==="Queued"?0:r==="Blocked"?1:2;return s.sort((r,l)=>o(r.status)-o(l.status)||l.priority-r.priority||r.id-l.id),s}let i=o=>{let r=0;return o.status==="Failed"&&(r+=40),n.blockingSchedulesByTaskId.has(o.id)&&(r+=30),n.staleSet.has(o.id)&&(r+=25),n.boardState.snapshot.mergeLockTaskId===o.id&&(r+=20),o.status==="PlanReady"&&(r+=15),(n.unreadCounts[String(o.id)]||0)>0&&(r+=10),n.testRunByTaskMap.get(o.id)?.status==="Running"&&(r+=5),r};return s.sort((o,r)=>i(r)-i(o)||r.priority-o.priority||o.id-r.id),s}function jn(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function ys(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=s.get(i.parentTaskId)||[];o.push(i),s.set(i.parentTaskId,o)}for(let[i,o]of s.entries()){let r=tt(o);r&&n.set(i,r)}return n}function bs(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function rt(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],s=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],o=t.unreadCounts[String(e.id)]||0,r=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,l=t.boardState.snapshot.mergeLockTaskId===e.id,f=t.testRunByTaskMap.get(e.id),$=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",v=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",m=[];e.status==="Failed"&&e.lastError?m.push(`<div class="card-excerpt card-excerpt-err" title="${a(e.lastError)}">${a(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&m.push(`<div class="card-excerpt card-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`);let M=nt(t.subtaskProgressMap.get(e.id),"card");if(M&&m.push(M),e.status==="MergeQueued"){let P=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,B=t.mergeEntryByTaskMap.get(e.id),N=Mt(P,B,f);N&&m.push(N)}else{let P=gt(f,e.status);P&&m.push(P)}let d=[];e.parentTaskId&&d.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),o>0&&d.push(`<span class="tag tag-msg">\u2709 ${o} \u672A\u8BFB</span>`),r>0&&d.push(`<span class="tag" title="\u5305\u542B ${r} \u4E2A\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6">\u{1F4CE} ${r}</span>`),e.requireWalkthrough?d.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u2705 WT</span>`:'<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">\u{1F4DD} \u9700WT</span>'):e.walkthroughDocPath&&d.push(`<span class="tag" title="Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u{1F4D6} WT</span>`),l&&d.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let b=ks(i,s);b&&d.push(b);for(let P of n)d.push(`<span class="tag tag-err" title="${a(P.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${a(P.name)}</span>`);if(e.status==="Waiting"){let P=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(B=>`#${B}`).join(","):"\u4FE1\u7BB1";d.push(`<span class="tag tag-wait">\u7B49 ${P} \xB7 ${a(xt(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&d.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&d.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(P=>`#${P}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let x=(e.tagIds||[]).map(P=>t.tagById.get(P)).filter(P=>!!P);for(let P of x.slice(0,2))d.push(`<span class="tag tag-custom" style="border-color:${a(P.color)};color:${a(P.color)};">${a(P.name)}</span>`);x.length>2&&d.push(`<span class="tag">+${x.length-2}</span>`);let h=[];bs(e,t)&&h.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&h.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&h.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&h.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&h.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let E=h.length>0?`<div class="card-actions">${h.join("")}</div>`:"",S=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${$} ${S}" data-task-id="${e.id}">
      <div class="card-top">
        <span class="task-key ${v}">#${e.id}</span>
        <span class="status-badge st-${a(e.status)}">${a(ke[e.status]||e.status)}</span>
      </div>
      <div class="card-title" title="${a(e.title)}">${a(e.title)}</div>
      ${m.join("")}
      <div class="card-footer">
        <div class="card-meta">${d.join("")}</div>
        <span class="card-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${a(e.model)}">P${e.priority} \xB7 ${a(e.model)}</span>
      </div>
      ${E}
    </article>
  `}function ks(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${s}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var Kt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Jt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Zt=80,Ke=new Set,He="full",zn="",Ie=0,Ae=0,Yt=0,ht=null;function $s(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=s/i,r=Jt[Jt.length-1];for(let v of Jt)if(v>=o){r=v;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/r)*r,$=[];for(let v=f;v<=t;v+=r){let m=(v-e)/s*100;m>=0&&m<=100&&$.push({ms:v,pct:m,label:Pt(v,l)})}return($.length===0||$[0].pct>14)&&$.unshift({ms:e,pct:0,label:Pt(e,l)}),$[$.length-1].pct<86&&$.push({ms:t,pct:100,label:Pt(t,l)}),$}function Vn(e,t,n,s){ht&&(ht.disconnect(),ht=null),e.className="timeline-page";let i=new Map(n.map(D=>[D.id,D])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${t.windowStartUtc}|${s.includeArchived}`;zn!==l||Ae<=Ie||Ie<o-6e4||Ae>r+3e5?(zn=l,Ie=o,Ae=r):Math.abs(Ae-r)<3e4&&Math.abs(Ie-o)<3e4&&(Ie=o,Ae=r);let f=t.excludedArchivedTaskCount??0,$=s.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':f>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${f} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",v=Kt.map(D=>`
      <button type="button" class="legend-item legend-toggle ${Ke.has(D.key)?"is-hidden":""}" data-series-toggle="${D.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${D.swatchClass}" style="border-top-color:${D.color};"></i>
        <span>${a(D.label)}</span>
      </button>
    `).join(""),m=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(D=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ye[D]};"></i>
      ${a(ke[D])}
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
          ${v}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${He==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${He==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${He==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${He==="mini"?"is-mini":He==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${m}
    </div>
  `;let M=e.querySelector("#tlWorkspace"),d=e.querySelector("#tlChartBand"),b=e.querySelector("#tlYAxisCol"),x=e.querySelector("#tlChartWrap"),h=e.querySelector("#tlTopAxisTrack"),E=e.querySelector("#tlTopTicks"),S=e.querySelector("#tlBottomTicks"),P=e.querySelector("#tlScroll"),B=e.querySelector("#tlRowsHost"),N=e.querySelector("#tlCrosshairLine"),R=e.querySelector("#tlCrosshairPill"),p=e.querySelector("#tlChartTooltip"),C=Date.now(),c=t.concurrencySeries||[],g=c.map(D=>new Date(D.atUtc).getTime()),T=[],F=()=>h.getBoundingClientRect(),j=()=>window.innerWidth<=640?60:44,Z=()=>{let D=Math.max(240,h.clientWidth||640);T=$s(Ie,Ae,D);let z=T.map((se,ae)=>`<span class="tl-tick-label ${ae===0&&se.pct<4?"is-first":ae===T.length-1&&se.pct>96?"is-last":""}" style="left:${se.pct.toFixed(3)}%;">${a(se.label)}</span>`).join("");E.innerHTML=z,S.innerHTML=z},le=()=>{if(He==="collapsed")return;let D=Math.max(240,Math.floor(x.clientWidth||h.clientWidth||640)),z=He==="mini"?64:154,se=10,de=Math.max(24,z-se-8),ge=Math.max(1,Ae-Ie),$e=Kt.filter(w=>!Ke.has(w.key)),Pe=c.reduce((w,Y)=>Math.max(w,Y.activeExecutionCount,Y.activeTestCount??0,Y.queuedTestCount??0,Y.waitingCount,Y.mergeQueuedCount,Y.planReadyCount),0),ie=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,Pe+1,2),fe=w=>(w-Ie)/ge*D,be=w=>se+de-w/ie*de;b.innerHTML=`<span>${ie}</span>${He==="full"?`<span>${Math.round(ie/2)}</span>`:""}<span>0</span>`;let Q=de/ie,H=Math.min(3.2,Math.max(1.8,Q*.22)),ne=se+2,re=se+de-1.5,pe=new Map;for(let w of $e)pe.set(w.key,new Array(c.length));for(let w=0;w<c.length;w++){let Y=c[w],V=new Map;for(let me of $e){let xe=me.pick(Y),Te=V.get(xe)||[];Te.push(me),V.set(xe,Te)}for(let[me,xe]of V.entries()){let Te=be(me),u=xe.length;for(let y=0;y<u;y++){let _=Te;u>1?_=me===0?re-(u-1-y)*H:Te+(y-(u-1)/2)*H:me===0&&(_=re),pe.get(xe[y].key)[w]=Math.max(ne,Math.min(re,_))}}}let ue=w=>{if(c.length===0)return"";let Y=pe.get(w.key);if(!Y||Y.length===0)return"";let V=`M ${fe(g[0]).toFixed(1)} ${Y[0].toFixed(1)}`;for(let me=1;me<c.length;me++){let xe=Y[me-1].toFixed(1),Te=fe(g[me]).toFixed(1),u=Y[me].toFixed(1);V+=` L ${Te} ${xe} L ${Te} ${u}`}return V},he=()=>{if(c.length===0||Ke.has("active"))return"";let w=`M ${fe(g[0]).toFixed(1)} ${be(c[0].activeExecutionCount).toFixed(1)}`;for(let xe=1;xe<c.length;xe++){let Te=be(c[xe-1].activeExecutionCount).toFixed(1),u=fe(g[xe]).toFixed(1),y=be(c[xe].activeExecutionCount).toFixed(1);w+=` L ${u} ${Te} L ${u} ${y}`}let Y=fe(g[c.length-1]).toFixed(1),V=fe(g[0]).toFixed(1),me=(se+de).toFixed(1);return`${w} L ${Y} ${me} L ${V} ${me} Z`},O=T.map(w=>{let Y=w.pct/100*D;return`<line x1="${Y.toFixed(1)}" y1="${se}" x2="${Y.toFixed(1)}" y2="${(se+de).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),J=[0,Math.round(ie/2),ie].filter((w,Y,V)=>V.indexOf(w)===Y).map(w=>{let Y=be(w);return`<line x1="0" y1="${Y.toFixed(1)}" x2="${D}" y2="${Y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Le=be(t.maxConcurrency),Re=he(),Je=$e.map(w=>{let Y=ue(w);if(!Y)return"";let V=w.dashArray?` stroke-dasharray="${w.dashArray}"`:"";return`<path d="${Y}" fill="none" stroke="${w.color}" stroke-width="${w.strokeWidth}"${V} stroke-linejoin="round" stroke-linecap="round" />`}).join("");x.innerHTML=`
      <svg width="${D}" height="${z}" viewBox="0 0 ${D} ${z}" class="concurrency-svg" preserveAspectRatio="none">
        ${J}
        ${O}
        <line x1="0" y1="${Le.toFixed(1)}" x2="${D}" y2="${Le.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Re?`<path d="${Re}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Je}
      </svg>
    `},ce=()=>{let D=t.tasks.length;if(D===0){B.style.paddingTop="0px",B.style.paddingBottom="0px",B.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let z=j(),se=Math.max(1,Ae-Ie),ae=D>Zt,de=0,ge=D;if(ae){let ie=P.clientHeight||480,fe=Math.ceil(ie/z);de=Math.max(0,Math.floor(P.scrollTop/z)-8),ge=Math.min(D,de+fe+16),B.style.paddingTop=`${de*z}px`,B.style.paddingBottom=`${Math.max(0,D-ge)*z}px`}else B.style.paddingTop="0px",B.style.paddingBottom="0px";let $e=T.map(ie=>`<span class="gantt-gridline" style="left:${ie.pct.toFixed(3)}%;"></span>`).join(""),Pe=t.tasks.slice(de,ge);B.innerHTML=Pe.map(ie=>{let fe=ie.tagIds.slice(0,1).map(H=>{let ne=i.get(H);return ne?`<span class="tag tag-custom" style="border-color:${a(ne.color)};color:${a(ne.color)};">${a(ne.name)}</span>`:""}).join(""),be=ie.spans.map(H=>{let ne=new Date(H.startedAtUtc).getTime(),re=H.endedAtUtc?new Date(H.endedAtUtc).getTime():C;if(re<=Ie||ne>=Ae)return"";let pe=Math.max(Ie,ne),ue=Math.min(Ae,re);if(ue<=pe)return"";let he=(pe-Ie)/se*100,O=Math.max(.45,(ue-pe)/se*100),J=Ye[H.status]||"#64748b",Le=Math.max(0,(re-ne)/1e3),Re=`${ke[H.status]||H.status}\uFF08\u7B2C ${H.attempt} \u6B21\uFF09
${we(H.startedAtUtc)} ~ ${H.endedAtUtc?we(H.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Be(Le)}${H.note?`
\u8BF4\u660E\uFF1A${H.note}`:""}`;return`<div class="gantt-seg" style="left:${he.toFixed(3)}%;width:${O.toFixed(3)}%;background:${J};" title="${a(Re)}"></div>`}).join(""),Q=ie.currentStatus==="Failed"?"task-key-err":ie.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${ie.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Q}">#${ie.taskId}</span>
              <span class="gantt-title" title="${a(ie.title)}">${a(ie.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(ie.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(ke[ie.currentStatus]||ie.currentStatus)}</span>
              ${fe}
            </div>
          </div>
          <div class="gantt-track">
            ${$e}
            <div class="gantt-bar-wrap">${be}</div>
          </div>
        </div>
      `}).join("")},G=()=>{Z(),le(),ce()},ee=(D,z)=>{let se=F(),ae=M.getBoundingClientRect();if(se.width<=0)return;let de=D-se.left;if(de<0||de>se.width){I();return}let ge=se.left-ae.left+de,$e=(He==="collapsed"?h:d).getBoundingClientRect().top-ae.top,Pe=P.getBoundingClientRect().bottom-ae.top;N.style.top=`${Math.max(0,Math.round($e))}px`,N.style.height=`${Math.max(0,Math.round(Pe-$e))}px`,N.style.transform=`translateX(${ge.toFixed(1)}px)`,N.classList.remove("hidden");let ie=de/se.width,fe=Ie+ie*(Ae-Ie);R.textContent=jt(fe);let be=Math.max(58,Math.min(se.width-58,de));if(R.style.left=`${be.toFixed(0)}px`,R.classList.remove("hidden"),z&&c.length>0&&He!=="collapsed"){let Q=0;for(let O=0;O<g.length&&g[O]<=fe;O++)Q=O;let H=c[Q],ne=Kt.map(O=>`
        <div class="chart-tooltip-row" ${Ke.has(O.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${O.color};"></i>${a(O.label)}</span>
          <span class="chart-tooltip-val">${O.pick(H)}</span>
        </div>
      `).join("");p.innerHTML=`
        <div class="chart-tooltip-time">${a(jt(fe))}</div>
        ${ne}
      `,p.classList.remove("hidden");let re=p.offsetWidth||180,pe=d.getBoundingClientRect().top-ae.top+8,ue=ge+12,he=ue+re>ae.width-8?Math.max(8,ge-re-12):ue;p.style.top=`${Math.round(pe)}px`,p.style.left=`${Math.round(he)}px`}else p.classList.add("hidden")},I=()=>{N.classList.add("hidden"),R.classList.add("hidden"),p.classList.add("hidden")},q=(D,z=.5)=>{let se=Math.max(6e4,r-o),ae=Ae-Ie,de=Math.min(se,6e4),ge=Math.max(de,Math.min(se,ae*D)),Pe=Ie+ae*z-ge*z,ie=Pe+ge;Pe<o&&(Pe=o,ie=Math.min(r,Pe+ge)),ie>r&&(ie=r,Pe=Math.max(o,ie-ge)),Ie=Pe,Ae=ie,G()},W=()=>{Ie=o,Ae=r,G()},L=e.querySelector("#tlToggleArchivedBtn");L&&(L.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(D=>{D.onclick=()=>{let z=D.dataset.seriesToggle;Ke.has(z)?(Ke.delete(z),D.classList.remove("is-hidden")):(Ke.add(z),D.classList.add("is-hidden")),le()}}),e.querySelectorAll("[data-chart-mode]").forEach(D=>{D.onclick=()=>{He=D.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(z=>z.classList.toggle("active",z===D)),d.classList.toggle("is-mini",He==="mini"),d.classList.toggle("is-collapsed",He==="collapsed"),G()}}),e.querySelector("#tlZoomInBtn").onclick=()=>q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>W(),h.ondblclick=()=>W();let U=null,A=0,te=0;h.onmousedown=D=>{U=D.clientX,A=Ie,te=Ae;let z=ae=>{if(U===null)return;let de=Math.max(1,h.clientWidth),ge=ae.clientX-U,$e=te-A,Pe=-(ge/de)*$e,ie=A+Pe,fe=te+Pe;ie<o&&(ie=o,fe=o+$e),fe>r&&(fe=r,ie=Math.max(o,r-$e)),Ie=ie,Ae=fe,G()},se=()=>{U=null,window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",se)};window.addEventListener("mousemove",z),window.addEventListener("mouseup",se)};let oe=(D,z)=>{if(z&&!D.ctrlKey&&!D.metaKey)return;D.preventDefault();let se=F(),ae=se.width>0?Math.max(0,Math.min(1,(D.clientX-se.left)/se.width)):.5;q(D.deltaY>0?1.35:.74,ae)};if(h.addEventListener("wheel",D=>oe(D,!1),{passive:!1}),M.addEventListener("wheel",D=>oe(D,!0),{passive:!1}),x.onmousemove=D=>ee(D.clientX,!0),P.onmousemove=D=>ee(D.clientX,!1),M.onmouseleave=()=>I(),B.onclick=D=>{let z=D.target.closest(".gantt-row");z&&z.dataset.taskId&&s.onSelectTask(Number(z.dataset.taskId))},P.onscroll=()=>{Yt=P.scrollTop,t.tasks.length>Zt&&ce()},G(),P.scrollTop=Yt,t.tasks.length>Zt&&Yt>0&&ce(),typeof ResizeObserver<"u"){let D=Math.floor(h.clientWidth);ht=new ResizeObserver(()=>{let z=Math.floor(h.clientWidth);z>0&&Math.abs(z-D)>=6&&(D=z,G())}),ht.observe(h)}}var ft="topo";function Xt(e,t,n){let s=t.get(e);if(!s)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3",l=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${s.id} [${ke[s.status]||s.status}] ${s.title}`;return`<button type="button" class="dep-pill ${o}" data-tree-jump="${s.id}" title="${a(l)}">${r} #${s.id}</button>`}function en(e,t,n,s){e.className="tree-page";let i=t.snapshot.tasks,o=new Map(t.snapshot.tags.map(b=>[b.id,b])),r=new Map(i.map(b=>[b.id,b])),l=new Map;for(let b of i){let x=b.parentTaskId&&r.has(b.parentTaskId)?b.parentTaskId:null,h=l.get(x)||[];h.push(b),l.set(x,h)}let f=new Set,$=t.snapshot.subtaskProgressByTaskId||{},v=(b,x)=>{if(b.length===0)return"";if(ft==="priority")return[...b].sort((R,p)=>p.priority-R.priority||R.id-p.id).map(R=>m(R,null,!1)).join("");let h=St(b,r),E=h.hasInternalDeps&&h.waveCount>1&&!x,S=new Map;for(let N of h.nodes)S.set(N.waveIndex,(S.get(N.waveIndex)||0)+1);let P=-1,B=[];h.hasCycle&&B.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let N of h.nodes){if(E&&N.waveIndex!==P){P=N.waveIndex;let p=S.get(N.waveIndex)||1,C=N.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${N.waveIndex+1}${p>1?` \xB7 \u53EF\u5E76\u884C \xD7${p}`:""}`;B.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${a(C)}</span>
            ${N.waveIndex>0&&!N.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let R=h.hasInternalDeps&&!E?`S${N.waveIndex+1}`:null;B.push(m(N.task,R,N.inCycle,N.inSiblingDeps,N.externalDeps))}return B.join("")},m=(b,x,h,E=[],S=[])=>{if(f.has(b.id))return"";f.add(b.id);let P=l.get(b.id)||[],B=$[String(b.id)]||tt(P),N=nt(B,"tree"),R=(b.tagIds||[]).map(j=>{let Z=o.get(j);return Z?`<span class="tag tag-custom" style="border-color:${a(Z.color)};color:${a(Z.color)};">${a(Z.name)}</span>`:""}).join(""),p=ft==="topo"?[...E.map(j=>Xt(j,r,!1)),...S.map(j=>Xt(j,r,!0))]:(b.dependencyIds||[]).map(j=>Xt(j,r,!1)),C=p.length>0?p.join(""):"",c=b.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(b.mergedCommitHash))}</span>`:b.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(b.deliveredBranchHash))}</span>`:"",g=b.status==="Failed"?"is-failed":b.status==="PlanReady"?"is-plan":"",T=b.status==="Failed"?"task-key-err":b.status==="PlanReady"?"task-key-warn":"",F=P.length>0?`<div class="tree-children">${v(P,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${g} ${h?"is-cycle":""}" data-task-id="${b.id}">
          <div class="tree-node-left">
            ${x?`<span class="wave-pill">${a(x)}</span>`:""}
            <span class="task-key task-key-sm ${T}">#${b.id}</span>
            <span class="status-badge st-${a(b.status)}">${a(ke[b.status]||b.status)}</span>
            <strong class="tree-node-title">${a(b.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${C}
            ${N}
            ${R}
            ${c}
            <span class="text-faint mono">P${b.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${b.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${F}
      </div>
    `},M=l.get(null)||[],d=M.length>0?v(M,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${ft==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${ft==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${d}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(b=>{b.onclick=()=>{ft=b.dataset.treeSort||"topo",en(e,t,n,s)}}),e.querySelectorAll(".tree-node-card").forEach(b=>{b.onclick=()=>n(Number(b.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(b=>{b.onclick=x=>{x.stopPropagation(),n(Number(b.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(b=>{b.onclick=x=>{x.stopPropagation(),s(Number(b.dataset.parentId))}})}function Qn(e){let t=null,n=null,s=null,i="board",o="attention",r=!1,l=!1,f=!1,$=!1,v=!1,m,M="",d="",b=null,x=!1,h={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},E=document.getElementById("mainContent"),S=document.getElementById("filterTabs"),P=document.getElementById("systemAlertBar"),B=document.getElementById("repoPopover"),N=document.getElementById("queuePopover"),R=document.getElementById("resourcePopover"),p=document.getElementById("toolsMenuPopover"),C=document.getElementById("filterPopover"),c=document.getElementById("repoBadge"),g=document.querySelector(".view-switch"),T=document.getElementById("queuePillBtn"),F=document.getElementById("resourcePillBtn"),j=document.getElementById("toolsMenuBtn"),Z=document.getElementById("moreFilterBtn"),le=document.querySelector(".filterbar"),ce=document.getElementById("filterTimePreset"),G=document.getElementById("customTimeWrap"),ee=document.getElementById("filterCustomFrom"),I=document.getElementById("filterCustomTo"),q=document.getElementById("filterTerminalOnly"),W=document.getElementById("filterTagSelect"),L=document.getElementById("filterIncludeChildTags"),U=document.getElementById("filterSearch"),A=document.getElementById("filterCountBadge"),te=document.getElementById("clearFilterBtn"),oe=document.getElementById("activeFilterCount"),D=document.getElementById("archiveBoxBtn");Ln();let z=u=>{for(let y of[B,N,R,p,C])y!==u&&y.classList.add("hidden")},se=()=>{de(),Q.close(),h.selectedTagId=null,h.search="",W.value="",U.value="",r=!1,n=null,M="",d=""},ae=On(e,{onRepositoryChanged:async()=>{se(),await V(!1,!0)},onUserConfigUpdated:async()=>{await V(!1,!0)}}),de=()=>{s=null,Tn(),document.getElementById("detailDrawer").classList.add("hidden")},ge=Un(e,async()=>{await V(!1,!0)}),$e=Wn(e,async()=>{await V(!1,!0)}),Pe=Rn(e,async()=>{await V(!1,!0)}),ie=Bn(e),fe=An(e),be=qn(e,async()=>{await V(!1,!0)},u=>{Y(u,!1)}),Q=dn(e,{onSelectTask:u=>{Y(u,!1)},onBoardChanged:async()=>{await V(!1,!0)}}),H={onSelectTask:u=>{Y(u,!1)},onUpdateRuntime:async(u,y,_,X,Me)=>{try{await e.updateRuntime(u,y,_,X,Me),Me&&k("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await V(!1,!0)}catch(Se){k(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Se.message}`)}},onProbeAntigravity:async()=>{try{let u=await e.probeAntigravity();return k(u.message||(u.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await V(!1,!0),u}catch(u){return k(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${u.message}`),null}},onConnectAntigravity:async u=>{try{let y=await e.connectAntigravity(u);return k(y.message||(y.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),y.connected&&await V(!1,!0),y}catch(y){return k(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${y.message}`),null}},onProbeAdapter:async u=>{try{let y=await e.probeAdapter(u),_=y.connected?`${u} \u8FDE\u63A5\u6B63\u5E38`:`${u} \u672A\u8FDE\u63A5`,X=typeof y.syncedModelCount=="number"&&y.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${y.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return k(`${y.message||_}${X}`),await V(!1,!0),y}catch(y){return k(`\u68C0\u6D4B ${u} \u8FDE\u63A5\u5931\u8D25\uFF1A${y.message}`),null}},onRefreshAdapterModels:async u=>{try{let y=await e.refreshAdapterModels(u),_=y.models?.length??0;return k(`\u5DF2\u5237\u65B0 ${y.adapterName||u} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${_} \u4E2A\u6A21\u578B\uFF09`),await V(!1,!0),y}catch(y){return k(`\u5237\u65B0 ${u} \u6A21\u578B\u5931\u8D25\uFF1A${y.message}`),null}},onApplyPerformancePreset:async u=>{try{let y=await e.applyPerformancePreset(u,!1);k(y.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${y.record.presetName}\u300D\uFF1A${y.record.summary}`:`\u9884\u8BBE\u300C${y.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${y.record.errorMessage||y.record.summary}`),await V(!1,!0)}catch(y){k(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${y.message}`)}},onOpenPerformancePlanModal:()=>{z(),re()},onShowToast:u=>{k(u)}},ne={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async u=>{let y=await e.setPerformancePlanEnabled(u);return await V(!0,!0),y},onSavePreset:async u=>{let y=await e.savePerformancePreset(u);return await V(!0,!0),y.snapshot},onDeletePreset:async u=>{let y=await e.deletePerformancePreset(u);return await V(!0,!0),y},onApplyPreset:async(u,y)=>{let _=await e.applyPerformancePreset(u,y);return await V(!0,!0),_},onSaveRule:async u=>{let y=await e.savePerformanceRule(u);return await V(!0,!0),y.snapshot},onDeleteRule:async u=>{let y=await e.deletePerformanceRule(u);return await V(!0,!0),y},onToggleRule:async(u,y)=>{let _=await e.togglePerformanceRule(u,y);return await V(!0,!0),_.snapshot},onApplyTemplate:async u=>{let y=await e.applyPerformanceTemplate(u);return await V(!0,!0),y},onConfirm:(u,y,_="\u786E\u5B9A",X=!1)=>qe(y,u,_,X),onShowToast:u=>k(u)};async function re(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&Ce(t.performancePlan,ne);try{let y=await e.getPerformancePlans();Ce(y,ne)}catch(y){k(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${y.message}`)}}function pe(){if(!t||!t.snapshot){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let u=document.getElementById("fastForwardModal"),y=document.getElementById("fastForwardTargetHint");y&&(y.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,u.classList.remove("hidden")}function ue(u){let y=u.snapshot?(()=>{let{generatedAtUtc:_,...X}=u.snapshot;return X})():null;return JSON.stringify({hasActiveRepository:u.hasActiveRepository!==!1&&!!u.snapshot,activeRepositoryId:u.activeRepositoryId??null,repositories:u.repositories??[],userConfig:u.userConfig??null,snapshot:y,adapters:u.adapters,modelsByAdapter:u.modelsByAdapter,connectedWaiterTaskIds:u.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:u.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:u.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:u.pendingMergeRetryTaskIds,testQueue:u.testQueue,mergeQueue:u.mergeQueue,performancePlan:u.performancePlan})}function he(u,y){if(t){k(`${u}\uFF1A${y}`);return}E.className="tree-page",E.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(u)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(y)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let _=document.getElementById("retryBootBtn");_&&(_.onclick=()=>{V(!1,!0)})}function O(u){return!!(u&&u.hasActiveRepository!==!1&&u.snapshot)}function J(){if(!t)return;let u=t.repositories||[],y=document.getElementById("menuRepoMgrMeta");y&&(y.textContent=u.length>0?`${u.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let _=document.getElementById("menuPerfPlanMeta");if(_){let ye=t.performancePlan;ye?ye.enabled?ye.nextTrigger?_.textContent=`\u4E0B\u6B21 ${ye.nextTrigger.displayText}`:_.textContent=ye.presets.length>0?`${ye.presets.length} \u9884\u8BBE`:"":_.textContent="\u5DF2\u505C\u7528":_.textContent=""}if(!O(t)){c.textContent=u.length>0?`\u9009\u62E9\u4ED3\u5E93 (${u.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",g.classList.add("hidden"),le.classList.add("hidden"),P.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ye=(t.adapters||[]).filter(Wt=>Wt.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${ye}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",T.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("menuArchiveMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),D.textContent="\u{1F4E6} \u5F52\u6863\u7BB1 (0)",R.classList.contains("hidden")||Rt(R,t,H),B.classList.contains("hidden")||Ht(B,t,xe);return}g.classList.remove("hidden"),le.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:X,testQueue:Me,mergeQueue:Se}=t;c.textContent=`${X.repositoryName} \xB7 ${X.baseBranch} \u25BE`;let ve=Math.max(1,X.totalLogicalProcessors??16),Fe=X.testMaxCpuCores??0,vt=Fe>0&&Fe<ve?`${Fe}\u6838`:"\u6EE1\u6838",yt=document.getElementById("slotLiveDot");yt.className=X.dispatchPaused?"live-dot is-warn":X.activeSlotCount>0?"live-dot is-run":"live-dot";let bt=t.performancePlan?.currentMaxCpuPerformancePercent,Gn=bt!=null&&bt<100?` \xB7 CPU ${bt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${X.activeSlotCount}/${X.maxConcurrency} \xB7 ${vt}${Gn}`;let Ve=t.performancePlan?.recentEvents?.[0];x?Ve&&Ve.eventId!==b&&(b=Ve.eventId,Ve.triggerSource==="schedule"&&k(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${Ve.presetName}\u300D\uFF1A${Ve.summary}`)):(x=!0,b=Ve?.eventId||null);let Ft=Se?.active,kt=Se?.queued?.length??0,Nt=Me?.running||[],$t=Me?.queued?.length??0,Tt=document.getElementById("queueLiveDot"),wt=document.getElementById("queuePillText");if(T.classList.remove("is-active","is-test-running","is-warn"),Ft){T.classList.add("is-active"),Tt.className="live-dot is-merge";let ye=kt+$t;wt.textContent=`\u{1F500} #${Ft.taskId} ${Ft.stageLabel}${ye>0?` (+${ye})`:""}`}else if(Nt.length>0){T.classList.add("is-test-running"),Tt.className="live-dot is-test";let ye=Nt[0],Wt=(ye.totalStepCount||0)>0?` ${Math.min(ye.currentStepIndex||(ye.completedStepCount||0)+1,ye.totalStepCount)}/${ye.totalStepCount}`:"",Yn=ye.estimatedRemainingMs?` ~${Ee(ye.estimatedRemainingMs)}`:"",on=Math.max(0,Nt.length-1)+$t+kt;wt.textContent=`\u{1F9EA} #${ye.taskId}${Wt}${Yn}${on>0?` (+${on})`:""}`}else kt>0||$t>0?(T.classList.add("is-warn"),Tt.className="live-dot is-warn",wt.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${kt+$t}`):(Tt.className="live-dot",wt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let tn=document.getElementById("pauseDispatchBtn");tn.textContent=X.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",tn.className=X.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let nn=X.scheduledTasks||[],lt=nn.filter(ye=>ye.hasOverlapWarning),sn=nn.filter(ye=>ye.enabled).length;document.getElementById("menuScheduleMeta").textContent=lt.length>0?`\u26A0 ${lt.length} \u544A\u8B66`:sn>0?`${sn} \u542F\u7528`:"";let Ot=document.getElementById("toolsAlertBadge");lt.length>0?(Ot.textContent=String(lt.length),Ot.classList.remove("hidden")):Ot.classList.add("hidden");let an=X.archivedTaskCount??0;D.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${an})`,document.getElementById("menuArchiveMeta").textContent=`${an} \u6761`;let Kn=We(X.tags||[]),Jn=h.selectedTagId!==null?String(h.selectedTagId):"";W.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Kn.map(ye=>`<option value="${ye.tag.id}">${"\u3000".repeat(ye.depth)}${a(ye.tag.name)}</option>`)].join(""),W.value=Jn;let Ze=0;h.timePreset!=="all"&&Ze++,h.filterTerminalOnly||Ze++,h.includeChildTags||Ze++,oe.textContent=String(Ze),oe.classList.toggle("hidden",Ze===0);let Zn=Ze>0||!!h.search.trim()||h.selectedTagId!==null;te.classList.toggle("hidden",!Zn);let qt=X.activeTotalTaskCount??X.tasks.length;A.textContent=X.tasks.length===qt?`\u5F53\u524D ${qt} \u6761`:`\u663E\u793A ${X.tasks.length} / ${qt} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Le(lt),N.classList.contains("hidden")||Gt(N,t,H),R.classList.contains("hidden")||Rt(R,t,H),B.classList.contains("hidden")||Ht(B,t,xe)}function Le(u){if(!t)return;let{snapshot:y}=t,_=[];y.mergeLockTaskId&&_.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${y.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${y.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let Se of u)_.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Se.lastTaskId||0}" title="${a(Se.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${a(Se.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Se.skippedCount} \u6B21\uFF09
        </button>
      `);let X=y.staleSessionTaskIds||[];if(X.length>0&&_.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${X[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${X.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${X.slice(0,3).join(", #")}${X.length>3?"\u2026":""}\uFF09
        </button>
      `),_.length===0){P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML=`
      <div class="alert-strip-items">${_.join("")}</div>
      ${u.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,P.querySelectorAll("[data-alert-unlock-lock]").forEach(Se=>{Se.onclick=()=>{let ve=Number(Se.dataset.alertUnlockLock);(async()=>await qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${ve} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&H.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),P.querySelectorAll("[data-alert-schedule-task]").forEach(Se=>{Se.onclick=()=>{let ve=Number(Se.dataset.alertScheduleTask);ve>0?Y(ve,!1):t&&be.open(t)}}),P.querySelectorAll("[data-alert-jump-task]").forEach(Se=>{Se.onclick=()=>{Y(Number(Se.dataset.alertJumpTask),!1)}});let Me=P.querySelector("#alertOpenScheduleBtn");Me&&(Me.onclick=()=>{t&&be.open(t)})}function Re(){let u=new Map;return E.querySelectorAll("[data-col-scroll]").forEach(y=>{y.dataset.colScroll&&u.set(y.dataset.colScroll,y.scrollTop)}),{mainLeft:E.scrollLeft,mainTop:E.scrollTop,colScrolls:u}}function Je(u){E.scrollLeft=u.mainLeft,E.scrollTop=u.mainTop,E.querySelectorAll("[data-col-scroll]").forEach(y=>{let _=y.dataset.colScroll;_&&u.colScrolls.has(_)&&(y.scrollTop=u.colScrolls.get(_))})}function w(){if(!t)return;if(J(),!O(t)){S.classList.add("force-hidden"),Nn(E,t,e,{onRepositoryChanged:async()=>{se(),await V(!1,!0)},onUserConfigUpdated:async()=>{await V(!1,!0)}});return}r||(r=!0,o=t.snapshot.tasks.some(_=>_.status==="Failed"||_.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let u=Re();i==="board"?(S.classList.remove("force-hidden"),_n(E,S,t,{activeMobileTab:o,doneColumnCollapsed:l,cancelledExpanded:f},{onSelectTask:y=>{Y(y,!1)},onForceWake:y=>{(async()=>{try{await e.forceWake(y,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${y} \u5DF2\u5F3A\u5236\u5524\u9192`),await V(!1,!0)}catch(_){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${_.message}`)}})()},onApprovePlan:y=>{(async()=>{try{await e.approvePlan(y,!0),k(`\u5DE5\u5355 #${y} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await V(!1,!0)}catch(_){k(`\u6279\u51C6\u5931\u8D25\uFF1A${_.message}`)}})()},onRetryTask:y=>{(async()=>{try{await e.retryTask(y),k(`\u5DE5\u5355 #${y} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await V(!1,!0)}catch(_){k(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${_.message}`)}})()},onStartTaskNow:y=>{(async()=>{try{await e.startTaskNow(y),k(`\u5DE5\u5355 #${y} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await V(!1,!0)}catch(_){k(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${_.message}`)}})()},onArchiveTask:(y,_)=>{(async()=>{try{let X=await e.archiveTask(y,_);k(X.message||(_?`\u5DE5\u5355 #${y} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${y} \u5DF2\u53D6\u6D88\u5F52\u6863`)),_&&s===y&&de(),await V(!1,!0),Q.refreshIfOpen()}catch(X){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${X.message}`)}})()},onBulkArchiveDone:y=>{y.length&&(async()=>{k(`\u6B63\u5728\u5F52\u6863 ${y.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let _=await e.archiveTasksBatch(y,!0);s!==null&&y.includes(s)&&de(),k(_.message||`\u5DF2\u5F52\u6863 ${_.archivedTaskCount??y.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await V(!1,!0),Q.refreshIfOpen()}catch(_){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${_.message}`)}})()},onMobileTabChange:y=>{o=y,w()},onToggleDoneCollapsed:()=>{l=!l,w()},onToggleCancelledExpanded:()=>{f=!f,w()}}),Je(u)):i==="tree"?(S.classList.add("force-hidden"),en(E,t,y=>{Y(y,!1)},y=>{t&&ge.openCreate(t,y)}),Je(u)):(S.classList.add("force-hidden"),n?Vn(E,n,t.snapshot.tags||[],{onSelectTask:y=>{Y(y,!1)},includeArchived:$,onToggleIncludeArchived:()=>{$=!$,V(!1,!0)}}):(E.className="tree-page",E.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),At(),$e.refresh(t),Pe.refresh(t),be.refresh(t)}async function Y(u,y){try{s=u;let _=await e.getTask(u),X=new Map((t?.snapshot.tasks||[]).map(ve=>[ve.id,ve])),Me=t?.mergeQueue?.active??null,Se=t?.mergeQueue?.queued?.find(ve=>ve.taskId===u);wn(_,e,{onRefresh:()=>V(!0,!0),onSelectTask:ve=>{Y(ve,!1)},onEditTask:(ve,Fe)=>{t&&ge.openEdit(t,ve,Fe)},onCreateSubtask:ve=>{t&&ge.openCreate(t,ve)},onOpenDocument:ve=>{ie.openDocument(ve)},onOpenTaskLogs:ve=>{fe.openLiveLogs(ve)},onOpenTestLogFile:ve=>{let Fe=ve.startsWith("run-")?`${ve}.log`:`run-${ve}.log`;fe.openLogFile("test",Fe)},onCloseDrawer:de},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:X,activeMerge:Me,mergeQueueEntry:Se}),At()}catch(_){y||k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${_.message}`)}}async function V(u=!1,y=!1){if(!v){v=!0;try{let _=_t(h,!1),X=await e.getSnapshot(_),Me=ue(X),Se=y||!t||Me!==M;t=X,M=Me;let ve=!1;if(i==="timeline"&&O(t)){let Fe=_t(h,$),vt=await e.getTimeline(Fe),yt=JSON.stringify(vt);ve=y||!n||yt!==d,n=vt,d=yt}Se||ve?w():J(),s!==null&&O(t)&&await Y(s,!0)}catch(_){let X=_.message||String(_);t?u||k(`\u5237\u65B0\u5931\u8D25\uFF1A${X}`):he("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",X)}finally{v=!1}}}let me=(u,y,_)=>{let X=u.classList.contains("hidden");if(z(u),!X){u.classList.add("hidden");return}_&&_(),u.classList.remove("hidden"),Fn(u,y)},xe={onSwitchRepo:async u=>{try{let y=await e.switchRepository(u);k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${y.repository.name}`),se(),await V(!1,!0)}catch(y){k(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${y.message}`)}},onOpenManager:u=>{ae.open(t,u)}};c.onclick=u=>{u.stopPropagation(),me(B,c,()=>{t&&Ht(B,t,xe)})},T.onclick=u=>{if(u.stopPropagation(),!O(t)){ae.open(t,"repos");return}me(N,T,()=>{t&&Gt(N,t,H)})},F.onclick=u=>{u.stopPropagation(),me(R,F,()=>{t&&Rt(R,t,H)})},j.onclick=u=>{u.stopPropagation(),me(p,j)},Z.onclick=u=>{u.stopPropagation(),me(C,Z)},document.addEventListener("click",u=>{let y=u.target;!B.contains(y)&&!N.contains(y)&&!R.contains(y)&&!p.contains(y)&&!C.contains(y)&&z()}),document.getElementById("refreshBtn").onclick=()=>{V(!1,!0)},document.getElementById("createBtn").onclick=()=>{z(),O(t)&&ge.openCreate(t,null)},D.onclick=()=>{z(),O(t)&&Q.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{z(),ae.open(t,"repos")},document.getElementById("menuArchiveBtn").onclick=()=>{z(),O(t)?Q.open():k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuPerfPlanBtn").onclick=()=>{z(),re()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{z(),pe()},document.getElementById("menuScheduleBtn").onclick=()=>{z(),O(t)?be.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{z(),O(t)?$e.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{z(),O(t)?Pe.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{z(),fe.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(z(),!O(t)){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",u=>{u.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",u=>{u.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let u=document.getElementById("confirmFastForwardBtn"),y=document.getElementById("fastForwardCleanUntracked").checked;u.disabled=!0,u.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(y).then(_=>(document.getElementById("fastForwardModal").classList.add("hidden"),k(_.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),V(!1,!0))).catch(_=>{k(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${_.message}`)}).finally(()=>{u.disabled=!1,u.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=de,document.getElementById("detailDrawer").addEventListener("click",u=>{u.target===document.getElementById("detailDrawer")&&de()});let Te=u=>{i!==u&&(i=u,w(),u==="timeline"&&V(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Te("board"),document.getElementById("viewTreeBtn").onclick=()=>Te("tree"),document.getElementById("viewTimelineBtn").onclick=()=>Te("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let u=!t.snapshot.dispatchPaused;H.onUpdateRuntime(u).then(()=>{k(u?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},ce.onchange=()=>{h.timePreset=ce.value,G.classList.toggle("hidden",h.timePreset!=="custom"),V(!1,!0)},ee.onchange=()=>{h.customFrom=ee.value,V(!1,!0)},I.onchange=()=>{h.customTo=I.value,V(!1,!0)},q.onchange=()=>{h.filterTerminalOnly=q.checked,V(!1,!0)},W.onchange=()=>{h.selectedTagId=W.value?Number(W.value):null,V(!1,!0)},L.onchange=()=>{h.includeChildTags=L.checked,V(!1,!0)},U.oninput=()=>{h.search=U.value,window.clearTimeout(m),m=window.setTimeout(()=>{V(!0,!0)},250)},te.onclick=()=>{h.timePreset="all",h.customFrom="",h.customTo="",h.filterTerminalOnly=!0,h.search="",h.selectedTagId=null,h.includeChildTags=!0,ce.value="all",G.classList.add("hidden"),ee.value="",I.value="",q.checked=!0,W.value="",L.checked=!0,U.value="",V(!1,!0)},document.getElementById("attachForm").addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let y=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${y.id}`),await V(!1,!0)}catch(y){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${y.message}`)}})()}),window.addEventListener("keydown",u=>{let y=u.target?.tagName,_=y==="INPUT"||y==="TEXTAREA"||y==="SELECT";if(u.key==="Escape"){z();for(let X of["repoManagerModal","taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let Me=document.getElementById(X);if(Me&&!Me.classList.contains("hidden")){Me.classList.add("hidden");return}}if(s!==null){de();return}Q.isOpen()&&Q.close();return}_||u.ctrlKey||u.metaKey||u.altKey||(u.key==="/"?(u.preventDefault(),U.focus(),U.select()):u.key==="1"?Te("board"):u.key==="2"?Te("tree"):u.key==="3"&&Te("timeline"))}),window.addEventListener("error",u=>{he("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",u.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",u=>{let y=u.reason instanceof Error?u.reason.message:String(u.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");he("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",y)}),(async()=>{try{await e.connect(u=>{t=u,M=ue(u),w()},()=>{V(!0,!1)},u=>{let y=document.getElementById("bootSubText");y&&!t&&(y.textContent=u)}),t||await V(!1,!0)}catch(u){he("\u8FDE\u63A5 AgentBoard \u5931\u8D25",u.message||String(u))}})()}function it(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function K(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Dt=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return K(`/api/board${it(t)}`)}listArchivedTasks(t){return K(`/api/tasks/archived${it(t)}`)}getTask(t){return K(`/api/tasks/${t}`)}createTask(t){return K("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return K(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return K("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return K(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return K(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return K(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return K(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return K(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return K(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return K(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return K(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return K(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return K("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return K(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return K(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return K(`/api/analytics/timeline${it(t)}`)}inspectCommits(t){return K(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return K(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return K(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return K(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return K(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return K(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return K(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return K(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=s||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return K(`/api/logs${it(t)}`)}listLogFiles(t="all"){return K(`/api/logs/files${it({kind:t})}`)}readLogFileTail(t,n,s=400){return K(`/api/logs/files/content${it({kind:t,file:n,tailLines:s})}`)}createTag(t){return K("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return K(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return K(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,s,i){return K("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return K(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,o){return K("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return K("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return K("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return K("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return K("/api/performance-plans")}setPerformancePlanEnabled(t){return K("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return K("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return K("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return K("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return K("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return K(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return K(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return K(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return K(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return K(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return K("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return K("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return K(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return K(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return K("/api/repos")}addOrCreateRepository(t){return K("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return K(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return K(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return K(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return K("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}};Qn(new Dt);})();
