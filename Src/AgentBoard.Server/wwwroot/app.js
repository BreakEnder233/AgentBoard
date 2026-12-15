(()=>{var Za={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ie(e,t=14,n=""){let a=Za[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var Xa=1e3,eo=10,En=new Map,at=[],fn=new Map,Bs=!1;function Xn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Es(){at.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Xa+t*eo))})}function to(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Cs(){Bs||(Bs=!0,window.addEventListener("keydown",e=>{if(at.length===0)return;let t=at[at.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){at.pop();return}if(e.key==="Escape"){if(En.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Cn(t.id,"escape");return}if(e.key==="Tab"){let a=Xn(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ae(e){Cs(),En.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;fn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{fn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=fn.get(e.id)===!0;fn.set(e.id,!1),a&&n.target===t&&Cn(e.id,"backdrop")}))}function Ce(e,t){Cs(),En.has(e)||Ae({id:e});let n=document.getElementById(e);if(!n)return;let a=at.findIndex(r=>r.id===e),i=null;if(a>=0)i=at[a].openerEl,at.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(at.push({id:e,openerEl:i}),Es(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Xn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function xe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),fn.delete(e);let n=at.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=at[n].openerEl,at.splice(n,1)),Es(),a&&a.isConnected&&at.length===0)a.focus();else if(at.length>0){let i=document.getElementById(at[at.length-1].id);i&&!i.contains(document.activeElement)&&Xn(i)[0]?.focus()}}function Cn(e,t="button"){let n=En.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(to(a),k(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||xe(e)):xe(e),!0)}function Tt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function es(){for(let e=at.length-1;e>=0;e--){let t=at[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Ze(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var Xe={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Xt={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Rs={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function It(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Ln(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function ts(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function nt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Ve(e){return e==null||!Number.isFinite(e)?"":nt(Math.max(0,e)/1e3)}function An(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${nt(t)}`}var Ls=4500,no=1e4;function so(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function k(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??so(e),i=t?.durationMs??(a?no:Ls);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ls)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let d=a?`<span class="toast-icon toast-icon-err">${ie("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ie("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${ie("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function ut(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){k(e);return}navigator.clipboard.writeText(e).then(()=>k(`${t}\uFF1A${e}`)).catch(()=>k(e))}function St(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let d=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(d)||[];c.push(r),t.set(d,c)}for(let r of t.values())r.sort((d,c)=>d.sortOrder-c.sortOrder||d.id-c.id);let a=[],i=new Set,o=(r,d,c)=>{let b=t.get(r)||[];for(let u of b){if(i.has(u.id))continue;i.add(u.id);let y=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:d,fullPath:y}),o(u.id,d+1,y)}};return o(null,0,""),a}function ns(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var gn=null,As=!1;function je(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),b=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!d||!c||!b?Promise.resolve(!1):(gn&&gn(!1),As||(As=!0,Ae({id:"confirmModal",onClose:()=>{gn?.(!1)}})),o.textContent=t,r.textContent=e,d.textContent=n,d.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let y=!1,w=f=>{y||(y=!0,gn=null,d.onclick=null,c.onclick=null,b.onclick=null,xe("confirmModal"),u(f))};gn=w,d.onclick=()=>w(!0),c.onclick=()=>w(!1),b.onclick=()=>w(!1),Ce("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function hn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function vn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function ao(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function oo(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let d of t){let c=d.trim();if(!c||c.startsWith("#"))continue;let b=d.length-d.trimStart().length;if(!a){b===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,i=b);continue}if(b<=i)break;let u=ao(c),y=u.indexOf(":");if(y<=0)continue;let w=u.slice(0,y).trim(),f=u.slice(y+1).trim();r===null||b<=o?(r&&n.push(r),o=b,r={name:vn(w),type:"string",required:!1,defaultValue:f?vn(f):void 0}):r&&(w==="type"&&f?r.type=vn(f):w==="required"?r.required=f.toLowerCase()==="true":w==="default"&&f!=="null"&&f!=="~"?r.defaultValue=vn(f):w==="description"&&f&&(r.description=vn(f)))}return r&&n.push(r),n}function ro(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Pt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Bt(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(d=>!d.kind||d.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(d=>d.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let d of i)o.push(`<option value="${s(d.canonicalRef)}">${s(ro(d))}</option>`);return o.join("")}function Ot(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`
    <div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",d=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",b=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${d} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(b)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>
    <div class="text-faint" style="font-size:11px;">\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u5355\u8FD0\u884C\u65F6\u6682\u672A\u6301\u4E45\u5316\u81EA\u5B9A\u4E49 inputs \u5217\uFF0C\u53C2\u6570\u5C06\u4F7F\u7528\u5DE5\u4F5C\u6D41\u9ED8\u8BA4\u503C\uFF08\u5982\u6709\u7279\u6B8A\u8981\u6C42\u8BF7\u4E00\u5E76\u5199\u5165\u9700\u6C42\u63CF\u8FF0\uFF09\u3002</div>
  `}function Ut(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}var Nt={repoId:null,items:[]},ss=new Map;function as(){Nt.repoId=null,Nt.items=[],ss.clear()}function os(e){switch(e){case"Completed":return{cls:"tag-hash",label:"\u5DF2\u5B8C\u6210"};case"WaitingApproval":return{cls:"tag-warn",label:"\u5F85\u4EBA\u5DE5\u5BA1\u6279"};case"Running":return{cls:"tag-wf",label:"\u8FD0\u884C\u4E2D"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"\u5DF2\u5347\u7EA7":"\u5931\u8D25"};case"Cancelled":return{cls:"",label:"\u5DF2\u53D6\u6D88"};default:return{cls:"",label:e||"\u672A\u77E5"}}}function rs(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"\u2713",label:"\u5DF2\u5B8C\u6210"};case"Running":return{cls:"is-running",icon:"\u25CF",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{cls:"is-approval",icon:"\u23F3",label:"\u5F85\u5BA1\u6279"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"\u2715",label:e==="Escalated"?"\u5347\u7EA7\u4E2D\u65AD":"\u5931\u8D25"};case"Cancelled":return{cls:"is-cancelled",icon:"\u2298",label:"\u5DF2\u4E2D\u6B62"};default:return{cls:"is-pending",icon:"\u25CB",label:"\u5F85\u6267\u884C"}}}async function Et(e,t,n=!1){let a=t??null;if(!n&&Nt.items.length>0&&Nt.repoId===a)return Nt.items;let i=await e.listWorkflows({kind:"workflow"});return Nt.repoId=a,Nt.items=i.workflows||[],Nt.items}async function Ct(e,t,n=!1){if(!t)return[];let a=n?void 0:ss.get(t);if(a)return a;let i=await e.getWorkflow(t),o=oo(i.yamlContent);return ss.set(t,o),o}var tn=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function bn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function yn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=Ze(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),d=a?.model?.trim()||t,b=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:d,modelDisplayName:b?.displayName||d}}function nn(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=bn(o),d=tn.map(b=>{let u=yn(t,b.key),y=u.isConfigured&&u.adapterName.toLowerCase()===i&&u.model.toLowerCase()===o,w=r===b.key&&(i==="auto"||i===""||!u.isConfigured),f=y||w,H=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",A=u.isConfigured?`${b.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${b.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${b.badgeClass}${f?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${b.key}" title="${s(A)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(b.label)}</span>
          ${f?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(H)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${ie("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(b=>{b.onclick=()=>{let u=b.dataset.tierKey,y=yn(t,u);a.onSelectTier(u,y)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var io={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function lo(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function co(e){return io[e]||e||"\u6A21\u578B"}var en=null;function gt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",d=!!t.includeTierOptions,c=t.allowCustom!==!1,b=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",y=!1,w=!1,f=!1,H=!1,A="",S=-1,F=null;e.classList.add("ms-host");let N=()=>a&&a!=="auto"&&a!=="tier"?a:Ze(n),W=()=>{let g=N();return n?.adapters?.find(L=>L.name.toLowerCase()===g.toLowerCase())||null},J=()=>{let g=N();if(!n?.modelsByAdapter)return[];let L=n.modelsByAdapter[g];if(L)return L;let C=Object.keys(n.modelsByAdapter).find(B=>B.toLowerCase()===g.toLowerCase());return C?n.modelsByAdapter[C]:[]},D=()=>{let g=[],L=new Set;if(d)for(let B of tn){let Z=yn(n,B.key),U=Z.isConfigured?`\u2192 ${Z.adapterDisplayName} / ${Z.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${Z.adapterDisplayName})`;g.push({group:"tier",value:B.key,displayName:`${B.label} \u6863\u4F4D`,subtitle:B.key,description:`${B.shortDesc} ${U}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:B.key}),L.add(B.key.toLowerCase())}let C=J();for(let B of C){let Z=B.modelId.toLowerCase();d&&L.has(Z)||(L.add(Z),g.push({group:lo(B),value:B.modelId,displayName:B.displayName||B.modelId,subtitle:B.displayName&&B.displayName!==B.modelId?B.modelId:"",description:B.description||"",sourceLabel:co(B.source)}))}return g},m=g=>{if(!g)return null;let L=D(),C=L.find(B=>B.value.toLowerCase()===g.toLowerCase());if(C)return C;if(d){let B=bn(g);if(B)return L.find(Z=>Z.group==="tier"&&Z.value===B)||null}return null},h=g=>g?m(g)!==null:o,M=()=>{t.onChange?.(i,{isCustom:y||!!i&&!h(i),saveCustom:w})},p=()=>{H&&(H=!1,A="",S=-1,F&&(F.remove(),F=null),document.removeEventListener("mousedown",$,!0),document.removeEventListener("keydown",x,!0),window.removeEventListener("resize",O),en===p&&(en=null),I())},$=g=>{let L=g.target;L&&(e.contains(L)||F?.contains(L)||p())},x=g=>{H&&g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),p())},O=()=>{if(!F)return;let g=e.querySelector(".ms-trigger");if(!g)return;let L=g.getBoundingClientRect(),C=Math.max(L.width,280),B=Math.min(C,window.innerWidth-20),Z=Math.max(10,Math.min(L.left,window.innerWidth-B-10)),U=window.innerHeight-L.bottom-12,Q=L.top-12,se=U<220&&Q>U,he=Math.max(160,Math.min(340,se?Q:U));F.style.width=`${B}px`,F.style.left=`${Z}px`,se?(F.style.top="auto",F.style.bottom=`${window.innerHeight-L.top+4}px`):(F.style.bottom="auto",F.style.top=`${L.bottom+4}px`);let z=F.querySelector(".ms-list");z&&(z.style.maxHeight=`${Math.max(120,he-92)}px`)},_=(g,L=!1)=>{i=g,y=L,L||(w=!1),p(),I(),M(),L&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},q=async()=>{let g=N();if(!(!g||f)){f=!0,I(),H&&T();try{let L=await t.transport.refreshAdapterModels(g);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[L.adapterName||g]:L.models||[]}),t.onModelsRefreshed?.(L.adapterName||g,L.models||[]),k(`\u5DF2\u5237\u65B0 ${g} \u6A21\u578B\u5217\u8868\uFF08${(L.models||[]).length} \u4E2A\uFF09`)}catch(L){k(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${L.message}`)}finally{f=!1,I(),H&&T()}}},V=()=>{let g=A.trim().toLowerCase(),L=[];o&&(!g||r.toLowerCase().includes(g)||"\u9ED8\u8BA4".includes(g)||"\u7559\u7A7A".includes(g))&&L.push({type:"empty"});for(let C of D())(!g||C.displayName.toLowerCase().includes(g)||C.value.toLowerCase().includes(g)||C.description.toLowerCase().includes(g)||C.sourceLabel.toLowerCase().includes(g))&&L.push({type:"entry",entry:C});return L},T=()=>{if(!F)return;let g=F.querySelector(".ms-list");if(!g)return;let L=V();if(L.length===0){g.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(A)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let C={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},B=[],Z=0,U=null;for(let Q of L){if(Q.type==="empty"){let X=!y&&i==="",ce=Z===S;B.push(`
          <button type="button" class="ms-option${X?" is-selected":""}${ce?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${X?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),Z++;continue}let{entry:se}=Q;se.group!==U&&(U=se.group,B.push(`<div class="ms-group-label">${s(C[se.group])}</div>`));let he=!y&&i.toLowerCase()===se.value.toLowerCase(),z=Z===S,re=se.tierKey?`<span class="ms-tier-tag tier-badge-${se.tierKey}">${s(se.tierKey.toUpperCase())}</span>`:"";B.push(`
        <button type="button" class="ms-option${he?" is-selected":""}${z?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="${s(se.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${re}
              <span class="ms-option-name">${s(se.displayName)}</span>
              ${se.subtitle?`<span class="ms-option-id mono">${s(se.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(se.sourceLabel)}</span>
            </div>
            ${se.description?`<div class="ms-option-desc">${s(se.description)}</div>`:""}
          </div>
          ${he?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),Z++}g.innerHTML=B.join(""),g.querySelectorAll("[data-ms-val]").forEach(Q=>{Q.onclick=()=>{_(Q.dataset.msVal??"",!1)}})},l=()=>{if(H){p();return}en&&en!==p&&en(),en=p,H=!0,A="",S=-1;let g=W(),L=!!g?.capabilities?.supportsDynamicModelSync,C=N();F=document.createElement("div"),F.className="ms-dropdown",F.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(g?.displayName||C||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${L?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(g?.displayName||C)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${ie("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(F),T(),O(),I();let B=F.querySelector(".ms-search-input");B.oninput=()=>{A=B.value,S=0,T()},B.onkeydown=Q=>{let se=V();if(Q.key==="ArrowDown")Q.preventDefault(),se.length>0&&(S=(S+1)%se.length,T(),F?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(Q.key==="ArrowUp")Q.preventDefault(),se.length>0&&(S=S<=0?se.length-1:S-1,T(),F?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(Q.key==="Enter"){Q.preventDefault();let he=se[S>=0?S:0];he?_(he.type==="empty"?"":he.entry.value,!1):c&&A.trim()&&_(A.trim(),!0)}};let Z=F.querySelector(".ms-dropdown-refresh");Z&&(Z.onclick=()=>{q()});let U=F.querySelector(".ms-custom-trigger");U&&(U.onclick=()=>{let Q=A.trim()||i;_(Q,!0)}),window.setTimeout(()=>B.focus(),0),document.addEventListener("mousedown",$,!0),document.addEventListener("keydown",x,!0),window.addEventListener("resize",O)},I=()=>{let L=!!W()?.capabilities?.supportsDynamicModelSync,C=m(i),B="";y?B=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?C?B=`
        <span class="ms-trigger-text">
          ${C.tierKey?`<span class="ms-tier-tag tier-badge-${C.tierKey}">${s(C.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(C.displayName)}</span>
          ${C.subtitle?`<span class="ms-trigger-id mono">${s(C.subtitle)}</span>`:""}
        </span>
      `:B=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:B=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${H?" is-open":""}" aria-expanded="${H?"true":"false"}">
          ${B}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${L?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${f?"disabled":""}>${ie("refresh",13)}</button>`:""}
      </div>
      ${c&&y?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${b?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${w?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let Z=e.querySelector(".ms-trigger");Z.onclick=()=>l();let U=e.querySelector(".ms-refresh-btn");U&&(U.onclick=()=>{q()});let Q=e.querySelector(".ms-custom-input");Q&&(Q.oninput=()=>{i=Q.value.trim(),M()});let se=e.querySelector(".ms-save-custom-cb");se&&(se.onchange=()=>{w=se.checked,M()});let he=e.querySelector(".ms-back-picker-btn");he&&(he.onclick=()=>{y=!1,w=!1,I(),l()})};return I(),{getValue:()=>i.trim(),isCustomValue:()=>y||!!i.trim()&&!h(i.trim()),shouldSaveCustom:()=>y&&w,setState(g){g.boardState!==void 0&&(n=g.boardState),g.adapterName!==void 0&&(a=g.adapterName),g.includeTierOptions!==void 0&&(d=g.includeTierOptions),g.allowEmpty!==void 0&&(o=g.allowEmpty),g.value!==void 0&&(i=g.value,y=!1,w=!1),I(),H&&T()},destroy(){p(),e.innerHTML=""}}}function Hs(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),b=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),y=document.getElementById("beWorkflowWrap"),w=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),H=document.getElementById("beClearWorkflow"),A=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),F=document.getElementById("beRequireWalkthrough"),N=document.getElementById("bePreset"),W=document.getElementById("beParentTask"),J=document.getElementById("beModelMode"),D=document.getElementById("beTierShortcutHost"),m=document.getElementById("beModelCustomWrap"),h=document.getElementById("beAdapter"),M=document.getElementById("beModelSelectorHost"),p=document.getElementById("beModelHint"),$=document.getElementById("beTagMode"),x=document.getElementById("beTagPickerWrap"),O=document.getElementById("beTagPicker"),_=document.getElementById("bePublishDraftsWrap"),q=document.getElementById("bePublishDrafts"),V=document.getElementById("bePublishDraftsLabel"),T=document.getElementById("beChangeSummary"),l=document.getElementById("submitBatchEditBtn"),I=null,g=[],L="keep",C=null,B=new Set,Z=null,U=[],Q=[],se=0,he=()=>{let te=re();return te.length>0&&te.every(R=>!!R.workflowRunId)},z=async te=>{let G=re().some(qe=>qe.executionMode==="Workflow"||!!qe.workflowId),ve=u.value==="Workflow"||u.value===""&&G;y.classList.toggle("hidden",!ve);let we=he();if(u.disabled=we,w.disabled=we||H.checked,H.disabled=we||u.value==="Workflow",u.value==="Workflow"&&(H.checked=!1),!ve){f.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let be=++se,Fe=te!==void 0?te||"":w.value;try{U=await Et(e,I?.activeRepositoryId)}catch{U=[]}if(be!==se)return;w.innerHTML=Bt(U,Fe,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),w.value=Fe;let Le=U.find(qe=>qe.canonicalRef===Fe);if(f.textContent=Le?[Le.description,Le.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!Fe||H.checked){Q=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{Q=await Ct(e,Fe)}catch{Q=[]}be===se&&(A.innerHTML=Ot(Q,{},we,"be"))},re=()=>g.filter(te=>te.status!=="Done"&&te.status!=="Cancelled"),X=(te,R)=>{let G=te?.closest(".field");G&&G.classList.toggle("is-batch-modified",R)},ce=()=>{if(J.value=L,m.classList.toggle("hidden",L!=="custom"),X(J,L!=="keep"),I){let R=Ze(I),G=I.config?.defaultModel||"pro";L==="keep"?p.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":L==="default"?p.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${R} / ${G}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:L==="tier"&&C?p.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${C.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:p.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}nn(D,I,{adapterName:L==="custom"?h.value:"auto",model:L==="tier"?C||"":L==="custom"&&Z?.getValue()||""},{onSelectTier:(R,G)=>{L="tier",C=R,G.isConfigured||k(`${R.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),ce(),fe()},onOpenTierConfig:n?()=>n():void 0});let te=D.querySelector(".tier-shortcut-bar");if(te){let R=document.createElement("button");R.type="button",R.className=`btn btn-xs${L==="keep"?" btn-primary":""}`,R.textContent=L==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",R.onclick=()=>{L="keep",C=null,ce(),fe()},te.prepend(R);let G=document.createElement("button");G.type="button",G.className=`btn btn-xs${L==="default"?" btn-primary":""}`,G.textContent=L==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",G.onclick=()=>{L="default",C=null,ce(),fe()},te.appendChild(G)}},K=(te,R)=>{if(!I)return;let G=I.modelsByAdapter?.[te]||[],ve=R||G[0]?.modelId||"";Z?Z.setState({boardState:I,adapterName:te,value:ve}):Z=gt(M,{transport:e,boardState:I,adapterName:te,value:ve,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{fe()}})},pe=()=>{let te=$.value;if(x.classList.toggle("hidden",!te),X($,!!te),!te||!I)return;let R=St(I.snapshot.tags||[]);if(R.length===0){O.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}O.innerHTML=R.map(({tag:G,depth:ve})=>{let we=B.has(G.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ve*14+4}px;">
          <input type="checkbox" value="${G.id}" ${we} />
          <span class="color-dot" style="background:${s(G.color)};"></span>
          <span>${s(G.name)}</span>
        </label>
      `}).join(""),O.querySelectorAll('input[type="checkbox"]').forEach(G=>{G.onchange=()=>{let ve=Number(G.value);G.checked?B.add(ve):B.delete(ve),fe()}})},me=()=>{let R={taskIds:re().map(be=>be.id)},G=[],ve=c.value.trim();if(ve!==""&&(R.priority=Number(ve),G.push(`\u4F18\u5148\u7EA7 \u2192 P${ve}`)),X(c,ve!==""),u.value){R.executionMode=u.value;let be=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";G.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${be}`)}if(X(u,!!u.value),H.checked&&!H.disabled?(R.clearWorkflowId=!0,G.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A")):w.value&&!y.classList.contains("hidden")&&(R.workflowId=w.value,G.push(`\u5DE5\u4F5C\u6D41 \u2192 ${w.value}`)),X(w,!!(w.value||H.checked)),S.value&&(R.autoMerge=S.value==="true",G.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${R.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),X(S,!!S.value),F.value&&(R.requireWalkthrough=F.value==="true",G.push(`Walkthrough \u2192 ${R.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),X(F,!!F.value),L==="default")R.useDefaultModel=!0,G.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(L==="tier"&&C)R.adapterName="auto",R.model=C,G.push(`\u6A21\u578B \u2192 ${C.toUpperCase()} \u6863\u4F4D`);else if(L==="custom"){let be=Z?.getValue()?.trim()||"";h.value&&be&&(R.adapterName=h.value,R.model=be,G.push(`\u6A21\u578B \u2192 ${h.value} / ${be}`))}N.value&&(R.verifyPreset=N.value,G.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${N.value}`)),X(N,!!N.value),W.value==="__clear__"?(R.clearParentTaskId=!0,G.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):W.value&&(R.parentTaskId=Number(W.value),G.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${W.value}`)),X(W,!!W.value);let we=$.value;return we==="replace"?(R.tagIds=[...B],G.push(`\u6807\u7B7E\u8986\u76D6 (${B.size} \u9879)`)):we==="add"&&B.size>0?(R.addTagIds=[...B],G.push(`\u8FFD\u52A0\u6807\u7B7E (+${B.size})`)):we==="remove"&&B.size>0&&(R.removeTagIds=[...B],G.push(`\u79FB\u9664\u6807\u7B7E (-${B.size})`)),q.checked&&!_.classList.contains("hidden")&&(R.publishDrafts=!0,G.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:R,labels:G}},fe=()=>{let te=re(),{labels:R}=me();if(te.length===0){T.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",l.disabled=!0;return}if(R.length===0){T.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${te.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,l.disabled=!0;return}T.textContent=`\u5C06\u66F4\u65B0 ${te.length} \u6761\u5DE5\u5355\u7684 ${R.length} \u9879\u6539\u52A8\uFF1A${R.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,l.disabled=!1};c.oninput=fe,u.onchange=()=>{z(),fe()},w.onchange=()=>{z(w.value),fe()},H.onchange=()=>{z(),fe()},S.onchange=fe,F.onchange=fe,N.onchange=fe,W.onchange=fe,q.onchange=fe,J.onchange=()=>{let te=J.value;if(L=te,te==="tier"&&!C?C="pro":te!=="tier"&&(C=null),te==="custom"&&I){let R=h.value||Ze(I),G=I.modelsByAdapter?.[R]||[];K(R,Z?.getValue()||G[0]?.modelId||I.config?.defaultModel||"pro")}ce(),fe()},h.onchange=()=>{let te=h.value,R=Z?.getValue()||"",G=I?.modelsByAdapter?.[te]||[],ve=G.some(we=>we.modelId.toLowerCase()===R.toLowerCase());K(te,ve?R:G[0]?.modelId||R),fe()},$.onchange=()=>{pe(),fe()};let P=(te,R)=>{I=te,g=[...R],L="keep",C=null,B=new Set;let G=re(),ve=g.length-G.length,we=G.filter(ge=>ge.status==="Draft").length,be=G.filter(ge=>!!ge.workflowRunId).length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${g.length} \u6761\uFF09`;let Fe=g.slice(0,12).map(ge=>`#${ge.id}`).join("\u3001");o.textContent=`${Fe}${g.length>12?` \u7B49\u5171 ${g.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Le=[];ve>0&&Le.push(`\u5305\u542B ${ve} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${G.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),be>0&&Le.push(`\u5176\u4E2D ${be} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Le.length>0?(r.textContent=`\u63D0\u793A\uFF1A${Le.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),d.reset(),c.value="";let qe=[...new Set(G.map(ge=>ge.priority))];qe.length===1?b.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${qe[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:qe.length>1?b.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...qe)} ~ P${Math.max(...qe)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:b.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",w.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',w.value="",H.checked=!1,Q=[],S.value="",F.value="",h.innerHTML=te.adapters.map(ge=>`<option value="${s(ge.name)}">${s(ge.displayName||ge.name)} (${ge.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),h.value=Ze(te);let Qe=[...new Set(["default",...te.config.verifyPresets||[],"skip"])];N.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...Qe.map(ge=>`<option value="${s(ge)}">${ge==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ge==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ge)}</option>`)].join(""),N.value="";let mt=new Set(g.map(ge=>ge.id)),ft=te.snapshot.tasks.filter(ge=>!ge.isArchived&&!mt.has(ge.id)&&ge.status!=="Cancelled");W.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...ft.map(ge=>`<option value="${ge.id}">#${ge.id} [${s(Xe[ge.status]||ge.status)}] ${s(ge.title)}</option>`)].join(""),W.value="",$.value="",x.classList.add("hidden"),we>0?(_.classList.remove("hidden"),q.checked=!1,V.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${we} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(_.classList.add("hidden"),q.checked=!1),ce(),z(""),fe(),Ce("batchEditModal")},oe=()=>{Z?.destroy(),Z=null,g=[],xe("batchEditModal")};return Ae({id:"batchEditModal",onClose:oe}),document.getElementById("closeBatchEditModalBtn").onclick=oe,document.getElementById("cancelBatchEditBtn").onclick=oe,d.addEventListener("submit",te=>{te.preventDefault(),(async()=>{try{let{payload:R,labels:G}=me();if(R.taskIds.length===0){k("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(G.length===0){k("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(L==="custom"){let we=!!Z?.isCustomValue(),be=!!Z?.shouldSaveCustom();we&&be&&R.adapterName&&R.model&&await e.saveModel(R.adapterName,R.model,R.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}l.disabled=!0,l.textContent="\u6B63\u5728\u5E94\u7528...";let ve=await e.batchUpdateTasks(R);if(ve.failedTasks&&ve.failedTasks.length>0){let we=ve.failedTasks[0];k(`${ve.message}\uFF08\u4F8B\u5982 #${we.taskId}\uFF1A${we.error}\uFF09`)}else k(ve.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${ve.updatedCount} \u6761\u5DE5\u5355`);oe(),await t(ve.updatedCount>0)}catch(R){k(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${R.message}`)}finally{l.disabled=!1,l.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:P,refresh:te=>{I=te,a.classList.contains("hidden")||(Z?.setState({boardState:te}),ce())},close:oe}}function Ws(e,t){return t.priority-e.priority||e.id-t.id}function Ds(e,t){if(e.length<=1)return{nodes:e.map(h=>({task:h,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(h.dependencyIds||[]).filter(M=>M!==h.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(h=>h.id)),a=new Map(e.map(h=>[h.id,h])),i=new Map,o=new Map,r=new Map,d=new Map,c=new Map;for(let h of e)i.set(h.id,[]),o.set(h.id,[]),r.set(h.id,[]),d.set(h.id,0),c.set(h.id,[]);let b=new Map,u=(h,M)=>{let p=b.get(h);if(p)return p;if(M.has(h))return new Set;M.add(h);let $=new Set,x=t?.get(h);if(x)for(let O of x.dependencyIds||[])if(n.has(O))$.add(O);else for(let _ of u(O,M))$.add(_);return M.delete(h),b.set(h,$),$},y=!1;for(let h of e){let M=new Set,p=i.get(h.id),$=o.get(h.id),x=r.get(h.id);for(let O of h.dependencyIds||[])if(O!==h.id){if(n.has(O))p.includes(O)||p.push(O),M.add(O);else if(x.includes(O)||x.push(O),t){let _=u(O,new Set);for(let q of _)q!==h.id&&!p.includes(q)&&!$.includes(q)&&($.push(q),M.add(q))}}for(let O of M)y=!0,c.get(O).push(h.id),d.set(h.id,(d.get(h.id)||0)+1)}let w=new Map,f=[];for(let h of e)w.set(h.id,0),(d.get(h.id)||0)===0&&f.push(h);let H=()=>{f.sort((h,M)=>(w.get(h.id)||0)-(w.get(M.id)||0)||Ws(h,M))};H();let A=[];for(;f.length>0;){let h=f.shift();A.push(h.id);let M=w.get(h.id)||0,p=!1;for(let $ of c.get(h.id)||[]){let x=Math.max(w.get($)||0,M+1);w.set($,x);let O=(d.get($)||0)-1;d.set($,O),O===0&&(f.push(a.get($)),p=!0)}p&&H()}let S=new Set(A),F=A.reduce((h,M)=>Math.max(h,w.get(M)||0),0),N=e.filter(h=>!S.has(h.id)),W=N.length>0;W&&N.sort((h,M)=>(d.get(h.id)||0)-(d.get(M.id)||0)||Ws(h,M));let J=[];for(let h of A)J.push({task:a.get(h),waveIndex:w.get(h)||0,inSiblingDeps:i.get(h)||[],indirectSiblingDeps:o.get(h)||[],externalDeps:r.get(h)||[],inCycle:!1});let D=A.length>0?F+1:0;for(let h of N)J.push({task:h,waveIndex:D,inSiblingDeps:i.get(h.id)||[],indirectSiblingDeps:o.get(h.id)||[],externalDeps:r.get(h.id)||[],inCycle:!0});let m=J.length>0?Math.max(...J.map(h=>h.waveIndex))+1:0;return{nodes:J,waveCount:m,hasInternalDeps:y,hasCycle:W}}var uo=25*1024*1024;function kn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Os(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Fs(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=po(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function po(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function sn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(Fs(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Fs(a))}return t}function mo(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function wn(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){k(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){k(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>uo){k(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let d=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(d),o++}return a}function is(e,t,n){if(!e||e.length===0)return"";let a=e.filter(b=>b.isImage),i=e.filter(b=>!b.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",d=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(b=>{let u=t.getCachedAttachmentPreviewUrl(b),y=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(b.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(b.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(b.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(b.id)}" ${y} alt="${s(b.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(b.fileName)} (${kn(b.sizeBytes)})">${s(b.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(b.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(b.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(b.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(b=>`
          <div class="att-file-row" data-att-id="${s(b.id)}">
            <span class="att-file-icon">${Os(b)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(b.fileName)}">${s(b.fileName)}</span>
              <span class="att-size">${kn(b.sizeBytes)} \xB7 ${s(b.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(b.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(b.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(b.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${c}</div>`}function Rn(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Os(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${kn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${kn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function fo(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let d=n.getCachedAttachmentPreviewUrl(r);if(d){i.getAttribute("src")!==d&&(i.src=d),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function an(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));fo(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attPreview||"");d&&(d.isImage?$n(d,n):n.downloadAttachment(d).catch(c=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attCopyPath||"");d&&ut(d.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(c=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDelete||"");d&&Promise.resolve(a.onDelete(d)).catch(c=>k(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attRemovePending||"");d&&Promise.resolve(a.onRemovePending(d)).catch(c=>k(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var Ns=!1;function $n(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),b=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${kn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?i.src=u:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(w=>{i.src=w}).catch(w=>{k(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${w.message}`)}));let y=()=>{xe("imageLightbox")};Ns||(Ns=!0,Ae({id:"imageLightbox",onClose:y})),b&&(b.onclick=y),d&&(d.onclick=()=>ut(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch(w=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${w.message}`))}),Ce("imageLightbox")}function qt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=mo(a.dataTransfer);i.length>0&&t(i)}}function Hn(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function Wn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let d=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",b=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(d)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(b)} (${n}%)</span>
        ${c}
      </span>
    `;if(t==="detail"){let u=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&u.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&u.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&u.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(d)}">
        <div class="subtask-progress-head">
          <span>${u.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(d)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(b)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Us(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function qs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Vs(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function js(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,d=t.find(b=>b.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let b=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,b/d));return{pct:Math.min(97,Math.max(5,Math.round(i+o*u))),basePct:i,spanPct:o,currentStepEstMs:d}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:d}}function Tn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return nt(Math.max(0,(a-n)/1e3))}function go(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${Ve(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ve(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function Dn(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,y)=>`<span class="merge-stage-seg ${y+1<i?"is-done":y+1===i?"is-active":""}"></span>`).join(""),r=Tn(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",b=n&&n.status==="Running"?Sn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(d)}">${s(r)}${s(d)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${b}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Ve(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Sn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Vs(e);if(e.status==="Running"){let o=js(e),r=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${d}/${r}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,y=e.startedAtUtc||"",w=e.estimatedTotalMs||0,f=Tn(y),H=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"",A=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(y)}"
            data-live-est-ms="${w>0?w:""}">${s(f)}${s(H)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${A}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||y)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?go(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Ve(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=Tn(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${s(i)}\u901A\u8FC7${s(o)}</span>
          <span class="test-progress-meta">${r?s(r):""}</span>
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
    `:""}function _s(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(d,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=Tn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${a}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(r)}">${s(o)}${s(r)}</span>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Ve(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function zs(e){if(!e)return"";let t=Vs(e),n=js(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=Tn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,b=c?`
      <div class="test-step-list">
        ${c.map(y=>{let w=y.status==="Succeeded"?"is-pass":y.status==="Running"?"is-run":y.status==="Failed"?"is-fail":"is-pending",f=y.status==="Succeeded"?"\u2713":y.status==="Running"?"\u27F3":y.status==="Failed"?"\u2715":"\u25CB",H="";if(y.actualDurationMs)H=`${(y.actualDurationMs/1e3).toFixed(1)}s${y.exitCode!==null&&y.exitCode!==void 0&&y.exitCode!==0?` \xB7 exit=${y.exitCode}`:""}`;else if(y.status==="Running"){let A=y.estimatedDurationMs?` / \u9884\u8BA1 ~${Ve(y.estimatedDurationMs)}`:"";H=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(A)}">\u8FDB\u884C\u4E2D${s(A)}</span>`}else y.estimatedDurationMs?H=`\u9884\u8BA1 ~${Ve(y.estimatedDurationMs)}`:H=y.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${w}" title="${s(y.command)}">
              <span>${f} [${y.index}] <strong>${s(y.shortLabel)}</strong> <span class="text-faint mono">${s(y.command)}</span></span>
              <span class="test-progress-meta">${H}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((y,w)=>`
            <div class="test-step-item ${y.succeeded?"is-pass":"is-fail"}">
              <span>${y.succeeded?"\u2713":"\u2715"} [${w+1}] ${s(y.command)}</span>
              <span class="test-progress-meta">exit=${y.exitCode} \xB7 ${(y.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",u=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Ve(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` \xB7 ${s(o)}`:""}${s(u)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${s(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${s(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${i}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${d}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(e.logFilePath)}">\u65E5\u5FD7\uFF1A${s(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${s(e.runId)}">\u{1F4CB} \u67E5\u770B\u6D4B\u8BD5\u65E5\u5FD7</button>
          </div>
        `:""}
        ${b}
      </div>
    </div>
  `}var ln=null,Gs=new Map,Nn=new Set,Mn=new Map,At=0,on=new Map,ls=new Map,ds=new Map,Vt=new Map,rn=new Map,Lt=new Set,Fn=new Map,cs=new Map;function Qs(){ln=null,At=0}function Js(){if(ln===null)return!1;if(At>0)return!0;let e=Mn.get(ln);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Ys(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,d=document.getElementById("detailBody"),c=document.getElementById("detailId");c.textContent=`#${r.id}`,c.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,c.onclick=()=>ut(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let b=document.getElementById("detailStatus");if(b.textContent=Xe[r.status]||r.status,b.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(ln===r.id&&!!d.querySelector("#detailSlotTop"))){ln=r.id,d.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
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
    `;let A=Gs.get(r.id);if(A){let S=document.getElementById("commitInspectArea");S&&(S.innerHTML=Zs(A))}yo(r.id,t,n)}let y=d.scrollTop,w=document.getElementById("detailMsgList"),f=w.scrollTop;us(e,t,n,a,o),d.scrollTop=y,w.scrollTop=f,document.getElementById("detailDrawer").classList.contains("hidden")&&Ce("detailDrawer")}function us(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:d,collabWaiterConnected:c,mergeWaiterConnected:b,pendingMergeRetry:u,isStaleSession:y,sessionActivity:w}=e,f=o.task,H=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),A=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",S=f.workflowRunId?on.get(f.workflowRunId):void 0,N=(S?.executions?.find(Y=>Y.stepId===S.run.currentStepId)||S?.executions?.[S.executions.length-1])?.stepKind,W=H&&(A||f.status==="WaitingVerify"||N==="Verify"||N==="Deliver"||N==="Approval"||f.status==="Running"&&!f.sessionId),J=W?void 0:r,D=W?!1:y,m=[];if(["Done","Cancelled"].includes(f.status)||m.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),f.status==="Draft"&&m.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),f.status==="Queued"){let Y=(o.prerequisites||[]).filter(tt=>tt.status!=="Done"&&tt.status!=="Cancelled"),_e=Y.length>0,ye=_e?`\u524D\u7F6E\u4F9D\u8D56 ${Y.map(tt=>`#${tt.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";m.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${_e?"disabled":""} title="${s(ye)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}f.status==="Waiting"&&!A&&m.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!H&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&m.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!H&&f.status==="PlanReady"&&m.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!H&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&m.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!H&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&m.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let h=!W&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,M=J==="NotFound";if(!W&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(D||h||M)&&m.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),f.status==="Failed"||f.status==="Cancelled")if(H&&f.workflowRunId){let Y=cs.get(f.id)||"ResumeFailedStep";m.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${Y==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${Y==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else m.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');H&&!["Done","Cancelled"].includes(f.status)&&m.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),m.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),m.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let $=(o.subtasks?.length||0)>0;f.isArchived?(m.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),$&&m.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(m.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),$&&m.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let x=[];f.isArchived&&x.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${De(f.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&x.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let O=a.schedules.filter(Y=>Y.hasOverlapWarning&&Y.lastTaskId===f.id);for(let Y of O)x.push(`<div class="banner banner-err">\u26A0 ${s(Y.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${Y.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);h?x.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):M?x.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):D&&x.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&x.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let _=a.activeMerge&&a.activeMerge.taskId===f.id?a.activeMerge:null,q=f.status==="MergeQueued"||_?_s(_,a.mergeQueueEntry):"",V=zs(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${m.join("")}</div>
    ${x.join("")}
    ${q}
    ${V}
  `,On(e,t,n,a,i),So(e,t,n,a,i);let T=o.tags?.length?o.tags.map(Y=>`<span class="tag tag-custom" style="border-color:${s(Y.color)};color:${s(Y.color)};">${s(Y.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',l=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(Xe[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',I=f.status==="Waiting"?A?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(f.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(Y=>`#${Y}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(f.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(An(f.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${f.waitReason?`<br/>\u539F\u56E0\uFF1A${s(f.waitReason)}`:""}
          </div>
        `:"",g=f.scheduledTaskId?a.schedules.find(Y=>Y.id===f.scheduledTaskId):null,L=f.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(g?`${g.name} (#${g.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(f.scheduledIssueKey)}</span>`:""}
        ${wo(g)}
      </div>
    `:"",C=f.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${b?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",B=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),Z=B.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${B.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${B.map(Y=>`<code>${s(Y)}</code>`).join("\u3001")}</div>`:"",U=vo(o.stageSpans||[]),Q=o.attachments||[],se=o.workspaceFiles||[],he=o.storageDirPath||"",z=["Done","Cancelled"].includes(f.status),re=!z&&!f.isArchived,X=f.walkthroughDocPath?se.find(Y=>Y.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):se.find(Y=>Y.role==="walkthrough"),ce=f.planDocPath?se.find(Y=>Y.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):se.find(Y=>Y.role==="plan"),K=o.governance,pe=(o.subtasks||[]).some(Y=>Y.status!=="Cancelled"),me=K?.parentAuditRoundCount??0,fe=K?.latestParentAuditVerdict==="Passed"&&!K?.parentAuditStale,P=K?.latestParentAuditReportPath||null,j=pe&&!!(K?.requireParentAuditRound||me>0)?`
      <div class="section">
        <div class="wt-banner-card ${fe?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${fe?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${me} \u8F6E\uFF09`:me>0?K?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${me} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${me} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(K?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${K?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(K.latestParentAuditorId)}${P?` \xB7 ${s(P)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${P?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!z&&!f.isArchived&&!fe?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",te=f.requireWalkthrough||X?`
      <div class="section">
        <div class="wt-banner-card ${X?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${X?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${X?`${s(X.relativePath)} \xB7 ${(X.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(De(X.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${X?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${re?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${X?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",R=se.filter(Y=>!Y.isImage),G=R.length>0?`
      <div class="ws-file-list">
        ${R.map(Y=>{let _e=Y.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':Y.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':Y.isMarkdown?'<span class="tag">MD</span>':Y.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',ye=Y.sizeBytes<1024?`${Y.sizeBytes} B`:`${(Y.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(Y.relativePath)}" data-ws-istext="${Y.isText?"1":"0"}" title="${s(Y.storagePath)}">
                ${_e}
                <span class="ws-file-path">${s(Y.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${ye}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${Y.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(Y.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${Y.isText&&re?`<button type="button" class="btn btn-xs" data-ws-edit="${s(Y.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(Y.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(Y.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",ve=Q.filter(Y=>Y.isImage),we=se.filter(Y=>Y.isImage&&!ve.some(_e=>_e.id===Y.attachmentId)),be=Q.filter(Y=>!Y.isImage&&!se.some(_e=>_e.attachmentId===Y.id)),Fe=[...ve,...be],Le=Fe.length>0?is(Fe,t,{canDelete:re}):"",qe=we.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${we.map(Y=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(Y.relativePath)}" title="${s(Y.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(Y.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(Y.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(Y.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(Y.relativePath)}">\u2B07</button>
              ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(Y.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Qe=Math.max(se.length,Q.length),mt=Qe===0?`<div class="text-muted" style="font-size:12px;">${re?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",ft=f.contextRefs||[],ge=f.excludedScopes||[],Re=f.changedFiles||[],Oe=o.parentContext,Je=!!Oe?.sharedContextDocRelativePath||ft.length>0||ge.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Oe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Oe.parentTaskId}/${s(Oe.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Oe?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Oe.parentTaskId} / ${s(Oe.sharedContextDocRelativePath)}${Oe.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Oe.sharedContextTotalBytes/1024).toFixed(1)} KB${Oe.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${ft.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${ft.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ft.map(Y=>s(Y)).join(`
`)}</div>`:""}
          ${ge.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${ge.map(Y=>`<span class="tag">${s(Y)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",ze=Re.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${Re.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Re.map(Y=>s(Y)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${te}
    ${j}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(f.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${Je}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${Qe}\uFF09</h3>
        <div class="action-bar">
          ${ce?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${re?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${he?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(he)}">\u{1F4C1} ${s(he)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${G}
      <div id="detailTaskAttGallery">${Le}</div>
      ${qe}
      ${mt}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${T}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${l}</div>
        ${L}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${f.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":f.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":f.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(Pt(f.workflowId)||f.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${f.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${f.priority} \xB7 ${f.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(f.adapterName)} / <strong>${s(f.model)}</strong>${ho(f.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(f.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${f.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${C}
        ${I}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(f.sessionTitle||"-")}${r?` [${s(r)}]`:""}${ko(w)}<br/>
          ${w?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(De(w.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${Z}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(f.branchName||"-")}<br/>${s(f.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${f.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(f.mergedCommitHash)}`:f.deliveredBranchHash?`\u5206\u652F\uFF1A${s(f.deliveredBranchHash)}`:"-"}
        </div>
        ${f.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(f.planSummary)}${f.planDocPath?`
${s(f.planDocPath)}`:""}</div>`:""}
        ${f.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(f.walkthroughDocPath)}</div>`:""}
        ${f.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(f.completionSummary)}</div>`:""}
        ${ze}
        ${f.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(f.lastError)}</div>`:""}
      </div>
    </div>
    ${U}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(Y=>!Y.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let st=document.getElementById("detailMsgList"),le=[];st.innerHTML=(o.messages||[]).length>0?o.messages.map(Y=>{let _e=Y.senderRole==="User"?"\u7528\u6237":Y.fromTaskId?`\u5DE5\u5355 #${Y.fromTaskId}`:Y.senderRole,ye=Y.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':Y.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',tt=Y.attachments||[];tt.length>0&&le.push(...tt);let Wt=tt.length>0?`<div class="msg-attachments">${is(tt,t,{canDelete:!1,compact:!0})}</div>`:"",wt=Y.content?`<div class="msg-body">${s(Y.content)}</div>`:tt.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${Y.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(_e)}</strong> \xB7 <span class="tag">${s(Rs[Y.kind]||Y.kind)}</span> ${ye}</span>
              <span class="text-muted">${De(Y.createdAtUtc)}</span>
            </div>
            ${wt}
            ${Wt}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',le.length>0&&an(st,le,t);let ee=new Map(a.allTasksById);for(let Y of o.subtasks||[])ee.set(Y.id,Y);let ke=(o.subtasks||[]).filter(Y=>!Y.isArchived),Me=(o.subtasks||[]).filter(Y=>Y.isArchived),Ne=o.subtaskProgress||Hn(o.subtasks||[]),Ue=Wn(Ne,"detail"),Pe=Y=>{if(Y.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let _e=Ds(Y,ee),ye=_e.hasInternalDeps&&_e.waveCount>1,tt=new Map;for(let v of _e.nodes)tt.set(v.waveIndex,(tt.get(v.waveIndex)||0)+1);let Wt=-1,wt=[];_e.hasCycle&&wt.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let v of _e.nodes){if(ye&&v.waveIndex!==Wt){Wt=v.waveIndex;let de=tt.get(v.waveIndex)||1,Ie=v.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${v.waveIndex+1} \u6279${de>1?` \xB7 \u53EF\u5E76\u884C \xD7${de}`:""}`;wt.push(`<div class="wave-group-head"><span class="wave-pill">${s(Ie)}</span></div>`)}let E=v.task,ne=[...v.inSiblingDeps.map(de=>Ks(de,ee,!1)),...v.externalDeps.map(de=>Ks(de,ee,!0))].join("");wt.push(`
        <div class="subtask-row" data-jump-task="${E.id}">
          <span class="task-key task-key-sm">#${E.id}</span>
          <span class="status-badge st-${s(E.status)}">${s(Xe[E.status]||E.status)}</span>
          <span style="flex:1;min-width:120px;">${s(E.title)}</span>
          ${ne}
          ${E.mergedCommitHash?`<span class="tag tag-hash">${s(It(E.mergedCommitHash))}</span>`:""}
          ${!E.mergedCommitHash&&E.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(It(E.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return wt.join("")},ue=Nn.has(f.id),$e=Me.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${Me.length})</span>
        <span>${ue?"\u25BE":"\u25B8"}</span>
      </button>
      ${ue?`<div class="stack-sm">${Pe(Me)}</div>`:""}
    `:"",Be=o.prerequisites.length?o.prerequisites.map(Y=>`
        <div class="subtask-row" data-jump-task="${Y.taskId}">
          <span class="task-key task-key-sm">#${Y.taskId}</span>
          <span class="status-badge st-${s(Y.status)}">${s(Xe[Y.status]||Y.status)}</span>
          <span>${s(Y.title)}</span>
          ${Y.mergedCommitHash?`<span class="tag tag-hash">${s(It(Y.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',yt=o.dependents.length?o.dependents.map(Y=>`<button type="button" class="link-chip" data-jump-task="${Y.id}">#${Y.id} ${s(Y.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ke.length}${Me.length>0?` \xB7 \u5DF2\u5F52\u6863 ${Me.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${Ue}
      <div class="stack-sm">${Pe(ke)}</div>
      ${$e}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${Be}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${yt}</div>
    </div>
  `;let dt=f.status!=="Done"&&f.status!=="Cancelled",pn=document.getElementById("detailSlotCancel");dt&&!pn.querySelector("#actCancel")?pn.innerHTML=`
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
    `:dt||(pn.innerHTML="");let Qn=o.events.slice().reverse().map(Y=>`
    <div class="event-item">
      <div class="event-time">${De(Y.createdAtUtc)} \xB7 ${s(Y.kind)}</div>
      <div>${s(Y.message)}</div>
      ${Y.detail?`<pre class="event-detail">${s(Y.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${Qn}</div>
    </div>
  `,bo(f,i,t,n,e,a)}function ho(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function Ks(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Xe[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function vo(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let d=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-d)/1e3)}}),a=n.reduce((r,d)=>r+d.sec,0)||1,i=n.map(({span:r,sec:d})=>{let c=d/a*100,b=Xt[r.status]||"#64748b",u=`${Xe[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${nt(d)}`;return`<div style="width:${c.toFixed(2)}%;background:${b};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:r,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Xt[r.status]||"#64748b"};margin-right:5px;"></i>${s(Xe[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${De(r.startedAtUtc)} \u2192 ${r.endedAtUtc?De(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${nt(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${nt(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Zs(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${De(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function yo(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let A=document.getElementById("commitInspectArea");A.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let S=await t.inspectCommits(e);Gs.set(e,S),A.innerHTML=Zs(S)}catch(S){A.innerHTML=`<div class="banner banner-err">${s(S.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),b=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),y=document.getElementById("msgAttFileInput"),w=()=>Mn.get(e)||[],f=()=>{if(!r)return;let A=w();r.classList.toggle("hidden",A.length===0&&At===0);let S=At>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${At} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Rn(A,t)+S,an(r,A,t,{onRemovePending:async F=>{let N=w().filter(W=>W.id!==F.id);Mn.set(e,N),f(),await t.deleteAttachment(F.id).catch(()=>{})}})},H=async A=>{if(A.length!==0){At+=A.length,f();try{let S=w(),F=await wn(A,t,{maxCount:10,currentCount:S.length});F.length>0&&(Mn.set(e,[...S,...F]),k(`\u5DF2\u9644\u52A0 ${F.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(S){k(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${S.message}`)}finally{At=Math.max(0,At-A.length),f()}}};f(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let A=u.files?Array.from(u.files):[];A.length>0&&H(A)}),b&&y&&(b.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let A=y.files?Array.from(y.files):[];A.length>0&&H(A)}),o&&qt(o,A=>{H(A)}),d&&d.addEventListener("paste",A=>{let S=sn(A.clipboardData);S.length>0&&(A.preventDefault(),H(S))}),i&&(i.onsubmit=A=>{A.preventDefault(),(async()=>{try{if(At>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let S=document.getElementById("msgKind").value,F=document.getElementById("msgContent"),N=F.value.trim(),W=w();if(!N&&W.length===0){k("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,N,S,W.map(J=>J.id)),F.value="",Mn.delete(e),f(),k(W.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${W.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(S){k(`\u53D1\u9001\u5931\u8D25\uFF1A${S.message}`)}})()})}function bo(e,t,n,a,i,o){let r=(T,l)=>{let I=document.getElementById(T);I&&(I.onclick=()=>{l().catch(g=>k(g.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),b=document.getElementById("detailTaskAttGallery"),u=i.detail.attachments||[];b&&u.length>0&&an(b,u,n,{onDelete:async T=>{await n.deleteAttachment(T.id),k(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${T.fileName}`),await a.onRefresh()}});let w=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=i.detail.workspaceFiles||[],H=e.walkthroughDocPath?f.find(T=>T.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(T=>T.role==="walkthrough"),A=e.planDocPath?f.find(T=>T.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(T=>T.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(T=>{T.onclick=()=>{let l=T.dataset.openTestLog;l&&a.onOpenTestLogFile(l)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let F=async()=>{let T=await n.openTaskStorageFolder(e.id);k(T.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",F),r("detailOpenStorageDirBtn",F);let N=document.getElementById("detailCopyStorageDirBtn");N&&i.detail.storageDirPath&&(N.onclick=()=>ut(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let W=document.getElementById("detailReadWalkthroughBtn");W&&H&&(W.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:H.relativePath,mode:"preview",readOnly:!w,onSaved:a.onRefresh}));let J=document.getElementById("detailEditWalkthroughBtn");J&&(J.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:H?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let D=i.detail.governance?.latestParentAuditReportPath||null,m=document.getElementById("detailReadParentAuditBtn");m&&D&&(m.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:D,mode:"preview",readOnly:!0}));let h=document.getElementById("detailApproveParentAuditBtn");h&&(h.onclick=()=>{(async()=>{if(await je(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7","\u786E\u8BA4\u901A\u8FC7")){h.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),k(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(l){k(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${l.message}`),h.disabled=!1}}})()});let M=document.getElementById("detailReadPlanBtn");M&&A&&(M.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!w,onSaved:a.onRefresh}));let p=document.getElementById("detailReadParentContextBtn"),$=i.detail.parentContext;p&&$?.sharedContextDocRelativePath&&(p.onclick=()=>a.onOpenDocument({taskId:$.parentTaskId,taskTitle:$.parentTitle,relativePath:$.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let x=document.getElementById("detailNewDocBtn");if(x&&(x.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsOpen||"",I=T.dataset.wsIstext==="1";l&&(I?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:l,mode:"preview",readOnly:!w,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,l).catch(g=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${g.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsPreview||"";l&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:l,mode:"preview",readOnly:!w,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsEdit||"";l&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:l,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsOpenImg||"",I=f.find(g=>g.relativePath===l);!l||!I||n.getTaskFileUrl(e.id,l,I.mimeType).then(g=>{let L={id:I.attachmentId||`file:${e.id}:${l}`,taskId:e.id,ownerKind:"Task",fileName:I.fileName,mimeType:I.mimeType,sizeBytes:I.sizeBytes,isImage:!0,storagePath:I.storagePath,relativePath:I.relativePath,createdAtUtc:I.updatedAtUtc,downloadUrl:g};$n(L,n,g)}).catch(g=>k(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${g.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsDownload||"";l&&n.downloadTaskFile(e.id,l).catch(I=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${I.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(T=>{T.onclick=()=>{let l=T.dataset.wsDelete||"";l&&n.deleteTaskFile(e.id,l).then(()=>(k(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${l}`),a.onRefresh())).catch(I=>k(`\u5220\u9664\u5931\u8D25\uFF1A${I.message}`))}})),w&&c){let T=async C=>{if(C.length!==0)try{let B=await wn(C,n,{taskId:e.id,maxCount:50,currentCount:u.length});B.length>0&&(k(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${B.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(B){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${B.message}`)}};qt(c,C=>{T(C)});let l=document.getElementById("detailAddImgBtn"),I=document.getElementById("detailAddFileBtn"),g=document.getElementById("detailAttImgInput"),L=document.getElementById("detailAttFileInput");l&&g&&(l.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let C=g.files?Array.from(g.files):[];C.length>0&&T(C)}),I&&L&&(I.onclick=()=>{L.value="",L.click()},L.onchange=()=>{let C=L.files?Array.from(L.files):[];C.length>0&&T(C)})}let O=document.getElementById("actCreateSub");O&&(O.onclick=()=>a.onCreateSubtask(e.id));let _=document.getElementById("copySessionBtn");_&&(_.onclick=()=>ut(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let q=document.getElementById("toggleArchivedSubsBtn");q&&(q.onclick=()=>{Nn.has(e.id)?Nn.delete(e.id):Nn.add(e.id),us(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(T=>{T.onclick=()=>a.onSelectTask(Number(T.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(T=>{T.onclick=l=>{l.stopPropagation(),a.onSelectTask(Number(T.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let V=document.getElementById("wfRetryMode");V&&(V.onchange=()=>{cs.set(e.id,V.value)}),r("actRetry",async()=>{let T=V?.value||cs.get(e.id);await n.retryTask(e.id,T),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${T?` (${T})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await je(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5DE5\u5355\u5417\uFF1F\uFF08\u5C06\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\uFF09`,"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u4E2D\u6B62",!0)&&(await n.cancelTask(e.id,"CancelDependents",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),k(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let T=await n.archiveTask(e.id,!0,!1);k(T.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let T=await n.archiveTask(e.id,!0,!0);k(T.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let T=await n.archiveTask(e.id,!1,!1);k(T.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let T=await n.archiveTask(e.id,!1,!0);k(T.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let T=document.getElementById("cancelPolicy").value,l=document.getElementById("cancelCleanWt").checked,I=await n.cancelTask(e.id,T,l),g=Array.isArray(I?.cancelled)?I.cancelled.length:Array.isArray(I?.cancelledIds)?I.cancelledIds.length:1;k(g>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${g-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function ko(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function wo(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=hn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${De(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${s(i||"\uFF1A-")}</span>
      </div>
      ${o}
    </div>
  `}function Xs(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function $o(e,t,n){let a=n?.preview,i=t?.executions||[],o=new Map;for(let u of i)o.set(u.stepId,u);let r=[];if(a?.nodes?.length)for(let u of a.nodes)r.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let y of i)u.has(y.stepId)||(u.add(y.stepId),r.push({id:y.stepId,label:y.stepId,kind:y.stepKind}));t?.run.currentStepId&&!u.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let d=t?.run.currentStepId||"",c=t?.run.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((u,y)=>{let w=o.get(u.id),f=d===u.id,H=w?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?H="WaitingApproval":f&&(c==="Running"||e.status==="Running"||e.status==="WaitingVerify")&&(!w||w.status==="Pending"||w.status==="Running")&&(H="Running");let A=Xs(H),S=w&&(w.globalAttempt>1||w.loopIteration>0)?`<span class="wf-step-iter">#${w.globalAttempt}${w.loopIteration>0?`/L${w.loopIteration}`:""}</span>`:"";return`
      ${y>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${A.cls}${f?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${A.label}`)}">
        <span class="wf-step-icon">${A.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${S}
      </div>
    `}).join("")}</div>`}function To(e,t){if(!e)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=t?.preview?.loopBoundaries||[],i=e.executions||[],o=n.map(([d,c])=>{let b=a.find(y=>y.subflowDomainId===d||y.stepId===d),u=b?` / ${b.maxIterations} (\u8D85\u9650\u2192${b.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(d)}">\u{1F501} ${s(d)}: ${c}${s(u)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(d=>{let c=Xs(d.status),b=d.transitionEdgeKind?`\u8FB9:${d.transitionEdgeKind}`:"",u=d.verdict?`\u7ED3\u8BBA:${d.verdict}`:"",y=d.nextStepId?`\u2192 ${d.nextStepId}`:"",w=d.loopIteration>0?`\u5FAA\u73AF#${d.loopIteration}`:`\u7B2C${d.globalAttempt}\u6B21`,f=d.error||d.summary||"",H=d.endedAtUtc?nt(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(d.stepId)}</span>
        <span class="tag">${s(d.stepKind)}</span>
        <span class="tag">${s(w)}</span>
        ${b?`<span class="tag tag-plan">${s(b)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        ${y?`<span class="tag">${s(y)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(H)}</span>
        ${f?`<div class="wf-exec-note">${s(f)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>\u6267\u884C\u4E0E\u5FAA\u73AF\u8F6E\u6B21\u8BB0\u5F55</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">\u6682\u65E0\u6709\u754C\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
      </div>
      ${r?`<div class="wf-exec-list">${r}</div>`:""}
    </div>
  `}function On(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=r.workflowRunId||"",b=c?on.get(c):void 0,u=r.workflowId?ds.get(r.workflowId):void 0,y=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",w=c?Vt.get(c):void 0,f=b?.pendingApproval||w||null,H=c?rn.get(c):void 0,A=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:c,runStatus:b?.run.status,currentStepId:b?.run.currentStepId,totalSteps:b?.run.totalStepsExecuted,execLen:b?.executions?.length||0,lastExec:b?.executions?.[b.executions.length-1]?.status,lastExecUpdated:b?.executions?.[b.executions.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:f?.stepId,approvalHasNonce:!!f?.approvalNonce,approvalErr:H});if(o.dataset.wfSig===A)return;let S=document.getElementById("wfApprovalNote");S&&c&&Fn.set(c,S.value),o.dataset.wfSig=A;let F="";if(y&&c){let D=f?.approvalNonce||"",m=f?.prompt||r.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",h=Fn.get(c)||"";F=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="tag tag-warn">${s(f?.stepId||b?.run.currentStepId||"approval")}</span>
        </div>
        <div class="wf-approval-prompt">${s(m)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09...">${s(h)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${D?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":H?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(H)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${D?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${D?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${D?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let N=u?.preview?.maxTotalSteps||50,W=b?.run.totalStepsExecuted??0,J=b?.run.status||(r.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${F}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(r.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(J)}</strong>
          \xB7 \u6B65\u6570 ${W}/${N}
          ${b?.run.currentStepId?` \xB7 \u5F53\u524D <code>${s(b.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${$o(r,b,u)}
      ${To(b,u)}
    </div>
  `,y&&c){let D=document.getElementById("wfApprovalNote");D&&(D.oninput=()=>{Fn.set(c,D.value)});let m=document.getElementById("actWfRefreshApproval");m&&(m.onclick=()=>{Vt.delete(c),rn.delete(c),t.getWorkflowApproval(c).then($=>{Vt.set(c,$),On(e,t,n,a,i)}).catch($=>{rn.set(c,$.message),On(e,t,n,a,i)})});let h=async $=>{let O=(on.get(c)?.pendingApproval||Vt.get(c))?.approvalNonce;if(!O){k("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let _=document.getElementById("wfApprovalNote")?.value.trim()||void 0,q=document.getElementById("actWfApprove"),V=document.getElementById("actWfReject");q&&(q.disabled=!0),V&&(V.disabled=!0);try{await t.resolveWorkflowApproval(c,{approved:$,approvalNonce:O,note:_}),Fn.delete(c),Vt.delete(c),ls.delete(c),k($?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(T){k(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${T.message}`),q&&(q.disabled=!1),V&&(V.disabled=!1)}},M=document.getElementById("actWfApprove");M&&(M.onclick=()=>{h(!0)});let p=document.getElementById("actWfReject");p&&(p.onclick=()=>{h(!1)})}}async function So(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let d=[];if(o.workflowId&&!ds.has(o.workflowId)){let u=`preview:${o.workflowId}`;Lt.has(u)||(Lt.add(u),d.push(t.validateWorkflow(o.workflowId).then(y=>(ds.set(o.workflowId,y),!0)).catch(()=>!1).finally(()=>{Lt.delete(u)})))}let c=!1;if(o.workflowRunId){let u=o.workflowRunId,y=on.get(u),w=ls.get(u)||0,f=["Done","Cancelled"].includes(o.status);if(!y||!f&&Date.now()-w>3e3){let S=`run:${u}`;Lt.has(S)||(Lt.add(S),ls.set(u,Date.now()),d.push(t.getWorkflowRun(u).then(F=>(on.set(u,F),F.pendingApproval?.approvalNonce&&(Vt.set(u,F.pendingApproval),rn.delete(u)),c=!0,!0)).catch(()=>!1).finally(()=>{Lt.delete(S)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let S=!!(on.get(u)?.pendingApproval?.approvalNonce||Vt.get(u)?.approvalNonce),F=`approval:${u}`;!S&&!Lt.has(F)&&(Lt.add(F),d.push(t.getWorkflowApproval(u).then(N=>(Vt.set(u,N),rn.delete(u),!0)).catch(N=>(rn.set(u,N.message),!0)).finally(()=>{Lt.delete(F)})))}}if(d.length===0)return;let b=await Promise.all(d);ln===o.id&&b.some(Boolean)&&(c?us(e,t,n,a,i):On(e,t,n,a,i))}function ea(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let d of o)if(!(!d||d===".")){if(d===".."){if(r.length===0)return null;r.pop();continue}r.push(d)}return r.length>0?r.join("/"):null}function ta(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function zt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let d=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${d}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let b=i.length,u=ea(t,d),y=s(r||""),w=c?` title="${s(c)}"`:"";return u?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${y}"${w} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):ta(d)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(d)}" alt="${y}"${w} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${y||s(d)}]</span>`),`\0MEDIA${b}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let b=i.length,u=s(r),y=c?` title="${s(c)}"`:"",w=ea(t,d);return w?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(w)}"${y}>${u}</a>`):ta(d)?i.push(`<a href="${s(d)}" target="_blank" rel="noopener noreferrer"${y}>${u}</a>`):d.startsWith("#")?i.push(`<a href="${s(d)}"${y}>${u}</a>`):i.push(`<span class="md-file-ref"${y}>${u} <span class="text-faint mono">(${s(d)})</span></span>`),`\0MEDIA${b}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function ps(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function na(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ps(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Un(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let d=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let u=d[1],y=d[2]||"",w=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)w.push(a[o]),o++;o<a.length&&o++;let f=y?`<div class="md-code-head"><span>${s(y)}</span></div>`:"";i.push(`<div class="md-code-block">${f}<pre><code>${s(w.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;i.push(`<h${u}>${zt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let y=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(y){let w=y[1].toUpperCase(),f={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},H=[y[2],...u.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${w.toLowerCase()}"><div class="md-alert-title">${f[w]||w}</div><div class="md-alert-body">${Un(H,t)}</div></div>`)}else i.push(`<blockquote>${Un(u.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&na(a[o+1])){let u=ps(r);o+=2;let y=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)y.push(ps(a[o])),o++;let w=u.map(H=>`<th>${zt(H,n)}</th>`).join(""),f=y.map(H=>`<tr>${u.map((A,S)=>`<td>${zt(H[S]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${w}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let y=a[o].replace(/^\s*[-*+]\s+/,""),w=y.match(/^\[( |x|X)\]\s+(.*)$/);if(w){let f=w[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${zt(w[2],n)}</span></li>`)}else u.push(`<li>${zt(y,n)}</li>`);o++}i.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let y=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${zt(y,n)}</li>`),o++}i.push(`<ol>${u.join("")}</ol>`);continue}let b=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&na(a[o+1]));)b.push(a[o]),o++;i.push(`<p>${b.map(u=>zt(u,n)).join("<br/>")}</p>`)}return i.join(`
`)}var qn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,sa=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function aa(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),b=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),y=document.getElementById("docMarkPlanCb"),w=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),H=document.getElementById("docPreviewPane"),A=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),F=document.getElementById("docSaveBtn"),N=document.getElementById("docCopyPathBtn"),W=document.getElementById("docDownloadBtn"),J=document.getElementById("closeDocViewerBtn"),D=0,m="",h=null,M="preview",p=!1,$=!1,x="",O="",_,q=()=>t.classList.contains("hidden")||p||M!=="edit"?!1:S.value!==O||i.value.trim()!==x,V=async(U,Q)=>{if(o)try{let he=((await e.listTaskFiles(U)).files||[]).filter(z=>z.isText||z.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...he.map(z=>`<option value="${s(z.relativePath)}">${s(z.relativePath)}</option>`)].join(""),Q&&he.some(z=>z.relativePath.toLowerCase()===Q.toLowerCase())){let z=he.find(re=>re.relativePath.toLowerCase()===Q.toLowerCase());o.value=z?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},T=(U,Q)=>{U.querySelectorAll("img[data-md-rel-img]").forEach(se=>{let he=se.dataset.mdRelImg||"";he&&e.getTaskFileUrl(Q,he).then(z=>{se.src=z,se.style.cursor="zoom-in",se.onclick=()=>{let re={id:`file:${Q}:${he}`,ownerKind:"Task",fileName:he.split("/").pop()||he,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:he,createdAtUtc:"",downloadUrl:z};$n(re,e,z)}}).catch(()=>{se.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${he}]`})}),U.querySelectorAll("a[data-md-rel-link]").forEach(se=>{se.onclick=he=>{he.preventDefault();let z=se.dataset.mdRelLink||"";if(!z)return;let re=z.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(re)?B({taskId:Q,taskTitle:m,relativePath:z,mode:"preview",readOnly:p,onSaved:_}):e.downloadTaskFile(Q,z).catch(ce=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${ce.message}`))}})},l=()=>{let U=(i.value||h?.relativePath||"").trim(),Q=S.value;!U||/\.(md|markdown)$/i.test(U)?(H.innerHTML=Q.trim()?`<article class="md-body">${Un(Q,{currentRelativePath:U})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',T(H,D)):H.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(U)}</span></div><pre><code>${s(Q)}</code></pre></div>`},I=()=>{let U=!p;d.classList.toggle("hidden",!U),F.classList.toggle("hidden",!U||M!=="edit"),c.classList.toggle("hidden",!U||M!=="edit"),b.classList.toggle("hidden",!U||M!=="edit"),f.classList.toggle("hidden",!U||M!=="edit"),r.classList.toggle("active",M==="preview"),d.classList.toggle("active",M==="edit"),i.readOnly=!U||!$&&M==="preview",M==="preview"?(H.classList.remove("hidden"),A.classList.add("hidden"),l()):(H.classList.add("hidden"),A.classList.remove("hidden"),S.focus())},g=U=>{let Q=S.selectionStart??S.value.length,se=S.selectionEnd??S.value.length,he=S.value.slice(0,Q),z=S.value.slice(se);S.value=`${he}${U}${z}`;let re=Q+U.length;S.selectionStart=re,S.selectionEnd=re,S.focus()},L=async U=>{if(!D||p||U.length===0)return;let Q=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let se of U)try{let he=(se.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),z=Q?`${Q}/assets/${he}`:`assets/${he}`,re=await e.uploadAttachment(se,{taskId:D,relativePath:z,overwrite:!0}),X=re.relativePath||z,ce=Q&&X.startsWith(`${Q}/`)?`./${X.slice(Q.length+1)}`:`./${X}`,K=re.isImage?`
![${re.fileName}](${ce})
`:`
[${re.fileName}](${ce})
`;g(K),k(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${X}`)}catch(he){k(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${he.message}`)}},C=async()=>{let U=i.value.trim();if(!U){k("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}F.disabled=!0;try{let Q=await e.writeTaskTextFile(D,U,{content:S.value,markAsPlan:y.checked,markAsWalkthrough:w.checked});h=Q.file,$=!1,i.value=Q.file.relativePath,x=Q.file.relativePath,O=S.value,a.textContent=Q.file.storagePath,k(`\u5DF2\u4FDD\u5B58 ${Q.file.relativePath}`),V(D,Q.file.relativePath),_&&await _(),M="preview",I()}catch(Q){k(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${Q.message}`)}finally{F.disabled=!1}},B=async U=>{if(D=U.taskId,m=U.taskTitle,p=!!U.readOnly,_=U.onSaved,h=null,n.textContent=`\u5DE5\u5355 #${U.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${U.taskTitle}`,y.checked=!!U.defaultMarkAsPlan,w.checked=!!U.defaultMarkAsWalkthrough,V(U.taskId,U.relativePath),U.relativePath){i.value=U.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",H.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Ce("docViewerModal");try{let Q=await e.readTaskTextFile(U.taskId,U.relativePath);h=Q.file,$=!1,i.value=Q.file.relativePath,a.textContent=Q.file.storagePath,S.value=Q.content,x=Q.file.relativePath,O=Q.content,y.checked=U.defaultMarkAsPlan||Q.file.role==="plan",w.checked=U.defaultMarkAsWalkthrough||Q.file.role==="walkthrough",M=p?"preview":U.mode||"preview"}catch(Q){!p&&U.mode==="edit"?($=!0,S.value=U.initialTemplate==="walkthrough"?qn:U.initialTemplate==="plan"?sa:"",x=i.value.trim(),O=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",M="edit"):(H.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(Q.message)}</div>`,M="preview")}}else $=!0,i.value=U.initialTemplate==="walkthrough"?"walkthrough.md":U.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=U.initialTemplate==="walkthrough"?qn:U.initialTemplate==="plan"?sa:`# \u6587\u6863\u6807\u9898

`,x=i.value.trim(),O=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",M=p?"preview":"edit",Ce("docViewerModal");I()},Z=()=>{xe("docViewerModal")};return Ae({id:"docViewerModal",onClose:Z,hasUnsavedChanges:q,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let U=o.value;if(!(!U||!D)){if(q()){k("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=h?.relativePath||"";return}B({taskId:D,taskTitle:m,relativePath:U,mode:"preview",readOnly:p,onSaved:_})}}),r.onclick=()=>{M="preview",I()},d.onclick=()=>{p||(M="edit",I())},c.onclick=()=>{S.value.trim()&&!S.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?g(`

${qn}`):S.value.trim()||(S.value=qn),w.checked=!0,i.value.trim()||(i.value="walkthrough.md")},b.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let U=u.files?Array.from(u.files):[];U.length>0&&L(U)},qt(S,U=>{L(U)}),S.addEventListener("paste",U=>{let Q=sn(U.clipboardData);Q.length>0&&(U.preventDefault(),L(Q))}),S.addEventListener("keydown",U=>{(U.ctrlKey||U.metaKey)&&U.key.toLowerCase()==="s"&&(U.preventDefault(),!p&&M==="edit"&&C())}),F.onclick=()=>{C()},N.onclick=()=>{let U=h?.storagePath||i.value.trim();U&&ut(U,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},W.onclick=()=>{let U=h?.relativePath||i.value.trim();!U||!D||e.downloadTaskFile(D,U).catch(Q=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${Q.message}`))},J.onclick=Z,{openDocument:B,close:Z}}var oa=null;function ra(){oa===null&&(oa=window.setInterval(dn,1e3))}function dn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let c=d/1e3,b=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${nt(c)})${r}`):b>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u7EA6\u5269 ${nt(b)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${nt(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let d=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*d)));t.style.width=`${c}%`})}function ia(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),b=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),y=document.getElementById("logLiveMeta"),w=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),H=document.getElementById("logFileSelect"),A=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),F=document.getElementById("logCopyPathBtn"),N=document.getElementById("logFileMeta"),W=document.getElementById("logFileContent"),J=document.getElementById("closeLogViewerBtn"),D="live",m=null,h=[],M="",p=()=>{m!==null&&(window.clearInterval(m),m=null)},$=()=>{p(),!t.classList.contains("hidden")&&D==="live"&&b.checked&&(m=window.setInterval(()=>{_()},3e3))},x=g=>{D=g,n.classList.toggle("active",g==="live"),a.classList.toggle("active",g==="files"),i.classList.toggle("hidden",g!=="live"),o.classList.toggle("hidden",g!=="files"),$()},O=g=>{if(g.length===0){w.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let L=[...g].reverse();w.innerHTML=L.map(C=>{let B=(C.level||"Information").toLowerCase(),Z=B==="error"||B==="critical"?"log-lvl-err":B==="warning"?"log-lvl-warn":B==="debug"||B==="trace"?"log-lvl-dbg":"log-lvl-inf",U=(C.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Z}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(De(C.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(C.level)}</span>
            <span class="mono text-muted" title="${s(C.category)}">${s(U)}</span>
            ${C.taskId?`<span class="tag tag-parent">#${C.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(C.message)}</div>
          ${C.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(C.exception)}</pre></details>`:""}
        </div>
      `}).join("")},_=async()=>{try{let g=d.value.trim().replace(/^#/,""),L=g&&/^\d+$/.test(g)?Number(g):void 0,C=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:L,limit:300});y.textContent=`\u5171 ${C.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${C.logsDirectory}`,O(C.entries||[])}catch(g){y.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${g.message}`}},q=async(g,L)=>{try{let C=f.value||"all",B=await e.listLogFiles(C);if(h=B.files||[],h.length===0){H.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',N.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${B.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${B.testLogsDirectory}`,W.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(H.innerHTML=h.map(Z=>{let U=(Z.sizeBytes/1024).toFixed(1),Q=Z.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",se=`${Z.kind}::${Z.fileName}`;return`<option value="${s(se)}">${s(Q)} ${s(Z.fileName)} (${U} KB)</option>`}).join(""),g&&L){let Z=`${g}::${L}`,U=h.find(Q=>`${Q.kind}::${Q.fileName}`.toLowerCase()===Z.toLowerCase());U&&(H.value=`${U.kind}::${U.fileName}`)}await V()}catch(C){N.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${C.message}`}},V=async()=>{let g=H.value;if(!g||!g.includes("::"))return;let[L,C]=g.split("::"),B=Number(A.value)||400;W.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Z=await e.readLogFileTail(L==="test"?"test":"server",C,B);M=Z.file.fullPath,N.textContent=`${Z.file.fullPath} \xB7 \u5171 ${Z.totalLines} \u884C${Z.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${B} \u884C\uFF09`:""}`,W.textContent=Z.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",W.scrollTop=W.scrollHeight}catch(Z){W.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Z.message}`}},T=async g=>{d.value=g?String(g):"",Ce("logViewerModal"),x("live"),await _()},l=async(g,L)=>{f.value=g,Ce("logViewerModal"),x("files"),await q(g,L)},I=()=>{p(),xe("logViewerModal")};return Ae({id:"logViewerModal",onClose:I}),n.onclick=()=>{x("live"),_()},a.onclick=()=>{x("files"),q()},r.onchange=()=>{_()},u.onclick=()=>{_()},b.onchange=$,c.addEventListener("keydown",g=>{g.key==="Enter"&&_()}),d.addEventListener("keydown",g=>{g.key==="Enter"&&_()}),f.onchange=()=>{q()},H.onchange=()=>{V()},A.onchange=()=>{V()},S.onclick=()=>{V()},F.onclick=()=>{M?ut(M,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):k("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},J.onclick=I,{openLiveLogs:T,openLogFile:l,close:I}}function la(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),b=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),w=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),H=document.getElementById("cleanAllWorktreesBtn"),A=document.getElementById("cleanDeleteBranches"),S=null,F=[],N=()=>{if(!S)return;let D=i.value||Ze(S),m=S.adapters?.find(M=>M.name===D);if(o){let M=!!m?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!M)}let h=S.modelsByAdapter?.[D]||[];d.innerHTML=h.length>0?h.map(M=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(M.displayName)}</strong>
              <span class="tag mono">${s(M.modelId)}</span>
              <span class="tag">${s(M.source)}</span>
              ${M.description?`<span class="task-id">${s(M.description)}</span>`:""}
            </div>
            ${M.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(M.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',d.querySelectorAll("[data-del-model]").forEach(M=>{M.onclick=()=>{let p=M.dataset.delModel;(async()=>{try{await e.deleteModel(D,p),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${p}`),await t()}catch($){k(`\u5220\u9664\u5931\u8D25\uFF1A${$.message}`)}})()}})},W=()=>{if(F.length===0){w.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}w.innerHTML=F.map((D,m)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(D.worktreePath)}</div>
          <div class="task-id">${s(D.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(D.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${m}">\u6E05\u7406</button>
      </div>
    `).join(""),w.querySelectorAll("[data-clean-idx]").forEach(D=>{D.onclick=()=>{let m=F[Number(D.dataset.cleanIdx)];m&&(async()=>{try{let h=await e.cleanupOrphanWorktrees([m.worktreePath],A.checked);k(`\u5DF2\u6E05\u7406 ${h.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await J()}catch(h){k(`\u6E05\u7406\u5931\u8D25\uFF1A${h.message}`)}})()}})},J=async()=>{w.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{F=await e.listOrphanWorktrees(),W()}catch(D){w.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(D.message)}</div>`}};return Ae({id:"maintModal",onClose:()=>xe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>xe("maintModal"),i.onchange=N,o&&(o.onclick=()=>{let D=i.value||Ze(S);D&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let m=await e.refreshAdapterModels(D);k(`\u5DF2\u5237\u65B0 ${D} \u6A21\u578B\u5217\u8868\uFF08${(m.models||[]).length} \u4E2A\uFF09`),await t()}catch(m){k(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${m.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{xe("maintModal"),n()}),f.onclick=()=>{J()},H.onclick=()=>{(async()=>{try{let D=await e.cleanupOrphanWorktrees([],A.checked);k(`\u5171\u6E05\u7406 ${D.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await J()}catch(D){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${D.message}`)}})()},c.addEventListener("submit",D=>{D.preventDefault(),(async()=>{try{let m=i.value||Ze(S);await e.saveModel(m,b.value.trim(),u.value.trim(),y.value.trim()),c.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(m){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${m.message}`)}})()}),{open(D){S=D;let m=Ze(D);i.innerHTML=D.adapters.map(h=>`<option value="${s(h.name)}" ${h.name===m?"selected":""}>${s(h.displayName||h.name)}</option>`).join(""),N(),Ce("maintModal"),J()},refresh(D){S=D,a.classList.contains("hidden")||N()}}}var Mo=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Rt=null,cn=!1,Ht=null,un=!1;function xo(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function Io(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function it(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Rt&&e.presets.find(p=>p.id===Rt)||null,d=Ht&&e.rules.find(p=>p.id===Ht)||null,c=e.presets.length>0?e.presets.map(p=>{let $=e.activePresetId===p.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${$?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(p.name)}</strong>
                ${$?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${p.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(p.description)}</div>`:""}
              <div class="card-meta">${Io(p)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(p.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(p.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(p.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',b=new Map(e.presets.map(p=>[p.id,p])),u=e.rules.length>0?e.rules.map(p=>{let $=b.get(p.presetId),x=p.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":p.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${p.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(x)}</span>
                <span class="tag">${s(xo(p.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s($?$.name:p.presetId)}</strong>
                ${p.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(p.name||"")}${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${De(p.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(p.id)}" data-next-enabled="${p.enabled?"0":"1"}">${p.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(p.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(p.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',y=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(p=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${p.triggerSource==="schedule"?"tag-branch":""}">${p.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(p.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(p.summary)}</span>
            ${p.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${s(p.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De(p.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',w=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",f=cn?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${r?`\u7F16\u8F91\u9884\u8BBE\uFF1A${s(r.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${s(r?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
        </label>
        <label class="field">
          <span>\u6D3E\u53D1\u5DE5\u5355\u52A8\u4F5C</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${w==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${w==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${w==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
        <input id="perfPresetDesc" type="text" value="${s(r?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",H=d?.daysOfWeek||[1,2,3,4,5],A=un?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${d?`\u7F16\u8F91\u89C4\u5219\uFF1A${s(d.name||d.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${s(d?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(p=>`<option value="${s(p.id)}" ${d?.presetId===p.id?"selected":""}>${s(p.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${s(d?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${Mo.map(p=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${p.value}" ${H.includes(p.value)?"checked":""} />
              <span>${p.label}</span>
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
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:14px;background:var(--surface-2);">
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
      ${c}
      ${f}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${u}
      ${A}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${y}
    </div>
  `;let S=n.querySelector("#perfPlanGlobalEnabled");S&&(S.onchange=()=>{t.onSetEnabled(S.checked).then(p=>{t.onShowToast(p.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),it(p,t)}).catch(p=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${p.message}`))});let F=n.querySelector("#perfApplyTemplateBtn");F&&(F.onclick=async()=>{let p=e.presets.length>0||e.rules.length>0,$=!1;if(p){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;$=!1}try{let x=await t.onApplyTemplate($);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),it(x,t)}catch(x){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${x.message}`)}});let N=n.querySelector("#perfAddPresetBtn");N&&(N.onclick=()=>{Rt=null,cn=!0,it(e,t)});let W=n.querySelector("#perfCancelPresetFormBtn");W&&(W.onclick=()=>{Rt=null,cn=!1,it(e,t)});let J=n.querySelector("#perfPresetForm");J&&(J.onsubmit=async p=>{p.preventDefault();let $=(n.querySelector("#perfPresetName")?.value||"").trim(),x=(n.querySelector("#perfPresetDesc")?.value||"").trim(),O=n.querySelector("#perfPresetDispatch")?.value||"keep",_=(n.querySelector("#perfPresetCpu")?.value||"").trim(),q=(n.querySelector("#perfPresetCores")?.value||"").trim(),V=(n.querySelector("#perfPresetConc")?.value||"").trim(),T=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),l={id:Rt||"",name:$,description:x,dispatchPaused:O==="pause"?!0:O==="resume"?!1:null,maxCpuPerformancePercent:_!==""?Number(_):null,testMaxCpuCores:q!==""?Number(q):null,maxConcurrency:V!==""?Number(V):null,maxConcurrentTestRuns:T!==""?Number(T):null};try{let I=await t.onSavePreset(l);Rt=null,cn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${$}\u300D`),it(I,t)}catch(I){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${I.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(p=>{p.onclick=async()=>{let $=p.dataset.presetId||"";p.disabled=!0;try{let x=await t.onApplyPreset($,!1);t.onShowToast(x.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${x.record.presetName}\u300D\uFF1A${x.record.summary}`:`\u9884\u8BBE\u300C${x.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${x.record.errorMessage||x.record.summary}`),it(x.snapshot,t)}catch(x){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${x.message}`)}finally{p.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(p=>{p.onclick=()=>{Rt=p.dataset.presetId||null,cn=!0,it(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(p=>{p.onclick=async()=>{let $=p.dataset.presetId||"",x=e.presets.find(_=>_.id===$);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${x?.name||$}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let _=await t.onDeletePreset($);Rt===$&&(Rt=null,cn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),it(_,t)}catch(_){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${_.message}`)}}});let D=n.querySelector("#perfAddRuleBtn");D&&(D.onclick=()=>{Ht=null,un=!0,it(e,t)});let m=n.querySelector("#perfCancelRuleFormBtn");m&&(m.onclick=()=>{Ht=null,un=!1,it(e,t)});let h=p=>{n.querySelectorAll(".perf-rule-day-cb").forEach($=>{$.checked=p.includes(Number($.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>h([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>h([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>h([0,6]));let M=n.querySelector("#perfRuleForm");M&&(M.onsubmit=async p=>{p.preventDefault();let $=(n.querySelector("#perfRuleTime")?.value||"").trim(),x=n.querySelector("#perfRulePreset")?.value||"",O=(n.querySelector("#perfRuleName")?.value||"").trim(),_=n.querySelector("#perfRuleNotify")?.checked??!0,q=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(V=>V.checked).map(V=>Number(V.value));try{let V=await t.onSaveRule({id:Ht||"",name:O,enabled:d?.enabled??!0,presetId:x,daysOfWeek:q,timeOfDay:$,notifyOnTrigger:_});Ht=null,un=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),it(V,t)}catch(V){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${V.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(p=>{p.onclick=async()=>{let $=p.dataset.ruleId||"",x=p.dataset.nextEnabled==="1";try{let O=await t.onToggleRule($,x);t.onShowToast(x?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),it(O,t)}catch(O){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${O.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(p=>{p.onclick=()=>{Ht=p.dataset.ruleId||null,un=!0,it(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(p=>{p.onclick=async()=>{let $=p.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let O=await t.onDeleteRule($);Ht===$&&(Ht=null,un=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),it(O,t)}catch(O){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}}})}function da(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let d=o.name===t?1:0,c=r.name===t?1:0;if(d!==c)return c-d;let b=o.isAvailable?1:0,u=r.isAvailable?1:0;return b!==u?u-b:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,d=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,b=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,y=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",w=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",f=c||b||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${b?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${u?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${s(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${w}
            ${y}
          </div>
          ${f}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function ca(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Po(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Bo(e){return`pwsh -File "${e}"`}function Eo(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function ua(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-d,y=Math.max(r,i-d-r),w=Math.max(r,Math.min(u,y));e.style.left=`${Math.round(w)}px`,e.style.right="auto";let f=a.bottom+6,H=f;if(c>0&&f+c>o-r&&a.top-c-6>=r)H=a.top-c-6;else{let A=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),S=Math.max(r,o-A-r);H=Math.max(r,Math.min(f,S))}e.style.top=`${Math.round(H)}px`}function ms(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],d=i?.running||[],c=i?.queued||[],b=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,u=o?d.find(W=>W.taskId===o.taskId&&W.kind==="MergeVerify"):void 0,y=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${Dn(o,void 0,u)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',w=r.length>0?r.map(W=>`
        <div class="queue-entry" data-pop-task="${W.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${W.queuePosition}</strong> <span class="task-key task-key-sm">#${W.taskId}</span> ${s(W.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${W.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${W.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${W.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Ve(W.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${W.priority}</span>
          </div>
        </div>
      `).join(""):"",f=d.length>0?d.map(W=>`
        <div class="queue-entry" data-pop-task="${W.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${W.taskId}</span> <strong>${s(W.taskTitle)}</strong></span>
          </div>
          ${Sn(W,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',H=c.length>0?c.map(W=>`
        <div class="queue-entry" data-pop-task="${W.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${W.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${W.taskId}</span> ${s(W.taskTitle)}</span>
            <span class="test-progress-meta">${W.estimatedRemainingMs?`\u7EA6\u7B49 ~${Ve(W.estimatedRemainingMs)}`:s(W.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",A=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",S=(i?.diagnostics||[]).filter(W=>W.severity==="Warning"||W.severity==="Error"),F=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${S.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${d.length}/${b}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${A}
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${y}
        ${w?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${w}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${d.length}/${b} \xB7 \u961F ${c.length}</span>
        </div>
        ${f}
        ${H?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${H}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(W=>{W.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(W.dataset.popTask))}});let N=e.querySelector("#popUnlockMergeBtn");if(N&&a?.mergeLockTaskId){let W=a.mergeLockTaskId;N.onclick=()=>{(async()=>await je(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${W} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let W of["popOpenProfilerBtn","popBannerProfilerBtn"]){let J=e.querySelector(`#${W}`);J&&n.onOpenTestProfilerModal&&(J.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Vn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,d=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,b=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,u=Math.max(1,i?.totalLogicalProcessors??16),y=i?.testMaxCpuCores??0,w=y>0&&y<u?`${y}/${u}`:`\u4E0D\u9650(${u})`,f=o.find(l=>l.name==="antigravity"),H=e.dataset.antigravityConnectOpen==="1",A=Po(t),S=Bo(A),F=Eo(A),N=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",W=da(o,N,H),J=d&&i?`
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
          <span class="stepper-val">${w}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${d&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${J}
    ${Co(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${N?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(N)}</span>`:""}
      </div>
      ${W}
      ${f?`
      <div id="resAntigravityForm" class="${H?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(F)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(S)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(A)}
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
  `;let D=e.querySelector("#resDecConc");D&&(D.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let m=e.querySelector("#resIncConc");m&&(m.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let h=e.querySelector("#resDecTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,b-1))});let M=e.querySelector("#resIncTest");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,b+1))});let p=e.querySelector("#resDecCores");p&&(p.onclick=()=>{if(u<=1)return;let l=y<=0||y>=u?u-1:Math.max(1,y-1);n.onUpdateRuntime(void 0,void 0,void 0,l)});let $=e.querySelector("#resIncCores");$&&($.onclick=()=>{if(y<=0||y>=u)return;let l=y+1>=u?0:y+1;n.onUpdateRuntime(void 0,void 0,void 0,l)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(l=>{l.onclick=()=>{let I=l.dataset.presetId||"";!I||!n.onApplyPerformancePreset||(l.disabled=!0,n.onApplyPerformancePreset(I).finally(()=>{l.disabled=!1}))}});let x=e.querySelector("#resProbeAntigravityBtn");x&&(x.onclick=()=>{n.onProbeAntigravity&&(x.disabled=!0,x.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{x.disabled=!1,x.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let O=e.querySelector("#resToggleConnectBtn"),_=e.querySelector("#resAntigravityForm");O&&_&&(O.onclick=()=>{let l=_.classList.contains("hidden");e.dataset.antigravityConnectOpen=l?"1":"0",_.classList.toggle("hidden",!l),O.textContent=l?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let q=e.querySelector("#resCopyChatPromptBtn");q&&(q.onclick=()=>{navigator.clipboard?.writeText(F).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${F}`)})});let V=e.querySelector("#resCopySyncCmdBtn");V&&(V.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${S}`)})});let T=e.querySelector("#resAgSubmitBtn");T&&(T.onclick=()=>{if(!n.onConnectAntigravity)return;let l=e.querySelector("#resAgAddress")?.value.trim()??"",I=e.querySelector("#resAgToken")?.value.trim()??"",g=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!l||!I){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}T.disabled=!0,T.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:l,csrfToken:I,projectId:g||void 0}).then(L=>{L?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{T.disabled=!1,T.textContent="\u8FDE\u63A5"})}),ca(e,n)}function Co(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var pa=!1,Se=null;function xn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function jn(e){if(!Se)return;let t=Se.resolve;Se=null,xe("pathPickerModal"),t(e)}async function Mt(e){if(!Se)return;let t=xn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await Se.transport.browseFileSystem({path:e,mode:Se.mode,includeHidden:Se.includeHidden});if(!Se)return;Se.lastResult=n,Se.currentPath=n.currentPath||"",Se.mode==="directory"&&(Se.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),gs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function gs(){if(!Se||!Se.lastResult)return;let e=xn(),t=Se.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Se.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${ie(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{Mt(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${ie("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===d.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";Mt(r==="__roots__"?"__roots__":r)}});let a=Se.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Se?.selectedPath&&Se.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),d=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",b=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||Se?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",y=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${ie(d,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${b}
              ${y}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",d=o.dataset.ppDir==="1";o.onclick=()=>{Se&&(d?Mt(r):(Se.selectedPath=r,fs(),gs()))},o.ondblclick=()=>{Se&&(!d||Se.mode==="directory")&&jn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Se&&(Se.selectedPath=o.dataset.ppSelect||"",fs(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let c=(d.dataset.ppRow||"").toLowerCase()===Se?.selectedPath.toLowerCase();d.classList.toggle("is-selected",c)}))}})),fs()}function fs(){if(!Se)return;let e=xn(),t=Se.selectedPath||Se.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Lo(){if(pa)return;pa=!0;let e=xn();Ae({id:"pathPickerModal",onClose:()=>{if(Se){let n=Se.resolve;Se=null,n(null)}}}),e.closeBtn.onclick=()=>jn(null),e.cancelBtn.onclick=()=>jn(null),e.confirmBtn.onclick=()=>{let n=Se?.selectedPath||Se?.currentPath||"";n&&jn(n)},e.goBtn.onclick=()=>{Mt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Mt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Se?.lastResult&&Mt(Se.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Mt("__roots__")},e.refreshBtn.onclick=()=>{Se&&Mt(Se.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Se&&(Se.includeHidden=e.hiddenCb.checked,Mt(Se.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Se&&(Se.filterText=e.filterInput.value,gs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Se||!Se.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){k("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Se.transport.createDirectory(Se.currentPath,n);e.newFolderWrap.classList.add("hidden"),k(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await Mt(a.fullPath)}catch(a){k(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Ao(e,t={}){Lo(),Se&&(Se.resolve(null),Se=null);let n=xn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Se={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ce("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Mt(t.initialPath?.trim()||void 0)})}function In(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${ie("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Ao(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Ro(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ma(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function fa(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function _n(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let d=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ma(r.vcsKind)}
              ${fa(r)}
              ${(r.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${s(r.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${r.requireParentAuditRound===!1?'<span class="tag" title="\u8BE5\u4ED3\u5E93\u5DF2\u5173\u95ED\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21">\u514D\u5BA1\u8BA1</span>':""}
              ${c}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(r.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ie("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${a.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ie("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ie("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let d=r.dataset.switchRepo||"";if(!d||d===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function ga(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",d=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${d?`\uFF08\u5F53\u524D\uFF1A${s(d)}\uFF09`:""}</option>`,...i.map(S=>{let F=S.displayName||S.name,N=S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(S.name)}"${r===S.name?" selected":""}>${s(F)} (${N})</option>`})].join(""),b=i.map(S=>`
    <span class="tag ${S.isAvailable?"tag-hash":""}" title="${s(S.statusSummary)}">
      ${s(S.displayName||S.name)}: ${S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>\u6B22\u8FCE\u4F7F\u7528 AgentBoard \u591A\u4ED3\u5E93\u7F16\u6392\u770B\u677F</h2>
        <p class="text-muted">\u5F53\u524D\u4EE5\u65E0\u4ED3\u5E93\u6A21\u5F0F\u542F\u52A8\u3002\u6BCF\u4E2A Git \u4ED3\u5E93\u62E5\u6709\u72EC\u7ACB\u9694\u79BB\u7684\u5DE5\u5355\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E\u5DE5\u4F5C\u6811\uFF0C\u4F60\u53EF\u4EE5\u968F\u65F6\u6DFB\u52A0\u591A\u4E2A\u4ED3\u5E93\u5E76\u5728\u9876\u680F\u4E00\u952E\u5207\u6362\u3002</p>
        ${o?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">\u7528\u6237\u914D\u7F6E\u6587\u4EF6\uFF1A${s(o.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${ie("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">\u5173\u8054\u672C\u673A\u5DF2\u6709\u7684\u4EE3\u7801\u4ED3\u5E93\u76EE\u5F55\uFF0C\u4E0D\u4F1A\u6C61\u67D3\u8BE5\u4ED3\u5E93\u7684 Git \u5DE5\u4F5C\u533A\u3002</p>
          <label class="field">
            <span>\u4ED3\u5E93\u672C\u5730\u76EE\u5F55\u8DEF\u5F84 *</span>
            <input id="emptyAddRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:\\Projects\\my-app" />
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
          <h3>${ie("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">\u81EA\u52A8\u521B\u5EFA\u7A7A\u76EE\u5F55\u3001\u521D\u59CB\u5316 Git \u5E76\u751F\u6210\u521D\u59CB\u63D0\u4EA4\uFF0C\u521B\u5EFA\u5B8C\u5373\u53EF\u7ACB\u5373\u6D3E\u53D1 Worktree \u4EFB\u52A1\u3002</p>
          <label class="field">
            <span>\u65B0\u4ED3\u5E93\u76EE\u5F55\u8DEF\u5F84 *</span>
            <input id="emptyCreateRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:\\Projects\\new-app" />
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
          <h3 style="margin:0;font-size:13px;">${ie("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u6863\u4F4D\uFF08Harness\uFF09</span></h3>
          <div class="card-meta">${b||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
            <select id="emptyPrefAdapter">${c}</select>
          </label>
          <div class="field" style="flex:1.4;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite \u6863\u4F4D\uFF09</span>
            <div id="emptyPrefModelHost"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u4E2A\u4EBA\u504F\u597D</button>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:6px;">
          <h3 style="margin:0;font-size:13px;">${ie("zap",15)}<span>\u65E0\u4ED3\u5E93\u5DE5\u4F5C\u6D41\u80FD\u529B\uFF08Global / Builtin &amp; session_local\uFF09</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">\u26A1 \u8F7B\u91CF\u6D3B\u8DC3\u6D41\u7A0B (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">\u6253\u5F00\u6D41\u7A0B\u5E93</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u6D4F\u89C8\u4E0E\u7F16\u8F91\u5168\u5C40/\u5185\u7F6E\u5DE5\u4F5C\u6D41\u6A21\u677F\uFF0C\u6216\u542F\u52A8\u5E76\u5BA1\u6279\u8F7B\u91CF\u7EA7 session_local (wfl_*) \u8FD0\u884C\u3002</p>
      </div>
    </div>
  `,In(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),In(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=S=>{S.preventDefault();let F=e.querySelector("#emptyAddRepoBtn"),N=e.querySelector("#emptyAddRepoPath").value.trim(),W=e.querySelector("#emptyAddRepoName").value.trim(),J=e.querySelector("#emptyAddRepoBranch").value.trim(),D=e.querySelector("#emptyAddInitGit").checked;N&&(F.disabled=!0,F.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:N,name:W||void 0,baseBranch:J||void 0,createDirectory:!1,initializeGit:D,createInitialCommit:!0,activate:!0}).then(async m=>{k(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${m.repository.name}`),await a.onRepositoryChanged()}).catch(m=>{k(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${m.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let y=e.querySelector("#emptyCreateRepoForm");y.onsubmit=S=>{S.preventDefault();let F=e.querySelector("#emptyCreateRepoBtn"),N=e.querySelector("#emptyCreateRepoPath").value.trim(),W=e.querySelector("#emptyCreateRepoName").value.trim(),J=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",D=e.querySelector("#emptyCreateInitCommit").checked;N&&(F.disabled=!0,F.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:N,name:W||void 0,baseBranch:J,createDirectory:!0,initializeGit:!0,createInitialCommit:D,activate:!0}).then(async m=>{k(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${m.repository.name}`),await a.onRepositoryChanged()}).catch(m=>{k(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${m.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let w=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),H=e.querySelector("#emptyPrefModelHost"),A=gt(H,{transport:n,boardState:t,adapterName:f.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{A.setState({adapterName:f.value})},w.onsubmit=S=>{S.preventDefault();let F=f.value,N=A.getValue();n.updateUserConfig({defaultAdapter:F,defaultModel:N}).then(async()=>{k("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(W=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${W.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ha(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",d=null,c=[],b=null,u=null,y=[],w=()=>{for(let N of y)N.destroy();y=[]},f=()=>{w(),xe("repoManagerModal")};Ae({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos",A()},o.onclick=()=>{r="user",A()};async function H(N){d=N;try{let W=await e.listRepositories();c=W.repositories||[],b=W.activeRepositoryId||null,u=W.userConfig||N?.userConfig||null}catch{c=N?.repositories||[],b=N?.activeRepositoryId||null,u=N?.userConfig||null}A()}function A(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?S():F()}function S(){w();let N=d?.adapters||[],W=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(m=>{let h=!!(b&&m.id===b),M=m.configuredDefaultAdapter||"",p=[`<option value=""${M?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...N.map(_=>{let q=_.displayName||_.name;return`<option value="${s(_.name)}"${M.toLowerCase()===_.name.toLowerCase()?" selected":""}>${s(q)}\uFF08${_.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),$=!!(m.configuredDefaultAdapter||m.configuredDefaultModel),x=m.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",O=m.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${h?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(m.name)}</strong>
                <span class="tag">${s(m.baseBranch||"main")}</span>
                ${ma(m.vcsKind)}
                ${fa(m)}
                ${$?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(x)} / ${s(O)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${h?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${m.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${m.loadError?`<span class="tag tag-warn" title="${s(m.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${m.activeTaskCount} \xB7 \u8FD0\u884C ${m.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(m.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(m.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(m.id)}">${p}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(m.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(m.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${$?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(m.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(x)}</code> / <code>${s(O)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(m.id)}" ${m.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(m.id)}" ${m.requireParentAuditRound!==!1?"checked":""} />
                <span>\u7236\u5355\u6536\u5C3E\u524D\u542F\u7528\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u987B\u6D3E\u72EC\u7ACB\u5B50\u4EE3\u7406\u5FAA\u73AF\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u3001\u6E05\u7406\u6280\u672F\u503A\u4E0E\u7A0B\u5E8F\u8FB9\u754C\u76F4\u5230\u5171\u8BC6\uFF0C\u9ED8\u8BA4\u5F00\u542F\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${s(m.id)}">
                    <option value="Agent"${(m.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${m.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${m.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${s(m.id)}">
                    <option value="EnforceWhenDeclared"${(m.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${m.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${m.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${m.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${s(m.id)}">
                    <option value="Auto"${(m.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${m.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${m.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(m.id)}" ${m.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(m.id)}" value="${s((m.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(m.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${h?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(m.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(m.id)}" data-mgr-name="${s(m.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${c.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${W}</div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:8px 0;" />
        <form id="mgrAddRepoForm" class="stack-sm">
          <h3 style="margin:0;font-size:13px;">\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93 / \u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</h3>
          <div class="field-row">
            <label class="field" style="flex:2;">
              <span>\u672C\u5730\u4ED3\u5E93\u76EE\u5F55\u8DEF\u5F84 *</span>
              <input id="mgrRepoPath" type="text" required placeholder="\u4F8B\u5982\uFF1AC:\\Projects\\another-repo" />
            </label>
            <label class="field" style="flex:1;">
              <span>\u663E\u793A\u540D\u79F0\uFF08\u53EF\u9009\uFF09</span>
              <input id="mgrRepoName" type="text" placeholder="\u9ED8\u8BA4\u53D6\u76EE\u5F55\u540D" />
            </label>
            <label class="field" style="flex:0.8;">
              <span>\u4E3B\u5206\u652F\uFF08\u53EF\u9009\uFF09</span>
              <input id="mgrRepoBranch" type="text" placeholder="\u81EA\u52A8\u68C0\u6D4B / main" />
            </label>
            <label class="field" style="flex:0.9;">
              <span>VCS \u6A21\u5F0F</span>
              <select id="mgrVcsKind">
                <option value="Auto" selected>\u81EA\u52A8\u8BC6\u522B (Auto)</option>
                <option value="Git">Git (Worktree)</option>
                <option value="Svn">SVN (\u5DE5\u4F5C\u526F\u672C)</option>
                <option value="Directory">Directory (\u7EAF\u76EE\u5F55)</option>
              </select>
            </label>
            <label class="field" style="flex:1;">
              <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
              <select id="mgrIsolationMode">
                <option value="Auto" selected>\u6309\u4F53\u79EF\u81EA\u52A8 (Auto)</option>
                <option value="Isolated">\u5F3A\u5236\u5B8C\u6574\u9694\u79BB (Isolated)</option>
                <option value="InPlaceBackup">\u539F\u5730\u5907\u4EFD (InPlaceBackup)</option>
              </select>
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
    `;for(let m of c){let h=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(m.id)}"]`),M=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(m.id)}"]`),p=a.querySelector(`[data-mgr-save-model="${CSS.escape(m.id)}"]`),$=a.querySelector(`[data-mgr-reset-model="${CSS.escape(m.id)}"]`);if(!h||!M||!p)continue;let x=gt(M,{transport:e,boardState:d,adapterName:h.value||"auto",value:m.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(x),h.onchange=()=>{x.setState({adapterName:h.value||"auto"})},p.onclick=()=>{p.disabled=!0,p.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(m.id,{defaultAdapter:h.value,defaultModel:x.getValue()}).then(async O=>{c=O.repositories||c;let _=O.syncedTaskCount??0,q=_>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${_} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u5DF2\u4FDD\u5B58\u300C${O.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${q}`),await t.onUserConfigUpdated(),S()}).catch(O=>{k(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${O.message}`)}).finally(()=>{p.disabled=!1,p.textContent="\u4FDD\u5B58\u6A21\u578B"})},$&&($.onclick=()=>{$.disabled=!0,e.updateRepositorySettings(m.id,{defaultAdapter:"",defaultModel:""}).then(async O=>{c=O.repositories||c;let _=O.syncedTaskCount??0,q=_>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${_} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u5DF2\u6062\u590D\u300C${O.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${q}`),await t.onUserConfigUpdated(),S()}).catch(O=>{k(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${O.message}`)}).finally(()=>{$.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(m=>{m.onchange=()=>{let h=m.dataset.mgrWtToggle||"";if(!h)return;let M=m.checked;m.disabled=!0,e.updateRepositorySettings(h,{requireWalkthrough:M}).then(async p=>{c=p.repositories||c,k(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${M?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(p=>{m.checked=!M,k(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(m=>{m.onchange=()=>{let h=m.dataset.mgrAuditToggle||"";if(!h)return;let M=m.checked;m.disabled=!0,e.updateRepositorySettings(h,{requireParentAuditRound:M}).then(async p=>{c=p.repositories||c,k(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${M?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(p=>{m.checked=!M,k(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(m=>{let h=m.dataset.mgrReviewPolicy||"",M=m.value;m.dataset.prev=M,m.onchange=()=>{if(!h)return;let p=m.value,$=m.dataset.prev||"Agent";m.disabled=!0,e.updateRepositorySettings(h,{reviewPolicy:p}).then(async x=>{c=x.repositories||c,m.dataset.prev=p,k(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(x=>{m.value=$,k(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(m=>{let h=m.dataset.mgrScopeMode||"",M=m.value;m.dataset.prev=M,m.onchange=()=>{if(!h)return;let p=m.value,$=m.dataset.prev||"EnforceWhenDeclared";m.disabled=!0,e.updateRepositorySettings(h,{scopeEnforcement:p}).then(async x=>{c=x.repositories||c,m.dataset.prev=p,k(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(x=>{m.value=$,k(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(m=>{let h=m.dataset.mgrIsolationMode||"",M=m.value;m.dataset.prev=M,m.onchange=()=>{if(!h)return;let p=m.value,$=m.dataset.prev||"Auto";m.disabled=!0,e.updateRepositorySettings(h,{workspaceIsolationMode:p}).then(async x=>{c=x.repositories||c,m.dataset.prev=p,k(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated(),await H(d)}).catch(x=>{m.value=$,k(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(m=>{m.onchange=()=>{let h=m.dataset.mgrSelfExpand||"";if(!h)return;let M=m.checked;m.disabled=!0,e.updateRepositorySettings(h,{allowAgentSelfExpandScope:M}).then(async p=>{c=p.repositories||c,k(`\u5DF2\u4E3A\u300C${p.repository.name}\u300D${M?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(p=>{m.checked=!M,k(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(m=>{let h=m.dataset.mgrSaveScopes||"",M=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(h)}"]`),p=()=>{if(!h||!M)return;let $=Ro(M.value);m.disabled=!0,m.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(h,{defaultAllowedScopes:$}).then(async x=>{c=x.repositories||c;let O=x.repository.defaultAllowedScopes||[];M.value=O.join(", "),k(O.length>0?`\u5DF2\u4FDD\u5B58\u300C${x.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${O.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${x.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(x=>{k(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{m.disabled=!1,m.textContent="\u4FDD\u5B58\u8303\u56F4"})};m.onclick=p,M&&(M.onkeydown=$=>{$.key==="Enter"&&($.preventDefault(),p())})}),a.querySelectorAll("[data-mgr-switch]").forEach(m=>{m.onclick=()=>{let h=m.dataset.mgrSwitch||"";h&&(m.disabled=!0,e.switchRepository(h).then(async M=>{k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${M.repository.name}`),f(),await t.onRepositoryChanged()}).catch(M=>{k(`\u5207\u6362\u5931\u8D25\uFF1A${M.message}`),m.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(m=>{m.onclick=()=>{let h=m.dataset.mgrRemove||"",M=m.dataset.mgrName||h;h&&(async()=>{if(await je(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${M}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(h,!1),k(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${M}`),await t.onRepositoryChanged(),await H(d)}catch($){let x=$.message;if(x.includes("force=true")){if(!await je(`${x}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(h,!0),k(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${M}`),await t.onRepositoryChanged(),await H(d)}else k(`\u79FB\u9664\u5931\u8D25\uFF1A${x}`)}})()}});let J=a.querySelector("#mgrRepoPath");In(J,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let D=a.querySelector("#mgrAddRepoForm");D.onsubmit=m=>{m.preventDefault();let h=a.querySelector("#mgrAddRepoSubmitBtn"),M=a.querySelector("#mgrRepoPath").value.trim(),p=a.querySelector("#mgrRepoName").value.trim(),$=a.querySelector("#mgrRepoBranch").value.trim(),x=a.querySelector("#mgrVcsKind")?.value||"Auto",O=a.querySelector("#mgrIsolationMode")?.value||"Auto",_=a.querySelector("#mgrCreateDir").checked,q=a.querySelector("#mgrInitGit").checked||_&&(x==="Auto"||x==="Git"),V=a.querySelector("#mgrInitCommit").checked;M&&(h.disabled=!0,h.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:M,name:p||void 0,baseBranch:$||void 0,vcsKind:x,workspaceIsolationMode:O,createDirectory:_,initializeGit:q,createInitialCommit:V,activate:!0}).then(async T=>{k(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${T.repository.name}`),f(),await t.onRepositoryChanged()}).catch(T=>{k(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${T.message}`)}).finally(()=>{h.disabled=!1,h.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function F(){w();let N=u,W=d?.adapters||[],J=N?.defaultAdapter||"auto",D=N?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"",m=[`<option value="auto"${J==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${D?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(D)}\uFF09`:""}</option>`,...W.map(q=>{let V=q.displayName||q.name;return`<option value="${s(q.name)}"${J===q.name?" selected":""}>${s(V)}\uFF08${q.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),h=q=>[`<option value=""${!q||q==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${D?`\uFF08${s(D)}\uFF09`:""}</option>`,...W.map(V=>{let T=V.displayName||V.name;return`<option value="${s(V.name)}"${q.toLowerCase()===V.name.toLowerCase()?" selected":""}>${s(T)}\uFF08${V.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),M=tn.map(q=>{let T=N?.modelTiers?.[q.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${q.badgeClass}">${s(q.label.toUpperCase())}</span>
              <strong>${s(q.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(q.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${q.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${q.key}">${h(T)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${q.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(N?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(N?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ie("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${M}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${m}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(N?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(N?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${N?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(N?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(N?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let p=a.querySelector("#ucDefaultAdapter"),$=gt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:d,adapterName:p.value,value:N?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});y.push($);let x={};for(let q of tn){let V=a.querySelector(`#ucTierAdapter_${q.key}`),T=a.querySelector(`#ucTierModelHost_${q.key}`),l=N?.modelTiers?.[q.key],I=V.value||p.value||"auto",g=gt(T,{transport:e,boardState:d,adapterName:I,value:l?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${q.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});y.push(g),x[q.key]={adapterSelect:V,modelSelector:g},V.onchange=()=>{let C=V.value||p.value||"auto",B=C==="auto"?N?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"":C,Z=d?.modelsByAdapter?.[B]||[],U=g.getValue(),Q=!U||Z.some(se=>se.modelId.toLowerCase()===U.toLowerCase());g.setState({adapterName:C,value:Q?U:Z[0]?.modelId||""})};let L=a.querySelector(`[data-clear-tier="${q.key}"]`);L&&(L.onclick=()=>{V.value="",g.setState({adapterName:p.value||"auto",value:""})})}p.onchange=()=>{$.setState({adapterName:p.value});for(let q of tn){let V=x[q.key];V.adapterSelect.value||V.modelSelector.setState({adapterName:p.value||"auto"})}};let O=a.querySelector("#ucDefaultWorktreeRoot");In(O,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#userConfigForm");_.onsubmit=q=>{q.preventDefault();let V=a.querySelector("#ucSaveBtn"),T=p.value,l=$.getValue(),I=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),g=a.querySelector("#ucServerHost").value.trim(),L=Number(a.querySelector("#ucServerPort").value)||18490,C=a.querySelector("#ucUpdateFeedUrl").value,B={pro:{adapterName:x.pro.adapterSelect.value,model:x.pro.modelSelector.getValue()},flash:{adapterName:x.flash.adapterSelect.value,model:x.flash.modelSelector.getValue()},lite:{adapterName:x.lite.adapterSelect.value,model:x.lite.modelSelector.getValue()}};V.disabled=!0,e.updateUserConfig({defaultAdapter:T,defaultModel:l,modelTiers:B,defaultWorktreeRoot:I,serverHost:g,serverPort:L,updateFeedUrl:C.trim()}).then(async Z=>{u=Z,d&&(d.userConfig=Z);let U=Z.syncedTaskCount??0,Q=U>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${U} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${Q}`),await t.onUserConfigUpdated(),F()}).catch(Z=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Z.message}`)}).finally(()=>{V.disabled=!1})}}return{open(N,W="repos"){r=W,Ce("repoManagerModal"),H(N)},close:f}}function va(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),b=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),y=document.getElementById("schCronWrap"),w=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),H=document.getElementById("schCronPreset"),A=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),F=document.getElementById("schTitleTemplate"),N=document.getElementById("schDesc"),W=document.getElementById("schPriority"),J=document.getElementById("schMode"),D=document.getElementById("schWorkflowWrap"),m=document.getElementById("schWorkflowId"),h=document.getElementById("schWorkflowMeta"),M=document.getElementById("schWorkflowInputsHost"),p=document.getElementById("schAutoMerge"),$=document.getElementById("schTierShortcutHost"),x=document.getElementById("schAdapter"),O=document.getElementById("schModelSelectorHost"),_=document.getElementById("schPreset"),q=document.getElementById("schTagPicker"),V=document.getElementById("schEnabled"),T=document.getElementById("schPublish"),l=null,I=null,g=new Set,L=null,C=[],B=[],Z={},U=0,Q=()=>{let P=b.value==="Cron";u.classList.toggle("hidden",P),y.classList.toggle("hidden",!P)},se=async(P,oe=!0)=>{let j=J.value==="Workflow";if(D.classList.toggle("hidden",!j),!j){h.textContent="",M.classList.add("hidden"),M.innerHTML="";return}let te=++U;Z=oe?{...Z,...Ut(M)}:{};let R=P!==void 0?P||"":m.value;R&&!Array.from(m.options).some(ve=>ve.value===R)&&(m.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(R)}">${s(R)}</option>`,m.value=R);try{C=await Et(e,l?.activeRepositoryId)}catch{C=[]}if(te!==U)return;m.innerHTML=Bt(C,R),m.value=R;let G=C.find(ve=>ve.canonicalRef===R);if(h.textContent=G?[G.description,G.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!R){B=[],M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{B=await Ct(e,R)}catch{B=[]}te===U&&(M.innerHTML=Ot(B,Z,!1,"sch"))},he=()=>{nn($,l,{adapterName:x.value,model:L?.getValue()||""},{onSelectTier:(P,oe)=>{if(x.value==="auto")z("auto",P);else if(oe.isConfigured){let j=l?.adapters.find(te=>te.name.toLowerCase()===oe.adapterName.toLowerCase());j&&(x.value=j.name),z(x.value,oe.model)}else z(x.value,P),k(`${P.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);he()},onOpenTierConfig:a})},z=(P,oe)=>{if(!l)return;let j=P==="auto",te=j?Ze(l):P,R=l.modelsByAdapter?.[te]||[],G=oe??(j?"flash":l.config.defaultModel||R[0]?.modelId||"pro");L?L.setState({boardState:l,adapterName:P,value:G,includeTierOptions:j}):L=gt(O,{transport:e,boardState:l,adapterName:P,value:G,allowEmpty:!1,includeTierOptions:j,allowCustom:!0,onChange:()=>he()}),he()},re=(P,oe,j)=>{if(!l)return;let te=Ze(l),R=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(te)}\uFF09</option>`,...l.adapters.map(be=>`<option value="${s(be.name)}">${s(be.displayName||be.name)} (${be.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];P&&P!=="auto"&&!l.adapters.some(be=>be.name===P)&&R.push(`<option value="${s(P)}">${s(P)}</option>`),x.innerHTML=R.join("");let G=P||te;x.value=G,z(G,oe);let ve=[...new Set(["default",...l.config.verifyPresets||[],"skip"])];_.innerHTML=ve.map(be=>`<option value="${s(be)}">${be==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":be==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(be)}</option>`).join(""),_.value=j||"default";let we=St(l.snapshot.tags||[]);if(we.length===0){q.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}q.innerHTML=we.map(({tag:be,depth:Fe})=>`
      <label class="picker-row" style="padding-left:${Fe*14+4}px;">
        <input type="checkbox" data-sch-tag="${be.id}" ${g.has(be.id)?"checked":""} />
        <span class="color-dot" style="background:${s(be.color)};"></span>
        <span class="picker-text">${s(be.name)}</span>
      </label>
    `).join(""),q.querySelectorAll("[data-sch-tag]").forEach(be=>{be.onchange=()=>{let Fe=Number(be.dataset.schTag);be.checked?g.add(Fe):g.delete(Fe)}})},X=()=>{I=null,g=new Set,d.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),b.value="Interval",w.value="60",f.value="0 9 * * *",H.value="",A.value="",S.value="0",W.value="50",J.value="AutoImplement",m.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',m.value="",B=[],Z={},p.value=l?.config.autoMergeByDefault===!1?"false":"true",V.checked=!0,T.checked=!0,Q(),se("",!1),re()},ce=P=>{if(I=P.id,g=new Set(P.tagIds||[]),d.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${P.id}\uFF1A${P.name}`,c.value=P.name,b.value=P.scheduleKind,w.value=String(P.intervalMinutes||60),f.value=P.cronExpression||"0 9 * * *",H.value="",A.value=P.precheckCommand||"",S.value=String(typeof P.precheckTimeoutSeconds=="number"&&P.precheckTimeoutSeconds>=0?P.precheckTimeoutSeconds:0),F.value=P.taskTitleTemplate,N.value=P.taskDescription||"",W.value=String(P.priority),!Array.from(J.options).some(j=>j.value===P.executionMode)&&P.executionMode){let j=document.createElement("option");j.value=P.executionMode,j.textContent=P.executionMode,j.hidden=!0,J.appendChild(j)}J.value=P.executionMode||"AutoImplement";let oe=P.workflowId||"";m.innerHTML=oe?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(oe)}">${s(oe)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',m.value=oe,p.value=P.autoMerge?"true":"false",V.checked=P.enabled,T.checked=P.publishImmediately,Z={},Q(),se(oe,!1),re(P.adapterName,P.model,P.verifyPreset)},K=P=>{if(P.scheduleKind==="Cron")return`Cron: ${P.cronExpression||"-"}`;let oe=P.intervalMinutes;return oe%1440===0?`\u6BCF ${oe/1440} \u5929`:oe%60===0?`\u6BCF ${oe/60} \u5C0F\u65F6`:`\u6BCF ${oe} \u5206\u949F`},pe=P=>{let oe=!!(P.precheckCommand&&P.precheckCommand.trim()),j=P.lastPrecheckOutcome&&P.lastPrecheckOutcome!=="None";if(!oe&&!j&&(P.healthySkipCount||0)<=0)return"";let te=hn(P.lastPrecheckOutcome),R=P.precheckTimeoutSeconds>0?`${P.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",G=P.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(De(P.lastPrecheckAtUtc))}</span>`:"",ve=oe?`<div class="schedule-precheck-cmd" title="${s(P.precheckCommand)}">\u547D\u4EE4 (${R})\uFF1A${s(P.precheckCommand)}</div>`:"",we=P.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(P.lastPrecheckSummary)}">${s(P.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${te.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${te.tagClass}">${s(te.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${P.healthySkipCount||0} \u6B21</span>
          </span>
          ${G}
        </div>
        ${ve}
        ${we}
      </div>
    `},me=()=>{if(!l)return;let P=l.snapshot.scheduledTasks||[];if(P.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=P.map(j=>{let te=j.lastTaskStatus?Xe[j.lastTaskStatus]||j.lastTaskStatus:"\u5DF2\u79FB\u9664",R=!!(j.lastTaskId&&j.lastTaskStatus&&!["Done","Cancelled"].includes(j.lastTaskStatus)),G=!!(j.precheckCommand&&j.precheckCommand.trim()),ve=hn(j.lastPrecheckOutcome),we=j.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${j.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${j.lastTaskId} [${s(te)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',be=pe(j),Fe=j.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(j.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${j.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${j.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${j.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${j.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Le=G||j.lastPrecheckOutcome&&j.lastPrecheckOutcome!=="None"?`<span class="tag ${ve.tagClass}">${s(ve.label)}</span>`:"",qe=G||(j.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${j.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${j.hasOverlapWarning||j.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(j.name)}</strong>
              <span class="tag ${j.enabled?"tag-hash":""}">${j.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(K(j))}</span>
              ${j.executionMode==="Workflow"||j.workflowId?`<span class="tag tag-wf">WF:${s(Pt(j.workflowId)||"Workflow")}</span>`:""}
              ${Le}
              ${!G&&R?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${j.id} \xB7 \u5EFA\u5355 ${j.triggerCount} \u6B21${qe}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(j.taskTitleTemplate)} \xB7 ${s(j.model)} \xB7 P${j.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${j.enabled?s(De(j.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${j.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(De(j.lastTriggeredAtUtc))}`:""}
          </div>
          ${be}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${we}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${j.id}" data-next-enabled="${j.enabled?"false":"true"}">${j.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${j.id}">${G?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${j.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${j.id}">\u5220\u9664</button>
            </div>
          </div>
          ${Fe}
        </div>
      `}).join("");let oe=new Map(P.map(j=>[j.id,j]));o.querySelectorAll("[data-jump-sch-task]").forEach(j=>{j.onclick=()=>{xe("scheduleModal"),n(Number(j.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(j=>{j.onclick=()=>{let te=Number(j.dataset.toggleSch),R=j.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(te,R),k(R?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(G){k(`\u5207\u6362\u5931\u8D25\uFF1A${G.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(j=>{j.onclick=()=>{let te=Number(j.dataset.triggerSch),R=j.textContent||"\u7ACB\u5373\u89E6\u53D1";j.disabled=!0,j.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let G=await e.triggerScheduleNow(te);k(G.message||(G.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(G){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${G.message}`)}finally{j.disabled=!1,j.textContent=R}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(j=>{j.onclick=()=>{let te=Number(j.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(te),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(R){k(`\u6D88\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(j=>{j.onclick=()=>{let te=oe.get(Number(j.dataset.editSch));te&&ce(te)}}),o.querySelectorAll("[data-del-sch]").forEach(j=>{j.onclick=()=>{let te=Number(j.dataset.delSch);(async()=>{try{await e.deleteSchedule(te),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),I===te&&X(),await t()}catch(R){k(`\u5220\u9664\u5931\u8D25\uFF1A${R.message}`)}})()}})};b.onchange=Q,J.onchange=()=>{se(void 0,!0)},m.onchange=()=>{Z={},se(m.value,!1)},x.onchange=()=>{let P=x.value,oe=L?.getValue()||"",j=P==="auto"?Ze(l):P,te=l?.modelsByAdapter?.[j]||[],R=P==="auto"||te.some(G=>G.modelId.toLowerCase()===oe.toLowerCase());z(P,R?oe:te[0]?.modelId||oe)},H.onchange=()=>{H.value&&(f.value=H.value)};let fe=()=>{L?.destroy(),L=null,xe("scheduleModal")};return Ae({id:"scheduleModal",onClose:fe}),document.getElementById("closeScheduleModalBtn").onclick=fe,document.getElementById("resetScheduleFormBtn").onclick=()=>X(),r.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{if(J.value==="Workflow"&&!m.value){k("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let oe=A.value.trim(),j=Number(S.value),te=Number.isFinite(j)&&S.value.trim()!==""?Math.max(0,Math.round(j)):0,R={name:c.value.trim(),enabled:V.checked,scheduleKind:b.value,intervalMinutes:Number(w.value)||60,cronExpression:b.value==="Cron"?f.value.trim():null,taskTitleTemplate:F.value.trim(),taskDescription:N.value.trim(),priority:Number(W.value)||50,executionMode:J.value,workflowId:J.value==="Workflow"?m.value:null,clearWorkflowId:I!==null&&J.value!=="Workflow",autoMerge:p.value==="true",adapterName:x.value,model:L?.getValue()||"pro",verifyPreset:_.value,tagIds:[...g],publishImmediately:T.checked,precheckCommand:oe||null,clearPrecheckCommand:I!==null&&!oe,precheckTimeoutSeconds:te};I!==null?(await e.updateSchedule(I,R),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(R),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),X(),await t()}catch(oe){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${oe.message}`)}})()}),{open(P){l=P,X(),me(),Ce("scheduleModal",{focusSelector:"#schName"})},refresh(P){l=P,i.classList.contains("hidden")||(L?.setState({boardState:P}),he(),me())}}}function Ho(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u53EF\u76F4\u63A5\u542F\u52A8\u3002</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`\u8F93\u5165 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function ya(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),c=document.getElementById("wfLocalLaunchForm"),b=document.getElementById("wfLocalLaunchWfId"),u=document.getElementById("wfLocalLaunchMeta"),y=document.getElementById("wfLocalLaunchInputsHost"),w=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),H=document.getElementById("wfLocalDetailHost"),A=[],S=null,F=null,N=new Map,W=new Map,J=new Map,D=new Map,m=[],h=[],M=0,p=T=>{let l=T.filter(g=>!g.isTerminal).length,I=T.filter(g=>g.waitingApproval||g.status==="WaitingApproval").length;t.onCountsChanged?.(l,I)},$=async T=>{let l=++M,I=T!==void 0?T:b.value;try{m=await Et(e,null)}catch{m=[]}if(l!==M)return;let g=m.filter(C=>(!C.kind||C.kind==="Workflow")&&!C.hasCommandVerify);b.innerHTML=Bt(g,I,"\u2014 \u9009\u62E9\u53EF\u8F7B\u91CF\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41 \u2014"),b.value=I;let L=g.find(C=>C.canonicalRef===I);if(u.textContent=L?.description||"",!I){h=[],y.innerHTML="",y.classList.add("hidden");return}y.classList.remove("hidden"),y.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{h=await Ct(e,I)}catch{h=[]}l===M&&(y.innerHTML=Ho(h))},x=()=>{let T=o.checked?A.filter(l=>!l.isTerminal):A;if(T.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"\u6682\u65E0\u8FDB\u884C\u4E2D\u7684\u8F7B\u91CF\u6D41\u7A0B\uFF08\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u4EC5\u770B\u6D3B\u8DC3\u201D\u67E5\u770B\u5386\u53F2\u8BB0\u5F55\uFF0C\u6216\u70B9\u51FB\u201C+ \u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B\u201D\uFF09\u3002":"\u6682\u65E0 session_local \u8F7B\u91CF\u6D41\u7A0B\u8BB0\u5F55\u3002\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u968F\u65F6\u542F\u52A8\u3002"}</div>`;return}f.innerHTML=T.map(l=>{let I=os(l.status),g=S===l.runId,L=l.waitingApproval||l.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${g?"is-selected":""}${L?" is-approval-item":""}" data-local-run="${s(l.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(l.workflowName||Pt(l.workflowId))}</strong>
            <span class="tag ${I.cls}">${s(I.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(l.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">\u6B65\u6570 ${l.totalStepsExecuted}</span>
            ${l.currentStepId?`<span class="tag tag-plan">\u5F53\u524D: ${s(l.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(De(l.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(l=>{l.onclick=()=>{let I=l.dataset.localRun;I&&_(I)}})},O=()=>{let T=document.getElementById("wfLocalApprovalNote");if(T&&S&&J.set(S,T.value),!F){H.innerHTML='<div class="empty-col" style="padding:20px;">\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u8F7B\u91CF\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4EE5\u67E5\u770B\u6B65\u9AA4\u8FDB\u5EA6\u3001\u63D0\u793A\u8BCD\u6216\u6267\u884C\u4EBA\u5DE5\u5BA1\u6279\u3002</div>';return}let{run:l,executions:I,currentPrompt:g}=F,L=l.waitingApproval||l.status==="WaitingApproval",C=F.pendingApproval||N.get(l.runId)||null,B=W.get(l.runId),Z=D.get(l.workflowId),U=os(l.status),Q="";if(L){let K=C?.approvalNonce||"",pe=C?.prompt||g?.prompt||"\u5DE5\u4F5C\u6D41\u6682\u505C\u5728\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u9636\u6BB5\u8F93\u51FA\u540E\u6279\u51C6\u6216\u9A73\u56DE\u3002",me=J.get(l.runId)||"";Q=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">\u26A0 \u4EBA\u5DE5\u5BA1\u6279\u5173\u5361 (${s(C?.stepId||l.currentStepId||"approval")})</span>
            ${C?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(pe)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="\u586B\u5199\u5BA1\u6279\u5907\u6CE8\u6216\u9A73\u56DE\u539F\u56E0...">${s(me)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${K?"\u5BA1\u6279\u51ED\u8BC1 (approvalNonce) \u5DF2\u5C31\u7EEA":B?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(B)}`:"\u6B63\u5728\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u2026"}
            </span>
            <div class="action-bar">
              ${K?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${K?"":"disabled"}>\u2715 \u9A73\u56DE</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${K?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
            </div>
          </div>
        </div>
      `}let se=new Map(I.map(K=>[K.stepId,K])),he=Z?.preview?.nodes?.length?Z.preview.nodes.map(K=>({id:K.id,label:K.label||K.id,kind:K.kind})):I.reduce((K,pe)=>(K.some(me=>me.id===pe.stepId)||K.push({id:pe.stepId,label:pe.stepId,kind:pe.stepKind}),K),[]),z=he.length>0?`<div class="wf-progress-strip">${he.map((K,pe)=>{let me=se.get(K.id),fe=l.currentStepId===K.id,P=me?.status||"Pending";fe&&L?P="WaitingApproval":fe&&l.status==="Running"&&(!me||me.status==="Pending")&&(P="Running");let oe=rs(P),j=me&&(me.globalAttempt>1||me.loopIteration>0)?`<span class="wf-step-iter">#${me.globalAttempt}${me.loopIteration>0?`/L${me.loopIteration}`:""}</span>`:"";return`
            ${pe>0?'<span class="wf-step-arrow">\u2192</span>':""}
            <div class="wf-step-pill ${oe.cls}${fe?" is-current":""}">
              <span>${oe.icon}</span>
              <span class="wf-step-name">${s(K.label)}</span>
              <span class="wf-step-kind">${s(K.kind)}</span>
              ${j}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6B65\u9AA4\u8282\u70B9\u6570\u636E</div>',X=Object.entries(l.loopDomainIterations||{}).map(([K,pe])=>`<span class="tag tag-wf">\u{1F501} ${s(K)}: ${pe}</span>`).join(" "),ce=I.slice(-15).reverse().map(K=>{let pe=rs(K.status),me=K.error||K.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${pe.cls}">${pe.icon} ${s(K.stepId)}</span>
          <span class="tag">${s(K.stepKind)}</span>
          <span class="tag">${K.loopIteration>0?`\u5FAA\u73AF#${K.loopIteration}`:`\u7B2C${K.globalAttempt}\u6B21`}</span>
          ${K.verdict?`<span class="tag">\u7ED3\u8BBA:${s(K.verdict)}</span>`:""}
          ${K.nextStepId?`<span class="tag">\u2192 ${s(K.nextStepId)}</span>`:""}
          ${me?`<div class="wf-exec-note">${s(me)}</div>`:""}
        </div>
      `}).join("");if(H.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(l.workflowName||l.workflowId)}</strong>
            <span class="tag ${U.cls}">${s(U.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="\u590D\u5236 Run ID">${s(l.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            \u6A21\u677F: <code>${s(l.workflowId)}</code> \xB7 \u6B65\u6570 ${l.totalStepsExecuted}/${F.maxTotalSteps||50}
            ${l.storageDirPath?` \xB7 \u5B58\u50A8: <code class="mono">${s(l.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">\u67E5\u770B\u6A21\u677F\u56FE</button>':""}
          ${l.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">\u53D6\u6D88\u8FD0\u884C</button>'}
        </div>
      </div>

      ${l.lastError?`<div class="banner banner-err">${s(l.lastError)}</div>`:""}
      ${l.outcomeSummary?`<div class="banner banner-info">${s(l.outcomeSummary)}</div>`:""}
      ${Q}

      <div class="section">
        <div class="section-head">
          <h3>\u6B65\u9AA4\u8FDB\u5EA6</h3>
          <div class="wf-loop-domains">${X||'<span class="text-faint">\u65E0\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
        </div>
        ${z}
      </div>

      ${g&&!l.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>\u5F53\u524D\u6B65\u9AA4\u63D0\u793A\u8BCD (${s(g.stepId||"")})</h3>
            ${g.effectiveSessionMode?`<span class="tag">${s(g.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(g.fullPrompt||g.prompt||"\uFF08\u5F53\u524D\u6B65\u9AA4\u4E3A\u670D\u52A1\u7AEF\u81EA\u52A8\u6267\u884C\u6216\u7B49\u5F85\u4E2D\uFF09")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>\u6267\u884C\u5386\u53F2 (${I.length})</h3>
        </div>
        <div class="wf-exec-list">${ce||'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55</div>'}</div>
      </div>
    `,document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{ut(l.runId,"\u5DF2\u590D\u5236 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{V(),t.onOpenLibrary?.(l.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await je(`\u786E\u5B9A\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B ${l.runId} \u5417\uFF1F`,"\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B","\u786E\u8BA4\u53D6\u6D88",!0))try{await e.cancelSessionLocalWorkflow(l.runId,"\u7528\u6237\u5728\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u53D6\u6D88\u8FD0\u884C"),k(`\u5DF2\u53D6\u6D88 ${l.runId}`),await q(l.runId)}catch(pe){k(`\u53D6\u6D88\u5931\u8D25\uFF1A${pe.message}`)}})()}),L){let K=document.getElementById("wfLocalApprovalNote");K&&(K.oninput=()=>J.set(l.runId,K.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{N.delete(l.runId),W.delete(l.runId),_(l.runId)});let pe=async me=>{let fe=F?.pendingApproval?.approvalNonce||N.get(l.runId)?.approvalNonce;if(!fe){k("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)");return}let P=document.getElementById("wfLocalApprovalNote")?.value.trim()||void 0;try{await e.resolveWorkflowApproval(l.runId,{approved:me,approvalNonce:fe,note:P}),J.delete(l.runId),N.delete(l.runId),k(me?"\u5DF2\u6279\u51C6\u8F7B\u91CF\u6D41\u7A0B\u7EE7\u7EED\u6267\u884C":"\u5DF2\u9A73\u56DE\u8F7B\u91CF\u6D41\u7A0B\u5F53\u524D\u6B65\u9AA4"),await q(l.runId)}catch(oe){k(`\u5BA1\u6279\u5931\u8D25\uFF1A${oe.message}`)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{pe(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{pe(!1)})}},_=async T=>{S=T,x();try{let l=await e.getWorkflowRun(T);if(S!==T)return;if(F=l,(l.run.waitingApproval||l.run.status==="WaitingApproval")&&!l.pendingApproval?.approvalNonce)try{let g=await e.getWorkflowApproval(T);S===T&&(N.set(T,g),W.delete(T))}catch(g){W.set(T,g.message)}if(l.run.workflowId&&!D.has(l.run.workflowId))try{let g=await e.validateWorkflow(l.run.workflowId);D.set(l.run.workflowId,g)}catch{}S===T&&O()}catch(l){H.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u8FD0\u884C\u8BE6\u60C5\u5931\u8D25\uFF1A${s(l.message)}</div>`}},q=async T=>{try{A=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],p(A),x();let I=T||(S&&A.some(g=>g.runId===S)?S:null)||A.find(g=>!g.isTerminal)?.runId||A[0]?.runId||null;I?await _(I):(S=null,F=null,O())}catch(l){f.innerHTML=`<div class="banner banner-err">${s(l.message)}</div>`}},V=()=>{xe("sessionLocalModal")};return Ae({id:"sessionLocalModal",onClose:V}),a.onclick=V,i.onclick=()=>{q()},o.onchange=x,r.onclick=()=>{let T=d.classList.contains("hidden");d.classList.toggle("hidden",!T),T&&$()},b.onchange=()=>{$(b.value)},c.addEventListener("submit",T=>{T.preventDefault(),(async()=>{let l=b.value;if(!l){k("\u8BF7\u9009\u62E9\u8981\u542F\u52A8\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let I=Ut(y);for(let g of h)if(g.required&&!(I[g.name]??"").trim()){k(`\u8BF7\u586B\u5199\u5FC5\u586B\u53C2\u6570\uFF1A${g.name}`);return}w.disabled=!0,w.textContent="\u542F\u52A8\u4E2D\u2026";try{let L=(await e.startSessionLocalWorkflow({workflowId:l,inputs:Object.keys(I).length>0?I:void 0})).run?.runId;d.classList.add("hidden"),k(L?`\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B ${L}`:"\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B"),await q(L)}catch(g){k(`\u542F\u52A8\u5931\u8D25\uFF1A${g.message}`)}finally{w.disabled=!1,w.textContent="\u542F\u52A8 wfl_* \u8FD0\u884C"}})()}),{async open(T){Ce("sessionLocalModal"),T?(d.classList.remove("hidden"),await $(T)):d.classList.add("hidden"),await q()},async refreshBadge(){try{let T=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});p(T.runs||[])}catch{}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await q()},close:V}}var Wo=600,Do=18e4,Kt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Fo=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function ot(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function zn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function No(e){return e==null||!Number.isFinite(e)||e<=0?"":`${zn(e)}/s`}function Oo(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=zn(e.downloadedBytes),i=e.totalBytes?` / ${zn(e.totalBytes)}`:"",o=No(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function ba(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,d=!1,c=!1,b=!1,u=null,y=!1,w=null,f=!1,H=null,A=null,S,F=!1,N=!1,W=()=>{xe("updateModal")};Ae({id:"updateModal",onClose:W}),a.onclick=W;let J=(l,I)=>{f===l&&!I||(f=l,l&&H===null?H=Date.now():l||(H=null),t.onReconnectingChange(l,I))},D=()=>{S!==void 0&&(window.clearTimeout(S),S=void 0)},m=()=>{D(),S=window.setTimeout(()=>{p()},Wo)},h=l=>{i=l,u=null,t.onStatusLoaded?.(l)},M=l=>{if(D(),y=!1,w=null,A=null,J(!1),h(l),T(),l.lastResult?.rolledBack){let g=l.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(l.lastResult.fromVersion)}`;k(g,{isError:!0,durationMs:12e3});return}let I=ot(l.lastResult?.toVersion||l.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),k(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${I}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(l),k(`\u5DF2\u66F4\u65B0\u81F3 ${I}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function p(){if(!F){F=!0;try{let l=await e.getUpdateStatus();if(y&&w&&l.bootId&&l.bootId!==w){M(l);return}if(h(l),l.state==="Switching"){y=!0,w||(w=l.bootId),J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),T(),m();return}if(Kt.has(l.state)){T(),m();return}D();let I=y;y=!1,w=null,J(!1),T(),I&&l.state==="Failed"&&l.errorMessage&&k(`\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0})}catch{if(y||f||i?.state==="Switching"){if(f||J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(H?Date.now()-H:0)>=Do){D(),y=!1,J(!1),A="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",T(),k(A,{isError:!0});return}T(),m()}else D()}finally{F=!1}}}function $(){D(),m()}async function x(){o=!0,u=null,Tt("updateModal")&&T();try{let l=await e.getUpdateStatus();return h(l),Kt.has(l.state)&&(l.state!=="Checking"&&(y=!0,w||(w=l.bootId)),l.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),l}catch(l){return u=l.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,Tt("updateModal")&&T()}}async function O(){if(!(r||y||f)){r=!0,A=null,u=null,T();try{let l=await e.checkForUpdates();h(l),l.state==="Failed"&&l.errorMessage?k(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?k(`\u53D1\u73B0\u65B0\u7248\u672C ${ot(l.lastCheck.latestVersion)}`):k("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(l){let I=l.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=I,k(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${I}`,{isError:!0})}finally{r=!1,T()}}}async function _(){if(!i||!i.lastCheck?.canApply||y||f)return;let l=i.activeMergeCount>0||i.activeTestCount>0;if(!(b&&l&&!await je(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){w=i.bootId,y=!0,A=null,u=null,T();try{let I=await e.applyUpdate(b);if(h(I),I.bootId&&w&&I.bootId!==w){M(I);return}I.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Kt.has(I.state)?(T(),$()):(y=!1,w=null,T(),I.state==="Failed"&&I.errorMessage&&k(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${I.errorMessage}`,{isError:!0}))}catch(I){let g=I.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";y=!1,w=null,u=g,T(),k(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${g}`,{isError:!0})}}}async function q(){if(!d){d=!0,T();try{let l=await e.cancelUpdate();h(l),Kt.has(l.state)||(D(),y=!1,w=null,J(!1)),k("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(l){k(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{d=!1,T()}}}async function V(){if(!c){c=!0,T();try{let l=await e.dismissUpdateResult();h(l)}catch(l){k(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{c=!1,T()}}}function T(){if(!Tt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let R=n.querySelector("#updateRetryLoadBtn");R&&(R.onclick=()=>{x()});return}let l=i,I=l.installMode==="ReleaseBundle",g=I?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',L=It(l.currentCommit),C=r||f||Kt.has(l.state),B=f||Kt.has(l.state),Z=!f&&Fo.has(l.state),U=I?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${C?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(l.gitBranch||"\u672A\u77E5\u5206\u652F")}${l.gitUpstream?` \u2192 ${s(l.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,Q="";if(l.lastResult){let R=l.lastResult,ve=R.rolledBack||!R.succeeded?"banner-err":"banner-ok",we=R.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(R.fromVersion)}`:R.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${ot(R.fromVersion)} \u2192 ${ot(R.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${ot(R.fromVersion)} \u2192 ${ot(R.toVersion)}\uFF09`;Q=`
        <div class="banner ${ve} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(we)}</strong></div>
            ${R.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(R.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(De(R.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let se=A||u||(l.state==="Failed"?l.errorMessage:null),he=se?`<div class="banner banner-err">${s(se)}</div>`:"",z="";if(B){let R=Oo(l,f),G=R.percent!==null?`${Math.max(2,Math.min(100,R.percent))}%`:"100%",ve=f||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",we=f||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",be=f||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${l.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";z=`
        <div class="${we}">
          <div class="test-progress-head">
            <span><strong>${s(R.title)}</strong></span>
            <span class="test-progress-meta">${s(R.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ve}" style="width:${G};"></span>
          </div>
          ${be}
          ${Z?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let re="",X=l.lastCheck;if(X&&!f&&l.state!=="Switching")if(!X.hasUpdate)re=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(ot(X.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(De(X.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let R=[];X.assetSizeBytes&&R.push(`<span class="tag">\u5305\u4F53\u79EF ${s(zn(X.assetSizeBytes))}</span>`),X.latestCommit&&R.push(`<span class="tag mono">${s(It(X.latestCommit))}</span>`),!I&&X.behindCount>0&&R.push(`<span class="tag tag-hash">\u843D\u540E ${X.behindCount} \u63D0\u4EA4</span>`),!I&&X.aheadCount>0&&R.push(`<span class="tag tag-warn">\u9886\u5148 ${X.aheadCount} \u63D0\u4EA4</span>`),!I&&X.dirtyFileCount>0&&R.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${X.dirtyFileCount} \u9879</span>`),X.publishedAtUtc&&R.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(De(X.publishedAtUtc))}</span>`);let G=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${l.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${l.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",ve=X.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(X.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,we=X.canApply&&!B?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${b?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";re=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(De(X.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(ot(X.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(ot(X.latestVersion))}</strong>
              ${R.join("")}
            </div>
            ${X.releaseNotes?`<pre class="update-notes-pre">${s(X.releaseNotes)}</pre>`:""}
            ${G}
            ${ve}
            ${we}
          </div>
        `}else!X&&!B&&(re=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let ce=!!(X?.hasUpdate&&X?.canApply&&!C),K=!!X?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(ot(l.currentVersion))}</span>
            ${L?`<span class="tag mono" title="${s(l.currentCommit)}">${s(L)}</span>`:""}
            ${g}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(De(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(l.installDirectory)}</div>`:""}
        ${U}
      </div>

      ${Q}
      ${he}
      ${z}
      ${re}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${C?"disabled":""}>
          ${ie("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${K?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ce?"":"disabled"}>
              ${ie("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let pe=n.querySelector("#updateEditFeedBtn");pe&&(pe.onclick=()=>{W(),t.onOpenUpdateFeedSettings()});let me=n.querySelector("#updateDismissResultBtn");me&&(me.onclick=()=>{V()});let fe=n.querySelector("#updateCancelBtn");fe&&(fe.onclick=()=>{q()});let P=n.querySelector("#updateForceDuringMergeCb");P&&(P.onchange=()=>{b=P.checked});let oe=n.querySelector("#updateCheckBtn");oe&&(oe.onclick=()=>{O()});let j=n.querySelector("#updateApplyBtn");j&&(j.onclick=()=>{_()});let te=n.querySelector("#updateCloseFootBtn");te&&(te.onclick=W)}return{open(){Ce("updateModal"),T(),x()},close:W,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(h(l),Kt.has(l.state)&&(l.state!=="Checking"&&(y=!0,w=l.bootId),l.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),!N&&l.lastResult){N=!0;let I=l.lastResult;I.rolledBack?k(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(I.fromVersion)}${I.message?`\uFF1A${I.message}`:""}`,{isError:!0,durationMs:12e3}):I.succeeded?k(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${ot(I.toVersion)}`,{durationMs:6e3}):k(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${I.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var Uo=600,ka=6e4;function qo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),d=i%24;return d>0?`${r} \u5929 ${d} \u5C0F\u65F6`:`${r} \u5929`}function wa(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,d=null,c="normal",b=null,u=null,y=null,w,f=!1,H=()=>{xe("systemModal")};Ae({id:"systemModal",onClose:H}),a.onclick=H;let A=()=>{w!==void 0&&(window.clearTimeout(w),w=void 0)},S=(p,$)=>{c=p,t.onLifecycleModeChange(p,$)},F=()=>{A(),w=window.setTimeout(()=>{N()},Uo)};async function N(){if(!(f||c!=="restarting")){f=!0;try{let p=await e.getSystemStatus();if(b&&p.bootId&&p.bootId!==b){A(),i=p,r=null,y=null,b=null,u=null,d=null,S("normal"),e.resumeAutoSync(),Tt("systemModal")&&M(),k(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=ka){A(),y="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",S("normal"),Tt("systemModal")&&M(),k(y,{isError:!0});return}F()}catch{if((u?Date.now()-u:0)>=ka){A(),y="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",S("normal"),Tt("systemModal")&&M(),k(y,{isError:!0});return}F()}finally{f=!1}}}async function W(){if(c!=="restarting"){o=!0,r=null,Tt("systemModal")&&M();try{i=await e.getSystemStatus(),r=null,y=null,c==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(p){r=p.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,Tt("systemModal")&&M()}}}function J(p){if(!p)return"";let $=[];return p.runningTaskCount>0&&$.push(`${p.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),p.activeMergeCount>0&&$.push(`${p.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),p.activeTestCount>0&&$.push(`${p.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),$.join("\u3001")}async function D(){if(d||c==="restarting")return;let p=J(i),$=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await je($,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){d="restart",r=null,y=null,b=i?.bootId||null,M();try{let O=await e.restartSystem();!b&&O.bootId&&(b=O.bootId),d=null,u=Date.now(),S("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),M(),F()}catch(O){d=null;let _=O.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=_,M(),k(`\u91CD\u542F\u5931\u8D25\uFF1A${_}`,{isError:!0})}}}async function m(){if(d||c==="restarting")return;let p=J(i),$=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await je($,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){d="shutdown",r=null,y=null,M();try{await e.shutdownSystem(),d=null,A(),e.stopAutoSync(),S("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),M(),k("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(O){d=null;let _=O.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=_,M(),k(`\u5173\u95ED\u5931\u8D25\uFF1A${_}`,{isError:!0})}}}async function h(){if(!o){o=!0,r=null,M();try{let p=await e.getSystemStatus();i=p,S("normal"),e.resumeAutoSync(),k(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted()}catch(p){r=p.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",k("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,Tt("systemModal")&&M()}}}function M(){let p=i,$=c==="restarting",x=c==="stopped",O=!!p?.isUpdating,_=$||x||O||d!==null,q=p?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(ot(p.version))}</span>
              <span class="tag">${p.isDaemon?"\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B":"\u524D\u53F0\u8FD0\u884C"}</span>
              <span class="tag">${p.installMode==="ReleaseBundle"?"\u81EA\u5305\u542B\u53D1\u884C\u5305":"\u6E90\u7801\u6A21\u5F0F"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${p.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">\u76D1\u542C\u5730\u5740</span>
              <span class="mono">${s(p.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u8FD0\u884C\u65F6\u957F</span>
              <span title="\u542F\u52A8\u4E8E ${s(De(p.startedAtUtc))}">${s(qo(p.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u52A0\u8F7D\u4ED3\u5E93</span>
              <span>${p.loadedRepositoryCount} \u4E2A</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u6D3B\u8DC3\u8D1F\u8F7D</span>
              <span>${p.runningTaskCount} \u5DE5\u5355 \xB7 ${p.activeMergeCount} \u5408\u5E76 \xB7 ${p.activeTestCount} \u6D4B\u8BD5</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",V="";if($)V=`
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <span><strong>\u6B63\u5728\u91CD\u542F AgentBoard \u670D\u52A1\u5E76\u7B49\u5F85\u81EA\u52A8\u91CD\u8FDE...</strong></span>
            <span class="test-progress-meta">\u91CD\u542F\u4E2D</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="test-progress-fill is-merge" style="width:100%;"></span>
          </div>
          <div class="text-muted" style="font-size:11.5px;">\u65E7\u8FDB\u7A0B\u4F18\u96C5\u505C\u673A\u540E\u5C06\u81EA\u52A8\u62C9\u8D77\u65B0\u5B9E\u4F8B\uFF0C\u9884\u8BA1 2~10 \u79D2\u6062\u590D\u8FDE\u63A5\u3002</div>
        </div>
      `;else if(x)V=`
        <div class="banner banner-warn system-stopped-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED</strong></div>
            <div style="margin-top:3px;font-size:11.5px;line-height:1.45;">
              \u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002\u5982\u9700\u6062\u590D\u4F7F\u7528\uFF0C\u8BF7\u624B\u52A8\u91CD\u65B0\u542F\u52A8\u670D\u52A1\uFF08\u6216\u91CD\u65B0\u89E6\u53D1\u5BA2\u6237\u7AEF\u81EA\u52A8\u542F\u52A8\uFF09\u540E\u70B9\u51FB\u53F3\u4FA7\u300C\u91CD\u65B0\u8FDE\u63A5\u300D\u3002
            </div>
          </div>
          <button type="button" id="systemReconnectBtn" class="btn btn-primary btn-xs" ${o?"disabled":""}>
            ${o?"\u8FDE\u63A5\u4E2D...":"\u91CD\u65B0\u8FDE\u63A5"}
          </button>
        </div>
      `;else if(O)V=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let B=J(p);B&&(V=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(B)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let T=y||r,l=T?`<div class="banner banner-err">${s(T)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${q}
        ${V}
        ${l}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ie("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${_?"disabled":""}>
              ${ie("refresh",13)}<span>${d==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ie("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${_?"disabled":""}>
              ${ie("power",13)}<span>${d==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${x?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||$?"disabled":""}>
              ${ie("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let I=n.querySelector("#systemRestartBtn");I&&(I.onclick=()=>{D()});let g=n.querySelector("#systemShutdownBtn");g&&(g.onclick=()=>{m()});let L=n.querySelector("#systemRefreshBtn");L&&(L.onclick=()=>{W()});let C=n.querySelector("#systemReconnectBtn");C&&(C.onclick=()=>{h()})}return{open(){Ce("systemModal"),M(),c!=="restarting"&&c!=="stopped"&&W()},reconnect(){return h()},getMode(){return c}}}var Gt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function $a(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Ta(e,t={}){let n=$a(t.initialColor||Gt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${ie("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${Gt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),d=(c,b)=>{n=$a(c,n),a.value=n,o.value=n,i.style.background=n;for(let u of r)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);b&&t.onChange?.(n)};a.addEventListener("input",()=>{d(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&d(c,!0)}),o.addEventListener("blur",()=>{d(o.value,!0)});for(let c of r)c.onclick=()=>{d(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>d(c,!1)}}function Sa(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),d=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),b=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),y=document.getElementById("tagDefaultPreset"),w=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),H=document.getElementById("tagWorkflowMeta"),A=document.getElementById("tagWorkflowInputsHost"),S=document.getElementById("tagPromptHint"),F=document.getElementById("tagSortOrder"),N=document.getElementById("tagDeletePolicy"),W=Ta(c,{initialColor:Gt[0]}),J=null,D=null,m=null,h=[],M=[],p={},$=0,x=async(l=!0,I)=>{let g=++$;p=l?{...p,...Ut(A)}:{};let L=I!==void 0?I||"":f.value;L&&!Array.from(f.options).some(B=>B.value===L)&&(f.innerHTML=`<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option><option value="${s(L)}">${s(L)}</option>`,f.value=L);try{h=await Et(e,J?.activeRepositoryId)}catch{h=[]}if(g!==$)return;f.innerHTML=Bt(h,L,"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09"),f.value=L;let C=h.find(B=>B.canonicalRef===L);if(H.textContent=C?[C.description,C.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!L){M=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{M=await Ct(e,L)}catch{M=[]}g===$&&(A.innerHTML=Ot(M,p,!1,"tag"))},O=(l,I="")=>{if(!J)return;let g=St(J.snapshot.tags||[]);d.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...g.filter(B=>B.tag.id!==l).map(B=>`<option value="${B.tag.id}">${"\u3000".repeat(B.depth)}${s(B.tag.name)}</option>`)].join("");let L=Ze(J);m?m.setState({boardState:J,adapterName:L,value:I,includeTierOptions:!0}):m=gt(u,{transport:e,boardState:J,adapterName:L,value:I,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let C=[...new Set(["default",...J.config.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...C.map(B=>`<option value="${s(B)}">${B==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":B==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(B)}</option>`)].join("")},_=(l=null)=>{D=null,o.textContent=l?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${l}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),W.setValue(Gt[0]),F.value="0",w.value="",p={},f.innerHTML='<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',f.value="",O(null,""),d.value=l?String(l):"",x(!1,"")},q=l=>{D=l.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${l.id}\uFF1A${l.name}`,O(l.id,l.defaultModel||""),r.value=l.name,d.value=l.parentId?String(l.parentId):"",W.setValue(l.color||Gt[0]),b.value=l.description||"",y.value=l.defaultVerifyPreset||"",w.value=l.defaultRequireWalkthrough===!0?"true":l.defaultRequireWalkthrough===!1?"false":"",p={},S.value=l.promptHint||"",F.value=String(l.sortOrder||0),x(!1,l.defaultWorkflowId||"")},V=()=>{if(!J)return;let l=St(J.snapshot.tags||[]);if(l.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=l.map(({tag:g,depth:L})=>`
      <div class="tag-tree-row" style="padding-left:${L*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(g.color)};"></span>
          <strong>${s(g.name)}</strong>
          ${g.defaultModel?`<span class="tag">${s(g.defaultModel)}</span>`:""}
          ${g.defaultVerifyPreset?`<span class="tag">${s(g.defaultVerifyPreset)}</span>`:""}
          ${g.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Pt(g.defaultWorkflowId))}</span>`:""}
          ${g.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':g.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${g.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${g.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${g.id}">\u5220</button>
        </div>
      </div>
    `).join("");let I=new Map((J.snapshot.tags||[]).map(g=>[g.id,g]));a.querySelectorAll("[data-add-child]").forEach(g=>{g.onclick=()=>_(Number(g.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(g=>{g.onclick=()=>{let L=I.get(Number(g.dataset.editTag));L&&q(L)}}),a.querySelectorAll("[data-del-tag]").forEach(g=>{g.onclick=()=>{let L=Number(g.dataset.delTag);(async()=>{try{await e.deleteTag(L,N.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),D===L&&_(),await t()}catch(C){k(`\u5220\u9664\u5931\u8D25\uFF1A${C.message}`)}})()}})},T=()=>{m?.destroy(),m=null,xe("tagModal")};return Ae({id:"tagModal",onClose:T}),document.getElementById("closeTagModalBtn").onclick=T,document.getElementById("resetTagFormBtn").onclick=()=>_(),f.onchange=()=>{p={},x(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let l=await e.seedDefaultTags();k(l.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${l.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(l){k(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${l.message}`)}})()},i.addEventListener("submit",l=>{l.preventDefault(),(async()=>{try{let I=d.value?Number(d.value):null,g={name:r.value.trim(),color:W.getValue()||Gt[0],description:b.value.trim(),sortOrder:Number(F.value)||0},L=m?.getValue()||"";D!==null?(I!==null?g.parentId=I:g.clearParentId=!0,L?g.defaultModel=L:g.clearDefaultModel=!0,y.value?g.defaultVerifyPreset=y.value:g.clearDefaultVerifyPreset=!0,w.value==="true"?g.defaultRequireWalkthrough=!0:w.value==="false"?g.defaultRequireWalkthrough=!1:g.clearDefaultRequireWalkthrough=!0,f.value?g.defaultWorkflowId=f.value:g.clearDefaultWorkflowId=!0,S.value.trim()?g.promptHint=S.value.trim():g.clearPromptHint=!0,await e.updateTag(D,g),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(I!==null&&(g.parentId=I),L&&(g.defaultModel=L),y.value&&(g.defaultVerifyPreset=y.value),w.value==="true"?g.defaultRequireWalkthrough=!0:w.value==="false"&&(g.defaultRequireWalkthrough=!1),f.value&&(g.defaultWorkflowId=f.value),S.value.trim()&&(g.promptHint=S.value.trim()),await e.createTag(g),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),_(),await t()}catch(I){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${I.message}`)}})()}),{open(l){J=l,_(),V(),Ce("tagModal",{focusSelector:"#tagName"})},refresh(l){J=l,n.classList.contains("hidden")||(m?.setState({boardState:l}),V())}}}function Ma(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),d=document.getElementById("inDesc"),c=document.getElementById("inPriority"),b=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),y=document.getElementById("taskWorkflowWrap"),w=document.getElementById("inWorkflowId"),f=document.getElementById("inWorkflowMeta"),H=document.getElementById("inWorkflowInputsHost"),A=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),F=document.getElementById("taskTierShortcutHost"),N=document.getElementById("inAdapter"),W=document.getElementById("inModelSelectorHost"),J=document.getElementById("inPreset"),D=document.getElementById("inRequireWalkthrough"),m=document.getElementById("publishFieldWrap"),h=document.getElementById("inPublish"),M=document.getElementById("tagPicker"),p=document.getElementById("depSearchInput"),$=document.getElementById("depShowDone"),x=document.getElementById("depSelectedChips"),O=document.getElementById("depPicker"),_=document.getElementById("submitTaskBtn"),q=document.getElementById("taskAddImgBtn"),V=document.getElementById("taskAddFileBtn"),T=document.getElementById("taskAttImageInput"),l=document.getElementById("taskAttFileInput"),I=document.getElementById("taskAttDropZone"),g=document.getElementById("taskAttEmptyHint"),L=document.getElementById("taskAttList"),C=null,B=null,Z=new Set,U=new Set,Q=[],se=new Set,he=0,z=!1,re=!1,X=!1,ce=!1,K=!1,pe=null,me=!0,fe="",P=null,oe=[],j=[],te={},R=0;D.onchange=()=>{X=!0};let G=()=>!!B?.workflowRunId,ve=async(le=!0,ee)=>{let ke=b.value==="Workflow",Me=G();if(u.classList.toggle("hidden",!Me),b.disabled=Me,w.disabled=Me,y.classList.toggle("hidden",!ke),!ke){f.textContent="",H.classList.add("hidden"),H.innerHTML="";return}let Ne=++R;te=le?{...te,...Ut(H)}:{};let Pe=ee!==void 0?ee||"":w.value||B?.workflowId||"";Pe&&!Array.from(w.options).some($e=>$e.value===Pe)&&(w.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Pe)}">${s(Pe)}</option>`,w.value=Pe);try{oe=await Et(e,C?.activeRepositoryId)}catch{oe=[]}if(Ne!==R)return;w.innerHTML=Bt(oe,Pe),w.value=Pe;let ue=oe.find($e=>$e.canonicalRef===Pe);if(f.textContent=ue?[ue.description,ue.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):Pe?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!Pe){j=[],H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{j=await Ct(e,Pe)}catch{j=[]}Ne===R&&(H.innerHTML=Ot(j,te,Me,"task"))},we=()=>{nn(F,C,{adapterName:N.value,model:pe||P?.getValue()||""},{onSelectTier:(ee,ke)=>{if(z=!0,me=!1,pe=ee,ke.isConfigured){if(C?.adapters?.some(Me=>Me.name.toLowerCase()===ke.adapterName.toLowerCase())){let Me=C.adapters.find(Ne=>Ne.name.toLowerCase()===ke.adapterName.toLowerCase()).name;N.value=Me}Qe(N.value,ke.model)}else Qe(N.value,ee),k(`${ee.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);we()},onOpenTierConfig:n?()=>{n()}:void 0});let le=F.querySelector(".tier-shortcut-bar");if(le&&C){let ee=Ze(C),ke=C.config?.defaultModel||"pro",Me=document.createElement("button");Me.type="button",Me.className=`btn btn-xs${me?" btn-primary":""}`,Me.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${ee} / ${ke}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,Me.textContent=me?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Me.onclick=()=>{z=!0,me=!0,pe=null,N.value=ee,Qe(ee,ke)},le.appendChild(Me)}},be=()=>JSON.stringify({title:r.value,desc:d.value,priority:c.value,mode:b.value,workflowId:w.value,autoMerge:A.value,parent:S.value,adapter:N.value,model:P?.getValue()||"",preset:J.value,walkthrough:D.checked,publish:h.checked,deps:[...Z].sort((le,ee)=>le-ee),tags:[...U].sort((le,ee)=>le-ee),attIds:Q.map(le=>le.id)}),Fe=()=>a.classList.contains("hidden")?!1:he>0||se.size>0?!0:be()!==fe,Le=()=>{g.classList.toggle("hidden",Q.length>0||he>0);let le=he>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${he} \u4E2A\u9644\u4EF6...</span>`:"";L.innerHTML=Rn(Q,e)+le,an(L,Q,e,{onRemovePending:async ee=>{Q=Q.filter(ke=>ke.id!==ee.id),Le(),se.has(ee.id)&&(se.delete(ee.id),await e.deleteAttachment(ee.id).catch(()=>{}))}})},qe=async le=>{if(le.length!==0){he+=le.length,Le();try{let ee=await wn(le,e,{maxCount:50,currentCount:Q.length});for(let ke of ee)Q.push(ke),se.add(ke.id);ee.length>0&&k(`\u5DF2\u6DFB\u52A0 ${ee.length} \u4E2A\u9644\u4EF6`)}catch(ee){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${ee.message}`)}finally{he=Math.max(0,he-le.length),Le()}}};q.onclick=()=>{T.value="",T.click()},V.onclick=()=>{l.value="",l.click()},T.onchange=()=>{let le=T.files?Array.from(T.files):[];le.length>0&&qe(le)},l.onchange=()=>{let le=l.files?Array.from(l.files):[];le.length>0&&qe(le)},qt(I,le=>{qe(le)}),qt(d,le=>{qe(le)}),d.addEventListener("paste",le=>{let ee=sn(le.clipboardData);ee.length>0&&(le.preventDefault(),qe(ee))});let Qe=(le,ee)=>{if(!C)return;let ke=C.modelsByAdapter?.[le]||[],Me=ee||ke[0]?.modelId||"";P?P.setState({boardState:C,adapterName:le,value:Me}):P=gt(W,{transport:e,boardState:C,adapterName:le,value:Me,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{z=!0,me=!1,pe=null,we()}}),we()},mt=()=>{if(!C)return;let le=St(C.snapshot.tags||[]);if(le.length===0){M.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}M.innerHTML=le.map(({tag:ee,depth:ke})=>{let Me=U.has(ee.id)?"checked":"",Ne=[ee.defaultModel?`\u6A21\u578B:${ee.defaultModel}`:"",ee.defaultVerifyPreset?`\u9A8C\u8BC1:${ee.defaultVerifyPreset}`:"",ee.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${ee.defaultWorkflowId}`:"",ee.defaultRequireWalkthrough===!0?"\u9700WT":ee.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ke*14+4}px;">
          <input type="checkbox" value="${ee.id}" ${Me} />
          <span class="color-dot" style="background:${s(ee.color)};"></span>
          <span>${s(ee.name)}</span>
          ${Ne?`<span class="task-id">(${s(Ne)})</span>`:""}
        </label>
      `}).join(""),M.querySelectorAll('input[type="checkbox"]').forEach(ee=>{ee.onchange=()=>{let ke=Number(ee.value);ee.checked?U.add(ke):U.delete(ke),!B&&C&&ft(C.snapshot.tags)}})},ft=le=>{let ee=new Map(le.map(Pe=>[Pe.id,Pe])),ke=null,Me=null,Ne=null,Ue=null;for(let Pe of U){let ue=Pe,$e=new Set;for(;ue&&!$e.has(ue);){$e.add(ue);let Be=ee.get(ue);if(!Be)break;!ke&&Be.defaultModel&&(ke=Be.defaultModel),!Me&&Be.defaultVerifyPreset&&(Me=Be.defaultVerifyPreset),!Ue&&Be.defaultWorkflowId&&(Ue=Be.defaultWorkflowId),Ne===null&&typeof Be.defaultRequireWalkthrough=="boolean"&&(Ne=Be.defaultRequireWalkthrough),ue=Be.parentId}}if(!z&&ke){let Pe=bn(ke);if(Pe&&C){me=!1,pe=Pe;let ue=yn(C,Pe);if(ue.isConfigured){let $e=C.adapters.find(Be=>Be.name.toLowerCase()===ue.adapterName.toLowerCase());$e&&(N.value=$e.name),Qe(N.value,ue.model)}else Qe(N.value,ke)}else me=!1,pe=null,Qe(N.value,ke)}else if(!z&&!ke&&C){me=!0,pe=null;let Pe=Ze(C);N.value=Pe,Qe(Pe,C.config?.defaultModel||"pro")}if(!re&&Me&&(J.value=Me),!X){let Pe=!!S.value;D.checked=Pe?!1:Ne!==null?Ne:!!C?.config?.requireWalkthroughByDefault}!ce&&!K&&(Ue?(b.value="Workflow",ve(!1,Ue)):b.value==="Workflow"&&(b.value="AutoImplement",w.value="",ve(!1,"")))},ge=()=>{if(!C)return;let le=C.snapshot.tasks,ee=new Map((C.snapshot.tags||[]).map(ue=>[ue.id,ue])),ke=new Map(le.map(ue=>[ue.id,ue])),Me=p.value.trim().toLowerCase(),Ne=$.checked,Ue=B?.id??-1;Z.size===0?x.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(x.innerHTML=[...Z].map(ue=>{let $e=ke.get(ue),Be=$e?`#${$e.id} ${$e.title}`:`#${ue}`;return`<span class="chip">#${ue} ${s($e?$e.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${ue}" title="${s(Be)}">\xD7</button></span>`}).join(""),x.querySelectorAll("[data-remove-dep]").forEach(ue=>{ue.onclick=()=>{Z.delete(Number(ue.dataset.removeDep)),ge()}}));let Pe=le.filter(ue=>!ue.isArchived&&ue.id!==Ue&&ue.status!=="Cancelled").filter(ue=>Ne||ue.status!=="Done"||Z.has(ue.id)).filter(ue=>{if(!Me)return!0;let $e=Me.startsWith("#")?Me.slice(1):Me,Be=(ue.tagIds||[]).map(yt=>ee.get(yt)?.name||"").join(" ").toLowerCase();return String(ue.id).includes($e)||ue.title.toLowerCase().includes(Me)||(Xe[ue.status]||ue.status).toLowerCase().includes(Me)||Be.includes(Me)}).sort((ue,$e)=>{let Be=ue.status==="Done"?1:0,yt=$e.status==="Done"?1:0;return Be!==yt?Be-yt:$e.id-ue.id});O.innerHTML=Pe.length>0?Pe.slice(0,80).map(ue=>{let $e=Z.has(ue.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${ue.id}" ${$e} />
              <span class="status-badge st-${s(ue.status)}">${s(Xe[ue.status]||ue.status)}</span>
              <span class="task-key task-key-sm">#${ue.id}</span>
              <span class="picker-text">${s(ue.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',O.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let $e=Number(ue.value);ue.checked?Z.add($e):Z.delete($e),ge()}})};N.onchange=()=>{z=!0,me=!1,pe=null;let le=N.value,ee=P?.getValue()||"",ke=C?.modelsByAdapter?.[le]||[],Me=ke.some(Ne=>Ne.modelId.toLowerCase()===ee.toLowerCase());Qe(le,Me?ee:ke[0]?.modelId||ee)},J.onchange=()=>{re=!0},b.onchange=()=>{ce=!0,ve(!0)},w.onchange=()=>{K=!0,te={},ve(!1,w.value)},S.onchange=()=>{!B&&C&&ft(C.snapshot.tags)},p.oninput=ge,$.onchange=ge;let Re=(le,ee,ke,Me,Ne,Ue)=>{C=le,N.innerHTML=le.adapters.map($e=>`<option value="${s($e.name)}">${s($e.displayName||$e.name)} (${$e.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),N.value=Me;let Pe=[...new Set(["default",...le.config.verifyPresets||[],"skip"])];J.innerHTML=Pe.map($e=>`<option value="${s($e)}">${$e==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":$e==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s($e)}</option>`).join(""),J.value=Pe.includes(Ue)?Ue:"default";let ue=le.snapshot.tasks.filter($e=>!$e.isArchived&&$e.id!==ee&&$e.status!=="Cancelled");S.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...ue.map($e=>`<option value="${$e.id}">#${$e.id} [${s(Xe[$e.status]||$e.status)}] ${s($e.title)}</option>`)].join(""),S.value=ke?String(ke):"",Qe(Me,Ne),p.value="",$.checked=!1,mt(),ge()},Oe=(le,ee=null,ke)=>{B=null,z=!1,re=!1,X=!1,ce=!1,K=!1,me=!0,pe=null,Z=new Set,U=new Set,Q=[],se=new Set,he=0,j=[],te={},i.textContent=ee?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${ee}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",_.textContent="\u521B\u5EFA\u5DE5\u5355",m.classList.remove("hidden"),o.reset(),c.value="50",b.value="AutoImplement",b.disabled=!1,w.disabled=!1,w.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',w.value="",A.value=le.config.autoMergeByDefault?"true":"false",D.checked=ee?!1:!!le.config.requireWalkthroughByDefault,h.checked=!0,Re(le,null,ee,Ze(le),le.config.defaultModel||"pro","default"),ve(!1,""),Le(),ke?.title&&(r.value=ke.title),ke?.description&&(d.value=ke.description),fe=be(),Ce("taskModal",{focusSelector:"#inTitle"})},Ke=(le,ee,ke)=>{if(B=ee,z=!1,re=!0,X=!0,ce=!0,K=!!ee.workflowId,j=[],te={},me=ee.modelSource==="default",pe=ee.modelSource?.startsWith("tier:")?bn(ee.modelSource.slice(5)):null,Z=new Set(ee.dependencyIds||[]),U=new Set(ee.tagIds||[]),Q=ke?[...ke]:[],se=new Set,he=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${ee.id}`,_.textContent="\u4FDD\u5B58\u4FEE\u6539",m.classList.add("hidden"),r.value=ee.title,d.value=ee.description,c.value=String(ee.priority),!Array.from(b.options).some(Ue=>Ue.value===ee.executionMode)&&ee.executionMode){let Ue=document.createElement("option");Ue.value=ee.executionMode,Ue.textContent=ee.executionMode,Ue.hidden=!0,b.appendChild(Ue)}b.value=ee.executionMode||"AutoImplement";let Ne=ee.workflowId||"";if(w.innerHTML=Ne?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Ne)}">${s(Ne)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',w.value=Ne,A.value=ee.autoMerge?"true":"false",D.checked=!!ee.requireWalkthrough,Re(le,ee.id,ee.parentTaskId??null,ee.adapterName,ee.model,ee.verifyPreset),ve(!1,Ne),Le(),fe=be(),Ce("taskModal",{focusSelector:"#inTitle"}),!ke){let Ue=ee.id;e.getTask(Ue).then(Pe=>{if(B?.id===Ue&&Pe.detail.attachments){let ue=Q.filter($e=>se.has($e.id));Q=[...Pe.detail.attachments,...ue],Le(),fe=be()}}).catch(()=>{})}},Je=()=>{let le=[...se];se.clear();for(let ee of le)e.deleteAttachment(ee).catch(()=>{})},ze=()=>{Je(),P?.destroy(),P=null,xe("taskModal"),B=null,Q=[]};return Ae({id:"taskModal",onClose:ze,hasUnsavedChanges:Fe,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ze,document.getElementById("cancelTaskModalBtn").onclick=ze,o.addEventListener("submit",le=>{le.preventDefault(),(async()=>{try{let ee=N.value,ke=P?.getValue()||"",Me=!!P?.isCustomValue(),Ne=!!P?.shouldSaveCustom();if(!ke){k("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(Me&&Ne&&await e.saveModel(ee,ke,ke,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),he>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Ue=S.value,Pe=Ue?Number(Ue):void 0,ue=Q.map(yt=>yt.id),$e=G();if(b.value==="Workflow"&&!w.value&&!$e){k("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Be={title:r.value.trim(),description:d.value.trim(),priority:Number(c.value),executionMode:b.value,autoMerge:A.value==="true",requireWalkthrough:D.checked,verifyPreset:J.value,dependencyIds:[...Z],tagIds:[...U],attachmentIds:ue};if(B)$e?delete Be.executionMode:b.value==="Workflow"&&w.value?Be.workflowId=w.value:B.workflowId&&(Be.clearWorkflowId=!0),z&&(me?Be.useDefaultModel=!0:pe?(Be.adapterName="auto",Be.model=pe):(Be.adapterName=ee,Be.model=ke)),Pe?Be.parentTaskId=Pe:Be.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(B.status)||delete Be.dependencyIds,await e.updateTask(B.id,Be),se.clear(),k(`\u5DE5\u5355 #${B.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{me||(pe?(Be.adapterName="auto",Be.model=pe):z&&(Be.adapterName=ee,Be.model=ke)),Pe&&(Be.parentTaskId=Pe),b.value==="Workflow"&&w.value&&(Be.workflowId=w.value),Be.publishImmediately=h.checked;let yt=await e.createTask(Be);se.clear(),k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${yt.id}`)}ze(),await t()}catch(ee){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${ee.message}`)}})()}),{openCreate:Oe,openEdit:Ke,refresh:le=>{C=le,a.classList.contains("hidden")||(P?.setState({boardState:le}),we())},close:ze}}function xa(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),c="radar",b=null,u=null,y=null,w="",f="",H=!1,A="Tools/Testing/SmartTest.json",S=!1,F=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},N=()=>{if(F(),S&&!b&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?W():c==="slow"?J():D()},W=()=>{if(!b){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let $=b.latestProfile,x=b.activeDiagnostics||[],O=b.recentRuns||[],_=(b.flakyTests||[]).filter(B=>B.flakyTransitions>0).length,q=$?`${$.effectiveParallelism.toFixed(2)}x (${Math.round($.parallelismEfficiencyRatio*100)}%)`:"-",V=$?Ve($.wallDurationMs):"-",T=$?`${$.totalCases} \u9879\uFF08${$.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",l=x.length>0?x.map(B=>`
            <div class="prof-diag-card ${B.severity==="Error"?"prof-diag-err":B.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(B.code)}</span>
                <strong>${s(B.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(B.message)}</div>
              ${B.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(B.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',I=$&&$.stepProfiles.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${$.taskId} \xB7 ${s($.runId)}\uFF09</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>\u6B65\u9AA4</th>
                <th>\u6302\u949F\u8017\u65F6</th>
                <th>\u7D2F\u8BA1\u7528\u4F8B\u8017\u65F6</th>
                <th>\u5206\u914D\u6838</th>
                <th>\u6709\u6548\u5E76\u884C\u5EA6</th>
                <th>\u7528\u4F8B\u6570</th>
              </tr>
            </thead>
            <tbody>
              ${$.stepProfiles.map(B=>`
                <tr class="${B.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(B.stepCommand)}">${B.isSerialBottleneck?"\u26A0 ":""}${s(B.shortLabel)}</td>
                  <td>${s(Ve(B.wallDurationMs))}</td>
                  <td>${B.cumulativeCaseDurationMs>0?s(Ve(B.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${B.allocatedCores} \u6838</td>
                  <td>${B.effectiveParallelism>0?`${B.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${B.totalCases>0?`${B.totalCases}${B.failedCases>0?` (${B.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",g=Math.max(1,...O.map(B=>B.wallDurationMs)),L=O.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${O.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${O.slice().reverse().map(B=>{let Z=Math.max(4,Math.round(B.wallDurationMs/g*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${B.taskId} \xB7 ${s(B.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${B.failedCases>0?"is-fail":""}" style="width:${Z}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(Ve(B.wallDurationMs))} \xB7 ${B.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(V)}</div>
          <div class="prof-kpi-sub">${s(T)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(q)}</div>
          <div class="prof-kpi-sub">${$?`\u914D\u989D ${$.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${x.length}</div>
          <div class="prof-kpi-sub">${b.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${_}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${l}</div>
      ${I}
      ${L}
    `;let C=document.getElementById("profCreateOptTaskBtn");C&&(C.onclick=()=>{let B=[];if(x.length>0){B.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let Z of x)B.push(`- [${Z.code}] ${Z.title}: ${Z.message}${Z.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${Z.suggestion}\uFF09`:""}`);B.push("")}if((b?.slowestSuites||[]).length>0){B.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let Z of(b?.slowestSuites||[]).slice(0,8))B.push(`- ${Z.suiteKey}: \u4E2D\u4F4D ${(Z.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${Z.sharePercent}% / ${Z.caseCount} \u7528\u4F8B\uFF09`)}p(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",B.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},J=()=>{let $=b?.slowestSuites||[],x=b?.latestProfile?.topSlowCases||[],O=b?.flakyTests||[],_=$.length>0?`
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th>
                <th>\u4E2D\u4F4D\u8017\u65F6</th>
                <th>\u6700\u65B0\u8017\u65F6</th>
                <th>\u53D8\u5316</th>
                <th>\u7528\u4F8B\u6570</th>
                <th>\u5360\u6BD4</th>
              </tr>
            </thead>
            <tbody>
              ${$.map(T=>{let l=T.deltaVsBaselineMs?`${T.deltaVsBaselineMs>0?"+":""}${Ve(T.deltaVsBaselineMs)}`:"-",I=(T.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(T.suiteKey)}</td>
                    <td>${s(Ve(T.medianDurationMs))}</td>
                    <td>${s(Ve(T.latestDurationMs))}</td>
                    <td ${I}>${s(l)}</td>
                    <td>${T.caseCount}</td>
                    <td>${T.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',q=x.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${x.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${x.map(T=>`
                <tr>
                  <td class="mono">${s(T.suiteKey)}</td>
                  <td class="mono">${s(T.caseName)}</td>
                  <td>${s(Ve(T.durationMs))}</td>
                  <td>${s(T.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",V=O.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${O.map(T=>`
                <tr>
                  <td class="mono">${s(`${T.suiteKey}.${T.caseName}`)}</td>
                  <td><strong style="color:${T.flakyTransitions>0?"var(--warn)":"inherit"};">${T.flakyTransitions}</strong></td>
                  <td>${T.passCount} / ${T.failCount}</td>
                  <td class="text-muted">${s(T.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${_}
      ${q}
      ${V}
    `},D=()=>{let $=u?.configHealth||b?.configHealth,x=$?`${$.status}${$.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",O=u?.previewSteps||[],_=(y?.projectGraph?.length?y.projectGraph:u?.projectGraph)||[],q=y?JSON.stringify(y.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(x)}</strong>
          ${$?.preset?`<span class="tag">preset: ${s($.preset)}</span>`:""}
          ${$?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${s($?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${s($?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${$?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${$.warnings.map(s).join("\uFF1B")}</div>`:""}
      </div>

      <div class="prof-smart-toolbar">
        <label class="field" style="min-width:150px;">
          <span>\u9884\u8BBE\u6A21\u5F0F</span>
          <select id="profPresetSelect">
            <option value="">\u8DDF\u968F\u5F53\u524D\u914D\u7F6E</option>
            <option value="auto">auto (\u81EA\u52A8\u8BC6\u522B)</option>
            <option value="dotnet-auto">dotnet-auto</option>
            <option value="node-auto">node-auto</option>
            <option value="rust-auto">rust-auto</option>
            <option value="go-auto">go-auto</option>
            <option value="python-auto">python-auto</option>
          </select>
        </label>
        <label class="field" style="flex:1;min-width:200px;">
          <span>\u6A21\u62DF\u6539\u52A8\u6587\u4EF6\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u7559\u7A7A\u6309\u5F53\u524D\u5206\u652F\u6539\u52A8\uFF09</span>
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(f)}" placeholder="\u4F8B\u5982 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${H?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${O.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${O.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${O.map(C=>`
                <tr>
                  <td>${C.index}</td>
                  <td>${s(C.shortLabel)}</td>
                  <td class="mono">${C.parallelBatchId?s(C.parallelBatchId):"\u4E32\u884C"}${C.overrideMaxCpuCores?` \xB7 ${C.overrideMaxCpuCores}\u6838(off=${C.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(C.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${_.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${_.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${_.slice(0,20).map(C=>`
                <tr>
                  <td><strong>${s(C.name)}</strong></td>
                  <td>${C.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${s(C.directoryPrefix||C.relativePath)}</td>
                  <td class="mono">${C.coveredTestIds.length>0?s(C.coveredTestIds.join(", ")):"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${y?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${s(y.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(A)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${y.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${y.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(q)}</pre>
      `:""}
    `;let V=document.getElementById("profPresetSelect");V.value=w,V.onchange=()=>{w=V.value};let T=document.getElementById("profChangedPathsInput");T.onchange=()=>{f=T.value};let l=document.getElementById("profForceFullCb");l.onchange=()=>{H=l.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{h()},document.getElementById("profGenerateDraftBtn").onclick=()=>{M(!1)};let I=document.getElementById("profWritePathInput");I&&(I.onchange=()=>{A=I.value.trim()||"Tools/Testing/SmartTest.json"});let g=document.getElementById("profCopyDraftBtn");g&&q&&(g.onclick=()=>{navigator.clipboard.writeText(q).then(()=>k("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let L=document.getElementById("profWriteDraftBtn");L&&(L.onclick=()=>{(async()=>{let C=(I?.value||A).trim()||"Tools/Testing/SmartTest.json";await je(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${C} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await M(!0,C)})()})},m=async()=>{S=!0,N();try{b=await e.getTestProfiler(15,15)}catch($){k(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${$.message}`)}finally{S=!1,N()}},h=async()=>{try{let $=f.split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);u=await e.previewSmartTest({preset:w||void 0,changedPaths:$.length>0?$:void 0,forceFull:H}),N()}catch($){k(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${$.message}`)}},M=async($,x)=>{try{y=await e.generateSmartTest({preset:w||void 0,writeFile:$,outputPath:x||A}),$?(k(y.writtenFilePath?`\u5DF2\u5199\u5165 ${y.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await h()):N()}catch(O){k(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${O.message}`)}},p=()=>{xe("testProfilerModal")};return Ae({id:"testProfilerModal",onClose:p}),d.onclick=p,r.onclick=()=>{c==="smart"?h():m()},a.onclick=()=>{c="radar",N()},i.onclick=()=>{c="slow",N()},o.onclick=()=>{c="smart",N(),u||h()},{open:async()=>{c="radar",Ce("testProfilerModal"),await m()},close:p}}var Vo=`schemaVersion: 1
id: custom-flow
name: \u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41
description: \u81EA\u5B9A\u4E49\u591A\u6B65\u9AA4\u5DE5\u4F5C\u6D41\u6A21\u677F
kind: workflow
entry: implement
maxTotalSteps: 40
steps:
  - id: implement
    title: \u5B9E\u73B0\u9700\u6C42
    kind: agent
    workspace: isolated
    session: fresh
    prompt: \u8BF7\u5B8C\u6210\u9700\u6C42\u5F00\u53D1\u5E76\u63D0\u4EA4\u6539\u52A8\u3002
    next: verify_tests
  - id: verify_tests
    title: \u8FD0\u884C\u6258\u7BA1\u6D4B\u8BD5
    kind: verify
    mode: test_queue
    onPass: deliver_done
    onFail: fix_tests
  - id: fix_tests
    title: \u4FEE\u590D\u6D4B\u8BD5\u5931\u8D25
    kind: agent
    session: reuse
    prompt: \u8BF7\u4FEE\u590D\u6D4B\u8BD5\u5931\u8D25\u5E76\u91CD\u65B0\u63D0\u4EA4\u3002
    maxIterations: 3
    onMaxIterations: $escalate
    next: verify_tests
  - id: deliver_done
    title: \u4EA4\u4ED8\u5408\u5165
    kind: deliver
    mode: auto
`;function jo(e){switch(e){case"Repo":return{cls:"tag-wf",text:"\u4ED3\u5E93"};case"Global":return{cls:"tag-hash",text:"\u5168\u5C40"};case"Builtin":return{cls:"tag-plan",text:"\u5185\u7F6E"};default:return{cls:"",text:e}}}function _o(e,t){let n=[];return e.length>0&&n.push(`
      <div class="wf-lib-diag-list">
        ${e.map(a=>`
          <div class="banner ${a.isWarning?"banner-warn":"banner-err"}" style="margin:0;padding:6px 8px;font-size:11.5px;">
            <strong>[${s(a.code)}]</strong>${a.stepId?` <code>${s(a.stepId)}</code>`:""} ${s(a.message)}
          </div>
        `).join("")}
      </div>
    `),t.length>0&&n.push(`
      <div class="wf-lib-diag-list" style="margin-top:6px;">
        <div class="text-faint" style="font-size:11px;">session_local \u517C\u5BB9\u6027\u63D0\u793A\uFF1A</div>
        ${t.map(a=>`
          <div class="banner banner-warn" style="margin:0;padding:5px 8px;font-size:11px;">
            <strong>[${s(a.code)}]</strong> ${s(a.message)}
          </div>
        `).join("")}
      </div>
    `),n.join("")}function zo(e){if(!e)return'<div class="empty-col" style="padding:18px;">\u6682\u65E0\u5C55\u5E73\u6B65\u9AA4\u56FE\uFF08\u8BF7\u5148\u4FEE\u590D YAML \u6821\u9A8C\u9519\u8BEF\u540E\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\uFF09\u3002</div>';let t=new Map;for(let o of e.edges||[]){let r=t.get(o.fromStepId)||[];r.push(o),t.set(o.fromStepId,r)}let n=(e.subflowDomains||[]).length>0?`
      <div class="wf-lib-meta-box">
        <div class="wf-lib-meta-title">\u5B50\u6D41\u7A0B\u5C55\u5E73\u57DF (${e.subflowDomains.length})</div>
        <div class="wf-lib-chip-row">
          ${e.subflowDomains.map(o=>`
            <span class="tag tag-wf" title="\u5165\u53E3: ${s(o.entryStepId)} \xB7 \u6B65\u9AA4\u6570: ${o.stepIds.length}">
              ${s(o.domainId)} \u2190 ${s(o.subflowRef)} (${o.stepIds.length}\u6B65)
            </span>
          `).join("")}
        </div>
      </div>
    `:"",a=(e.loopBoundaries||[]).length>0?`
      <div class="wf-lib-meta-box">
        <div class="wf-lib-meta-title">\u6709\u754C\u5FAA\u73AF\u8FB9\u754C (${e.loopBoundaries.length})</div>
        <div class="wf-lib-chip-row">
          ${e.loopBoundaries.map(o=>`
            <span class="tag tag-warn" title="\u73AF\u5185\u8282\u70B9: ${s((o.cycleStepIds||[]).join(", "))}">
              \u{1F501} ${s(o.stepId)} \xB7 \u4E0A\u9650 ${o.maxIterations} \u6B21${o.onMaxIterations?` \u2192 ${s(o.onMaxIterations)}`:""}
            </span>
          `).join("")}
        </div>
      </div>
    `:"",i=(e.nodes||[]).map((o,r)=>{let d=t.get(o.id)||[],c=[];(o.isEntry||o.id===e.entryStepId)&&c.push('<span class="tag tag-hash">\u5165\u53E3</span>'),o.isTerminal&&c.push('<span class="tag tag-plan">\u7EC8\u7ED3</span>'),o.subflowDomainId&&c.push(`<span class="tag tag-wf" title="\u6240\u5C5E\u5B50\u6D41\u7A0B\u57DF">${s(o.subflowDomainId)}</span>`),o.workspace&&o.workspace!=="Inherit"&&c.push(`<span class="tag">ws:${s(o.workspace)}</span>`),o.session&&o.session!=="Reuse"&&c.push(`<span class="tag">sess:${s(o.session)}</span>`),o.verifyMode&&c.push(`<span class="tag ${o.verifyMode==="Command"?"tag-err":"tag-plan"}">verify:${s(o.verifyMode)}</span>`),o.deliverMode&&c.push(`<span class="tag tag-hash">deliver:${s(o.deliverMode)}</span>`),o.maxIterations&&c.push(`<span class="tag tag-warn">max:${o.maxIterations}</span>`);let b=d.length>0?d.map(u=>{let y=[u.kind,u.branchName?`[${u.branchName}]`:"",u.decisionRole?`(${u.decisionRole})`:""].filter(Boolean).join(" ");return`
            <span class="wf-lib-edge-pill ${u.isLoopEdge?"is-loop":""}${u.isTerminalTarget?" is-term":""}">
              ${u.isLoopEdge?"\u21BA ":"\u2192 "}
              <span class="text-muted">${s(y)}</span>
              <strong>${s(u.toStepId)}</strong>
            </span>
          `}).join(""):'<span class="text-faint" style="font-size:11px;">\uFF08\u65E0\u51FA\u8FB9 / \u7EC8\u6001\uFF09</span>';return`
      <div class="wf-lib-node-card">
        <div class="wf-lib-node-head">
          <span class="task-key task-key-sm">#${r+1}</span>
          <strong class="mono">${s(o.id)}</strong>
          ${o.label&&o.label!==o.id?`<span class="text-muted">(${s(o.label)})</span>`:""}
          <span class="tag">${s(o.kind)}</span>
          ${c.join("")}
        </div>
        <div class="wf-lib-node-edges">${b}</div>
      </div>
    `}).join("");return`
    <div class="wf-lib-graph-summary">
      <span class="tag tag-wf">\u5165\u53E3: ${s(e.entryStepId)}</span>
      <span class="tag">\u8282\u70B9: ${e.nodeCount||e.nodes.length}</span>
      <span class="tag">\u8FDE\u8FB9: ${e.edgeCount||e.edges.length}</span>
      <span class="tag">\u5168\u5C40\u6B65\u6570\u7194\u65AD: ${e.maxTotalSteps}</span>
      ${e.hasCommandVerify?'<span class="tag tag-err">\u26A0 \u542B verify(command)</span>':""}
    </div>
    ${n}
    ${a}
    <div class="wf-lib-node-list">${i}</div>
  `}function Ia(e,t={}){let n=document.getElementById("workflowLibraryModal"),a=document.getElementById("wfLibList"),i=document.getElementById("wfLibRootHint"),o=document.getElementById("wfLibLayerFilter"),r=document.getElementById("wfLibKindFilter"),d=document.getElementById("wfLibSearch"),c=document.getElementById("wfLibIncludeShadowed"),b=document.getElementById("wfLibRefreshBtn"),u=document.getElementById("wfLibNewBtn"),y=document.getElementById("closeWorkflowLibraryBtn"),w=document.getElementById("wfLibDetailTitle"),f=document.getElementById("wfLibDetailMeta"),H=document.getElementById("wfLibDetailActions"),A=document.getElementById("wfLibDetailDiag"),S=document.getElementById("wfLibPaneGraph"),F=document.getElementById("wfLibPaneMermaid"),N=document.getElementById("wfLibPaneYaml"),W=document.getElementById("wfLibMermaidCode"),J=document.getElementById("wfLibCopyMermaidBtn"),D=document.getElementById("wfLibYamlEditor"),m=document.getElementById("wfLibSaveId"),h=document.getElementById("wfLibSaveScope"),M=document.getElementById("wfLibTrustWrap"),p=document.getElementById("wfLibTrustCommandVerify"),$=document.getElementById("wfLibTrustHint"),x=document.getElementById("wfLibValidateBtn"),O=document.getElementById("wfLibSaveBtn"),_=null,q=null,V=null,T=null,l=null,I="graph",g=!1,L=!1,C=()=>{n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.classList.toggle("active",ce.dataset.wflibTab===I)}),S.classList.toggle("hidden",I!=="graph"),F.classList.toggle("hidden",I!=="mermaid"),N.classList.toggle("hidden",I!=="yaml")};n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.onclick=()=>{I=ce.dataset.wflibTab||"graph",C()}});let B=()=>{let ce=!!_?.hasRepoLibrary,K=h.querySelector('option[value="repo"]');K&&(K.disabled=!ce,K.textContent=ce?"\u4ED3\u5E93\u5E93 (repo:.agentboard/workflows)":"\u4ED3\u5E93\u5E93 (\u5F53\u524D\u65E0\u6D3B\u8DC3\u4ED3\u5E93)"),!ce&&h.value==="repo"&&(h.value="global");let pe=!!(l?.hasCommandVerify??V?.hasCommandVerify);if(M.classList.toggle("hidden",!pe),pe){let me=e.mode==="mcp";p.disabled=me,me?(p.checked=!1,$.textContent="\u5F53\u524D\u5904\u4E8E MCP App \u901A\u9053\uFF1A\u6309\u5B89\u5168\u7B56\u7565 MCP \u4E25\u7981\u4FDD\u5B58\u542B verify(mode: command) \u7684\u6D41\u7A0B\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668 Web \u770B\u677F\u4E2D\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58\u3002"):$.textContent="\u68C0\u6D4B\u5230 verify(mode: command)\uFF1A\u6267\u884C\u9759\u6001\u547D\u4EE4\u9700\u4EBA\u5DE5\u663E\u5F0F\u6388\u4FE1\uFF1B\u4EC5\u5728\u786E\u8BA4\u547D\u4EE4\u65E0\u6CE8\u5165\u4E14\u5DE5\u4F5C\u533A\u53EF\u4FE1\u65F6\u52FE\u9009\u4FDD\u5B58\u3002"}else p.checked=!1},Z=()=>{if(!_){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6B63\u5728\u52A0\u8F7D\u6D41\u7A0B\u5E93\u2026</div>';return}let ce=[];_.globalWorkflowsRoot&&ce.push(`\u5168\u5C40: ${_.globalWorkflowsRoot}`),_.repoWorkflowsRoot&&ce.push(`\u4ED3\u5E93: ${_.repoWorkflowsRoot}`),i.textContent=ce.join(" \xB7 ")||"\u4E09\u5C42\u6D41\u7A0B\u5E93\uFF08repo > global > builtin\uFF09";let K=d.value.trim().toLowerCase(),pe=o.value,me=r.value,fe=(_.workflows||[]).filter(P=>pe&&P.layer.toLowerCase()!==pe.toLowerCase()||me&&P.kind.toLowerCase()!==me.toLowerCase()?!1:K?P.canonicalRef.toLowerCase().includes(K)||P.bareId.toLowerCase().includes(K)||P.name.toLowerCase().includes(K)||(P.description||"").toLowerCase().includes(K):!0);if(fe.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F\u3002</div>';return}a.innerHTML=fe.map(P=>{let oe=jo(P.layer);return`
        <button type="button" class="wf-lib-item ${!g&&q===P.canonicalRef?"is-selected":""}" data-wf-ref="${s(P.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(P.name||P.bareId)}</strong>
            <span class="tag ${oe.cls}">${s(oe.text)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(P.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${P.kind==="Subflow"?"\u5B50\u6D41\u7A0B":"\u4E3B\u6D41\u7A0B"}</span>
            ${P.isReadOnly?'<span class="tag">\u53EA\u8BFB</span>':""}
            ${P.hasCommandVerify?'<span class="tag tag-err">command\u9A8C\u8BC1</span>':""}
            ${P.shadowedBy?`<span class="tag tag-warn">\u88AB ${s(P.shadowedBy)} \u906E\u853D</span>`:""}
          </div>
          ${P.description?`<div class="wf-lib-item-desc">${s(P.description)}</div>`:""}
        </button>
      `}).join(""),a.querySelectorAll("[data-wf-ref]").forEach(P=>{P.onclick=()=>{let oe=P.dataset.wfRef;oe&&se(oe)}})},U=()=>{if(C(),B(),!g&&!V){w.textContent="\u8BF7\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u6D41\u6A21\u677F",f.textContent="\u652F\u6301\u67E5\u770B\u5C55\u5E73\u6B65\u9AA4\u56FE\u3001Mermaid \u6E90\u7801\u3001YAML \u5B9A\u4E49\uFF0C\u4EE5\u53CA\u590D\u5236/\u7F16\u8F91/\u5220\u9664\u6D41\u7A0B\u3002",H.innerHTML="",A.innerHTML="",S.innerHTML='<div class="empty-col" style="padding:20px;">\u672A\u9009\u4E2D\u5DE5\u4F5C\u6D41</div>',W.textContent="";return}let ce=l?.preview??null;if(g)w.textContent="\u65B0\u5EFA\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41",f.textContent="\u7F16\u8F91\u53F3\u4FA7 YAML\uFF0C\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\u68C0\u67E5 DAG \u4E0E\u9A8C\u8BC1\u89C4\u5219\uFF0C\u518D\u4FDD\u5B58\u5230\u5168\u5C40\u6216\u5F53\u524D\u4ED3\u5E93\u3002";else if(V){w.textContent=`${T?.name||V.bareId} (${V.canonicalRef})`;let R=[`\u5C42\u7EA7: ${V.layer}`,V.isReadOnly?"\u53EA\u8BFB\u5185\u7F6E":"\u53EF\u7F16\u8F91",V.sourceSha256?`SHA: ${V.sourceSha256.slice(0,10)}`:"",V.filePath||""].filter(Boolean);f.textContent=R.join(" \xB7 ")}let K=[];!g&&V&&(K.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">\u590D\u5236\u5230\u5168\u5C40</button>'),_?.hasRepoLibrary&&K.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">\u590D\u5236\u5230\u4ED3\u5E93</button>'),T?.kind!=="Subflow"&&l?.valid!==!1&&l?.sessionLocalCompatible!==!1&&!V.hasCommandVerify&&t.onStartSessionLocal&&K.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">\u25B6 \u8F7B\u91CF\u8FD0\u884C (session_local)</button>'),!V.isReadOnly&&V.layer!=="Builtin"&&K.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">\u5220\u9664\u6D41\u7A0B</button>')),H.innerHTML=K.join("");let pe=l?.diagnostics||V?.diagnostics||[],me=l?.sessionLocalDiagnostics||[];A.innerHTML=_o(pe,me),S.innerHTML=zo(ce),W.textContent=ce?.mermaid||"// \u5F53\u524D\u5DE5\u4F5C\u6D41\u6682\u65E0 Mermaid \u56FE\u6E90\u7801";let fe=R=>{V&&(h.value=R,m.value=V.layer==="Builtin"?`${V.bareId}-custom`:V.bareId,I="yaml",C(),B(),k(`\u5DF2\u5207\u6362\u81F3 YAML \u7F16\u8F91\u533A\uFF0C\u76EE\u6807\uFF1A${R}:${m.value}\uFF08\u53EF\u4FEE\u6539 ID \u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93\u201D\uFF09`))},P=document.getElementById("wfLibCopyGlobalBtn");P&&(P.onclick=()=>fe("global"));let oe=document.getElementById("wfLibCopyRepoBtn");oe&&(oe.onclick=()=>fe("repo"));let j=document.getElementById("wfLibStartLocalBtn");j&&V&&(j.onclick=()=>{X(),t.onStartSessionLocal?.(V.canonicalRef)});let te=document.getElementById("wfLibDeleteBtn");te&&V&&(te.onclick=()=>{re()})},Q=async(ce=!1)=>{let K=D.value,pe=m.value.trim()||V?.bareId||"inline",me=h.value;try{let fe=ce&&V&&!g?{workflowId:V.canonicalRef}:{workflowId:`${me}:${pe}`,yamlContent:K,scope:me},P=await e.validateWorkflow(fe);if(l=P,!P.preview)try{let oe=await e.previewWorkflowGraph(fe);oe.graph&&(l={...P,preview:oe.graph})}catch{}U()}catch(fe){k(`\u6821\u9A8C\u5931\u8D25\uFF1A${fe.message}`)}},se=async ce=>{g=!1,q=ce,T=_?.workflows.find(K=>K.canonicalRef===ce)||null,Z(),S.innerHTML='<div class="empty-col" style="padding:18px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u4E0E\u5C55\u5E73\u6B65\u9AA4\u56FE\u2026</div>';try{let K=await e.getWorkflow(ce);V=K,D.value=K.yamlContent||"",m.value=K.layer==="Builtin"?`${K.bareId}-custom`:K.bareId,h.value=K.layer==="Repo"&&_?.hasRepoLibrary?"repo":"global",p.checked=!1,await Q(!0)}catch(K){V=null,l=null,k(`\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u5931\u8D25\uFF1A${K.message}`),U()}},he=async ce=>{if(!L){L=!0;try{_=await e.listWorkflows({includeShadowed:c.checked}),Z();let K=ce||(q&&_.workflows.some(pe=>pe.canonicalRef===q)?q:null)||_.workflows[0]?.canonicalRef||null;K&&!g?await se(K):U()}catch(K){a.innerHTML=`<div class="banner banner-err">${s(K.message)}</div>`}finally{L=!1}}},z=async()=>{let ce=m.value.trim();if(!ce){k("\u8BF7\u8F93\u5165\u5408\u6CD5\u7684\u5DE5\u4F5C\u6D41 ID\uFF08\u5C0F\u5199\u5B57\u6BCD/\u6570\u5B57/\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF/\u659C\u6760\uFF09");return}let K=h.value==="repo"&&_?.hasRepoLibrary?"repo":"global",pe=D.value;if(!pe.trim()){k("YAML \u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");return}let me=e.mode==="web"&&p.checked;O.disabled=!0,O.textContent="\u4FDD\u5B58\u4E2D\u2026";try{let fe=await e.saveWorkflow({workflowId:ce,yamlContent:pe,scope:K,trustCommandVerify:me});as(),g=!1,k(`\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A${fe.canonicalRef}`),await he(fe.canonicalRef),await t.onLibraryChanged?.()}catch(fe){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${fe.message}`)}finally{O.disabled=!1,O.textContent="\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93"}},re=async()=>{if(!V||V.isReadOnly||V.layer==="Builtin"){k("\u5185\u7F6E\u53EA\u8BFB\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u5220\u9664");return}let ce=V.layer==="Repo"?"repo":"global";if(await je(`\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41 ${V.canonicalRef} \u5417\uFF1F\uFF08\u5C06\u4ECE\u78C1\u76D8\u79FB\u9664\u5BF9\u5E94 YAML \u6587\u4EF6\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u5728\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\uFF09`,"\u5220\u9664\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u5220\u9664",!0))try{await e.deleteWorkflow(V.canonicalRef,ce),as(),q=null,V=null,T=null,l=null,k("\u5DE5\u4F5C\u6D41\u5DF2\u5220\u9664"),await he(),await t.onLibraryChanged?.()}catch(pe){k(`\u5220\u9664\u5931\u8D25\uFF1A${pe.message}`)}},X=()=>{xe("workflowLibraryModal")};return Ae({id:"workflowLibraryModal",onClose:X}),y.onclick=X,b.onclick=()=>{he()},o.onchange=Z,r.onchange=Z,d.oninput=Z,c.onchange=()=>{he()},h.onchange=B,u.onclick=()=>{g=!0,q=null,V=null,T=null,l=null,D.value=Vo,m.value="custom-flow",h.value=_?.hasRepoLibrary?"repo":"global",p.checked=!1,I="yaml",Z(),U(),Q(!1)},x.onclick=()=>{Q(!1)},O.onclick=()=>{z()},J.onclick=()=>{let ce=W.textContent||"";ce.trim()&&ut(ce,"\u5DF2\u590D\u5236 Mermaid \u6D41\u7A0B\u56FE\u6E90\u7801")},{async open(ce){I="graph",C(),Ce("workflowLibraryModal"),await he(ce)},async refreshIfOpen(){n.classList.contains("hidden")||await he()},close:X}}var Ea="agentboard.theme",hs=new Set,jt=Ko(),Pa=null,Ba=!1;function Ko(){try{let e=window.localStorage.getItem(Ea);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Go(e){try{window.localStorage.setItem(Ea,e)}catch{}}function Ca(){return jt}function ys(){return jt==="light"||jt==="dark"?jt:Pa||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function vs(){let e=ys(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=jt,t.style.colorScheme=e;for(let n of hs)n(e,jt);return e}function La(){if(!Ba&&(Ba=!0,vs(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{jt==="system"&&vs()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Aa(e){return jt=e,Go(e),vs()}function Ra(e){return hs.add(e),()=>hs.delete(e)}function bs(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Qo=new Set(["Draft","Blocked","Queued"]),Jo=new Set(["Planning","Running","Waiting","MergeQueued"]),Yo=new Set(["Done","Cancelled"]),Ha=8,lt=null;function Pn(e){lt&&lt.container===e&&(e.removeEventListener("scroll",lt.onScroll),e.removeEventListener("click",lt.onClick),e.removeEventListener("keydown",lt.onKeyDown),lt.resizeObserver&&lt.resizeObserver.disconnect(),lt.scrollRafId!==null&&window.cancelAnimationFrame(lt.scrollRafId),lt.measureRafId!==null&&window.cancelAnimationFrame(lt.measureRafId),lt=null),delete e.dataset.vboardMounted}function Oa(e,t){let n=lt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Ua(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(l=>[l.id,l])),d=new Map;for(let l of i.scheduledTasks||[])if(l.hasOverlapWarning&&l.lastTaskId){let I=d.get(l.lastTaskId)||[];I.push(l),d.set(l.lastTaskId,I)}let c=new Set(i.staleSessionTaskIds||[]),b=i.sessionActivities||{},u=i.unreadMessageCounts||{},y=rr(i.tasks,i.subtaskProgressByTaskId),w=Us(t.testQueue),f=qs(o),H=o?.active??null,A=new Map(i.tasks.map(l=>[l.id,l])),S=i.statusEnteredAtUtcByTaskId||{},F={boardState:t,taskById:A,tagById:r,blockingSchedulesByTaskId:d,staleSet:c,sessionActivities:b,unreadCounts:u,subtaskProgressMap:y,testRunByTaskMap:w,mergeEntryByTaskMap:f,activeMerge:H,statusEnteredAtByTask:S,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},N=i.tasks.filter(l=>!l.isArchived&&(l.status==="Failed"||l.status==="PlanReady")).sort((l,I)=>{let g=Da(l,S),L=Da(I,S);return g-L||l.id-I.id}),W=i.tasks.filter(l=>!l.isArchived&&l.status!=="Failed"&&l.status!=="PlanReady"),J=Fa(W),D=Na(J),m=W.filter(l=>Qo.has(l.status)).length,h=W.filter(l=>Jo.has(l.status)).length,M=W.filter(l=>Yo.has(l.status)).length,p=W.filter(l=>l.status==="Done").map(l=>l.id),$=i.tasks.filter(l=>!!l.isArchived),x=n.archivedSectionExpanded?$.length:i.archivedTaskCount??$.length,O=n.archivedSectionExpanded?Fa($,"desc"):[],_=Na(O),q=Zo(e,F,a),V=e.clientWidth||window.innerWidth||1024;q.lastContainerWidth>0&&Math.abs(V-q.lastContainerWidth)>12&&q.measuredHeights.clear(),q.lastContainerWidth=V,q.ctx=F,q.callbacks=a,q.mainParentIds=D,q.archivedParentIds=_,q.doneIds=p,q.sectionTaskIds={attention:N.map(l=>l.id),main:W.map(l=>l.id),archived:n.archivedSectionExpanded?$.map(l=>l.id):[]};let T=Xo({attentionTasks:N,mainTasksCount:W.length,mainForest:J,mainParentIds:D,notStartedCount:m,inProgressCount:h,completedCount:M,doneIds:p,archivedCountDisplay:x,archivedForest:O,archivedParentIds:_,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:q.sectionTaskIds,containerWidth:V});q.orderedVisibleTaskIds=T.filter(l=>l.kind==="task-row").map(l=>l.task.id),q.items=T,ws(q),Kn(q,!0)}function Zo(e,t,n){if(lt&&lt.container===e&&e.dataset.vboardMounted==="1")return lt;Pn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Kn(o,!1)}))},onClick:r=>sr(r,o),onKeyDown:r=>ar(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),ws(o),Kn(o,!0)):Kn(o,!1)}),o.resizeObserver.observe(e)),lt=o,o}function Xo(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:d,completedCount:c,doneIds:b,archivedCountDisplay:u,archivedForest:y,archivedParentIds:w,archivedExpanded:f,collapsedTaskIds:H,selectedTaskIds:A,sectionTaskIds:S,containerWidth:F}=e,N=m=>{let h=S[m]||[];if(h.length===0)return"";let M=h.filter(x=>A.has(x)).length,p=M>0&&M===h.length,$=M>0&&M<h.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${m}" title="${p?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${h.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${$?" is-partial":""}" data-section-select="${m}" ${p?"checked":""} />
      </label>
    `},W=n.filter(m=>m.status==="Failed").length,J=n.filter(m=>m.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${N("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${W>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${W}</span>`:""}
          ${J>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${J}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ie("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((m,h)=>{t.push({kind:"task-row",key:`task:att:${m.id}`,section:"attention",task:m,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:h===n.length-1,estimatedHeight:ks(m,F)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${N("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${r}</span>
            <span class="tag tag-plan">\u8FDB\u884C\u4E2D ${d}</span>
            <span class="tag tag-ok">\u5DF2\u5B8C\u6210 ${c}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F</span>
          ${o.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${ie("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${ie("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${b.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${ie("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${b.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let D=Wa(i,H);if(D.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):D.forEach((m,h)=>{t.push({kind:"task-row",key:`task:main:${m.node.task.id}`,section:"main",task:m.node.task,depth:m.depth,hasChildren:m.hasChildren,isExpanded:m.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:m.node.parentInSameSection,isLastInSection:h===D.length-1,estimatedHeight:ks(m.node.task,F)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&y.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?N("archived"):""}
          <span class="section-collapse-caret">${ie(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${u}</span>
          <span class="text-faint">${f?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&w.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ie("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ie("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),f){let m=Wa(y,H);m.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):m.forEach((h,M)=>{t.push({kind:"task-row",key:`task:arch:${h.node.task.id}`,section:"archived",task:h.node.task,depth:h.depth,hasChildren:h.hasChildren,isExpanded:h.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:h.node.parentInSameSection,isLastInSection:M===m.length-1,estimatedHeight:ks(h.node.task,F)})})}return t}function ks(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function ws(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function er(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Kn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=er(e.offsets,a,n),d=r;for(;d<n-1&&e.offsets[d+1]<o;)d++;let c=Math.max(0,r-Ha),b=Math.min(n-1,d+Ha);if(!t&&c===e.lastRenderStart&&b===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=b;let u=[];for(let w=c;w<=b;w++)u.push(nr(e.items[w],e.ctx));let y=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(y)}px, 0)`,e.windowEl.innerHTML=u.join(""),dn(),tr(e,c)}function tr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let d=0;d<n.length;d++){let c=n[d],b=c.dataset.vkey;if(!b)continue;let u=c.offsetHeight;if(u>0){let y=e.measuredHeights.get(b);(y===void 0||Math.abs(y-u)>=1)&&(e.measuredHeights.set(b,u),i=!0)}}if(!i)return;ws(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function nr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",b=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${b} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let d=0;d<n;d++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=or(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function sr(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let A=a.dataset.sectionSelect,S=t.sectionTaskIds[A]||[];t.callbacks.onToggleSectionSelection(S,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let b=n.closest(".card-force-wake");if(b){e.stopPropagation(),t.callbacks.onForceWake(Number(b.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let y=n.closest(".card-approve-btn");if(y){e.stopPropagation(),t.callbacks.onApprovePlan(Number(y.dataset.taskId));return}let w=n.closest(".card-retry-btn");if(w){e.stopPropagation(),t.callbacks.onRetryTask(Number(w.dataset.taskId));return}let f=n.closest(".card-start-now-btn");if(f){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(f.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let A=[...t.doneIds];if(A.length===0)return;(async()=>await je(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${A.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(A))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let H=n.closest(".task-row-card");if(H&&H.dataset.taskId){let A=Number(H.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(A,!t.ctx.selectedTaskIds.has(A),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(A)}}function ar(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Wa(e,t){let n=[],a=(i,o)=>{for(let r of i){let d=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:d,isExpanded:c}),d&&c&&a(r.children,o+1)}};return a(e,0),n}function Da(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Fa(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,i=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let y=a.get(u.parentTaskId)||[];y.push(u),a.set(u.parentTaskId,y)}else i.push(u);let o=t==="desc"?(u,y)=>y.id-u.id:(u,y)=>u.id-y.id;i.sort(o);for(let u of a.values())u.sort((y,w)=>y.id-w.id);let r=new Set,d=(u,y)=>{r.add(u.id);let w=a.get(u.id)||[],f=[];for(let H of w)r.has(H.id)||f.push(d(H,!0));return{task:u,children:f,parentInSameSection:y}},c=i.map(u=>d(u,!1)),b=e.filter(u=>!r.has(u.id)).sort(o);for(let u of b)r.has(u.id)||c.push(d(u,!1));return c}function Na(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function or(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",d=i&&(o||e.status==="WaitingVerify"||e.status==="Running"&&!e.sessionId)?!1:t.staleSet.has(e.id),c=t.sessionActivities[String(e.id)],b=t.unreadCounts[String(e.id)]||0,u=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,y=t.boardState.snapshot.mergeLockTaskId===e.id,w=t.testRunByTaskMap.get(e.id),f=`card-st-${e.status}`,H=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",A=a.length>0?"card-schedule-warn":"",S=e.isArchived?"card-is-archived":"",F=t.selectedTaskIds.has(e.id),N=F?"card-is-selected":"",W="";n.isTreeSection&&(n.hasChildren?W=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${ie(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:W='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let J="";e.status==="Failed"&&e.lastError?J=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(J=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let D=[];if(n.showEnteredWait){let x=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,O=Math.max(0,(Date.now()-new Date(x).getTime())/1e3);D.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${ie("clock",12)}
        <span data-live-since="${s(x)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(nt(O))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)D.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${ie("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let x=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(O=>`#${O}`).join(","):"\u4FE1\u7BB1";D.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${ie("clock",12)}
          <span>\u7B49 ${s(x)} \xB7 ${s(An(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let m=Wn(t.subtaskProgressMap.get(e.id),"row");if(m&&D.push(m),e.status==="MergeQueued"){let x=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,O=t.mergeEntryByTaskMap.get(e.id),_=Dn(x,O,w);_&&D.push(`<div class="row-progress-slot">${_}</div>`)}else{let x=Sn(w,e.status,!0);x&&D.push(`<div class="row-progress-slot">${x}</div>`)}let h=lr(c,d);h&&D.push(h);let M=[];e.parentTaskId&&!n.parentInSameSection&&M.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${ie("arrow-up",10)}#${e.parentTaskId}</span>`),b>0&&M.push(`<span class="tag tag-msg">${ie("mail",11)}<span>${b}</span></span>`),u>0&&M.push(`<span class="tag" title="\u542B ${u} \u4E2A\u9644\u4EF6">${ie("paperclip",11)}<span>${u}</span></span>`),e.requireWalkthrough?M.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${ie("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${ie("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&M.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${ie("file-text",11)}<span>WT</span></span>`),y&&M.push(`<span class="tag tag-warn">${ie("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let x of a)M.push(`<span class="tag tag-err" title="${s(x.overlapWarningMessage||"")}">${ie("alert",11)}<span>\u963B\u585E:${s(x.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&M.push('<span class="tag tag-plan">\u4EC5Plan</span>'),i){let x=Pt(e.workflowId)||"Workflow";M.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(x)}</span>`),o?M.push('<span class="tag tag-warn">\u5F85\u5BA1\u6279</span>'):e.status==="WaitingVerify"?M.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):e.workflowRunId&&e.status==="Running"&&!e.sessionId&&M.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&M.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(x=>`#${x}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?M.push(`<span class="tag tag-hash">${s(It(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&M.push(`<span class="tag tag-branch">\u5206\u652F@${s(It(e.deliveredBranchHash))}</span>`);let p=(e.tagIds||[]).map(x=>t.tagById.get(x)).filter(x=>!!x);for(let x of p.slice(0,2))M.push(`<span class="tag tag-custom" style="border-color:${s(x.color)};color:${s(x.color)};">${s(x.name)}</span>`);p.length>2&&M.push(`<span class="tag">+${p.length-2}</span>`);let $=[];return $.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${ie("folder",12)}</button>`),!e.isArchived&&ir(e,t)&&$.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${ie("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&$.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ie("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&$.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ie("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&$.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ie("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&$.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${ie("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&$.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${ie("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${f} ${A} ${S} ${N}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${F?"checked":""} />
        </label>
        ${W}
        <span class="task-key ${H}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Xe[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${J}
        </div>
      </div>
      <div class="row-center">
        ${D.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${M.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${$.length>0?`<div class="row-actions">${$.join("")}</div>`:""}
      </div>
    </article>
  `}function rr(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Hn(o);r&&n.set(i,r)}return n}function ir(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function lr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ie("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ie("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ie("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ie("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ie("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ie("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ie("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${ie("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var $s=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Ts=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ss=80,Qt=new Set,ht="full",qa="",Va=0,ja=0,Ge=0,rt=0,Ms=0,Bn=null,dr=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function cr(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Ts[Ts.length-1];for(let u of Ts)if(u>=o){r=u;break}let d=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,b=[];for(let u=c;u<=t;u+=r){let y=(u-e)/a*100;y>=0&&y<=100&&b.push({ms:u,pct:y,label:Ln(u,d)})}return(b.length===0||b[0].pct>14)&&b.unshift({ms:e,pct:0,label:Ln(e,d)}),b[b.length-1].pct<86&&b.push({ms:t,pct:100,label:Ln(t,d)}),b}function _a(e,t,n,a){Bn&&(Bn.disconnect(),Bn=null),e.className="timeline-page";let i=new Map(n.map(z=>[z.id,z])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),d=`${a.rangePreset}|${a.includeArchived}`;qa!==d||rt<=Ge||Ge<o-12e4||rt>r+3e5?(qa=d,Ge=o,rt=r):Math.abs(rt-ja)<9e4&&Math.abs(Ge-Va)<9e4?(Ge=o,rt=r):(Ge=Math.max(o,Math.min(Ge,r-6e4)),rt=Math.min(r,Math.max(Ge+6e4,rt))),Va=o,ja=r;let c=t.excludedArchivedTaskCount??0,b=dr.map(z=>`
    <button type="button" class="view-btn ${a.rangePreset===z.key?"active":""}" data-tl-range="${z.key}">${z.label}</button>
  `).join(""),u=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,y=$s.map(z=>`
      <button type="button" class="legend-item legend-toggle ${Qt.has(z.key)?"is-hidden":""}" data-series-toggle="${z.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${z.swatchClass}" style="border-top-color:${z.color};"></i>
        <span>${s(z.label)}</span>
      </button>
    `).join(""),w=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(z=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Xt[z]};"></i>
      ${s(Xe[z])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">\u5CF0\u503C\u6D3B\u8DC3 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5747\u503C\u6D3B\u8DC3 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5\u6392\u961F <strong style="color:var(--accent);">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(\u5747 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">\u5DE5\u5355\u6570 <strong>${t.tasks.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="\u65F6\u95F4\u7EBF\u8303\u56F4">
          ${b}
        </div>
        ${u}
      </div>
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${y}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${ht==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${ht==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${ht==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${ht==="mini"?"is-mini":ht==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${w}
    </div>
  `;let f=e.querySelector("#tlWorkspace"),H=e.querySelector("#tlChartBand"),A=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),F=e.querySelector("#tlTopAxisTrack"),N=e.querySelector("#tlTopTicks"),W=e.querySelector("#tlBottomTicks"),J=e.querySelector("#tlScroll"),D=e.querySelector("#tlRowsHost"),m=e.querySelector("#tlCrosshairLine"),h=e.querySelector("#tlCrosshairPill"),M=e.querySelector("#tlChartTooltip"),p=Date.now(),$=t.concurrencySeries||[],x=$.map(z=>new Date(z.atUtc).getTime()),O=[],_=()=>F.getBoundingClientRect(),q=()=>window.innerWidth<=640?60:44,V=()=>{let z=Math.max(240,F.clientWidth||640);O=cr(Ge,rt,z);let re=O.map((X,ce)=>`<span class="tl-tick-label ${ce===0&&X.pct<4?"is-first":ce===O.length-1&&X.pct>96?"is-last":""}" style="left:${X.pct.toFixed(3)}%;">${s(X.label)}</span>`).join("");N.innerHTML=re,W.innerHTML=re},T=()=>{if(ht==="collapsed")return;let z=Math.max(240,Math.floor(S.clientWidth||F.clientWidth||640)),re=ht==="mini"?64:154,X=10,K=Math.max(24,re-X-8),pe=Math.max(1,rt-Ge),me=$s.filter(ge=>!Qt.has(ge.key)),fe=$.reduce((ge,Re)=>Math.max(ge,Re.activeExecutionCount,Re.activeTestCount??0,Re.queuedTestCount??0,Re.waitingCount,Re.mergeQueuedCount,Re.planReadyCount),0),P=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,fe+1,2),oe=ge=>(ge-Ge)/pe*z,j=ge=>X+K-ge/P*K;A.innerHTML=`<span>${P}</span>${ht==="full"?`<span>${Math.round(P/2)}</span>`:""}<span>0</span>`;let te=K/P,R=Math.min(3.2,Math.max(1.8,te*.22)),G=X+2,ve=X+K-1.5,we=new Map;for(let ge of me)we.set(ge.key,new Array($.length));for(let ge=0;ge<$.length;ge++){let Re=$[ge],Oe=new Map;for(let Ke of me){let Je=Ke.pick(Re),ze=Oe.get(Je)||[];ze.push(Ke),Oe.set(Je,ze)}for(let[Ke,Je]of Oe.entries()){let ze=j(Ke),st=Je.length;for(let le=0;le<st;le++){let ee=ze;st>1?ee=Ke===0?ve-(st-1-le)*R:ze+(le-(st-1)/2)*R:Ke===0&&(ee=ve),we.get(Je[le].key)[ge]=Math.max(G,Math.min(ve,ee))}}}let be=ge=>{if($.length===0)return"";let Re=we.get(ge.key);if(!Re||Re.length===0)return"";let Oe=`M ${oe(x[0]).toFixed(1)} ${Re[0].toFixed(1)}`;for(let Ke=1;Ke<$.length;Ke++){let Je=Re[Ke-1].toFixed(1),ze=oe(x[Ke]).toFixed(1),st=Re[Ke].toFixed(1);Oe+=` L ${ze} ${Je} L ${ze} ${st}`}return Oe},Fe=()=>{if($.length===0||Qt.has("active"))return"";let ge=`M ${oe(x[0]).toFixed(1)} ${j($[0].activeExecutionCount).toFixed(1)}`;for(let Je=1;Je<$.length;Je++){let ze=j($[Je-1].activeExecutionCount).toFixed(1),st=oe(x[Je]).toFixed(1),le=j($[Je].activeExecutionCount).toFixed(1);ge+=` L ${st} ${ze} L ${st} ${le}`}let Re=oe(x[$.length-1]).toFixed(1),Oe=oe(x[0]).toFixed(1),Ke=(X+K).toFixed(1);return`${ge} L ${Re} ${Ke} L ${Oe} ${Ke} Z`},Le=O.map(ge=>{let Re=ge.pct/100*z;return`<line x1="${Re.toFixed(1)}" y1="${X}" x2="${Re.toFixed(1)}" y2="${(X+K).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),qe=[0,Math.round(P/2),P].filter((ge,Re,Oe)=>Oe.indexOf(ge)===Re).map(ge=>{let Re=j(ge);return`<line x1="0" y1="${Re.toFixed(1)}" x2="${z}" y2="${Re.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Qe=j(t.maxConcurrency),mt=Fe(),ft=me.map(ge=>{let Re=be(ge);if(!Re)return"";let Oe=ge.dashArray?` stroke-dasharray="${ge.dashArray}"`:"";return`<path d="${Re}" fill="none" stroke="${ge.color}" stroke-width="${ge.strokeWidth}"${Oe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${z}" height="${re}" viewBox="0 0 ${z} ${re}" class="concurrency-svg" preserveAspectRatio="none">
        ${qe}
        ${Le}
        <line x1="0" y1="${Qe.toFixed(1)}" x2="${z}" y2="${Qe.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${mt?`<path d="${mt}" fill="rgba(94,139,255,0.14)" />`:""}
        ${ft}
      </svg>
    `},l=()=>{let z=t.tasks.length;if(z===0){D.style.paddingTop="0px",D.style.paddingBottom="0px",D.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let re=q(),X=Math.max(1,rt-Ge),ce=z>Ss,K=0,pe=z;if(ce){let P=J.clientHeight||480,oe=Math.ceil(P/re);K=Math.max(0,Math.floor(J.scrollTop/re)-8),pe=Math.min(z,K+oe+16),D.style.paddingTop=`${K*re}px`,D.style.paddingBottom=`${Math.max(0,z-pe)*re}px`}else D.style.paddingTop="0px",D.style.paddingBottom="0px";let me=O.map(P=>`<span class="gantt-gridline" style="left:${P.pct.toFixed(3)}%;"></span>`).join(""),fe=t.tasks.slice(K,pe);D.innerHTML=fe.map(P=>{let oe=P.tagIds.slice(0,1).map(R=>{let G=i.get(R);return G?`<span class="tag tag-custom" style="border-color:${s(G.color)};color:${s(G.color)};">${s(G.name)}</span>`:""}).join(""),j=P.spans.map(R=>{let G=new Date(R.startedAtUtc).getTime(),ve=R.endedAtUtc?new Date(R.endedAtUtc).getTime():p;if(ve<=Ge||G>=rt)return"";let we=Math.max(Ge,G),be=Math.min(rt,ve);if(be<=we)return"";let Fe=(we-Ge)/X*100,Le=Math.max(.45,(be-we)/X*100),qe=Xt[R.status]||"#64748b",Qe=Math.max(0,(ve-G)/1e3),mt=`${Xe[R.status]||R.status}\uFF08\u7B2C ${R.attempt} \u6B21\uFF09
${De(R.startedAtUtc)} ~ ${R.endedAtUtc?De(R.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${nt(Qe)}${R.note?`
\u8BF4\u660E\uFF1A${R.note}`:""}`;return`<div class="gantt-seg" style="left:${Fe.toFixed(3)}%;width:${Le.toFixed(3)}%;background:${qe};" title="${s(mt)}"></div>`}).join(""),te=P.currentStatus==="Failed"?"task-key-err":P.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${P.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${te}">#${P.taskId}</span>
              <span class="gantt-title" title="${s(P.title)}">${s(P.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(P.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Xe[P.currentStatus]||P.currentStatus)}</span>
              ${oe}
            </div>
          </div>
          <div class="gantt-track">
            ${me}
            <div class="gantt-bar-wrap">${j}</div>
          </div>
        </div>
      `}).join("")},I=()=>{V(),T(),l()},g=(z,re)=>{let X=_(),ce=f.getBoundingClientRect();if(X.width<=0)return;let K=z-X.left;if(K<0||K>X.width){L();return}let pe=X.left-ce.left+K,me=(ht==="collapsed"?F:H).getBoundingClientRect().top-ce.top,fe=J.getBoundingClientRect().bottom-ce.top;m.style.top=`${Math.max(0,Math.round(me))}px`,m.style.height=`${Math.max(0,Math.round(fe-me))}px`,m.style.transform=`translateX(${pe.toFixed(1)}px)`,m.classList.remove("hidden");let P=K/X.width,oe=Ge+P*(rt-Ge);h.textContent=ts(oe);let j=Math.max(58,Math.min(X.width-58,K));if(h.style.left=`${j.toFixed(0)}px`,h.classList.remove("hidden"),re&&$.length>0&&ht!=="collapsed"){let te=0;for(let Le=0;Le<x.length&&x[Le]<=oe;Le++)te=Le;let R=$[te],G=$s.map(Le=>`
        <div class="chart-tooltip-row" ${Qt.has(Le.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Le.color};"></i>${s(Le.label)}</span>
          <span class="chart-tooltip-val">${Le.pick(R)}</span>
        </div>
      `).join("");M.innerHTML=`
        <div class="chart-tooltip-time">${s(ts(oe))}</div>
        ${G}
      `,M.classList.remove("hidden");let ve=M.offsetWidth||180,we=H.getBoundingClientRect().top-ce.top+8,be=pe+12,Fe=be+ve>ce.width-8?Math.max(8,pe-ve-12):be;M.style.top=`${Math.round(we)}px`,M.style.left=`${Math.round(Fe)}px`}else M.classList.add("hidden")},L=()=>{m.classList.add("hidden"),h.classList.add("hidden"),M.classList.add("hidden")},C=(z,re=.5)=>{let X=Math.max(6e4,r-o),ce=rt-Ge,K=Math.min(X,6e4),pe=Math.max(K,Math.min(X,ce*z)),fe=Ge+ce*re-pe*re,P=fe+pe;fe<o&&(fe=o,P=Math.min(r,fe+pe)),P>r&&(P=r,fe=Math.max(o,P-pe)),Ge=fe,rt=P,I()},B=()=>{Ge=o,rt=r,I()},Z=e.querySelector("#tlToggleArchivedBtn");Z&&(Z.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(z=>{z.onclick=()=>{let re=z.dataset.tlRange;re&&re!==a.rangePreset&&a.onChangeRangePreset(re)}}),e.querySelectorAll("[data-series-toggle]").forEach(z=>{z.onclick=()=>{let re=z.dataset.seriesToggle;Qt.has(re)?(Qt.delete(re),z.classList.remove("is-hidden")):(Qt.add(re),z.classList.add("is-hidden")),T()}}),e.querySelectorAll("[data-chart-mode]").forEach(z=>{z.onclick=()=>{ht=z.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(re=>re.classList.toggle("active",re===z)),H.classList.toggle("is-mini",ht==="mini"),H.classList.toggle("is-collapsed",ht==="collapsed"),I()}}),e.querySelector("#tlZoomInBtn").onclick=()=>C(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>C(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>B(),F.ondblclick=()=>B();let U=null,Q=0,se=0;F.onmousedown=z=>{U=z.clientX,Q=Ge,se=rt;let re=ce=>{if(U===null)return;let K=Math.max(1,F.clientWidth),pe=ce.clientX-U,me=se-Q,fe=-(pe/K)*me,P=Q+fe,oe=se+fe;P<o&&(P=o,oe=o+me),oe>r&&(oe=r,P=Math.max(o,r-me)),Ge=P,rt=oe,I()},X=()=>{U=null,window.removeEventListener("mousemove",re),window.removeEventListener("mouseup",X)};window.addEventListener("mousemove",re),window.addEventListener("mouseup",X)};let he=(z,re)=>{if(re&&!z.ctrlKey&&!z.metaKey)return;z.preventDefault();let X=_(),ce=X.width>0?Math.max(0,Math.min(1,(z.clientX-X.left)/X.width)):.5;C(z.deltaY>0?1.35:.74,ce)};if(F.addEventListener("wheel",z=>he(z,!1),{passive:!1}),f.addEventListener("wheel",z=>he(z,!0),{passive:!1}),S.onmousemove=z=>g(z.clientX,!0),J.onmousemove=z=>g(z.clientX,!1),f.onmouseleave=()=>L(),D.onclick=z=>{let re=z.target.closest(".gantt-row");re&&re.dataset.taskId&&a.onSelectTask(Number(re.dataset.taskId))},J.onscroll=()=>{Ms=J.scrollTop,t.tasks.length>Ss&&l()},I(),J.scrollTop=Ms,t.tasks.length>Ss&&Ms>0&&l(),typeof ResizeObserver<"u"){let z=Math.floor(F.clientWidth);Bn=new ResizeObserver(()=>{let re=Math.floor(F.clientWidth);re>0&&Math.abs(re-z)>=6&&(z=re,I())}),Bn.observe(F)}}function za(e){La();let t=null,n=null,a=null,i="board",o=!1,r=new Set,d=new Set,c=null,b=!0,u="24h",y=new Map,w=0,f=!1,H,A="",S="",F=null,N=!1,W=!1,J="",D="normal",m="",h={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},M=document.getElementById("mainContent"),p=document.getElementById("systemAlertBar"),$=document.getElementById("batchActionBar"),x=document.getElementById("repoPopover"),O=document.getElementById("queuePopover"),_=document.getElementById("resourcePopover"),q=document.getElementById("toolsMenuPopover"),V=document.getElementById("filterPopover"),T=document.getElementById("repoBadge"),l=document.querySelector(".view-switch"),I=document.getElementById("queuePillBtn"),g=document.getElementById("resourcePillBtn"),L=document.getElementById("toolsMenuBtn"),C=document.getElementById("moreFilterBtn"),B=document.getElementById("refreshBtn"),Z=document.getElementById("createBtn"),U=document.querySelector(".filterbar"),Q=document.getElementById("filterTimePreset"),se=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),z=document.getElementById("filterCustomTo"),re=document.getElementById("filterTerminalOnly"),X=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),K=document.getElementById("filterSearch"),pe=document.getElementById("filterCountBadge"),me=document.getElementById("clearFilterBtn"),fe=document.getElementById("activeFilterCount"),P=document.getElementById("archiveBoxBtn"),oe=document.getElementById("sessionLocalBtn"),j=document.getElementById("sessionLocalBadge"),te=()=>{B.innerHTML=`${ie("refresh",13)}<span>\u5237\u65B0</span>`,Z.innerHTML=`${ie("plus",13)}<span>\u65B0\u5EFA</span>`,q.querySelectorAll("[data-menu-icon]").forEach(E=>{let ne=E.dataset.menuIcon;if(ne){let de=E.textContent||"";E.innerHTML=`${ie(ne,14)}<span>${s(de)}</span>`}});let v={system:"monitor",light:"sun",dark:"moon"};q.querySelectorAll("[data-theme-pref]").forEach(E=>{let ne=E.dataset.themePref,de=E.textContent||"";E.innerHTML=`${ie(v[ne],12)}<span>${s(de)}</span>`})},R=()=>{let v=Ca(),E=ys();q.querySelectorAll("[data-theme-pref]").forEach(ne=>{ne.classList.toggle("active",ne.dataset.themePref===v)}),L.title=`\u5916\u89C2\u4E3B\u9898\uFF08${bs(v,E)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};te(),R(),Ra(()=>{R(),i==="timeline"&&t&&n&&ue(t)&&dt()}),q.querySelectorAll("[data-theme-pref]").forEach(v=>{v.onclick=()=>{let E=v.dataset.themePref,ne=Aa(E);k(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${bs(E,ne)}`)}}),ra();let G=v=>{for(let E of[x,O,_,q,V])E!==v&&E.classList.add("hidden")},ve=()=>{be(),o=!1,r.clear(),d.clear(),c=null,y.clear(),h.selectedTagId=null,h.search="",X.value="",K.value="",n=null,A="",S=""},we=ha(e,{onRepositoryChanged:async()=>{ve(),await ye(!1,!0)},onUserConfigUpdated:async()=>{await ye(!1,!0)}}),be=()=>{a=null,Qs(),xe("detailDrawer")};Ae({id:"detailDrawer",onClose:be,hasUnsavedChanges:Js,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"attachModal",onClose:()=>xe("attachModal"),hasUnsavedChanges:()=>{let v=document.getElementById("attachModal");if(!v||v.classList.contains("hidden"))return!1;let E=document.getElementById("inAttachSessionId").value.trim(),ne=document.getElementById("inAttachTitle").value.trim(),de=document.getElementById("inAttachDesc").value.trim();return!!(E||ne||de)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"perfPlanModal",onClose:()=>xe("perfPlanModal")}),Ae({id:"fastForwardModal",onClose:()=>xe("fastForwardModal")});let Fe=()=>{we.open(t,"user")},Le=Ma(e,async()=>{await ye(!1,!0)},Fe),qe=Hs(e,async v=>{v&&(d.clear(),c=null),await ye(!1,!0)},Fe),Qe=Sa(e,async()=>{await ye(!1,!0)}),mt=la(e,async()=>{await ye(!1,!0)},Fe),ft=aa(e),ge=ia(e),Re=xa(e,(v,E)=>{ue(t)&&Le.openCreate(t,null,{title:v,description:E})}),Oe=ba(e,{onOpenUpdateFeedSettings:()=>{we.open(t,"user")},onReconnectingChange:(v,E)=>{W=v,J=E||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let ne=(t?.snapshot?.scheduledTasks||[]).filter(de=>de.hasOverlapWarning);Be(ne)},onStatusLoaded:v=>{let E=document.getElementById("menuUpdateMeta");if(E){let ne=ot(v.currentVersion);E.textContent=v.lastCheck?.hasUpdate?`${ne} \xB7 \u6709\u65B0\u7248`:ne}},onUpdateCompleted:async()=>{await ye(!1,!0)}}),Ke=wa(e,{onLifecycleModeChange:(v,E)=>{D=v,m=E||"";let ne=(t?.snapshot?.scheduledTasks||[]).filter(de=>de.hasOverlapWarning);Be(ne)},onRestartCompleted:async()=>{await ye(!1,!0)}}),Je=va(e,async()=>{await ye(!1,!0)},v=>{_e(v,!1)},Fe),ze=ya(e,{onCountsChanged:(v,E)=>{let ne=document.getElementById("menuSessionLocalMeta");ne&&(ne.textContent=E>0?`\u26A0 ${E} \u5F85\u5BA1`:v>0?`${v} \u8FD0\u884C`:""),E>0?(j.textContent=String(E),j.classList.remove("hidden"),oe.classList.add("btn-warn")):v>0?(j.textContent=String(v),j.classList.remove("hidden"),oe.classList.remove("btn-warn")):(j.classList.add("hidden"),oe.classList.remove("btn-warn"))},onOpenLibrary:v=>{st.open(v)}}),st=Ia(e,{onLibraryChanged:async()=>{await ye(!1,!0)},onStartSessionLocal:v=>{ze.open(v)}}),le={onSelectTask:v=>{_e(v,!1)},onUpdateRuntime:async(v,E,ne,de,Ie)=>{try{await e.updateRuntime(v,E,ne,de,Ie),Ie&&k("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await ye(!1,!0)}catch(Ee){k(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Ee.message}`)}},onProbeAntigravity:async()=>{try{let v=await e.probeAntigravity();return k(v.message||(v.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await ye(!1,!0),v}catch(v){return k(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${v.message}`),null}},onConnectAntigravity:async v=>{try{let E=await e.connectAntigravity(v);return k(E.message||(E.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),E.connected&&await ye(!1,!0),E}catch(E){return k(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${E.message}`),null}},onProbeAdapter:async v=>{try{let E=await e.probeAdapter(v),ne=E.connected?`${v} \u8FDE\u63A5\u6B63\u5E38`:`${v} \u672A\u8FDE\u63A5`,de=typeof E.syncedModelCount=="number"&&E.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${E.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return k(`${E.message||ne}${de}`),await ye(!1,!0),E}catch(E){return k(`\u68C0\u6D4B ${v} \u8FDE\u63A5\u5931\u8D25\uFF1A${E.message}`),null}},onRefreshAdapterModels:async v=>{try{let E=await e.refreshAdapterModels(v),ne=E.models?.length??0;return k(`\u5DF2\u5237\u65B0 ${E.adapterName||v} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${ne} \u4E2A\u6A21\u578B\uFF09`),await ye(!1,!0),E}catch(E){return k(`\u5237\u65B0 ${v} \u6A21\u578B\u5931\u8D25\uFF1A${E.message}`),null}},onApplyPerformancePreset:async v=>{try{let E=await e.applyPerformancePreset(v,!1);k(E.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${E.record.presetName}\u300D\uFF1A${E.record.summary}`:`\u9884\u8BBE\u300C${E.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${E.record.errorMessage||E.record.summary}`),await ye(!1,!0)}catch(E){k(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${E.message}`)}},onOpenPerformancePlanModal:()=>{G(),ke()},onOpenTestProfilerModal:()=>{G(),ue(t)&&Re.open(t)},onShowToast:v=>{k(v)}},ee={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async v=>{let E=await e.setPerformancePlanEnabled(v);return await ye(!0,!0),E},onSavePreset:async v=>{let E=await e.savePerformancePreset(v);return await ye(!0,!0),E.snapshot},onDeletePreset:async v=>{let E=await e.deletePerformancePreset(v);return await ye(!0,!0),E},onApplyPreset:async(v,E)=>{let ne=await e.applyPerformancePreset(v,E);return await ye(!0,!0),ne},onSaveRule:async v=>{let E=await e.savePerformanceRule(v);return await ye(!0,!0),E.snapshot},onDeleteRule:async v=>{let E=await e.deletePerformanceRule(v);return await ye(!0,!0),E},onToggleRule:async(v,E)=>{let ne=await e.togglePerformanceRule(v,E);return await ye(!0,!0),ne.snapshot},onApplyTemplate:async v=>{let E=await e.applyPerformanceTemplate(v);return await ye(!0,!0),E},onConfirm:(v,E,ne="\u786E\u5B9A",de=!1)=>je(E,v,ne,de),onShowToast:v=>k(v)};async function ke(){Ce("perfPlanModal"),t?.performancePlan&&it(t.performancePlan,ee);try{let v=await e.getPerformancePlans();it(v,ee)}catch(v){k(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${v.message}`)}}function Me(){if(!t||!t.snapshot){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let v=document.getElementById("fastForwardTargetHint");v&&(v.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ce("fastForwardModal")}async function Ne(){if(!ue(t)){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?dt():(o=!0,await ye(!1,!0)),window.requestAnimationFrame(()=>{Oa(M,"archived")})}function Ue(v){let E=v.snapshot?(()=>{let{generatedAtUtc:ne,...de}=v.snapshot;return de})():null;return JSON.stringify({hasActiveRepository:v.hasActiveRepository!==!1&&!!v.snapshot,activeRepositoryId:v.activeRepositoryId??null,repositories:v.repositories??[],userConfig:v.userConfig??null,snapshot:E,adapters:v.adapters,modelsByAdapter:v.modelsByAdapter,connectedWaiterTaskIds:v.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:v.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:v.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:v.pendingMergeRetryTaskIds,testQueue:v.testQueue,mergeQueue:v.mergeQueue,performancePlan:v.performancePlan})}function Pe(v,E){if(t){k(`${v}\uFF1A${E}`);return}Pn(M),M.className="tree-page",M.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(v)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(E)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let ne=document.getElementById("retryBootBtn");ne&&(ne.onclick=()=>{ye(!1,!0)})}function ue(v){return!!(v&&v.hasActiveRepository!==!1&&v.snapshot)}function $e(){if(!t)return;let v=t.repositories||[],E=document.getElementById("menuRepoMgrMeta");E&&(E.textContent=v.length>0?`${v.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let ne=document.getElementById("menuPerfPlanMeta");if(ne){let We=t.performancePlan;We?We.enabled?We.nextTrigger?ne.textContent=`\u4E0B\u6B21 ${We.nextTrigger.displayText}`:ne.textContent=We.presets.length>0?`${We.presets.length} \u9884\u8BBE`:"":ne.textContent="\u5DF2\u505C\u7528":ne.textContent=""}if(!ue(t)){T.textContent=v.length>0?`\u9009\u62E9\u4ED3\u5E93 (${v.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",l.classList.add("hidden"),U.classList.add("hidden"),W||D!=="normal"?Be([]):p.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let We=(t.adapters||[]).filter(Zn=>Zn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${We}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",I.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),P.textContent="\u5DF2\u5F52\u6863 (0)",P.classList.add("hidden"),_.classList.contains("hidden")||Vn(_,t,le),x.classList.contains("hidden")||_n(x,t,Wt);return}l.classList.remove("hidden"),U.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:de,testQueue:Ie,mergeQueue:Ee}=t;T.textContent=`${de.repositoryName} \xB7 ${de.baseBranch} \u25BE`;let et=Math.max(1,de.totalLogicalProcessors??16),pt=de.testMaxCpuCores??0,ct=pt>0&&pt<et?`${pt}\u6838`:"\u6EE1\u6838",xt=document.getElementById("slotLiveDot");xt.className=de.dispatchPaused?"live-dot is-warn":de.activeSlotCount>0?"live-dot is-run":"live-dot";let bt=t.performancePlan?.currentMaxCpuPerformancePercent,Dt=bt!=null&&bt<100?` \xB7 CPU ${bt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${de.activeSlotCount}/${de.maxConcurrency} \xB7 ${ct}${Dt}`;let $t=t.performancePlan?.recentEvents?.[0];N?$t&&$t.eventId!==F&&(F=$t.eventId,$t.triggerSource==="schedule"&&k(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${$t.presetName}\u300D\uFF1A${$t.summary}`)):(N=!0,F=$t?.eventId||null);let Ft=Ee?.active,He=Ee?.queued?.length??0,Jt=Ie?.running||[],_t=Ie?.queued?.length??0,Te=document.getElementById("queueLiveDot"),Ye=document.getElementById("queuePillText");if(I.classList.remove("is-active","is-test-running","is-warn"),Ft){I.classList.add("is-active"),Te.className="live-dot is-merge";let We=He+_t;Ye.textContent=`\u5408\u5165 #${Ft.taskId} ${Ft.stageLabel}${We>0?` (+${We})`:""}`}else if(Jt.length>0){I.classList.add("is-test-running"),Te.className="live-dot is-test";let We=Jt[0],Zn=(We.totalStepCount||0)>0?` ${Math.min(We.currentStepIndex||(We.completedStepCount||0)+1,We.totalStepCount)}/${We.totalStepCount}`:"",Ya=We.estimatedRemainingMs?` ~${Ve(We.estimatedRemainingMs)}`:"",Ps=Math.max(0,Jt.length-1)+_t+He;Ye.textContent=`\u6D4B\u8BD5 #${We.taskId}${Zn}${Ya}${Ps>0?` (+${Ps})`:""}`}else He>0||_t>0?(I.classList.add("is-warn"),Te.className="live-dot is-warn",Ye.textContent=`\u961F\u5217\u7B49\u5F85 ${He+_t}`):(Te.className="live-dot",Ye.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let kt=document.getElementById("pauseDispatchBtn");kt.innerHTML=de.dispatchPaused?`${ie("play",12)}<span>\u6062\u590D</span>`:`${ie("pause",12)}<span>\u6682\u505C</span>`,kt.className=de.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Yt=de.scheduledTasks||[],mn=Yt.filter(We=>We.hasOverlapWarning),xs=Yt.filter(We=>We.enabled).length;document.getElementById("menuScheduleMeta").textContent=mn.length>0?`\u26A0 ${mn.length} \u544A\u8B66`:xs>0?`${xs} \u542F\u7528`:"";let Jn=document.getElementById("toolsAlertBadge");mn.length>0?(Jn.textContent=String(mn.length),Jn.classList.remove("hidden")):Jn.classList.add("hidden");let Ka=de.archivedTaskCount??0;P.textContent=`\u5DF2\u5F52\u6863 (${Ka})`,P.classList.toggle("hidden",i!=="board");let Ga=St(de.tags||[]),Qa=h.selectedTagId!==null?String(h.selectedTagId):"";X.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Ga.map(We=>`<option value="${We.tag.id}">${"\u3000".repeat(We.depth)}${s(We.tag.name)}</option>`)].join(""),X.value=Qa;let Zt=0;h.timePreset!=="all"&&Zt++,h.filterTerminalOnly||Zt++,h.includeChildTags||Zt++,fe.textContent=String(Zt),fe.classList.toggle("hidden",Zt===0);let Ja=Zt>0||!!h.search.trim()||h.selectedTagId!==null;me.classList.toggle("hidden",!Ja);let Yn=de.activeTotalTaskCount??de.tasks.filter(We=>!We.isArchived).length,Is=de.tasks.filter(We=>!We.isArchived).length;pe.textContent=Is===Yn?`\u6D3B\u8DC3 ${Yn} \u6761`:`\u663E\u793A ${Is} / ${Yn} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Be(mn),yt(),O.classList.contains("hidden")||ms(O,t,le),_.classList.contains("hidden")||Vn(_,t,le),x.classList.contains("hidden")||_n(x,t,Wt)}function Be(v){if(W){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ie("refresh",12)}<span>${s(J||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let Ee=p.querySelector("#alertOpenUpdateModalBtn");Ee&&(Ee.onclick=()=>Oe.open());return}if(D==="restarting"){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ie("refresh",12)}<span>${s(m||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let Ee=p.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Ke.open());return}if(D==="stopped"){p.classList.remove("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ie("power",12)}<span>${s(m||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let Ee=p.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Ke.open());let et=p.querySelector("#alertReconnectSystemBtn");et&&(et.onclick=()=>{Ke.reconnect()});return}if(p.classList.remove("is-reconnecting"),!t||!ue(t)){p.classList.add("hidden"),p.innerHTML="";return}let{snapshot:E}=t,ne=[];E.mergeLockTaskId&&ne.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${E.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${ie("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${E.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Ee of v)ne.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Ee.lastTaskId||0}" title="${s(Ee.overlapWarningMessage||"")}">
          ${ie("alert",12)}<span>\u5B9A\u65F6\u300C${s(Ee.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Ee.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let de=E.staleSessionTaskIds||[];if(de.length>0&&ne.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${de[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${ie("alert",12)}<span>${de.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${de.slice(0,3).join(", #")}${de.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),ne.length===0){p.classList.add("hidden"),p.innerHTML="";return}p.classList.remove("hidden"),p.innerHTML=`
      <div class="alert-strip-items">${ne.join("")}</div>
      ${v.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,p.querySelectorAll("[data-alert-unlock-lock]").forEach(Ee=>{Ee.onclick=()=>{let et=Number(Ee.dataset.alertUnlockLock);(async()=>await je(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${et} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&le.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),p.querySelectorAll("[data-alert-schedule-task]").forEach(Ee=>{Ee.onclick=()=>{let et=Number(Ee.dataset.alertScheduleTask);et>0?_e(et,!1):t&&Je.open(t)}}),p.querySelectorAll("[data-alert-jump-task]").forEach(Ee=>{Ee.onclick=()=>{_e(Number(Ee.dataset.alertJumpTask),!1)}});let Ie=p.querySelector("#alertOpenScheduleBtn");Ie&&(Ie.onclick=()=>{t&&Je.open(t)})}function yt(){if(!t||!ue(t)||i!=="board"){$.classList.add("hidden"),$.innerHTML="";return}let v=t.snapshot.tasks||[],E=new Map(v.map(Te=>[Te.id,Te]));for(let Te of[...d])E.has(Te)||d.delete(Te);if(d.size===0){$.classList.add("hidden"),$.innerHTML="";return}let ne=[...d].map(Te=>E.get(Te)).filter(Te=>!!Te),de=ne.filter(Te=>Te.status!=="Done"&&Te.status!=="Cancelled"),Ie=ne.filter(Te=>!Te.isArchived&&Te.status==="Draft"),Ee=ne.filter(Te=>!Te.isArchived&&(Te.status==="Failed"||Te.status==="Cancelled")),et=ne.filter(Te=>!Te.isArchived),pt=ne.filter(Te=>!!Te.isArchived),ct=ne.filter(Te=>!Te.isArchived&&Te.status!=="Done"&&Te.status!=="Cancelled"),xt=v.filter(Te=>!Te.isArchived&&["Draft","Blocked","Queued"].includes(Te.status));$.classList.remove("hidden"),$.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${ne.length}</strong> \u6761\u5DE5\u5355</span>
        ${xt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${xt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${v.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${de.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${ie("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${de.length>0?` (${de.length})`:""}</span></button>
        ${Ie.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${ie("play",12)}<span>\u53D1\u5E03 (${Ie.length})</span></button>`:""}
        ${Ee.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${ie("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${Ee.length})</span></button>`:""}
        ${et.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${ie("archive",12)}<span>\u5F52\u6863 (${et.length})</span></button>`:""}
        ${pt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${ie("archive-restore",12)}<span>\u6062\u590D (${pt.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${ie("x",12)}<span>\u64A4\u9500 (${ct.length})</span></button>`:""}
      </div>
    `;let bt=$.querySelector("#batchSelectNotStartedBtn");bt&&(bt.onclick=()=>{d.clear();for(let Te of xt)d.add(Te.id);dt()}),$.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Te of v)d.add(Te.id);dt()},$.querySelector("#batchClearSelectionBtn").onclick=()=>{d.clear(),c=null,dt()};let Dt=$.querySelector("#batchOpenEditBtn");Dt&&(Dt.onclick=()=>{t&&ne.length>0&&qe.open(t,ne)});let $t=$.querySelector("#batchPublishBtn");$t&&($t.onclick=()=>{(async()=>{try{let Te=await e.batchUpdateTasks({taskIds:Ie.map(Ye=>Ye.id),publishDrafts:!0});k(Te.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${Te.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),d.clear(),await ye(!1,!0)}catch(Te){k(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${Te.message}`)}})()});let Ft=$.querySelector("#batchRetryBtn");Ft&&(Ft.onclick=()=>{(async()=>{let Te=0,Ye=0;for(let kt of Ee)try{await e.retryTask(kt.id),Te++}catch{Ye++}k(Ye===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${Te} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${Te} \u6761\u5DE5\u5355\uFF0C${Ye} \u6761\u5931\u8D25`),d.clear(),await ye(!1,!0)})()});let He=$.querySelector("#batchArchiveBtn");He&&(He.onclick=()=>{(async()=>{if(await je(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${et.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ye=et.map(Yt=>Yt.id),kt=await e.archiveTasksBatch(Ye,!0);a!==null&&Ye.includes(a)&&be(),k(kt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ye.length} \u6761\u5DE5\u5355`),d.clear(),await ye(!1,!0)}catch(Ye){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ye.message}`)}})()});let Jt=$.querySelector("#batchUnarchiveBtn");Jt&&(Jt.onclick=()=>{(async()=>{try{let Te=pt.map(kt=>kt.id),Ye=await e.archiveTasksBatch(Te,!1);k(Ye.message||`\u5DF2\u6279\u91CF\u6062\u590D ${Te.length} \u6761\u5DE5\u5355`),d.clear(),await ye(!1,!0)}catch(Te){k(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${Te.message}`)}})()});let _t=$.querySelector("#batchCancelBtn");_t&&(_t.onclick=()=>{(async()=>{if(!await je(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${ct.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ye=0,kt=0;for(let Yt of ct)try{await e.cancelTask(Yt.id,"KeepDependentsBlocked",!1),Ye++}catch{kt++}k(kt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ye} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ye} \u6761\u5DE5\u5355\uFF0C${kt} \u6761\u5931\u8D25`),d.clear(),await ye(!1,!0)})()})}function dt(){if(t){if($e(),!ue(t)){$.classList.add("hidden"),Pn(M),ga(M,t,e,{onRepositoryChanged:async()=>{ve(),await ye(!1,!0)},onUserConfigUpdated:async()=>{await ye(!1,!0)},onOpenWorkflowLibrary:()=>{st.open()},onOpenSessionLocal:()=>{ze.open()}});return}i==="board"?Ua(M,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:d},{onSelectTask:v=>{_e(v,!1)},onToggleTaskSelection:(v,E,ne,de)=>{if(ne&&c!==null&&de.length>0){let Ie=de.indexOf(c),Ee=de.indexOf(v);if(Ie>=0&&Ee>=0){let et=Math.min(Ie,Ee),pt=Math.max(Ie,Ee);for(let ct=et;ct<=pt;ct++)E?d.add(de[ct]):d.delete(de[ct])}else E?d.add(v):d.delete(v)}else E?d.add(v):d.delete(v);c=v,dt()},onToggleSectionSelection:(v,E)=>{for(let ne of v)E?d.add(ne):d.delete(ne);dt()},onOpenTaskFolder:v=>{(async()=>{try{let E=await e.openTaskStorageFolder(v);k(E.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${v} \u6587\u4EF6\u7A7A\u95F4`)}catch(E){k(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${E.message}`)}})()},onForceWake:v=>{(async()=>{try{await e.forceWake(v,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${v} \u5DF2\u5F3A\u5236\u5524\u9192`),await ye(!1,!0)}catch(E){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${E.message}`)}})()},onApprovePlan:v=>{(async()=>{try{await e.approvePlan(v,!0),k(`\u5DE5\u5355 #${v} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await ye(!1,!0)}catch(E){k(`\u6279\u51C6\u5931\u8D25\uFF1A${E.message}`)}})()},onRetryTask:v=>{(async()=>{try{await e.retryTask(v),k(`\u5DE5\u5355 #${v} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await ye(!1,!0)}catch(E){k(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${E.message}`)}})()},onStartTaskNow:v=>{(async()=>{try{await e.startTaskNow(v),k(`\u5DE5\u5355 #${v} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await ye(!1,!0)}catch(E){k(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${E.message}`)}})()},onArchiveTask:(v,E)=>{(async()=>{try{let ne=await e.archiveTask(v,E);k(ne.message||(E?`\u5DE5\u5355 #${v} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${v} \u5DF2\u53D6\u6D88\u5F52\u6863`)),E&&a===v&&be(),await ye(!1,!0)}catch(ne){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ne.message}`)}})()},onBulkArchiveDone:v=>{v.length&&(async()=>{k(`\u6B63\u5728\u5F52\u6863 ${v.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let E=await e.archiveTasksBatch(v,!0);a!==null&&v.includes(a)&&be(),k(E.message||`\u5DF2\u5F52\u6863 ${E.archivedTaskCount??v.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await ye(!1,!0)}catch(E){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${E.message}`)}})()},onToggleTreeNode:v=>{r.has(v)?r.delete(v):r.add(v),dt()},onSetTreeCollapsedAll:(v,E)=>{for(let ne of v)E?r.add(ne):r.delete(ne);dt()},onToggleArchivedSection:()=>{o=!o,ye(!1,!0)}}):(Pn(M),n?_a(M,n,t.snapshot.tags||[],{onSelectTask:v=>{_e(v,!1)},includeArchived:b,onToggleIncludeArchived:()=>{b=!b,ye(!1,!0)},rangePreset:h.timePreset!=="all"?h.timePreset==="custom"?"custom":h.timePreset:u,onChangeRangePreset:v=>{u=v,h.timePreset!=="all"&&(h.timePreset="all",Q.value="all",se.classList.add("hidden")),ye(!1,!0)}}):(M.className="tree-page",M.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),dn(),Le.refresh(t),qe.refresh(t),Qe.refresh(t),mt.refresh(t),Je.refresh(t)}}function pn(v,E){if(y.delete(v),y.set(v,E),y.size>40){let ne=y.keys().next().value;ne!==void 0&&y.delete(ne)}}function Qn(v){let E=t?.snapshot;if(!E)return null;let ne=E.tasks||[],de=ne.find(He=>He.id===v);if(!de)return null;let Ie=new Map(ne.map(He=>[He.id,He])),Ee=new Map((E.tags||[]).map(He=>[He.id,He])),et=de.parentTaskId?Ie.get(de.parentTaskId)??null:null,pt=ne.filter(He=>He.parentTaskId===v),ct=ne.filter(He=>(He.dependencyIds||[]).includes(v)),xt=(de.dependencyIds||[]).map(He=>Ie.get(He)).filter(He=>!!He).map(He=>({taskId:He.id,title:He.title,status:He.status,mergedCommitHash:He.mergedCommitHash??null})),bt=(de.tagIds||[]).map(He=>Ee.get(He)).filter(He=>!!He),Dt=t?.testQueue,Ft=[...Dt?.running||[],...Dt?.queued||[],...Dt?.recentCompleted||[]].find(He=>He.taskId===v)??null;return{detail:{task:de,parentTask:et,subtasks:pt,subtaskProgress:E.subtaskProgressByTaskId?.[String(v)]??null,tags:bt,prerequisites:xt,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:E.unreadMessageCounts?.[String(v)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(v),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(v),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(v),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(v),isStaleSession:(E.staleSessionTaskIds||[]).includes(v),sessionActivity:E.sessionActivities?.[String(v)]??null,latestTestRun:Ft}}function Y(v){let E=new Map((t?.snapshot.tasks||[]).map(Ie=>[Ie.id,Ie])),ne=t?.mergeQueue?.active??null,de=t?.mergeQueue?.queued?.find(Ie=>Ie.taskId===v.detail.task.id);Ys(v,e,{onRefresh:()=>ye(!0,!0),onSelectTask:Ie=>{_e(Ie,!1)},onEditTask:(Ie,Ee)=>{t&&Le.openEdit(t,Ie,Ee)},onCreateSubtask:Ie=>{t&&Le.openCreate(t,Ie)},onOpenDocument:Ie=>{ft.openDocument(Ie)},onOpenTaskLogs:Ie=>{ge.openLiveLogs(Ie)},onOpenTestLogFile:Ie=>{let Ee=Ie.startsWith("run-")?`${Ie}.log`:`run-${Ie}.log`;ge.openLogFile("test",Ee)},onCloseDrawer:be},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:E,activeMerge:ne,mergeQueueEntry:de}),dn()}async function _e(v,E){if(E){let de=document.getElementById("detailDrawer");if(!de||de.classList.contains("hidden"))return}let ne=++w;if(a=v,!E){let de=y.get(v),Ie=de??Qn(v);if(Ie&&(Y(Ie),!de)){let Ee=document.getElementById("detailSlotEvents");Ee&&(Ee.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let de=await e.getTask(v);if(ne!==w||a!==v)return;pn(v,de),Y(de)}catch(de){if(W||D!=="normal")return;!E&&ne===w&&a===v&&k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${de.message}`)}}async function ye(v=!1,E=!1){if(!f&&!(v&&D==="stopped")){f=!0;try{let ne=ns(h,o),de=await e.getSnapshot(ne),Ie=Ue(de),Ee=E||!t||Ie!==A;t=de,A=Ie;let et=!1;if(i==="timeline"&&ue(t)){let pt=h.timePreset==="all"?{...h,timePreset:u}:h,ct=ns(pt,b),xt=await e.getTimeline(ct),bt=JSON.stringify(xt);et=E||!n||bt!==S,n=xt,S=bt}Ee||et?dt():$e(),a!==null&&ue(t)&&await _e(a,!0),st.refreshIfOpen(),ze.refreshIfOpen()}catch(ne){if(W||D!=="normal")return;let de=ne.message||String(ne);t?v||k(`\u5237\u65B0\u5931\u8D25\uFF1A${de}`):Pe("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",de)}finally{f=!1}}}let tt=(v,E,ne,de="auto")=>{let Ie=v.classList.contains("hidden");if(G(v),!Ie){v.classList.add("hidden");return}ne&&ne(),v.classList.remove("hidden"),ua(v,E,de)},Wt={onSwitchRepo:async v=>{try{let E=await e.switchRepository(v);k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${E.repository.name}`),ve(),await ye(!1,!0)}catch(E){k(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${E.message}`)}},onOpenManager:v=>{we.open(t,v)}};T.onclick=v=>{v.stopPropagation(),tt(x,T,()=>{t&&_n(x,t,Wt)},"left")},I.onclick=v=>{if(v.stopPropagation(),!ue(t)){we.open(t,"repos");return}tt(O,I,()=>{t&&ms(O,t,le)},"right")},g.onclick=v=>{v.stopPropagation(),tt(_,g,()=>{t&&Vn(_,t,le)},"right")},L.onclick=v=>{v.stopPropagation(),tt(q,L,void 0,"right")},C.onclick=v=>{v.stopPropagation(),tt(V,C,void 0,"left")},window.addEventListener("resize",()=>G()),document.addEventListener("click",v=>{let E=v.target;!x.contains(E)&&!O.contains(E)&&!_.contains(E)&&!q.contains(E)&&!V.contains(E)&&G()}),B.onclick=()=>{ye(!1,!0)},Z.onclick=()=>{G(),ue(t)&&Le.openCreate(t,null)},oe.onclick=()=>{G(),ze.open()},P.onclick=()=>{G(),Ne()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{G(),st.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{G(),ze.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{G(),we.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{G(),ke()},document.getElementById("menuTestProfilerBtn").onclick=()=>{G(),ue(t)?Re.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{G(),Me()},document.getElementById("menuScheduleBtn").onclick=()=>{G(),ue(t)?Je.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{G(),ue(t)?Qe.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{G(),ue(t)?mt.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{G(),ge.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{G(),Oe.open()},document.getElementById("menuSystemBtn").onclick=()=>{G(),Ke.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(G(),!ue(t)){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Ce("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>xe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let v=document.getElementById("confirmFastForwardBtn"),E=document.getElementById("fastForwardCleanUntracked").checked;v.disabled=!0,v.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(E).then(ne=>(xe("fastForwardModal"),k(ne.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),ye(!1,!0))).catch(ne=>{k(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${ne.message}`)}).finally(()=>{v.disabled=!1,v.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Cn("detailDrawer","button")};let wt=v=>{i!==v&&(i=v,dt(),v==="timeline"&&ye(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>wt("board"),document.getElementById("viewTimelineBtn").onclick=()=>wt("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let v=!t.snapshot.dispatchPaused;le.onUpdateRuntime(v).then(()=>{k(v?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},Q.onchange=()=>{h.timePreset=Q.value,se.classList.toggle("hidden",h.timePreset!=="custom"),ye(!1,!0)},he.onchange=()=>{h.customFrom=he.value,ye(!1,!0)},z.onchange=()=>{h.customTo=z.value,ye(!1,!0)},re.onchange=()=>{h.filterTerminalOnly=re.checked,ye(!1,!0)},X.onchange=()=>{h.selectedTagId=X.value?Number(X.value):null,ye(!1,!0)},ce.onchange=()=>{h.includeChildTags=ce.checked,ye(!1,!0)},K.oninput=()=>{h.search=K.value,window.clearTimeout(H),H=window.setTimeout(()=>{ye(!0,!0)},250)},me.onclick=()=>{h.timePreset="all",h.customFrom="",h.customTo="",h.filterTerminalOnly=!0,h.search="",h.selectedTagId=null,h.includeChildTags=!0,Q.value="all",se.classList.add("hidden"),he.value="",z.value="",re.checked=!0,X.value="",ce.checked=!0,K.value="",ye(!1,!0)},document.getElementById("attachForm").addEventListener("submit",v=>{v.preventDefault(),(async()=>{try{let E=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,xe("attachModal"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${E.id}`),await ye(!1,!0)}catch(E){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${E.message}`)}})()}),window.addEventListener("keydown",v=>{if(v.key==="Escape"){G(),es()===null&&d.size>0&&(d.clear(),c=null,dt());return}if(es()!==null)return;let E=v.target?.tagName;E==="INPUT"||E==="TEXTAREA"||E==="SELECT"||v.ctrlKey||v.metaKey||v.altKey||(v.key==="/"?(v.preventDefault(),K.focus(),K.select()):v.key==="1"?wt("board"):v.key==="2"&&wt("timeline"))}),window.addEventListener("error",v=>{Pe("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",v.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",v=>{if(W||D!=="normal")return;let E=v.reason instanceof Error?v.reason.message:String(v.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Pe("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",E)}),(async()=>{try{await e.connect(v=>{t=v,A=Ue(v),dt()},()=>{ye(!0,!1)},v=>{let E=document.getElementById("bootSubText");E&&!t&&(E.textContent=v)}),t||await ye(!1,!0),Oe.loadInitialStatus()}catch(v){Pe("\u8FDE\u63A5 AgentBoard \u5931\u8D25",v.message||String(v))}})()}function vt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function ae(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Gn=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ae(`/api/board${vt(t)}`)}listArchivedTasks(t){return ae(`/api/tasks/archived${vt(t)}`)}getTask(t){return ae(`/api/tasks/${t}`)}createTask(t){return ae("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ae(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ae("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ae("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ae(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ae(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ae(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ae(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ae(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return ae(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ae(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ae(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ae(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ae(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ae("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return ae(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return ae(`/api/workflows${vt(t)}`)}getWorkflow(t){return ae(`/api/workflows/item${vt({ref:t})}`)}validateWorkflow(t){return ae("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ae("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ae("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ae(`/api/workflows/item${vt({ref:t,layer:n})}`,{method:"DELETE"})}listWorkflowRuns(t={}){return ae(`/api/workflows/runs${vt({carrier:t.carrier??"session_local",status:t.status,activeOnly:t.activeOnly,limit:t.limit,offset:t.offset})}`)}startSessionLocalWorkflow(t){return ae("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ae(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ae(`/api/analytics/timeline${vt(t)}`)}inspectCommits(t){return ae(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return ae(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return ae(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return ae(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ae(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ae(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ae(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ae(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ae(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return ae(`/api/logs${vt(t)}`)}listLogFiles(t="all"){return ae(`/api/logs/files${vt({kind:t})}`)}readLogFileTail(t,n,a=400){return ae(`/api/logs/files/content${vt({kind:t,file:n,tailLines:a})}`)}createTag(t){return ae("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ae(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ae(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ae("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return ae("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return ae(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return ae("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return ae("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return ae("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ae("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ae("/api/performance-plans")}setPerformancePlanEnabled(t){return ae("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ae("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ae("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ae("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ae("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ae(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ae(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ae(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ae(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ae(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ae("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ae("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ae(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ae(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ae("/api/repos")}addOrCreateRepository(t){return ae("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ae(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ae(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ae(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ae("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ae(`/api/fs/browse${vt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ae("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ae("/api/update/status")}checkForUpdates(){return ae("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ae("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ae("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ae("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ae("/api/system/status")}restartSystem(){return ae("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ae("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return ae(`/api/tests/profiler${vt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ae(`/api/tests/smart-config/preview${vt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ae("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};za(new Gn);})();
