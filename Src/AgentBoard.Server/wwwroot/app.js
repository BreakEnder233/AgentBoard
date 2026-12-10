(()=>{var ua={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'};function ne(e,t=14,n=""){let s=ua[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var pa=1e3,ma=10,Xt=new Map,We=[],Ht=new Map,Kn=!1;function xn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Qn(){We.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(pa+t*ma))})}function ga(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Gn(){Kn||(Kn=!0,window.addEventListener("keydown",e=>{if(We.length===0)return;let t=We[We.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){We.pop();return}if(e.key==="Escape"){if(Xt.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),en(t.id,"escape");return}if(e.key==="Tab"){let s=xn(n);if(s.length===0)return;let r=s[0],a=s[s.length-1],i=document.activeElement;!i||!n.contains(i)?(e.preventDefault(),(e.shiftKey?a:r).focus()):e.shiftKey&&i===r?(e.preventDefault(),a.focus()):!e.shiftKey&&i===a&&(e.preventDefault(),r.focus())}},!0))}function Ce(e){Gn(),Xt.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Ht.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Ht.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Ht.get(e.id)===!0;Ht.set(e.id,!1),s&&n.target===t&&en(e.id,"backdrop")}))}function Pe(e,t){Gn(),Xt.has(e)||Ce({id:e});let n=document.getElementById(e);if(!n)return;let s=We.findIndex(i=>i.id===e),r=null;if(s>=0)r=We[s].openerEl,We.splice(s,1);else{let i=document.activeElement;i&&!n.contains(i)&&(r=i)}if(We.push({id:e,openerEl:r}),Qn(),n.classList.remove("hidden"),t?.focusSelector){let i=n.querySelector(t.focusSelector);if(i){i.focus();return}}let a=document.activeElement;if(!a||!n.contains(a)){let i=n.querySelector("[autofocus]")||xn(n)[0];i?i.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ye(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Ht.delete(e);let n=We.findIndex(r=>r.id===e),s=null;if(n>=0&&(s=We[n].openerEl,We.splice(n,1)),Qn(),s&&s.isConnected&&We.length===0)s.focus();else if(We.length>0){let r=document.getElementById(We[We.length-1].id);r&&!r.contains(document.activeElement)&&xn(r)[0]?.focus()}}function en(e,t="button"){let n=Xt.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(ga(s),v(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||ye(e)):ye(e),!0)}function tn(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Jn(){for(let e=We.length-1;e>=0;e--){let t=We[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Ge(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(a=>a.isAvailable)?.name?.trim();if(s)return s;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var Ue={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},wt={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Xn={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ot(e){return e?e.slice(0,10):""}function Be(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function nn(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${r}`;let a=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${a}-${i} ${s}:${r}`}function Sn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),i=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${r}:${a}:${i}`}function qe(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let r=Math.floor(n/60),a=n%60;return a>0?`${r}h ${a}m`:`${r}h`}function je(e){return e==null||!Number.isFinite(e)?"":qe(Math.max(0,e)/1e3)}function sn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${qe(t)}`}var Zn=4500,ha=1e4;function fa(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function v(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??fa(e),r=t?.durationMs??(s?ha:Zn);n._duration=r;let a=()=>{window.clearTimeout(n._t),n._t=void 0},i=()=>{a(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Zn)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,a()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||i()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${ne("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ne("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${o(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${ne("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{a(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||i()}function st(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){v(e);return}navigator.clipboard.writeText(e).then(()=>v(`${t}\uFF1A${e}`)).catch(()=>v(e))}function lt(e){let t=new Map,n=new Set(e.map(i=>i.id));for(let i of e){let l=i.parentId&&n.has(i.parentId)?i.parentId:null,d=t.get(l)||[];d.push(i),t.set(l,d)}for(let i of t.values())i.sort((l,d)=>l.sortOrder-d.sortOrder||l.id-d.id);let s=[],r=new Set,a=(i,l,d)=>{let b=t.get(i)||[];for(let h of b){if(r.has(h.id))continue;r.add(h.id);let f=d?`${d} / ${h.name}`:h.name;s.push({tag:h,depth:l,fullPath:f}),a(h.id,l+1,f)}};return a(null,0,""),s}function Mn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,r=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let a=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(a-24*36e5).toISOString(),n.toUtc=new Date(a).toISOString()}else if(e.timePreset==="today"){let a=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=a.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let a=new Date(e.customTo);a.setHours(23,59,59,999),n.toUtc=a.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Dt=null,Yn=!1;function tt(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let r=document.getElementById("confirmModal"),a=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),b=document.getElementById("confirmModalCloseBtn");return!r||!a||!i||!l||!d||!b?Promise.resolve(!1):(Dt&&Dt(!1),Yn||(Yn=!0,Ce({id:"confirmModal",onClose:()=>{Dt?.(!1)}})),a.textContent=t,i.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(h=>{let f=!1,M=p=>{f||(f=!0,Dt=null,l.onclick=null,d.onclick=null,b.onclick=null,ye("confirmModal"),h(p))};Dt=M,l.onclick=()=>M(!0),d.onclick=()=>M(!1),b.onclick=()=>M(!1),Pe("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Ft(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function es(e,t){return t.priority-e.priority||e.id-t.id}function ts(e,t){if(e.length<=1)return{nodes:e.map(k=>({task:k,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(k.dependencyIds||[]).filter(L=>L!==k.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(k=>k.id)),s=new Map(e.map(k=>[k.id,k])),r=new Map,a=new Map,i=new Map,l=new Map,d=new Map;for(let k of e)r.set(k.id,[]),a.set(k.id,[]),i.set(k.id,[]),l.set(k.id,0),d.set(k.id,[]);let b=new Map,h=(k,L)=>{let m=b.get(k);if(m)return m;if(L.has(k))return new Set;L.add(k);let P=new Set,g=t?.get(k);if(g)for(let A of g.dependencyIds||[])if(n.has(A))P.add(A);else for(let O of h(A,L))P.add(O);return L.delete(k),b.set(k,P),P},f=!1;for(let k of e){let L=new Set,m=r.get(k.id),P=a.get(k.id),g=i.get(k.id);for(let A of k.dependencyIds||[])if(A!==k.id){if(n.has(A))m.includes(A)||m.push(A),L.add(A);else if(g.includes(A)||g.push(A),t){let O=h(A,new Set);for(let D of O)D!==k.id&&!m.includes(D)&&!P.includes(D)&&(P.push(D),L.add(D))}}for(let A of L)f=!0,d.get(A).push(k.id),l.set(k.id,(l.get(k.id)||0)+1)}let M=new Map,p=[];for(let k of e)M.set(k.id,0),(l.get(k.id)||0)===0&&p.push(k);let R=()=>{p.sort((k,L)=>(M.get(k.id)||0)-(M.get(L.id)||0)||es(k,L))};R();let F=[];for(;p.length>0;){let k=p.shift();F.push(k.id);let L=M.get(k.id)||0,m=!1;for(let P of d.get(k.id)||[]){let g=Math.max(M.get(P)||0,L+1);M.set(P,g);let A=(l.get(P)||0)-1;l.set(P,A),A===0&&(p.push(s.get(P)),m=!0)}m&&R()}let T=new Set(F),S=F.reduce((k,L)=>Math.max(k,M.get(L)||0),0),j=e.filter(k=>!T.has(k.id)),x=j.length>0;x&&j.sort((k,L)=>(l.get(k.id)||0)-(l.get(L.id)||0)||es(k,L));let K=[];for(let k of F)K.push({task:s.get(k),waveIndex:M.get(k)||0,inSiblingDeps:r.get(k)||[],indirectSiblingDeps:a.get(k)||[],externalDeps:i.get(k)||[],inCycle:!1});let c=F.length>0?S+1:0;for(let k of j)K.push({task:k,waveIndex:c,inSiblingDeps:r.get(k.id)||[],indirectSiblingDeps:a.get(k.id)||[],externalDeps:i.get(k.id)||[],inCycle:!0});let E=K.length>0?Math.max(...K.map(k=>k.waveIndex))+1:0;return{nodes:K,waveCount:E,hasInternalDeps:f,hasCycle:x}}var va=25*1024*1024;function Nt(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function as(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function ns(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=ya(e.type,t),a=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${a}_${s}${r}`,{type:e.type||"application/octet-stream"})}function ya(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function xt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let r=s.getAsFile();r&&r.size>0&&t.push(ns(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(ns(s))}return t}function ba(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Ot(e,t,n){let s=[],r=n?.maxCount??50,a=n?.currentCount??0;for(let i of e){if(a>=r){v(`\u6700\u591A\u53EF\u9644\u5E26 ${r} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(i.size<=0){v(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${i.name}`,{isError:!0});continue}if(i.size>va){v(`\u6587\u4EF6 ${i.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(i,{taskId:n?.taskId});s.push(l),a++}return s}function Pn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(b=>b.isImage),r=e.filter(b=>!b.isImage),a=!!n?.canDelete,i=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${i}">
        ${s.map(b=>{let h=t.getCachedAttachmentPreviewUrl(b),f=h?`src="${o(h)}"`:"";return`
            <div class="att-img-card" data-att-id="${o(b.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${o(b.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${o(b.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${o(b.id)}" ${f} alt="${o(b.fileName)}" loading="lazy" />
                ${h?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${o(b.fileName)} (${Nt(b.sizeBytes)})">${o(b.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${o(b.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${o(b.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${a?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${o(b.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",d=r.length>0?`
      <div class="att-file-list">
        ${r.map(b=>`
          <div class="att-file-row" data-att-id="${o(b.id)}">
            <span class="att-file-icon">${as(b)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${o(b.fileName)}">${o(b.fileName)}</span>
              <span class="att-size">${Nt(b.sizeBytes)} \xB7 ${o(b.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${o(b.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${o(b.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${a?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${o(b.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${d}</div>`}function an(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${o(n.id)}" ${s?`src="${o(s)}"`:""} alt="${o(n.fileName)}" />`:`<span class="att-pending-icon">${as(n)}</span>`;return`
      <div class="att-pending-chip" title="${o(n.fileName)} (${Nt(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${o(n.id)}">
          ${r}
          <span class="att-pending-name">${o(n.fileName)}</span>
          <span class="att-pending-size">${Nt(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${o(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function ka(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let a=r.dataset.attImgId;if(!a)return;let i=s.get(a);if(!i||!i.isImage)return;let l=n.getCachedAttachmentPreviewUrl(i);if(l){r.getAttribute("src")!==l&&(r.src=l),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(i).then(d=>{r.src=d,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=r.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="\u9884\u89C8\u5931\u8D25")}))})}function St(e,t,n,s){let r=new Map(t.map(a=>[a.id,a]));ka(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attPreview||"");l&&(l.isImage?Ut(l,n):n.downloadAttachment(l).catch(d=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attCopyPath||"");l&&st(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(d=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(d=>v(`\u5220\u9664\u5931\u8D25\uFF1A${d.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(d=>v(`\u79FB\u9664\u5931\u8D25\uFF1A${d.message}`))}})}var ss=!1;function Ut(e,t,n){let s=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),a=document.getElementById("lightboxTitle"),i=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),b=document.getElementById("closeLightboxBtn");if(!s||!r||!a||!i)return;a.textContent=`${e.fileName} (${Nt(e.sizeBytes)})`,i.textContent=e.storagePath,r.alt=e.fileName;let h=n||t.getCachedAttachmentPreviewUrl(e);h?r.src=h:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(M=>{r.src=M}).catch(M=>{v(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${M.message}`)}));let f=()=>{ye("imageLightbox")};ss||(ss=!0,Ce({id:"imageLightbox",onClose:f})),b&&(b.onclick=f),l&&(l.onclick=()=>st(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(M=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${M.message}`))}),Pe("imageLightbox")}function gt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let r=ba(s.dataTransfer);r.length>0&&t(r)}}function on(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,r=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:r++;let a=e.length-n,i=a>0?Math.round(t*1e3/a)/10:0;return{totalCount:e.length,effectiveTotalCount:a,completedCount:t,cancelledCount:n,activeCount:r,failedCount:s,completionPercent:i}}function rn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,a=s?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",i=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&i.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&i.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&i.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=i.join(" \xB7 "),d=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",b=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${o(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${a}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${o(b)} (${n}%)</span>
        ${d}
      </span>
    `;if(t==="detail"){let h=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&h.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&h.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&h.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${o(l)}">
        <div class="subtask-progress-head">
          <span>${h.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${a}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${o(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${o(b)} ${d}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${a}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function os(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function rs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function is(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function ls(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=s/n*100,a=1/n*100,l=t.find(b=>b.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let b=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),h=Math.min(.95,Math.max(.08,b/l));return{pct:Math.min(97,Math.max(5,Math.round(r+a*h))),basePct:r,spanPct:a,currentStepEstMs:l}}let d=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:r,spanPct:a,currentStepEstMs:l}}function qt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return qe(Math.max(0,(s-n)/1e3))}function Ta(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${je(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${je(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${o(t.command)}">${s} ${o(t.shortLabel)}${o(r)}</span>`}).join("")}
    </div>
  `}function ln(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),r=Math.min(s,Math.max(1,e.stageIndex||1)),a=Array.from({length:s},(h,f)=>`<span class="merge-stage-seg ${f+1<r?"is-done":f+1===r?"is-active":""}"></span>`).join(""),i=qt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${je(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${o(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${o(e.detailNote)}</div>`:"",b=n&&n.status==="Running"?Wt(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${o(e.stageLabel)}</strong> (${r}/${s})</span>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(l)}">${o(i)}${o(l)}</span>
        </div>
        <div class="merge-stage-segs">${a}</div>
        ${d}
      </div>
      ${b}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${je(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Wt(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=is(e);if(e.status==="Running"){let a=ls(e),i=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,i)),d=i>0?`${l}/${i}`:"\u6267\u884C\u4E2D",h=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,f=e.startedAtUtc||"",M=e.estimatedTotalMs||0,p=qt(f),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${je(e.estimatedRemainingMs)}`:"",F=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${o(`${r} ${d}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||h}`)}">
        <div class="test-progress-head">
          <span>${o(r)} \xB7 <strong>${o(h)}</strong> (${o(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${o(f)}"
            data-live-est-ms="${M>0?M:""}">${o(p)}${o(R)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${F}"
            style="width:${a.pct}%;"
            data-live-bar-since="${o(e.currentStepStartedAtUtc||f)}"
            data-live-bar-est-ms="${a.currentStepEstMs}"
            data-live-bar-base-pct="${a.basePct.toFixed(1)}"
            data-live-bar-span-pct="${a.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Ta(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let a=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",i=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${je(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${o(`${r}\u6392\u961F ${a}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${o(r)}\u6392\u961F <strong>${o(a)}</strong></span>
          <span class="test-progress-meta">${o(i)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let a=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",i=qt(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${o(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${o(r)}\u901A\u8FC7${o(a)}</span>
          <span class="test-progress-meta">${i?o(i):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${o(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${o(r)}\u5931\u8D25</span>
          <span class="test-progress-meta">${o(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${o(e.errorMessage)}</div>`:""}
      </div>
    `:""}function ds(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(l,d)=>`<span class="merge-stage-seg ${d+1<s?"is-done":d+1===s?"is-active":""}"></span>`).join(""),a=qt(e.startedAtUtc),i=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${je(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${s}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(i)}">${o(a)}${o(i)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${o(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${o(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
          ${e.detailNote?`<div class="text-muted">${o(e.detailNote)}</div>`:""}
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${je(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function cs(e){if(!e)return"";let t=is(e),n=ls(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,a=qt(e.startedAtUtc,e.completedAtUtc),i=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,b=d?`
      <div class="test-step-list">
        ${d.map(f=>{let M=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",p=f.status==="Succeeded"?"\u2713":f.status==="Running"?"\u27F3":f.status==="Failed"?"\u2715":"\u25CB",R="";if(f.actualDurationMs)R=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` \xB7 exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let F=f.estimatedDurationMs?` / \u9884\u8BA1 ~${je(f.estimatedDurationMs)}`:"";R=`<span data-live-since="${o(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${o(F)}">\u8FDB\u884C\u4E2D${o(F)}</span>`}else f.estimatedDurationMs?R=`\u9884\u8BA1 ~${je(f.estimatedDurationMs)}`:R=f.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${M}" title="${o(f.command)}">
              <span>${p} [${f.index}] <strong>${o(f.shortLabel)}</strong> <span class="text-faint mono">${o(f.command)}</span></span>
              <span class="test-progress-meta">${R}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,M)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"\u2713":"\u2715"} [${M+1}] ${o(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} \xB7 ${(f.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",h=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${je(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${je(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${o(t)}\u8FDB\u5EA6\uFF08${o(i)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${o(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${o(e.runId)}${a?` \xB7 ${o(a)}`:""}${o(h)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${o(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${o(e.filter)}</code>`:""}${s>0?` \xB7 \u6B65\u9AA4 ${r}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${l}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${o(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(e.logFilePath)}">\u65E5\u5FD7\uFF1A${o(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${o(e.runId)}">\u{1F4CB} \u67E5\u770B\u6D4B\u8BD5\u65E5\u5FD7</button>
          </div>
        `:""}
        ${b}
      </div>
    </div>
  `}var Vt=null,ps=new Map,dn=new Set,jt=new Map,dt=0;function ms(){Vt=null,dt=0}function gs(){if(Vt===null)return!1;if(dt>0)return!0;let e=jt.get(Vt);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function hs(e,t,n,s){let{detail:r,sessionOpenHint:a}=e,i=r.task,l=document.getElementById("detailBody"),d=document.getElementById("detailId");d.textContent=`#${i.id}`,d.className=`task-key task-key-lg ${i.status==="Failed"?"task-key-err":i.status==="PlanReady"?"task-key-warn":""}`,d.onclick=()=>st(`#${i.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let b=document.getElementById("detailStatus");if(b.textContent=Ue[i.status]||i.status,b.className=`status-badge st-${i.status}`,document.getElementById("detailTitle").textContent=i.title,!(Vt===i.id&&!!l.querySelector("#detailSlotTop"))){Vt=i.id,l.innerHTML=`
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
    `;let F=ps.get(i.id);if(F){let T=document.getElementById("commitInspectArea");T&&(T.innerHTML=vs(F))}wa(i.id,t,n)}let f=l.scrollTop,M=document.getElementById("detailMsgList"),p=M.scrollTop;fs(e,t,n,s,a),l.scrollTop=f,M.scrollTop=p,document.getElementById("detailDrawer").classList.contains("hidden")&&Pe("detailDrawer")}function fs(e,t,n,s,r){let{detail:a,liveSessionState:i,waiterConnected:l,collabWaiterConnected:d,mergeWaiterConnected:b,pendingMergeRetry:h,isStaleSession:f,sessionActivity:M}=e,p=a.task,R=[];if(["Done","Cancelled"].includes(p.status)||R.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),p.status==="Draft"&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),p.status==="Queued"){let H=(a.prerequisites||[]).filter(Re=>Re.status!=="Done"&&Re.status!=="Cancelled"),Ae=H.length>0,Ye=Ae?`\u524D\u7F6E\u4F9D\u8D56 ${H.map(Re=>`#${Re.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";R.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Ae?"disabled":""} title="${o(Ye)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}p.status==="Waiting"&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),p.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(p.status)&&R.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),p.status==="PlanReady"&&R.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),p.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(p.status)&&R.push(`<button type="button" class="btn btn-sm" id="actMerge">${p.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(p.status)&&R.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let F=p.executionMode!=="ExternalSession"&&["Running","Planning"].includes(p.status)&&!p.sessionId,T=i==="NotFound";p.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(p.status)&&(f||F||T)&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(p.status==="Failed"||p.status==="Cancelled")&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),R.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let j=(a.subtasks?.length||0)>0;p.isArchived?(R.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),j&&R.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):(R.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),j&&R.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let x=[];p.isArchived&&x.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Be(p.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),h&&x.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let K=s.schedules.filter(H=>H.hasOverlapWarning&&H.lastTaskId===p.id);for(let H of K)x.push(`<div class="banner banner-err">\u26A0 ${o(H.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${H.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);F?x.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):T?x.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&x.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),a.unreadMessageCount>0&&!d&&x.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let c=s.activeMerge&&s.activeMerge.taskId===p.id?s.activeMerge:null,E=p.status==="MergeQueued"||c?ds(c,s.mergeQueueEntry):"",k=cs(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${R.join("")}</div>
    ${x.join("")}
    ${E}
    ${k}
  `;let L=a.tags?.length?a.tags.map(H=>`<span class="tag tag-custom" style="border-color:${o(H.color)};color:${o(H.color)};">${o(H.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',m=a.parentTask?`<button type="button" class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${o(Ue[a.parentTask.status]||a.parentTask.status)}] ${o(a.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',P=p.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${p.waitingForTaskIds?.length?p.waitingForTaskIds.map(H=>`#${H}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${o(p.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${o(sn(p.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${p.waitReason?`<br/>\u539F\u56E0\uFF1A${o(p.waitReason)}`:""}
      </div>
    `:"",g=p.scheduledTaskId?s.schedules.find(H=>H.id===p.scheduledTaskId):null,A=p.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${o(g?`${g.name} (#${g.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${p.scheduledTaskId}`)}</span>
        ${p.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${o(p.scheduledIssueKey)}</span>`:""}
        ${Ma(g)}
      </div>
    `:"",O=p.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${b?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",D=Array.from(new Set([...p.sessionIds||[],...p.sessionId?[p.sessionId]:[]].filter(Boolean))),Y=D.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${D.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${D.map(H=>`<code>${o(H)}</code>`).join("\u3001")}</div>`:"",W=$a(a.stageSpans||[]),y=a.attachments||[],U=a.workspaceFiles||[],I=a.storageDirPath||"",G=!["Done","Cancelled"].includes(p.status)&&!p.isArchived,_=p.walkthroughDocPath?U.find(H=>H.relativePath.toLowerCase()===p.walkthroughDocPath.toLowerCase()):U.find(H=>H.role==="walkthrough"),ee=p.planDocPath?U.find(H=>H.relativePath.toLowerCase()===p.planDocPath.toLowerCase()):U.find(H=>H.role==="plan"),N=p.requireWalkthrough||_?`
      <div class="section">
        <div class="wt-banner-card ${_?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${_?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${_?`${o(_.relativePath)} \xB7 ${(_.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${o(Be(_.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${_?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${G?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${_?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",V=U.filter(H=>!H.isImage),se=V.length>0?`
      <div class="ws-file-list">
        ${V.map(H=>{let Ae=H.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':H.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':H.isMarkdown?'<span class="tag">MD</span>':H.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',Ye=H.sizeBytes<1024?`${H.sizeBytes} B`:`${(H.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${o(H.relativePath)}" data-ws-istext="${H.isText?"1":"0"}" title="${o(H.storagePath)}">
                ${Ae}
                <span class="ws-file-path">${o(H.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ye}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${H.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${o(H.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${H.isText&&G?`<button type="button" class="btn btn-xs" data-ws-edit="${o(H.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${o(H.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${G?`<button type="button" class="btn btn-xs" data-ws-delete="${o(H.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",B=y.filter(H=>H.isImage),C=U.filter(H=>H.isImage&&!B.some(Ae=>Ae.id===H.attachmentId)),$=y.filter(H=>!H.isImage&&!U.some(Ae=>Ae.attachmentId===H.id)),q=[...B,...$],oe=q.length>0?Pn(q,t,{canDelete:G}):"",ie=C.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${C.map(H=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${o(H.relativePath)}" title="${o(H.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${o(H.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(H.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${o(H.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${o(H.relativePath)}">\u2B07</button>
              ${G?`<button type="button" class="btn btn-xs" data-ws-delete="${o(H.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ve=Math.max(U.length,y.length),fe=ve===0?`<div class="text-muted" style="font-size:12px;">${G?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",pe=p.contextRefs||[],re=p.excludedScopes||[],ke=p.changedFiles||[],$e=a.parentContext,ce=!!$e?.sharedContextDocRelativePath||pe.length>0||re.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${$e?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${$e.parentTaskId}/${o($e.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${$e?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${$e.parentTaskId} / ${o($e.sharedContextDocRelativePath)}${$e.sharedContextTotalBytes?` <span class="text-muted">\uFF08${($e.sharedContextTotalBytes/1024).toFixed(1)} KB${$e.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${pe.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${pe.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${pe.map(H=>o(H)).join(`
`)}</div>`:""}
          ${re.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${re.map(H=>`<span class="tag">${o(H)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ie=ke.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${ke.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${ke.map(H=>o(H)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${N}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${o(p.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${ce}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${ve}\uFF09</h3>
        <div class="action-bar">
          ${ee?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${G?`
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
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(I)}">\u{1F4C1} ${o(I)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${se}
      <div id="detailTaskAttGallery">${oe}</div>
      ${ie}
      ${fe}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${L}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${m}</div>
        ${A}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${p.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":p.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${p.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${p.priority} \xB7 ${p.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${o(p.adapterName)} / <strong>${o(p.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${o(p.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${p.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${O}
        ${P}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${o(p.sessionTitle||"-")}${i?` [${o(i)}]`:""}${Sa(M)}<br/>
          ${M?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${o(Be(M.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${o(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${Y}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${o(p.branchName||"-")}<br/>${o(p.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${p.mergedCommitHash?`\u4E3B\u5E72\uFF1A${o(p.mergedCommitHash)}`:p.deliveredBranchHash?`\u5206\u652F\uFF1A${o(p.deliveredBranchHash)}`:"-"}
        </div>
        ${p.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${o(p.planSummary)}${p.planDocPath?`
${o(p.planDocPath)}`:""}</div>`:""}
        ${p.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${o(p.walkthroughDocPath)}</div>`:""}
        ${p.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${o(p.completionSummary)}</div>`:""}
        ${Ie}
        ${p.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${o(p.lastError)}</div>`:""}
      </div>
    </div>
    ${W}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(a.messages||[]).some(H=>!H.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let De=document.getElementById("detailMsgList"),Z=[];De.innerHTML=(a.messages||[]).length>0?a.messages.map(H=>{let Ae=H.senderRole==="User"?"\u7528\u6237":H.fromTaskId?`\u5DE5\u5355 #${H.fromTaskId}`:H.senderRole,Ye=H.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':H.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',Re=H.attachments||[];Re.length>0&&Z.push(...Re);let ue=Re.length>0?`<div class="msg-attachments">${Pn(Re,t,{canDelete:!1,compact:!0})}</div>`:"",et=H.content?`<div class="msg-body">${o(H.content)}</div>`:Re.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${H.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${o(Ae)}</strong> \xB7 <span class="tag">${o(Xn[H.kind]||H.kind)}</span> ${Ye}</span>
              <span class="text-muted">${Be(H.createdAtUtc)}</span>
            </div>
            ${et}
            ${ue}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',Z.length>0&&St(De,Z,t);let Q=new Map(s.allTasksById);for(let H of a.subtasks||[])Q.set(H.id,H);let me=(a.subtasks||[]).filter(H=>!H.isArchived),de=(a.subtasks||[]).filter(H=>H.isArchived),Le=a.subtaskProgress||on(a.subtasks||[]),Ee=rn(Le,"detail"),we=H=>{if(H.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Ae=ts(H,Q),Ye=Ae.hasInternalDeps&&Ae.waveCount>1,Re=new Map;for(let Ze of Ae.nodes)Re.set(Ze.waveIndex,(Re.get(Ze.waveIndex)||0)+1);let ue=-1,et=[];Ae.hasCycle&&et.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let Ze of Ae.nodes){if(Ye&&Ze.waveIndex!==ue){ue=Ze.waveIndex;let w=Re.get(Ze.waveIndex)||1,X=Ze.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${Ze.waveIndex+1} \u6279${w>1?` \xB7 \u53EF\u5E76\u884C \xD7${w}`:""}`;et.push(`<div class="wave-group-head"><span class="wave-pill">${o(X)}</span></div>`)}let Qe=Ze.task,u=[...Ze.inSiblingDeps.map(w=>us(w,Q,!1)),...Ze.externalDeps.map(w=>us(w,Q,!0))].join("");et.push(`
        <div class="subtask-row" data-jump-task="${Qe.id}">
          <span class="task-key task-key-sm">#${Qe.id}</span>
          <span class="status-badge st-${o(Qe.status)}">${o(Ue[Qe.status]||Qe.status)}</span>
          <span style="flex:1;min-width:120px;">${o(Qe.title)}</span>
          ${u}
          ${Qe.mergedCommitHash?`<span class="tag tag-hash">${o(ot(Qe.mergedCommitHash))}</span>`:""}
          ${!Qe.mergedCommitHash&&Qe.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${o(ot(Qe.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return et.join("")},le=dn.has(p.id),J=de.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${de.length})</span>
        <span>${le?"\u25BE":"\u25B8"}</span>
      </button>
      ${le?`<div class="stack-sm">${we(de)}</div>`:""}
    `:"",he=a.prerequisites.length?a.prerequisites.map(H=>`
        <div class="subtask-row" data-jump-task="${H.taskId}">
          <span class="task-key task-key-sm">#${H.taskId}</span>
          <span class="status-badge st-${o(H.status)}">${o(Ue[H.status]||H.status)}</span>
          <span>${o(H.title)}</span>
          ${H.mergedCommitHash?`<span class="tag tag-hash">${o(ot(H.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Te=a.dependents.length?a.dependents.map(H=>`<button type="button" class="link-chip" data-jump-task="${H.id}">#${H.id} ${o(H.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${me.length}${de.length>0?` \xB7 \u5DF2\u5F52\u6863 ${de.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${Ee}
      <div class="stack-sm">${we(me)}</div>
      ${J}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${he}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Te}</div>
    </div>
  `;let Fe=p.status!=="Done"&&p.status!=="Cancelled",Ne=document.getElementById("detailSlotCancel");Fe&&!Ne.querySelector("#actCancel")?Ne.innerHTML=`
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
    `:Fe||(Ne.innerHTML="");let Oe=a.events.slice().reverse().map(H=>`
    <div class="event-item">
      <div class="event-time">${Be(H.createdAtUtc)} \xB7 ${o(H.kind)}</div>
      <div>${o(H.message)}</div>
      ${H.detail?`<pre class="event-detail">${o(H.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${Oe}</div>
    </div>
  `,xa(p,r,t,n,e,s)}function us(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let r=s.status==="Done",a=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",i=r?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${a}" data-dep-jump="${s.id}" title="${o(`#${s.id} [${Ue[s.status]||s.status}] ${s.title}`)}">${i} #${s.id}</span>`}function $a(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(i=>{let l=new Date(i.startedAtUtc).getTime(),d=i.endedAtUtc?new Date(i.endedAtUtc).getTime():t;return{span:i,sec:Math.max(.5,(d-l)/1e3)}}),s=n.reduce((i,l)=>i+l.sec,0)||1,r=n.map(({span:i,sec:l})=>{let d=l/s*100,b=wt[i.status]||"#64748b",h=`${Ue[i.status]||i.status}\uFF08\u7B2C${i.attempt}\u6B21\uFF09\uFF1A${qe(l)}`;return`<div style="width:${d.toFixed(2)}%;background:${b};height:100%;" title="${o(h)}"></div>`}).join(""),a=n.map(({span:i,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${wt[i.status]||"#64748b"};margin-right:5px;"></i>${o(Ue[i.status]||i.status)} #${i.attempt}</span>
      <span class="text-muted">${Be(i.startedAtUtc)} \u2192 ${i.endedAtUtc?Be(i.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${qe(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${qe(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${a}</div>
    </div>
  `}function vs(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${o(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${o(s.shortHash)}</span>
          <span>${o(s.subject)}</span>
          <span class="text-muted">${o(s.author)} \xB7 ${Be(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${o(e.branchName||"-")} vs ${o(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${o(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${o(e.diffStat)}</pre>`:""}
  `}function wa(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let F=document.getElementById("commitInspectArea");F.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let T=await t.inspectCommits(e);ps.set(e,T),F.innerHTML=vs(T)}catch(T){F.innerHTML=`<div class="banner banner-err">${o(T.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),a=document.getElementById("msgComposerWrap"),i=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),b=document.getElementById("msgAddFileBtn"),h=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),M=()=>jt.get(e)||[],p=()=>{if(!i)return;let F=M();i.classList.toggle("hidden",F.length===0&&dt===0);let T=dt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${dt} \u4E2A\u9644\u4EF6...</span>`:"";i.innerHTML=an(F,t)+T,St(i,F,t,{onRemovePending:async S=>{let j=M().filter(x=>x.id!==S.id);jt.set(e,j),p(),await t.deleteAttachment(S.id).catch(()=>{})}})},R=async F=>{if(F.length!==0){dt+=F.length,p();try{let T=M(),S=await Ot(F,t,{maxCount:10,currentCount:T.length});S.length>0&&(jt.set(e,[...T,...S]),v(`\u5DF2\u9644\u52A0 ${S.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(T){v(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${T.message}`)}finally{dt=Math.max(0,dt-F.length),p()}}};p(),d&&h&&(d.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let F=h.files?Array.from(h.files):[];F.length>0&&R(F)}),b&&f&&(b.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let F=f.files?Array.from(f.files):[];F.length>0&&R(F)}),a&&gt(a,F=>{R(F)}),l&&l.addEventListener("paste",F=>{let T=xt(F.clipboardData);T.length>0&&(F.preventDefault(),R(T))}),r&&(r.onsubmit=F=>{F.preventDefault(),(async()=>{try{if(dt>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let T=document.getElementById("msgKind").value,S=document.getElementById("msgContent"),j=S.value.trim(),x=M();if(!j&&x.length===0){v("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,j,T,x.map(K=>K.id)),S.value="",jt.delete(e),p(),v(x.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${x.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(T){v(`\u53D1\u9001\u5931\u8D25\uFF1A${T.message}`)}})()})}function xa(e,t,n,s,r,a){let i=(g,A)=>{let O=document.getElementById(g);O&&(O.onclick=()=>{A().catch(D=>v(D.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,r.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),b=document.getElementById("detailTaskAttGallery"),h=r.detail.attachments||[];b&&h.length>0&&St(b,h,n,{onDelete:async g=>{await n.deleteAttachment(g.id),v(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${g.fileName}`),await s.onRefresh()}});let M=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,p=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?p.find(g=>g.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):p.find(g=>g.role==="walkthrough"),F=e.planDocPath?p.find(g=>g.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):p.find(g=>g.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(g=>{g.onclick=()=>{let A=g.dataset.openTestLog;A&&s.onOpenTestLogFile(A)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>s.onOpenTaskLogs(e.id));let S=document.getElementById("detailCopyStorageDirBtn");S&&r.detail.storageDirPath&&(S.onclick=()=>st(r.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let j=document.getElementById("detailReadWalkthroughBtn");j&&R&&(j.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let x=document.getElementById("detailEditWalkthroughBtn");x&&(x.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let K=document.getElementById("detailReadPlanBtn");K&&F&&(K.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:F.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let c=document.getElementById("detailReadParentContextBtn"),E=r.detail.parentContext;c&&E?.sharedContextDocRelativePath&&(c.onclick=()=>s.onOpenDocument({taskId:E.parentTaskId,taskTitle:E.parentTitle,relativePath:E.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let k=document.getElementById("detailNewDocBtn");if(k&&(k.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsOpen||"",O=g.dataset.wsIstext==="1";A&&(O?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!M,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,A).catch(D=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${D.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsPreview||"";A&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!M,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsEdit||"";A&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsOpenImg||"",O=p.find(D=>D.relativePath===A);!A||!O||n.getTaskFileUrl(e.id,A,O.mimeType).then(D=>{let Y={id:O.attachmentId||`file:${e.id}:${A}`,taskId:e.id,ownerKind:"Task",fileName:O.fileName,mimeType:O.mimeType,sizeBytes:O.sizeBytes,isImage:!0,storagePath:O.storagePath,relativePath:O.relativePath,createdAtUtc:O.updatedAtUtc,downloadUrl:D};Ut(Y,n,D)}).catch(D=>v(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${D.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsDownload||"";A&&n.downloadTaskFile(e.id,A).catch(O=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${O.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(g=>{g.onclick=()=>{let A=g.dataset.wsDelete||"";A&&n.deleteTaskFile(e.id,A).then(()=>(v(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${A}`),s.onRefresh())).catch(O=>v(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`))}})),M&&d){let g=async W=>{if(W.length!==0)try{let y=await Ot(W,n,{taskId:e.id,maxCount:50,currentCount:h.length});y.length>0&&(v(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${y.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(y){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${y.message}`)}};gt(d,W=>{g(W)});let A=document.getElementById("detailAddImgBtn"),O=document.getElementById("detailAddFileBtn"),D=document.getElementById("detailAttImgInput"),Y=document.getElementById("detailAttFileInput");A&&D&&(A.onclick=()=>{D.value="",D.click()},D.onchange=()=>{let W=D.files?Array.from(D.files):[];W.length>0&&g(W)}),O&&Y&&(O.onclick=()=>{Y.value="",Y.click()},Y.onchange=()=>{let W=Y.files?Array.from(Y.files):[];W.length>0&&g(W)})}let L=document.getElementById("actCreateSub");L&&(L.onclick=()=>s.onCreateSubtask(e.id));let m=document.getElementById("copySessionBtn");m&&(m.onclick=()=>st(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let P=document.getElementById("toggleArchivedSubsBtn");P&&(P.onclick=()=>{dn.has(e.id)?dn.delete(e.id):dn.add(e.id),fs(r,n,s,a,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(g=>{g.onclick=()=>s.onSelectTask(Number(g.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(g=>{g.onclick=A=>{A.stopPropagation(),s.onSelectTask(Number(g.dataset.depJump))}}),i("actPublish",async()=>{await n.publishTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),i("actStartNow",async()=>{await n.startTaskNow(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),i("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),i("actSwitchNew",async()=>{await n.switchToNewSession(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),i("actApprove",async()=>{await n.approvePlan(e.id,!0),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),i("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),v(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),i("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),i("actRetry",async()=>{await n.retryTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),i("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),i("actArchive",async()=>{let g=await n.archiveTask(e.id,!0,!1);v(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),i("actArchiveTree",async()=>{let g=await n.archiveTask(e.id,!0,!0);v(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),i("actUnarchive",async()=>{let g=await n.archiveTask(e.id,!1,!1);v(g.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),i("actUnarchiveTree",async()=>{let g=await n.archiveTask(e.id,!1,!0);v(g.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),i("actCancel",async()=>{let g=document.getElementById("cancelPolicy").value,A=document.getElementById("cancelCleanWt").checked,O=await n.cancelTask(e.id,g,A),D=Array.isArray(O?.cancelled)?O.cancelled.length:Array.isArray(O?.cancelledIds)?O.cancelledIds.length:1;v(D>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${D-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),i("actAckMsgs",async()=>{await n.ackMessages(e.id),v("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function Sa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${o(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Ma(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=Ft(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` \xB7 ${Be(e.lastPrecheckAtUtc)}`:"",a=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${o(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${o(s.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${o(r||"\uFF1A-")}</span>
      </div>
      ${a}
    </div>
  `}function ys(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let a=s.startsWith("/")?s.slice(1).split("/"):[...r,...s.split("/")],i=[];for(let l of a)if(!(!l||l===".")){if(l===".."){if(i.length===0)return null;i.pop();continue}i.push(l)}return i.length>0?i.join("/"):null}function bs(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function ft(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(a,i)=>{let l=n.length;return n.push(`<code>${o(i)}</code>`),`\0CODE${l}\0`}),r=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,i,l,d)=>{let b=r.length,h=ys(t,l),f=o(i||""),M=d?` title="${o(d)}"`:"";return h?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${o(h)}" alt="${f}"${M} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):bs(l)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${o(l)}" alt="${f}"${M} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[\u56FE\u7247: ${f||o(l)}]</span>`),`\0MEDIA${b}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,i,l,d)=>{let b=r.length,h=o(i),f=d?` title="${o(d)}"`:"",M=ys(t,l);return M?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${o(M)}"${f}>${h}</a>`):bs(l)?r.push(`<a href="${o(l)}" target="_blank" rel="noopener noreferrer"${f}>${h}</a>`):l.startsWith("#")?r.push(`<a href="${o(l)}"${f}>${h}</a>`):r.push(`<span class="md-file-ref"${f}>${h} <span class="text-faint mono">(${o(l)})</span></span>`),`\0MEDIA${b}\0`}),s=o(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(a,i)=>r[Number(i)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(a,i)=>n[Number(i)]||""),s}function En(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ks(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=En(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function cn(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],a=0;for(;a<s.length;){let i=s[a];if(!i.trim()){a++;continue}let l=i.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let h=l[1],f=l[2]||"",M=[];for(a++;a<s.length&&!new RegExp(`^\\s*${h[0]}{${h.length},}\\s*$`).test(s[a]);)M.push(s[a]),a++;a<s.length&&a++;let p=f?`<div class="md-code-head"><span>${o(f)}</span></div>`:"";r.push(`<div class="md-code-block">${p}<pre><code>${o(M.join(`
`))}</code></pre></div>`);continue}let d=i.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let h=d[1].length;r.push(`<h${h}>${ft(d[2],n)}</h${h}>`),a++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(i)){r.push("<hr />"),a++;continue}if(/^\s*>\s?/.test(i)){let h=[];for(;a<s.length&&/^\s*>\s?/.test(s[a]);)h.push(s[a].replace(/^\s*>\s?/,"")),a++;let f=h[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(f){let M=f[1].toUpperCase(),p={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},R=[f[2],...h.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${M.toLowerCase()}"><div class="md-alert-title">${p[M]||M}</div><div class="md-alert-body">${cn(R,t)}</div></div>`)}else r.push(`<blockquote>${cn(h.join(`
`),t)}</blockquote>`);continue}if(i.includes("|")&&a+1<s.length&&ks(s[a+1])){let h=En(i);a+=2;let f=[];for(;a<s.length&&s[a].trim()&&s[a].includes("|");)f.push(En(s[a])),a++;let M=h.map(R=>`<th>${ft(R,n)}</th>`).join(""),p=f.map(R=>`<tr>${h.map((F,T)=>`<td>${ft(R[T]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${M}</tr></thead><tbody>${p}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(i)){let h=[];for(;a<s.length&&/^\s*[-*+]\s+/.test(s[a]);){let f=s[a].replace(/^\s*[-*+]\s+/,""),M=f.match(/^\[( |x|X)\]\s+(.*)$/);if(M){let p=M[1].toLowerCase()==="x";h.push(`<li class="md-task-item"><input type="checkbox" disabled ${p?"checked":""} /> <span>${ft(M[2],n)}</span></li>`)}else h.push(`<li>${ft(f,n)}</li>`);a++}r.push(`<ul>${h.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(i)){let h=[];for(;a<s.length&&/^\s*\d+\.\s+/.test(s[a]);){let f=s[a].replace(/^\s*\d+\.\s+/,"");h.push(`<li>${ft(f,n)}</li>`),a++}r.push(`<ol>${h.join("")}</ol>`);continue}let b=[];for(;a<s.length&&s[a].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[a])&&!/^#{1,6}\s+/.test(s[a])&&!/^\s*>\s?/.test(s[a])&&!/^\s*[-*+]\s+/.test(s[a])&&!/^\s*\d+\.\s+/.test(s[a])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[a])&&!(s[a].includes("|")&&a+1<s.length&&ks(s[a+1]));)b.push(s[a]),a++;r.push(`<p>${b.map(h=>ft(h,n)).join("<br/>")}</p>`)}return r.join(`
`)}var un=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,Ts=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function $s(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),a=document.getElementById("docViewerFileSelect"),i=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),b=document.getElementById("docInsertImgBtn"),h=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),M=document.getElementById("docMarkWtCb"),p=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),F=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),S=document.getElementById("docSaveBtn"),j=document.getElementById("docCopyPathBtn"),x=document.getElementById("docDownloadBtn"),K=document.getElementById("closeDocViewerBtn"),c=0,E="",k=null,L="preview",m=!1,P=!1,g="",A="",O,D=()=>t.classList.contains("hidden")||m||L!=="edit"?!1:T.value!==A||r.value.trim()!==g,Y=async(N,V)=>{if(a)try{let B=((await e.listTaskFiles(N)).files||[]).filter(C=>C.isText||C.isMarkdown);if(a.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...B.map(C=>`<option value="${o(C.relativePath)}">${o(C.relativePath)}</option>`)].join(""),V&&B.some(C=>C.relativePath.toLowerCase()===V.toLowerCase())){let C=B.find($=>$.relativePath.toLowerCase()===V.toLowerCase());a.value=C?.relativePath||""}else a.value=""}catch{a.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},W=(N,V)=>{N.querySelectorAll("img[data-md-rel-img]").forEach(se=>{let B=se.dataset.mdRelImg||"";B&&e.getTaskFileUrl(V,B).then(C=>{se.src=C,se.style.cursor="zoom-in",se.onclick=()=>{let $={id:`file:${V}:${B}`,ownerKind:"Task",fileName:B.split("/").pop()||B,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:B,createdAtUtc:"",downloadUrl:C};Ut($,e,C)}}).catch(()=>{se.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${B}]`})}),N.querySelectorAll("a[data-md-rel-link]").forEach(se=>{se.onclick=B=>{B.preventDefault();let C=se.dataset.mdRelLink||"";if(!C)return;let $=C.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test($)?_({taskId:V,taskTitle:E,relativePath:C,mode:"preview",readOnly:m,onSaved:O}):e.downloadTaskFile(V,C).catch(oe=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${oe.message}`))}})},y=()=>{let N=(r.value||k?.relativePath||"").trim(),V=T.value;!N||/\.(md|markdown)$/i.test(N)?(R.innerHTML=V.trim()?`<article class="md-body">${cn(V,{currentRelativePath:N})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',W(R,c)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${o(N)}</span></div><pre><code>${o(V)}</code></pre></div>`},U=()=>{let N=!m;l.classList.toggle("hidden",!N),S.classList.toggle("hidden",!N||L!=="edit"),d.classList.toggle("hidden",!N||L!=="edit"),b.classList.toggle("hidden",!N||L!=="edit"),p.classList.toggle("hidden",!N||L!=="edit"),i.classList.toggle("active",L==="preview"),l.classList.toggle("active",L==="edit"),r.readOnly=!N||!P&&L==="preview",L==="preview"?(R.classList.remove("hidden"),F.classList.add("hidden"),y()):(R.classList.add("hidden"),F.classList.remove("hidden"),T.focus())},I=N=>{let V=T.selectionStart??T.value.length,se=T.selectionEnd??T.value.length,B=T.value.slice(0,V),C=T.value.slice(se);T.value=`${B}${N}${C}`;let $=V+N.length;T.selectionStart=$,T.selectionEnd=$,T.focus()},z=async N=>{if(!c||m||N.length===0)return;let V=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let se of N)try{let B=(se.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),C=V?`${V}/assets/${B}`:`assets/${B}`,$=await e.uploadAttachment(se,{taskId:c,relativePath:C,overwrite:!0}),q=$.relativePath||C,oe=V&&q.startsWith(`${V}/`)?`./${q.slice(V.length+1)}`:`./${q}`,ie=$.isImage?`
![${$.fileName}](${oe})
`:`
[${$.fileName}](${oe})
`;I(ie),v(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${q}`)}catch(B){v(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${B.message}`)}},G=async()=>{let N=r.value.trim();if(!N){v("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),r.focus();return}S.disabled=!0;try{let V=await e.writeTaskTextFile(c,N,{content:T.value,markAsPlan:f.checked,markAsWalkthrough:M.checked});k=V.file,P=!1,r.value=V.file.relativePath,g=V.file.relativePath,A=T.value,s.textContent=V.file.storagePath,v(`\u5DF2\u4FDD\u5B58 ${V.file.relativePath}`),Y(c,V.file.relativePath),O&&await O(),L="preview",U()}catch(V){v(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${V.message}`)}finally{S.disabled=!1}},_=async N=>{if(c=N.taskId,E=N.taskTitle,m=!!N.readOnly,O=N.onSaved,k=null,n.textContent=`\u5DE5\u5355 #${N.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${N.taskTitle}`,f.checked=!!N.defaultMarkAsPlan,M.checked=!!N.defaultMarkAsWalkthrough,Y(N.taskId,N.relativePath),N.relativePath){r.value=N.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Pe("docViewerModal");try{let V=await e.readTaskTextFile(N.taskId,N.relativePath);k=V.file,P=!1,r.value=V.file.relativePath,s.textContent=V.file.storagePath,T.value=V.content,g=V.file.relativePath,A=V.content,f.checked=N.defaultMarkAsPlan||V.file.role==="plan",M.checked=N.defaultMarkAsWalkthrough||V.file.role==="walkthrough",L=m?"preview":N.mode||"preview"}catch(V){!m&&N.mode==="edit"?(P=!0,T.value=N.initialTemplate==="walkthrough"?un:N.initialTemplate==="plan"?Ts:"",g=r.value.trim(),A=T.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",L="edit"):(R.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${o(V.message)}</div>`,L="preview")}}else P=!0,r.value=N.initialTemplate==="walkthrough"?"walkthrough.md":N.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=N.initialTemplate==="walkthrough"?un:N.initialTemplate==="plan"?Ts:`# \u6587\u6863\u6807\u9898

`,g=r.value.trim(),A=T.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",L=m?"preview":"edit",Pe("docViewerModal");U()},ee=()=>{ye("docViewerModal")};return Ce({id:"docViewerModal",onClose:ee,hasUnsavedChanges:D,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),a&&(a.onchange=()=>{let N=a.value;if(!(!N||!c)){if(D()){v("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),a.value=k?.relativePath||"";return}_({taskId:c,taskTitle:E,relativePath:N,mode:"preview",readOnly:m,onSaved:O})}}),i.onclick=()=>{L="preview",U()},l.onclick=()=>{m||(L="edit",U())},d.onclick=()=>{T.value.trim()&&!T.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?I(`

${un}`):T.value.trim()||(T.value=un),M.checked=!0,r.value.trim()||(r.value="walkthrough.md")},b.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let N=h.files?Array.from(h.files):[];N.length>0&&z(N)},gt(T,N=>{z(N)}),T.addEventListener("paste",N=>{let V=xt(N.clipboardData);V.length>0&&(N.preventDefault(),z(V))}),T.addEventListener("keydown",N=>{(N.ctrlKey||N.metaKey)&&N.key.toLowerCase()==="s"&&(N.preventDefault(),!m&&L==="edit"&&G())}),S.onclick=()=>{G()},j.onclick=()=>{let N=k?.storagePath||r.value.trim();N&&st(N,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},x.onclick=()=>{let N=k?.relativePath||r.value.trim();!N||!c||e.downloadTaskFile(c,N).catch(V=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${V.message}`))},K.onclick=ee,{openDocument:_,close:ee}}var ws=null;function xs(){ws===null&&(ws=window.setInterval(Mt,1e3))}function Mt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let r=Math.max(0,(e-s)/1e3),a=t.dataset.livePrefix||"",i=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let d=l/1e3,b=Math.max(0,d-r);r>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${a}${qe(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${qe(d)})${i}`):b>=2?(t.classList.remove("is-overtime"),t.textContent=`${a}${qe(r)} \xB7 \u7EA6\u5269 ${qe(b)}${i}`):(t.classList.remove("is-overtime"),t.textContent=`${a}${qe(r)} \xB7 \u5373\u5C06\u5B8C\u6210${i}`)}else t.textContent=`${a}${qe(r)}${i}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),a=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||a<=0)return;let i=new Date(n).getTime();if(!Number.isFinite(i))return;let l=Math.min(.95,Math.max(.08,(e-i)/s)),d=Math.min(97,Math.max(4,Math.round(r+a*l)));t.style.width=`${d}%`})}function Ss(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),a=document.getElementById("logFilesPanel"),i=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),b=document.getElementById("logAutoRefreshCb"),h=document.getElementById("logRefreshLiveBtn"),f=document.getElementById("logLiveMeta"),M=document.getElementById("logLiveList"),p=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),F=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),S=document.getElementById("logCopyPathBtn"),j=document.getElementById("logFileMeta"),x=document.getElementById("logFileContent"),K=document.getElementById("closeLogViewerBtn"),c="live",E=null,k=[],L="",m=()=>{E!==null&&(window.clearInterval(E),E=null)},P=()=>{m(),!t.classList.contains("hidden")&&c==="live"&&b.checked&&(E=window.setInterval(()=>{O()},3e3))},g=I=>{c=I,n.classList.toggle("active",I==="live"),s.classList.toggle("active",I==="files"),r.classList.toggle("hidden",I!=="live"),a.classList.toggle("hidden",I!=="files"),P()},A=I=>{if(I.length===0){M.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let z=[...I].reverse();M.innerHTML=z.map(G=>{let _=(G.level||"Information").toLowerCase(),ee=_==="error"||_==="critical"?"log-lvl-err":_==="warning"?"log-lvl-warn":_==="debug"||_==="trace"?"log-lvl-dbg":"log-lvl-inf",N=(G.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${ee}">
          <div class="log-entry-head">
            <span class="mono text-faint">${o(Be(G.timestampUtc))}</span>
            <span class="log-lvl-pill">${o(G.level)}</span>
            <span class="mono text-muted" title="${o(G.category)}">${o(N)}</span>
            ${G.taskId?`<span class="tag tag-parent">#${G.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${o(G.message)}</div>
          ${G.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${o(G.exception)}</pre></details>`:""}
        </div>
      `}).join("")},O=async()=>{try{let I=l.value.trim().replace(/^#/,""),z=I&&/^\d+$/.test(I)?Number(I):void 0,G=await e.queryLogs({level:i.value||void 0,search:d.value.trim()||void 0,taskId:z,limit:300});f.textContent=`\u5171 ${G.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${G.logsDirectory}`,A(G.entries||[])}catch(I){f.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${I.message}`}},D=async(I,z)=>{try{let G=p.value||"all",_=await e.listLogFiles(G);if(k=_.files||[],k.length===0){R.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',j.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${_.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${_.testLogsDirectory}`,x.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(R.innerHTML=k.map(ee=>{let N=(ee.sizeBytes/1024).toFixed(1),V=ee.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",se=`${ee.kind}::${ee.fileName}`;return`<option value="${o(se)}">${o(V)} ${o(ee.fileName)} (${N} KB)</option>`}).join(""),I&&z){let ee=`${I}::${z}`,N=k.find(V=>`${V.kind}::${V.fileName}`.toLowerCase()===ee.toLowerCase());N&&(R.value=`${N.kind}::${N.fileName}`)}await Y()}catch(G){j.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${G.message}`}},Y=async()=>{let I=R.value;if(!I||!I.includes("::"))return;let[z,G]=I.split("::"),_=Number(F.value)||400;x.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let ee=await e.readLogFileTail(z==="test"?"test":"server",G,_);L=ee.file.fullPath,j.textContent=`${ee.file.fullPath} \xB7 \u5171 ${ee.totalLines} \u884C${ee.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${_} \u884C\uFF09`:""}`,x.textContent=ee.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",x.scrollTop=x.scrollHeight}catch(ee){x.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${ee.message}`}},W=async I=>{l.value=I?String(I):"",Pe("logViewerModal"),g("live"),await O()},y=async(I,z)=>{p.value=I,Pe("logViewerModal"),g("files"),await D(I,z)},U=()=>{m(),ye("logViewerModal")};return Ce({id:"logViewerModal",onClose:U}),n.onclick=()=>{g("live"),O()},s.onclick=()=>{g("files"),D()},i.onchange=()=>{O()},h.onclick=()=>{O()},b.onchange=P,d.addEventListener("keydown",I=>{I.key==="Enter"&&O()}),l.addEventListener("keydown",I=>{I.key==="Enter"&&O()}),p.onchange=()=>{D()},R.onchange=()=>{Y()},F.onchange=()=>{Y()},T.onclick=()=>{Y()},S.onclick=()=>{L?st(L,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):v("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},K.onclick=U,{openLiveLogs:W,openLogFile:y,close:U}}function Ms(e,t,n){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),a=document.getElementById("maintRefreshModelsBtn"),i=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),b=document.getElementById("maintModelId"),h=document.getElementById("maintModelName"),f=document.getElementById("maintModelDesc"),M=document.getElementById("maintWorktreeList"),p=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),F=document.getElementById("cleanDeleteBranches"),T=null,S=[],j=()=>{if(!T)return;let c=r.value||Ge(T),E=T.adapters?.find(L=>L.name===c);if(a){let L=!!E?.capabilities?.supportsDynamicModelSync;a.classList.toggle("hidden",!L)}let k=T.modelsByAdapter?.[c]||[];l.innerHTML=k.length>0?k.map(L=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${o(L.displayName)}</strong>
              <span class="tag mono">${o(L.modelId)}</span>
              <span class="tag">${o(L.source)}</span>
              ${L.description?`<span class="task-id">${o(L.description)}</span>`:""}
            </div>
            ${L.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${o(L.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(L=>{L.onclick=()=>{let m=L.dataset.delModel;(async()=>{try{await e.deleteModel(c,m),v(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${m}`),await t()}catch(P){v(`\u5220\u9664\u5931\u8D25\uFF1A${P.message}`)}})()}})},x=()=>{if(S.length===0){M.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}M.innerHTML=S.map((c,E)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${o(c.worktreePath)}</div>
          <div class="task-id">${o(c.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${o(c.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${E}">\u6E05\u7406</button>
      </div>
    `).join(""),M.querySelectorAll("[data-clean-idx]").forEach(c=>{c.onclick=()=>{let E=S[Number(c.dataset.cleanIdx)];E&&(async()=>{try{let k=await e.cleanupOrphanWorktrees([E.worktreePath],F.checked);v(`\u5DF2\u6E05\u7406 ${k.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await K()}catch(k){v(`\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()}})},K=async()=>{M.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{S=await e.listOrphanWorktrees(),x()}catch(c){M.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${o(c.message)}</div>`}};return Ce({id:"maintModal",onClose:()=>ye("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ye("maintModal"),r.onchange=j,a&&(a.onclick=()=>{let c=r.value||Ge(T);c&&(a.disabled=!0,a.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let E=await e.refreshAdapterModels(c);v(`\u5DF2\u5237\u65B0 ${c} \u6A21\u578B\u5217\u8868\uFF08${(E.models||[]).length} \u4E2A\uFF09`),await t()}catch(E){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${E.message}`)}finally{a.disabled=!1,a.textContent="\u5237\u65B0\u6A21\u578B"}})())}),i&&n&&(i.onclick=()=>{ye("maintModal"),n()}),p.onclick=()=>{K()},R.onclick=()=>{(async()=>{try{let c=await e.cleanupOrphanWorktrees([],F.checked);v(`\u5171\u6E05\u7406 ${c.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await K()}catch(c){v(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${c.message}`)}})()},d.addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let E=r.value||Ge(T);await e.saveModel(E,b.value.trim(),h.value.trim(),f.value.trim()),d.reset(),v("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(E){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${E.message}`)}})()}),{open(c){T=c;let E=Ge(c);r.innerHTML=c.adapters.map(k=>`<option value="${o(k.name)}" ${k.name===E?"selected":""}>${o(k.displayName||k.name)}</option>`).join(""),j(),Pe("maintModal"),K()},refresh(c){T=c,s.classList.contains("hidden")||j()}}}var Pa=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],ct=null,Pt=!1,ut=null,Et=!1;function Ea(e){let t=[...new Set(e)].sort((a,i)=>a-i),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],r={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(a=>t.includes(a)).map(a=>r[a]).join("\u3001")}function Ia(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function ze(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",a=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${r} \xB7 ${a}`);let i=ct&&e.presets.find(m=>m.id===ct)||null,l=ut&&e.rules.find(m=>m.id===ut)||null,d=e.presets.length>0?e.presets.map(m=>{let P=e.activePresetId===m.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${P?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${o(m.name)}</strong>
                ${P?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${m.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${o(m.description)}</div>`:""}
              <div class="card-meta">${Ia(m)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${o(m.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${o(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${o(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',b=new Map(e.presets.map(m=>[m.id,m])),h=e.rules.length>0?e.rules.map(m=>{let P=b.get(m.presetId),g=m.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":m.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${m.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${o(g)}</span>
                <span class="tag">${o(Ea(m.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${o(P?P.name:m.presetId)}</strong>
                ${m.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${o(m.name||"")}${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Be(m.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${o(m.id)}" data-next-enabled="${m.enabled?"0":"1"}">${m.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${o(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${o(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',f=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(m=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${m.triggerSource==="schedule"?"tag-branch":""}">${m.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${o(m.presetName)}</strong>
            <span class="text-muted"> \xB7 ${o(m.summary)}</span>
            ${m.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${o(m.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Be(m.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',M=i?.dispatchPaused===!0?"pause":i?.dispatchPaused===!1?"resume":"keep",p=Pt?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${i?`\u7F16\u8F91\u9884\u8BBE\uFF1A${o(i.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${o(i?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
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
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${i?.maxCpuPerformancePercent??""}" placeholder="\u5982 75 \u6216 100" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5 CPU \u6838\u5FC3\u6570\uFF080=\u6EE1\u6838\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${i?.testMaxCpuCores??""}" placeholder="\u5982 8 \u6216 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI \u4F1A\u8BDD\u5E76\u53D1\u69FD\uFF081~32\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${i?.maxConcurrency??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5\u5E76\u53D1\u6570\uFF081~16\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${i?.maxConcurrentTestRuns??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
      </div>
      <label class="field">
        <span>\u8BF4\u660E\u5907\u6CE8\uFF08\u53EF\u9009\uFF09</span>
        <input id="perfPresetDesc" type="text" value="${o(i?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",R=l?.daysOfWeek||[1,2,3,4,5],F=Et?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${l?`\u7F16\u8F91\u89C4\u5219\uFF1A${o(l.name||l.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${o(l?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${e.presets.map(m=>`<option value="${o(m.id)}" ${l?.presetId===m.id?"selected":""}>${o(m.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${o(l?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${Pa.map(m=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${m.value}" ${R.includes(m.value)?"checked":""} />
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
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:14px;background:var(--surface-2);">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="checkbox-inline" style="font-weight:600;">
          <input id="perfPlanGlobalEnabled" type="checkbox" ${e.enabled?"checked":""} />
          <span>\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212</span>
        </label>
        <span class="tag">\u5F53\u524D\u6700\u5927 CPU\uFF1A${o(r)}</span>
        ${e.nextTrigger?`<span class="tag tag-branch">\u4E0B\u6B21\uFF1A${o(e.nextTrigger.displayText)} \xB7 ${o(e.nextTrigger.presetName)}</span>`:""}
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
      ${d}
      ${p}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${h}
      ${F}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${f}
    </div>
  `;let T=n.querySelector("#perfPlanGlobalEnabled");T&&(T.onchange=()=>{t.onSetEnabled(T.checked).then(m=>{t.onShowToast(m.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),ze(m,t)}).catch(m=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${m.message}`))});let S=n.querySelector("#perfApplyTemplateBtn");S&&(S.onclick=async()=>{let m=e.presets.length>0||e.rules.length>0,P=!1;if(m){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;P=!1}try{let g=await t.onApplyTemplate(P);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),ze(g,t)}catch(g){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${g.message}`)}});let j=n.querySelector("#perfAddPresetBtn");j&&(j.onclick=()=>{ct=null,Pt=!0,ze(e,t)});let x=n.querySelector("#perfCancelPresetFormBtn");x&&(x.onclick=()=>{ct=null,Pt=!1,ze(e,t)});let K=n.querySelector("#perfPresetForm");K&&(K.onsubmit=async m=>{m.preventDefault();let P=(n.querySelector("#perfPresetName")?.value||"").trim(),g=(n.querySelector("#perfPresetDesc")?.value||"").trim(),A=n.querySelector("#perfPresetDispatch")?.value||"keep",O=(n.querySelector("#perfPresetCpu")?.value||"").trim(),D=(n.querySelector("#perfPresetCores")?.value||"").trim(),Y=(n.querySelector("#perfPresetConc")?.value||"").trim(),W=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),y={id:ct||"",name:P,description:g,dispatchPaused:A==="pause"?!0:A==="resume"?!1:null,maxCpuPerformancePercent:O!==""?Number(O):null,testMaxCpuCores:D!==""?Number(D):null,maxConcurrency:Y!==""?Number(Y):null,maxConcurrentTestRuns:W!==""?Number(W):null};try{let U=await t.onSavePreset(y);ct=null,Pt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${P}\u300D`),ze(U,t)}catch(U){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${U.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(m=>{m.onclick=async()=>{let P=m.dataset.presetId||"";m.disabled=!0;try{let g=await t.onApplyPreset(P,!1);t.onShowToast(g.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${g.record.presetName}\u300D\uFF1A${g.record.summary}`:`\u9884\u8BBE\u300C${g.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${g.record.errorMessage||g.record.summary}`),ze(g.snapshot,t)}catch(g){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${g.message}`)}finally{m.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(m=>{m.onclick=()=>{ct=m.dataset.presetId||null,Pt=!0,ze(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(m=>{m.onclick=async()=>{let P=m.dataset.presetId||"",g=e.presets.find(O=>O.id===P);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${g?.name||P}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let O=await t.onDeletePreset(P);ct===P&&(ct=null,Pt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),ze(O,t)}catch(O){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}}});let c=n.querySelector("#perfAddRuleBtn");c&&(c.onclick=()=>{ut=null,Et=!0,ze(e,t)});let E=n.querySelector("#perfCancelRuleFormBtn");E&&(E.onclick=()=>{ut=null,Et=!1,ze(e,t)});let k=m=>{n.querySelectorAll(".perf-rule-day-cb").forEach(P=>{P.checked=m.includes(Number(P.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>k([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>k([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>k([0,6]));let L=n.querySelector("#perfRuleForm");L&&(L.onsubmit=async m=>{m.preventDefault();let P=(n.querySelector("#perfRuleTime")?.value||"").trim(),g=n.querySelector("#perfRulePreset")?.value||"",A=(n.querySelector("#perfRuleName")?.value||"").trim(),O=n.querySelector("#perfRuleNotify")?.checked??!0,D=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(Y=>Y.checked).map(Y=>Number(Y.value));try{let Y=await t.onSaveRule({id:ut||"",name:A,enabled:l?.enabled??!0,presetId:g,daysOfWeek:D,timeOfDay:P,notifyOnTrigger:O});ut=null,Et=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),ze(Y,t)}catch(Y){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${Y.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(m=>{m.onclick=async()=>{let P=m.dataset.ruleId||"",g=m.dataset.nextEnabled==="1";try{let A=await t.onToggleRule(P,g);t.onShowToast(g?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),ze(A,t)}catch(A){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${A.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(m=>{m.onclick=()=>{ut=m.dataset.ruleId||null,Et=!0,ze(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(m=>{m.onclick=async()=>{let P=m.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let A=await t.onDeleteRule(P);ut===P&&(ut=null,Et=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),ze(A,t)}catch(A){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${A.message}`)}}})}function Ps(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((a,i)=>{let l=a.name===t?1:0,d=i.name===t?1:0;if(l!==d)return d-l;let b=a.isAvailable?1:0,h=i.isAvailable?1:0;return b!==h?h-b:a.name.localeCompare(i.name)}).map(a=>{let i=a.displayName?.trim()||a.name,l=!!(t&&a.name===t),d=!!a.capabilities?.supportsLiveProbe,b=!!a.capabilities?.supportsDynamicModelSync,h=!!a.capabilities?.supportsConnectionConfig,f=a.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${o(a.transportKind)}</span>`:"",M=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",p=d||b||h?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${o(a.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${o(i)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${b?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${o(a.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${o(i)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${h?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${o(i)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${a.isAvailable?"tag-hash":"tag-warn"}" title="${o(a.statusSummary)}">
              ${o(i)}: ${a.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${M}
            ${f}
          </div>
          ${p}
        </div>
        ${a.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${o(a.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Es(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Ca(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function Ba(e){return`pwsh -File "${e}"`}function La(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function Is(e,t,n="auto"){let s=t.getBoundingClientRect(),r=window.innerWidth,a=window.innerHeight,i=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,d=e.offsetHeight||0,h=n==="left"||n==="auto"&&s.left+s.width/2<r/2?s.left:s.right-l,f=Math.max(i,r-l-i),M=Math.max(i,Math.min(h,f));e.style.left=`${Math.round(M)}px`,e.style.right="auto";let p=s.bottom+6,R=p;if(d>0&&p+d>a-i&&s.top-d-6>=i)R=s.top-d-6;else{let F=d>0?Math.min(d,a-i*2):Math.min(200,a-i*2),T=Math.max(i,a-F-i);R=Math.max(i,Math.min(p,T))}e.style.top=`${Math.round(R)}px`}function In(e,t,n){let s=t.mergeQueue,r=t.testQueue,a=s?.active,i=s?.queued||[],l=r?.running||[],d=r?.queued||[],b=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,h=a?l.find(S=>S.taskId===a.taskId&&S.kind==="MergeVerify"):void 0,f=a?`<div class="queue-entry" data-pop-task="${a.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${a.taskId}</span> <strong>${o(a.taskTitle)}</strong></span>
         </div>
         ${ln(a,void 0,h)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',M=i.length>0?i.map(S=>`
        <div class="queue-entry" data-pop-task="${S.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${S.queuePosition}</strong> <span class="task-key task-key-sm">#${S.taskId}</span> ${o(S.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${S.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${S.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${S.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${je(S.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${S.priority}</span>
          </div>
        </div>
      `).join(""):"",p=l.length>0?l.map(S=>`
        <div class="queue-entry" data-pop-task="${S.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${S.taskId}</span> <strong>${o(S.taskTitle)}</strong></span>
          </div>
          ${Wt(S,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',R=d.length>0?d.map(S=>`
        <div class="queue-entry" data-pop-task="${S.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${S.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${S.taskId}</span> ${o(S.taskTitle)}</span>
            <span class="test-progress-meta">${S.estimatedRemainingMs?`\u7EA6\u7B49 ~${je(S.estimatedRemainingMs)}`:o(S.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",F=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${b}</span>
    </div>
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(a?1:0)+i.length}</span>
        </div>
        ${f}
        ${M?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${i.length}\uFF09</div>${M}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${b} \xB7 \u961F ${d.length}</span>
        </div>
        ${p}
        ${R?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${d.length}\uFF09</div>${R}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(S=>{S.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(S.dataset.popTask))}});let T=e.querySelector("#popUnlockMergeBtn");if(T&&s?.mergeLockTaskId){let S=s.mergeLockTaskId;T.onclick=()=>{(async()=>await tt(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${S} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function pn(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:a,testQueue:i}=t,l=t.hasActiveRepository!==!1&&!!r,d=r?.maxConcurrency??8,b=i?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,h=Math.max(1,r?.totalLogicalProcessors??16),f=r?.testMaxCpuCores??0,M=f>0&&f<h?`${f}/${h}`:`\u4E0D\u9650(${h})`,p=a.find(y=>y.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",F=Ca(t),T=Ba(F),S=La(F),j=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",x=Ps(a,j,R),K=l&&r?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
          <div class="text-muted">\u5F53\u524D\u5360\u69FD ${r.activeSlotCount} \u4E2A</div>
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
          <div class="text-muted">\u8FD0\u884C\u4E2D ${i?.activeCount??0} \xB7 \u6392\u961F ${i?.queuedCount??0}</div>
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
          <span class="stepper-val">${M}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&r?`${o(r.repositoryName)} (${o(r.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${K}
    ${Aa(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${j?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${o(j)}</span>`:""}
      </div>
      ${x}
      ${p?`
      <div id="resAntigravityForm" class="${R?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${o(S)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${o(T)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${o(F)}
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
  `;let c=e.querySelector("#resDecConc");c&&(c.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let E=e.querySelector("#resIncConc");E&&(E.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let k=e.querySelector("#resDecTest");k&&(k.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,b-1))});let L=e.querySelector("#resIncTest");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,b+1))});let m=e.querySelector("#resDecCores");m&&(m.onclick=()=>{if(h<=1)return;let y=f<=0||f>=h?h-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,y)});let P=e.querySelector("#resIncCores");P&&(P.onclick=()=>{if(f<=0||f>=h)return;let y=f+1>=h?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,y)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(y=>{y.onclick=()=>{let U=y.dataset.presetId||"";!U||!n.onApplyPerformancePreset||(y.disabled=!0,n.onApplyPerformancePreset(U).finally(()=>{y.disabled=!1}))}});let g=e.querySelector("#resProbeAntigravityBtn");g&&(g.onclick=()=>{n.onProbeAntigravity&&(g.disabled=!0,g.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{g.disabled=!1,g.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let A=e.querySelector("#resToggleConnectBtn"),O=e.querySelector("#resAntigravityForm");A&&O&&(A.onclick=()=>{let y=O.classList.contains("hidden");e.dataset.antigravityConnectOpen=y?"1":"0",O.classList.toggle("hidden",!y),A.textContent=y?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let D=e.querySelector("#resCopyChatPromptBtn");D&&(D.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${S}`)})});let Y=e.querySelector("#resCopySyncCmdBtn");Y&&(Y.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${T}`)})});let W=e.querySelector("#resAgSubmitBtn");W&&(W.onclick=()=>{if(!n.onConnectAntigravity)return;let y=e.querySelector("#resAgAddress")?.value.trim()??"",U=e.querySelector("#resAgToken")?.value.trim()??"",I=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!y||!U){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}W.disabled=!0,W.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:y,csrfToken:U,projectId:I||void 0}).then(z=>{z?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{W.disabled=!1,W.textContent="\u8FDE\u63A5"})}),Es(e,n)}function Aa(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",r=(t.presets||[]).slice(0,6).map(a=>`<button type="button" class="btn btn-xs ${t.activePresetId===a.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${o(a.id)}" title="${o(a.description||a.name)}">${o(a.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">\u6027\u80FD\u8BA1\u5212 \xB7 \u6700\u5927 CPU ${o(n)}</div>
          <div class="text-muted" style="font-size:11px;">${o(s)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">\u2699 \u7BA1\u7406\u8BA1\u5212</button>
      </div>
      ${r?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${r}</div>`:""}
    </div>
  `}var Ct=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function mn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function _t(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],r=Ge(e),a=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:r,i=e?.adapters?.find(h=>h.name.toLowerCase()===a.toLowerCase()),l=s?.model?.trim()||t,b=(e?.modelsByAdapter?.[a]||[]).find(h=>h.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:a,adapterDisplayName:i?.displayName||a,model:l,modelDisplayName:b?.displayName||l}}function gn(e,t,n,s){let r=(n.adapterName||"").trim().toLowerCase(),a=(n.model||"").trim().toLowerCase(),i=mn(a),l=Ct.map(b=>{let h=_t(t,b.key),f=h.isConfigured&&h.adapterName.toLowerCase()===r&&h.model.toLowerCase()===a,M=i===b.key&&(r==="auto"||r===""||!h.isConfigured),p=f||M,R=h.isConfigured?`${h.adapterDisplayName} \xB7 ${h.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",F=h.isConfigured?`${b.label} \u6863\u4F4D \u2192 ${h.adapterDisplayName} (${h.adapterName}) / ${h.modelDisplayName} (${h.model})`:`${b.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${b.badgeClass}${p?" is-active":""}${h.isConfigured?"":" is-unconfigured"}" data-tier-key="${b.key}" title="${o(F)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${o(b.label)}</span>
          ${p?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${o(R)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${ne("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(b=>{b.onclick=()=>{let h=b.dataset.tierKey,f=_t(t,h);s.onSelectTier(h,f)}});let d=e.querySelector(".tier-config-link");d&&s.onOpenTierConfig&&(d.onclick=()=>s.onOpenTierConfig?.())}var Ra={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function Ha(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Da(e){return Ra[e]||e||"\u6A21\u578B"}var It=null;function rt(e,t){let n=t.boardState,s=t.adapterName||"",r=t.value??"",a=!!t.allowEmpty,i=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,d=t.allowCustom!==!1,b=!!t.allowSaveCustom,h=t.placeholder||"\u9009\u62E9\u6A21\u578B...",f=!1,M=!1,p=!1,R=!1,F="",T=-1,S=null;e.classList.add("ms-host");let j=()=>s&&s!=="auto"&&s!=="tier"?s:Ge(n),x=()=>{let I=j();return n?.adapters?.find(z=>z.name.toLowerCase()===I.toLowerCase())||null},K=()=>{let I=j();if(!n?.modelsByAdapter)return[];let z=n.modelsByAdapter[I];if(z)return z;let G=Object.keys(n.modelsByAdapter).find(_=>_.toLowerCase()===I.toLowerCase());return G?n.modelsByAdapter[G]:[]},c=()=>{let I=[],z=new Set;if(l)for(let _ of Ct){let ee=_t(n,_.key),N=ee.isConfigured?`\u2192 ${ee.adapterDisplayName} / ${ee.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${ee.adapterDisplayName})`;I.push({group:"tier",value:_.key,displayName:`${_.label} \u6863\u4F4D`,subtitle:_.key,description:`${_.shortDesc} ${N}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:_.key}),z.add(_.key.toLowerCase())}let G=K();for(let _ of G){let ee=_.modelId.toLowerCase();l&&z.has(ee)||(z.add(ee),I.push({group:Ha(_),value:_.modelId,displayName:_.displayName||_.modelId,subtitle:_.displayName&&_.displayName!==_.modelId?_.modelId:"",description:_.description||"",sourceLabel:Da(_.source)}))}return I},E=I=>{if(!I)return null;let z=c(),G=z.find(_=>_.value.toLowerCase()===I.toLowerCase());if(G)return G;if(l){let _=mn(I);if(_)return z.find(ee=>ee.group==="tier"&&ee.value===_)||null}return null},k=I=>I?E(I)!==null:a,L=()=>{t.onChange?.(r,{isCustom:f||!!r&&!k(r),saveCustom:M})},m=()=>{R&&(R=!1,F="",T=-1,S&&(S.remove(),S=null),document.removeEventListener("mousedown",P,!0),document.removeEventListener("keydown",g,!0),window.removeEventListener("resize",A),It===m&&(It=null),U())},P=I=>{let z=I.target;z&&(e.contains(z)||S?.contains(z)||m())},g=I=>{R&&I.key==="Escape"&&(I.preventDefault(),I.stopPropagation(),m())},A=()=>{if(!S)return;let I=e.querySelector(".ms-trigger");if(!I)return;let z=I.getBoundingClientRect(),G=Math.max(z.width,280),_=Math.min(G,window.innerWidth-20),ee=Math.max(10,Math.min(z.left,window.innerWidth-_-10)),N=window.innerHeight-z.bottom-12,V=z.top-12,se=N<220&&V>N,B=Math.max(160,Math.min(340,se?V:N));S.style.width=`${_}px`,S.style.left=`${ee}px`,se?(S.style.top="auto",S.style.bottom=`${window.innerHeight-z.top+4}px`):(S.style.bottom="auto",S.style.top=`${z.bottom+4}px`);let C=S.querySelector(".ms-list");C&&(C.style.maxHeight=`${Math.max(120,B-92)}px`)},O=(I,z=!1)=>{r=I,f=z,z||(M=!1),m(),U(),L(),z&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},D=async()=>{let I=j();if(!(!I||p)){p=!0,U(),R&&W();try{let z=await t.transport.refreshAdapterModels(I);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[z.adapterName||I]:z.models||[]}),t.onModelsRefreshed?.(z.adapterName||I,z.models||[]),v(`\u5DF2\u5237\u65B0 ${I} \u6A21\u578B\u5217\u8868\uFF08${(z.models||[]).length} \u4E2A\uFF09`)}catch(z){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${z.message}`)}finally{p=!1,U(),R&&W()}}},Y=()=>{let I=F.trim().toLowerCase(),z=[];a&&(!I||i.toLowerCase().includes(I)||"\u9ED8\u8BA4".includes(I)||"\u7559\u7A7A".includes(I))&&z.push({type:"empty"});for(let G of c())(!I||G.displayName.toLowerCase().includes(I)||G.value.toLowerCase().includes(I)||G.description.toLowerCase().includes(I)||G.sourceLabel.toLowerCase().includes(I))&&z.push({type:"entry",entry:G});return z},W=()=>{if(!S)return;let I=S.querySelector(".ms-list");if(!I)return;let z=Y();if(z.length===0){I.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${o(F)}\u300D\u7684\u6A21\u578B${d?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let G={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},_=[],ee=0,N=null;for(let V of z){if(V.type==="empty"){let q=!f&&r==="",oe=ee===T;_.push(`
          <button type="button" class="ms-option${q?" is-selected":""}${oe?" is-highlighted":""}" data-ms-idx="${ee}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${o(i)}</span>
            </div>
            ${q?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),ee++;continue}let{entry:se}=V;se.group!==N&&(N=se.group,_.push(`<div class="ms-group-label">${o(G[se.group])}</div>`));let B=!f&&r.toLowerCase()===se.value.toLowerCase(),C=ee===T,$=se.tierKey?`<span class="ms-tier-tag tier-badge-${se.tierKey}">${o(se.tierKey.toUpperCase())}</span>`:"";_.push(`
        <button type="button" class="ms-option${B?" is-selected":""}${C?" is-highlighted":""}" data-ms-idx="${ee}" data-ms-val="${o(se.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${$}
              <span class="ms-option-name">${o(se.displayName)}</span>
              ${se.subtitle?`<span class="ms-option-id mono">${o(se.subtitle)}</span>`:""}
              <span class="ms-option-source">${o(se.sourceLabel)}</span>
            </div>
            ${se.description?`<div class="ms-option-desc">${o(se.description)}</div>`:""}
          </div>
          ${B?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),ee++}I.innerHTML=_.join(""),I.querySelectorAll("[data-ms-val]").forEach(V=>{V.onclick=()=>{O(V.dataset.msVal??"",!1)}})},y=()=>{if(R){m();return}It&&It!==m&&It(),It=m,R=!0,F="",T=-1;let I=x(),z=!!I?.capabilities?.supportsDynamicModelSync,G=j();S=document.createElement("div"),S.className="ms-dropdown",S.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${o(I?.displayName||G||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${z?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${o(I?.displayName||G)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${ne("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(S),W(),A(),U();let _=S.querySelector(".ms-search-input");_.oninput=()=>{F=_.value,T=0,W()},_.onkeydown=V=>{let se=Y();if(V.key==="ArrowDown")V.preventDefault(),se.length>0&&(T=(T+1)%se.length,W(),S?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(V.key==="ArrowUp")V.preventDefault(),se.length>0&&(T=T<=0?se.length-1:T-1,W(),S?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(V.key==="Enter"){V.preventDefault();let B=se[T>=0?T:0];B?O(B.type==="empty"?"":B.entry.value,!1):d&&F.trim()&&O(F.trim(),!0)}};let ee=S.querySelector(".ms-dropdown-refresh");ee&&(ee.onclick=()=>{D()});let N=S.querySelector(".ms-custom-trigger");N&&(N.onclick=()=>{let V=F.trim()||r;O(V,!0)}),window.setTimeout(()=>_.focus(),0),document.addEventListener("mousedown",P,!0),document.addEventListener("keydown",g,!0),window.addEventListener("resize",A)},U=()=>{let z=!!x()?.capabilities?.supportsDynamicModelSync,G=E(r),_="";f?_=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${o(r||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:r?G?_=`
        <span class="ms-trigger-text">
          ${G.tierKey?`<span class="ms-tier-tag tier-badge-${G.tierKey}">${o(G.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${o(G.displayName)}</span>
          ${G.subtitle?`<span class="ms-trigger-id mono">${o(G.subtitle)}</span>`:""}
        </span>
      `:_=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${o(r)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:_=`<span class="ms-trigger-text ms-trigger-placeholder">${o(a?i:h)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${R?" is-open":""}" aria-expanded="${R?"true":"false"}">
          ${_}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${z?`<button type="button" class="btn btn-sm ms-refresh-btn${p?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${p?"disabled":""}>${ne("refresh",13)}</button>`:""}
      </div>
      ${d&&f?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${o(r)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${b?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${M?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let ee=e.querySelector(".ms-trigger");ee.onclick=()=>y();let N=e.querySelector(".ms-refresh-btn");N&&(N.onclick=()=>{D()});let V=e.querySelector(".ms-custom-input");V&&(V.oninput=()=>{r=V.value.trim(),L()});let se=e.querySelector(".ms-save-custom-cb");se&&(se.onchange=()=>{M=se.checked,L()});let B=e.querySelector(".ms-back-picker-btn");B&&(B.onclick=()=>{f=!1,M=!1,U(),y()})};return U(),{getValue:()=>r.trim(),isCustomValue:()=>f||!!r.trim()&&!k(r.trim()),shouldSaveCustom:()=>f&&M,setState(I){I.boardState!==void 0&&(n=I.boardState),I.adapterName!==void 0&&(s=I.adapterName),I.includeTierOptions!==void 0&&(l=I.includeTierOptions),I.allowEmpty!==void 0&&(a=I.allowEmpty),I.value!==void 0&&(r=I.value,f=!1,M=!1),U(),R&&W()},destroy(){m(),e.innerHTML=""}}}var Cs=!1,ge=null;function zt(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function hn(e){if(!ge)return;let t=ge.resolve;ge=null,ye("pathPickerModal"),t(e)}async function at(e){if(!ge)return;let t=zt();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ge.transport.browseFileSystem({path:e,mode:ge.mode,includeHidden:ge.includeHidden});if(!ge)return;ge.lastResult=n,ge.currentPath=n.currentPath||"",ge.mode==="directory"&&(ge.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),Bn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${o(n.message)}</div>`}}function Bn(){if(!ge||!ge.lastResult)return;let e=zt(),t=ge.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ge.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(a=>{let i=a.kind==="home"?"home":a.kind==="drive"?"hard-drive":a.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===a.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${o(a.fullPath)}" title="${o(a.fullPath)}">${ne(i,12)}<span>${o(a.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(a=>{a.onclick=()=>{at(a.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${ne("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((a,i,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${i===l.length-1?"is-active":""}" data-pp-crumb="${o(a.fullPath)}" title="${o(a.fullPath)}">${o(a.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(a=>{a.onclick=()=>{let i=a.dataset.ppCrumb||"";at(i==="__roots__"?"__roots__":i)}});let s=ge.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(a=>!s||a.name.toLowerCase().includes(s));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=r.map(a=>{let i=!!(ge?.selectedPath&&ge.selectedPath.toLowerCase()===a.fullPath.toLowerCase()),l=a.isDirectory?a.isGitRepository?"git-branch":"folder":"file-text",d=a.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",b=!a.isDirectory&&typeof a.sizeBytes=="number"?`<span class="text-faint mono">${a.sizeBytes<1024?`${a.sizeBytes} B`:`${(a.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",h=a.isDirectory||ge?.mode==="all"?`<button type="button" class="btn btn-xs ${i?"btn-primary":""}" data-pp-select="${o(a.fullPath)}">\u9009\u4E2D</button>`:"",f=a.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${i?"is-selected":""}" data-pp-row="${o(a.fullPath)}" data-pp-dir="${a.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${a.isGitRepository?"is-git":""}">${ne(l,15)}</span>
              <span class="path-entry-name" title="${o(a.fullPath)}">${o(a.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${b}
              ${f}
              ${h}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(a=>{let i=a.dataset.ppRow||"",l=a.dataset.ppDir==="1";a.onclick=()=>{ge&&(l?at(i):(ge.selectedPath=i,Cn(),Bn()))},a.ondblclick=()=>{ge&&(!l||ge.mode==="directory")&&hn(i)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(a=>{a.onclick=i=>{i.stopPropagation(),ge&&(ge.selectedPath=a.dataset.ppSelect||"",Cn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let d=(l.dataset.ppRow||"").toLowerCase()===ge?.selectedPath.toLowerCase();l.classList.toggle("is-selected",d)}))}})),Cn()}function Cn(){if(!ge)return;let e=zt(),t=ge.selectedPath||ge.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Fa(){if(Cs)return;Cs=!0;let e=zt();Ce({id:"pathPickerModal",onClose:()=>{if(ge){let n=ge.resolve;ge=null,n(null)}}}),e.closeBtn.onclick=()=>hn(null),e.cancelBtn.onclick=()=>hn(null),e.confirmBtn.onclick=()=>{let n=ge?.selectedPath||ge?.currentPath||"";n&&hn(n)},e.goBtn.onclick=()=>{at(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),at(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ge?.lastResult&&at(ge.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{at("__roots__")},e.refreshBtn.onclick=()=>{ge&&at(ge.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ge&&(ge.includeHidden=e.hiddenCb.checked,at(ge.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ge&&(ge.filterText=e.filterInput.value,Bn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ge||!ge.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){v("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ge.transport.createDirectory(ge.currentPath,n);e.newFolderWrap.classList.add("hidden"),v(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await at(s.fullPath)}catch(s){v(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Na(e,t={}){Fa(),ge&&(ge.resolve(null),ge=null);let n=zt();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ge={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Pe("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),at(t.initialPath?.trim()||void 0)})}function Kt(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(s,e),s.appendChild(e));let a=document.createElement("button");a.type="button",a.className="btn btn-sm path-browse-btn",a.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",a.innerHTML=`${ne("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,a.onclick=()=>{Na(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(i=>{i&&(e.value=i,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(a)}function Oa(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Bs(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function Ls(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${o(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function fn(e,t,n){let s=t.repositories||[],r=t.activeRepositoryId||null,a=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(i=>{let l=!!(r&&i.id===r),d=i.exists?i.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':i.runningTaskCount>0||i.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${i.runningTaskCount}${i.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${i.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${i.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${o(i.id)}" title="${o(i.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${o(i.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${o(i.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Bs(i.vcsKind)}
              ${Ls(i)}
              ${(i.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${o(i.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
              ${i.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${d}
            </div>
          </div>
          <div class="repo-switcher-path mono">${o(i.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ne("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${a}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ne("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ne("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(i=>{i.onclick=()=>{let l=i.dataset.switchRepo||"";if(!l||l===r){e.classList.add("hidden");return}i.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function As(e,t,n,s){let r=t.adapters||[],a=t.userConfig,i=a?.defaultAdapter||"auto",l=a?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${i==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${o(l)}\uFF09`:""}</option>`,...r.map(T=>{let S=T.displayName||T.name,j=T.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${o(T.name)}"${i===T.name?" selected":""}>${o(S)} (${j})</option>`})].join(""),b=r.map(T=>`
    <span class="tag ${T.isAvailable?"tag-hash":""}" title="${o(T.statusSummary)}">
      ${o(T.displayName||T.name)}: ${T.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>\u6B22\u8FCE\u4F7F\u7528 AgentBoard \u591A\u4ED3\u5E93\u7F16\u6392\u770B\u677F</h2>
        <p class="text-muted">\u5F53\u524D\u4EE5\u65E0\u4ED3\u5E93\u6A21\u5F0F\u542F\u52A8\u3002\u6BCF\u4E2A Git \u4ED3\u5E93\u62E5\u6709\u72EC\u7ACB\u9694\u79BB\u7684\u5DE5\u5355\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E\u5DE5\u4F5C\u6811\uFF0C\u4F60\u53EF\u4EE5\u968F\u65F6\u6DFB\u52A0\u591A\u4E2A\u4ED3\u5E93\u5E76\u5728\u9876\u680F\u4E00\u952E\u5207\u6362\u3002</p>
        ${a?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">\u7528\u6237\u914D\u7F6E\u6587\u4EF6\uFF1A${o(a.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${ne("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${ne("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${ne("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u6863\u4F4D\uFF08Harness\uFF09</span></h3>
          <div class="card-meta">${b||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
            <select id="emptyPrefAdapter">${d}</select>
          </label>
          <div class="field" style="flex:1.4;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite \u6863\u4F4D\uFF09</span>
            <div id="emptyPrefModelHost"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u4E2A\u4EBA\u504F\u597D</button>
        </form>
      </div>
    </div>
  `,Kt(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Kt(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let h=e.querySelector("#emptyAddRepoForm");h.onsubmit=T=>{T.preventDefault();let S=e.querySelector("#emptyAddRepoBtn"),j=e.querySelector("#emptyAddRepoPath").value.trim(),x=e.querySelector("#emptyAddRepoName").value.trim(),K=e.querySelector("#emptyAddRepoBranch").value.trim(),c=e.querySelector("#emptyAddInitGit").checked;j&&(S.disabled=!0,S.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:j,name:x||void 0,baseBranch:K||void 0,createDirectory:!1,initializeGit:c,createInitialCommit:!0,activate:!0}).then(async E=>{v(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${E.repository.name}`),await s.onRepositoryChanged()}).catch(E=>{v(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{S.disabled=!1,S.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let f=e.querySelector("#emptyCreateRepoForm");f.onsubmit=T=>{T.preventDefault();let S=e.querySelector("#emptyCreateRepoBtn"),j=e.querySelector("#emptyCreateRepoPath").value.trim(),x=e.querySelector("#emptyCreateRepoName").value.trim(),K=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",c=e.querySelector("#emptyCreateInitCommit").checked;j&&(S.disabled=!0,S.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:j,name:x||void 0,baseBranch:K,createDirectory:!0,initializeGit:!0,createInitialCommit:c,activate:!0}).then(async E=>{v(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${E.repository.name}`),await s.onRepositoryChanged()}).catch(E=>{v(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{S.disabled=!1,S.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let M=e.querySelector("#emptyUserPrefForm"),p=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),F=rt(R,{transport:n,boardState:t,adapterName:p.value,value:a?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});p.onchange=()=>{F.setState({adapterName:p.value})},M.onsubmit=T=>{T.preventDefault();let S=p.value,j=F.getValue();n.updateUserConfig({defaultAdapter:S,defaultModel:j}).then(async()=>{v("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(x=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${x.message}`)})}}function Rs(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),r=document.getElementById("repoMgrTabReposBtn"),a=document.getElementById("repoMgrTabUserBtn"),i="repos",l=null,d=[],b=null,h=null,f=[],M=()=>{for(let j of f)j.destroy();f=[]},p=()=>{M(),ye("repoManagerModal")};Ce({id:"repoManagerModal",onClose:p}),document.getElementById("closeRepoManagerBtn").onclick=p,r.onclick=()=>{i="repos",F()},a.onclick=()=>{i="user",F()};async function R(j){l=j;try{let x=await e.listRepositories();d=x.repositories||[],b=x.activeRepositoryId||null,h=x.userConfig||j?.userConfig||null}catch{d=j?.repositories||[],b=j?.activeRepositoryId||null,h=j?.userConfig||null}F()}function F(){r.classList.toggle("active",i==="repos"),a.classList.toggle("active",i==="user"),i==="repos"?T():S()}function T(){M();let j=d.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':d.map(c=>{let E=!!(b&&c.id===b);return`
          <div class="repo-mgr-row ${E?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${o(c.name)}</strong>
                <span class="tag">${o(c.baseBranch||"main")}</span>
                ${Bs(c.vcsKind)}
                ${Ls(c)}
                ${E?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${c.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${c.loadError?`<span class="tag tag-warn" title="${o(c.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${c.activeTaskCount} \xB7 \u8FD0\u884C ${c.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${o(c.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${o(c.dataDirectory)}</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${o(c.id)}" ${c.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${o(c.id)}">
                    <option value="Agent"${(c.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${c.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${c.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${o(c.id)}">
                    <option value="EnforceWhenDeclared"${(c.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${c.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${c.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${c.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${o(c.id)}">
                    <option value="Auto"${(c.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${c.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${c.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${o(c.id)}" ${c.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${o(c.id)}" value="${o((c.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${o(c.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${E?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${o(c.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${o(c.id)}" data-mgr-name="${o(c.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${d.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${j}</div>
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
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(c=>{c.onchange=()=>{let E=c.dataset.mgrWtToggle||"";if(!E)return;let k=c.checked;c.disabled=!0,e.updateRepositorySettings(E,{requireWalkthrough:k}).then(async L=>{d=L.repositories||d,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${L.repository.name}\u300D${k?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(L=>{c.checked=!k,v(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{c.disabled=!1})}}),s.querySelectorAll("[data-mgr-review-policy]").forEach(c=>{let E=c.dataset.mgrReviewPolicy||"",k=c.value;c.dataset.prev=k,c.onchange=()=>{if(!E)return;let L=c.value,m=c.dataset.prev||"Agent";c.disabled=!0,e.updateRepositorySettings(E,{reviewPolicy:L}).then(async P=>{d=P.repositories||d,c.dataset.prev=L,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(P=>{c.value=m,v(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{c.disabled=!1})}}),s.querySelectorAll("[data-mgr-scope-mode]").forEach(c=>{let E=c.dataset.mgrScopeMode||"",k=c.value;c.dataset.prev=k,c.onchange=()=>{if(!E)return;let L=c.value,m=c.dataset.prev||"EnforceWhenDeclared";c.disabled=!0,e.updateRepositorySettings(E,{scopeEnforcement:L}).then(async P=>{d=P.repositories||d,c.dataset.prev=L,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(P=>{c.value=m,v(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{c.disabled=!1})}}),s.querySelectorAll("[data-mgr-isolation-mode]").forEach(c=>{let E=c.dataset.mgrIsolationMode||"",k=c.value;c.dataset.prev=k,c.onchange=()=>{if(!E)return;let L=c.value,m=c.dataset.prev||"Auto";c.disabled=!0,e.updateRepositorySettings(E,{workspaceIsolationMode:L}).then(async P=>{d=P.repositories||d,c.dataset.prev=L,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated(),await R(l)}).catch(P=>{c.value=m,v(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{c.disabled=!1})}}),s.querySelectorAll("[data-mgr-self-expand]").forEach(c=>{c.onchange=()=>{let E=c.dataset.mgrSelfExpand||"";if(!E)return;let k=c.checked;c.disabled=!0,e.updateRepositorySettings(E,{allowAgentSelfExpandScope:k}).then(async L=>{d=L.repositories||d,v(`\u5DF2\u4E3A\u300C${L.repository.name}\u300D${k?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(L=>{c.checked=!k,v(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{c.disabled=!1})}}),s.querySelectorAll("[data-mgr-save-scopes]").forEach(c=>{let E=c.dataset.mgrSaveScopes||"",k=s.querySelector(`[data-mgr-scopes-input="${CSS.escape(E)}"]`),L=()=>{if(!E||!k)return;let m=Oa(k.value);c.disabled=!0,c.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(E,{defaultAllowedScopes:m}).then(async P=>{d=P.repositories||d;let g=P.repository.defaultAllowedScopes||[];k.value=g.join(", "),v(g.length>0?`\u5DF2\u4FDD\u5B58\u300C${P.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${g.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${P.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(P=>{v(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u4FDD\u5B58\u8303\u56F4"})};c.onclick=L,k&&(k.onkeydown=m=>{m.key==="Enter"&&(m.preventDefault(),L())})}),s.querySelectorAll("[data-mgr-switch]").forEach(c=>{c.onclick=()=>{let E=c.dataset.mgrSwitch||"";E&&(c.disabled=!0,e.switchRepository(E).then(async k=>{v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${k.repository.name}`),p(),await t.onRepositoryChanged()}).catch(k=>{v(`\u5207\u6362\u5931\u8D25\uFF1A${k.message}`),c.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(c=>{c.onclick=()=>{let E=c.dataset.mgrRemove||"",k=c.dataset.mgrName||E;E&&(async()=>{if(await tt(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${k}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(E,!1),v(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${k}`),await t.onRepositoryChanged(),await R(l)}catch(m){let P=m.message;if(P.includes("force=true")){if(!await tt(`${P}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(E,!0),v(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${k}`),await t.onRepositoryChanged(),await R(l)}else v(`\u79FB\u9664\u5931\u8D25\uFF1A${P}`)}})()}});let x=s.querySelector("#mgrRepoPath");Kt(x,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let K=s.querySelector("#mgrAddRepoForm");K.onsubmit=c=>{c.preventDefault();let E=s.querySelector("#mgrAddRepoSubmitBtn"),k=s.querySelector("#mgrRepoPath").value.trim(),L=s.querySelector("#mgrRepoName").value.trim(),m=s.querySelector("#mgrRepoBranch").value.trim(),P=s.querySelector("#mgrVcsKind")?.value||"Auto",g=s.querySelector("#mgrIsolationMode")?.value||"Auto",A=s.querySelector("#mgrCreateDir").checked,O=s.querySelector("#mgrInitGit").checked||A&&(P==="Auto"||P==="Git"),D=s.querySelector("#mgrInitCommit").checked;k&&(E.disabled=!0,E.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:k,name:L||void 0,baseBranch:m||void 0,vcsKind:P,workspaceIsolationMode:g,createDirectory:A,initializeGit:O,createInitialCommit:D,activate:!0}).then(async Y=>{v(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${Y.repository.name}`),p(),await t.onRepositoryChanged()}).catch(Y=>{v(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${Y.message}`)}).finally(()=>{E.disabled=!1,E.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function S(){M();let j=h,x=l?.adapters||[],K=j?.defaultAdapter||"auto",c=j?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",E=[`<option value="auto"${K==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${c?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${o(c)}\uFF09`:""}</option>`,...x.map(D=>{let Y=D.displayName||D.name;return`<option value="${o(D.name)}"${K===D.name?" selected":""}>${o(Y)}\uFF08${D.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),k=D=>[`<option value=""${!D||D==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${c?`\uFF08${o(c)}\uFF09`:""}</option>`,...x.map(Y=>{let W=Y.displayName||Y.name;return`<option value="${o(Y.name)}"${D.toLowerCase()===Y.name.toLowerCase()?" selected":""}>${o(W)}\uFF08${Y.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),L=Ct.map(D=>{let W=j?.modelTiers?.[D.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${D.badgeClass}">${o(D.label.toUpperCase())}</span>
              <strong>${o(D.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${o(D.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${D.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${D.key}">${k(W)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${D.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${o(j?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${o(j?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ne("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${L}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${E}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${o(j?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${o(j?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${j?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${o(j?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${o(j?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let m=s.querySelector("#ucDefaultAdapter"),P=rt(s.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:m.value,value:j?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});f.push(P);let g={};for(let D of Ct){let Y=s.querySelector(`#ucTierAdapter_${D.key}`),W=s.querySelector(`#ucTierModelHost_${D.key}`),y=j?.modelTiers?.[D.key],U=Y.value||m.value||"auto",I=rt(W,{transport:e,boardState:l,adapterName:U,value:y?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${D.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});f.push(I),g[D.key]={adapterSelect:Y,modelSelector:I},Y.onchange=()=>{let G=Y.value||m.value||"auto",_=G==="auto"?j?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":G,ee=l?.modelsByAdapter?.[_]||[],N=I.getValue(),V=!N||ee.some(se=>se.modelId.toLowerCase()===N.toLowerCase());I.setState({adapterName:G,value:V?N:ee[0]?.modelId||""})};let z=s.querySelector(`[data-clear-tier="${D.key}"]`);z&&(z.onclick=()=>{Y.value="",I.setState({adapterName:m.value||"auto",value:""})})}m.onchange=()=>{P.setState({adapterName:m.value});for(let D of Ct){let Y=g[D.key];Y.adapterSelect.value||Y.modelSelector.setState({adapterName:m.value||"auto"})}};let A=s.querySelector("#ucDefaultWorktreeRoot");Kt(A,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let O=s.querySelector("#userConfigForm");O.onsubmit=D=>{D.preventDefault();let Y=s.querySelector("#ucSaveBtn"),W=m.value,y=P.getValue(),U=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),I=s.querySelector("#ucServerHost").value.trim(),z=Number(s.querySelector("#ucServerPort").value)||18490,G=s.querySelector("#ucUpdateFeedUrl").value,_={pro:{adapterName:g.pro.adapterSelect.value,model:g.pro.modelSelector.getValue()},flash:{adapterName:g.flash.adapterSelect.value,model:g.flash.modelSelector.getValue()},lite:{adapterName:g.lite.adapterSelect.value,model:g.lite.modelSelector.getValue()}};Y.disabled=!0,e.updateUserConfig({defaultAdapter:W,defaultModel:y,modelTiers:_,defaultWorktreeRoot:U,serverHost:I,serverPort:z,updateFeedUrl:G.trim()}).then(async ee=>{h=ee,l&&(l.userConfig=ee),v("\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),S()}).catch(ee=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${ee.message}`)}).finally(()=>{Y.disabled=!1})}}return{open(j,x="repos"){i=x,Pe("repoManagerModal"),R(j)},close:p}}function Hs(e,t,n,s){let r=document.getElementById("scheduleModal"),a=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),b=document.getElementById("schKind"),h=document.getElementById("schIntervalWrap"),f=document.getElementById("schCronWrap"),M=document.getElementById("schIntervalMinutes"),p=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),F=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),S=document.getElementById("schTitleTemplate"),j=document.getElementById("schDesc"),x=document.getElementById("schPriority"),K=document.getElementById("schMode"),c=document.getElementById("schAutoMerge"),E=document.getElementById("schTierShortcutHost"),k=document.getElementById("schAdapter"),L=document.getElementById("schModelSelectorHost"),m=document.getElementById("schPreset"),P=document.getElementById("schTagPicker"),g=document.getElementById("schEnabled"),A=document.getElementById("schPublish"),O=null,D=null,Y=new Set,W=null,y=()=>{let B=b.value==="Cron";h.classList.toggle("hidden",B),f.classList.toggle("hidden",!B)},U=()=>{gn(E,O,{adapterName:k.value,model:W?.getValue()||""},{onSelectTier:(B,C)=>{if(k.value==="auto")I("auto",B);else if(C.isConfigured){let $=O?.adapters.find(q=>q.name.toLowerCase()===C.adapterName.toLowerCase());$&&(k.value=$.name),I(k.value,C.model)}else I(k.value,B),v(`${B.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);U()},onOpenTierConfig:s})},I=(B,C)=>{if(!O)return;let $=B==="auto",q=$?Ge(O):B,oe=O.modelsByAdapter?.[q]||[],ie=C??($?"flash":O.config.defaultModel||oe[0]?.modelId||"pro");W?W.setState({boardState:O,adapterName:B,value:ie,includeTierOptions:$}):W=rt(L,{transport:e,boardState:O,adapterName:B,value:ie,allowEmpty:!1,includeTierOptions:$,allowCustom:!0,onChange:()=>U()}),U()},z=(B,C,$)=>{if(!O)return;let q=Ge(O),oe=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${o(q)}\uFF09</option>`,...O.adapters.map(pe=>`<option value="${o(pe.name)}">${o(pe.displayName||pe.name)} (${pe.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];B&&B!=="auto"&&!O.adapters.some(pe=>pe.name===B)&&oe.push(`<option value="${o(B)}">${o(B)}</option>`),k.innerHTML=oe.join("");let ie=B||q;k.value=ie,I(ie,C);let ve=[...new Set(["default",...O.config.verifyPresets||[],"skip"])];m.innerHTML=ve.map(pe=>`<option value="${o(pe)}">${pe==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":pe==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(pe)}</option>`).join(""),m.value=$||"default";let fe=lt(O.snapshot.tags||[]);if(fe.length===0){P.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}P.innerHTML=fe.map(({tag:pe,depth:re})=>`
      <label class="picker-row" style="padding-left:${re*14+4}px;">
        <input type="checkbox" data-sch-tag="${pe.id}" ${Y.has(pe.id)?"checked":""} />
        <span class="color-dot" style="background:${o(pe.color)};"></span>
        <span class="picker-text">${o(pe.name)}</span>
      </label>
    `).join(""),P.querySelectorAll("[data-sch-tag]").forEach(pe=>{pe.onchange=()=>{let re=Number(pe.dataset.schTag);pe.checked?Y.add(re):Y.delete(re)}})},G=()=>{D=null,Y=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),b.value="Interval",M.value="60",p.value="0 9 * * *",R.value="",F.value="",T.value="120",x.value="50",K.value="AutoImplement",c.value=O?.config.autoMergeByDefault===!1?"false":"true",g.checked=!0,A.checked=!0,y(),z()},_=B=>{D=B.id,Y=new Set(B.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${B.id}\uFF1A${B.name}`,d.value=B.name,b.value=B.scheduleKind,M.value=String(B.intervalMinutes||60),p.value=B.cronExpression||"0 9 * * *",R.value="",F.value=B.precheckCommand||"",T.value=String(B.precheckTimeoutSeconds||120),S.value=B.taskTitleTemplate,j.value=B.taskDescription||"",x.value=String(B.priority),K.value=B.executionMode,c.value=B.autoMerge?"true":"false",g.checked=B.enabled,A.checked=B.publishImmediately,y(),z(B.adapterName,B.model,B.verifyPreset)},ee=B=>{if(B.scheduleKind==="Cron")return`Cron: ${B.cronExpression||"-"}`;let C=B.intervalMinutes;return C%1440===0?`\u6BCF ${C/1440} \u5929`:C%60===0?`\u6BCF ${C/60} \u5C0F\u65F6`:`\u6BCF ${C} \u5206\u949F`},N=B=>{let C=!!(B.precheckCommand&&B.precheckCommand.trim()),$=B.lastPrecheckOutcome&&B.lastPrecheckOutcome!=="None";if(!C&&!$&&(B.healthySkipCount||0)<=0)return"";let q=Ft(B.lastPrecheckOutcome),oe=`${B.precheckTimeoutSeconds||120}s`,ie=B.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${o(Be(B.lastPrecheckAtUtc))}</span>`:"",ve=C?`<div class="schedule-precheck-cmd" title="${o(B.precheckCommand)}">\u547D\u4EE4 (${oe})\uFF1A${o(B.precheckCommand)}</div>`:"",fe=B.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${o(B.lastPrecheckSummary)}">${o(B.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${q.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${q.tagClass}">${o(q.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${B.healthySkipCount||0} \u6B21</span>
          </span>
          ${ie}
        </div>
        ${ve}
        ${fe}
      </div>
    `},V=()=>{if(!O)return;let B=O.snapshot.scheduledTasks||[];if(B.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}a.innerHTML=B.map($=>{let q=$.lastTaskStatus?Ue[$.lastTaskStatus]||$.lastTaskStatus:"\u5DF2\u79FB\u9664",oe=!!($.lastTaskId&&$.lastTaskStatus&&!["Done","Cancelled"].includes($.lastTaskStatus)),ie=!!($.precheckCommand&&$.precheckCommand.trim()),ve=Ft($.lastPrecheckOutcome),fe=$.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${$.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${$.lastTaskId} [${o(q)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',pe=N($),re=$.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${o($.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${$.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${$.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${$.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${$.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",ke=ie||$.lastPrecheckOutcome&&$.lastPrecheckOutcome!=="None"?`<span class="tag ${ve.tagClass}">${o(ve.label)}</span>`:"",$e=ie||($.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${$.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${$.hasOverlapWarning||$.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${o($.name)}</strong>
              <span class="tag ${$.enabled?"tag-hash":""}">${$.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${o(ee($))}</span>
              ${ke}
              ${!ie&&oe?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${$.id} \xB7 \u5EFA\u5355 ${$.triggerCount} \u6B21${$e}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${o($.taskTitleTemplate)} \xB7 ${o($.model)} \xB7 P${$.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${$.enabled?o(Be($.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${$.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${o(Be($.lastTriggeredAtUtc))}`:""}
          </div>
          ${pe}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${fe}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${$.id}" data-next-enabled="${$.enabled?"false":"true"}">${$.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${$.id}">${ie?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${$.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${$.id}">\u5220\u9664</button>
            </div>
          </div>
          ${re}
        </div>
      `}).join("");let C=new Map(B.map($=>[$.id,$]));a.querySelectorAll("[data-jump-sch-task]").forEach($=>{$.onclick=()=>{ye("scheduleModal"),n(Number($.dataset.jumpSchTask))}}),a.querySelectorAll("[data-toggle-sch]").forEach($=>{$.onclick=()=>{let q=Number($.dataset.toggleSch),oe=$.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(q,oe),v(oe?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(ie){v(`\u5207\u6362\u5931\u8D25\uFF1A${ie.message}`)}})()}}),a.querySelectorAll("[data-trigger-sch]").forEach($=>{$.onclick=()=>{let q=Number($.dataset.triggerSch),oe=$.textContent||"\u7ACB\u5373\u89E6\u53D1";$.disabled=!0,$.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let ie=await e.triggerScheduleNow(q);v(ie.message||(ie.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(ie){v(`\u89E6\u53D1\u5931\u8D25\uFF1A${ie.message}`)}finally{$.disabled=!1,$.textContent=oe}})()}}),a.querySelectorAll("[data-clear-sch-warn]").forEach($=>{$.onclick=()=>{let q=Number($.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(q),v("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(oe){v(`\u6D88\u9664\u5931\u8D25\uFF1A${oe.message}`)}})()}}),a.querySelectorAll("[data-edit-sch]").forEach($=>{$.onclick=()=>{let q=C.get(Number($.dataset.editSch));q&&_(q)}}),a.querySelectorAll("[data-del-sch]").forEach($=>{$.onclick=()=>{let q=Number($.dataset.delSch);(async()=>{try{await e.deleteSchedule(q),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),D===q&&G(),await t()}catch(oe){v(`\u5220\u9664\u5931\u8D25\uFF1A${oe.message}`)}})()}})};b.onchange=y,k.onchange=()=>{let B=k.value,C=W?.getValue()||"",$=B==="auto"?Ge(O):B,q=O?.modelsByAdapter?.[$]||[],oe=B==="auto"||q.some(ie=>ie.modelId.toLowerCase()===C.toLowerCase());I(B,oe?C:q[0]?.modelId||C)},R.onchange=()=>{R.value&&(p.value=R.value)};let se=()=>{W?.destroy(),W=null,ye("scheduleModal")};return Ce({id:"scheduleModal",onClose:se}),document.getElementById("closeScheduleModalBtn").onclick=se,document.getElementById("resetScheduleFormBtn").onclick=()=>G(),i.addEventListener("submit",B=>{B.preventDefault(),(async()=>{try{let C=F.value.trim(),$=Number(T.value),q=Number.isFinite($)&&T.value.trim()!==""?Math.round($):120,oe={name:d.value.trim(),enabled:g.checked,scheduleKind:b.value,intervalMinutes:Number(M.value)||60,cronExpression:b.value==="Cron"?p.value.trim():null,taskTitleTemplate:S.value.trim(),taskDescription:j.value.trim(),priority:Number(x.value)||50,executionMode:K.value,autoMerge:c.value==="true",adapterName:k.value,model:W?.getValue()||"pro",verifyPreset:m.value,tagIds:[...Y],publishImmediately:A.checked,precheckCommand:C||null,clearPrecheckCommand:D!==null&&!C,precheckTimeoutSeconds:q};D!==null?(await e.updateSchedule(D,oe),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(oe),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),G(),await t()}catch(C){v(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${C.message}`)}})()}),{open(B){O=B,G(),V(),Pe("scheduleModal",{focusSelector:"#schName"})},refresh(B){O=B,r.classList.contains("hidden")||(W?.setState({boardState:B}),U(),V())}}}var vt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Ds(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],r=n[2],a=n[3];return`#${s}${s}${r}${r}${a}${a}`.toLowerCase()}return t}function Fs(e,t={}){let n=Ds(t.initialColor||vt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${o(n)};"></span>
          <input type="color" class="color-native-input" value="${o(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${ne("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${o(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${vt.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="\u9009\u62E9\u989C\u8272 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),a=e.querySelector(".color-hex-input"),i=Array.from(e.querySelectorAll("[data-preset-color]")),l=(d,b)=>{n=Ds(d,n),s.value=n,a.value=n,r.style.background=n;for(let h of i)h.classList.toggle("is-active",(h.dataset.presetColor||"").toLowerCase()===n);b&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),a.addEventListener("input",()=>{let d=a.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&l(d,!0)}),a.addEventListener("blur",()=>{l(a.value,!0)});for(let d of i)d.onclick=()=>{l(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>l(d,!1)}}function Ns(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),a=document.getElementById("tagFormTitle"),i=document.getElementById("tagName"),l=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),b=document.getElementById("tagDesc"),h=document.getElementById("tagDefaultModelHost"),f=document.getElementById("tagDefaultPreset"),M=document.getElementById("tagDefaultWalkthrough"),p=document.getElementById("tagPromptHint"),R=document.getElementById("tagSortOrder"),F=document.getElementById("tagDeletePolicy"),T=Fs(d,{initialColor:vt[0]}),S=null,j=null,x=null,K=(m,P="")=>{if(!S)return;let g=lt(S.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...g.filter(D=>D.tag.id!==m).map(D=>`<option value="${D.tag.id}">${"\u3000".repeat(D.depth)}${o(D.tag.name)}</option>`)].join("");let A=Ge(S);x?x.setState({boardState:S,adapterName:A,value:P,includeTierOptions:!0}):x=rt(h,{transport:e,boardState:S,adapterName:A,value:P,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let O=[...new Set(["default",...S.config.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...O.map(D=>`<option value="${o(D)}">${D==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":D==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(D)}</option>`)].join("")},c=(m=null)=>{j=null,a.textContent=m?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${m}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),T.setValue(vt[0]),R.value="0",M.value="",K(null,""),l.value=m?String(m):""},E=m=>{j=m.id,a.textContent=`\u7F16\u8F91\u6807\u7B7E #${m.id}\uFF1A${m.name}`,K(m.id,m.defaultModel||""),i.value=m.name,l.value=m.parentId?String(m.parentId):"",T.setValue(m.color||vt[0]),b.value=m.description||"",f.value=m.defaultVerifyPreset||"",M.value=m.defaultRequireWalkthrough===!0?"true":m.defaultRequireWalkthrough===!1?"false":"",p.value=m.promptHint||"",R.value=String(m.sortOrder||0)},k=()=>{if(!S)return;let m=lt(S.snapshot.tags||[]);if(m.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=m.map(({tag:g,depth:A})=>`
      <div class="tag-tree-row" style="padding-left:${A*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${o(g.color)};"></span>
          <strong>${o(g.name)}</strong>
          ${g.defaultModel?`<span class="tag">${o(g.defaultModel)}</span>`:""}
          ${g.defaultVerifyPreset?`<span class="tag">${o(g.defaultVerifyPreset)}</span>`:""}
          ${g.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':g.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${g.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${g.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${g.id}">\u5220</button>
        </div>
      </div>
    `).join("");let P=new Map((S.snapshot.tags||[]).map(g=>[g.id,g]));s.querySelectorAll("[data-add-child]").forEach(g=>{g.onclick=()=>c(Number(g.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(g=>{g.onclick=()=>{let A=P.get(Number(g.dataset.editTag));A&&E(A)}}),s.querySelectorAll("[data-del-tag]").forEach(g=>{g.onclick=()=>{let A=Number(g.dataset.delTag);(async()=>{try{await e.deleteTag(A,F.value),v("\u6807\u7B7E\u5DF2\u79FB\u9664"),j===A&&c(),await t()}catch(O){v(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}})()}})},L=()=>{x?.destroy(),x=null,ye("tagModal")};return Ce({id:"tagModal",onClose:L}),document.getElementById("closeTagModalBtn").onclick=L,document.getElementById("resetTagFormBtn").onclick=()=>c(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let m=await e.seedDefaultTags();v(m.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${m.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(m){v(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${m.message}`)}})()},r.addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let P=l.value?Number(l.value):null,g={name:i.value.trim(),color:T.getValue()||vt[0],description:b.value.trim(),sortOrder:Number(R.value)||0},A=x?.getValue()||"";j!==null?(P!==null?g.parentId=P:g.clearParentId=!0,A?g.defaultModel=A:g.clearDefaultModel=!0,f.value?g.defaultVerifyPreset=f.value:g.clearDefaultVerifyPreset=!0,M.value==="true"?g.defaultRequireWalkthrough=!0:M.value==="false"?g.defaultRequireWalkthrough=!1:g.clearDefaultRequireWalkthrough=!0,p.value.trim()?g.promptHint=p.value.trim():g.clearPromptHint=!0,await e.updateTag(j,g),v("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(P!==null&&(g.parentId=P),A&&(g.defaultModel=A),f.value&&(g.defaultVerifyPreset=f.value),M.value==="true"?g.defaultRequireWalkthrough=!0:M.value==="false"&&(g.defaultRequireWalkthrough=!1),p.value.trim()&&(g.promptHint=p.value.trim()),await e.createTag(g),v("\u6807\u7B7E\u5DF2\u521B\u5EFA")),c(),await t()}catch(P){v(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${P.message}`)}})()}),{open(m){S=m,c(),k(),Pe("tagModal",{focusSelector:"#tagName"})},refresh(m){S=m,n.classList.contains("hidden")||(x?.setState({boardState:m}),k())}}}function Os(e,t,n){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),a=document.getElementById("taskForm"),i=document.getElementById("inTitle"),l=document.getElementById("inDesc"),d=document.getElementById("inPriority"),b=document.getElementById("inMode"),h=document.getElementById("inAutoMerge"),f=document.getElementById("inParentTask"),M=document.getElementById("taskTierShortcutHost"),p=document.getElementById("inAdapter"),R=document.getElementById("inModelSelectorHost"),F=document.getElementById("inPreset"),T=document.getElementById("inRequireWalkthrough"),S=document.getElementById("publishFieldWrap"),j=document.getElementById("inPublish"),x=document.getElementById("tagPicker"),K=document.getElementById("depSearchInput"),c=document.getElementById("depShowDone"),E=document.getElementById("depSelectedChips"),k=document.getElementById("depPicker"),L=document.getElementById("submitTaskBtn"),m=document.getElementById("taskAddImgBtn"),P=document.getElementById("taskAddFileBtn"),g=document.getElementById("taskAttImageInput"),A=document.getElementById("taskAttFileInput"),O=document.getElementById("taskAttDropZone"),D=document.getElementById("taskAttEmptyHint"),Y=document.getElementById("taskAttList"),W=null,y=null,U=new Set,I=new Set,z=[],G=new Set,_=0,ee=!1,N=!1,V=!1,se="",B=null;T.onchange=()=>{V=!0};let C=()=>{gn(M,W,{adapterName:p.value,model:B?.getValue()||""},{onSelectTier:(Z,Q)=>{if(ee=!0,Q.isConfigured){if(W?.adapters?.some(me=>me.name.toLowerCase()===Q.adapterName.toLowerCase())){let me=W.adapters.find(de=>de.name.toLowerCase()===Q.adapterName.toLowerCase()).name;p.value=me}ve(p.value,Q.model)}else ve(p.value,Z),v(`${Z.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);C()},onOpenTierConfig:n?()=>{n()}:void 0})},$=()=>JSON.stringify({title:i.value,desc:l.value,priority:d.value,mode:b.value,autoMerge:h.value,parent:f.value,adapter:p.value,model:B?.getValue()||"",preset:F.value,walkthrough:T.checked,publish:j.checked,deps:[...U].sort((Z,Q)=>Z-Q),tags:[...I].sort((Z,Q)=>Z-Q),attIds:z.map(Z=>Z.id)}),q=()=>s.classList.contains("hidden")?!1:_>0||G.size>0?!0:$()!==se,oe=()=>{D.classList.toggle("hidden",z.length>0||_>0);let Z=_>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${_} \u4E2A\u9644\u4EF6...</span>`:"";Y.innerHTML=an(z,e)+Z,St(Y,z,e,{onRemovePending:async Q=>{z=z.filter(me=>me.id!==Q.id),oe(),G.has(Q.id)&&(G.delete(Q.id),await e.deleteAttachment(Q.id).catch(()=>{}))}})},ie=async Z=>{if(Z.length!==0){_+=Z.length,oe();try{let Q=await Ot(Z,e,{maxCount:50,currentCount:z.length});for(let me of Q)z.push(me),G.add(me.id);Q.length>0&&v(`\u5DF2\u6DFB\u52A0 ${Q.length} \u4E2A\u9644\u4EF6`)}catch(Q){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${Q.message}`)}finally{_=Math.max(0,_-Z.length),oe()}}};m.onclick=()=>{g.value="",g.click()},P.onclick=()=>{A.value="",A.click()},g.onchange=()=>{let Z=g.files?Array.from(g.files):[];Z.length>0&&ie(Z)},A.onchange=()=>{let Z=A.files?Array.from(A.files):[];Z.length>0&&ie(Z)},gt(O,Z=>{ie(Z)}),gt(l,Z=>{ie(Z)}),l.addEventListener("paste",Z=>{let Q=xt(Z.clipboardData);Q.length>0&&(Z.preventDefault(),ie(Q))});let ve=(Z,Q)=>{if(!W)return;let me=W.modelsByAdapter?.[Z]||[],de=Q||me[0]?.modelId||"";B?B.setState({boardState:W,adapterName:Z,value:de}):B=rt(R,{transport:e,boardState:W,adapterName:Z,value:de,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ee=!0,C()}}),C()},fe=()=>{if(!W)return;let Z=lt(W.snapshot.tags||[]);if(Z.length===0){x.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}x.innerHTML=Z.map(({tag:Q,depth:me})=>{let de=I.has(Q.id)?"checked":"",Le=[Q.defaultModel?`\u6A21\u578B:${Q.defaultModel}`:"",Q.defaultVerifyPreset?`\u9A8C\u8BC1:${Q.defaultVerifyPreset}`:"",Q.defaultRequireWalkthrough===!0?"\u9700WT":Q.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${me*14+4}px;">
          <input type="checkbox" value="${Q.id}" ${de} />
          <span class="color-dot" style="background:${o(Q.color)};"></span>
          <span>${o(Q.name)}</span>
          ${Le?`<span class="task-id">(${o(Le)})</span>`:""}
        </label>
      `}).join(""),x.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let me=Number(Q.value);Q.checked?I.add(me):I.delete(me),!y&&W&&pe(W.snapshot.tags)}})},pe=Z=>{let Q=new Map(Z.map(Ee=>[Ee.id,Ee])),me=null,de=null,Le=null;for(let Ee of I){let we=Ee,le=new Set;for(;we&&!le.has(we);){le.add(we);let J=Q.get(we);if(!J)break;!me&&J.defaultModel&&(me=J.defaultModel),!de&&J.defaultVerifyPreset&&(de=J.defaultVerifyPreset),Le===null&&typeof J.defaultRequireWalkthrough=="boolean"&&(Le=J.defaultRequireWalkthrough),we=J.parentId}}if(!ee&&me){let Ee=mn(me);if(Ee&&W){let we=_t(W,Ee);if(we.isConfigured){let le=W.adapters.find(J=>J.name.toLowerCase()===we.adapterName.toLowerCase());le&&(p.value=le.name),ve(p.value,we.model)}else ve(p.value,me)}else ve(p.value,me)}if(!N&&de&&(F.value=de),!V){let Ee=!!f.value;T.checked=Ee?!1:Le!==null?Le:!!W?.config?.requireWalkthroughByDefault}},re=()=>{if(!W)return;let Z=W.snapshot.tasks,Q=new Map((W.snapshot.tags||[]).map(le=>[le.id,le])),me=new Map(Z.map(le=>[le.id,le])),de=K.value.trim().toLowerCase(),Le=c.checked,Ee=y?.id??-1;U.size===0?E.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(E.innerHTML=[...U].map(le=>{let J=me.get(le),he=J?`#${J.id} ${J.title}`:`#${le}`;return`<span class="chip">#${le} ${o(J?J.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${le}" title="${o(he)}">\xD7</button></span>`}).join(""),E.querySelectorAll("[data-remove-dep]").forEach(le=>{le.onclick=()=>{U.delete(Number(le.dataset.removeDep)),re()}}));let we=Z.filter(le=>!le.isArchived&&le.id!==Ee&&le.status!=="Cancelled").filter(le=>Le||le.status!=="Done"||U.has(le.id)).filter(le=>{if(!de)return!0;let J=de.startsWith("#")?de.slice(1):de,he=(le.tagIds||[]).map(Te=>Q.get(Te)?.name||"").join(" ").toLowerCase();return String(le.id).includes(J)||le.title.toLowerCase().includes(de)||(Ue[le.status]||le.status).toLowerCase().includes(de)||he.includes(de)}).sort((le,J)=>{let he=le.status==="Done"?1:0,Te=J.status==="Done"?1:0;return he!==Te?he-Te:J.id-le.id});k.innerHTML=we.length>0?we.slice(0,80).map(le=>{let J=U.has(le.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${le.id}" ${J} />
              <span class="status-badge st-${o(le.status)}">${o(Ue[le.status]||le.status)}</span>
              <span class="task-key task-key-sm">#${le.id}</span>
              <span class="picker-text">${o(le.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',k.querySelectorAll('input[type="checkbox"]').forEach(le=>{le.onchange=()=>{let J=Number(le.value);le.checked?U.add(J):U.delete(J),re()}})};p.onchange=()=>{ee=!0;let Z=p.value,Q=B?.getValue()||"",me=W?.modelsByAdapter?.[Z]||[],de=me.some(Le=>Le.modelId.toLowerCase()===Q.toLowerCase());ve(Z,de?Q:me[0]?.modelId||Q)},F.onchange=()=>{N=!0},f.onchange=()=>{!y&&W&&pe(W.snapshot.tags)},K.oninput=re,c.onchange=re;let ke=(Z,Q,me,de,Le,Ee)=>{W=Z,p.innerHTML=Z.adapters.map(J=>`<option value="${o(J.name)}">${o(J.displayName||J.name)} (${J.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),p.value=de;let we=[...new Set(["default",...Z.config.verifyPresets||[],"skip"])];F.innerHTML=we.map(J=>`<option value="${o(J)}">${J==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":J==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(J)}</option>`).join(""),F.value=we.includes(Ee)?Ee:"default";let le=Z.snapshot.tasks.filter(J=>!J.isArchived&&J.id!==Q&&J.status!=="Cancelled");f.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...le.map(J=>`<option value="${J.id}">#${J.id} [${o(Ue[J.status]||J.status)}] ${o(J.title)}</option>`)].join(""),f.value=me?String(me):"",ve(de,Le),K.value="",c.checked=!1,fe(),re()},$e=(Z,Q=null)=>{y=null,ee=!1,N=!1,V=!1,U=new Set,I=new Set,z=[],G=new Set,_=0,r.textContent=Q?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${Q}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",L.textContent="\u521B\u5EFA\u5DE5\u5355",S.classList.remove("hidden"),a.reset(),d.value="50",b.value="AutoImplement",h.value=Z.config.autoMergeByDefault?"true":"false",T.checked=Q?!1:!!Z.config.requireWalkthroughByDefault,j.checked=!0,ke(Z,null,Q,Ge(Z),Z.config.defaultModel||"pro","default"),oe(),se=$(),Pe("taskModal",{focusSelector:"#inTitle"})},_e=(Z,Q,me)=>{if(y=Q,ee=!0,N=!0,V=!0,U=new Set(Q.dependencyIds||[]),I=new Set(Q.tagIds||[]),z=me?[...me]:[],G=new Set,_=0,r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${Q.id}`,L.textContent="\u4FDD\u5B58\u4FEE\u6539",S.classList.add("hidden"),i.value=Q.title,l.value=Q.description,d.value=String(Q.priority),b.value=Q.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",h.value=Q.autoMerge?"true":"false",T.checked=!!Q.requireWalkthrough,ke(Z,Q.id,Q.parentTaskId??null,Q.adapterName,Q.model,Q.verifyPreset),oe(),se=$(),Pe("taskModal",{focusSelector:"#inTitle"}),!me){let de=Q.id;e.getTask(de).then(Le=>{if(y?.id===de&&Le.detail.attachments){let Ee=z.filter(we=>G.has(we.id));z=[...Le.detail.attachments,...Ee],oe(),se=$()}}).catch(()=>{})}},ce=()=>{let Z=[...G];G.clear();for(let Q of Z)e.deleteAttachment(Q).catch(()=>{})},Ie=()=>{ce(),B?.destroy(),B=null,ye("taskModal"),y=null,z=[]};return Ce({id:"taskModal",onClose:Ie,hasUnsavedChanges:q,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Ie,document.getElementById("cancelTaskModalBtn").onclick=Ie,a.addEventListener("submit",Z=>{Z.preventDefault(),(async()=>{try{let Q=p.value,me=B?.getValue()||"",de=!!B?.isCustomValue(),Le=!!B?.shouldSaveCustom();if(!me){v("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(de&&Le&&await e.saveModel(Q,me,me,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),_>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Ee=f.value,we=Ee?Number(Ee):void 0,le=z.map(he=>he.id),J={title:i.value.trim(),description:l.value.trim(),priority:Number(d.value),executionMode:b.value,autoMerge:h.value==="true",requireWalkthrough:T.checked,adapterName:Q,model:me,verifyPreset:F.value,dependencyIds:[...U],tagIds:[...I],attachmentIds:le};if(y)we?J.parentTaskId=we:J.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(y.status)||delete J.dependencyIds,await e.updateTask(y.id,J),G.clear(),v(`\u5DE5\u5355 #${y.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{we&&(J.parentTaskId=we),J.publishImmediately=j.checked;let he=await e.createTask(J);G.clear(),v(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${he.id}`)}Ie(),await t()}catch(Q){v(`\u64CD\u4F5C\u5931\u8D25\uFF1A${Q.message}`)}})()}),{openCreate:$e,openEdit:_e,refresh:Z=>{W=Z,s.classList.contains("hidden")||(B?.setState({boardState:Z}),C())},close:Ie}}var Ua=600,qa=18e4,yt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Wa=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Je(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function vn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function ja(e){return e==null||!Number.isFinite(e)||e<=0?"":`${vn(e)}/s`}function Va(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=vn(e.downloadedBytes),r=e.totalBytes?` / ${vn(e.totalBytes)}`:"",a=ja(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${s}${r}${a?` (${a})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Us(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),r=null,a=!1,i=!1,l=!1,d=!1,b=!1,h=null,f=!1,M=null,p=!1,R=null,F=null,T,S=!1,j=!1,x=()=>{ye("updateModal")};Ce({id:"updateModal",onClose:x}),s.onclick=x;let K=(y,U)=>{p===y&&!U||(p=y,y&&R===null?R=Date.now():y||(R=null),t.onReconnectingChange(y,U))},c=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},E=()=>{c(),T=window.setTimeout(()=>{m()},Ua)},k=y=>{r=y,h=null,t.onStatusLoaded?.(y)},L=y=>{if(c(),f=!1,M=null,F=null,K(!1),k(y),W(),y.lastResult?.rolledBack){let I=y.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(y.lastResult.fromVersion)}`;v(I,{isError:!0,durationMs:12e3});return}let U=Je(y.lastResult?.toVersion||y.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),v(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${U}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(y),v(`\u5DF2\u66F4\u65B0\u81F3 ${U}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function m(){if(!S){S=!0;try{let y=await e.getUpdateStatus();if(f&&M&&y.bootId&&y.bootId!==M){L(y);return}if(k(y),y.state==="Switching"){f=!0,M||(M=y.bootId),K(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),W(),E();return}if(yt.has(y.state)){W(),E();return}c();let U=f;f=!1,M=null,K(!1),W(),U&&y.state==="Failed"&&y.errorMessage&&v(`\u66F4\u65B0\u5931\u8D25\uFF1A${y.errorMessage}`,{isError:!0})}catch{if(f||p||r?.state==="Switching"){if(p||K(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(R?Date.now()-R:0)>=qa){c(),f=!1,K(!1),F="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",W(),v(F,{isError:!0});return}W(),E()}else c()}finally{S=!1}}}function P(){c(),E()}async function g(){a=!0,h=null,tn("updateModal")&&W();try{let y=await e.getUpdateStatus();return k(y),yt.has(y.state)&&(y.state!=="Checking"&&(f=!0,M||(M=y.bootId)),y.state==="Switching"&&K(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),P()),y}catch(y){return h=y.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{a=!1,tn("updateModal")&&W()}}async function A(){if(!(i||f||p)){i=!0,F=null,h=null,W();try{let y=await e.checkForUpdates();k(y),y.state==="Failed"&&y.errorMessage?v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${y.errorMessage}`,{isError:!0}):y.lastCheck&&(y.lastCheck.hasUpdate?v(`\u53D1\u73B0\u65B0\u7248\u672C ${Je(y.lastCheck.latestVersion)}`):v("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(y){let U=y.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";h=U,v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${U}`,{isError:!0})}finally{i=!1,W()}}}async function O(){if(!r||!r.lastCheck?.canApply||f||p)return;let y=r.activeMergeCount>0||r.activeTestCount>0;if(!(b&&y&&!await tt(`\u5F53\u524D\u4ECD\u6709 ${r.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${r.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){M=r.bootId,f=!0,F=null,h=null,W();try{let U=await e.applyUpdate(b);if(k(U),U.bootId&&M&&U.bootId!==M){L(U);return}U.state==="Switching"&&K(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),yt.has(U.state)?(W(),P()):(f=!1,M=null,W(),U.state==="Failed"&&U.errorMessage&&v(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${U.errorMessage}`,{isError:!0}))}catch(U){let I=U.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";f=!1,M=null,h=I,W(),v(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${I}`,{isError:!0})}}}async function D(){if(!l){l=!0,W();try{let y=await e.cancelUpdate();k(y),yt.has(y.state)||(c(),f=!1,M=null,K(!1)),v("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(y){v(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${y.message}`,{isError:!0})}finally{l=!1,W()}}}async function Y(){if(!d){d=!0,W();try{let y=await e.dismissUpdateResult();k(y)}catch(y){v(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${y.message}`,{isError:!0})}finally{d=!1,W()}}}function W(){if(!tn("updateModal"))return;if(a&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${o(h||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let ce=n.querySelector("#updateRetryLoadBtn");ce&&(ce.onclick=()=>{g()});return}let y=r,U=y.installMode==="ReleaseBundle",I=U?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',z=ot(y.currentCommit),G=i||p||yt.has(y.state),_=p||yt.has(y.state),ee=!p&&Wa.has(y.state),N=U?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${o(y.effectiveFeedUrl||y.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${G?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${o(y.gitBranch||"\u672A\u77E5\u5206\u652F")}${y.gitUpstream?` \u2192 ${o(y.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,V="";if(y.lastResult){let ce=y.lastResult,De=ce.rolledBack||!ce.succeeded?"banner-err":"banner-ok",Z=ce.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(ce.fromVersion)}`:ce.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${Je(ce.fromVersion)} \u2192 ${Je(ce.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${Je(ce.fromVersion)} \u2192 ${Je(ce.toVersion)}\uFF09`;V=`
        <div class="banner ${De} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${o(Z)}</strong></div>
            ${ce.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${o(ce.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${o(Be(ce.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${d?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let se=F||h||(y.state==="Failed"?y.errorMessage:null),B=se?`<div class="banner banner-err">${o(se)}</div>`:"",C="";if(_){let ce=Va(y,p),Ie=ce.percent!==null?`${Math.max(2,Math.min(100,ce.percent))}%`:"100%",De=p||y.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Z=p||y.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Q=p||y.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${y.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";C=`
        <div class="${Z}">
          <div class="test-progress-head">
            <span><strong>${o(ce.title)}</strong></span>
            <span class="test-progress-meta">${o(ce.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${De}" style="width:${Ie};"></span>
          </div>
          ${Q}
          ${ee?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let $="",q=y.lastCheck;if(q&&!p&&y.state!=="Switching")if(!q.hasUpdate)$=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${o(Je(q.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${o(Be(q.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ce=[];q.assetSizeBytes&&ce.push(`<span class="tag">\u5305\u4F53\u79EF ${o(vn(q.assetSizeBytes))}</span>`),q.latestCommit&&ce.push(`<span class="tag mono">${o(ot(q.latestCommit))}</span>`),!U&&q.behindCount>0&&ce.push(`<span class="tag tag-hash">\u843D\u540E ${q.behindCount} \u63D0\u4EA4</span>`),!U&&q.aheadCount>0&&ce.push(`<span class="tag tag-warn">\u9886\u5148 ${q.aheadCount} \u63D0\u4EA4</span>`),!U&&q.dirtyFileCount>0&&ce.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${q.dirtyFileCount} \u9879</span>`),q.publishedAtUtc&&ce.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${o(Be(q.publishedAtUtc))}</span>`);let Ie=y.activeMergeCount>0||y.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${y.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${y.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",De=q.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${o(q.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,Z=q.canApply&&!_?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${b?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";$=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${o(Be(q.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${o(Je(q.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${o(Je(q.latestVersion))}</strong>
              ${ce.join("")}
            </div>
            ${q.releaseNotes?`<pre class="update-notes-pre">${o(q.releaseNotes)}</pre>`:""}
            ${Ie}
            ${De}
            ${Z}
          </div>
        `}else!q&&!_&&($=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let oe=!!(q?.hasUpdate&&q?.canApply&&!G),ie=!!q?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${o(Je(y.currentVersion))}</span>
            ${z?`<span class="tag mono" title="${o(y.currentCommit)}">${o(z)}</span>`:""}
            ${I}
          </div>
          ${y.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${o(Be(y.builtAtUtc))}</span>`:""}
        </div>
        ${y.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${o(y.installDirectory)}</div>`:""}
        ${N}
      </div>

      ${V}
      ${B}
      ${C}
      ${$}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${G?"disabled":""}>
          ${ne("refresh",13)}<span>${i?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${ie?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${oe?"":"disabled"}>
              ${ne("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let ve=n.querySelector("#updateEditFeedBtn");ve&&(ve.onclick=()=>{x(),t.onOpenUpdateFeedSettings()});let fe=n.querySelector("#updateDismissResultBtn");fe&&(fe.onclick=()=>{Y()});let pe=n.querySelector("#updateCancelBtn");pe&&(pe.onclick=()=>{D()});let re=n.querySelector("#updateForceDuringMergeCb");re&&(re.onchange=()=>{b=re.checked});let ke=n.querySelector("#updateCheckBtn");ke&&(ke.onclick=()=>{A()});let $e=n.querySelector("#updateApplyBtn");$e&&($e.onclick=()=>{O()});let _e=n.querySelector("#updateCloseFootBtn");_e&&(_e.onclick=x)}return{open(){Pe("updateModal"),W(),g()},close:x,async loadInitialStatus(){try{let y=await e.getUpdateStatus();if(k(y),yt.has(y.state)&&(y.state!=="Checking"&&(f=!0,M=y.bootId),y.state==="Switching"&&K(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),P()),!j&&y.lastResult){j=!0;let U=y.lastResult;U.rolledBack?v(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(U.fromVersion)}${U.message?`\uFF1A${U.message}`:""}`,{isError:!0,durationMs:12e3}):U.succeeded?v(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${Je(U.toVersion)}`,{durationMs:6e3}):v(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${U.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return y}catch{return null}}}}var js="agentboard.theme",Ln=new Set,ht=_a(),qs=null,Ws=!1;function _a(){try{let e=window.localStorage.getItem(js);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function za(e){try{window.localStorage.setItem(js,e)}catch{}}function Vs(){return ht}function Rn(){return ht==="light"||ht==="dark"?ht:qs||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function An(){let e=Rn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=ht,t.style.colorScheme=e;for(let n of Ln)n(e,ht);return e}function _s(){if(!Ws&&(Ws=!0,An(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{ht==="system"&&An()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function zs(e){return ht=e,za(e),An()}function Ks(e){return Ln.add(e),()=>Ln.delete(e)}function Hn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Ka=new Set(["Draft","Blocked","Queued"]),Qa=new Set(["Planning","Running","Waiting","MergeQueued"]),Ga=new Set(["Done","Cancelled"]),Qs=8,Ke=null;function Qt(e){Ke&&Ke.container===e&&(e.removeEventListener("scroll",Ke.onScroll),e.removeEventListener("click",Ke.onClick),e.removeEventListener("keydown",Ke.onKeyDown),Ke.resizeObserver&&Ke.resizeObserver.disconnect(),Ke.scrollRafId!==null&&window.cancelAnimationFrame(Ke.scrollRafId),Ke.measureRafId!==null&&window.cancelAnimationFrame(Ke.measureRafId),Ke=null),delete e.dataset.vboardMounted}function Xs(e,t){let n=Ke;if(!n||n.container!==e)return;let s=n.items.findIndex(a=>a.kind==="section-head"&&a.section===t);if(s<0)return;let r=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function ea(e,t,n,s){let{snapshot:r,mergeQueue:a}=t,i=new Map(r.tags.map(y=>[y.id,y])),l=new Map;for(let y of r.scheduledTasks||[])if(y.hasOverlapWarning&&y.lastTaskId){let U=l.get(y.lastTaskId)||[];U.push(y),l.set(y.lastTaskId,U)}let d=new Set(r.staleSessionTaskIds||[]),b=r.sessionActivities||{},h=r.unreadMessageCounts||{},f=ao(r.tasks,r.subtaskProgressByTaskId),M=os(t.testQueue),p=rs(a),R=a?.active??null,F=new Map(r.tasks.map(y=>[y.id,y])),T=r.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:F,tagById:i,blockingSchedulesByTaskId:l,staleSet:d,sessionActivities:b,unreadCounts:h,subtaskProgressMap:f,testRunByTaskMap:M,mergeEntryByTaskMap:p,activeMerge:R,statusEnteredAtByTask:T,collapsedTaskIds:n.collapsedTaskIds},j=r.tasks.filter(y=>!y.isArchived&&(y.status==="Failed"||y.status==="PlanReady")).sort((y,U)=>{let I=Js(y,T),z=Js(U,T);return I-z||y.id-U.id}),x=r.tasks.filter(y=>!y.isArchived&&y.status!=="Failed"&&y.status!=="PlanReady"),K=Zs(x),c=Ys(K),E=x.filter(y=>Ka.has(y.status)).length,k=x.filter(y=>Qa.has(y.status)).length,L=x.filter(y=>Ga.has(y.status)).length,m=x.filter(y=>y.status==="Done").map(y=>y.id),P=r.tasks.filter(y=>!!y.isArchived),g=n.archivedSectionExpanded?P.length:r.archivedTaskCount??P.length,A=n.archivedSectionExpanded?Zs(P):[],O=Ys(A),D=Ja(e,S,s),Y=e.clientWidth||window.innerWidth||1024;D.lastContainerWidth>0&&Math.abs(Y-D.lastContainerWidth)>12&&D.measuredHeights.clear(),D.lastContainerWidth=Y,D.ctx=S,D.callbacks=s,D.mainParentIds=c,D.archivedParentIds=O,D.doneIds=m;let W=Za({attentionTasks:j,mainTasksCount:x.length,mainForest:K,mainParentIds:c,notStartedCount:E,inProgressCount:k,completedCount:L,doneIds:m,archivedCountDisplay:g,archivedForest:A,archivedParentIds:O,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,containerWidth:Y});D.items=W,Fn(D),yn(D,!0)}function Ja(e,t,n){if(Ke&&Ke.container===e&&e.dataset.vboardMounted==="1")return Ke;Qt(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),a={container:e,spacerEl:s,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{a.scrollRafId===null&&(a.scrollRafId=window.requestAnimationFrame(()=>{a.scrollRafId=null,yn(a,!1)}))},onClick:i=>to(i,a),onKeyDown:i=>no(i,a)};return e.addEventListener("scroll",a.onScroll,{passive:!0}),e.addEventListener("click",a.onClick),e.addEventListener("keydown",a.onKeyDown),typeof ResizeObserver<"u"&&(a.resizeObserver=new ResizeObserver(()=>{let i=e.clientWidth||0;i>0&&Math.abs(i-a.lastContainerWidth)>12?(a.lastContainerWidth=i,a.measuredHeights.clear(),Fn(a),yn(a,!0)):yn(a,!1)}),a.resizeObserver.observe(e)),Ke=a,a}function Za(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:r,mainParentIds:a,notStartedCount:i,inProgressCount:l,completedCount:d,doneIds:b,archivedCountDisplay:h,archivedForest:f,archivedParentIds:M,archivedExpanded:p,collapsedTaskIds:R,containerWidth:F}=e,T=n.filter(x=>x.status==="Failed").length,S=n.filter(x=>x.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${T>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${T}</span>`:""}
          ${S>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${S}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ne("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((x,K)=>{t.push({kind:"task-row",key:`task:att:${x.id}`,section:"attention",task:x,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:K===n.length-1,estimatedHeight:Dn(x,F)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${i}</span>
            <span class="tag tag-plan">\u8FDB\u884C\u4E2D ${l}</span>
            <span class="tag tag-ok">\u5DF2\u5B8C\u6210 ${d}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F</span>
          ${a.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${ne("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${ne("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${b.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${ne("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${b.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let j=Gs(r,R);if(j.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):j.forEach((x,K)=>{t.push({kind:"task-row",key:`task:main:${x.node.task.id}`,section:"main",task:x.node.task,depth:x.depth,hasChildren:x.hasChildren,isExpanded:x.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:x.node.parentInSameSection,isLastInSection:K===j.length-1,estimatedHeight:Dn(x.node.task,F)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:p?48:44,isSolo:!p,hasItems:p&&f.length>0,isCollapsed:!p,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${p?"true":"false"}">
        <div class="board-section-title-group">
          <span class="section-collapse-caret">${ne(p?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${h}</span>
          <span class="text-faint">${p?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${p&&M.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ne("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ne("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),p){let x=Gs(f,R);x.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):x.forEach((K,c)=>{t.push({kind:"task-row",key:`task:arch:${K.node.task.id}`,section:"archived",task:K.node.task,depth:K.depth,hasChildren:K.hasChildren,isExpanded:K.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:K.node.parentInSameSection,isLastInSection:c===x.length-1,estimatedHeight:Dn(K.node.task,F)})})}return t}function Dn(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Fn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],r=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Ya(e,t,n){if(n<=0)return 0;let s=0,r=n-1;for(;s<r;){let a=s+r+1>>1;e[a]<=t?s=a:r=a-1}return s}function yn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),a=s+r,i=Ya(e.offsets,s,n),l=i;for(;l<n-1&&e.offsets[l+1]<a;)l++;let d=Math.max(0,i-Qs),b=Math.min(n-1,l+Qs);if(!t&&d===e.lastRenderStart&&b===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=b;let h=[];for(let M=d;M<=b;M++)h.push(eo(e.items[M],e.ctx));let f=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(f)}px, 0)`,e.windowEl.innerHTML=h.join(""),Mt(),Xa(e,d)}function Xa(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,r=!1;for(let l=0;l<n.length;l++){let d=n[l],b=d.dataset.vkey;if(!b)continue;let h=d.offsetHeight;if(h>0){let f=e.measuredHeights.get(b);(f===void 0||Math.abs(f-h)>=1)&&(e.measuredHeights.set(b,h),r=!0)}}if(!r)return;Fn(e);let a=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(a)}px, 0)`;let i=a-s;e.container.scrollTop>0&&Math.abs(i)>=1&&Math.abs(i)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+i))})}function eo(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${o(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",b=e.hasItems?"is-has-items":"is-empty",h=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${b} ${h} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let r=so(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),a=`vsec-${e.section}`,i=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${a} ${i}" data-vkey="${o(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function to(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-toggle-tree]");if(s){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(s.dataset.toggleTree));return}let r=n.closest(".card-force-wake");if(r){e.stopPropagation(),t.callbacks.onForceWake(Number(r.dataset.taskId));return}let a=n.closest(".card-archive-btn");if(a){e.stopPropagation(),t.callbacks.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true");return}let i=n.closest(".card-approve-btn");if(i){e.stopPropagation(),t.callbacks.onApprovePlan(Number(i.dataset.taskId));return}let l=n.closest(".card-retry-btn");if(l){e.stopPropagation(),t.callbacks.onRetryTask(Number(l.dataset.taskId));return}let d=n.closest(".card-start-now-btn");if(d){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(d.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let h=[...t.doneIds];if(h.length===0)return;(async()=>await tt(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(h))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let b=n.closest(".task-row-card");b&&b.dataset.taskId&&t.callbacks.onSelectTask(Number(b.dataset.taskId))}function no(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Gs(e,t){let n=[],s=(r,a)=>{for(let i of r){let l=i.children.length>0,d=!t.has(i.task.id);n.push({node:i,depth:a,hasChildren:l,isExpanded:d}),l&&d&&s(i.children,a+1)}};return s(e,0),n}function Js(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Zs(e){let t=new Map(e.map(d=>[d.id,d])),n=new Map,s=[];for(let d of e)if(d.parentTaskId&&t.has(d.parentTaskId)&&d.parentTaskId!==d.id){let b=n.get(d.parentTaskId)||[];b.push(d),n.set(d.parentTaskId,b)}else s.push(d);s.sort((d,b)=>d.id-b.id);for(let d of n.values())d.sort((b,h)=>b.id-h.id);let r=new Set,a=(d,b)=>{r.add(d.id);let h=n.get(d.id)||[],f=[];for(let M of h)r.has(M.id)||f.push(a(M,!0));return{task:d,children:f,parentInSameSection:b}},i=s.map(d=>a(d,!1)),l=e.filter(d=>!r.has(d.id)).sort((d,b)=>d.id-b.id);for(let d of l)r.has(d.id)||i.push(a(d,!1));return i}function Ys(e){let t=[],n=s=>{for(let r of s)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function so(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],r=t.staleSet.has(e.id),a=t.sessionActivities[String(e.id)],i=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,b=t.testRunByTaskMap.get(e.id),h=`card-st-${e.status}`,f=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",M=s.length>0?"card-schedule-warn":"",p=e.isArchived?"card-is-archived":"",R="";n.isTreeSection&&(n.hasChildren?R=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${ne(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:R='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let F="";e.status==="Failed"&&e.lastError?F=`<div class="row-excerpt row-excerpt-err" title="${o(e.lastError)}">${o(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(F=`<div class="row-excerpt row-excerpt-warn" title="${o(e.planSummary)}">${o(e.planSummary)}</div>`);let T=[];if(n.showEnteredWait){let E=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,k=Math.max(0,(Date.now()-new Date(E).getTime())/1e3);T.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${ne("clock",12)}
        <span data-live-since="${o(E)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${o(qe(k))}</span>
      </span>
    `)}if(e.status==="Waiting"){let E=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(k=>`#${k}`).join(","):"\u4FE1\u7BB1";T.push(`
      <span class="telemetry-pill is-wait" title="${o(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${ne("clock",12)}
        <span>\u7B49 ${o(E)} \xB7 ${o(sn(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let S=rn(t.subtaskProgressMap.get(e.id),"row");if(S&&T.push(S),e.status==="MergeQueued"){let E=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,k=t.mergeEntryByTaskMap.get(e.id),L=ln(E,k,b);L&&T.push(`<div class="row-progress-slot">${L}</div>`)}else{let E=Wt(b,e.status,!0);E&&T.push(`<div class="row-progress-slot">${E}</div>`)}let j=ro(a,r);j&&T.push(j);let x=[];e.parentTaskId&&!n.parentInSameSection&&x.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${ne("arrow-up",10)}#${e.parentTaskId}</span>`),i>0&&x.push(`<span class="tag tag-msg">${ne("mail",11)}<span>${i}</span></span>`),l>0&&x.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${ne("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?x.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${ne("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${ne("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&x.push(`<span class="tag" title="Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${ne("file-text",11)}<span>WT</span></span>`),d&&x.push(`<span class="tag tag-warn">${ne("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let E of s)x.push(`<span class="tag tag-err" title="${o(E.overlapWarningMessage||"")}">${ne("alert",11)}<span>\u963B\u585E:${o(E.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&x.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&x.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(E=>`#${E}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?x.push(`<span class="tag tag-hash">${o(ot(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&x.push(`<span class="tag tag-branch">\u5206\u652F@${o(ot(e.deliveredBranchHash))}</span>`);let K=(e.tagIds||[]).map(E=>t.tagById.get(E)).filter(E=>!!E);for(let E of K.slice(0,2))x.push(`<span class="tag tag-custom" style="border-color:${o(E.color)};color:${o(E.color)};">${o(E.name)}</span>`);K.length>2&&x.push(`<span class="tag">+${K.length-2}</span>`);let c=[];return!e.isArchived&&oo(e,t)&&c.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${ne("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&c.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ne("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&c.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ne("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&c.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ne("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&c.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${ne("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&c.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${ne("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${h} ${M} ${p}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        ${R}
        <span class="task-key ${f}">#${e.id}</span>
        <span class="status-badge st-${o(e.status)}">${o(Ue[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${o(e.title)}">${o(e.title)}</div>
          ${F}
        </div>
      </div>
      <div class="row-center">
        ${T.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${x.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${o(e.model)}">P${e.priority} \xB7 ${o(e.model)}</span>
        ${c.length>0?`<div class="row-actions">${c.join("")}</div>`:""}
      </div>
    </article>
  `}function ao(e,t){let n=new Map;if(t){for(let[r,a]of Object.entries(t)){let i=Number(r);Number.isFinite(i)&&a&&a.totalCount>0&&n.set(i,a)}return n}let s=new Map;for(let r of e){if(!r.parentTaskId)continue;let a=s.get(r.parentTaskId)||[];a.push(r),s.set(r.parentTaskId,a)}for(let[r,a]of s.entries()){let i=on(a);i&&n.set(r,i)}return n}function oo(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let r=t.taskById.get(s);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function ro(e,t){let n=e?.detail?` title="${o(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ne("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ne("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ne("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ne("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ne("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ne("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ne("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${ne("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Nn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],On=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Un=80,bt=new Set,Xe="full",ta="",na=0,sa=0,He=0,Ve=0,qn=0,Gt=null,io=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function lo(e,t,n){let s=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),a=s/r,i=On[On.length-1];for(let h of On)if(h>=a){i=h;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/i)*i,b=[];for(let h=d;h<=t;h+=i){let f=(h-e)/s*100;f>=0&&f<=100&&b.push({ms:h,pct:f,label:nn(h,l)})}return(b.length===0||b[0].pct>14)&&b.unshift({ms:e,pct:0,label:nn(e,l)}),b[b.length-1].pct<86&&b.push({ms:t,pct:100,label:nn(t,l)}),b}function aa(e,t,n,s){Gt&&(Gt.disconnect(),Gt=null),e.className="timeline-page";let r=new Map(n.map(C=>[C.id,C])),a=new Date(t.windowStartUtc).getTime(),i=Math.max(a+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;ta!==l||Ve<=He||He<a-12e4||Ve>i+3e5?(ta=l,He=a,Ve=i):Math.abs(Ve-sa)<9e4&&Math.abs(He-na)<9e4?(He=a,Ve=i):(He=Math.max(a,Math.min(He,i-6e4)),Ve=Math.min(i,Math.max(He+6e4,Ve))),na=a,sa=i;let d=t.excludedArchivedTaskCount??0,b=io.map(C=>`
    <button type="button" class="view-btn ${s.rangePreset===C.key?"active":""}" data-tl-range="${C.key}">${C.label}</button>
  `).join(""),h=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${d>0?` (${d})`:""}</button>`,f=Nn.map(C=>`
      <button type="button" class="legend-item legend-toggle ${bt.has(C.key)?"is-hidden":""}" data-series-toggle="${C.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${C.swatchClass}" style="border-top-color:${C.color};"></i>
        <span>${o(C.label)}</span>
      </button>
    `).join(""),M=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(C=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${wt[C]};"></i>
      ${o(Ue[C])}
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
        ${h}
      </div>
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Xe==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Xe==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Xe==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Xe==="mini"?"is-mini":Xe==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${M}
    </div>
  `;let p=e.querySelector("#tlWorkspace"),R=e.querySelector("#tlChartBand"),F=e.querySelector("#tlYAxisCol"),T=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),j=e.querySelector("#tlTopTicks"),x=e.querySelector("#tlBottomTicks"),K=e.querySelector("#tlScroll"),c=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),k=e.querySelector("#tlCrosshairPill"),L=e.querySelector("#tlChartTooltip"),m=Date.now(),P=t.concurrencySeries||[],g=P.map(C=>new Date(C.atUtc).getTime()),A=[],O=()=>S.getBoundingClientRect(),D=()=>window.innerWidth<=640?60:44,Y=()=>{let C=Math.max(240,S.clientWidth||640);A=lo(He,Ve,C);let $=A.map((q,oe)=>`<span class="tl-tick-label ${oe===0&&q.pct<4?"is-first":oe===A.length-1&&q.pct>96?"is-last":""}" style="left:${q.pct.toFixed(3)}%;">${o(q.label)}</span>`).join("");j.innerHTML=$,x.innerHTML=$},W=()=>{if(Xe==="collapsed")return;let C=Math.max(240,Math.floor(T.clientWidth||S.clientWidth||640)),$=Xe==="mini"?64:154,q=10,ie=Math.max(24,$-q-8),ve=Math.max(1,Ve-He),fe=Nn.filter(J=>!bt.has(J.key)),pe=P.reduce((J,he)=>Math.max(J,he.activeExecutionCount,he.activeTestCount??0,he.queuedTestCount??0,he.waitingCount,he.mergeQueuedCount,he.planReadyCount),0),re=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),ke=J=>(J-He)/ve*C,$e=J=>q+ie-J/re*ie;F.innerHTML=`<span>${re}</span>${Xe==="full"?`<span>${Math.round(re/2)}</span>`:""}<span>0</span>`;let _e=ie/re,ce=Math.min(3.2,Math.max(1.8,_e*.22)),Ie=q+2,De=q+ie-1.5,Z=new Map;for(let J of fe)Z.set(J.key,new Array(P.length));for(let J=0;J<P.length;J++){let he=P[J],Te=new Map;for(let Fe of fe){let Ne=Fe.pick(he),Oe=Te.get(Ne)||[];Oe.push(Fe),Te.set(Ne,Oe)}for(let[Fe,Ne]of Te.entries()){let Oe=$e(Fe),H=Ne.length;for(let Ae=0;Ae<H;Ae++){let Ye=Oe;H>1?Ye=Fe===0?De-(H-1-Ae)*ce:Oe+(Ae-(H-1)/2)*ce:Fe===0&&(Ye=De),Z.get(Ne[Ae].key)[J]=Math.max(Ie,Math.min(De,Ye))}}}let Q=J=>{if(P.length===0)return"";let he=Z.get(J.key);if(!he||he.length===0)return"";let Te=`M ${ke(g[0]).toFixed(1)} ${he[0].toFixed(1)}`;for(let Fe=1;Fe<P.length;Fe++){let Ne=he[Fe-1].toFixed(1),Oe=ke(g[Fe]).toFixed(1),H=he[Fe].toFixed(1);Te+=` L ${Oe} ${Ne} L ${Oe} ${H}`}return Te},me=()=>{if(P.length===0||bt.has("active"))return"";let J=`M ${ke(g[0]).toFixed(1)} ${$e(P[0].activeExecutionCount).toFixed(1)}`;for(let Ne=1;Ne<P.length;Ne++){let Oe=$e(P[Ne-1].activeExecutionCount).toFixed(1),H=ke(g[Ne]).toFixed(1),Ae=$e(P[Ne].activeExecutionCount).toFixed(1);J+=` L ${H} ${Oe} L ${H} ${Ae}`}let he=ke(g[P.length-1]).toFixed(1),Te=ke(g[0]).toFixed(1),Fe=(q+ie).toFixed(1);return`${J} L ${he} ${Fe} L ${Te} ${Fe} Z`},de=A.map(J=>{let he=J.pct/100*C;return`<line x1="${he.toFixed(1)}" y1="${q}" x2="${he.toFixed(1)}" y2="${(q+ie).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Le=[0,Math.round(re/2),re].filter((J,he,Te)=>Te.indexOf(J)===he).map(J=>{let he=$e(J);return`<line x1="0" y1="${he.toFixed(1)}" x2="${C}" y2="${he.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ee=$e(t.maxConcurrency),we=me(),le=fe.map(J=>{let he=Q(J);if(!he)return"";let Te=J.dashArray?` stroke-dasharray="${J.dashArray}"`:"";return`<path d="${he}" fill="none" stroke="${J.color}" stroke-width="${J.strokeWidth}"${Te} stroke-linejoin="round" stroke-linecap="round" />`}).join("");T.innerHTML=`
      <svg width="${C}" height="${$}" viewBox="0 0 ${C} ${$}" class="concurrency-svg" preserveAspectRatio="none">
        ${Le}
        ${de}
        <line x1="0" y1="${Ee.toFixed(1)}" x2="${C}" y2="${Ee.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${we?`<path d="${we}" fill="rgba(94,139,255,0.14)" />`:""}
        ${le}
      </svg>
    `},y=()=>{let C=t.tasks.length;if(C===0){c.style.paddingTop="0px",c.style.paddingBottom="0px",c.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let $=D(),q=Math.max(1,Ve-He),oe=C>Un,ie=0,ve=C;if(oe){let re=K.clientHeight||480,ke=Math.ceil(re/$);ie=Math.max(0,Math.floor(K.scrollTop/$)-8),ve=Math.min(C,ie+ke+16),c.style.paddingTop=`${ie*$}px`,c.style.paddingBottom=`${Math.max(0,C-ve)*$}px`}else c.style.paddingTop="0px",c.style.paddingBottom="0px";let fe=A.map(re=>`<span class="gantt-gridline" style="left:${re.pct.toFixed(3)}%;"></span>`).join(""),pe=t.tasks.slice(ie,ve);c.innerHTML=pe.map(re=>{let ke=re.tagIds.slice(0,1).map(ce=>{let Ie=r.get(ce);return Ie?`<span class="tag tag-custom" style="border-color:${o(Ie.color)};color:${o(Ie.color)};">${o(Ie.name)}</span>`:""}).join(""),$e=re.spans.map(ce=>{let Ie=new Date(ce.startedAtUtc).getTime(),De=ce.endedAtUtc?new Date(ce.endedAtUtc).getTime():m;if(De<=He||Ie>=Ve)return"";let Z=Math.max(He,Ie),Q=Math.min(Ve,De);if(Q<=Z)return"";let me=(Z-He)/q*100,de=Math.max(.45,(Q-Z)/q*100),Le=wt[ce.status]||"#64748b",Ee=Math.max(0,(De-Ie)/1e3),we=`${Ue[ce.status]||ce.status}\uFF08\u7B2C ${ce.attempt} \u6B21\uFF09
${Be(ce.startedAtUtc)} ~ ${ce.endedAtUtc?Be(ce.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${qe(Ee)}${ce.note?`
\u8BF4\u660E\uFF1A${ce.note}`:""}`;return`<div class="gantt-seg" style="left:${me.toFixed(3)}%;width:${de.toFixed(3)}%;background:${Le};" title="${o(we)}"></div>`}).join(""),_e=re.currentStatus==="Failed"?"task-key-err":re.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${re.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${_e}">#${re.taskId}</span>
              <span class="gantt-title" title="${o(re.title)}">${o(re.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${o(re.currentStatus)}" style="padding:1px 6px;font-size:10px;">${o(Ue[re.currentStatus]||re.currentStatus)}</span>
              ${ke}
            </div>
          </div>
          <div class="gantt-track">
            ${fe}
            <div class="gantt-bar-wrap">${$e}</div>
          </div>
        </div>
      `}).join("")},U=()=>{Y(),W(),y()},I=(C,$)=>{let q=O(),oe=p.getBoundingClientRect();if(q.width<=0)return;let ie=C-q.left;if(ie<0||ie>q.width){z();return}let ve=q.left-oe.left+ie,fe=(Xe==="collapsed"?S:R).getBoundingClientRect().top-oe.top,pe=K.getBoundingClientRect().bottom-oe.top;E.style.top=`${Math.max(0,Math.round(fe))}px`,E.style.height=`${Math.max(0,Math.round(pe-fe))}px`,E.style.transform=`translateX(${ve.toFixed(1)}px)`,E.classList.remove("hidden");let re=ie/q.width,ke=He+re*(Ve-He);k.textContent=Sn(ke);let $e=Math.max(58,Math.min(q.width-58,ie));if(k.style.left=`${$e.toFixed(0)}px`,k.classList.remove("hidden"),$&&P.length>0&&Xe!=="collapsed"){let _e=0;for(let de=0;de<g.length&&g[de]<=ke;de++)_e=de;let ce=P[_e],Ie=Nn.map(de=>`
        <div class="chart-tooltip-row" ${bt.has(de.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${de.color};"></i>${o(de.label)}</span>
          <span class="chart-tooltip-val">${de.pick(ce)}</span>
        </div>
      `).join("");L.innerHTML=`
        <div class="chart-tooltip-time">${o(Sn(ke))}</div>
        ${Ie}
      `,L.classList.remove("hidden");let De=L.offsetWidth||180,Z=R.getBoundingClientRect().top-oe.top+8,Q=ve+12,me=Q+De>oe.width-8?Math.max(8,ve-De-12):Q;L.style.top=`${Math.round(Z)}px`,L.style.left=`${Math.round(me)}px`}else L.classList.add("hidden")},z=()=>{E.classList.add("hidden"),k.classList.add("hidden"),L.classList.add("hidden")},G=(C,$=.5)=>{let q=Math.max(6e4,i-a),oe=Ve-He,ie=Math.min(q,6e4),ve=Math.max(ie,Math.min(q,oe*C)),pe=He+oe*$-ve*$,re=pe+ve;pe<a&&(pe=a,re=Math.min(i,pe+ve)),re>i&&(re=i,pe=Math.max(a,re-ve)),He=pe,Ve=re,U()},_=()=>{He=a,Ve=i,U()},ee=e.querySelector("#tlToggleArchivedBtn");ee&&(ee.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(C=>{C.onclick=()=>{let $=C.dataset.tlRange;$&&$!==s.rangePreset&&s.onChangeRangePreset($)}}),e.querySelectorAll("[data-series-toggle]").forEach(C=>{C.onclick=()=>{let $=C.dataset.seriesToggle;bt.has($)?(bt.delete($),C.classList.remove("is-hidden")):(bt.add($),C.classList.add("is-hidden")),W()}}),e.querySelectorAll("[data-chart-mode]").forEach(C=>{C.onclick=()=>{Xe=C.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach($=>$.classList.toggle("active",$===C)),R.classList.toggle("is-mini",Xe==="mini"),R.classList.toggle("is-collapsed",Xe==="collapsed"),U()}}),e.querySelector("#tlZoomInBtn").onclick=()=>G(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>G(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>_(),S.ondblclick=()=>_();let N=null,V=0,se=0;S.onmousedown=C=>{N=C.clientX,V=He,se=Ve;let $=oe=>{if(N===null)return;let ie=Math.max(1,S.clientWidth),ve=oe.clientX-N,fe=se-V,pe=-(ve/ie)*fe,re=V+pe,ke=se+pe;re<a&&(re=a,ke=a+fe),ke>i&&(ke=i,re=Math.max(a,i-fe)),He=re,Ve=ke,U()},q=()=>{N=null,window.removeEventListener("mousemove",$),window.removeEventListener("mouseup",q)};window.addEventListener("mousemove",$),window.addEventListener("mouseup",q)};let B=(C,$)=>{if($&&!C.ctrlKey&&!C.metaKey)return;C.preventDefault();let q=O(),oe=q.width>0?Math.max(0,Math.min(1,(C.clientX-q.left)/q.width)):.5;G(C.deltaY>0?1.35:.74,oe)};if(S.addEventListener("wheel",C=>B(C,!1),{passive:!1}),p.addEventListener("wheel",C=>B(C,!0),{passive:!1}),T.onmousemove=C=>I(C.clientX,!0),K.onmousemove=C=>I(C.clientX,!1),p.onmouseleave=()=>z(),c.onclick=C=>{let $=C.target.closest(".gantt-row");$&&$.dataset.taskId&&s.onSelectTask(Number($.dataset.taskId))},K.onscroll=()=>{qn=K.scrollTop,t.tasks.length>Un&&y()},U(),K.scrollTop=qn,t.tasks.length>Un&&qn>0&&y(),typeof ResizeObserver<"u"){let C=Math.floor(S.clientWidth);Gt=new ResizeObserver(()=>{let $=Math.floor(S.clientWidth);$>0&&Math.abs($-C)>=6&&(C=$,U())}),Gt.observe(S)}}function oa(e){_s();let t=null,n=null,s=null,r="board",a=!1,i=new Set,l=!0,d="24h",b=new Map,h=0,f=!1,M,p="",R="",F=null,T=!1,S=!1,j="",x={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},K=document.getElementById("mainContent"),c=document.getElementById("systemAlertBar"),E=document.getElementById("repoPopover"),k=document.getElementById("queuePopover"),L=document.getElementById("resourcePopover"),m=document.getElementById("toolsMenuPopover"),P=document.getElementById("filterPopover"),g=document.getElementById("repoBadge"),A=document.querySelector(".view-switch"),O=document.getElementById("queuePillBtn"),D=document.getElementById("resourcePillBtn"),Y=document.getElementById("toolsMenuBtn"),W=document.getElementById("moreFilterBtn"),y=document.getElementById("refreshBtn"),U=document.getElementById("createBtn"),I=document.querySelector(".filterbar"),z=document.getElementById("filterTimePreset"),G=document.getElementById("customTimeWrap"),_=document.getElementById("filterCustomFrom"),ee=document.getElementById("filterCustomTo"),N=document.getElementById("filterTerminalOnly"),V=document.getElementById("filterTagSelect"),se=document.getElementById("filterIncludeChildTags"),B=document.getElementById("filterSearch"),C=document.getElementById("filterCountBadge"),$=document.getElementById("clearFilterBtn"),q=document.getElementById("activeFilterCount"),oe=document.getElementById("archiveBoxBtn"),ie=()=>{y.innerHTML=`${ne("refresh",13)}<span>\u5237\u65B0</span>`,U.innerHTML=`${ne("plus",13)}<span>\u65B0\u5EFA</span>`,m.querySelectorAll("[data-menu-icon]").forEach(w=>{let X=w.dataset.menuIcon;if(X){let ae=w.textContent||"";w.innerHTML=`${ne(X,14)}<span>${o(ae)}</span>`}});let u={system:"monitor",light:"sun",dark:"moon"};m.querySelectorAll("[data-theme-pref]").forEach(w=>{let X=w.dataset.themePref,ae=w.textContent||"";w.innerHTML=`${ne(u[X],12)}<span>${o(ae)}</span>`})},ve=()=>{let u=Vs(),w=Rn();m.querySelectorAll("[data-theme-pref]").forEach(X=>{X.classList.toggle("active",X.dataset.themePref===u)}),Y.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Hn(u,w)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};ie(),ve(),Ks(()=>{ve(),r==="timeline"&&t&&n&&Te(t)&&Oe()}),m.querySelectorAll("[data-theme-pref]").forEach(u=>{u.onclick=()=>{let w=u.dataset.themePref,X=zs(w);v(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Hn(w,X)}`)}}),xs();let fe=u=>{for(let w of[E,k,L,m,P])w!==u&&w.classList.add("hidden")},pe=()=>{ke(),a=!1,i.clear(),b.clear(),x.selectedTagId=null,x.search="",V.value="",B.value="",n=null,p="",R=""},re=Rs(e,{onRepositoryChanged:async()=>{pe(),await ue(!1,!0)},onUserConfigUpdated:async()=>{await ue(!1,!0)}}),ke=()=>{s=null,ms(),ye("detailDrawer")};Ce({id:"detailDrawer",onClose:ke,hasUnsavedChanges:gs,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ce({id:"attachModal",onClose:()=>ye("attachModal"),hasUnsavedChanges:()=>{let u=document.getElementById("attachModal");if(!u||u.classList.contains("hidden"))return!1;let w=document.getElementById("inAttachSessionId").value.trim(),X=document.getElementById("inAttachTitle").value.trim(),ae=document.getElementById("inAttachDesc").value.trim();return!!(w||X||ae)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ce({id:"perfPlanModal",onClose:()=>ye("perfPlanModal")}),Ce({id:"fastForwardModal",onClose:()=>ye("fastForwardModal")});let $e=()=>{re.open(t,"user")},_e=Os(e,async()=>{await ue(!1,!0)},$e),ce=Ns(e,async()=>{await ue(!1,!0)}),Ie=Ms(e,async()=>{await ue(!1,!0)},$e),De=$s(e),Z=Ss(e),Q=Us(e,{onOpenUpdateFeedSettings:()=>{re.open(t,"user")},onReconnectingChange:(u,w)=>{S=u,j=w||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let X=(t?.snapshot?.scheduledTasks||[]).filter(ae=>ae.hasOverlapWarning);Ne(X)},onStatusLoaded:u=>{let w=document.getElementById("menuUpdateMeta");if(w){let X=Je(u.currentVersion);w.textContent=u.lastCheck?.hasUpdate?`${X} \xB7 \u6709\u65B0\u7248`:X}},onUpdateCompleted:async()=>{await ue(!1,!0)}}),me=Hs(e,async()=>{await ue(!1,!0)},u=>{Re(u,!1)},$e),de={onSelectTask:u=>{Re(u,!1)},onUpdateRuntime:async(u,w,X,ae,be)=>{try{await e.updateRuntime(u,w,X,ae,be),be&&v("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await ue(!1,!0)}catch(xe){v(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${xe.message}`)}},onProbeAntigravity:async()=>{try{let u=await e.probeAntigravity();return v(u.message||(u.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await ue(!1,!0),u}catch(u){return v(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${u.message}`),null}},onConnectAntigravity:async u=>{try{let w=await e.connectAntigravity(u);return v(w.message||(w.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),w.connected&&await ue(!1,!0),w}catch(w){return v(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${w.message}`),null}},onProbeAdapter:async u=>{try{let w=await e.probeAdapter(u),X=w.connected?`${u} \u8FDE\u63A5\u6B63\u5E38`:`${u} \u672A\u8FDE\u63A5`,ae=typeof w.syncedModelCount=="number"&&w.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${w.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return v(`${w.message||X}${ae}`),await ue(!1,!0),w}catch(w){return v(`\u68C0\u6D4B ${u} \u8FDE\u63A5\u5931\u8D25\uFF1A${w.message}`),null}},onRefreshAdapterModels:async u=>{try{let w=await e.refreshAdapterModels(u),X=w.models?.length??0;return v(`\u5DF2\u5237\u65B0 ${w.adapterName||u} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${X} \u4E2A\u6A21\u578B\uFF09`),await ue(!1,!0),w}catch(w){return v(`\u5237\u65B0 ${u} \u6A21\u578B\u5931\u8D25\uFF1A${w.message}`),null}},onApplyPerformancePreset:async u=>{try{let w=await e.applyPerformancePreset(u,!1);v(w.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${w.record.presetName}\u300D\uFF1A${w.record.summary}`:`\u9884\u8BBE\u300C${w.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${w.record.errorMessage||w.record.summary}`),await ue(!1,!0)}catch(w){v(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${w.message}`)}},onOpenPerformancePlanModal:()=>{fe(),Ee()},onShowToast:u=>{v(u)}},Le={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async u=>{let w=await e.setPerformancePlanEnabled(u);return await ue(!0,!0),w},onSavePreset:async u=>{let w=await e.savePerformancePreset(u);return await ue(!0,!0),w.snapshot},onDeletePreset:async u=>{let w=await e.deletePerformancePreset(u);return await ue(!0,!0),w},onApplyPreset:async(u,w)=>{let X=await e.applyPerformancePreset(u,w);return await ue(!0,!0),X},onSaveRule:async u=>{let w=await e.savePerformanceRule(u);return await ue(!0,!0),w.snapshot},onDeleteRule:async u=>{let w=await e.deletePerformanceRule(u);return await ue(!0,!0),w},onToggleRule:async(u,w)=>{let X=await e.togglePerformanceRule(u,w);return await ue(!0,!0),X.snapshot},onApplyTemplate:async u=>{let w=await e.applyPerformanceTemplate(u);return await ue(!0,!0),w},onConfirm:(u,w,X="\u786E\u5B9A",ae=!1)=>tt(w,u,X,ae),onShowToast:u=>v(u)};async function Ee(){Pe("perfPlanModal"),t?.performancePlan&&ze(t.performancePlan,Le);try{let u=await e.getPerformancePlans();ze(u,Le)}catch(u){v(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${u.message}`)}}function we(){if(!t||!t.snapshot){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let u=document.getElementById("fastForwardTargetHint");u&&(u.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Pe("fastForwardModal")}async function le(){if(!Te(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}r!=="board"&&(r="board"),a?Oe():(a=!0,await ue(!1,!0)),window.requestAnimationFrame(()=>{Xs(K,"archived")})}function J(u){let w=u.snapshot?(()=>{let{generatedAtUtc:X,...ae}=u.snapshot;return ae})():null;return JSON.stringify({hasActiveRepository:u.hasActiveRepository!==!1&&!!u.snapshot,activeRepositoryId:u.activeRepositoryId??null,repositories:u.repositories??[],userConfig:u.userConfig??null,snapshot:w,adapters:u.adapters,modelsByAdapter:u.modelsByAdapter,connectedWaiterTaskIds:u.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:u.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:u.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:u.pendingMergeRetryTaskIds,testQueue:u.testQueue,mergeQueue:u.mergeQueue,performancePlan:u.performancePlan})}function he(u,w){if(t){v(`${u}\uFF1A${w}`);return}Qt(K),K.className="tree-page",K.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${o(u)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${o(w)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let X=document.getElementById("retryBootBtn");X&&(X.onclick=()=>{ue(!1,!0)})}function Te(u){return!!(u&&u.hasActiveRepository!==!1&&u.snapshot)}function Fe(){if(!t)return;let u=t.repositories||[],w=document.getElementById("menuRepoMgrMeta");w&&(w.textContent=u.length>0?`${u.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let X=document.getElementById("menuPerfPlanMeta");if(X){let Se=t.performancePlan;Se?Se.enabled?Se.nextTrigger?X.textContent=`\u4E0B\u6B21 ${Se.nextTrigger.displayText}`:X.textContent=Se.presets.length>0?`${Se.presets.length} \u9884\u8BBE`:"":X.textContent="\u5DF2\u505C\u7528":X.textContent=""}if(!Te(t)){g.textContent=u.length>0?`\u9009\u62E9\u4ED3\u5E93 (${u.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",A.classList.add("hidden"),I.classList.add("hidden"),S?Ne([]):c.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Se=(t.adapters||[]).filter(wn=>wn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${Se}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",O.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),oe.textContent="\u5DF2\u5F52\u6863 (0)",oe.classList.add("hidden"),L.classList.contains("hidden")||pn(L,t,de),E.classList.contains("hidden")||fn(E,t,Ze);return}A.classList.remove("hidden"),I.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ae,testQueue:be,mergeQueue:xe}=t;g.textContent=`${ae.repositoryName} \xB7 ${ae.baseBranch} \u25BE`;let nt=Math.max(1,ae.totalLogicalProcessors??16),pt=ae.testMaxCpuCores??0,Bt=pt>0&&pt<nt?`${pt}\u6838`:"\u6EE1\u6838",Tt=document.getElementById("slotLiveDot");Tt.className=ae.dispatchPaused?"live-dot is-warn":ae.activeSlotCount>0?"live-dot is-run":"live-dot";let it=t.performancePlan?.currentMaxCpuPerformancePercent,Lt=it!=null&&it<100?` \xB7 CPU ${it}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${ae.activeSlotCount}/${ae.maxConcurrency} \xB7 ${Bt}${Lt}`;let mt=t.performancePlan?.recentEvents?.[0];T?mt&&mt.eventId!==F&&(F=mt.eventId,mt.triggerSource==="schedule"&&v(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${mt.presetName}\u300D\uFF1A${mt.summary}`)):(T=!0,F=mt?.eventId||null);let At=xe?.active,Me=xe?.queued?.length??0,kn=be?.running||[],Jt=be?.queued?.length??0,Zt=document.getElementById("queueLiveDot"),Yt=document.getElementById("queuePillText");if(O.classList.remove("is-active","is-test-running","is-warn"),At){O.classList.add("is-active"),Zt.className="live-dot is-merge";let Se=Me+Jt;Yt.textContent=`\u5408\u5165 #${At.taskId} ${At.stageLabel}${Se>0?` (+${Se})`:""}`}else if(kn.length>0){O.classList.add("is-test-running"),Zt.className="live-dot is-test";let Se=kn[0],wn=(Se.totalStepCount||0)>0?` ${Math.min(Se.currentStepIndex||(Se.completedStepCount||0)+1,Se.totalStepCount)}/${Se.totalStepCount}`:"",ca=Se.estimatedRemainingMs?` ~${je(Se.estimatedRemainingMs)}`:"",zn=Math.max(0,kn.length-1)+Jt+Me;Yt.textContent=`\u6D4B\u8BD5 #${Se.taskId}${wn}${ca}${zn>0?` (+${zn})`:""}`}else Me>0||Jt>0?(O.classList.add("is-warn"),Zt.className="live-dot is-warn",Yt.textContent=`\u961F\u5217\u7B49\u5F85 ${Me+Jt}`):(Zt.className="live-dot",Yt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Wn=document.getElementById("pauseDispatchBtn");Wn.innerHTML=ae.dispatchPaused?`${ne("play",12)}<span>\u6062\u590D</span>`:`${ne("pause",12)}<span>\u6682\u505C</span>`,Wn.className=ae.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let jn=ae.scheduledTasks||[],Rt=jn.filter(Se=>Se.hasOverlapWarning),Vn=jn.filter(Se=>Se.enabled).length;document.getElementById("menuScheduleMeta").textContent=Rt.length>0?`\u26A0 ${Rt.length} \u544A\u8B66`:Vn>0?`${Vn} \u542F\u7528`:"";let Tn=document.getElementById("toolsAlertBadge");Rt.length>0?(Tn.textContent=String(Rt.length),Tn.classList.remove("hidden")):Tn.classList.add("hidden");let ra=ae.archivedTaskCount??0;oe.textContent=`\u5DF2\u5F52\u6863 (${ra})`,oe.classList.toggle("hidden",r!=="board");let ia=lt(ae.tags||[]),la=x.selectedTagId!==null?String(x.selectedTagId):"";V.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...ia.map(Se=>`<option value="${Se.tag.id}">${"\u3000".repeat(Se.depth)}${o(Se.tag.name)}</option>`)].join(""),V.value=la;let $t=0;x.timePreset!=="all"&&$t++,x.filterTerminalOnly||$t++,x.includeChildTags||$t++,q.textContent=String($t),q.classList.toggle("hidden",$t===0);let da=$t>0||!!x.search.trim()||x.selectedTagId!==null;$.classList.toggle("hidden",!da);let $n=ae.activeTotalTaskCount??ae.tasks.filter(Se=>!Se.isArchived).length,_n=ae.tasks.filter(Se=>!Se.isArchived).length;C.textContent=_n===$n?`\u6D3B\u8DC3 ${$n} \u6761`:`\u663E\u793A ${_n} / ${$n} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),Ne(Rt),k.classList.contains("hidden")||In(k,t,de),L.classList.contains("hidden")||pn(L,t,de),E.classList.contains("hidden")||fn(E,t,Ze)}function Ne(u){if(S){c.classList.add("is-reconnecting"),c.classList.remove("hidden"),c.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ne("refresh",12)}<span>${o(j||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let xe=c.querySelector("#alertOpenUpdateModalBtn");xe&&(xe.onclick=()=>Q.open());return}if(c.classList.remove("is-reconnecting"),!t||!Te(t)){c.classList.add("hidden"),c.innerHTML="";return}let{snapshot:w}=t,X=[];w.mergeLockTaskId&&X.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${w.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${ne("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${w.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let xe of u)X.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${xe.lastTaskId||0}" title="${o(xe.overlapWarningMessage||"")}">
          ${ne("alert",12)}<span>\u5B9A\u65F6\u300C${o(xe.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${xe.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let ae=w.staleSessionTaskIds||[];if(ae.length>0&&X.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ae[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${ne("alert",12)}<span>${ae.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ae.slice(0,3).join(", #")}${ae.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),X.length===0){c.classList.add("hidden"),c.innerHTML="";return}c.classList.remove("hidden"),c.innerHTML=`
      <div class="alert-strip-items">${X.join("")}</div>
      ${u.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,c.querySelectorAll("[data-alert-unlock-lock]").forEach(xe=>{xe.onclick=()=>{let nt=Number(xe.dataset.alertUnlockLock);(async()=>await tt(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${nt} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&de.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),c.querySelectorAll("[data-alert-schedule-task]").forEach(xe=>{xe.onclick=()=>{let nt=Number(xe.dataset.alertScheduleTask);nt>0?Re(nt,!1):t&&me.open(t)}}),c.querySelectorAll("[data-alert-jump-task]").forEach(xe=>{xe.onclick=()=>{Re(Number(xe.dataset.alertJumpTask),!1)}});let be=c.querySelector("#alertOpenScheduleBtn");be&&(be.onclick=()=>{t&&me.open(t)})}function Oe(){if(t){if(Fe(),!Te(t)){Qt(K),As(K,t,e,{onRepositoryChanged:async()=>{pe(),await ue(!1,!0)},onUserConfigUpdated:async()=>{await ue(!1,!0)}});return}r==="board"?ea(K,t,{archivedSectionExpanded:a,collapsedTaskIds:i},{onSelectTask:u=>{Re(u,!1)},onForceWake:u=>{(async()=>{try{await e.forceWake(u,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${u} \u5DF2\u5F3A\u5236\u5524\u9192`),await ue(!1,!0)}catch(w){v(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${w.message}`)}})()},onApprovePlan:u=>{(async()=>{try{await e.approvePlan(u,!0),v(`\u5DE5\u5355 #${u} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await ue(!1,!0)}catch(w){v(`\u6279\u51C6\u5931\u8D25\uFF1A${w.message}`)}})()},onRetryTask:u=>{(async()=>{try{await e.retryTask(u),v(`\u5DE5\u5355 #${u} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await ue(!1,!0)}catch(w){v(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${w.message}`)}})()},onStartTaskNow:u=>{(async()=>{try{await e.startTaskNow(u),v(`\u5DE5\u5355 #${u} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await ue(!1,!0)}catch(w){v(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${w.message}`)}})()},onArchiveTask:(u,w)=>{(async()=>{try{let X=await e.archiveTask(u,w);v(X.message||(w?`\u5DE5\u5355 #${u} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${u} \u5DF2\u53D6\u6D88\u5F52\u6863`)),w&&s===u&&ke(),await ue(!1,!0)}catch(X){v(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${X.message}`)}})()},onBulkArchiveDone:u=>{u.length&&(async()=>{v(`\u6B63\u5728\u5F52\u6863 ${u.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let w=await e.archiveTasksBatch(u,!0);s!==null&&u.includes(s)&&ke(),v(w.message||`\u5DF2\u5F52\u6863 ${w.archivedTaskCount??u.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await ue(!1,!0)}catch(w){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${w.message}`)}})()},onToggleTreeNode:u=>{i.has(u)?i.delete(u):i.add(u),Oe()},onSetTreeCollapsedAll:(u,w)=>{for(let X of u)w?i.add(X):i.delete(X);Oe()},onToggleArchivedSection:()=>{a=!a,ue(!1,!0)}}):(Qt(K),n?aa(K,n,t.snapshot.tags||[],{onSelectTask:u=>{Re(u,!1)},includeArchived:l,onToggleIncludeArchived:()=>{l=!l,ue(!1,!0)},rangePreset:x.timePreset!=="all"?x.timePreset==="custom"?"custom":x.timePreset:d,onChangeRangePreset:u=>{d=u,x.timePreset!=="all"&&(x.timePreset="all",z.value="all",G.classList.add("hidden")),ue(!1,!0)}}):(K.className="tree-page",K.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Mt(),_e.refresh(t),ce.refresh(t),Ie.refresh(t),me.refresh(t)}}function H(u,w){if(b.delete(u),b.set(u,w),b.size>40){let X=b.keys().next().value;X!==void 0&&b.delete(X)}}function Ae(u){let w=t?.snapshot;if(!w)return null;let X=w.tasks||[],ae=X.find(Me=>Me.id===u);if(!ae)return null;let be=new Map(X.map(Me=>[Me.id,Me])),xe=new Map((w.tags||[]).map(Me=>[Me.id,Me])),nt=ae.parentTaskId?be.get(ae.parentTaskId)??null:null,pt=X.filter(Me=>Me.parentTaskId===u),Bt=X.filter(Me=>(Me.dependencyIds||[]).includes(u)),Tt=(ae.dependencyIds||[]).map(Me=>be.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),it=(ae.tagIds||[]).map(Me=>xe.get(Me)).filter(Me=>!!Me),Lt=t?.testQueue,At=[...Lt?.running||[],...Lt?.queued||[],...Lt?.recentCompleted||[]].find(Me=>Me.taskId===u)??null;return{detail:{task:ae,parentTask:nt,subtasks:pt,subtaskProgress:w.subtaskProgressByTaskId?.[String(u)]??null,tags:it,prerequisites:Tt,dependents:Bt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:w.unreadMessageCounts?.[String(u)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(u),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(u),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(u),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(u),isStaleSession:(w.staleSessionTaskIds||[]).includes(u),sessionActivity:w.sessionActivities?.[String(u)]??null,latestTestRun:At}}function Ye(u){let w=new Map((t?.snapshot.tasks||[]).map(be=>[be.id,be])),X=t?.mergeQueue?.active??null,ae=t?.mergeQueue?.queued?.find(be=>be.taskId===u.detail.task.id);hs(u,e,{onRefresh:()=>ue(!0,!0),onSelectTask:be=>{Re(be,!1)},onEditTask:(be,xe)=>{t&&_e.openEdit(t,be,xe)},onCreateSubtask:be=>{t&&_e.openCreate(t,be)},onOpenDocument:be=>{De.openDocument(be)},onOpenTaskLogs:be=>{Z.openLiveLogs(be)},onOpenTestLogFile:be=>{let xe=be.startsWith("run-")?`${be}.log`:`run-${be}.log`;Z.openLogFile("test",xe)},onCloseDrawer:ke},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:w,activeMerge:X,mergeQueueEntry:ae}),Mt()}async function Re(u,w){if(w){let ae=document.getElementById("detailDrawer");if(!ae||ae.classList.contains("hidden"))return}let X=++h;if(s=u,!w){let ae=b.get(u),be=ae??Ae(u);if(be&&(Ye(be),!ae)){let xe=document.getElementById("detailSlotEvents");xe&&(xe.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let ae=await e.getTask(u);if(X!==h||s!==u)return;H(u,ae),Ye(ae)}catch(ae){if(S)return;!w&&X===h&&s===u&&v(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${ae.message}`)}}async function ue(u=!1,w=!1){if(!f){f=!0;try{let X=Mn(x,a),ae=await e.getSnapshot(X),be=J(ae),xe=w||!t||be!==p;t=ae,p=be;let nt=!1;if(r==="timeline"&&Te(t)){let pt=x.timePreset==="all"?{...x,timePreset:d}:x,Bt=Mn(pt,l),Tt=await e.getTimeline(Bt),it=JSON.stringify(Tt);nt=w||!n||it!==R,n=Tt,R=it}xe||nt?Oe():Fe(),s!==null&&Te(t)&&await Re(s,!0)}catch(X){if(S)return;let ae=X.message||String(X);t?u||v(`\u5237\u65B0\u5931\u8D25\uFF1A${ae}`):he("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ae)}finally{f=!1}}}let et=(u,w,X,ae="auto")=>{let be=u.classList.contains("hidden");if(fe(u),!be){u.classList.add("hidden");return}X&&X(),u.classList.remove("hidden"),Is(u,w,ae)},Ze={onSwitchRepo:async u=>{try{let w=await e.switchRepository(u);v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${w.repository.name}`),pe(),await ue(!1,!0)}catch(w){v(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${w.message}`)}},onOpenManager:u=>{re.open(t,u)}};g.onclick=u=>{u.stopPropagation(),et(E,g,()=>{t&&fn(E,t,Ze)},"left")},O.onclick=u=>{if(u.stopPropagation(),!Te(t)){re.open(t,"repos");return}et(k,O,()=>{t&&In(k,t,de)},"right")},D.onclick=u=>{u.stopPropagation(),et(L,D,()=>{t&&pn(L,t,de)},"right")},Y.onclick=u=>{u.stopPropagation(),et(m,Y,void 0,"right")},W.onclick=u=>{u.stopPropagation(),et(P,W,void 0,"left")},window.addEventListener("resize",()=>fe()),document.addEventListener("click",u=>{let w=u.target;!E.contains(w)&&!k.contains(w)&&!L.contains(w)&&!m.contains(w)&&!P.contains(w)&&fe()}),y.onclick=()=>{ue(!1,!0)},U.onclick=()=>{fe(),Te(t)&&_e.openCreate(t,null)},oe.onclick=()=>{fe(),le()},document.getElementById("menuRepoMgrBtn").onclick=()=>{fe(),re.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{fe(),Ee()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{fe(),we()},document.getElementById("menuScheduleBtn").onclick=()=>{fe(),Te(t)?me.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{fe(),Te(t)?ce.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{fe(),Te(t)?Ie.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{fe(),Z.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{fe(),Q.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(fe(),!Te(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Pe("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ye("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ye("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ye("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ye("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ye("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let u=document.getElementById("confirmFastForwardBtn"),w=document.getElementById("fastForwardCleanUntracked").checked;u.disabled=!0,u.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(w).then(X=>(ye("fastForwardModal"),v(X.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),ue(!1,!0))).catch(X=>{v(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${X.message}`)}).finally(()=>{u.disabled=!1,u.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{en("detailDrawer","button")};let Qe=u=>{r!==u&&(r=u,Oe(),u==="timeline"&&ue(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Qe("board"),document.getElementById("viewTimelineBtn").onclick=()=>Qe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let u=!t.snapshot.dispatchPaused;de.onUpdateRuntime(u).then(()=>{v(u?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},z.onchange=()=>{x.timePreset=z.value,G.classList.toggle("hidden",x.timePreset!=="custom"),ue(!1,!0)},_.onchange=()=>{x.customFrom=_.value,ue(!1,!0)},ee.onchange=()=>{x.customTo=ee.value,ue(!1,!0)},N.onchange=()=>{x.filterTerminalOnly=N.checked,ue(!1,!0)},V.onchange=()=>{x.selectedTagId=V.value?Number(V.value):null,ue(!1,!0)},se.onchange=()=>{x.includeChildTags=se.checked,ue(!1,!0)},B.oninput=()=>{x.search=B.value,window.clearTimeout(M),M=window.setTimeout(()=>{ue(!0,!0)},250)},$.onclick=()=>{x.timePreset="all",x.customFrom="",x.customTo="",x.filterTerminalOnly=!0,x.search="",x.selectedTagId=null,x.includeChildTags=!0,z.value="all",G.classList.add("hidden"),_.value="",ee.value="",N.checked=!0,V.value="",se.checked=!0,B.value="",ue(!1,!0)},document.getElementById("attachForm").addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let w=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ye("attachModal"),v(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${w.id}`),await ue(!1,!0)}catch(w){v(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${w.message}`)}})()}),window.addEventListener("keydown",u=>{if(u.key==="Escape"){fe();return}if(Jn()!==null)return;let w=u.target?.tagName;w==="INPUT"||w==="TEXTAREA"||w==="SELECT"||u.ctrlKey||u.metaKey||u.altKey||(u.key==="/"?(u.preventDefault(),B.focus(),B.select()):u.key==="1"?Qe("board"):u.key==="2"&&Qe("timeline"))}),window.addEventListener("error",u=>{he("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",u.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",u=>{if(S)return;let w=u.reason instanceof Error?u.reason.message:String(u.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");he("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",w)}),(async()=>{try{await e.connect(u=>{t=u,p=J(u),Oe()},()=>{ue(!0,!1)},u=>{let w=document.getElementById("bootSubText");w&&!t&&(w.textContent=u)}),t||await ue(!1,!0),Q.loadInitialStatus()}catch(u){he("\u8FDE\u63A5 AgentBoard \u5931\u8D25",u.message||String(u))}})()}function kt(e){let t=new URLSearchParams;for(let[s,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(s,r.join(",")):t.set(s,String(r)));let n=t.toString();return n?`?${n}`:""}async function te(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),r=s?JSON.parse(s):{};if(!n.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return r}var bn=class{mode="web";async connect(t,n){let s=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>n()),r.onerror=()=>{r.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return te(`/api/board${kt(t)}`)}listArchivedTasks(t){return te(`/api/tasks/archived${kt(t)}`)}getTask(t){return te(`/api/tasks/${t}`)}createTask(t){return te("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return te(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return te("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return te(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return te(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return te(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return te(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return te(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return te(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return te(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return te(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return te(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return te("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return te(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return te(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return te(`/api/analytics/timeline${kt(t)}`)}inspectCommits(t){return te(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,r){return te(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return te(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:s}),a=await r.text(),i=a?JSON.parse(a):{};if(!r.ok)throw new Error(i.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${r.status}\uFF09`);return i}deleteAttachment(t){return te(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return te(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return te(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return te(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return te(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let r=this.encodeTaskFileUrl(t,n),a=document.createElement("a");a.href=`${r}?download=1`,a.download=s||n.split("/").pop()||"file",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}queryLogs(t={}){return te(`/api/logs${kt(t)}`)}listLogFiles(t="all"){return te(`/api/logs/files${kt({kind:t})}`)}readLogFileTail(t,n,s=400){return te(`/api/logs/files/content${kt({kind:t,file:n,tailLines:s})}`)}createTag(t){return te("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return te(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return te(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return te("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,r){return te("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:r})})}deleteModel(t,n){return te(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,r,a){return te("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:r,clearMergeLock:a})})}listOrphanWorktrees(){return te("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return te("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return te("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return te("/api/performance-plans")}setPerformancePlanEnabled(t){return te("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return te("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return te(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return te(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return te("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return te(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return te(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return te("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return te("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return te(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return te(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return te(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return te(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return te(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return te("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return te("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return te(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return te(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return te("/api/repos")}addOrCreateRepository(t){return te("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return te(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return te(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return te(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return te("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return te(`/api/fs/browse${kt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return te("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return te("/api/update/status")}checkForUpdates(){return te("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return te("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return te("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return te("/api/update/dismiss-result",{method:"POST",body:"{}"})}};oa(new bn);})();
