(()=>{function Ne(e){let t=e?.config?.defaultAdapter?.trim();if(t)return t;let n=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(n)return n;let s=e?.adapters?.[0]?.name?.trim();return s||"antigravity"}var Wt=[{key:"failed",title:"\u9700\u4ECB\u5165",dotColor:"var(--err)",statuses:["Failed"],columnClass:"column-urgent"},{key:"plan_ready",title:"\u5F85\u6279\u65B9\u6848",dotColor:"var(--warn)",statuses:["PlanReady"],columnClass:"column-plan"},{key:"active",title:"\u6267\u884C\u4E2D",dotColor:"var(--accent)",statuses:["Planning","Running","Waiting"]},{key:"merge",title:"\u5408\u5E76\u961F\u5217",dotColor:"var(--cyan)",statuses:["MergeQueued"]},{key:"backlog",title:"\u5F85\u6D3E\u53D1",dotColor:"#8c97ad",statuses:["Queued","Blocked","Draft"]},{key:"done",title:"\u5DF2\u5B8C\u6210",dotColor:"var(--ok)",statuses:["Done","Cancelled"],collapsible:!0}],ke={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u6279\u65B9\u6848",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ze={Draft:"#59657d",Blocked:"#6b7280",Queued:"#8b95a9",Planning:"#a78bfa",PlanReady:"#f0ad3e",Running:"#5e8bff",Waiting:"#f97316",MergeQueued:"#22d3ee",Done:"#30c48d",Failed:"#f26874",Cancelled:"#64748b"},rn={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Oe(e){return e?e.slice(0,10):""}function xe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function wt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${s}:${i}`}function Ut(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${o}:${r}`}function Ee(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Me(e){return e==null||!Number.isFinite(e)?"":Ee(Math.max(0,e)/1e3)}function Pt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ee(t)}`}var on=4500,Yn=1e4;function Xn(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function $(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Xn(e),i=t?.durationMs??(s?Yn:on);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??on)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s),n.innerHTML=`<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">\u2715</button>`;let l=n.querySelector(".toast-close-btn");l&&(l.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function He(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){$(e);return}navigator.clipboard.writeText(e).then(()=>$(`${t}\uFF1A${e}`)).catch(()=>$(e))}function We(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,y=t.get(l)||[];y.push(r),t.set(l,y)}for(let r of t.values())r.sort((l,y)=>l.sortOrder-y.sortOrder||l.id-y.id);let s=[],i=new Set,o=(r,l,y)=>{let T=t.get(r)||[];for(let v of T){if(i.has(v.id))continue;i.add(v.id);let m=y?`${y} / ${v.name}`:v.name;s.push({tag:v,depth:l,fullPath:m}),o(v.id,l+1,m)}};return o(null,0,""),s}function jt(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date;if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString()}else if(e.timePreset==="7d")n.fromUtc=new Date(s.getTime()-7*864e5).toISOString();else if(e.timePreset==="30d")n.fromUtc=new Date(s.getTime()-30*864e5).toISOString();else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}function qe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A"){let s=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),r=document.getElementById("confirmModalOkBtn"),l=document.getElementById("confirmModalCancelBtn"),y=document.getElementById("confirmModalCloseBtn");return!s||!i||!o||!r||!l||!y?Promise.resolve(!1):(i.textContent=t,o.textContent=e,r.textContent=n,s.classList.remove("hidden"),new Promise(T=>{let v=!1,m=d=>{v||(v=!0,s.classList.add("hidden"),r.onclick=null,l.onclick=null,y.onclick=null,s.onclick=null,window.removeEventListener("keydown",I,!0),T(d))},I=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),m(!1))};r.onclick=()=>m(!0),l.onclick=()=>m(!1),y.onclick=()=>m(!1),s.onclick=d=>{d.target===s&&m(!1)},window.addEventListener("keydown",I,!0),r.focus()}))}function lt(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var Qe=40;function ln(e,t){let n=document.getElementById("archiveDrawer"),s=document.getElementById("archiveDrawerTitle"),i=document.getElementById("archiveSearchInput"),o=document.getElementById("archiveSummaryText"),r=document.getElementById("archiveListContainer"),l=document.getElementById("archivePrevBtn"),y=document.getElementById("archiveNextBtn"),T=document.getElementById("archivePageInfo"),v=0,m=0,I="",d,b=!1,x=()=>!n.classList.contains("hidden");async function f(){if(!b){b=!0,r.innerHTML='<div class="empty-col">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u5DF2\u5F52\u6863\u5DE5\u5355...</div>';try{let M=await e.listArchivedTasks({search:I.trim()||void 0,limit:Qe,offset:v});m=M.totalCount,s.textContent=`\u5DF2\u5F52\u6863\u5386\u53F2\u5DE5\u5355\uFF08\u5171 ${m} \u6761\uFF09`,E(M.tasks)}catch(M){r.innerHTML=`<div class="banner banner-err">\u52A0\u8F7D\u5F52\u6863\u7BB1\u5931\u8D25\uFF1A${a(M.message)}</div>`}finally{b=!1}}}function E(M){let P=m===0?0:v+1,A=Math.min(m,v+M.length);o.textContent=m>0?`\u6309\u5F52\u6863\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u7B2C ${P}\u2013${A} \u6761\uFF0C\u5171 ${m} \u6761\uFF08\u4E3B\u770B\u677F\u5DF2\u9ED8\u8BA4\u9690\u85CF\u8FD9\u4E9B\u5386\u53F2\u5DE5\u5355\uFF09`:I.trim()?"\u6CA1\u6709\u5339\u914D\u641C\u7D22\u6761\u4EF6\u7684\u5DF2\u5F52\u6863\u5DE5\u5355\u3002":"\u76EE\u524D\u8FD8\u6CA1\u6709\u5DF2\u5F52\u6863\u5DE5\u5355\u3002";let W=Math.max(1,Math.ceil(m/Qe)),R=Math.floor(v/Qe)+1;if(T.textContent=`\u7B2C ${R} / ${W} \u9875`,l.disabled=v<=0,y.disabled=v+Qe>=m,M.length===0){r.innerHTML='<div class="empty-col">\u6682\u65E0\u5DF2\u5F52\u6863\u5DE5\u5355</div>';return}r.innerHTML=M.map(g=>`
      <div class="archive-row" data-archive-open="${g.id}">
        <div class="archive-row-main">
          <div class="archive-row-top">
            <span class="task-key task-key-sm">#${g.id}</span>
            <span class="status-badge st-${a(g.status)}">${a(ke[g.status]||g.status)}</span>
            <span class="archive-row-title" title="${a(g.title)}">${a(g.title)}</span>
          </div>
          <div class="card-meta">
            <span class="text-muted">\u5F52\u6863\u4E8E ${a(xe(g.archivedAtUtc||g.updatedAtUtc))}</span>
            ${g.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(g.mergedCommitHash))}</span>`:""}
            ${g.deliveredBranchHash&&!g.mergedCommitHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(g.deliveredBranchHash))}</span>`:""}
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-unarchive-id="${g.id}" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">\u{1F4E4} \u6062\u590D</button>
      </div>
    `).join(""),r.querySelectorAll("[data-archive-open]").forEach(g=>{g.onclick=()=>t.onSelectTask(Number(g.dataset.archiveOpen))}),r.querySelectorAll("[data-unarchive-id]").forEach(g=>{g.onclick=B=>{B.stopPropagation();let c=Number(g.dataset.unarchiveId);(async()=>{try{let p=await e.archiveTask(c,!1,!1);$(p.message||`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`),await f(),await t.onBoardChanged()}catch(p){$(`\u53D6\u6D88\u5F52\u6863\u5931\u8D25\uFF1A${p.message}`)}})()}})}return document.getElementById("closeArchiveDrawerBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("archiveRefreshBtn").onclick=()=>{f()},n.addEventListener("click",M=>{M.target===n&&n.classList.add("hidden")}),l.onclick=()=>{v<=0||(v=Math.max(0,v-Qe),f())},y.onclick=()=>{v+Qe>=m||(v+=Qe,f())},i.oninput=()=>{I=i.value,v=0,window.clearTimeout(d),d=window.setTimeout(()=>{f()},260)},{open:()=>{v=0,n.classList.remove("hidden"),f()},close:()=>{n.classList.add("hidden")},isOpen:x,refreshIfOpen:()=>{x()&&f()}}}function dn(e,t){return t.priority-e.priority||e.id-t.id}function xt(e,t){if(e.length<=1)return{nodes:e.map(g=>({task:g,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(g.dependencyIds||[]).filter(B=>B!==g.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(g=>g.id)),s=new Map(e.map(g=>[g.id,g])),i=new Map,o=new Map,r=new Map,l=new Map,y=new Map;for(let g of e)i.set(g.id,[]),o.set(g.id,[]),r.set(g.id,[]),l.set(g.id,0),y.set(g.id,[]);let T=new Map,v=(g,B)=>{let c=T.get(g);if(c)return c;if(B.has(g))return new Set;B.add(g);let p=new Set,w=t?.get(g);if(w)for(let N of w.dependencyIds||[])if(n.has(N))p.add(N);else for(let U of v(N,B))p.add(U);return B.delete(g),T.set(g,p),p},m=!1;for(let g of e){let B=new Set,c=i.get(g.id),p=o.get(g.id),w=r.get(g.id);for(let N of g.dependencyIds||[])if(N!==g.id){if(n.has(N))c.includes(N)||c.push(N),B.add(N);else if(w.includes(N)||w.push(N),t){let U=v(N,new Set);for(let J of U)J!==g.id&&!c.includes(J)&&!p.includes(J)&&(p.push(J),B.add(J))}}for(let N of B)m=!0,y.get(N).push(g.id),l.set(g.id,(l.get(g.id)||0)+1)}let I=new Map,d=[];for(let g of e)I.set(g.id,0),(l.get(g.id)||0)===0&&d.push(g);let b=()=>{d.sort((g,B)=>(I.get(g.id)||0)-(I.get(B.id)||0)||dn(g,B))};b();let x=[];for(;d.length>0;){let g=d.shift();x.push(g.id);let B=I.get(g.id)||0,c=!1;for(let p of y.get(g.id)||[]){let w=Math.max(I.get(p)||0,B+1);I.set(p,w);let N=(l.get(p)||0)-1;l.set(p,N),N===0&&(d.push(s.get(p)),c=!0)}c&&b()}let f=new Set(x),E=x.reduce((g,B)=>Math.max(g,I.get(B)||0),0),M=e.filter(g=>!f.has(g.id)),P=M.length>0;P&&M.sort((g,B)=>(l.get(g.id)||0)-(l.get(B.id)||0)||dn(g,B));let A=[];for(let g of x)A.push({task:s.get(g),waveIndex:I.get(g)||0,inSiblingDeps:i.get(g)||[],indirectSiblingDeps:o.get(g)||[],externalDeps:r.get(g)||[],inCycle:!1});let W=x.length>0?E+1:0;for(let g of M)A.push({task:g,waveIndex:W,inSiblingDeps:i.get(g.id)||[],indirectSiblingDeps:o.get(g.id)||[],externalDeps:r.get(g.id)||[],inCycle:!0});let R=A.length>0?Math.max(...A.map(g=>g.waveIndex))+1:0;return{nodes:A,waveCount:R,hasInternalDeps:m,hasCycle:P}}var es=25*1024*1024;function dt(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function mn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function cn(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ts(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${s}${i}`,{type:e.type||"application/octet-stream"})}function ts(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Ye(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(cn(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(cn(s))}return t}function ns(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function ct(e,t,n){let s=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){$(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){$(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>es){$(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),o++}return s}function _t(e,t,n){if(!e||e.length===0)return"";let s=e.filter(T=>T.isImage),i=e.filter(T=>!T.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(T=>{let v=t.getCachedAttachmentPreviewUrl(T),m=v?`src="${a(v)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(T.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(T.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${a(T.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(T.id)}" ${m} alt="${a(T.fileName)}" loading="lazy" />
                ${v?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(T.fileName)} (${dt(T.sizeBytes)})">${a(T.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(T.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B\u4F1A\u8BDD read_file \u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(T.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(T.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",y=i.length>0?`
      <div class="att-file-list">
        ${i.map(T=>`
          <div class="att-file-row" data-att-id="${a(T.id)}">
            <span class="att-file-icon">${mn(T)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(T.fileName)}">${a(T.fileName)}</span>
              <span class="att-size">${dt(T.sizeBytes)} \xB7 ${a(T.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(T.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(T.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(T.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${y}</div>`}function St(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${mn(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${dt(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${i}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${dt(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function ss(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=s.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(y=>{i.src=y,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let y=i.parentElement?.querySelector(".att-img-loading");y&&(y.textContent="\u9884\u89C8\u5931\u8D25")}))})}function Xe(e,t,n,s){let i=new Map(t.map(o=>[o.id,o]));ss(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?ut(l,n):n.downloadAttachment(l).catch(y=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${y.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&He(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(y=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${y.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(y=>$(`\u5220\u9664\u5931\u8D25\uFF1A${y.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(y=>$(`\u79FB\u9664\u5931\u8D25\uFF1A${y.message}`))}})}var un=!1;function ut(e,t){let n=document.getElementById("imageLightbox"),s=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),r=document.getElementById("lightboxCopyPathBtn"),l=document.getElementById("lightboxDownloadBtn"),y=document.getElementById("closeLightboxBtn");if(!n||!s||!i||!o)return;i.textContent=`${e.fileName} (${dt(e.sizeBytes)})`,o.textContent=e.storagePath,s.alt=e.fileName;let T=t.getCachedAttachmentPreviewUrl(e);T?s.src=T:(s.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{s.src=m}).catch(m=>{$(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${m.message}`)}));let v=()=>{n.classList.add("hidden")};y&&(y.onclick=v),n.onclick=m=>{m.target===n&&v()},r&&(r.onclick=()=>He(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),l&&(l.onclick=()=>{t.downloadAttachment(e).catch(m=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${m.message}`))}),un||(un=!0,window.addEventListener("keydown",m=>{m.key==="Escape"&&!n.classList.contains("hidden")&&v()})),n.classList.remove("hidden")}function _e(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=ns(s.dataTransfer);i.length>0&&t(i)}}function et(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function tt(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5DF2\u5B8C\u6210 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),y=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",T=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(T)} \xB7 ${n}%</span>
        ${y}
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
        <span>\u5B50\u5355 ${a(T)} ${y}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function pn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function gn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function hn(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function fn(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,o=1/n*100,l=t.find(T=>T.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let T=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),v=Math.min(.95,Math.max(.08,T/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*v))),basePct:i,spanPct:o,currentStepEstMs:l}}let y=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(y/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function mt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ee(Math.max(0,(s-n)/1e3))}function as(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${Me(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Me(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(i)}</span>`}).join("")}
    </div>
  `}function It(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),o=Array.from({length:s},(v,m)=>`<span class="merge-stage-seg ${m+1<i?"is-done":m+1===i?"is-active":""}"></span>`).join(""),r=mt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",y=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${a(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",T=n&&n.status==="Running"?pt(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${a(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(r)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${y}
      </div>
      ${T}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Me(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function pt(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=hn(e);if(e.status==="Running"){let o=fn(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),y=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",v=e.plannedSteps?.find(f=>f.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,m=e.startedAtUtc||"",I=e.estimatedTotalMs||0,d=mt(m),b=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"",x=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${i} ${y}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||v}`)}">
        <div class="test-progress-head">
          <span>${a(i)} \xB7 <strong>${a(v)}</strong> (${a(y)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(m)}"
            data-live-est-ms="${I>0?I:""}">${a(d)}${a(b)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${x}"
            style="width:${o.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||m)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?as(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Me(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${a(i)}\u6392\u961F <strong>${a(o)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=mt(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function vn(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,y)=>`<span class="merge-stage-seg ${y+1<s?"is-done":y+1===s?"is-active":""}"></span>`).join(""),o=mt(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Me(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function yn(e){if(!e)return"";let t=hn(e),n=fn(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=mt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",y=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,T=y?`
      <div class="test-step-list">
        ${y.map(m=>{let I=m.status==="Succeeded"?"is-pass":m.status==="Running"?"is-run":m.status==="Failed"?"is-fail":"is-pending",d=m.status==="Succeeded"?"\u2713":m.status==="Running"?"\u27F3":m.status==="Failed"?"\u2715":"\u25CB",b="";if(m.actualDurationMs)b=`${(m.actualDurationMs/1e3).toFixed(1)}s${m.exitCode!==null&&m.exitCode!==void 0&&m.exitCode!==0?` \xB7 exit=${m.exitCode}`:""}`;else if(m.status==="Running"){let x=m.estimatedDurationMs?` / \u9884\u8BA1 ~${Me(m.estimatedDurationMs)}`:"";b=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(x)}">\u8FDB\u884C\u4E2D${a(x)}</span>`}else m.estimatedDurationMs?b=`\u9884\u8BA1 ~${Me(m.estimatedDurationMs)}`:b=m.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${I}" title="${a(m.command)}">
              <span>${d} [${m.index}] <strong>${a(m.shortLabel)}</strong> <span class="text-faint mono">${a(m.command)}</span></span>
              <span class="test-progress-meta">${b}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((m,I)=>`
            <div class="test-step-item ${m.succeeded?"is-pass":"is-fail"}">
              <span>${m.succeeded?"\u2713":"\u2715"} [${I+1}] ${a(m.command)}</span>
              <span class="test-progress-meta">exit=${m.exitCode} \xB7 ${(m.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",v=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Me(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Me(e.estimatedRemainingMs)}`:"";return`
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
        ${T}
      </div>
    </div>
  `}var zt=null,$n=new Map,Et=new Set,Mt=new Map,ze=0;function kn(){zt=null,ze=0}function Tn(e,t,n,s){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),y=document.getElementById("detailId");y.textContent=`#${r.id}`,y.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,y.onclick=()=>He(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let T=document.getElementById("detailStatus");if(T.textContent=ke[r.status]||r.status,T.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(zt===r.id&&!!l.querySelector("#detailSlotTop"))){zt=r.id,l.innerHTML=`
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
    `;let b=$n.get(r.id);if(b){let x=document.getElementById("commitInspectArea");x&&(x.innerHTML=Pn(b))}rs(r.id,t,n)}let m=l.scrollTop,I=document.getElementById("detailMsgList"),d=I.scrollTop;wn(e,t,n,s,o),l.scrollTop=m,I.scrollTop=d,document.getElementById("detailDrawer").classList.remove("hidden")}function wn(e,t,n,s,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:y,mergeWaiterConnected:T,pendingMergeRetry:v,isStaleSession:m,sessionActivity:I}=e,d=o.task,b=[];if(["Done","Cancelled"].includes(d.status)||b.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),d.status==="Draft"&&b.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),d.status==="Queued"){let k=(o.prerequisites||[]).filter(pe=>pe.status!=="Done"&&pe.status!=="Cancelled"),F=k.length>0,be=F?`\u524D\u7F6E\u4F9D\u8D56 ${k.map(pe=>`#${pe.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";b.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${F?"disabled":""} title="${a(be)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}d.status==="Waiting"&&b.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),d.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(d.status)&&b.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),d.status==="PlanReady"&&b.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),d.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(d.status)&&b.push(`<button type="button" class="btn btn-sm" id="actMerge">${d.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(d.status)&&b.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let x=d.executionMode!=="ExternalSession"&&["Running","Planning"].includes(d.status)&&!d.sessionId,f=r==="NotFound";d.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(d.status)&&(m||x||f)&&b.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(d.status==="Failed"||d.status==="Cancelled")&&b.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),b.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let M=(o.subtasks?.length||0)>0;d.isArchived?(b.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),M&&b.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(b.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),M&&b.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let P=[];d.isArchived&&P.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${xe(d.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),v&&P.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let A=s.schedules.filter(k=>k.hasOverlapWarning&&k.lastTaskId===d.id);for(let k of A)P.push(`<div class="banner banner-err">\u26A0 ${a(k.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${k.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);x?P.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):f?P.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):m&&P.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!y&&P.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let W=s.activeMerge&&s.activeMerge.taskId===d.id?s.activeMerge:null,R=d.status==="MergeQueued"||W?vn(W,s.mergeQueueEntry):"",g=yn(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${b.join("")}</div>
    ${P.join("")}
    ${R}
    ${g}
  `;let B=o.tags?.length?o.tags.map(k=>`<span class="tag tag-custom" style="border-color:${a(k.color)};color:${a(k.color)};">${a(k.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',c=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${a(ke[o.parentTask.status]||o.parentTask.status)}] ${a(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',p=d.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${d.waitingForTaskIds?.length?d.waitingForTaskIds.map(k=>`#${k}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${a(d.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${a(Pt(d.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${y?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${d.waitReason?`<br/>\u539F\u56E0\uFF1A${a(d.waitReason)}`:""}
      </div>
    `:"",w=d.scheduledTaskId?s.schedules.find(k=>k.id===d.scheduledTaskId):null,N=d.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${a(w?`${w.name} (#${w.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${d.scheduledTaskId}`)}</span>
        ${d.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${a(d.scheduledIssueKey)}</span>`:""}
        ${ds(w)}
      </div>
    `:"",U=d.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${T?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",J=Array.from(new Set([...d.sessionIds||[],...d.sessionId?[d.sessionId]:[]].filter(Boolean))),re=J.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${J.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${J.map(k=>`<code>${a(k)}</code>`).join("\u3001")}</div>`:"",ue=os(o.stageSpans||[]),V=o.attachments||[],ee=o.workspaceFiles||[],S=o.storageDirPath||"",j=!["Done","Cancelled"].includes(d.status)&&!d.isArchived,C=d.walkthroughDocPath?ee.find(k=>k.relativePath.toLowerCase()===d.walkthroughDocPath.toLowerCase()):ee.find(k=>k.role==="walkthrough"),_=d.planDocPath?ee.find(k=>k.relativePath.toLowerCase()===d.planDocPath.toLowerCase()):ee.find(k=>k.role==="plan"),L=d.requireWalkthrough||C?`
      <div class="section">
        <div class="wt-banner-card ${C?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${C?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${C?`${a(C.relativePath)} \xB7 ${(C.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${a(xe(C.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${C?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${j?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${C?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",te=ee.filter(k=>!k.isImage),ae=te.length>0?`
      <div class="ws-file-list">
        ${te.map(k=>{let F=k.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':k.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':k.isMarkdown?'<span class="tag">MD</span>':k.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',be=k.sizeBytes<1024?`${k.sizeBytes} B`:`${(k.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(k.relativePath)}" data-ws-istext="${k.isText?"1":"0"}" title="${a(k.storagePath)}">
                ${F}
                <span class="ws-file-path">${a(k.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${be}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${k.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(k.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${k.isText&&j?`<button type="button" class="btn btn-xs" data-ws-edit="${a(k.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(k.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${j?`<button type="button" class="btn btn-xs" data-ws-delete="${a(k.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",H=V.filter(k=>k.isImage),K=ee.filter(k=>k.isImage&&!H.some(F=>F.id===k.attachmentId)),se=V.filter(k=>!k.isImage&&!ee.some(F=>F.attachmentId===k.id)),X=[...H,...se],de=X.length>0?_t(X,t,{canDelete:j}):"",he=K.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${K.map(k=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(k.relativePath)}" title="${a(k.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${a(k.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(k.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(k.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(k.relativePath)}">\u2B07</button>
              ${j?`<button type="button" class="btn btn-xs" data-ws-delete="${a(k.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Te=Math.max(ee.length,V.length),Se=Te===0?`<div class="text-muted" style="font-size:12px;">${j?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${L}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${a(d.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${Te}\uFF09</h3>
        <div class="action-bar">
          ${_?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${j?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${S?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(S)}">\u{1F4C1} ${a(S)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${ae}
      <div id="detailTaskAttGallery">${de}</div>
      ${he}
      ${Se}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${B}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${c}</div>
        ${N}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${d.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":d.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${d.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${d.priority} \xB7 ${d.requireWalkthrough?"\u5F3A\u5236 Walkthrough":"Walkthrough \u53EF\u9009"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${a(d.adapterName)} / <strong>${a(d.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${a(d.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${d.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${U}
        ${p}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${a(d.sessionTitle||"-")}${r?` [${a(r)}]`:""}${ls(I)}<br/>
          ${I?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${a(xe(I.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${a(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${re}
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
    ${ue}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(k=>!k.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let oe=document.getElementById("detailMsgList"),ge=[];oe.innerHTML=(o.messages||[]).length>0?o.messages.map(k=>{let F=k.senderRole==="User"?"\u7528\u6237":k.fromTaskId?`\u5DE5\u5355 #${k.fromTaskId}`:k.senderRole,be=k.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':k.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',pe=k.attachments||[];pe.length>0&&ge.push(...pe);let $e=pe.length>0?`<div class="msg-attachments">${_t(pe,t,{canDelete:!1,compact:!0})}</div>`:"",u=k.content?`<div class="msg-body">${a(k.content)}</div>`:pe.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${k.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(F)}</strong> \xB7 <span class="tag">${a(rn[k.kind]||k.kind)}</span> ${be}</span>
              <span class="text-muted">${xe(k.createdAtUtc)}</span>
            </div>
            ${u}
            ${$e}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ge.length>0&&Xe(oe,ge,t);let fe=new Map(s.allTasksById);for(let k of o.subtasks||[])fe.set(k.id,k);let Q=(o.subtasks||[]).filter(k=>!k.isArchived),D=(o.subtasks||[]).filter(k=>k.isArchived),ne=o.subtaskProgress||et(o.subtasks||[]),ie=tt(ne,"detail"),me=k=>{if(k.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let F=xt(k,fe),be=F.hasInternalDeps&&F.waveCount>1,pe=new Map;for(let h of F.nodes)pe.set(h.waveIndex,(pe.get(h.waveIndex)||0)+1);let $e=-1,u=[];F.hasCycle&&u.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let h of F.nodes){if(be&&h.waveIndex!==$e){$e=h.waveIndex;let we=pe.get(h.waveIndex)||1,Pe=h.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${h.waveIndex+1} \u6279${we>1?` \xB7 \u53EF\u5E76\u884C \xD7${we}`:""}`;u.push(`<div class="wave-group-head"><span class="wave-pill">${a(Pe)}</span></div>`)}let O=h.task,Y=[...h.inSiblingDeps.map(we=>bn(we,fe,!1)),...h.externalDeps.map(we=>bn(we,fe,!0))].join("");u.push(`
        <div class="subtask-row" data-jump-task="${O.id}">
          <span class="task-key task-key-sm">#${O.id}</span>
          <span class="status-badge st-${a(O.status)}">${a(ke[O.status]||O.status)}</span>
          <span style="flex:1;min-width:120px;">${a(O.title)}</span>
          ${Y}
          ${O.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(O.mergedCommitHash))}</span>`:""}
          ${!O.mergedCommitHash&&O.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(O.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return u.join("")},le=Et.has(d.id),ce=D.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${D.length})</span>
        <span>${le?"\u25BE":"\u25B8"}</span>
      </button>
      ${le?`<div class="stack-sm">${me(D)}</div>`:""}
    `:"",z=o.prerequisites.length?o.prerequisites.map(k=>`
        <div class="subtask-row" data-jump-task="${k.taskId}">
          <span class="task-key task-key-sm">#${k.taskId}</span>
          <span class="status-badge st-${a(k.status)}">${a(ke[k.status]||k.status)}</span>
          <span>${a(k.title)}</span>
          ${k.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(k.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Z=o.dependents.length?o.dependents.map(k=>`<button type="button" class="link-chip" data-jump-task="${k.id}">#${k.id} ${a(k.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Q.length}${D.length>0?` \xB7 \u5DF2\u5F52\u6863 ${D.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ie}
      <div class="stack-sm">${me(Q)}</div>
      ${ce}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${z}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Z}</div>
    </div>
  `;let Ce=d.status!=="Done"&&d.status!=="Cancelled",Le=document.getElementById("detailSlotCancel");Ce&&!Le.querySelector("#actCancel")?Le.innerHTML=`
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
    `:Ce||(Le.innerHTML="");let De=o.events.slice().reverse().map(k=>`
    <div class="event-item">
      <div class="event-time">${xe(k.createdAtUtc)} \xB7 ${a(k.kind)}</div>
      <div>${a(k.message)}</div>
      ${k.detail?`<pre class="event-detail">${a(k.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${De}</div>
    </div>
  `,is(d,i,t,n,e,s)}function bn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${ke[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function os(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),y=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(y-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let y=l/s*100,T=Ze[r.status]||"#64748b",v=`${ke[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Ee(l)}`;return`<div style="width:${y.toFixed(2)}%;background:${T};height:100%;" title="${a(v)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ze[r.status]||"#64748b"};margin-right:5px;"></i>${a(ke[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${xe(r.startedAtUtc)} \u2192 ${r.endedAtUtc?xe(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Ee(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Ee(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Pn(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${a(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(s.shortHash)}</span>
          <span>${a(s.subject)}</span>
          <span class="text-muted">${a(s.author)} \xB7 ${xe(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${a(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function rs(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let x=document.getElementById("commitInspectArea");x.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let f=await t.inspectCommits(e);$n.set(e,f),x.innerHTML=Pn(f)}catch(f){x.innerHTML=`<div class="banner banner-err">${a(f.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),y=document.getElementById("msgAddImgBtn"),T=document.getElementById("msgAddFileBtn"),v=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),I=()=>Mt.get(e)||[],d=()=>{if(!r)return;let x=I();r.classList.toggle("hidden",x.length===0&&ze===0);let f=ze>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${ze} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=St(x,t)+f,Xe(r,x,t,{onRemovePending:async E=>{let M=I().filter(P=>P.id!==E.id);Mt.set(e,M),d(),await t.deleteAttachment(E.id).catch(()=>{})}})},b=async x=>{if(x.length!==0){ze+=x.length,d();try{let f=I(),E=await ct(x,t,{maxCount:10,currentCount:f.length});E.length>0&&(Mt.set(e,[...f,...E]),$(`\u5DF2\u9644\u52A0 ${E.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(f){$(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${f.message}`)}finally{ze=Math.max(0,ze-x.length),d()}}};d(),y&&v&&(y.onclick=()=>{v.value="",v.click()},v.onchange=()=>{let x=v.files?Array.from(v.files):[];x.length>0&&b(x)}),T&&m&&(T.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let x=m.files?Array.from(m.files):[];x.length>0&&b(x)}),o&&_e(o,x=>{b(x)}),l&&l.addEventListener("paste",x=>{let f=Ye(x.clipboardData);f.length>0&&(x.preventDefault(),b(f))}),i&&(i.onsubmit=x=>{x.preventDefault(),(async()=>{try{if(ze>0){$("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let f=document.getElementById("msgKind").value,E=document.getElementById("msgContent"),M=E.value.trim(),P=I();if(!M&&P.length===0){$("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,M,f,P.map(A=>A.id)),E.value="",Mt.delete(e),d(),$(P.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${P.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(f){$(`\u53D1\u9001\u5931\u8D25\uFF1A${f.message}`)}})()})}function is(e,t,n,s,i,o){let r=(c,p)=>{let w=document.getElementById(c);w&&(w.onclick=()=>{p().catch(N=>$(N.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let y=document.getElementById("detailTaskAttSection"),T=document.getElementById("detailTaskAttGallery"),v=i.detail.attachments||[];T&&v.length>0&&Xe(T,v,n,{onDelete:async c=>{await n.deleteAttachment(c.id),$(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${c.fileName}`),await s.onRefresh()}});let I=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,d=i.detail.workspaceFiles||[],b=e.walkthroughDocPath?d.find(c=>c.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):d.find(c=>c.role==="walkthrough"),x=e.planDocPath?d.find(c=>c.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):d.find(c=>c.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(c=>{c.onclick=()=>{let p=c.dataset.openTestLog;p&&s.onOpenTestLogFile(p)}});let f=document.getElementById("detailOpenTaskLogsBtn");f&&(f.onclick=()=>s.onOpenTaskLogs(e.id));let E=document.getElementById("detailCopyStorageDirBtn");E&&i.detail.storageDirPath&&(E.onclick=()=>He(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let M=document.getElementById("detailReadWalkthroughBtn");M&&b&&(M.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b.relativePath,mode:"preview",readOnly:!I,onSaved:s.onRefresh}));let P=document.getElementById("detailEditWalkthroughBtn");P&&(P.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let A=document.getElementById("detailReadPlanBtn");A&&x&&(A.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x.relativePath,mode:"preview",readOnly:!I,onSaved:s.onRefresh}));let W=document.getElementById("detailNewDocBtn");if(W&&(W.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),y&&(y.querySelectorAll("[data-ws-open]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsOpen||"",w=c.dataset.wsIstext==="1";p&&(w?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"preview",readOnly:!I,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,p).catch(N=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.message}`)))}}),y.querySelectorAll("[data-ws-preview]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsPreview||"";p&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"preview",readOnly:!I,onSaved:s.onRefresh})}}),y.querySelectorAll("[data-ws-edit]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsEdit||"";p&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:p,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),y.querySelectorAll("[data-ws-open-img]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsOpenImg||"",w=d.find(N=>N.relativePath===p);!p||!w||n.getTaskFileUrl(e.id,p,w.mimeType).then(N=>{let U={id:w.attachmentId||`file:${e.id}:${p}`,taskId:e.id,ownerKind:"Task",fileName:w.fileName,mimeType:w.mimeType,sizeBytes:w.sizeBytes,isImage:!0,storagePath:w.storagePath,relativePath:w.relativePath,createdAtUtc:w.updatedAtUtc,downloadUrl:N};ut(U,n,N)}).catch(N=>$(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${N.message}`))}}),y.querySelectorAll("[data-ws-download]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsDownload||"";p&&n.downloadTaskFile(e.id,p).catch(w=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${w.message}`))}}),y.querySelectorAll("[data-ws-delete]").forEach(c=>{c.onclick=()=>{let p=c.dataset.wsDelete||"";p&&n.deleteTaskFile(e.id,p).then(()=>($(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${p}`),s.onRefresh())).catch(w=>$(`\u5220\u9664\u5931\u8D25\uFF1A${w.message}`))}})),I&&y){let c=async J=>{if(J.length!==0)try{let re=await ct(J,n,{taskId:e.id,maxCount:50,currentCount:v.length});re.length>0&&($(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${re.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(re){$(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${re.message}`)}};_e(y,J=>{c(J)});let p=document.getElementById("detailAddImgBtn"),w=document.getElementById("detailAddFileBtn"),N=document.getElementById("detailAttImgInput"),U=document.getElementById("detailAttFileInput");p&&N&&(p.onclick=()=>{N.value="",N.click()},N.onchange=()=>{let J=N.files?Array.from(N.files):[];J.length>0&&c(J)}),w&&U&&(w.onclick=()=>{U.value="",U.click()},U.onchange=()=>{let J=U.files?Array.from(U.files):[];J.length>0&&c(J)})}let R=document.getElementById("actCreateSub");R&&(R.onclick=()=>s.onCreateSubtask(e.id));let g=document.getElementById("copySessionBtn");g&&(g.onclick=()=>He(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let B=document.getElementById("toggleArchivedSubsBtn");B&&(B.onclick=()=>{Et.has(e.id)?Et.delete(e.id):Et.add(e.id),wn(i,n,s,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(c=>{c.onclick=()=>s.onSelectTask(Number(c.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(c=>{c.onclick=p=>{p.stopPropagation(),s.onSelectTask(Number(c.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),$(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),$(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),$(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),$(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),$(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),$(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),$(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),$(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),$(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let c=await n.archiveTask(e.id,!0,!1);$(c.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let c=await n.archiveTask(e.id,!0,!0);$(c.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let c=await n.archiveTask(e.id,!1,!1);$(c.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let c=await n.archiveTask(e.id,!1,!0);$(c.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let c=document.getElementById("cancelPolicy").value,p=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,c,p),$(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),$("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function ls(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ds(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=lt(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${xe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function xn(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function Sn(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Ge(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,y)=>{let T=i.length,v=xn(t,l),m=a(r||""),I=y?` title="${a(y)}"`:"";return v?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(v)}" alt="${m}"${I} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):Sn(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${m}"${I} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${m||a(l)}]</span>`),`\0MEDIA${T}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,y)=>{let T=i.length,v=a(r),m=y?` title="${a(y)}"`:"",I=xn(t,l);return I?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(I)}"${m}>${v}</a>`):Sn(l)?i.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${m}>${v}</a>`):l.startsWith("#")?i.push(`<a href="${a(l)}"${m}>${v}</a>`):i.push(`<span class="md-file-ref"${m}>${v} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${T}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),s}function Vt(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function In(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Vt(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Bt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<s.length;){let r=s[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let v=l[1],m=l[2]||"",I=[];for(o++;o<s.length&&!new RegExp(`^\\s*${v[0]}{${v.length},}\\s*$`).test(s[o]);)I.push(s[o]),o++;o<s.length&&o++;let d=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";i.push(`<div class="md-code-block">${d}<pre><code>${a(I.join(`
`))}</code></pre></div>`);continue}let y=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(y){let v=y[1].length;i.push(`<h${v}>${Ge(y[2],n)}</h${v}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let v=[];for(;o<s.length&&/^\s*>\s?/.test(s[o]);)v.push(s[o].replace(/^\s*>\s?/,"")),o++;let m=v[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let I=m[1].toUpperCase(),d={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},b=[m[2],...v.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${I.toLowerCase()}"><div class="md-alert-title">${d[I]||I}</div><div class="md-alert-body">${Bt(b,t)}</div></div>`)}else i.push(`<blockquote>${Bt(v.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<s.length&&In(s[o+1])){let v=Vt(r);o+=2;let m=[];for(;o<s.length&&s[o].trim()&&s[o].includes("|");)m.push(Vt(s[o])),o++;let I=v.map(b=>`<th>${Ge(b,n)}</th>`).join(""),d=m.map(b=>`<tr>${v.map((x,f)=>`<td>${Ge(b[f]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${I}</tr></thead><tbody>${d}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let v=[];for(;o<s.length&&/^\s*[-*+]\s+/.test(s[o]);){let m=s[o].replace(/^\s*[-*+]\s+/,""),I=m.match(/^\[( |x|X)\]\s+(.*)$/);if(I){let d=I[1].toLowerCase()==="x";v.push(`<li class="md-task-item"><input type="checkbox" disabled ${d?"checked":""} /> <span>${Ge(I[2],n)}</span></li>`)}else v.push(`<li>${Ge(m,n)}</li>`);o++}i.push(`<ul>${v.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let v=[];for(;o<s.length&&/^\s*\d+\.\s+/.test(s[o]);){let m=s[o].replace(/^\s*\d+\.\s+/,"");v.push(`<li>${Ge(m,n)}</li>`),o++}i.push(`<ol>${v.join("")}</ol>`);continue}let T=[];for(;o<s.length&&s[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[o])&&!/^#{1,6}\s+/.test(s[o])&&!/^\s*>\s?/.test(s[o])&&!/^\s*[-*+]\s+/.test(s[o])&&!/^\s*\d+\.\s+/.test(s[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[o])&&!(s[o].includes("|")&&o+1<s.length&&In(s[o+1]));)T.push(s[o]),o++;i.push(`<p>${T.map(v=>Ge(v,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Ct=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,Mn=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function En(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docModePreviewBtn"),r=document.getElementById("docModeEditBtn"),l=document.getElementById("docInsertWtTplBtn"),y=document.getElementById("docInsertImgBtn"),T=document.getElementById("docInsertImgInput"),v=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),I=document.getElementById("docRoleFlagsWrap"),d=document.getElementById("docPreviewPane"),b=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),f=document.getElementById("docSaveBtn"),E=document.getElementById("docCopyPathBtn"),M=document.getElementById("docDownloadBtn"),P=document.getElementById("closeDocViewerBtn"),A=0,W="",R=null,g="preview",B=!1,c=!1,p,w=(S,q)=>{S.querySelectorAll("img[data-md-rel-img]").forEach(j=>{let C=j.dataset.mdRelImg||"";C&&e.getTaskFileUrl(q,C).then(_=>{j.src=_,j.style.cursor="zoom-in",j.onclick=()=>{let L={id:`file:${q}:${C}`,ownerKind:"Task",fileName:C.split("/").pop()||C,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:C,createdAtUtc:"",downloadUrl:_};ut(L,e,_)}}).catch(()=>{j.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${C}]`})}),S.querySelectorAll("a[data-md-rel-link]").forEach(j=>{j.onclick=C=>{C.preventDefault();let _=j.dataset.mdRelLink||"";if(!_)return;let L=_.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(L)?V({taskId:q,taskTitle:W,relativePath:_,mode:"preview",readOnly:B,onSaved:p}):e.downloadTaskFile(q,_).catch(ae=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${ae.message}`))}})},N=()=>{let S=(i.value||R?.relativePath||"").trim(),q=x.value;!S||/\.(md|markdown)$/i.test(S)?(d.innerHTML=q.trim()?`<article class="md-body">${Bt(q,{currentRelativePath:S})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',w(d,A)):d.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(S)}</span></div><pre><code>${a(q)}</code></pre></div>`},U=()=>{let S=!B;r.classList.toggle("hidden",!S),f.classList.toggle("hidden",!S||g!=="edit"),l.classList.toggle("hidden",!S||g!=="edit"),y.classList.toggle("hidden",!S||g!=="edit"),I.classList.toggle("hidden",!S||g!=="edit"),o.classList.toggle("active",g==="preview"),r.classList.toggle("active",g==="edit"),i.readOnly=!S||!c&&g==="preview",g==="preview"?(d.classList.remove("hidden"),b.classList.add("hidden"),N()):(d.classList.add("hidden"),b.classList.remove("hidden"),x.focus())},J=S=>{let q=x.selectionStart??x.value.length,j=x.selectionEnd??x.value.length,C=x.value.slice(0,q),_=x.value.slice(j);x.value=`${C}${S}${_}`;let L=q+S.length;x.selectionStart=L,x.selectionEnd=L,x.focus()},re=async S=>{if(!A||B||S.length===0)return;let q=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let j of S)try{let C=(j.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),_=q?`${q}/assets/${C}`:`assets/${C}`,L=await e.uploadAttachment(j,{taskId:A,relativePath:_,overwrite:!0}),te=L.relativePath||_,ae=q&&te.startsWith(`${q}/`)?`./${te.slice(q.length+1)}`:`./${te}`,H=L.isImage?`
![${L.fileName}](${ae})
`:`
[${L.fileName}](${ae})
`;J(H),$(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${te}`)}catch(C){$(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${C.message}`)}},ue=async()=>{let S=i.value.trim();if(!S){$("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}f.disabled=!0;try{let q=await e.writeTaskTextFile(A,S,{content:x.value,markAsPlan:v.checked,markAsWalkthrough:m.checked});R=q.file,c=!1,i.value=q.file.relativePath,s.textContent=q.file.storagePath,$(`\u5DF2\u4FDD\u5B58 ${q.file.relativePath}`),p&&await p(),g="preview",U()}catch(q){$(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${q.message}`)}finally{f.disabled=!1}},V=async S=>{if(A=S.taskId,W=S.taskTitle,B=!!S.readOnly,p=S.onSaved,R=null,n.textContent=`\u5DE5\u5355 #${S.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${S.taskTitle}`,v.checked=!!S.defaultMarkAsPlan,m.checked=!!S.defaultMarkAsWalkthrough,S.relativePath){i.value=S.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",d.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',t.classList.remove("hidden");try{let q=await e.readTaskTextFile(S.taskId,S.relativePath);R=q.file,c=!1,i.value=q.file.relativePath,s.textContent=q.file.storagePath,x.value=q.content,v.checked=S.defaultMarkAsPlan||q.file.role==="plan",m.checked=S.defaultMarkAsWalkthrough||q.file.role==="walkthrough",g=B?"preview":S.mode||"preview"}catch(q){!B&&S.mode==="edit"?(c=!0,x.value=S.initialTemplate==="walkthrough"?Ct:S.initialTemplate==="plan"?Mn:"",s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",g="edit"):(d.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${a(q.message)}</div>`,g="preview")}}else c=!0,i.value=S.initialTemplate==="walkthrough"?"walkthrough.md":S.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=S.initialTemplate==="walkthrough"?Ct:S.initialTemplate==="plan"?Mn:`# \u6587\u6863\u6807\u9898

`,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",g=B?"preview":"edit",t.classList.remove("hidden");U()},ee=()=>{t.classList.add("hidden")};return o.onclick=()=>{g="preview",U()},r.onclick=()=>{B||(g="edit",U())},l.onclick=()=>{x.value.trim()&&!x.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?J(`

${Ct}`):x.value.trim()||(x.value=Ct),m.checked=!0,i.value.trim()||(i.value="walkthrough.md")},y.onclick=()=>{T.value="",T.click()},T.onchange=()=>{let S=T.files?Array.from(T.files):[];S.length>0&&re(S)},_e(x,S=>{re(S)}),x.addEventListener("paste",S=>{let q=Ye(S.clipboardData);q.length>0&&(S.preventDefault(),re(q))}),x.addEventListener("keydown",S=>{(S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="s"&&(S.preventDefault(),!B&&g==="edit"&&ue())}),f.onclick=()=>{ue()},E.onclick=()=>{let S=R?.storagePath||i.value.trim();S&&He(S,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},M.onclick=()=>{let S=R?.relativePath||i.value.trim();!S||!A||e.downloadTaskFile(A,S).catch(q=>$(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${q.message}`))},P.onclick=ee,t.addEventListener("click",S=>{S.target===t&&ee()}),{openDocument:V,close:ee}}var Bn=null;function Cn(){Bn===null&&(Bn=window.setInterval(Lt,1e3))}function Lt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let y=l/1e3,T=Math.max(0,y-i);i>y*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${Ee(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ee(y)})${r}`):T>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${Ee(i)} \xB7 \u7EA6\u5269 ${Ee(T)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${Ee(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${Ee(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),y=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${y}%`})}function Ln(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),y=document.getElementById("logSearchInput"),T=document.getElementById("logAutoRefreshCb"),v=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),I=document.getElementById("logLiveList"),d=document.getElementById("logFileKindSelect"),b=document.getElementById("logFileSelect"),x=document.getElementById("logTailLinesSelect"),f=document.getElementById("logRefreshFileBtn"),E=document.getElementById("logCopyPathBtn"),M=document.getElementById("logFileMeta"),P=document.getElementById("logFileContent"),A=document.getElementById("closeLogViewerBtn"),W="live",R=null,g=[],B="",c=()=>{R!==null&&(window.clearInterval(R),R=null)},p=()=>{c(),!t.classList.contains("hidden")&&W==="live"&&T.checked&&(R=window.setInterval(()=>{U()},3e3))},w=S=>{W=S,n.classList.toggle("active",S==="live"),s.classList.toggle("active",S==="files"),i.classList.toggle("hidden",S!=="live"),o.classList.toggle("hidden",S!=="files"),p()},N=S=>{if(S.length===0){I.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let q=[...S].reverse();I.innerHTML=q.map(j=>{let C=(j.level||"Information").toLowerCase(),_=C==="error"||C==="critical"?"log-lvl-err":C==="warning"?"log-lvl-warn":C==="debug"||C==="trace"?"log-lvl-dbg":"log-lvl-inf",L=(j.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${_}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(xe(j.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(j.level)}</span>
            <span class="mono text-muted" title="${a(j.category)}">${a(L)}</span>
            ${j.taskId?`<span class="tag tag-parent">#${j.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(j.message)}</div>
          ${j.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${a(j.exception)}</pre></details>`:""}
        </div>
      `}).join("")},U=async()=>{try{let S=l.value.trim().replace(/^#/,""),q=S&&/^\d+$/.test(S)?Number(S):void 0,j=await e.queryLogs({level:r.value||void 0,search:y.value.trim()||void 0,taskId:q,limit:300});m.textContent=`\u5171 ${j.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${j.logsDirectory}`,N(j.entries||[])}catch(S){m.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${S.message}`}},J=async(S,q)=>{try{let j=d.value||"all",C=await e.listLogFiles(j);if(g=C.files||[],g.length===0){b.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',M.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${C.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${C.testLogsDirectory}`,P.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(b.innerHTML=g.map(_=>{let L=(_.sizeBytes/1024).toFixed(1),te=_.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ae=`${_.kind}::${_.fileName}`;return`<option value="${a(ae)}">${a(te)} ${a(_.fileName)} (${L} KB)</option>`}).join(""),S&&q){let _=`${S}::${q}`,L=g.find(te=>`${te.kind}::${te.fileName}`.toLowerCase()===_.toLowerCase());L&&(b.value=`${L.kind}::${L.fileName}`)}await re()}catch(j){M.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${j.message}`}},re=async()=>{let S=b.value;if(!S||!S.includes("::"))return;let[q,j]=S.split("::"),C=Number(x.value)||400;P.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let _=await e.readLogFileTail(q==="test"?"test":"server",j,C);B=_.file.fullPath,M.textContent=`${_.file.fullPath} \xB7 \u5171 ${_.totalLines} \u884C${_.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${C} \u884C\uFF09`:""}`,P.textContent=_.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",P.scrollTop=P.scrollHeight}catch(_){P.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${_.message}`}},ue=async S=>{l.value=S?String(S):"",t.classList.remove("hidden"),w("live"),await U()},V=async(S,q)=>{d.value=S,t.classList.remove("hidden"),w("files"),await J(S,q)},ee=()=>{c(),t.classList.add("hidden")};return n.onclick=()=>{w("live"),U()},s.onclick=()=>{w("files"),J()},r.onchange=()=>{U()},v.onclick=()=>{U()},T.onchange=p,y.addEventListener("keydown",S=>{S.key==="Enter"&&U()}),l.addEventListener("keydown",S=>{S.key==="Enter"&&U()}),d.onchange=()=>{J()},b.onchange=()=>{re()},x.onchange=()=>{re()},f.onclick=()=>{re()},E.onclick=()=>{B?He(B,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):$("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},A.onclick=ee,t.addEventListener("click",S=>{S.target===t&&ee()}),{openLiveLogs:ue,openLogFile:V,close:ee}}function An(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),o=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),T=document.getElementById("maintWorktreeList"),v=document.getElementById("scanWorktreesBtn"),m=document.getElementById("cleanAllWorktreesBtn"),I=document.getElementById("cleanDeleteBranches"),d=null,b=[],x=()=>{if(!d)return;let M=s.value||Ne(d),P=d.modelsByAdapter?.[M]||[];i.innerHTML=P.length>0?P.map(A=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(A.displayName)}</strong>
              <span class="tag mono">${a(A.modelId)}</span>
              <span class="tag">${a(A.source)}</span>
              ${A.description?`<span class="task-id">${a(A.description)}</span>`:""}
            </div>
            ${A.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(A.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(A=>{A.onclick=()=>{let W=A.dataset.delModel;(async()=>{try{await e.deleteModel(M,W),$(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${W}`),await t()}catch(R){$(`\u5220\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}})},f=()=>{if(b.length===0){T.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}T.innerHTML=b.map((M,P)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(M.worktreePath)}</div>
          <div class="task-id">${a(M.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${a(M.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${P}">\u6E05\u7406</button>
      </div>
    `).join(""),T.querySelectorAll("[data-clean-idx]").forEach(M=>{M.onclick=()=>{let P=b[Number(M.dataset.cleanIdx)];P&&(async()=>{try{let A=await e.cleanupOrphanWorktrees([P.worktreePath],I.checked);$(`\u5DF2\u6E05\u7406 ${A.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await E()}catch(A){$(`\u6E05\u7406\u5931\u8D25\uFF1A${A.message}`)}})()}})},E=async()=>{T.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{b=await e.listOrphanWorktrees(),f()}catch(M){T.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${a(M.message)}</div>`}};return document.getElementById("closeMaintModalBtn").onclick=()=>n.classList.add("hidden"),s.onchange=x,v.onclick=()=>{E()},m.onclick=()=>{(async()=>{try{let M=await e.cleanupOrphanWorktrees([],I.checked);$(`\u5171\u6E05\u7406 ${M.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await E()}catch(M){$(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${M.message}`)}})()},o.addEventListener("submit",M=>{M.preventDefault(),(async()=>{try{let P=s.value||Ne(d);await e.saveModel(P,r.value.trim(),l.value.trim(),y.value.trim()),o.reset(),$("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(P){$(`\u4FDD\u5B58\u5931\u8D25\uFF1A${P.message}`)}})()}),{open(M){d=M;let P=Ne(M);s.innerHTML=M.adapters.map(A=>`<option value="${a(A.name)}" ${A.name===P?"selected":""}>${a(A.displayName||A.name)}</option>`).join(""),x(),n.classList.remove("hidden"),E()},refresh(M){d=M,n.classList.contains("hidden")||x()}}}var cs=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Ue=null,nt=!1,je=null,st=!1;function us(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function ms(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Be(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Ue&&e.presets.find(c=>c.id===Ue)||null,l=je&&e.rules.find(c=>c.id===je)||null,y=e.presets.length>0?e.presets.map(c=>{let p=e.activePresetId===c.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${p?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2, rgba(255,255,255,0.02));">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(c.name)}</strong>
                ${p?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${c.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(c.description)}</div>`:""}
              <div class="card-meta">${ms(c)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(c.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(c.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(c.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',T=new Map(e.presets.map(c=>[c.id,c])),v=e.rules.length>0?e.rules.map(c=>{let p=T.get(c.presetId),w=c.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":c.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${c.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(w)}</span>
                <span class="tag">${a(us(c.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${a(p?p.name:c.presetId)}</strong>
                ${c.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(c.name||"")}${c.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${xe(c.lastTriggeredAtUtc)}`:""}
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
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${xe(c.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',I=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",d=nt?`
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
  `:"",b=l?.daysOfWeek||[1,2,3,4,5],x=st?`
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
          ${cs.map(c=>`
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
      ${y}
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
  `;let f=n.querySelector("#perfPlanGlobalEnabled");f&&(f.onchange=()=>{t.onSetEnabled(f.checked).then(c=>{t.onShowToast(c.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Be(c,t)}).catch(c=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${c.message}`))});let E=n.querySelector("#perfApplyTemplateBtn");E&&(E.onclick=async()=>{let c=e.presets.length>0||e.rules.length>0,p=!1;if(c){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;p=!1}try{let w=await t.onApplyTemplate(p);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Be(w,t)}catch(w){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${w.message}`)}});let M=n.querySelector("#perfAddPresetBtn");M&&(M.onclick=()=>{Ue=null,nt=!0,Be(e,t)});let P=n.querySelector("#perfCancelPresetFormBtn");P&&(P.onclick=()=>{Ue=null,nt=!1,Be(e,t)});let A=n.querySelector("#perfPresetForm");A&&(A.onsubmit=async c=>{c.preventDefault();let p=(n.querySelector("#perfPresetName")?.value||"").trim(),w=(n.querySelector("#perfPresetDesc")?.value||"").trim(),N=n.querySelector("#perfPresetDispatch")?.value||"keep",U=(n.querySelector("#perfPresetCpu")?.value||"").trim(),J=(n.querySelector("#perfPresetCores")?.value||"").trim(),re=(n.querySelector("#perfPresetConc")?.value||"").trim(),ue=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),V={id:Ue||"",name:p,description:w,dispatchPaused:N==="pause"?!0:N==="resume"?!1:null,maxCpuPerformancePercent:U!==""?Number(U):null,testMaxCpuCores:J!==""?Number(J):null,maxConcurrency:re!==""?Number(re):null,maxConcurrentTestRuns:ue!==""?Number(ue):null};try{let ee=await t.onSavePreset(V);Ue=null,nt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${p}\u300D`),Be(ee,t)}catch(ee){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ee.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(c=>{c.onclick=async()=>{let p=c.dataset.presetId||"";c.disabled=!0;try{let w=await t.onApplyPreset(p,!1);t.onShowToast(w.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${w.record.presetName}\u300D\uFF1A${w.record.summary}`:`\u9884\u8BBE\u300C${w.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${w.record.errorMessage||w.record.summary}`),Be(w.snapshot,t)}catch(w){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${w.message}`)}finally{c.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(c=>{c.onclick=()=>{Ue=c.dataset.presetId||null,nt=!0,Be(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(c=>{c.onclick=async()=>{let p=c.dataset.presetId||"",w=e.presets.find(U=>U.id===p);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${w?.name||p}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let U=await t.onDeletePreset(p);Ue===p&&(Ue=null,nt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Be(U,t)}catch(U){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}}});let W=n.querySelector("#perfAddRuleBtn");W&&(W.onclick=()=>{je=null,st=!0,Be(e,t)});let R=n.querySelector("#perfCancelRuleFormBtn");R&&(R.onclick=()=>{je=null,st=!1,Be(e,t)});let g=c=>{n.querySelectorAll(".perf-rule-day-cb").forEach(p=>{p.checked=c.includes(Number(p.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>g([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>g([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>g([0,6]));let B=n.querySelector("#perfRuleForm");B&&(B.onsubmit=async c=>{c.preventDefault();let p=(n.querySelector("#perfRuleTime")?.value||"").trim(),w=n.querySelector("#perfRulePreset")?.value||"",N=(n.querySelector("#perfRuleName")?.value||"").trim(),U=n.querySelector("#perfRuleNotify")?.checked??!0,J=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(re=>re.checked).map(re=>Number(re.value));try{let re=await t.onSaveRule({id:je||"",name:N,enabled:l?.enabled??!0,presetId:w,daysOfWeek:J,timeOfDay:p,notifyOnTrigger:U});je=null,st=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Be(re,t)}catch(re){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${re.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(c=>{c.onclick=async()=>{let p=c.dataset.ruleId||"",w=c.dataset.nextEnabled==="1";try{let N=await t.onToggleRule(p,w);t.onShowToast(w?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Be(N,t)}catch(N){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${N.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(c=>{c.onclick=()=>{je=c.dataset.ruleId||null,st=!0,Be(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(c=>{c.onclick=async()=>{let p=c.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let N=await t.onDeleteRule(p);je===p&&(je=null,st=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Be(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}})}function Rn(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,y=r.name===t?1:0;if(l!==y)return y-l;let T=o.isAvailable?1:0,v=r.isAvailable?1:0;return T!==v?v-T:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),y=!!o.capabilities?.supportsLiveProbe,T=!!o.capabilities?.supportsDynamicModelSync,v=!!o.capabilities?.supportsConnectionConfig,m=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${a(o.transportKind)}</span>`:"",I=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",d=y||T||v?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${y?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${a(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${T?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${a(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${v?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${a(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${a(o.statusSummary)}">
              ${a(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${I}
            ${m}
          </div>
          ${d}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Hn(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function ps(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function gs(e){return`pwsh -File "${e}"`}function hs(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function Dn(e,t){let n=t.getBoundingClientRect();e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left="auto",e.style.right="12px";let s=e.offsetWidth||320,i=n.right-s;i>=10&&i+s<=window.innerWidth-10?(e.style.left=`${Math.round(i)}px`,e.style.right="auto"):(e.style.left="auto",e.style.right="10px")}function Qt(e,t,n){let s=t.mergeQueue,i=t.testQueue,o=s?.active,r=s?.queued||[],l=i?.running||[],y=i?.queued||[],T=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,v=o?l.find(E=>E.taskId===o.taskId&&E.kind==="MergeVerify"):void 0,m=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${a(o.taskTitle)}</strong></span>
         </div>
         ${It(o,void 0,v)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',I=r.length>0?r.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${E.queuePosition}</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${a(E.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${E.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${E.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${E.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Me(E.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${E.priority}</span>
          </div>
        </div>
      `).join(""):"",d=l.length>0?l.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${E.taskId}</span> <strong>${a(E.taskTitle)}</strong></span>
          </div>
          ${pt(E,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',b=y.length>0?y.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${E.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${a(E.taskTitle)}</span>
            <span class="test-progress-meta">${E.estimatedRemainingMs?`\u7EA6\u7B49 ~${Me(E.estimatedRemainingMs)}`:a(E.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",x=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${T}</span>
    </div>
    ${x}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${m}
        ${I?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${I}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${T} \xB7 \u961F ${y.length}</span>
        </div>
        ${d}
        ${b?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${y.length}\uFF09</div>${b}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(E=>{E.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(E.dataset.popTask))}});let f=e.querySelector("#popUnlockMergeBtn");if(f&&s?.mergeLockTaskId){let E=s.mergeLockTaskId;f.onclick=()=>{(async()=>await qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${E} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function At(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,y=i?.maxConcurrency??8,T=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,v=Math.max(1,i?.totalLogicalProcessors??16),m=i?.testMaxCpuCores??0,I=m>0&&m<v?`${m}/${v}`:`\u4E0D\u9650(${v})`,d=o.find(V=>V.name==="antigravity"),b=e.dataset.antigravityConnectOpen==="1",x=ps(t),f=gs(x),E=hs(x),M=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",P=Rn(o,M,b),A=l&&i?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
          <div class="text-muted">\u5F53\u524D\u5360\u69FD ${i.activeSlotCount} \u4E2A</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${y}</span>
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
          <span class="stepper-val">${I}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${a(i.repositoryName)} (${a(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${A}
    ${fs(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${M?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${a(M)}</span>`:""}
      </div>
      ${P}
      ${d?`
      <div id="resAntigravityForm" class="${b?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2, rgba(255,255,255,0.03));">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(E)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(f)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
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
  `;let W=e.querySelector("#resDecConc");W&&(W.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,y-1))});let R=e.querySelector("#resIncConc");R&&(R.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,y+1))});let g=e.querySelector("#resDecTest");g&&(g.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,T-1))});let B=e.querySelector("#resIncTest");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,T+1))});let c=e.querySelector("#resDecCores");c&&(c.onclick=()=>{if(v<=1)return;let V=m<=0||m>=v?v-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,V)});let p=e.querySelector("#resIncCores");p&&(p.onclick=()=>{if(m<=0||m>=v)return;let V=m+1>=v?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,V)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(V=>{V.onclick=()=>{let ee=V.dataset.presetId||"";!ee||!n.onApplyPerformancePreset||(V.disabled=!0,n.onApplyPerformancePreset(ee).finally(()=>{V.disabled=!1}))}});let w=e.querySelector("#resProbeAntigravityBtn");w&&(w.onclick=()=>{n.onProbeAntigravity&&(w.disabled=!0,w.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{w.disabled=!1,w.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let N=e.querySelector("#resToggleConnectBtn"),U=e.querySelector("#resAntigravityForm");N&&U&&(N.onclick=()=>{let V=U.classList.contains("hidden");e.dataset.antigravityConnectOpen=V?"1":"0",U.classList.toggle("hidden",!V),N.textContent=V?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let J=e.querySelector("#resCopyChatPromptBtn");J&&(J.onclick=()=>{navigator.clipboard?.writeText(E).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${E}`)})});let re=e.querySelector("#resCopySyncCmdBtn");re&&(re.onclick=()=>{navigator.clipboard?.writeText(f).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${f}`)})});let ue=e.querySelector("#resAgSubmitBtn");ue&&(ue.onclick=()=>{if(!n.onConnectAntigravity)return;let V=e.querySelector("#resAgAddress")?.value.trim()??"",ee=e.querySelector("#resAgToken")?.value.trim()??"",S=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!V||!ee){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}ue.disabled=!0,ue.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:V,csrfToken:ee,projectId:S||void 0}).then(q=>{q?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{ue.disabled=!1,ue.textContent="\u8FDE\u63A5"})}),Hn(e,n)}function fs(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(o.id)}" title="${a(o.description||o.name)}">${a(o.name)}</button>`).join("");return`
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
  `}function Rt(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,o=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),y=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(r.id)}" title="${a(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${a(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${a(r.baseBranch||"main")}</span></span>
            ${y}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Fn(e,t,n,s){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",y=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${a(l)}\uFF09`:""}</option>`,...i.map(d=>{let b=d.displayName||d.name,x=d.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${a(d.name)}"${r===d.name?" selected":""}>${a(b)} (${x})</option>`})].join(""),T=i.map(d=>`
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
            <input id="emptyAddRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AD:\\Workspace\\my-project" />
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
            <input id="emptyCreateRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AD:\\Workspace\\new-app" />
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
          <div class="card-meta">${T||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.4;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
            <select id="emptyPrefAdapter">${y}</select>
          </label>
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="emptyPrefModel" type="text" value="${a(o?.defaultModel||"")}" placeholder="\u7559\u7A7A\u6309\u73AF\u5883\u9ED8\u8BA4" />
          </label>
          <button type="submit" class="btn btn-sm">\u4FDD\u5B58\u4E2A\u4EBA\u504F\u597D</button>
        </form>
      </div>
    </div>
  `;let v=e.querySelector("#emptyAddRepoForm");v.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyAddRepoBtn"),x=e.querySelector("#emptyAddRepoPath").value.trim(),f=e.querySelector("#emptyAddRepoName").value.trim(),E=e.querySelector("#emptyAddRepoBranch").value.trim(),M=e.querySelector("#emptyAddInitGit").checked;x&&(b.disabled=!0,b.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:x,name:f||void 0,baseBranch:E||void 0,createDirectory:!1,initializeGit:M,createInitialCommit:!0,activate:!0}).then(async P=>{$(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{$(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyCreateRepoBtn"),x=e.querySelector("#emptyCreateRepoPath").value.trim(),f=e.querySelector("#emptyCreateRepoName").value.trim(),E=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",M=e.querySelector("#emptyCreateInitCommit").checked;x&&(b.disabled=!0,b.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:x,name:f||void 0,baseBranch:E,createDirectory:!0,initializeGit:!0,createInitialCommit:M,activate:!0}).then(async P=>{$(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{$(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let I=e.querySelector("#emptyUserPrefForm");I.onsubmit=d=>{d.preventDefault();let b=e.querySelector("#emptyPrefAdapter").value,x=e.querySelector("#emptyPrefModel").value.trim();n.updateUserConfig({defaultAdapter:b,defaultModel:x}).then(async()=>{$("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(f=>{$(`\u4FDD\u5B58\u5931\u8D25\uFF1A${f.message}`)})}}function Nn(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,y=[],T=null,v=null,m=()=>n.classList.add("hidden");document.getElementById("closeRepoManagerBtn").onclick=m,n.addEventListener("click",f=>{f.target===n&&m()}),i.onclick=()=>{r="repos",d()},o.onclick=()=>{r="user",d()};async function I(f){l=f;try{let E=await e.listRepositories();y=E.repositories||[],T=E.activeRepositoryId||null,v=E.userConfig||f?.userConfig||null}catch{y=f?.repositories||[],T=f?.activeRepositoryId||null,v=f?.userConfig||null}d()}function d(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?b():x()}function b(){let f=y.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':y.map(M=>{let P=!!(T&&M.id===T);return`
          <div class="repo-mgr-row ${P?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(M.name)}</strong>
                <span class="tag">${a(M.baseBranch||"main")}</span>
                ${P?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${M.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${M.loadError?`<span class="tag tag-warn" title="${a(M.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${M.activeTaskCount} \xB7 \u8FD0\u884C ${M.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${a(M.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${a(M.dataDirectory)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${P?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(M.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(M.id)}" data-mgr-name="${a(M.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${y.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${f}</div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:8px 0;" />
        <form id="mgrAddRepoForm" class="stack-sm">
          <h3 style="margin:0;font-size:13px;">\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93 / \u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</h3>
          <div class="field-row">
            <label class="field" style="flex:2;">
              <span>\u672C\u5730\u4ED3\u5E93\u76EE\u5F55\u8DEF\u5F84 *</span>
              <input id="mgrRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AD:\\Workspace\\another-repo" />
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
    `,s.querySelectorAll("[data-mgr-switch]").forEach(M=>{M.onclick=()=>{let P=M.dataset.mgrSwitch||"";P&&(M.disabled=!0,e.switchRepository(P).then(async A=>{$(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${A.repository.name}`),m(),await t.onRepositoryChanged()}).catch(A=>{$(`\u5207\u6362\u5931\u8D25\uFF1A${A.message}`),M.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(M=>{M.onclick=()=>{let P=M.dataset.mgrRemove||"",A=M.dataset.mgrName||P;P&&(async()=>{if(await qe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${A}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(P,!1),$(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${A}`),await t.onRepositoryChanged(),await I(l)}catch(R){let g=R.message;if(g.includes("force=true")){if(!await qe(`${g}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(P,!0),$(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${A}`),await t.onRepositoryChanged(),await I(l)}else $(`\u79FB\u9664\u5931\u8D25\uFF1A${g}`)}})()}});let E=s.querySelector("#mgrAddRepoForm");E.onsubmit=M=>{M.preventDefault();let P=s.querySelector("#mgrAddRepoSubmitBtn"),A=s.querySelector("#mgrRepoPath").value.trim(),W=s.querySelector("#mgrRepoName").value.trim(),R=s.querySelector("#mgrRepoBranch").value.trim(),g=s.querySelector("#mgrCreateDir").checked,B=s.querySelector("#mgrInitGit").checked||g,c=s.querySelector("#mgrInitCommit").checked;A&&(P.disabled=!0,P.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:A,name:W||void 0,baseBranch:R||void 0,createDirectory:g,initializeGit:B,createInitialCommit:c,activate:!0}).then(async p=>{$(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${p.repository.name}`),m(),await t.onRepositoryChanged()}).catch(p=>{$(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{P.disabled=!1,P.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function x(){let f=v,E=l?.adapters||[],M=f?.defaultAdapter||"auto",P=f?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",A=[`<option value="auto"${M==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${P?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${a(P)}\uFF09`:""}</option>`,...E.map(R=>{let g=R.displayName||R.name;return`<option value="${a(R.name)}"${M===R.name?" selected":""}>${a(g)}\uFF08${R.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${a(f?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${a(f?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>
        <label class="field">
          <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
          <select id="ucDefaultAdapter">${A}</select>
          <span class="text-muted" style="font-size:11px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\uFF0C\u4E0D\u518D\u7ED1\u5B9A Antigravity\u3002</span>
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultModel" type="text" value="${a(f?.defaultModel||"")}" placeholder="\u7559\u7A7A\u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultWorktreeRoot" type="text" value="${a(f?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
          </label>
        </div>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${a(f?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${f?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let W=s.querySelector("#userConfigForm");W.onsubmit=R=>{R.preventDefault();let g=s.querySelector("#ucSaveBtn"),B=s.querySelector("#ucDefaultAdapter").value,c=s.querySelector("#ucDefaultModel").value.trim(),p=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),w=s.querySelector("#ucServerHost").value.trim(),N=Number(s.querySelector("#ucServerPort").value)||18490;g.disabled=!0,e.updateUserConfig({defaultAdapter:B,defaultModel:c,defaultWorktreeRoot:p,serverHost:w,serverPort:N}).then(async U=>{v=U,$("\u9010\u7528\u6237\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),x()}).catch(U=>{$(`\u4FDD\u5B58\u5931\u8D25\uFF1A${U.message}`)}).finally(()=>{g.disabled=!1})}}return{open(f,E="repos"){r=E,n.classList.remove("hidden"),I(f)},close:m}}function On(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),y=document.getElementById("schKind"),T=document.getElementById("schIntervalWrap"),v=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),I=document.getElementById("schCronExpr"),d=document.getElementById("schCronPreset"),b=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),f=document.getElementById("schTitleTemplate"),E=document.getElementById("schDesc"),M=document.getElementById("schPriority"),P=document.getElementById("schMode"),A=document.getElementById("schAutoMerge"),W=document.getElementById("schAdapter"),R=document.getElementById("schModel"),g=document.getElementById("schPreset"),B=document.getElementById("schTagPicker"),c=document.getElementById("schEnabled"),p=document.getElementById("schPublish"),w=null,N=null,U=new Set,J=()=>{let C=y.value==="Cron";T.classList.toggle("hidden",C),v.classList.toggle("hidden",!C)},re=(C,_)=>{if(!w)return;let L=w.modelsByAdapter?.[C]||[],te=L.map(ae=>`<option value="${a(ae.modelId)}">${a(ae.displayName)} (${a(ae.modelId)})</option>`);_&&!L.some(ae=>ae.modelId===_)&&te.unshift(`<option value="${a(_)}">${a(_)}</option>`),R.innerHTML=te.join("")||'<option value="pro">pro</option>',_?R.value=_:w.config.defaultModel&&L.some(ae=>ae.modelId===w.config.defaultModel)&&(R.value=w.config.defaultModel)},ue=(C,_,L)=>{if(!w)return;let te=Ne(w),ae=[...new Set([te,...w.adapters.map(X=>X.name)].filter(Boolean))];W.innerHTML=ae.map(X=>`<option value="${a(X)}">${a(X)}</option>`).join("");let H=C||te;W.value=H,re(H,_);let K=[...new Set(["default",...w.config.verifyPresets||[],"skip"])];g.innerHTML=K.map(X=>`<option value="${a(X)}">${X==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":X==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(X)}</option>`).join(""),g.value=L||"default";let se=We(w.snapshot.tags||[]);if(se.length===0){B.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}B.innerHTML=se.map(({tag:X,depth:de})=>`
      <label class="picker-row" style="padding-left:${de*14+4}px;">
        <input type="checkbox" data-sch-tag="${X.id}" ${U.has(X.id)?"checked":""} />
        <span class="color-dot" style="background:${a(X.color)};"></span>
        <span class="picker-text">${a(X.name)}</span>
      </label>
    `).join(""),B.querySelectorAll("[data-sch-tag]").forEach(X=>{X.onchange=()=>{let de=Number(X.dataset.schTag);X.checked?U.add(de):U.delete(de)}})},V=()=>{N=null,U=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",o.reset(),y.value="Interval",m.value="60",I.value="0 9 * * *",d.value="",b.value="",x.value="120",M.value="50",P.value="AutoImplement",A.value=w?.config.autoMergeByDefault===!1?"false":"true",c.checked=!0,p.checked=!0,J(),ue()},ee=C=>{N=C.id,U=new Set(C.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${C.id}\uFF1A${C.name}`,l.value=C.name,y.value=C.scheduleKind,m.value=String(C.intervalMinutes||60),I.value=C.cronExpression||"0 9 * * *",d.value="",b.value=C.precheckCommand||"",x.value=String(C.precheckTimeoutSeconds||120),f.value=C.taskTitleTemplate,E.value=C.taskDescription||"",M.value=String(C.priority),P.value=C.executionMode,A.value=C.autoMerge?"true":"false",c.checked=C.enabled,p.checked=C.publishImmediately,J(),ue(C.adapterName,C.model,C.verifyPreset)},S=C=>{if(C.scheduleKind==="Cron")return`Cron: ${C.cronExpression||"-"}`;let _=C.intervalMinutes;return _%1440===0?`\u6BCF ${_/1440} \u5929`:_%60===0?`\u6BCF ${_/60} \u5C0F\u65F6`:`\u6BCF ${_} \u5206\u949F`},q=C=>{let _=!!(C.precheckCommand&&C.precheckCommand.trim()),L=C.lastPrecheckOutcome&&C.lastPrecheckOutcome!=="None";if(!_&&!L&&(C.healthySkipCount||0)<=0)return"";let te=lt(C.lastPrecheckOutcome),ae=`${C.precheckTimeoutSeconds||120}s`,H=C.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${a(xe(C.lastPrecheckAtUtc))}</span>`:"",K=_?`<div class="schedule-precheck-cmd" title="${a(C.precheckCommand)}">\u547D\u4EE4 (${ae})\uFF1A${a(C.precheckCommand)}</div>`:"",se=C.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(C.lastPrecheckSummary)}">${a(C.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${te.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${te.tagClass}">${a(te.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${C.healthySkipCount||0} \u6B21</span>
          </span>
          ${H}
        </div>
        ${K}
        ${se}
      </div>
    `},j=()=>{if(!w)return;let C=w.snapshot.scheduledTasks||[];if(C.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=C.map(L=>{let te=L.lastTaskStatus?ke[L.lastTaskStatus]||L.lastTaskStatus:"\u5DF2\u79FB\u9664",ae=!!(L.lastTaskId&&L.lastTaskStatus&&!["Done","Cancelled"].includes(L.lastTaskStatus)),H=!!(L.precheckCommand&&L.precheckCommand.trim()),K=lt(L.lastPrecheckOutcome),se=L.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${L.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${L.lastTaskId} [${a(te)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',X=q(L),de=L.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${a(L.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${L.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${L.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${L.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${L.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",he=H||L.lastPrecheckOutcome&&L.lastPrecheckOutcome!=="None"?`<span class="tag ${K.tagClass}">${a(K.label)}</span>`:"",Te=H||(L.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${L.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${L.hasOverlapWarning||L.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(L.name)}</strong>
              <span class="tag ${L.enabled?"tag-hash":""}">${L.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${a(S(L))}</span>
              ${he}
              ${!H&&ae?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${L.id} \xB7 \u5EFA\u5355 ${L.triggerCount} \u6B21${Te}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${a(L.taskTitleTemplate)} \xB7 ${a(L.model)} \xB7 P${L.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${L.enabled?a(xe(L.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${L.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${a(xe(L.lastTriggeredAtUtc))}`:""}
          </div>
          ${X}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${se}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${L.id}" data-next-enabled="${L.enabled?"false":"true"}">${L.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${L.id}">${H?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${L.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${L.id}">\u5220\u9664</button>
            </div>
          </div>
          ${de}
        </div>
      `}).join("");let _=new Map(C.map(L=>[L.id,L]));i.querySelectorAll("[data-jump-sch-task]").forEach(L=>{L.onclick=()=>{s.classList.add("hidden"),n(Number(L.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(L=>{L.onclick=()=>{let te=Number(L.dataset.toggleSch),ae=L.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(te,ae),$(ae?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(H){$(`\u5207\u6362\u5931\u8D25\uFF1A${H.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(L=>{L.onclick=()=>{let te=Number(L.dataset.triggerSch),ae=L.textContent||"\u7ACB\u5373\u89E6\u53D1";L.disabled=!0,L.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let H=await e.triggerScheduleNow(te);$(H.message||(H.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(H){$(`\u89E6\u53D1\u5931\u8D25\uFF1A${H.message}`)}finally{L.disabled=!1,L.textContent=ae}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(L=>{L.onclick=()=>{let te=Number(L.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(te),$("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(ae){$(`\u6D88\u9664\u5931\u8D25\uFF1A${ae.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(L=>{L.onclick=()=>{let te=_.get(Number(L.dataset.editSch));te&&ee(te)}}),i.querySelectorAll("[data-del-sch]").forEach(L=>{L.onclick=()=>{let te=Number(L.dataset.delSch);(async()=>{try{await e.deleteSchedule(te),$("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),N===te&&V(),await t()}catch(ae){$(`\u5220\u9664\u5931\u8D25\uFF1A${ae.message}`)}})()}})};return y.onchange=J,W.onchange=()=>re(W.value),d.onchange=()=>{d.value&&(I.value=d.value)},document.getElementById("closeScheduleModalBtn").onclick=()=>s.classList.add("hidden"),document.getElementById("resetScheduleFormBtn").onclick=()=>V(),o.addEventListener("submit",C=>{C.preventDefault(),(async()=>{try{let _=b.value.trim(),L=Number(x.value),te=Number.isFinite(L)&&x.value.trim()!==""?Math.round(L):120,ae={name:l.value.trim(),enabled:c.checked,scheduleKind:y.value,intervalMinutes:Number(m.value)||60,cronExpression:y.value==="Cron"?I.value.trim():null,taskTitleTemplate:f.value.trim(),taskDescription:E.value.trim(),priority:Number(M.value)||50,executionMode:P.value,autoMerge:A.value==="true",adapterName:W.value,model:R.value,verifyPreset:g.value,tagIds:[...U],publishImmediately:p.checked,precheckCommand:_||null,clearPrecheckCommand:N!==null&&!_,precheckTimeoutSeconds:te};N!==null?(await e.updateSchedule(N,ae),$("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(ae),$("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),V(),await t()}catch(_){$(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${_.message}`)}})()}),{open(C){w=C,V(),j(),s.classList.remove("hidden")},refresh(C){w=C,s.classList.contains("hidden")||j()}}}function qn(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),y=document.getElementById("tagColor"),T=document.getElementById("tagDesc"),v=document.getElementById("tagDefaultModel"),m=document.getElementById("tagDefaultPreset"),I=document.getElementById("tagDefaultWalkthrough"),d=document.getElementById("tagPromptHint"),b=document.getElementById("tagSortOrder"),x=document.getElementById("tagDeletePolicy"),f=null,E=null,M=R=>{if(!f)return;let g=We(f.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...g.filter(w=>w.tag.id!==R).map(w=>`<option value="${w.tag.id}">${"\u3000".repeat(w.depth)}${a(w.tag.name)}</option>`)].join("");let B=Ne(f),c=f.modelsByAdapter?.[B]||[];v.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...c.map(w=>`<option value="${a(w.modelId)}">${a(w.displayName)} (${a(w.modelId)})</option>`)].join("");let p=[...new Set(["default",...f.config.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...p.map(w=>`<option value="${a(w)}">${w==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":w==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(w)}</option>`)].join("")},P=(R=null)=>{E=null,o.textContent=R?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${R}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),y.value="#4f8cff",b.value="0",I.value="",M(null),l.value=R?String(R):""},A=R=>{E=R.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${R.id}\uFF1A${R.name}`,M(R.id),r.value=R.name,l.value=R.parentId?String(R.parentId):"",y.value=R.color||"#4f8cff",T.value=R.description||"",v.value=R.defaultModel||"",m.value=R.defaultVerifyPreset||"",I.value=R.defaultRequireWalkthrough===!0?"true":R.defaultRequireWalkthrough===!1?"false":"",d.value=R.promptHint||"",b.value=String(R.sortOrder||0)},W=()=>{if(!f)return;let R=We(f.snapshot.tags||[]);if(R.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=R.map(({tag:B,depth:c})=>`
      <div class="tag-tree-row" style="padding-left:${c*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(B.color)};"></span>
          <strong>${a(B.name)}</strong>
          ${B.defaultModel?`<span class="tag">${a(B.defaultModel)}</span>`:""}
          ${B.defaultVerifyPreset?`<span class="tag">${a(B.defaultVerifyPreset)}</span>`:""}
          ${B.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':B.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${B.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${B.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${B.id}">\u5220</button>
        </div>
      </div>
    `).join("");let g=new Map((f.snapshot.tags||[]).map(B=>[B.id,B]));s.querySelectorAll("[data-add-child]").forEach(B=>{B.onclick=()=>P(Number(B.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(B=>{B.onclick=()=>{let c=g.get(Number(B.dataset.editTag));c&&A(c)}}),s.querySelectorAll("[data-del-tag]").forEach(B=>{B.onclick=()=>{let c=Number(B.dataset.delTag);(async()=>{try{await e.deleteTag(c,x.value),$("\u6807\u7B7E\u5DF2\u79FB\u9664"),E===c&&P(),await t()}catch(p){$(`\u5220\u9664\u5931\u8D25\uFF1A${p.message}`)}})()}})};return document.getElementById("closeTagModalBtn").onclick=()=>n.classList.add("hidden"),document.getElementById("resetTagFormBtn").onclick=()=>P(),i.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let g=l.value?Number(l.value):null,B={name:r.value.trim(),color:y.value||"#4f8cff",description:T.value.trim(),sortOrder:Number(b.value)||0};E!==null?(g!==null?B.parentId=g:B.clearParentId=!0,v.value?B.defaultModel=v.value:B.clearDefaultModel=!0,m.value?B.defaultVerifyPreset=m.value:B.clearDefaultVerifyPreset=!0,I.value==="true"?B.defaultRequireWalkthrough=!0:I.value==="false"?B.defaultRequireWalkthrough=!1:B.clearDefaultRequireWalkthrough=!0,d.value.trim()?B.promptHint=d.value.trim():B.clearPromptHint=!0,await e.updateTag(E,B),$("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(g!==null&&(B.parentId=g),v.value&&(B.defaultModel=v.value),m.value&&(B.defaultVerifyPreset=m.value),I.value==="true"?B.defaultRequireWalkthrough=!0:I.value==="false"&&(B.defaultRequireWalkthrough=!1),d.value.trim()&&(B.promptHint=d.value.trim()),await e.createTag(B),$("\u6807\u7B7E\u5DF2\u521B\u5EFA")),P(),await t()}catch(g){$(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${g.message}`)}})()}),{open(R){f=R,P(),W(),n.classList.remove("hidden")},refresh(R){f=R,n.classList.contains("hidden")||W()}}}function Wn(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),r=document.getElementById("inDesc"),l=document.getElementById("inPriority"),y=document.getElementById("inMode"),T=document.getElementById("inAutoMerge"),v=document.getElementById("inParentTask"),m=document.getElementById("inAdapter"),I=document.getElementById("inModelSelect"),d=document.getElementById("customModelWrap"),b=document.getElementById("inCustomModel"),x=document.getElementById("inSaveCustomModel"),f=document.getElementById("inPreset"),E=document.getElementById("inRequireWalkthrough"),M=document.getElementById("publishFieldWrap"),P=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),W=document.getElementById("depSearchInput"),R=document.getElementById("depShowDone"),g=document.getElementById("depSelectedChips"),B=document.getElementById("depPicker"),c=document.getElementById("submitTaskBtn"),p=document.getElementById("taskAddImgBtn"),w=document.getElementById("taskAddFileBtn"),N=document.getElementById("taskAttImageInput"),U=document.getElementById("taskAttFileInput"),J=document.getElementById("taskAttDropZone"),re=document.getElementById("taskAttEmptyHint"),ue=document.getElementById("taskAttList"),V=null,ee=null,S=new Set,q=new Set,j=[],C=new Set,_=0,L=!1,te=!1,ae=!1;E.onchange=()=>{ae=!0};let H=()=>{re.classList.toggle("hidden",j.length>0||_>0);let Q=_>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${_} \u4E2A\u9644\u4EF6...</span>`:"";ue.innerHTML=St(j,e)+Q,Xe(ue,j,e,{onRemovePending:async D=>{j=j.filter(ne=>ne.id!==D.id),H(),C.has(D.id)&&(C.delete(D.id),await e.deleteAttachment(D.id).catch(()=>{}))}})},K=async Q=>{if(Q.length!==0){_+=Q.length,H();try{let D=await ct(Q,e,{maxCount:50,currentCount:j.length});for(let ne of D)j.push(ne),C.add(ne.id);D.length>0&&$(`\u5DF2\u6DFB\u52A0 ${D.length} \u4E2A\u9644\u4EF6`)}catch(D){$(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${D.message}`)}finally{_=Math.max(0,_-Q.length),H()}}};p.onclick=()=>{N.value="",N.click()},w.onclick=()=>{U.value="",U.click()},N.onchange=()=>{let Q=N.files?Array.from(N.files):[];Q.length>0&&K(Q)},U.onchange=()=>{let Q=U.files?Array.from(U.files):[];Q.length>0&&K(Q)},_e(J,Q=>{K(Q)}),_e(r,Q=>{K(Q)}),r.addEventListener("paste",Q=>{let D=Ye(Q.clipboardData);D.length>0&&(Q.preventDefault(),K(D))});let se=(Q,D)=>{if(!V)return;let ne=V.modelsByAdapter?.[Q]||[],ie=ne.some(le=>le.modelId.toLowerCase()===D.toLowerCase()),me=ne.map(le=>`<option value="${a(le.modelId)}">${a(le.displayName)} (${a(le.modelId)})</option>`).join("");if(I.innerHTML=`${me}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,ie){let le=ne.find(ce=>ce.modelId.toLowerCase()===D.toLowerCase());I.value=le.modelId,d.classList.add("hidden"),b.value=""}else D?(I.value="__custom__",d.classList.remove("hidden"),b.value=D):ne.length>0&&(I.value=ne[0].modelId,d.classList.add("hidden"))},X=()=>{if(!V)return;let Q=We(V.snapshot.tags||[]);if(Q.length===0){A.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}A.innerHTML=Q.map(({tag:D,depth:ne})=>{let ie=q.has(D.id)?"checked":"",me=[D.defaultModel?`\u6A21\u578B:${D.defaultModel}`:"",D.defaultVerifyPreset?`\u9A8C\u8BC1:${D.defaultVerifyPreset}`:"",D.defaultRequireWalkthrough===!0?"\u9700WT":D.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ne*14+4}px;">
          <input type="checkbox" value="${D.id}" ${ie} />
          <span class="color-dot" style="background:${a(D.color)};"></span>
          <span>${a(D.name)}</span>
          ${me?`<span class="task-id">(${a(me)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(D=>{D.onchange=()=>{let ne=Number(D.value);D.checked?q.add(ne):q.delete(ne),!ee&&V&&de(V.snapshot.tags)}})},de=Q=>{let D=new Map(Q.map(le=>[le.id,le])),ne=null,ie=null,me=null;for(let le of q){let ce=le,z=new Set;for(;ce&&!z.has(ce);){z.add(ce);let Z=D.get(ce);if(!Z)break;!ne&&Z.defaultModel&&(ne=Z.defaultModel),!ie&&Z.defaultVerifyPreset&&(ie=Z.defaultVerifyPreset),me===null&&typeof Z.defaultRequireWalkthrough=="boolean"&&(me=Z.defaultRequireWalkthrough),ce=Z.parentId}}!L&&ne&&se(m.value,ne),!te&&ie&&(f.value=ie),!ae&&me!==null&&(E.checked=me)},he=()=>{if(!V)return;let Q=V.snapshot.tasks,D=new Map((V.snapshot.tags||[]).map(z=>[z.id,z])),ne=new Map(Q.map(z=>[z.id,z])),ie=W.value.trim().toLowerCase(),me=R.checked,le=ee?.id??-1;S.size===0?g.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(g.innerHTML=[...S].map(z=>{let Z=ne.get(z),Ce=Z?`#${Z.id} ${Z.title}`:`#${z}`;return`<span class="chip">#${z} ${a(Z?Z.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${z}" title="${a(Ce)}">\xD7</button></span>`}).join(""),g.querySelectorAll("[data-remove-dep]").forEach(z=>{z.onclick=()=>{S.delete(Number(z.dataset.removeDep)),he()}}));let ce=Q.filter(z=>z.id!==le&&z.status!=="Cancelled").filter(z=>me||z.status!=="Done"||S.has(z.id)).filter(z=>{if(!ie)return!0;let Z=ie.startsWith("#")?ie.slice(1):ie,Ce=(z.tagIds||[]).map(Le=>D.get(Le)?.name||"").join(" ").toLowerCase();return String(z.id).includes(Z)||z.title.toLowerCase().includes(ie)||(ke[z.status]||z.status).toLowerCase().includes(ie)||Ce.includes(ie)}).sort((z,Z)=>{let Ce=z.status==="Done"?1:0,Le=Z.status==="Done"?1:0;return Ce!==Le?Ce-Le:Z.id-z.id});B.innerHTML=ce.length>0?ce.slice(0,80).map(z=>{let Z=S.has(z.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${z.id}" ${Z} />
              <span class="status-badge st-${a(z.status)}">${a(ke[z.status]||z.status)}</span>
              <span class="task-key task-key-sm">#${z.id}</span>
              <span class="picker-text">${a(z.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',B.querySelectorAll('input[type="checkbox"]').forEach(z=>{z.onchange=()=>{let Z=Number(z.value);z.checked?S.add(Z):S.delete(Z),he()}})};m.onchange=()=>{let Q=I.value==="__custom__"?b.value.trim():I.value;se(m.value,Q)},I.onchange=()=>{L=!0,I.value==="__custom__"?(d.classList.remove("hidden"),b.focus()):d.classList.add("hidden")},f.onchange=()=>{te=!0},W.oninput=he,R.onchange=he;let Te=(Q,D,ne,ie,me,le)=>{V=Q,m.innerHTML=Q.adapters.map(Z=>`<option value="${a(Z.name)}">${a(Z.displayName||Z.name)} (${Z.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),m.value=ie;let ce=[...new Set(["default",...Q.config.verifyPresets||[],"skip"])];f.innerHTML=ce.map(Z=>`<option value="${a(Z)}">${Z==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":Z==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(Z)}</option>`).join(""),f.value=ce.includes(le)?le:"default";let z=Q.snapshot.tasks.filter(Z=>Z.id!==D&&Z.status!=="Cancelled");v.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...z.map(Z=>`<option value="${Z.id}">#${Z.id} [${a(ke[Z.status]||Z.status)}] ${a(Z.title)}</option>`)].join(""),v.value=ne?String(ne):"",se(ie,me),W.value="",R.checked=!1,x.checked=!1,X(),he()},Se=(Q,D=null)=>{ee=null,L=!1,te=!1,ae=!1,S=new Set,q=new Set,j=[],C=new Set,_=0,s.textContent=D?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${D}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",c.textContent="\u521B\u5EFA\u5DE5\u5355",M.classList.remove("hidden"),i.reset(),l.value="50",y.value="AutoImplement",T.value=Q.config.autoMergeByDefault?"true":"false",P.checked=!0,Te(Q,null,D,Ne(Q),Q.config.defaultModel||"pro","default"),H(),n.classList.remove("hidden"),o.focus()},oe=(Q,D,ne)=>{if(ee=D,L=!0,te=!0,ae=!0,S=new Set(D.dependencyIds||[]),q=new Set(D.tagIds||[]),j=ne?[...ne]:[],C=new Set,_=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${D.id}`,c.textContent="\u4FDD\u5B58\u4FEE\u6539",M.classList.add("hidden"),o.value=D.title,r.value=D.description,l.value=String(D.priority),y.value=D.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",T.value=D.autoMerge?"true":"false",E.checked=!!D.requireWalkthrough,Te(Q,D.id,D.parentTaskId??null,D.adapterName,D.model,D.verifyPreset),H(),n.classList.remove("hidden"),!ne){let ie=D.id;e.getTask(ie).then(me=>{if(ee?.id===ie&&me.detail.attachments){let le=j.filter(ce=>C.has(ce.id));j=[...me.detail.attachments,...le],H()}}).catch(()=>{})}},ge=()=>{let Q=[...C];C.clear();for(let D of Q)e.deleteAttachment(D).catch(()=>{})},fe=()=>{ge(),n.classList.add("hidden"),ee=null,j=[]};return document.getElementById("closeTaskModalBtn").onclick=fe,document.getElementById("cancelTaskModalBtn").onclick=fe,i.addEventListener("submit",Q=>{Q.preventDefault(),(async()=>{try{let D=m.value,ne=I.value==="__custom__",ie=ne?b.value.trim():I.value;if(!ie){$("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ne&&x.checked&&await e.saveModel(D,ie,ie,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),_>0){$("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let me=v.value,le=me?Number(me):void 0,ce=j.map(Z=>Z.id),z={title:o.value.trim(),description:r.value.trim(),priority:Number(l.value),executionMode:y.value,autoMerge:T.value==="true",requireWalkthrough:E.checked,adapterName:D,model:ie,verifyPreset:f.value,dependencyIds:[...S],tagIds:[...q],attachmentIds:ce};if(ee)le?z.parentTaskId=le:z.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(ee.status)||delete z.dependencyIds,await e.updateTask(ee.id,z),C.clear(),$(`\u5DE5\u5355 #${ee.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{le&&(z.parentTaskId=le),z.publishImmediately=P.checked;let Z=await e.createTask(z);C.clear(),$(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${Z.id}`)}fe(),await t()}catch(D){$(`\u64CD\u4F5C\u5931\u8D25\uFF1A${D.message}`)}})()}),{openCreate:Se,openEdit:oe,close:fe}}function jn(e,t,n,s,i){let{snapshot:o,mergeQueue:r}=n,l=new Map(o.tags.map(p=>[p.id,p])),y=new Map((o.scheduledTasks||[]).map(p=>[p.id,p])),T=new Map;for(let p of o.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let w=T.get(p.lastTaskId)||[];w.push(p),T.set(p.lastTaskId,w)}let v=new Set(o.staleSessionTaskIds||[]),m=o.sessionActivities||{},I=o.unreadMessageCounts||{},d=vs(o.tasks,o.subtaskProgressByTaskId),b=pn(n.testQueue),x=gn(r),f=r?.active??null,E=f?.taskId??o.activeMergeTaskId??null,M=o.tasks.filter(p=>p.status==="Failed"||p.status==="PlanReady"||v.has(p.id)||T.has(p.id));t.innerHTML=[`<button class="tab-btn ${M.length>0?"is-alert":""} ${s.activeMobileTab==="attention"?"active":""}" data-tab="attention">\u9700\u5173\u6CE8 (${M.length})</button>`,...Wt.map(p=>{let w=o.tasks.filter(N=>p.statuses.includes(N.status)).length;return`<button class="tab-btn ${s.activeMobileTab===p.key?"active":""}" data-tab="${p.key}">${a(p.title)} (${w})</button>`}),`<button class="tab-btn ${s.activeMobileTab==="all"?"active":""}" data-tab="all">\u5168\u90E8 (${o.tasks.length})</button>`].join(""),t.querySelectorAll(".tab-btn").forEach(p=>{p.onclick=()=>i.onMobileTabChange(p.dataset.tab||"attention")});let P=new Map(o.tasks.map(p=>[p.id,p])),A={boardState:n,taskById:P,tagById:l,scheduleById:y,blockingSchedulesByTaskId:T,staleSet:v,sessionActivities:m,unreadCounts:I,subtaskProgressMap:d,testRunByTaskMap:b,mergeEntryByTaskMap:x,activeMerge:f,activeMergeTaskId:E};if(e.className="board-grid",s.activeMobileTab==="attention"&&window.innerWidth<=780){let p=at(M,"attention",A),w=p.map(N=>ot(N,A)).join("")||'<div class="empty-col">\u76EE\u524D\u4E00\u5207\u987A\u7545\uFF0C\u6CA1\u6709\u9700\u8981\u4EBA\u5DE5\u5904\u7406\u7684\u5361\u70B9 \u{1F389}</div>';e.innerHTML=`
      <section class="column column-urgent">
        <div class="column-header">
          <span class="column-title-group"><i class="column-dot" style="background:var(--err);"></i><span>\u9700\u8981\u4F60\u5173\u6CE8</span></span>
          <span class="column-count">${p.length}</span>
        </div>
        <div class="column-list" data-col-scroll="attention">${w}</div>
      </section>
    `,Un(e,i);return}e.innerHTML=Wt.map(p=>{let w=o.tasks.filter(ue=>p.statuses.includes(ue.status)),N=s.activeMobileTab!=="all"&&s.activeMobileTab!==p.key?"mobile-hidden":"";if(p.key==="done"&&s.doneColumnCollapsed&&window.innerWidth>780)return`
        <section class="column column-collapsed ${N}" id="expandDoneColBtn" title="\u70B9\u51FB\u5C55\u5F00\u5DF2\u5B8C\u6210\u5217">
          <span class="column-count">${w.length}</span>
          <span class="column-collapsed-title">\u5DF2\u5B8C\u6210 \u25B8</span>
        </section>
      `;let U="",J="";if(p.key==="active"){let ue=at(w.filter(q=>q.status==="Planning"||q.status==="Running"),"active",A),V=at(w.filter(q=>q.status==="Waiting"),"waiting",A),ee=ue.map(q=>ot(q,A)).join("")||'<div class="empty-col" style="padding:10px 6px;">\u6682\u65E0\u5360\u69FD\u6267\u884C\u4E2D\u7684\u5DE5\u5355</div>',S=V.length>0?`
          <div class="col-subhead col-subhead-sep">
            <span>\u23F3 \u534F\u4F5C\u6302\u8D77\u7B49\u5F85</span>
            <span>${V.length}</span>
          </div>
          ${V.map(q=>ot(q,A)).join("")}
        `:"";U=`
        <div class="col-subhead">
          <span>\u26A1 \u5360\u69FD\u8FD0\u884C\u4E2D</span>
          <span class="mono">${o.activeSlotCount}/${o.maxConcurrency}</span>
        </div>
        ${ee}
        ${S}
      `}else if(p.key==="done"){let ue=at(w.filter(j=>j.status==="Done"),"done",A),V=at(w.filter(j=>j.status==="Cancelled"),"done",A),ee=ue.map(j=>j.id);ee.length>0&&(J+=`<button type="button" class="btn btn-ghost btn-xs" id="bulkArchiveDoneBtn" title="\u4E00\u952E\u5F52\u6863\u5F53\u524D\u5217\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u5171 ${ee.length} \u6761\uFF09">\u{1F4E6} \u6E05\u7A7A</button>`),J+='<button type="button" class="btn btn-ghost btn-xs" id="collapseDoneColBtn" title="\u6298\u53E0\u5DF2\u5B8C\u6210\u5217">\u25C2</button>';let S=ue.map(j=>ot(j,A)).join("")||'<div class="empty-col">\u6682\u65E0\u5DF2\u5B8C\u6210\u5DE5\u5355</div>',q=V.length>0?`
          <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleCancelledBtn">
            <span>\u5DF2\u64A4\u9500 (${V.length})</span>
            <span>${s.cancelledExpanded?"\u25BE":"\u25B8"}</span>
          </button>
          ${s.cancelledExpanded?V.map(j=>ot(j,A)).join(""):""}
        `:"";U=`${S}${q}`}else U=at(w,p.key,A).map(V=>ot(V,A)).join("")||`<div class="empty-col">${p.key==="failed"?"\u6CA1\u6709\u5931\u8D25\u5DE5\u5355 \u{1F44D}":"\u6682\u65E0\u5DE5\u5355"}</div>`;return`
      <section class="column ${p.columnClass||""} ${N}">
        <div class="column-header">
          <span class="column-title-group">
            <i class="column-dot" style="background:${p.dotColor};"></i>
            <span>${a(p.title)}</span>
            <span class="column-count">${w.length}</span>
          </span>
          <span class="column-actions">${J}</span>
        </div>
        <div class="column-list" data-col-scroll="${p.key}">${U}</div>
      </section>
    `}).join(""),Un(e,i);let R=e.querySelector("#expandDoneColBtn");R&&(R.onclick=()=>i.onToggleDoneCollapsed());let g=e.querySelector("#collapseDoneColBtn");g&&(g.onclick=()=>i.onToggleDoneCollapsed());let B=e.querySelector("#toggleCancelledBtn");B&&(B.onclick=()=>i.onToggleCancelledExpanded());let c=e.querySelector("#bulkArchiveDoneBtn");c&&(c.onclick=()=>{let p=o.tasks.filter(w=>w.status==="Done"&&!w.isArchived).map(w=>w.id);p.length!==0&&(async()=>await qe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${p.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5230\u5F52\u6863\u7BB1\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&i.onBulkArchiveDone(p))()})}function at(e,t,n){let s=[...e];if(t==="merge")return s.sort((o,r)=>{let l=n.activeMergeTaskId===o.id?0:1,y=n.activeMergeTaskId===r.id?0:1;if(l!==y)return l-y;let T=n.mergeEntryByTaskMap.get(o.id)?.queuePosition??9999,v=n.mergeEntryByTaskMap.get(r.id)?.queuePosition??9999;return T-v||r.priority-o.priority||o.id-r.id}),s;if(t==="done")return s.sort((o,r)=>{let l=new Date(o.completedAtUtc||o.updatedAtUtc).getTime();return new Date(r.completedAtUtc||r.updatedAtUtc).getTime()-l||r.id-o.id}),s;if(t==="backlog"){let o=r=>r==="Queued"?0:r==="Blocked"?1:2;return s.sort((r,l)=>o(r.status)-o(l.status)||l.priority-r.priority||r.id-l.id),s}let i=o=>{let r=0;return o.status==="Failed"&&(r+=40),n.blockingSchedulesByTaskId.has(o.id)&&(r+=30),n.staleSet.has(o.id)&&(r+=25),n.boardState.snapshot.mergeLockTaskId===o.id&&(r+=20),o.status==="PlanReady"&&(r+=15),(n.unreadCounts[String(o.id)]||0)>0&&(r+=10),n.testRunByTaskMap.get(o.id)?.status==="Running"&&(r+=5),r};return s.sort((o,r)=>i(r)-i(o)||r.priority-o.priority||o.id-r.id),s}function Un(e,t){e.querySelectorAll(".card").forEach(n=>{n.onclick=()=>t.onSelectTask(Number(n.dataset.taskId))}),e.querySelectorAll(".card-force-wake").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onForceWake(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-archive-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onArchiveTask(Number(n.dataset.taskId),n.dataset.nextArchived==="true")}}),e.querySelectorAll(".card-approve-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onApprovePlan(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-retry-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onRetryTask(Number(n.dataset.taskId))}}),e.querySelectorAll(".card-start-now-btn").forEach(n=>{n.onclick=s=>{s.stopPropagation(),t.onStartTaskNow(Number(n.dataset.taskId))}})}function vs(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=s.get(i.parentTaskId)||[];o.push(i),s.set(i.parentTaskId,o)}for(let[i,o]of s.entries()){let r=et(o);r&&n.set(i,r)}return n}function ys(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function ot(e,t){let n=t.blockingSchedulesByTaskId.get(e.id)||[],s=t.staleSet.has(e.id),i=t.sessionActivities[String(e.id)],o=t.unreadCounts[String(e.id)]||0,r=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,l=t.boardState.snapshot.mergeLockTaskId===e.id,y=t.testRunByTaskMap.get(e.id),T=e.status==="Failed"?"card-failed":e.status==="PlanReady"?"card-plan-ready":e.status==="Waiting"?"card-waiting":e.status==="MergeQueued"?"card-merging":e.status==="Running"?"card-running":e.status==="Planning"?"card-planning":e.status==="Done"?"card-done":e.status==="Cancelled"?"card-cancelled":"",v=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",m=[];e.status==="Failed"&&e.lastError?m.push(`<div class="card-excerpt card-excerpt-err" title="${a(e.lastError)}">${a(e.lastError)}</div>`):e.status==="PlanReady"&&e.planSummary&&m.push(`<div class="card-excerpt card-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`);let I=tt(t.subtaskProgressMap.get(e.id),"card");if(I&&m.push(I),e.status==="MergeQueued"){let P=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,A=t.mergeEntryByTaskMap.get(e.id),W=It(P,A,y);W&&m.push(W)}else{let P=pt(y,e.status);P&&m.push(P)}let d=[];e.parentTaskId&&d.push(`<span class="tag tag-parent">\u2191 #${e.parentTaskId}</span>`),o>0&&d.push(`<span class="tag tag-msg">\u2709 ${o} \u672A\u8BFB</span>`),r>0&&d.push(`<span class="tag" title="\u5305\u542B ${r} \u4E2A\u56FE\u7247\u6216\u6587\u4EF6\u9644\u4EF6">\u{1F4CE} ${r}</span>`),e.requireWalkthrough?d.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u2705 WT</span>`:'<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">\u{1F4DD} \u9700WT</span>'):e.walkthroughDocPath&&d.push(`<span class="tag" title="Walkthrough\uFF1A${a(e.walkthroughDocPath)}">\u{1F4D6} WT</span>`),l&&d.push('<span class="tag tag-warn">\u{1F512} \u5408\u5E76\u72EC\u5360</span>');let b=bs(i,s);b&&d.push(b);for(let P of n)d.push(`<span class="tag tag-err" title="${a(P.overlapWarningMessage||"")}">\u26A0 \u963B\u585E\u5B9A\u65F6:${a(P.name)}</span>`);if(e.status==="Waiting"){let P=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(A=>`#${A}`).join(","):"\u4FE1\u7BB1";d.push(`<span class="tag tag-wait">\u7B49 ${P} \xB7 ${a(Pt(e.waitTimeoutAtUtc))}</span>`)}e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&d.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&d.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,3).map(P=>`#${P}`).join(",")}${e.dependencyIds.length>3?"\u2026":""}</span>`);let x=(e.tagIds||[]).map(P=>t.tagById.get(P)).filter(P=>!!P);for(let P of x.slice(0,2))d.push(`<span class="tag tag-custom" style="border-color:${a(P.color)};color:${a(P.color)};">${a(P.name)}</span>`);x.length>2&&d.push(`<span class="tag">+${x.length-2}</span>`);let f=[];ys(e,t)&&f.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u6EE1\u8DB3\u524D\u7F6E\u6761\u4EF6\u4E14\u69FD\u4F4D\u672A\u6EE1\uFF0C\u7ACB\u5373\u5F00\u59CB\u6267\u884C\uFF08\u65E0\u89C6\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF09">\u25B6 \u7ACB\u5373\u6267\u884C</button>`),e.status==="Failed"&&f.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>`),e.status==="PlanReady"&&f.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">\u2713 \u6279\u51C6\u5F00\u5DE5</button>`),e.status==="Waiting"&&f.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">\u26A1 \u5F3A\u5236\u5524\u9192</button>`),(e.status==="Done"||e.status==="Cancelled")&&f.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355\u5E76\u540C\u6B65\u5F52\u6863\u5173\u8054\u4F1A\u8BDD">\u{1F4E6} \u5F52\u6863</button>`);let E=f.length>0?`<div class="card-actions">${f.join("")}</div>`:"",M=n.length>0?"card-schedule-warn":"";return`
    <article class="card ${T} ${M}" data-task-id="${e.id}">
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
  `}function bs(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${s}</span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;default:return t?'<span class="tag tag-err">\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>':""}}var Gt=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"#5e8bff",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"#a78bfa",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"#ec4899",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"#f97316",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"#22d3ee",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u6279\u65B9\u6848",color:"#f0ad3e",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Kt=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Jt=80,Ke=new Set,Re="full",_n="",Ie=0,Ae=0,Zt=0,gt=null;function $s(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=s/i,r=Kt[Kt.length-1];for(let v of Kt)if(v>=o){r=v;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),y=Math.ceil(e/r)*r,T=[];for(let v=y;v<=t;v+=r){let m=(v-e)/s*100;m>=0&&m<=100&&T.push({ms:v,pct:m,label:wt(v,l)})}return(T.length===0||T[0].pct>14)&&T.unshift({ms:e,pct:0,label:wt(e,l)}),T[T.length-1].pct<86&&T.push({ms:t,pct:100,label:wt(t,l)}),T}function zn(e,t,n,s){gt&&(gt.disconnect(),gt=null),e.className="timeline-page";let i=new Map(n.map(H=>[H.id,H])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${t.windowStartUtc}|${s.includeArchived}`;_n!==l||Ae<=Ie||Ie<o-6e4||Ae>r+3e5?(_n=l,Ie=o,Ae=r):Math.abs(Ae-r)<3e4&&Math.abs(Ie-o)<3e4&&(Ie=o,Ae=r);let y=t.excludedArchivedTaskCount??0,T=s.includeArchived?'<span class="tl-archived-notice">\u5DF2\u5305\u542B\u5386\u53F2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u6062\u590D\u9690\u85CF\u5F52\u6863</button></span>':y>0?`<span class="tl-archived-notice">\u5DF2\u9690\u85CF ${y} \u6761\u5DF2\u5F52\u6863\u5DE5\u5355 <button type="button" class="btn btn-xs" id="tlToggleArchivedBtn">\u7EB3\u5165\u590D\u76D8\u5386\u53F2\u5E76\u53D1</button></span>`:"",v=Gt.map(H=>`
      <button type="button" class="legend-item legend-toggle ${Ke.has(H.key)?"is-hidden":""}" data-series-toggle="${H.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${H.swatchClass}" style="border-top-color:${H.color};"></i>
        <span>${a(H.label)}</span>
      </button>
    `).join(""),m=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(H=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ze[H]};"></i>
      ${a(ke[H])}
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
          ${v}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Re==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Re==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Re==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Re==="mini"?"is-mini":Re==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let I=e.querySelector("#tlWorkspace"),d=e.querySelector("#tlChartBand"),b=e.querySelector("#tlYAxisCol"),x=e.querySelector("#tlChartWrap"),f=e.querySelector("#tlTopAxisTrack"),E=e.querySelector("#tlTopTicks"),M=e.querySelector("#tlBottomTicks"),P=e.querySelector("#tlScroll"),A=e.querySelector("#tlRowsHost"),W=e.querySelector("#tlCrosshairLine"),R=e.querySelector("#tlCrosshairPill"),g=e.querySelector("#tlChartTooltip"),B=Date.now(),c=t.concurrencySeries||[],p=c.map(H=>new Date(H.atUtc).getTime()),w=[],N=()=>f.getBoundingClientRect(),U=()=>window.innerWidth<=640?60:44,J=()=>{let H=Math.max(240,f.clientWidth||640);w=$s(Ie,Ae,H);let K=w.map((se,X)=>`<span class="tl-tick-label ${X===0&&se.pct<4?"is-first":X===w.length-1&&se.pct>96?"is-last":""}" style="left:${se.pct.toFixed(3)}%;">${a(se.label)}</span>`).join("");E.innerHTML=K,M.innerHTML=K},re=()=>{if(Re==="collapsed")return;let H=Math.max(240,Math.floor(x.clientWidth||f.clientWidth||640)),K=Re==="mini"?64:154,se=10,de=Math.max(24,K-se-8),he=Math.max(1,Ae-Ie),Te=Gt.filter(k=>!Ke.has(k.key)),Se=c.reduce((k,F)=>Math.max(k,F.activeExecutionCount,F.activeTestCount??0,F.queuedTestCount??0,F.waitingCount,F.mergeQueuedCount,F.planReadyCount),0),oe=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,Se+1,2),ge=k=>(k-Ie)/he*H,fe=k=>se+de-k/oe*de;b.innerHTML=`<span>${oe}</span>${Re==="full"?`<span>${Math.round(oe/2)}</span>`:""}<span>0</span>`;let Q=de/oe,D=Math.min(3.2,Math.max(1.8,Q*.22)),ne=se+2,ie=se+de-1.5,me=new Map;for(let k of Te)me.set(k.key,new Array(c.length));for(let k=0;k<c.length;k++){let F=c[k],be=new Map;for(let pe of Te){let $e=pe.pick(F),u=be.get($e)||[];u.push(pe),be.set($e,u)}for(let[pe,$e]of be.entries()){let u=fe(pe),h=$e.length;for(let O=0;O<h;O++){let Y=u;h>1?Y=pe===0?ie-(h-1-O)*D:u+(O-(h-1)/2)*D:pe===0&&(Y=ie),me.get($e[O].key)[k]=Math.max(ne,Math.min(ie,Y))}}}let le=k=>{if(c.length===0)return"";let F=me.get(k.key);if(!F||F.length===0)return"";let be=`M ${ge(p[0]).toFixed(1)} ${F[0].toFixed(1)}`;for(let pe=1;pe<c.length;pe++){let $e=F[pe-1].toFixed(1),u=ge(p[pe]).toFixed(1),h=F[pe].toFixed(1);be+=` L ${u} ${$e} L ${u} ${h}`}return be},ce=()=>{if(c.length===0||Ke.has("active"))return"";let k=`M ${ge(p[0]).toFixed(1)} ${fe(c[0].activeExecutionCount).toFixed(1)}`;for(let $e=1;$e<c.length;$e++){let u=fe(c[$e-1].activeExecutionCount).toFixed(1),h=ge(p[$e]).toFixed(1),O=fe(c[$e].activeExecutionCount).toFixed(1);k+=` L ${h} ${u} L ${h} ${O}`}let F=ge(p[c.length-1]).toFixed(1),be=ge(p[0]).toFixed(1),pe=(se+de).toFixed(1);return`${k} L ${F} ${pe} L ${be} ${pe} Z`},z=w.map(k=>{let F=k.pct/100*H;return`<line x1="${F.toFixed(1)}" y1="${se}" x2="${F.toFixed(1)}" y2="${(se+de).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Z=[0,Math.round(oe/2),oe].filter((k,F,be)=>be.indexOf(k)===F).map(k=>{let F=fe(k);return`<line x1="0" y1="${F.toFixed(1)}" x2="${H}" y2="${F.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ce=fe(t.maxConcurrency),Le=ce(),De=Te.map(k=>{let F=le(k);if(!F)return"";let be=k.dashArray?` stroke-dasharray="${k.dashArray}"`:"";return`<path d="${F}" fill="none" stroke="${k.color}" stroke-width="${k.strokeWidth}"${be} stroke-linejoin="round" stroke-linecap="round" />`}).join("");x.innerHTML=`
      <svg width="${H}" height="${K}" viewBox="0 0 ${H} ${K}" class="concurrency-svg" preserveAspectRatio="none">
        ${Z}
        ${z}
        <line x1="0" y1="${Ce.toFixed(1)}" x2="${H}" y2="${Ce.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Le?`<path d="${Le}" fill="rgba(94,139,255,0.14)" />`:""}
        ${De}
      </svg>
    `},ue=()=>{let H=t.tasks.length;if(H===0){A.style.paddingTop="0px",A.style.paddingBottom="0px",A.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let K=U(),se=Math.max(1,Ae-Ie),X=H>Jt,de=0,he=H;if(X){let oe=P.clientHeight||480,ge=Math.ceil(oe/K);de=Math.max(0,Math.floor(P.scrollTop/K)-8),he=Math.min(H,de+ge+16),A.style.paddingTop=`${de*K}px`,A.style.paddingBottom=`${Math.max(0,H-he)*K}px`}else A.style.paddingTop="0px",A.style.paddingBottom="0px";let Te=w.map(oe=>`<span class="gantt-gridline" style="left:${oe.pct.toFixed(3)}%;"></span>`).join(""),Se=t.tasks.slice(de,he);A.innerHTML=Se.map(oe=>{let ge=oe.tagIds.slice(0,1).map(D=>{let ne=i.get(D);return ne?`<span class="tag tag-custom" style="border-color:${a(ne.color)};color:${a(ne.color)};">${a(ne.name)}</span>`:""}).join(""),fe=oe.spans.map(D=>{let ne=new Date(D.startedAtUtc).getTime(),ie=D.endedAtUtc?new Date(D.endedAtUtc).getTime():B;if(ie<=Ie||ne>=Ae)return"";let me=Math.max(Ie,ne),le=Math.min(Ae,ie);if(le<=me)return"";let ce=(me-Ie)/se*100,z=Math.max(.45,(le-me)/se*100),Z=Ze[D.status]||"#64748b",Ce=Math.max(0,(ie-ne)/1e3),Le=`${ke[D.status]||D.status}\uFF08\u7B2C ${D.attempt} \u6B21\uFF09
${xe(D.startedAtUtc)} ~ ${D.endedAtUtc?xe(D.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ee(Ce)}${D.note?`
\u8BF4\u660E\uFF1A${D.note}`:""}`;return`<div class="gantt-seg" style="left:${ce.toFixed(3)}%;width:${z.toFixed(3)}%;background:${Z};" title="${a(Le)}"></div>`}).join(""),Q=oe.currentStatus==="Failed"?"task-key-err":oe.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${oe.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Q}">#${oe.taskId}</span>
              <span class="gantt-title" title="${a(oe.title)}">${a(oe.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(oe.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(ke[oe.currentStatus]||oe.currentStatus)}</span>
              ${ge}
            </div>
          </div>
          <div class="gantt-track">
            ${Te}
            <div class="gantt-bar-wrap">${fe}</div>
          </div>
        </div>
      `}).join("")},V=()=>{J(),re(),ue()},ee=(H,K)=>{let se=N(),X=I.getBoundingClientRect();if(se.width<=0)return;let de=H-se.left;if(de<0||de>se.width){S();return}let he=se.left-X.left+de,Te=(Re==="collapsed"?f:d).getBoundingClientRect().top-X.top,Se=P.getBoundingClientRect().bottom-X.top;W.style.top=`${Math.max(0,Math.round(Te))}px`,W.style.height=`${Math.max(0,Math.round(Se-Te))}px`,W.style.transform=`translateX(${he.toFixed(1)}px)`,W.classList.remove("hidden");let oe=de/se.width,ge=Ie+oe*(Ae-Ie);R.textContent=Ut(ge);let fe=Math.max(58,Math.min(se.width-58,de));if(R.style.left=`${fe.toFixed(0)}px`,R.classList.remove("hidden"),K&&c.length>0&&Re!=="collapsed"){let Q=0;for(let z=0;z<p.length&&p[z]<=ge;z++)Q=z;let D=c[Q],ne=Gt.map(z=>`
        <div class="chart-tooltip-row" ${Ke.has(z.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${z.color};"></i>${a(z.label)}</span>
          <span class="chart-tooltip-val">${z.pick(D)}</span>
        </div>
      `).join("");g.innerHTML=`
        <div class="chart-tooltip-time">${a(Ut(ge))}</div>
        ${ne}
      `,g.classList.remove("hidden");let ie=g.offsetWidth||180,me=d.getBoundingClientRect().top-X.top+8,le=he+12,ce=le+ie>X.width-8?Math.max(8,he-ie-12):le;g.style.top=`${Math.round(me)}px`,g.style.left=`${Math.round(ce)}px`}else g.classList.add("hidden")},S=()=>{W.classList.add("hidden"),R.classList.add("hidden"),g.classList.add("hidden")},q=(H,K=.5)=>{let se=Math.max(6e4,r-o),X=Ae-Ie,de=Math.min(se,6e4),he=Math.max(de,Math.min(se,X*H)),Se=Ie+X*K-he*K,oe=Se+he;Se<o&&(Se=o,oe=Math.min(r,Se+he)),oe>r&&(oe=r,Se=Math.max(o,oe-he)),Ie=Se,Ae=oe,V()},j=()=>{Ie=o,Ae=r,V()},C=e.querySelector("#tlToggleArchivedBtn");C&&(C.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-series-toggle]").forEach(H=>{H.onclick=()=>{let K=H.dataset.seriesToggle;Ke.has(K)?(Ke.delete(K),H.classList.remove("is-hidden")):(Ke.add(K),H.classList.add("is-hidden")),re()}}),e.querySelectorAll("[data-chart-mode]").forEach(H=>{H.onclick=()=>{Re=H.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(K=>K.classList.toggle("active",K===H)),d.classList.toggle("is-mini",Re==="mini"),d.classList.toggle("is-collapsed",Re==="collapsed"),V()}}),e.querySelector("#tlZoomInBtn").onclick=()=>q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>j(),f.ondblclick=()=>j();let _=null,L=0,te=0;f.onmousedown=H=>{_=H.clientX,L=Ie,te=Ae;let K=X=>{if(_===null)return;let de=Math.max(1,f.clientWidth),he=X.clientX-_,Te=te-L,Se=-(he/de)*Te,oe=L+Se,ge=te+Se;oe<o&&(oe=o,ge=o+Te),ge>r&&(ge=r,oe=Math.max(o,r-Te)),Ie=oe,Ae=ge,V()},se=()=>{_=null,window.removeEventListener("mousemove",K),window.removeEventListener("mouseup",se)};window.addEventListener("mousemove",K),window.addEventListener("mouseup",se)};let ae=(H,K)=>{if(K&&!H.ctrlKey&&!H.metaKey)return;H.preventDefault();let se=N(),X=se.width>0?Math.max(0,Math.min(1,(H.clientX-se.left)/se.width)):.5;q(H.deltaY>0?1.35:.74,X)};if(f.addEventListener("wheel",H=>ae(H,!1),{passive:!1}),I.addEventListener("wheel",H=>ae(H,!0),{passive:!1}),x.onmousemove=H=>ee(H.clientX,!0),P.onmousemove=H=>ee(H.clientX,!1),I.onmouseleave=()=>S(),A.onclick=H=>{let K=H.target.closest(".gantt-row");K&&K.dataset.taskId&&s.onSelectTask(Number(K.dataset.taskId))},P.onscroll=()=>{Zt=P.scrollTop,t.tasks.length>Jt&&ue()},V(),P.scrollTop=Zt,t.tasks.length>Jt&&Zt>0&&ue(),typeof ResizeObserver<"u"){let H=Math.floor(f.clientWidth);gt=new ResizeObserver(()=>{let K=Math.floor(f.clientWidth);K>0&&Math.abs(K-H)>=6&&(H=K,V())}),gt.observe(f)}}var ht="topo";function Yt(e,t,n){let s=t.get(e);if(!s)return`<button type="button" class="dep-pill ${n?"dep-pill-ext":""}" data-tree-jump="${e}" title="\u67E5\u770B\u524D\u7F6E\u5DE5\u5355 #${e}">${n?"\u2197 ":"\u2190 "}#${e}</button>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3",l=`${n?"\u5916\u90E8\u524D\u7F6E":"\u540C\u7EA7\u524D\u7F6E"} #${s.id} [${ke[s.status]||s.status}] ${s.title}`;return`<button type="button" class="dep-pill ${o}" data-tree-jump="${s.id}" title="${a(l)}">${r} #${s.id}</button>`}function Xt(e,t,n,s){e.className="tree-page";let i=t.snapshot.tasks,o=new Map(t.snapshot.tags.map(b=>[b.id,b])),r=new Map(i.map(b=>[b.id,b])),l=new Map;for(let b of i){let x=b.parentTaskId&&r.has(b.parentTaskId)?b.parentTaskId:null,f=l.get(x)||[];f.push(b),l.set(x,f)}let y=new Set,T=t.snapshot.subtaskProgressByTaskId||{},v=(b,x)=>{if(b.length===0)return"";if(ht==="priority")return[...b].sort((R,g)=>g.priority-R.priority||R.id-g.id).map(R=>m(R,null,!1)).join("");let f=xt(b,r),E=f.hasInternalDeps&&f.waveCount>1&&!x,M=new Map;for(let W of f.nodes)M.set(W.waveIndex,(M.get(W.waveIndex)||0)+1);let P=-1,A=[];f.hasCycle&&A.push('<div class="banner banner-err" style="margin:4px 0;">\u26A0 \u68C0\u6D4B\u5230\u540C\u7EA7\u4F9D\u8D56\u5B58\u5728\u73AF\u8DEF\uFF0C\u5DF2\u81EA\u52A8\u5C06\u5F02\u5E38\u8282\u70B9\u987A\u5EF6\u81F3\u672B\u5C3E\u5C55\u793A\u3002</div>');for(let W of f.nodes){if(E&&W.waveIndex!==P){P=W.waveIndex;let g=M.get(W.waveIndex)||1,B=W.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u9636\u6BB5 ${W.waveIndex+1}${g>1?` \xB7 \u53EF\u5E76\u884C \xD7${g}`:""}`;A.push(`
          <div class="tree-wave-banner">
            <span class="wave-pill">${a(B)}</span>
            ${W.waveIndex>0&&!W.inCycle?'<span class="text-faint">\u7B49\u5F85\u524D\u7F6E\u9636\u6BB5\u5B8C\u6210</span>':""}
          </div>
        `)}let R=f.hasInternalDeps&&!E?`S${W.waveIndex+1}`:null;A.push(m(W.task,R,W.inCycle,W.inSiblingDeps,W.externalDeps))}return A.join("")},m=(b,x,f,E=[],M=[])=>{if(y.has(b.id))return"";y.add(b.id);let P=l.get(b.id)||[],A=T[String(b.id)]||et(P),W=tt(A,"tree"),R=(b.tagIds||[]).map(U=>{let J=o.get(U);return J?`<span class="tag tag-custom" style="border-color:${a(J.color)};color:${a(J.color)};">${a(J.name)}</span>`:""}).join(""),g=ht==="topo"?[...E.map(U=>Yt(U,r,!1)),...M.map(U=>Yt(U,r,!0))]:(b.dependencyIds||[]).map(U=>Yt(U,r,!1)),B=g.length>0?g.join(""):"",c=b.mergedCommitHash?`<span class="tag tag-hash">${a(Oe(b.mergedCommitHash))}</span>`:b.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(Oe(b.deliveredBranchHash))}</span>`:"",p=b.status==="Failed"?"is-failed":b.status==="PlanReady"?"is-plan":"",w=b.status==="Failed"?"task-key-err":b.status==="PlanReady"?"task-key-warn":"",N=P.length>0?`<div class="tree-children">${v(P,!1)}</div>`:"";return`
      <div class="tree-node">
        <div class="tree-node-card ${p} ${f?"is-cycle":""}" data-task-id="${b.id}">
          <div class="tree-node-left">
            ${x?`<span class="wave-pill">${a(x)}</span>`:""}
            <span class="task-key task-key-sm ${w}">#${b.id}</span>
            <span class="status-badge st-${a(b.status)}">${a(ke[b.status]||b.status)}</span>
            <strong class="tree-node-title">${a(b.title)}</strong>
          </div>
          <div class="tree-node-right">
            ${B}
            ${W}
            ${R}
            ${c}
            <span class="text-faint mono">P${b.priority}</span>
            <button type="button" class="btn btn-ghost btn-xs tree-add-sub" data-parent-id="${b.id}" title="\u5728\u6B64\u5DE5\u5355\u4E0B\u6D3E\u53D1\u5B50\u5355">+ \u5B50\u5355</button>
          </div>
        </div>
        ${N}
      </div>
    `},I=l.get(null)||[],d=I.length>0?v(I,!0):'<div class="empty-col" style="padding:28px;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5DE5\u5355\u3002</div>';e.innerHTML=`
    <div class="tree-card">
      <div class="tree-header">
        <div>
          <h3>\u7236\u5B50\u5DE5\u5355\u62C6\u89E3\u4E0E\u4F9D\u8D56\u6811\uFF08\u5171 ${i.length} \u6761\uFF09</h3>
          <span class="text-muted">\u5B50\u5355\u9ED8\u8BA4\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u5206\u9636\u6BB5\u6392\u5217\uFF0C\u7EFF\u52FE\u8868\u793A\u524D\u7F6E\u5DF2\u6EE1\u8DB3\u3001\u6A59\u8272\u8868\u793A\u7B49\u5F85\u4E2D\u3001\u84DD\u8272\u4E3A\u8DE8\u7236\u5355\u4F9D\u8D56</span>
        </div>
        <div class="view-switch">
          <button type="button" class="view-btn ${ht==="topo"?"active":""}" data-tree-sort="topo">\u62D3\u6251\u987A\u5E8F</button>
          <button type="button" class="view-btn ${ht==="priority"?"active":""}" data-tree-sort="priority">\u6309\u4F18\u5148\u7EA7</button>
        </div>
      </div>
      <div class="tree-list">${d}</div>
    </div>
  `,e.querySelectorAll("[data-tree-sort]").forEach(b=>{b.onclick=()=>{ht=b.dataset.treeSort||"topo",Xt(e,t,n,s)}}),e.querySelectorAll(".tree-node-card").forEach(b=>{b.onclick=()=>n(Number(b.dataset.taskId))}),e.querySelectorAll("[data-tree-jump]").forEach(b=>{b.onclick=x=>{x.stopPropagation(),n(Number(b.dataset.treeJump))}}),e.querySelectorAll(".tree-add-sub").forEach(b=>{b.onclick=x=>{x.stopPropagation(),s(Number(b.dataset.parentId))}})}function Vn(e){let t=null,n=null,s=null,i="board",o="attention",r=!1,l=!1,y=!1,T=!1,v=!1,m,I="",d="",b=null,x=!1,f={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},E=document.getElementById("mainContent"),M=document.getElementById("filterTabs"),P=document.getElementById("systemAlertBar"),A=document.getElementById("repoPopover"),W=document.getElementById("queuePopover"),R=document.getElementById("resourcePopover"),g=document.getElementById("toolsMenuPopover"),B=document.getElementById("filterPopover"),c=document.getElementById("repoBadge"),p=document.getElementById("queuePillBtn"),w=document.getElementById("resourcePillBtn"),N=document.getElementById("toolsMenuBtn"),U=document.getElementById("moreFilterBtn"),J=document.querySelector(".filterbar"),re=document.getElementById("filterTimePreset"),ue=document.getElementById("customTimeWrap"),V=document.getElementById("filterCustomFrom"),ee=document.getElementById("filterCustomTo"),S=document.getElementById("filterTerminalOnly"),q=document.getElementById("filterTagSelect"),j=document.getElementById("filterIncludeChildTags"),C=document.getElementById("filterSearch"),_=document.getElementById("filterCountBadge"),L=document.getElementById("clearFilterBtn"),te=document.getElementById("activeFilterCount"),ae=document.getElementById("archiveBoxBtn");Cn();let H=u=>{for(let h of[A,W,R,g,B])h!==u&&h.classList.add("hidden")},K=()=>{X(),fe.close(),f.selectedTagId=null,f.search="",q.value="",C.value="",r=!1,n=null,I="",d=""},se=Nn(e,{onRepositoryChanged:async()=>{K(),await F(!1,!0)},onUserConfigUpdated:async()=>{await F(!1,!0)}}),X=()=>{s=null,kn(),document.getElementById("detailDrawer").classList.add("hidden")},de=Wn(e,async()=>{await F(!1,!0)}),he=qn(e,async()=>{await F(!1,!0)}),Te=An(e,async()=>{await F(!1,!0)}),Se=En(e),oe=Ln(e),ge=On(e,async()=>{await F(!1,!0)},u=>{k(u,!1)}),fe=ln(e,{onSelectTask:u=>{k(u,!1)},onBoardChanged:async()=>{await F(!1,!0)}}),Q={onSelectTask:u=>{k(u,!1)},onUpdateRuntime:async(u,h,O,Y,we)=>{try{await e.updateRuntime(u,h,O,Y,we),we&&$("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await F(!1,!0)}catch(Pe){$(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Pe.message}`)}},onProbeAntigravity:async()=>{try{let u=await e.probeAntigravity();return $(u.message||(u.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await F(!1,!0),u}catch(u){return $(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${u.message}`),null}},onConnectAntigravity:async u=>{try{let h=await e.connectAntigravity(u);return $(h.message||(h.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),h.connected&&await F(!1,!0),h}catch(h){return $(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${h.message}`),null}},onProbeAdapter:async u=>{try{let h=await e.probeAdapter(u),O=h.connected?`${u} \u8FDE\u63A5\u6B63\u5E38`:`${u} \u672A\u8FDE\u63A5`,Y=typeof h.syncedModelCount=="number"&&h.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${h.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return $(`${h.message||O}${Y}`),await F(!1,!0),h}catch(h){return $(`\u68C0\u6D4B ${u} \u8FDE\u63A5\u5931\u8D25\uFF1A${h.message}`),null}},onRefreshAdapterModels:async u=>{try{let h=await e.refreshAdapterModels(u),O=h.models?.length??0;return $(`\u5DF2\u5237\u65B0 ${h.adapterName||u} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${O} \u4E2A\u6A21\u578B\uFF09`),await F(!1,!0),h}catch(h){return $(`\u5237\u65B0 ${u} \u6A21\u578B\u5931\u8D25\uFF1A${h.message}`),null}},onApplyPerformancePreset:async u=>{try{let h=await e.applyPerformancePreset(u,!1);$(h.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${h.record.presetName}\u300D\uFF1A${h.record.summary}`:`\u9884\u8BBE\u300C${h.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${h.record.errorMessage||h.record.summary}`),await F(!1,!0)}catch(h){$(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${h.message}`)}},onOpenPerformancePlanModal:()=>{H(),ne()},onShowToast:u=>{$(u)}},D={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async u=>{let h=await e.setPerformancePlanEnabled(u);return await F(!0,!0),h},onSavePreset:async u=>{let h=await e.savePerformancePreset(u);return await F(!0,!0),h.snapshot},onDeletePreset:async u=>{let h=await e.deletePerformancePreset(u);return await F(!0,!0),h},onApplyPreset:async(u,h)=>{let O=await e.applyPerformancePreset(u,h);return await F(!0,!0),O},onSaveRule:async u=>{let h=await e.savePerformanceRule(u);return await F(!0,!0),h.snapshot},onDeleteRule:async u=>{let h=await e.deletePerformanceRule(u);return await F(!0,!0),h},onToggleRule:async(u,h)=>{let O=await e.togglePerformanceRule(u,h);return await F(!0,!0),O.snapshot},onApplyTemplate:async u=>{let h=await e.applyPerformanceTemplate(u);return await F(!0,!0),h},onConfirm:(u,h,O="\u786E\u5B9A",Y=!1)=>qe(h,u,O,Y),onShowToast:u=>$(u)};async function ne(){document.getElementById("perfPlanModal").classList.remove("hidden"),t?.performancePlan&&Be(t.performancePlan,D);try{let h=await e.getPerformancePlans();Be(h,D)}catch(h){$(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${h.message}`)}}function ie(){if(!t||!t.snapshot){$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let u=document.getElementById("fastForwardModal"),h=document.getElementById("fastForwardTargetHint");h&&(h.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,u.classList.remove("hidden")}function me(u){let h=u.snapshot?(()=>{let{generatedAtUtc:O,...Y}=u.snapshot;return Y})():null;return JSON.stringify({hasActiveRepository:u.hasActiveRepository!==!1&&!!u.snapshot,activeRepositoryId:u.activeRepositoryId??null,repositories:u.repositories??[],userConfig:u.userConfig??null,snapshot:h,adapters:u.adapters,modelsByAdapter:u.modelsByAdapter,connectedWaiterTaskIds:u.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:u.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:u.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:u.pendingMergeRetryTaskIds,testQueue:u.testQueue,mergeQueue:u.mergeQueue,performancePlan:u.performancePlan})}function le(u,h){if(t){$(`${u}\uFF1A${h}`);return}E.className="tree-page",E.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(u)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(h)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let O=document.getElementById("retryBootBtn");O&&(O.onclick=()=>{F(!1,!0)})}function ce(u){return!!(u&&u.hasActiveRepository!==!1&&u.snapshot)}function z(){if(!t)return;let u=t.repositories||[],h=document.getElementById("menuRepoMgrMeta");h&&(h.textContent=u.length>0?`${u.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let O=document.getElementById("menuPerfPlanMeta");if(O){let ye=t.performancePlan;ye?ye.enabled?ye.nextTrigger?O.textContent=`\u4E0B\u6B21 ${ye.nextTrigger.displayText}`:O.textContent=ye.presets.length>0?`${ye.presets.length} \u9884\u8BBE`:"":O.textContent="\u5DF2\u505C\u7528":O.textContent=""}if(!ce(t)){c.textContent=u.length>0?`\u9009\u62E9\u4ED3\u5E93 (${u.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",J.classList.add("hidden"),P.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ye=(t.adapters||[]).filter(qt=>qt.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${ye}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",p.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),R.classList.contains("hidden")||At(R,t,Q),A.classList.contains("hidden")||Rt(A,t,pe);return}J.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:Y,testQueue:we,mergeQueue:Pe}=t;c.textContent=`${Y.repositoryName} \xB7 ${Y.baseBranch} \u25BE`;let ve=Math.max(1,Y.totalLogicalProcessors??16),Fe=Y.testMaxCpuCores??0,ft=Fe>0&&Fe<ve?`${Fe}\u6838`:"\u6EE1\u6838",vt=document.getElementById("slotLiveDot");vt.className=Y.dispatchPaused?"live-dot is-warn":Y.activeSlotCount>0?"live-dot is-run":"live-dot";let yt=t.performancePlan?.currentMaxCpuPerformancePercent,Qn=yt!=null&&yt<100?` \xB7 CPU ${yt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${Y.activeSlotCount}/${Y.maxConcurrency} \xB7 ${ft}${Qn}`;let Ve=t.performancePlan?.recentEvents?.[0];x?Ve&&Ve.eventId!==b&&(b=Ve.eventId,Ve.triggerSource==="schedule"&&$(`\u{1F39B} \u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${Ve.presetName}\u300D\uFF1A${Ve.summary}`)):(x=!0,b=Ve?.eventId||null);let Dt=Pe?.active,bt=Pe?.queued?.length??0,Ft=we?.running||[],$t=we?.queued?.length??0,kt=document.getElementById("queueLiveDot"),Tt=document.getElementById("queuePillText");if(p.classList.remove("is-active","is-test-running","is-warn"),Dt){p.classList.add("is-active"),kt.className="live-dot is-merge";let ye=bt+$t;Tt.textContent=`\u{1F500} #${Dt.taskId} ${Dt.stageLabel}${ye>0?` (+${ye})`:""}`}else if(Ft.length>0){p.classList.add("is-test-running"),kt.className="live-dot is-test";let ye=Ft[0],qt=(ye.totalStepCount||0)>0?` ${Math.min(ye.currentStepIndex||(ye.completedStepCount||0)+1,ye.totalStepCount)}/${ye.totalStepCount}`:"",Zn=ye.estimatedRemainingMs?` ~${Me(ye.estimatedRemainingMs)}`:"",an=Math.max(0,Ft.length-1)+$t+bt;Tt.textContent=`\u{1F9EA} #${ye.taskId}${qt}${Zn}${an>0?` (+${an})`:""}`}else bt>0||$t>0?(p.classList.add("is-warn"),kt.className="live-dot is-warn",Tt.textContent=`\u23F3 \u961F\u5217\u7B49\u5F85 ${bt+$t}`):(kt.className="live-dot",Tt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let en=document.getElementById("pauseDispatchBtn");en.textContent=Y.dispatchPaused?"\u25B6 \u6062\u590D":"\u23F8 \u6682\u505C",en.className=Y.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let tn=Y.scheduledTasks||[],it=tn.filter(ye=>ye.hasOverlapWarning),nn=tn.filter(ye=>ye.enabled).length;document.getElementById("menuScheduleMeta").textContent=it.length>0?`\u26A0 ${it.length} \u544A\u8B66`:nn>0?`${nn} \u542F\u7528`:"";let Nt=document.getElementById("toolsAlertBadge");it.length>0?(Nt.textContent=String(it.length),Nt.classList.remove("hidden")):Nt.classList.add("hidden");let sn=Y.archivedTaskCount??0;ae.textContent=`\u{1F4E6} \u5F52\u6863\u7BB1 (${sn})`,document.getElementById("menuArchiveMeta").textContent=`${sn} \u6761`;let Gn=We(Y.tags||[]),Kn=f.selectedTagId!==null?String(f.selectedTagId):"";q.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Gn.map(ye=>`<option value="${ye.tag.id}">${"\u3000".repeat(ye.depth)}${a(ye.tag.name)}</option>`)].join(""),q.value=Kn;let Je=0;f.timePreset!=="all"&&Je++,f.filterTerminalOnly||Je++,f.includeChildTags||Je++,te.textContent=String(Je),te.classList.toggle("hidden",Je===0);let Jn=Je>0||!!f.search.trim()||f.selectedTagId!==null;L.classList.toggle("hidden",!Jn);let Ot=Y.activeTotalTaskCount??Y.tasks.length;_.textContent=Y.tasks.length===Ot?`\u5F53\u524D ${Ot} \u6761`:`\u663E\u793A ${Y.tasks.length} / ${Ot} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTreeBtn").classList.toggle("active",i==="tree"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Z(it),W.classList.contains("hidden")||Qt(W,t,Q),R.classList.contains("hidden")||At(R,t,Q),A.classList.contains("hidden")||Rt(A,t,pe)}function Z(u){if(!t)return;let{snapshot:h}=t,O=[];h.mergeLockTaskId&&O.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${h.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          \u{1F512} \u5408\u5E76\u72EC\u5360\u4E2D #${h.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09
        </button>
      `);for(let Pe of u)O.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Pe.lastTaskId||0}" title="${a(Pe.overlapWarningMessage||"")}">
          \u26A0 \u5B9A\u65F6\u300C${a(Pe.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Pe.skippedCount} \u6B21\uFF09
        </button>
      `);let Y=h.staleSessionTaskIds||[];if(Y.length>0&&O.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Y[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          \u26A0 ${Y.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${Y.slice(0,3).join(", #")}${Y.length>3?"\u2026":""}\uFF09
        </button>
      `),O.length===0){P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML=`
      <div class="alert-strip-items">${O.join("")}</div>
      ${u.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,P.querySelectorAll("[data-alert-unlock-lock]").forEach(Pe=>{Pe.onclick=()=>{let ve=Number(Pe.dataset.alertUnlockLock);(async()=>await qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${ve} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&Q.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),P.querySelectorAll("[data-alert-schedule-task]").forEach(Pe=>{Pe.onclick=()=>{let ve=Number(Pe.dataset.alertScheduleTask);ve>0?k(ve,!1):t&&ge.open(t)}}),P.querySelectorAll("[data-alert-jump-task]").forEach(Pe=>{Pe.onclick=()=>{k(Number(Pe.dataset.alertJumpTask),!1)}});let we=P.querySelector("#alertOpenScheduleBtn");we&&(we.onclick=()=>{t&&ge.open(t)})}function Ce(){let u=new Map;return E.querySelectorAll("[data-col-scroll]").forEach(h=>{h.dataset.colScroll&&u.set(h.dataset.colScroll,h.scrollTop)}),{mainLeft:E.scrollLeft,mainTop:E.scrollTop,colScrolls:u}}function Le(u){E.scrollLeft=u.mainLeft,E.scrollTop=u.mainTop,E.querySelectorAll("[data-col-scroll]").forEach(h=>{let O=h.dataset.colScroll;O&&u.colScrolls.has(O)&&(h.scrollTop=u.colScrolls.get(O))})}function De(){if(!t)return;if(z(),!ce(t)){M.classList.add("force-hidden"),Fn(E,t,e,{onRepositoryChanged:async()=>{K(),await F(!1,!0)},onUserConfigUpdated:async()=>{await F(!1,!0)}});return}r||(r=!0,o=t.snapshot.tasks.some(O=>O.status==="Failed"||O.status==="PlanReady")||(t.snapshot.staleSessionTaskIds?.length??0)>0?"attention":"active");let u=Ce();i==="board"?(M.classList.remove("force-hidden"),jn(E,M,t,{activeMobileTab:o,doneColumnCollapsed:l,cancelledExpanded:y},{onSelectTask:h=>{k(h,!1)},onForceWake:h=>{(async()=>{try{await e.forceWake(h,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),$(`\u5DE5\u5355 #${h} \u5DF2\u5F3A\u5236\u5524\u9192`),await F(!1,!0)}catch(O){$(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${O.message}`)}})()},onApprovePlan:h=>{(async()=>{try{await e.approvePlan(h,!0),$(`\u5DE5\u5355 #${h} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await F(!1,!0)}catch(O){$(`\u6279\u51C6\u5931\u8D25\uFF1A${O.message}`)}})()},onRetryTask:h=>{(async()=>{try{await e.retryTask(h),$(`\u5DE5\u5355 #${h} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await F(!1,!0)}catch(O){$(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${O.message}`)}})()},onStartTaskNow:h=>{(async()=>{try{await e.startTaskNow(h),$(`\u5DE5\u5355 #${h} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await F(!1,!0)}catch(O){$(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${O.message}`)}})()},onArchiveTask:(h,O)=>{(async()=>{try{let Y=await e.archiveTask(h,O);$(Y.message||(O?`\u5DE5\u5355 #${h} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`)),O&&s===h&&X(),await F(!1,!0),fe.refreshIfOpen()}catch(Y){$(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${Y.message}`)}})()},onBulkArchiveDone:h=>{h.length&&(async()=>{$(`\u6B63\u5728\u5F52\u6863 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let O=await e.archiveTasksBatch(h,!0);s!==null&&h.includes(s)&&X(),$(O.message||`\u5DF2\u5F52\u6863 ${O.archivedTaskCount??h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await F(!1,!0),fe.refreshIfOpen()}catch(O){$(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${O.message}`)}})()},onMobileTabChange:h=>{o=h,De()},onToggleDoneCollapsed:()=>{l=!l,De()},onToggleCancelledExpanded:()=>{y=!y,De()}}),Le(u)):i==="tree"?(M.classList.add("force-hidden"),Xt(E,t,h=>{k(h,!1)},h=>{t&&de.openCreate(t,h)}),Le(u)):(M.classList.add("force-hidden"),n?zn(E,n,t.snapshot.tags||[],{onSelectTask:h=>{k(h,!1)},includeArchived:T,onToggleIncludeArchived:()=>{T=!T,F(!1,!0)}}):(E.className="tree-page",E.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Lt(),he.refresh(t),Te.refresh(t),ge.refresh(t)}async function k(u,h){try{s=u;let O=await e.getTask(u),Y=new Map((t?.snapshot.tasks||[]).map(ve=>[ve.id,ve])),we=t?.mergeQueue?.active??null,Pe=t?.mergeQueue?.queued?.find(ve=>ve.taskId===u);Tn(O,e,{onRefresh:()=>F(!0,!0),onSelectTask:ve=>{k(ve,!1)},onEditTask:(ve,Fe)=>{t&&de.openEdit(t,ve,Fe)},onCreateSubtask:ve=>{t&&de.openCreate(t,ve)},onOpenDocument:ve=>{Se.openDocument(ve)},onOpenTaskLogs:ve=>{oe.openLiveLogs(ve)},onOpenTestLogFile:ve=>{let Fe=ve.startsWith("run-")?`${ve}.log`:`run-${ve}.log`;oe.openLogFile("test",Fe)},onCloseDrawer:X},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:Y,activeMerge:we,mergeQueueEntry:Pe}),Lt()}catch(O){h||$(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${O.message}`)}}async function F(u=!1,h=!1){if(!v){v=!0;try{let O=jt(f,!1),Y=await e.getSnapshot(O),we=me(Y),Pe=h||!t||we!==I;t=Y,I=we;let ve=!1;if(i==="timeline"&&ce(t)){let Fe=jt(f,T),ft=await e.getTimeline(Fe),vt=JSON.stringify(ft);ve=h||!n||vt!==d,n=ft,d=vt}Pe||ve?De():z(),s!==null&&ce(t)&&await k(s,!0)}catch(O){let Y=O.message||String(O);t?u||$(`\u5237\u65B0\u5931\u8D25\uFF1A${Y}`):le("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",Y)}finally{v=!1}}}let be=(u,h,O)=>{let Y=u.classList.contains("hidden");if(H(u),!Y){u.classList.add("hidden");return}O&&O(),u.classList.remove("hidden"),Dn(u,h)},pe={onSwitchRepo:async u=>{try{let h=await e.switchRepository(u);$(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${h.repository.name}`),K(),await F(!1,!0)}catch(h){$(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${h.message}`)}},onOpenManager:u=>{se.open(t,u)}};c.onclick=u=>{u.stopPropagation(),be(A,c,()=>{t&&Rt(A,t,pe)})},p.onclick=u=>{if(u.stopPropagation(),!ce(t)){se.open(t,"repos");return}be(W,p,()=>{t&&Qt(W,t,Q)})},w.onclick=u=>{u.stopPropagation(),be(R,w,()=>{t&&At(R,t,Q)})},N.onclick=u=>{u.stopPropagation(),be(g,N)},U.onclick=u=>{u.stopPropagation(),be(B,U)},document.addEventListener("click",u=>{let h=u.target;!A.contains(h)&&!W.contains(h)&&!R.contains(h)&&!g.contains(h)&&!B.contains(h)&&H()}),document.getElementById("refreshBtn").onclick=()=>{F(!1,!0)},document.getElementById("createBtn").onclick=()=>{H(),ce(t)&&de.openCreate(t,null)},ae.onclick=()=>{H(),ce(t)&&fe.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{H(),se.open(t,"repos")},document.getElementById("menuArchiveBtn").onclick=()=>{H(),ce(t)?fe.open():$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuPerfPlanBtn").onclick=()=>{H(),ne()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{H(),ie()},document.getElementById("menuScheduleBtn").onclick=()=>{H(),ce(t)?ge.open(t):$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{H(),ce(t)?he.open(t):$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{H(),ce(t)?Te.open(t):$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{H(),oe.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(H(),!ce(t)){$("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}document.getElementById("attachModal").classList.remove("hidden")},document.getElementById("closeAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("cancelAttachBtn").onclick=()=>document.getElementById("attachModal").classList.add("hidden"),document.getElementById("closePerfPlanModalBtn").onclick=()=>document.getElementById("perfPlanModal").classList.add("hidden"),document.getElementById("perfPlanModal").addEventListener("click",u=>{u.target===document.getElementById("perfPlanModal")&&document.getElementById("perfPlanModal").classList.add("hidden")}),document.getElementById("closeFastForwardModalBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("cancelFastForwardBtn").onclick=()=>document.getElementById("fastForwardModal").classList.add("hidden"),document.getElementById("fastForwardModal").addEventListener("click",u=>{u.target===document.getElementById("fastForwardModal")&&document.getElementById("fastForwardModal").classList.add("hidden")}),document.getElementById("confirmFastForwardBtn").onclick=()=>{let u=document.getElementById("confirmFastForwardBtn"),h=document.getElementById("fastForwardCleanUntracked").checked;u.disabled=!0,u.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(h).then(O=>(document.getElementById("fastForwardModal").classList.add("hidden"),$(O.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),F(!1,!0))).catch(O=>{$(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${O.message}`)}).finally(()=>{u.disabled=!1,u.textContent="\u26A1 \u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=X,document.getElementById("detailDrawer").addEventListener("click",u=>{u.target===document.getElementById("detailDrawer")&&X()});let $e=u=>{i!==u&&(i=u,De(),u==="timeline"&&F(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>$e("board"),document.getElementById("viewTreeBtn").onclick=()=>$e("tree"),document.getElementById("viewTimelineBtn").onclick=()=>$e("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let u=!t.snapshot.dispatchPaused;Q.onUpdateRuntime(u).then(()=>{$(u?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},re.onchange=()=>{f.timePreset=re.value,ue.classList.toggle("hidden",f.timePreset!=="custom"),F(!1,!0)},V.onchange=()=>{f.customFrom=V.value,F(!1,!0)},ee.onchange=()=>{f.customTo=ee.value,F(!1,!0)},S.onchange=()=>{f.filterTerminalOnly=S.checked,F(!1,!0)},q.onchange=()=>{f.selectedTagId=q.value?Number(q.value):null,F(!1,!0)},j.onchange=()=>{f.includeChildTags=j.checked,F(!1,!0)},C.oninput=()=>{f.search=C.value,window.clearTimeout(m),m=window.setTimeout(()=>{F(!0,!0)},250)},L.onclick=()=>{f.timePreset="all",f.customFrom="",f.customTo="",f.filterTerminalOnly=!0,f.search="",f.selectedTagId=null,f.includeChildTags=!0,re.value="all",ue.classList.add("hidden"),V.value="",ee.value="",S.checked=!0,q.value="",j.checked=!0,C.value="",F(!1,!0)},document.getElementById("attachForm").addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let h=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,document.getElementById("attachModal").classList.add("hidden"),$(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${h.id}`),await F(!1,!0)}catch(h){$(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${h.message}`)}})()}),window.addEventListener("keydown",u=>{let h=u.target?.tagName,O=h==="INPUT"||h==="TEXTAREA"||h==="SELECT";if(u.key==="Escape"){H();for(let Y of["repoManagerModal","taskModal","attachModal","scheduleModal","tagModal","maintModal","perfPlanModal","fastForwardModal"]){let we=document.getElementById(Y);if(we&&!we.classList.contains("hidden")){we.classList.add("hidden");return}}if(s!==null){X();return}fe.isOpen()&&fe.close();return}O||u.ctrlKey||u.metaKey||u.altKey||(u.key==="/"?(u.preventDefault(),C.focus(),C.select()):u.key==="1"?$e("board"):u.key==="2"?$e("tree"):u.key==="3"&&$e("timeline"))}),window.addEventListener("error",u=>{le("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",u.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",u=>{let h=u.reason instanceof Error?u.reason.message:String(u.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");le("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",h)}),(async()=>{try{await e.connect(u=>{t=u,I=me(u),De()},()=>{F(!0,!1)},u=>{let h=document.getElementById("bootSubText");h&&!t&&(h.textContent=u)}),t||await F(!1,!0)}catch(u){le("\u8FDE\u63A5 AgentBoard \u5931\u8D25",u.message||String(u))}})()}function rt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function G(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Ht=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return G(`/api/board${rt(t)}`)}listArchivedTasks(t){return G(`/api/tasks/archived${rt(t)}`)}getTask(t){return G(`/api/tasks/${t}`)}createTask(t){return G("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return G(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return G("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return G(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return G(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return G(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return G(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return G(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return G(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return G(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return G(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return G(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return G("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return G(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return G(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return G(`/api/analytics/timeline${rt(t)}`)}inspectCommits(t){return G(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return G(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return G(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return G(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return G(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return G(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return G(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return G(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=s||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return G(`/api/logs${rt(t)}`)}listLogFiles(t="all"){return G(`/api/logs/files${rt({kind:t})}`)}readLogFileTail(t,n,s=400){return G(`/api/logs/files/content${rt({kind:t,file:n,tailLines:s})}`)}createTag(t){return G("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return G(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return G(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}saveModel(t,n,s,i){return G("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return G(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,o){return G("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return G("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return G("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return G("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return G("/api/performance-plans")}setPerformancePlanEnabled(t){return G("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return G("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return G(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return G(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return G("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return G(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return G(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return G("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return G("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return G(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return G(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return G(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return G(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return G(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return G("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return G("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return G(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return G(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return G("/api/repos")}addOrCreateRepository(t){return G("/api/repos",{method:"POST",body:JSON.stringify(t)})}switchRepository(t){return G(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return G(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return G("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}};Vn(new Ht);})();
