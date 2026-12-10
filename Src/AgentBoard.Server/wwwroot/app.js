(()=>{var sa={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'};function re(e,t=14,n=""){let s=sa[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var aa=1e3,oa=10,Qt=new Map,qe=[],Ct=new Map,qn=!1;function vn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Wn(){qe.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(aa+t*oa))})}function ra(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Un(){qn||(qn=!0,window.addEventListener("keydown",e=>{if(qe.length===0)return;let t=qe[qe.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){qe.pop();return}if(e.key==="Escape"){if(Qt.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Gt(t.id,"escape");return}if(e.key==="Tab"){let s=vn(n);if(s.length===0)return;let r=s[0],a=s[s.length-1],i=document.activeElement;!i||!n.contains(i)?(e.preventDefault(),(e.shiftKey?a:r).focus()):e.shiftKey&&i===r?(e.preventDefault(),a.focus()):!e.shiftKey&&i===a&&(e.preventDefault(),r.focus())}},!0))}function Ie(e){Un(),Qt.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Ct.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Ct.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Ct.get(e.id)===!0;Ct.set(e.id,!1),s&&n.target===t&&Gt(e.id,"backdrop")}))}function Me(e,t){Un(),Qt.has(e)||Ie({id:e});let n=document.getElementById(e);if(!n)return;let s=qe.findIndex(i=>i.id===e),r=null;if(s>=0)r=qe[s].openerEl,qe.splice(s,1);else{let i=document.activeElement;i&&!n.contains(i)&&(r=i)}if(qe.push({id:e,openerEl:r}),Wn(),n.classList.remove("hidden"),t?.focusSelector){let i=n.querySelector(t.focusSelector);if(i){i.focus();return}}let a=document.activeElement;if(!a||!n.contains(a)){let i=n.querySelector("[autofocus]")||vn(n)[0];i?i.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ve(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Ct.delete(e);let n=qe.findIndex(r=>r.id===e),s=null;if(n>=0&&(s=qe[n].openerEl,qe.splice(n,1)),Wn(),s&&s.isConnected&&qe.length===0)s.focus();else if(qe.length>0){let r=document.getElementById(qe[qe.length-1].id);r&&!r.contains(document.activeElement)&&vn(r)[0]?.focus()}}function Gt(e,t="button"){let n=Qt.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(ra(s),y(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||ve(e)):ve(e),!0)}function jn(){for(let e=qe.length-1;e>=0;e--){let t=qe[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function ze(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(a=>a.isAvailable)?.name?.trim();if(s)return s;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var He={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},yt={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},zn={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ut(e){return e?e.slice(0,10):""}function Ae(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Jt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${r}`;let a=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${a}-${i} ${s}:${r}`}function yn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),i=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${r}:${a}:${i}`}function Ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let r=Math.floor(n/60),a=n%60;return a>0?`${r}h ${a}m`:`${r}h`}function We(e){return e==null||!Number.isFinite(e)?"":Ne(Math.max(0,e)/1e3)}function Zt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ne(t)}`}var _n=4500,ia=1e4;function la(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function y(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??la(e),r=t?.durationMs??(s?ia:_n);n._duration=r;let a=()=>{window.clearTimeout(n._t),n._t=void 0},i=()=>{a(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??_n)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,a()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||i()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${re("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${re("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${o(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${re("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{a(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||i()}function Ze(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){y(e);return}navigator.clipboard.writeText(e).then(()=>y(`${t}\uFF1A${e}`)).catch(()=>y(e))}function st(e){let t=new Map,n=new Set(e.map(i=>i.id));for(let i of e){let l=i.parentId&&n.has(i.parentId)?i.parentId:null,d=t.get(l)||[];d.push(i),t.set(l,d)}for(let i of t.values())i.sort((l,d)=>l.sortOrder-d.sortOrder||l.id-d.id);let s=[],r=new Set,a=(i,l,d)=>{let h=t.get(i)||[];for(let f of h){if(r.has(f.id))continue;r.add(f.id);let v=d?`${d} / ${f.name}`:f.name;s.push({tag:f,depth:l,fullPath:v}),a(f.id,l+1,v)}};return a(null,0,""),s}function bn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,r=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let a=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(a-24*36e5).toISOString(),n.toUtc=new Date(a).toISOString()}else if(e.timePreset==="today"){let a=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=a.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let a=new Date(e.customTo);a.setHours(23,59,59,999),n.toUtc=a.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Bt=null,Vn=!1;function Xe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let r=document.getElementById("confirmModal"),a=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),h=document.getElementById("confirmModalCloseBtn");return!r||!a||!i||!l||!d||!h?Promise.resolve(!1):(Bt&&Bt(!1),Vn||(Vn=!0,Ie({id:"confirmModal",onClose:()=>{Bt?.(!1)}})),a.textContent=t,i.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(f=>{let v=!1,M=p=>{v||(v=!0,Bt=null,l.onclick=null,d.onclick=null,h.onclick=null,ve("confirmModal"),f(p))};Bt=M,l.onclick=()=>M(!0),d.onclick=()=>M(!1),h.onclick=()=>M(!1),Me("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Lt(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function Kn(e,t){return t.priority-e.priority||e.id-t.id}function Qn(e,t){if(e.length<=1)return{nodes:e.map(k=>({task:k,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(k.dependencyIds||[]).filter(L=>L!==k.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(k=>k.id)),s=new Map(e.map(k=>[k.id,k])),r=new Map,a=new Map,i=new Map,l=new Map,d=new Map;for(let k of e)r.set(k.id,[]),a.set(k.id,[]),i.set(k.id,[]),l.set(k.id,0),d.set(k.id,[]);let h=new Map,f=(k,L)=>{let g=h.get(k);if(g)return g;if(L.has(k))return new Set;L.add(k);let x=new Set,m=t?.get(k);if(m)for(let A of m.dependencyIds||[])if(n.has(A))x.add(A);else for(let N of f(A,L))x.add(N);return L.delete(k),h.set(k,x),x},v=!1;for(let k of e){let L=new Set,g=r.get(k.id),x=a.get(k.id),m=i.get(k.id);for(let A of k.dependencyIds||[])if(A!==k.id){if(n.has(A))g.includes(A)||g.push(A),L.add(A);else if(m.includes(A)||m.push(A),t){let N=f(A,new Set);for(let H of N)H!==k.id&&!g.includes(H)&&!x.includes(H)&&(x.push(H),L.add(H))}}for(let A of L)v=!0,d.get(A).push(k.id),l.set(k.id,(l.get(k.id)||0)+1)}let M=new Map,p=[];for(let k of e)M.set(k.id,0),(l.get(k.id)||0)===0&&p.push(k);let R=()=>{p.sort((k,L)=>(M.get(k.id)||0)-(M.get(L.id)||0)||Kn(k,L))};R();let F=[];for(;p.length>0;){let k=p.shift();F.push(k.id);let L=M.get(k.id)||0,g=!1;for(let x of d.get(k.id)||[]){let m=Math.max(M.get(x)||0,L+1);M.set(x,m);let A=(l.get(x)||0)-1;l.set(x,A),A===0&&(p.push(s.get(x)),g=!0)}g&&R()}let $=new Set(F),b=F.reduce((k,L)=>Math.max(k,M.get(L)||0),0),O=e.filter(k=>!$.has(k.id)),B=O.length>0;B&&O.sort((k,L)=>(l.get(k.id)||0)-(l.get(L.id)||0)||Kn(k,L));let Q=[];for(let k of F)Q.push({task:s.get(k),waveIndex:M.get(k)||0,inSiblingDeps:r.get(k)||[],indirectSiblingDeps:a.get(k)||[],externalDeps:i.get(k)||[],inCycle:!1});let u=F.length>0?b+1:0;for(let k of O)Q.push({task:k,waveIndex:u,inSiblingDeps:r.get(k.id)||[],indirectSiblingDeps:a.get(k.id)||[],externalDeps:i.get(k.id)||[],inCycle:!0});let P=Q.length>0?Math.max(...Q.map(k=>k.waveIndex))+1:0;return{nodes:Q,waveCount:P,hasInternalDeps:v,hasCycle:B}}var da=25*1024*1024;function At(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Zn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Gn(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=ca(e.type,t),a=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${a}_${s}${r}`,{type:e.type||"application/octet-stream"})}function ca(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function bt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let r=s.getAsFile();r&&r.size>0&&t.push(Gn(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Gn(s))}return t}function ua(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Rt(e,t,n){let s=[],r=n?.maxCount??50,a=n?.currentCount??0;for(let i of e){if(a>=r){y(`\u6700\u591A\u53EF\u9644\u5E26 ${r} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(i.size<=0){y(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${i.name}`,{isError:!0});continue}if(i.size>da){y(`\u6587\u4EF6 ${i.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(i,{taskId:n?.taskId});s.push(l),a++}return s}function kn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(h=>h.isImage),r=e.filter(h=>!h.isImage),a=!!n?.canDelete,i=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${i}">
        ${s.map(h=>{let f=t.getCachedAttachmentPreviewUrl(h),v=f?`src="${o(f)}"`:"";return`
            <div class="att-img-card" data-att-id="${o(h.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${o(h.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${o(h.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${o(h.id)}" ${v} alt="${o(h.fileName)}" loading="lazy" />
                ${f?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${o(h.fileName)} (${At(h.sizeBytes)})">${o(h.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${o(h.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${o(h.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${a?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${o(h.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",d=r.length>0?`
      <div class="att-file-list">
        ${r.map(h=>`
          <div class="att-file-row" data-att-id="${o(h.id)}">
            <span class="att-file-icon">${Zn(h)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${o(h.fileName)}">${o(h.fileName)}</span>
              <span class="att-size">${At(h.sizeBytes)} \xB7 ${o(h.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${o(h.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${o(h.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${a?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${o(h.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${d}</div>`}function Yt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${o(n.id)}" ${s?`src="${o(s)}"`:""} alt="${o(n.fileName)}" />`:`<span class="att-pending-icon">${Zn(n)}</span>`;return`
      <div class="att-pending-chip" title="${o(n.fileName)} (${At(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${o(n.id)}">
          ${r}
          <span class="att-pending-name">${o(n.fileName)}</span>
          <span class="att-pending-size">${At(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${o(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function ma(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let a=r.dataset.attImgId;if(!a)return;let i=s.get(a);if(!i||!i.isImage)return;let l=n.getCachedAttachmentPreviewUrl(i);if(l){r.getAttribute("src")!==l&&(r.src=l),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(i).then(d=>{r.src=d,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=r.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="\u9884\u89C8\u5931\u8D25")}))})}function kt(e,t,n,s){let r=new Map(t.map(a=>[a.id,a]));ma(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attPreview||"");l&&(l.isImage?Ht(l,n):n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attCopyPath||"");l&&Ze(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(d=>y(`\u5220\u9664\u5931\u8D25\uFF1A${d.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(a=>{a.onclick=i=>{i.stopPropagation();let l=r.get(a.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(d=>y(`\u79FB\u9664\u5931\u8D25\uFF1A${d.message}`))}})}var Jn=!1;function Ht(e,t,n){let s=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),a=document.getElementById("lightboxTitle"),i=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),h=document.getElementById("closeLightboxBtn");if(!s||!r||!a||!i)return;a.textContent=`${e.fileName} (${At(e.sizeBytes)})`,i.textContent=e.storagePath,r.alt=e.fileName;let f=n||t.getCachedAttachmentPreviewUrl(e);f?r.src=f:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(M=>{r.src=M}).catch(M=>{y(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${M.message}`)}));let v=()=>{ve("imageLightbox")};Jn||(Jn=!0,Ie({id:"imageLightbox",onClose:v})),h&&(h.onclick=v),l&&(l.onclick=()=>Ze(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(M=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${M.message}`))}),Me("imageLightbox")}function dt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let r=ua(s.dataTransfer);r.length>0&&t(r)}}function Xt(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,r=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:r++;let a=e.length-n,i=a>0?Math.round(t*1e3/a)/10:0;return{totalCount:e.length,effectiveTotalCount:a,completedCount:t,cancelledCount:n,activeCount:r,failedCount:s,completionPercent:i}}function en(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,a=s?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",i=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&i.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&i.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&i.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=i.join(" \xB7 "),d=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",h=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${o(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${a}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${o(h)} (${n}%)</span>
        ${d}
      </span>
    `;if(t==="detail"){let f=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&f.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&f.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&f.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${o(l)}">
        <div class="subtask-progress-head">
          <span>${f.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${a}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${o(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${o(h)} ${d}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${a}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Yn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Xn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function es(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function ts(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=s/n*100,a=1/n*100,l=t.find(h=>h.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let h=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),f=Math.min(.95,Math.max(.08,h/l));return{pct:Math.min(97,Math.max(5,Math.round(r+a*f))),basePct:r,spanPct:a,currentStepEstMs:l}}let d=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:r,spanPct:a,currentStepEstMs:l}}function Dt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ne(Math.max(0,(s-n)/1e3))}function pa(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.actualDurationMs?` ${We(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${We(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${o(t.command)}">${s} ${o(t.shortLabel)}${o(r)}</span>`}).join("")}
    </div>
  `}function tn(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),r=Math.min(s,Math.max(1,e.stageIndex||1)),a=Array.from({length:s},(f,v)=>`<span class="merge-stage-seg ${v+1<r?"is-done":v+1===r?"is-active":""}"></span>`).join(""),i=Dt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${o(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${o(e.detailNote)}</div>`:"",h=n&&n.status==="Running"?Ft(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${o(e.stageLabel)}</strong> (${r}/${s})</span>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(l)}">${o(i)}${o(l)}</span>
        </div>
        <div class="merge-stage-segs">${a}</div>
        ${d}
      </div>
      ${h}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${We(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Ft(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=es(e);if(e.status==="Running"){let a=ts(e),i=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,i)),d=i>0?`${l}/${i}`:"\u6267\u884C\u4E2D",f=e.plannedSteps?.find($=>$.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,v=e.startedAtUtc||"",M=e.estimatedTotalMs||0,p=Dt(v),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",F=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${o(`${r} ${d}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||f}`)}">
        <div class="test-progress-head">
          <span>${o(r)} \xB7 <strong>${o(f)}</strong> (${o(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${o(v)}"
            data-live-est-ms="${M>0?M:""}">${o(p)}${o(R)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${F}"
            style="width:${a.pct}%;"
            data-live-bar-since="${o(e.currentStepStartedAtUtc||v)}"
            data-live-bar-est-ms="${a.currentStepEstMs}"
            data-live-bar-base-pct="${a.basePct.toFixed(1)}"
            data-live-bar-span-pct="${a.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?pa(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let a=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",i=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${We(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${o(`${r}\u6392\u961F ${a}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${o(r)}\u6392\u961F <strong>${o(a)}</strong></span>
          <span class="test-progress-meta">${o(i)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let a=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",i=Dt(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function ns(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(l,d)=>`<span class="merge-stage-seg ${d+1<s?"is-done":d+1===s?"is-active":""}"></span>`).join(""),a=Dt(e.startedAtUtc),i=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${We(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function ss(e){if(!e)return"";let t=es(e),n=ts(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,a=Dt(e.startedAtUtc,e.completedAtUtc),i=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,h=d?`
      <div class="test-step-list">
        ${d.map(v=>{let M=v.status==="Succeeded"?"is-pass":v.status==="Running"?"is-run":v.status==="Failed"?"is-fail":"is-pending",p=v.status==="Succeeded"?"\u2713":v.status==="Running"?"\u27F3":v.status==="Failed"?"\u2715":"\u25CB",R="";if(v.actualDurationMs)R=`${(v.actualDurationMs/1e3).toFixed(1)}s${v.exitCode!==null&&v.exitCode!==void 0&&v.exitCode!==0?` \xB7 exit=${v.exitCode}`:""}`;else if(v.status==="Running"){let F=v.estimatedDurationMs?` / \u9884\u8BA1 ~${We(v.estimatedDurationMs)}`:"";R=`<span data-live-since="${o(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${o(F)}">\u8FDB\u884C\u4E2D${o(F)}</span>`}else v.estimatedDurationMs?R=`\u9884\u8BA1 ~${We(v.estimatedDurationMs)}`:R=v.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${M}" title="${o(v.command)}">
              <span>${p} [${v.index}] <strong>${o(v.shortLabel)}</strong> <span class="text-faint mono">${o(v.command)}</span></span>
              <span class="test-progress-meta">${R}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((v,M)=>`
            <div class="test-step-item ${v.succeeded?"is-pass":"is-fail"}">
              <span>${v.succeeded?"\u2713":"\u2715"} [${M+1}] ${o(v.command)}</span>
              <span class="test-progress-meta">exit=${v.exitCode} \xB7 ${(v.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",f=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${We(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${o(t)}\u8FDB\u5EA6\uFF08${o(i)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${o(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${o(e.runId)}${a?` \xB7 ${o(a)}`:""}${o(f)}</span>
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
        ${h}
      </div>
    </div>
  `}var Ot=null,os=new Map,nn=new Set,Nt=new Map,at=0;function rs(){Ot=null,at=0}function is(){if(Ot===null)return!1;if(at>0)return!0;let e=Nt.get(Ot);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ls(e,t,n,s){let{detail:r,sessionOpenHint:a}=e,i=r.task,l=document.getElementById("detailBody"),d=document.getElementById("detailId");d.textContent=`#${i.id}`,d.className=`task-key task-key-lg ${i.status==="Failed"?"task-key-err":i.status==="PlanReady"?"task-key-warn":""}`,d.onclick=()=>Ze(`#${i.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let h=document.getElementById("detailStatus");if(h.textContent=He[i.status]||i.status,h.className=`status-badge st-${i.status}`,document.getElementById("detailTitle").textContent=i.title,!(Ot===i.id&&!!l.querySelector("#detailSlotTop"))){Ot=i.id,l.innerHTML=`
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
    `;let F=os.get(i.id);if(F){let $=document.getElementById("commitInspectArea");$&&($.innerHTML=cs(F))}ha(i.id,t,n)}let v=l.scrollTop,M=document.getElementById("detailMsgList"),p=M.scrollTop;ds(e,t,n,s,a),l.scrollTop=v,M.scrollTop=p,document.getElementById("detailDrawer").classList.contains("hidden")&&Me("detailDrawer")}function ds(e,t,n,s,r){let{detail:a,liveSessionState:i,waiterConnected:l,collabWaiterConnected:d,mergeWaiterConnected:h,pendingMergeRetry:f,isStaleSession:v,sessionActivity:M}=e,p=a.task,R=[];if(["Done","Cancelled"].includes(p.status)||R.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),p.status==="Draft"&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),p.status==="Queued"){let I=(a.prerequisites||[]).filter(Oe=>Oe.status!=="Done"&&Oe.status!=="Cancelled"),ee=I.length>0,je=ee?`\u524D\u7F6E\u4F9D\u8D56 ${I.map(Oe=>`#${Oe.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";R.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ee?"disabled":""} title="${o(je)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}p.status==="Waiting"&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),p.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(p.status)&&R.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),p.status==="PlanReady"&&R.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),p.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(p.status)&&R.push(`<button type="button" class="btn btn-sm" id="actMerge">${p.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(p.status)&&R.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let F=p.executionMode!=="ExternalSession"&&["Running","Planning"].includes(p.status)&&!p.sessionId,$=i==="NotFound";p.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(p.status)&&(v||F||$)&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(p.status==="Failed"||p.status==="Cancelled")&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),R.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let O=(a.subtasks?.length||0)>0;p.isArchived?(R.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),O&&R.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):(R.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),O&&R.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let B=[];p.isArchived&&B.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Ae(p.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),f&&B.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let Q=s.schedules.filter(I=>I.hasOverlapWarning&&I.lastTaskId===p.id);for(let I of Q)B.push(`<div class="banner banner-err">\u26A0 ${o(I.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${I.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);F?B.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):$?B.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):v&&B.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),a.unreadMessageCount>0&&!d&&B.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let u=s.activeMerge&&s.activeMerge.taskId===p.id?s.activeMerge:null,P=p.status==="MergeQueued"||u?ns(u,s.mergeQueueEntry):"",k=ss(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${R.join("")}</div>
    ${B.join("")}
    ${P}
    ${k}
  `;let L=a.tags?.length?a.tags.map(I=>`<span class="tag tag-custom" style="border-color:${o(I.color)};color:${o(I.color)};">${o(I.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',g=a.parentTask?`<button type="button" class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${o(He[a.parentTask.status]||a.parentTask.status)}] ${o(a.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',x=p.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${p.waitingForTaskIds?.length?p.waitingForTaskIds.map(I=>`#${I}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${o(p.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${o(Zt(p.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${p.waitReason?`<br/>\u539F\u56E0\uFF1A${o(p.waitReason)}`:""}
      </div>
    `:"",m=p.scheduledTaskId?s.schedules.find(I=>I.id===p.scheduledTaskId):null,A=p.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${o(m?`${m.name} (#${m.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${p.scheduledTaskId}`)}</span>
        ${p.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${o(p.scheduledIssueKey)}</span>`:""}
        ${ya(m)}
      </div>
    `:"",N=p.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${h?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",H=Array.from(new Set([...p.sessionIds||[],...p.sessionId?[p.sessionId]:[]].filter(Boolean))),Z=H.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${H.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${H.map(I=>`<code>${o(I)}</code>`).join("\u3001")}</div>`:"",G=ga(a.stageSpans||[]),W=a.attachments||[],X=a.workspaceFiles||[],E=a.storageDirPath||"",V=!["Done","Cancelled"].includes(p.status)&&!p.isArchived,q=p.walkthroughDocPath?X.find(I=>I.relativePath.toLowerCase()===p.walkthroughDocPath.toLowerCase()):X.find(I=>I.role==="walkthrough"),te=p.planDocPath?X.find(I=>I.relativePath.toLowerCase()===p.planDocPath.toLowerCase()):X.find(I=>I.role==="plan"),D=p.requireWalkthrough||q?`
      <div class="section">
        <div class="wt-banner-card ${q?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${q?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${q?`${o(q.relativePath)} \xB7 ${(q.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${o(Ae(q.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${q?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${V?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${q?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",U=X.filter(I=>!I.isImage),ie=U.length>0?`
      <div class="ws-file-list">
        ${U.map(I=>{let ee=I.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':I.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':I.isMarkdown?'<span class="tag">MD</span>':I.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',je=I.sizeBytes<1024?`${I.sizeBytes} B`:`${(I.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${o(I.relativePath)}" data-ws-istext="${I.isText?"1":"0"}" title="${o(I.storagePath)}">
                ${ee}
                <span class="ws-file-path">${o(I.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${je}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${I.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${o(I.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${I.isText&&V?`<button type="button" class="btn btn-xs" data-ws-edit="${o(I.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${o(I.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${V?`<button type="button" class="btn btn-xs" data-ws-delete="${o(I.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",C=W.filter(I=>I.isImage),S=X.filter(I=>I.isImage&&!C.some(ee=>ee.id===I.attachmentId)),T=W.filter(I=>!I.isImage&&!X.some(ee=>ee.attachmentId===I.id)),Y=[...C,...T],le=Y.length>0?kn(Y,t,{canDelete:V}):"",ne=S.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${S.map(I=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${o(I.relativePath)}" title="${o(I.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${o(I.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(I.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${o(I.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${o(I.relativePath)}">\u2B07</button>
              ${V?`<button type="button" class="btn btn-xs" data-ws-delete="${o(I.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",fe=Math.max(X.length,W.length),we=fe===0?`<div class="text-muted" style="font-size:12px;">${V?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",ce=p.contextRefs||[],de=p.excludedScopes||[],be=p.changedFiles||[],Se=a.parentContext,Ce=!!Se?.sharedContextDocRelativePath||ce.length>0||de.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Se?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Se.parentTaskId}/${o(Se.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Se?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Se.parentTaskId} / ${o(Se.sharedContextDocRelativePath)}${Se.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Se.sharedContextTotalBytes/1024).toFixed(1)} KB${Se.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${ce.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${ce.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ce.map(I=>o(I)).join(`
`)}</div>`:""}
          ${de.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${de.map(I=>`<span class="tag">${o(I)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Be=be.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${be.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${be.map(I=>o(I)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${D}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${o(p.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${Ce}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${fe}\uFF09</h3>
        <div class="action-bar">
          ${te?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${V?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${E?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(E)}">\u{1F4C1} ${o(E)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${ie}
      <div id="detailTaskAttGallery">${le}</div>
      ${ne}
      ${we}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${L}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${g}</div>
        ${A}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${p.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":p.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${p.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${p.priority} \xB7 ${p.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${o(p.adapterName)} / <strong>${o(p.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${o(p.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${p.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${N}
        ${x}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${o(p.sessionTitle||"-")}${i?` [${o(i)}]`:""}${va(M)}<br/>
          ${M?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${o(Ae(M.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${o(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${Z}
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
        ${Be}
        ${p.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${o(p.lastError)}</div>`:""}
      </div>
    </div>
    ${G}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(a.messages||[]).some(I=>!I.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let De=document.getElementById("detailMsgList"),K=[];De.innerHTML=(a.messages||[]).length>0?a.messages.map(I=>{let ee=I.senderRole==="User"?"\u7528\u6237":I.fromTaskId?`\u5DE5\u5355 #${I.fromTaskId}`:I.senderRole,je=I.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':I.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',Oe=I.attachments||[];Oe.length>0&&K.push(...Oe);let tt=Oe.length>0?`<div class="msg-attachments">${kn(Oe,t,{canDelete:!1,compact:!0})}</div>`:"",c=I.content?`<div class="msg-body">${o(I.content)}</div>`:Oe.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${I.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${o(ee)}</strong> \xB7 <span class="tag">${o(zn[I.kind]||I.kind)}</span> ${je}</span>
              <span class="text-muted">${Ae(I.createdAtUtc)}</span>
            </div>
            ${c}
            ${tt}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',K.length>0&&kt(De,K,t);let _=new Map(s.allTasksById);for(let I of a.subtasks||[])_.set(I.id,I);let me=(a.subtasks||[]).filter(I=>!I.isArchived),pe=(a.subtasks||[]).filter(I=>I.isArchived),Ee=a.subtaskProgress||Xt(a.subtasks||[]),xe=en(Ee,"detail"),ye=I=>{if(I.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let ee=Qn(I,_),je=ee.hasInternalDeps&&ee.waveCount>1,Oe=new Map;for(let w of ee.nodes)Oe.set(w.waveIndex,(Oe.get(w.waveIndex)||0)+1);let tt=-1,c=[];ee.hasCycle&&c.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let w of ee.nodes){if(je&&w.waveIndex!==tt){tt=w.waveIndex;let ge=Oe.get(w.waveIndex)||1,Te=w.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${w.waveIndex+1} \u6279${ge>1?` \xB7 \u53EF\u5E76\u884C \xD7${ge}`:""}`;c.push(`<div class="wave-group-head"><span class="wave-pill">${o(Te)}</span></div>`)}let J=w.task,oe=[...w.inSiblingDeps.map(ge=>as(ge,_,!1)),...w.externalDeps.map(ge=>as(ge,_,!0))].join("");c.push(`
        <div class="subtask-row" data-jump-task="${J.id}">
          <span class="task-key task-key-sm">#${J.id}</span>
          <span class="status-badge st-${o(J.status)}">${o(He[J.status]||J.status)}</span>
          <span style="flex:1;min-width:120px;">${o(J.title)}</span>
          ${oe}
          ${J.mergedCommitHash?`<span class="tag tag-hash">${o(ut(J.mergedCommitHash))}</span>`:""}
          ${!J.mergedCommitHash&&J.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${o(ut(J.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return c.join("")},se=nn.has(p.id),z=pe.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${pe.length})</span>
        <span>${se?"\u25BE":"\u25B8"}</span>
      </button>
      ${se?`<div class="stack-sm">${ye(pe)}</div>`:""}
    `:"",he=a.prerequisites.length?a.prerequisites.map(I=>`
        <div class="subtask-row" data-jump-task="${I.taskId}">
          <span class="task-key task-key-sm">#${I.taskId}</span>
          <span class="status-badge st-${o(I.status)}">${o(He[I.status]||I.status)}</span>
          <span>${o(I.title)}</span>
          ${I.mergedCommitHash?`<span class="tag tag-hash">${o(ut(I.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Pe=a.dependents.length?a.dependents.map(I=>`<button type="button" class="link-chip" data-jump-task="${I.id}">#${I.id} ${o(I.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${me.length}${pe.length>0?` \xB7 \u5DF2\u5F52\u6863 ${pe.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${xe}
      <div class="stack-sm">${ye(me)}</div>
      ${z}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${he}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Pe}</div>
    </div>
  `;let Re=p.status!=="Done"&&p.status!=="Cancelled",Fe=document.getElementById("detailSlotCancel");Re&&!Fe.querySelector("#actCancel")?Fe.innerHTML=`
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
    `:Re||(Fe.innerHTML="");let Ke=a.events.slice().reverse().map(I=>`
    <div class="event-item">
      <div class="event-time">${Ae(I.createdAtUtc)} \xB7 ${o(I.kind)}</div>
      <div>${o(I.message)}</div>
      ${I.detail?`<pre class="event-detail">${o(I.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${Ke}</div>
    </div>
  `,fa(p,r,t,n,e,s)}function as(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let r=s.status==="Done",a=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",i=r?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${a}" data-dep-jump="${s.id}" title="${o(`#${s.id} [${He[s.status]||s.status}] ${s.title}`)}">${i} #${s.id}</span>`}function ga(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(i=>{let l=new Date(i.startedAtUtc).getTime(),d=i.endedAtUtc?new Date(i.endedAtUtc).getTime():t;return{span:i,sec:Math.max(.5,(d-l)/1e3)}}),s=n.reduce((i,l)=>i+l.sec,0)||1,r=n.map(({span:i,sec:l})=>{let d=l/s*100,h=yt[i.status]||"#64748b",f=`${He[i.status]||i.status}\uFF08\u7B2C${i.attempt}\u6B21\uFF09\uFF1A${Ne(l)}`;return`<div style="width:${d.toFixed(2)}%;background:${h};height:100%;" title="${o(f)}"></div>`}).join(""),a=n.map(({span:i,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${yt[i.status]||"#64748b"};margin-right:5px;"></i>${o(He[i.status]||i.status)} #${i.attempt}</span>
      <span class="text-muted">${Ae(i.startedAtUtc)} \u2192 ${i.endedAtUtc?Ae(i.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Ne(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Ne(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${a}</div>
    </div>
  `}function cs(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${o(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${o(s.shortHash)}</span>
          <span>${o(s.subject)}</span>
          <span class="text-muted">${o(s.author)} \xB7 ${Ae(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${o(e.branchName||"-")} vs ${o(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${o(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${o(e.diffStat)}</pre>`:""}
  `}function ha(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let F=document.getElementById("commitInspectArea");F.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let $=await t.inspectCommits(e);os.set(e,$),F.innerHTML=cs($)}catch($){F.innerHTML=`<div class="banner banner-err">${o($.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),a=document.getElementById("msgComposerWrap"),i=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),h=document.getElementById("msgAddFileBtn"),f=document.getElementById("msgAttImageInput"),v=document.getElementById("msgAttFileInput"),M=()=>Nt.get(e)||[],p=()=>{if(!i)return;let F=M();i.classList.toggle("hidden",F.length===0&&at===0);let $=at>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${at} \u4E2A\u9644\u4EF6...</span>`:"";i.innerHTML=Yt(F,t)+$,kt(i,F,t,{onRemovePending:async b=>{let O=M().filter(B=>B.id!==b.id);Nt.set(e,O),p(),await t.deleteAttachment(b.id).catch(()=>{})}})},R=async F=>{if(F.length!==0){at+=F.length,p();try{let $=M(),b=await Rt(F,t,{maxCount:10,currentCount:$.length});b.length>0&&(Nt.set(e,[...$,...b]),y(`\u5DF2\u9644\u52A0 ${b.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch($){y(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${$.message}`)}finally{at=Math.max(0,at-F.length),p()}}};p(),d&&f&&(d.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let F=f.files?Array.from(f.files):[];F.length>0&&R(F)}),h&&v&&(h.onclick=()=>{v.value="",v.click()},v.onchange=()=>{let F=v.files?Array.from(v.files):[];F.length>0&&R(F)}),a&&dt(a,F=>{R(F)}),l&&l.addEventListener("paste",F=>{let $=bt(F.clipboardData);$.length>0&&(F.preventDefault(),R($))}),r&&(r.onsubmit=F=>{F.preventDefault(),(async()=>{try{if(at>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let $=document.getElementById("msgKind").value,b=document.getElementById("msgContent"),O=b.value.trim(),B=M();if(!O&&B.length===0){y("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,O,$,B.map(Q=>Q.id)),b.value="",Nt.delete(e),p(),y(B.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${B.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch($){y(`\u53D1\u9001\u5931\u8D25\uFF1A${$.message}`)}})()})}function fa(e,t,n,s,r,a){let i=(m,A)=>{let N=document.getElementById(m);N&&(N.onclick=()=>{A().catch(H=>y(H.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,r.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),h=document.getElementById("detailTaskAttGallery"),f=r.detail.attachments||[];h&&f.length>0&&kt(h,f,n,{onDelete:async m=>{await n.deleteAttachment(m.id),y(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${m.fileName}`),await s.onRefresh()}});let M=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,p=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?p.find(m=>m.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):p.find(m=>m.role==="walkthrough"),F=e.planDocPath?p.find(m=>m.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):p.find(m=>m.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(m=>{m.onclick=()=>{let A=m.dataset.openTestLog;A&&s.onOpenTestLogFile(A)}});let $=document.getElementById("detailOpenTaskLogsBtn");$&&($.onclick=()=>s.onOpenTaskLogs(e.id));let b=document.getElementById("detailCopyStorageDirBtn");b&&r.detail.storageDirPath&&(b.onclick=()=>Ze(r.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let O=document.getElementById("detailReadWalkthroughBtn");O&&R&&(O.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let B=document.getElementById("detailEditWalkthroughBtn");B&&(B.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let Q=document.getElementById("detailReadPlanBtn");Q&&F&&(Q.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:F.relativePath,mode:"preview",readOnly:!M,onSaved:s.onRefresh}));let u=document.getElementById("detailReadParentContextBtn"),P=r.detail.parentContext;u&&P?.sharedContextDocRelativePath&&(u.onclick=()=>s.onOpenDocument({taskId:P.parentTaskId,taskTitle:P.parentTitle,relativePath:P.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let k=document.getElementById("detailNewDocBtn");if(k&&(k.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsOpen||"",N=m.dataset.wsIstext==="1";A&&(N?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!M,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,A).catch(H=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${H.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsPreview||"";A&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!M,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsEdit||"";A&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsOpenImg||"",N=p.find(H=>H.relativePath===A);!A||!N||n.getTaskFileUrl(e.id,A,N.mimeType).then(H=>{let Z={id:N.attachmentId||`file:${e.id}:${A}`,taskId:e.id,ownerKind:"Task",fileName:N.fileName,mimeType:N.mimeType,sizeBytes:N.sizeBytes,isImage:!0,storagePath:N.storagePath,relativePath:N.relativePath,createdAtUtc:N.updatedAtUtc,downloadUrl:H};Ht(Z,n,H)}).catch(H=>y(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${H.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsDownload||"";A&&n.downloadTaskFile(e.id,A).catch(N=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(m=>{m.onclick=()=>{let A=m.dataset.wsDelete||"";A&&n.deleteTaskFile(e.id,A).then(()=>(y(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${A}`),s.onRefresh())).catch(N=>y(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`))}})),M&&d){let m=async G=>{if(G.length!==0)try{let W=await Rt(G,n,{taskId:e.id,maxCount:50,currentCount:f.length});W.length>0&&(y(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${W.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(W){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${W.message}`)}};dt(d,G=>{m(G)});let A=document.getElementById("detailAddImgBtn"),N=document.getElementById("detailAddFileBtn"),H=document.getElementById("detailAttImgInput"),Z=document.getElementById("detailAttFileInput");A&&H&&(A.onclick=()=>{H.value="",H.click()},H.onchange=()=>{let G=H.files?Array.from(H.files):[];G.length>0&&m(G)}),N&&Z&&(N.onclick=()=>{Z.value="",Z.click()},Z.onchange=()=>{let G=Z.files?Array.from(Z.files):[];G.length>0&&m(G)})}let L=document.getElementById("actCreateSub");L&&(L.onclick=()=>s.onCreateSubtask(e.id));let g=document.getElementById("copySessionBtn");g&&(g.onclick=()=>Ze(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let x=document.getElementById("toggleArchivedSubsBtn");x&&(x.onclick=()=>{nn.has(e.id)?nn.delete(e.id):nn.add(e.id),ds(r,n,s,a,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(m=>{m.onclick=()=>s.onSelectTask(Number(m.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(m=>{m.onclick=A=>{A.stopPropagation(),s.onSelectTask(Number(m.dataset.depJump))}}),i("actPublish",async()=>{await n.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),i("actStartNow",async()=>{await n.startTaskNow(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),i("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),i("actSwitchNew",async()=>{await n.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),i("actApprove",async()=>{await n.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),i("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),i("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),i("actRetry",async()=>{await n.retryTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),i("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),i("actArchive",async()=>{let m=await n.archiveTask(e.id,!0,!1);y(m.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),i("actArchiveTree",async()=>{let m=await n.archiveTask(e.id,!0,!0);y(m.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),i("actUnarchive",async()=>{let m=await n.archiveTask(e.id,!1,!1);y(m.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),i("actUnarchiveTree",async()=>{let m=await n.archiveTask(e.id,!1,!0);y(m.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),i("actCancel",async()=>{let m=document.getElementById("cancelPolicy").value,A=document.getElementById("cancelCleanWt").checked,N=await n.cancelTask(e.id,m,A),H=Array.isArray(N?.cancelled)?N.cancelled.length:Array.isArray(N?.cancelledIds)?N.cancelledIds.length:1;y(H>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${H-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),i("actAckMsgs",async()=>{await n.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function va(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${o(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ya(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=Lt(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` \xB7 ${Ae(e.lastPrecheckAtUtc)}`:"",a=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${o(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function us(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let a=s.startsWith("/")?s.slice(1).split("/"):[...r,...s.split("/")],i=[];for(let l of a)if(!(!l||l===".")){if(l===".."){if(i.length===0)return null;i.pop();continue}i.push(l)}return i.length>0?i.join("/"):null}function ms(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function mt(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(a,i)=>{let l=n.length;return n.push(`<code>${o(i)}</code>`),`\0CODE${l}\0`}),r=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,i,l,d)=>{let h=r.length,f=us(t,l),v=o(i||""),M=d?` title="${o(d)}"`:"";return f?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${o(f)}" alt="${v}"${M} loading="lazy" />${v?`<span class="md-img-caption">${v}</span>`:""}</span>`):ms(l)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${o(l)}" alt="${v}"${M} loading="lazy" />${v?`<span class="md-img-caption">${v}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[\u56FE\u7247: ${v||o(l)}]</span>`),`\0MEDIA${h}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,i,l,d)=>{let h=r.length,f=o(i),v=d?` title="${o(d)}"`:"",M=us(t,l);return M?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${o(M)}"${v}>${f}</a>`):ms(l)?r.push(`<a href="${o(l)}" target="_blank" rel="noopener noreferrer"${v}>${f}</a>`):l.startsWith("#")?r.push(`<a href="${o(l)}"${v}>${f}</a>`):r.push(`<span class="md-file-ref"${v}>${f} <span class="text-faint mono">(${o(l)})</span></span>`),`\0MEDIA${h}\0`}),s=o(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(a,i)=>r[Number(i)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(a,i)=>n[Number(i)]||""),s}function Tn(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ps(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Tn(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function sn(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],a=0;for(;a<s.length;){let i=s[a];if(!i.trim()){a++;continue}let l=i.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let f=l[1],v=l[2]||"",M=[];for(a++;a<s.length&&!new RegExp(`^\\s*${f[0]}{${f.length},}\\s*$`).test(s[a]);)M.push(s[a]),a++;a<s.length&&a++;let p=v?`<div class="md-code-head"><span>${o(v)}</span></div>`:"";r.push(`<div class="md-code-block">${p}<pre><code>${o(M.join(`
`))}</code></pre></div>`);continue}let d=i.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let f=d[1].length;r.push(`<h${f}>${mt(d[2],n)}</h${f}>`),a++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(i)){r.push("<hr />"),a++;continue}if(/^\s*>\s?/.test(i)){let f=[];for(;a<s.length&&/^\s*>\s?/.test(s[a]);)f.push(s[a].replace(/^\s*>\s?/,"")),a++;let v=f[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(v){let M=v[1].toUpperCase(),p={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},R=[v[2],...f.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${M.toLowerCase()}"><div class="md-alert-title">${p[M]||M}</div><div class="md-alert-body">${sn(R,t)}</div></div>`)}else r.push(`<blockquote>${sn(f.join(`
`),t)}</blockquote>`);continue}if(i.includes("|")&&a+1<s.length&&ps(s[a+1])){let f=Tn(i);a+=2;let v=[];for(;a<s.length&&s[a].trim()&&s[a].includes("|");)v.push(Tn(s[a])),a++;let M=f.map(R=>`<th>${mt(R,n)}</th>`).join(""),p=v.map(R=>`<tr>${f.map((F,$)=>`<td>${mt(R[$]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${M}</tr></thead><tbody>${p}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(i)){let f=[];for(;a<s.length&&/^\s*[-*+]\s+/.test(s[a]);){let v=s[a].replace(/^\s*[-*+]\s+/,""),M=v.match(/^\[( |x|X)\]\s+(.*)$/);if(M){let p=M[1].toLowerCase()==="x";f.push(`<li class="md-task-item"><input type="checkbox" disabled ${p?"checked":""} /> <span>${mt(M[2],n)}</span></li>`)}else f.push(`<li>${mt(v,n)}</li>`);a++}r.push(`<ul>${f.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(i)){let f=[];for(;a<s.length&&/^\s*\d+\.\s+/.test(s[a]);){let v=s[a].replace(/^\s*\d+\.\s+/,"");f.push(`<li>${mt(v,n)}</li>`),a++}r.push(`<ol>${f.join("")}</ol>`);continue}let h=[];for(;a<s.length&&s[a].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[a])&&!/^#{1,6}\s+/.test(s[a])&&!/^\s*>\s?/.test(s[a])&&!/^\s*[-*+]\s+/.test(s[a])&&!/^\s*\d+\.\s+/.test(s[a])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[a])&&!(s[a].includes("|")&&a+1<s.length&&ps(s[a+1]));)h.push(s[a]),a++;r.push(`<p>${h.map(f=>mt(f,n)).join("<br/>")}</p>`)}return r.join(`
`)}var an=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,gs=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function hs(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),a=document.getElementById("docViewerFileSelect"),i=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),h=document.getElementById("docInsertImgBtn"),f=document.getElementById("docInsertImgInput"),v=document.getElementById("docMarkPlanCb"),M=document.getElementById("docMarkWtCb"),p=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),F=document.getElementById("docEditorPane"),$=document.getElementById("docEditorTextarea"),b=document.getElementById("docSaveBtn"),O=document.getElementById("docCopyPathBtn"),B=document.getElementById("docDownloadBtn"),Q=document.getElementById("closeDocViewerBtn"),u=0,P="",k=null,L="preview",g=!1,x=!1,m="",A="",N,H=()=>t.classList.contains("hidden")||g||L!=="edit"?!1:$.value!==A||r.value.trim()!==m,Z=async(D,U)=>{if(a)try{let C=((await e.listTaskFiles(D)).files||[]).filter(S=>S.isText||S.isMarkdown);if(a.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...C.map(S=>`<option value="${o(S.relativePath)}">${o(S.relativePath)}</option>`)].join(""),U&&C.some(S=>S.relativePath.toLowerCase()===U.toLowerCase())){let S=C.find(T=>T.relativePath.toLowerCase()===U.toLowerCase());a.value=S?.relativePath||""}else a.value=""}catch{a.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},G=(D,U)=>{D.querySelectorAll("img[data-md-rel-img]").forEach(ie=>{let C=ie.dataset.mdRelImg||"";C&&e.getTaskFileUrl(U,C).then(S=>{ie.src=S,ie.style.cursor="zoom-in",ie.onclick=()=>{let T={id:`file:${U}:${C}`,ownerKind:"Task",fileName:C.split("/").pop()||C,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:C,createdAtUtc:"",downloadUrl:S};Ht(T,e,S)}}).catch(()=>{ie.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${C}]`})}),D.querySelectorAll("a[data-md-rel-link]").forEach(ie=>{ie.onclick=C=>{C.preventDefault();let S=ie.dataset.mdRelLink||"";if(!S)return;let T=S.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(T)?q({taskId:U,taskTitle:P,relativePath:S,mode:"preview",readOnly:g,onSaved:N}):e.downloadTaskFile(U,S).catch(le=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${le.message}`))}})},W=()=>{let D=(r.value||k?.relativePath||"").trim(),U=$.value;!D||/\.(md|markdown)$/i.test(D)?(R.innerHTML=U.trim()?`<article class="md-body">${sn(U,{currentRelativePath:D})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',G(R,u)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${o(D)}</span></div><pre><code>${o(U)}</code></pre></div>`},X=()=>{let D=!g;l.classList.toggle("hidden",!D),b.classList.toggle("hidden",!D||L!=="edit"),d.classList.toggle("hidden",!D||L!=="edit"),h.classList.toggle("hidden",!D||L!=="edit"),p.classList.toggle("hidden",!D||L!=="edit"),i.classList.toggle("active",L==="preview"),l.classList.toggle("active",L==="edit"),r.readOnly=!D||!x&&L==="preview",L==="preview"?(R.classList.remove("hidden"),F.classList.add("hidden"),W()):(R.classList.add("hidden"),F.classList.remove("hidden"),$.focus())},E=D=>{let U=$.selectionStart??$.value.length,ie=$.selectionEnd??$.value.length,C=$.value.slice(0,U),S=$.value.slice(ie);$.value=`${C}${D}${S}`;let T=U+D.length;$.selectionStart=T,$.selectionEnd=T,$.focus()},j=async D=>{if(!u||g||D.length===0)return;let U=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let ie of D)try{let C=(ie.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),S=U?`${U}/assets/${C}`:`assets/${C}`,T=await e.uploadAttachment(ie,{taskId:u,relativePath:S,overwrite:!0}),Y=T.relativePath||S,le=U&&Y.startsWith(`${U}/`)?`./${Y.slice(U.length+1)}`:`./${Y}`,ne=T.isImage?`
![${T.fileName}](${le})
`:`
[${T.fileName}](${le})
`;E(ne),y(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${Y}`)}catch(C){y(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${C.message}`)}},V=async()=>{let D=r.value.trim();if(!D){y("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),r.focus();return}b.disabled=!0;try{let U=await e.writeTaskTextFile(u,D,{content:$.value,markAsPlan:v.checked,markAsWalkthrough:M.checked});k=U.file,x=!1,r.value=U.file.relativePath,m=U.file.relativePath,A=$.value,s.textContent=U.file.storagePath,y(`\u5DF2\u4FDD\u5B58 ${U.file.relativePath}`),Z(u,U.file.relativePath),N&&await N(),L="preview",X()}catch(U){y(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${U.message}`)}finally{b.disabled=!1}},q=async D=>{if(u=D.taskId,P=D.taskTitle,g=!!D.readOnly,N=D.onSaved,k=null,n.textContent=`\u5DE5\u5355 #${D.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${D.taskTitle}`,v.checked=!!D.defaultMarkAsPlan,M.checked=!!D.defaultMarkAsWalkthrough,Z(D.taskId,D.relativePath),D.relativePath){r.value=D.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Me("docViewerModal");try{let U=await e.readTaskTextFile(D.taskId,D.relativePath);k=U.file,x=!1,r.value=U.file.relativePath,s.textContent=U.file.storagePath,$.value=U.content,m=U.file.relativePath,A=U.content,v.checked=D.defaultMarkAsPlan||U.file.role==="plan",M.checked=D.defaultMarkAsWalkthrough||U.file.role==="walkthrough",L=g?"preview":D.mode||"preview"}catch(U){!g&&D.mode==="edit"?(x=!0,$.value=D.initialTemplate==="walkthrough"?an:D.initialTemplate==="plan"?gs:"",m=r.value.trim(),A=$.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",L="edit"):(R.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${o(U.message)}</div>`,L="preview")}}else x=!0,r.value=D.initialTemplate==="walkthrough"?"walkthrough.md":D.initialTemplate==="plan"?"plan.md":"docs/notes.md",$.value=D.initialTemplate==="walkthrough"?an:D.initialTemplate==="plan"?gs:`# \u6587\u6863\u6807\u9898

`,m=r.value.trim(),A=$.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",L=g?"preview":"edit",Me("docViewerModal");X()},te=()=>{ve("docViewerModal")};return Ie({id:"docViewerModal",onClose:te,hasUnsavedChanges:H,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),a&&(a.onchange=()=>{let D=a.value;if(!(!D||!u)){if(H()){y("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),a.value=k?.relativePath||"";return}q({taskId:u,taskTitle:P,relativePath:D,mode:"preview",readOnly:g,onSaved:N})}}),i.onclick=()=>{L="preview",X()},l.onclick=()=>{g||(L="edit",X())},d.onclick=()=>{$.value.trim()&&!$.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?E(`

${an}`):$.value.trim()||($.value=an),M.checked=!0,r.value.trim()||(r.value="walkthrough.md")},h.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let D=f.files?Array.from(f.files):[];D.length>0&&j(D)},dt($,D=>{j(D)}),$.addEventListener("paste",D=>{let U=bt(D.clipboardData);U.length>0&&(D.preventDefault(),j(U))}),$.addEventListener("keydown",D=>{(D.ctrlKey||D.metaKey)&&D.key.toLowerCase()==="s"&&(D.preventDefault(),!g&&L==="edit"&&V())}),b.onclick=()=>{V()},O.onclick=()=>{let D=k?.storagePath||r.value.trim();D&&Ze(D,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},B.onclick=()=>{let D=k?.relativePath||r.value.trim();!D||!u||e.downloadTaskFile(u,D).catch(U=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${U.message}`))},Q.onclick=te,{openDocument:q,close:te}}var fs=null;function vs(){fs===null&&(fs=window.setInterval(Tt,1e3))}function Tt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let r=Math.max(0,(e-s)/1e3),a=t.dataset.livePrefix||"",i=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let d=l/1e3,h=Math.max(0,d-r);r>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${a}${Ne(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ne(d)})${i}`):h>=2?(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(r)} \xB7 \u7EA6\u5269 ${Ne(h)}${i}`):(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(r)} \xB7 \u5373\u5C06\u5B8C\u6210${i}`)}else t.textContent=`${a}${Ne(r)}${i}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),a=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||a<=0)return;let i=new Date(n).getTime();if(!Number.isFinite(i))return;let l=Math.min(.95,Math.max(.08,(e-i)/s)),d=Math.min(97,Math.max(4,Math.round(r+a*l)));t.style.width=`${d}%`})}function ys(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),a=document.getElementById("logFilesPanel"),i=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),h=document.getElementById("logAutoRefreshCb"),f=document.getElementById("logRefreshLiveBtn"),v=document.getElementById("logLiveMeta"),M=document.getElementById("logLiveList"),p=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),F=document.getElementById("logTailLinesSelect"),$=document.getElementById("logRefreshFileBtn"),b=document.getElementById("logCopyPathBtn"),O=document.getElementById("logFileMeta"),B=document.getElementById("logFileContent"),Q=document.getElementById("closeLogViewerBtn"),u="live",P=null,k=[],L="",g=()=>{P!==null&&(window.clearInterval(P),P=null)},x=()=>{g(),!t.classList.contains("hidden")&&u==="live"&&h.checked&&(P=window.setInterval(()=>{N()},3e3))},m=E=>{u=E,n.classList.toggle("active",E==="live"),s.classList.toggle("active",E==="files"),r.classList.toggle("hidden",E!=="live"),a.classList.toggle("hidden",E!=="files"),x()},A=E=>{if(E.length===0){M.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let j=[...E].reverse();M.innerHTML=j.map(V=>{let q=(V.level||"Information").toLowerCase(),te=q==="error"||q==="critical"?"log-lvl-err":q==="warning"?"log-lvl-warn":q==="debug"||q==="trace"?"log-lvl-dbg":"log-lvl-inf",D=(V.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${te}">
          <div class="log-entry-head">
            <span class="mono text-faint">${o(Ae(V.timestampUtc))}</span>
            <span class="log-lvl-pill">${o(V.level)}</span>
            <span class="mono text-muted" title="${o(V.category)}">${o(D)}</span>
            ${V.taskId?`<span class="tag tag-parent">#${V.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${o(V.message)}</div>
          ${V.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${o(V.exception)}</pre></details>`:""}
        </div>
      `}).join("")},N=async()=>{try{let E=l.value.trim().replace(/^#/,""),j=E&&/^\d+$/.test(E)?Number(E):void 0,V=await e.queryLogs({level:i.value||void 0,search:d.value.trim()||void 0,taskId:j,limit:300});v.textContent=`\u5171 ${V.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${V.logsDirectory}`,A(V.entries||[])}catch(E){v.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${E.message}`}},H=async(E,j)=>{try{let V=p.value||"all",q=await e.listLogFiles(V);if(k=q.files||[],k.length===0){R.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',O.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${q.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${q.testLogsDirectory}`,B.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(R.innerHTML=k.map(te=>{let D=(te.sizeBytes/1024).toFixed(1),U=te.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ie=`${te.kind}::${te.fileName}`;return`<option value="${o(ie)}">${o(U)} ${o(te.fileName)} (${D} KB)</option>`}).join(""),E&&j){let te=`${E}::${j}`,D=k.find(U=>`${U.kind}::${U.fileName}`.toLowerCase()===te.toLowerCase());D&&(R.value=`${D.kind}::${D.fileName}`)}await Z()}catch(V){O.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${V.message}`}},Z=async()=>{let E=R.value;if(!E||!E.includes("::"))return;let[j,V]=E.split("::"),q=Number(F.value)||400;B.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let te=await e.readLogFileTail(j==="test"?"test":"server",V,q);L=te.file.fullPath,O.textContent=`${te.file.fullPath} \xB7 \u5171 ${te.totalLines} \u884C${te.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${q} \u884C\uFF09`:""}`,B.textContent=te.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",B.scrollTop=B.scrollHeight}catch(te){B.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${te.message}`}},G=async E=>{l.value=E?String(E):"",Me("logViewerModal"),m("live"),await N()},W=async(E,j)=>{p.value=E,Me("logViewerModal"),m("files"),await H(E,j)},X=()=>{g(),ve("logViewerModal")};return Ie({id:"logViewerModal",onClose:X}),n.onclick=()=>{m("live"),N()},s.onclick=()=>{m("files"),H()},i.onchange=()=>{N()},f.onclick=()=>{N()},h.onchange=x,d.addEventListener("keydown",E=>{E.key==="Enter"&&N()}),l.addEventListener("keydown",E=>{E.key==="Enter"&&N()}),p.onchange=()=>{H()},R.onchange=()=>{Z()},F.onchange=()=>{Z()},$.onclick=()=>{Z()},b.onclick=()=>{L?Ze(L,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):y("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},Q.onclick=X,{openLiveLogs:G,openLogFile:W,close:X}}function bs(e,t,n){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),a=document.getElementById("maintRefreshModelsBtn"),i=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),h=document.getElementById("maintModelId"),f=document.getElementById("maintModelName"),v=document.getElementById("maintModelDesc"),M=document.getElementById("maintWorktreeList"),p=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),F=document.getElementById("cleanDeleteBranches"),$=null,b=[],O=()=>{if(!$)return;let u=r.value||ze($),P=$.adapters?.find(L=>L.name===u);if(a){let L=!!P?.capabilities?.supportsDynamicModelSync;a.classList.toggle("hidden",!L)}let k=$.modelsByAdapter?.[u]||[];l.innerHTML=k.length>0?k.map(L=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${o(L.displayName)}</strong>
              <span class="tag mono">${o(L.modelId)}</span>
              <span class="tag">${o(L.source)}</span>
              ${L.description?`<span class="task-id">${o(L.description)}</span>`:""}
            </div>
            ${L.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${o(L.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(L=>{L.onclick=()=>{let g=L.dataset.delModel;(async()=>{try{await e.deleteModel(u,g),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${g}`),await t()}catch(x){y(`\u5220\u9664\u5931\u8D25\uFF1A${x.message}`)}})()}})},B=()=>{if(b.length===0){M.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}M.innerHTML=b.map((u,P)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${o(u.worktreePath)}</div>
          <div class="task-id">${o(u.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${o(u.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${P}">\u6E05\u7406</button>
      </div>
    `).join(""),M.querySelectorAll("[data-clean-idx]").forEach(u=>{u.onclick=()=>{let P=b[Number(u.dataset.cleanIdx)];P&&(async()=>{try{let k=await e.cleanupOrphanWorktrees([P.worktreePath],F.checked);y(`\u5DF2\u6E05\u7406 ${k.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await Q()}catch(k){y(`\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()}})},Q=async()=>{M.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{b=await e.listOrphanWorktrees(),B()}catch(u){M.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${o(u.message)}</div>`}};return Ie({id:"maintModal",onClose:()=>ve("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ve("maintModal"),r.onchange=O,a&&(a.onclick=()=>{let u=r.value||ze($);u&&(a.disabled=!0,a.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let P=await e.refreshAdapterModels(u);y(`\u5DF2\u5237\u65B0 ${u} \u6A21\u578B\u5217\u8868\uFF08${(P.models||[]).length} \u4E2A\uFF09`),await t()}catch(P){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${P.message}`)}finally{a.disabled=!1,a.textContent="\u5237\u65B0\u6A21\u578B"}})())}),i&&n&&(i.onclick=()=>{ve("maintModal"),n()}),p.onclick=()=>{Q()},R.onclick=()=>{(async()=>{try{let u=await e.cleanupOrphanWorktrees([],F.checked);y(`\u5171\u6E05\u7406 ${u.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await Q()}catch(u){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${u.message}`)}})()},d.addEventListener("submit",u=>{u.preventDefault(),(async()=>{try{let P=r.value||ze($);await e.saveModel(P,h.value.trim(),f.value.trim(),v.value.trim()),d.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(P){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${P.message}`)}})()}),{open(u){$=u;let P=ze(u);r.innerHTML=u.adapters.map(k=>`<option value="${o(k.name)}" ${k.name===P?"selected":""}>${o(k.displayName||k.name)}</option>`).join(""),O(),Me("maintModal"),Q()},refresh(u){$=u,s.classList.contains("hidden")||O()}}}var ba=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],ot=null,$t=!1,rt=null,wt=!1;function ka(e){let t=[...new Set(e)].sort((a,i)=>a-i),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],r={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(a=>t.includes(a)).map(a=>r[a]).join("\u3001")}function Ta(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function _e(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",a=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${r} \xB7 ${a}`);let i=ot&&e.presets.find(g=>g.id===ot)||null,l=rt&&e.rules.find(g=>g.id===rt)||null,d=e.presets.length>0?e.presets.map(g=>{let x=e.activePresetId===g.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${x?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${o(g.name)}</strong>
                ${x?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${g.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${o(g.description)}</div>`:""}
              <div class="card-meta">${Ta(g)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${o(g.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${o(g.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${o(g.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',h=new Map(e.presets.map(g=>[g.id,g])),f=e.rules.length>0?e.rules.map(g=>{let x=h.get(g.presetId),m=g.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":g.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${g.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${o(m)}</span>
                <span class="tag">${o(ka(g.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${o(x?x.name:g.presetId)}</strong>
                ${g.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${o(g.name||"")}${g.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Ae(g.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${o(g.id)}" data-next-enabled="${g.enabled?"0":"1"}">${g.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${o(g.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${o(g.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',v=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(g=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${g.triggerSource==="schedule"?"tag-branch":""}">${g.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${o(g.presetName)}</strong>
            <span class="text-muted"> \xB7 ${o(g.summary)}</span>
            ${g.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${o(g.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ae(g.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',M=i?.dispatchPaused===!0?"pause":i?.dispatchPaused===!1?"resume":"keep",p=$t?`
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
  `:"",R=l?.daysOfWeek||[1,2,3,4,5],F=wt?`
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
            ${e.presets.map(g=>`<option value="${o(g.id)}" ${l?.presetId===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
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
          ${ba.map(g=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${g.value}" ${R.includes(g.value)?"checked":""} />
              <span>${g.label}</span>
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
      ${f}
      ${F}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${v}
    </div>
  `;let $=n.querySelector("#perfPlanGlobalEnabled");$&&($.onchange=()=>{t.onSetEnabled($.checked).then(g=>{t.onShowToast(g.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),_e(g,t)}).catch(g=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${g.message}`))});let b=n.querySelector("#perfApplyTemplateBtn");b&&(b.onclick=async()=>{let g=e.presets.length>0||e.rules.length>0,x=!1;if(g){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;x=!1}try{let m=await t.onApplyTemplate(x);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),_e(m,t)}catch(m){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${m.message}`)}});let O=n.querySelector("#perfAddPresetBtn");O&&(O.onclick=()=>{ot=null,$t=!0,_e(e,t)});let B=n.querySelector("#perfCancelPresetFormBtn");B&&(B.onclick=()=>{ot=null,$t=!1,_e(e,t)});let Q=n.querySelector("#perfPresetForm");Q&&(Q.onsubmit=async g=>{g.preventDefault();let x=(n.querySelector("#perfPresetName")?.value||"").trim(),m=(n.querySelector("#perfPresetDesc")?.value||"").trim(),A=n.querySelector("#perfPresetDispatch")?.value||"keep",N=(n.querySelector("#perfPresetCpu")?.value||"").trim(),H=(n.querySelector("#perfPresetCores")?.value||"").trim(),Z=(n.querySelector("#perfPresetConc")?.value||"").trim(),G=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),W={id:ot||"",name:x,description:m,dispatchPaused:A==="pause"?!0:A==="resume"?!1:null,maxCpuPerformancePercent:N!==""?Number(N):null,testMaxCpuCores:H!==""?Number(H):null,maxConcurrency:Z!==""?Number(Z):null,maxConcurrentTestRuns:G!==""?Number(G):null};try{let X=await t.onSavePreset(W);ot=null,$t=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${x}\u300D`),_e(X,t)}catch(X){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${X.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(g=>{g.onclick=async()=>{let x=g.dataset.presetId||"";g.disabled=!0;try{let m=await t.onApplyPreset(x,!1);t.onShowToast(m.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${m.record.presetName}\u300D\uFF1A${m.record.summary}`:`\u9884\u8BBE\u300C${m.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${m.record.errorMessage||m.record.summary}`),_e(m.snapshot,t)}catch(m){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${m.message}`)}finally{g.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(g=>{g.onclick=()=>{ot=g.dataset.presetId||null,$t=!0,_e(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(g=>{g.onclick=async()=>{let x=g.dataset.presetId||"",m=e.presets.find(N=>N.id===x);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${m?.name||x}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let N=await t.onDeletePreset(x);ot===x&&(ot=null,$t=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),_e(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}});let u=n.querySelector("#perfAddRuleBtn");u&&(u.onclick=()=>{rt=null,wt=!0,_e(e,t)});let P=n.querySelector("#perfCancelRuleFormBtn");P&&(P.onclick=()=>{rt=null,wt=!1,_e(e,t)});let k=g=>{n.querySelectorAll(".perf-rule-day-cb").forEach(x=>{x.checked=g.includes(Number(x.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>k([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>k([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>k([0,6]));let L=n.querySelector("#perfRuleForm");L&&(L.onsubmit=async g=>{g.preventDefault();let x=(n.querySelector("#perfRuleTime")?.value||"").trim(),m=n.querySelector("#perfRulePreset")?.value||"",A=(n.querySelector("#perfRuleName")?.value||"").trim(),N=n.querySelector("#perfRuleNotify")?.checked??!0,H=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(Z=>Z.checked).map(Z=>Number(Z.value));try{let Z=await t.onSaveRule({id:rt||"",name:A,enabled:l?.enabled??!0,presetId:m,daysOfWeek:H,timeOfDay:x,notifyOnTrigger:N});rt=null,wt=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),_e(Z,t)}catch(Z){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${Z.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(g=>{g.onclick=async()=>{let x=g.dataset.ruleId||"",m=g.dataset.nextEnabled==="1";try{let A=await t.onToggleRule(x,m);t.onShowToast(m?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),_e(A,t)}catch(A){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${A.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(g=>{g.onclick=()=>{rt=g.dataset.ruleId||null,wt=!0,_e(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(g=>{g.onclick=async()=>{let x=g.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let A=await t.onDeleteRule(x);rt===x&&(rt=null,wt=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),_e(A,t)}catch(A){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${A.message}`)}}})}function ks(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((a,i)=>{let l=a.name===t?1:0,d=i.name===t?1:0;if(l!==d)return d-l;let h=a.isAvailable?1:0,f=i.isAvailable?1:0;return h!==f?f-h:a.name.localeCompare(i.name)}).map(a=>{let i=a.displayName?.trim()||a.name,l=!!(t&&a.name===t),d=!!a.capabilities?.supportsLiveProbe,h=!!a.capabilities?.supportsDynamicModelSync,f=!!a.capabilities?.supportsConnectionConfig,v=a.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${o(a.transportKind)}</span>`:"",M=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",p=d||h||f?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${o(a.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${o(i)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${h?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${o(a.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${o(i)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${f?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${o(i)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${a.isAvailable?"tag-hash":"tag-warn"}" title="${o(a.statusSummary)}">
              ${o(i)}: ${a.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${M}
            ${v}
          </div>
          ${p}
        </div>
        ${a.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${o(a.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Ts(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function $a(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function wa(e){return`pwsh -File "${e}"`}function xa(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function $s(e,t,n="auto"){let s=t.getBoundingClientRect(),r=window.innerWidth,a=window.innerHeight,i=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,d=e.offsetHeight||0,f=n==="left"||n==="auto"&&s.left+s.width/2<r/2?s.left:s.right-l,v=Math.max(i,r-l-i),M=Math.max(i,Math.min(f,v));e.style.left=`${Math.round(M)}px`,e.style.right="auto";let p=s.bottom+6,R=p;if(d>0&&p+d>a-i&&s.top-d-6>=i)R=s.top-d-6;else{let F=d>0?Math.min(d,a-i*2):Math.min(200,a-i*2),$=Math.max(i,a-F-i);R=Math.max(i,Math.min(p,$))}e.style.top=`${Math.round(R)}px`}function $n(e,t,n){let s=t.mergeQueue,r=t.testQueue,a=s?.active,i=s?.queued||[],l=r?.running||[],d=r?.queued||[],h=r?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,f=a?l.find(b=>b.taskId===a.taskId&&b.kind==="MergeVerify"):void 0,v=a?`<div class="queue-entry" data-pop-task="${a.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${a.taskId}</span> <strong>${o(a.taskTitle)}</strong></span>
         </div>
         ${tn(a,void 0,f)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',M=i.length>0?i.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${b.queuePosition}</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${o(b.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${b.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${b.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${b.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${We(b.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${b.priority}</span>
          </div>
        </div>
      `).join(""):"",p=l.length>0?l.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${b.taskId}</span> <strong>${o(b.taskTitle)}</strong></span>
          </div>
          ${Ft(b,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',R=d.length>0?d.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${b.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${o(b.taskTitle)}</span>
            <span class="test-progress-meta">${b.estimatedRemainingMs?`\u7EA6\u7B49 ~${We(b.estimatedRemainingMs)}`:o(b.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",F=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${h}</span>
    </div>
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(a?1:0)+i.length}</span>
        </div>
        ${v}
        ${M?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${i.length}\uFF09</div>${M}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${h} \xB7 \u961F ${d.length}</span>
        </div>
        ${p}
        ${R?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${d.length}\uFF09</div>${R}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(b=>{b.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(b.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&s?.mergeLockTaskId){let b=s.mergeLockTaskId;$.onclick=()=>{(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${b} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function on(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:a,testQueue:i}=t,l=t.hasActiveRepository!==!1&&!!r,d=r?.maxConcurrency??8,h=i?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,f=Math.max(1,r?.totalLogicalProcessors??16),v=r?.testMaxCpuCores??0,M=v>0&&v<f?`${v}/${f}`:`\u4E0D\u9650(${f})`,p=a.find(W=>W.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",F=$a(t),$=wa(F),b=xa(F),O=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",B=ks(a,O,R),Q=l&&r?`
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
          <span class="stepper-val">${h}</span>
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
    ${Q}
    ${Ma(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${O?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${o(O)}</span>`:""}
      </div>
      ${B}
      ${p?`
      <div id="resAntigravityForm" class="${R?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${o(b)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${o($)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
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
  `;let u=e.querySelector("#resDecConc");u&&(u.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let P=e.querySelector("#resIncConc");P&&(P.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let k=e.querySelector("#resDecTest");k&&(k.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,h-1))});let L=e.querySelector("#resIncTest");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,h+1))});let g=e.querySelector("#resDecCores");g&&(g.onclick=()=>{if(f<=1)return;let W=v<=0||v>=f?f-1:Math.max(1,v-1);n.onUpdateRuntime(void 0,void 0,void 0,W)});let x=e.querySelector("#resIncCores");x&&(x.onclick=()=>{if(v<=0||v>=f)return;let W=v+1>=f?0:v+1;n.onUpdateRuntime(void 0,void 0,void 0,W)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(W=>{W.onclick=()=>{let X=W.dataset.presetId||"";!X||!n.onApplyPerformancePreset||(W.disabled=!0,n.onApplyPerformancePreset(X).finally(()=>{W.disabled=!1}))}});let m=e.querySelector("#resProbeAntigravityBtn");m&&(m.onclick=()=>{n.onProbeAntigravity&&(m.disabled=!0,m.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{m.disabled=!1,m.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let A=e.querySelector("#resToggleConnectBtn"),N=e.querySelector("#resAntigravityForm");A&&N&&(A.onclick=()=>{let W=N.classList.contains("hidden");e.dataset.antigravityConnectOpen=W?"1":"0",N.classList.toggle("hidden",!W),A.textContent=W?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let H=e.querySelector("#resCopyChatPromptBtn");H&&(H.onclick=()=>{navigator.clipboard?.writeText(b).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${b}`)})});let Z=e.querySelector("#resCopySyncCmdBtn");Z&&(Z.onclick=()=>{navigator.clipboard?.writeText($).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${$}`)})});let G=e.querySelector("#resAgSubmitBtn");G&&(G.onclick=()=>{if(!n.onConnectAntigravity)return;let W=e.querySelector("#resAgAddress")?.value.trim()??"",X=e.querySelector("#resAgToken")?.value.trim()??"",E=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!W||!X){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}G.disabled=!0,G.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:W,csrfToken:X,projectId:E||void 0}).then(j=>{j?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{G.disabled=!1,G.textContent="\u8FDE\u63A5"})}),Ts(e,n)}function Ma(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",r=(t.presets||[]).slice(0,6).map(a=>`<button type="button" class="btn btn-xs ${t.activePresetId===a.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${o(a.id)}" title="${o(a.description||a.name)}">${o(a.name)}</button>`).join("");return`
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
  `}var Mt=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function rn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function qt(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],r=ze(e),a=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:r,i=e?.adapters?.find(f=>f.name.toLowerCase()===a.toLowerCase()),l=s?.model?.trim()||t,h=(e?.modelsByAdapter?.[a]||[]).find(f=>f.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:a,adapterDisplayName:i?.displayName||a,model:l,modelDisplayName:h?.displayName||l}}function ln(e,t,n,s){let r=(n.adapterName||"").trim().toLowerCase(),a=(n.model||"").trim().toLowerCase(),i=rn(a),l=Mt.map(h=>{let f=qt(t,h.key),v=f.isConfigured&&f.adapterName.toLowerCase()===r&&f.model.toLowerCase()===a,M=i===h.key&&(r==="auto"||r===""||!f.isConfigured),p=v||M,R=f.isConfigured?`${f.adapterDisplayName} \xB7 ${f.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",F=f.isConfigured?`${h.label} \u6863\u4F4D \u2192 ${f.adapterDisplayName} (${f.adapterName}) / ${f.modelDisplayName} (${f.model})`:`${h.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${h.badgeClass}${p?" is-active":""}${f.isConfigured?"":" is-unconfigured"}" data-tier-key="${h.key}" title="${o(F)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${o(h.label)}</span>
          ${p?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${o(R)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${re("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(h=>{h.onclick=()=>{let f=h.dataset.tierKey,v=qt(t,f);s.onSelectTier(f,v)}});let d=e.querySelector(".tier-config-link");d&&s.onOpenTierConfig&&(d.onclick=()=>s.onOpenTierConfig?.())}var Sa={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function Pa(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Ea(e){return Sa[e]||e||"\u6A21\u578B"}var xt=null;function et(e,t){let n=t.boardState,s=t.adapterName||"",r=t.value??"",a=!!t.allowEmpty,i=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,d=t.allowCustom!==!1,h=!!t.allowSaveCustom,f=t.placeholder||"\u9009\u62E9\u6A21\u578B...",v=!1,M=!1,p=!1,R=!1,F="",$=-1,b=null;e.classList.add("ms-host");let O=()=>s&&s!=="auto"&&s!=="tier"?s:ze(n),B=()=>{let E=O();return n?.adapters?.find(j=>j.name.toLowerCase()===E.toLowerCase())||null},Q=()=>{let E=O();if(!n?.modelsByAdapter)return[];let j=n.modelsByAdapter[E];if(j)return j;let V=Object.keys(n.modelsByAdapter).find(q=>q.toLowerCase()===E.toLowerCase());return V?n.modelsByAdapter[V]:[]},u=()=>{let E=[],j=new Set;if(l)for(let q of Mt){let te=qt(n,q.key),D=te.isConfigured?`\u2192 ${te.adapterDisplayName} / ${te.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${te.adapterDisplayName})`;E.push({group:"tier",value:q.key,displayName:`${q.label} \u6863\u4F4D`,subtitle:q.key,description:`${q.shortDesc} ${D}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:q.key}),j.add(q.key.toLowerCase())}let V=Q();for(let q of V){let te=q.modelId.toLowerCase();l&&j.has(te)||(j.add(te),E.push({group:Pa(q),value:q.modelId,displayName:q.displayName||q.modelId,subtitle:q.displayName&&q.displayName!==q.modelId?q.modelId:"",description:q.description||"",sourceLabel:Ea(q.source)}))}return E},P=E=>{if(!E)return null;let j=u(),V=j.find(q=>q.value.toLowerCase()===E.toLowerCase());if(V)return V;if(l){let q=rn(E);if(q)return j.find(te=>te.group==="tier"&&te.value===q)||null}return null},k=E=>E?P(E)!==null:a,L=()=>{t.onChange?.(r,{isCustom:v||!!r&&!k(r),saveCustom:M})},g=()=>{R&&(R=!1,F="",$=-1,b&&(b.remove(),b=null),document.removeEventListener("mousedown",x,!0),document.removeEventListener("keydown",m,!0),window.removeEventListener("resize",A),xt===g&&(xt=null),X())},x=E=>{let j=E.target;j&&(e.contains(j)||b?.contains(j)||g())},m=E=>{R&&E.key==="Escape"&&(E.preventDefault(),E.stopPropagation(),g())},A=()=>{if(!b)return;let E=e.querySelector(".ms-trigger");if(!E)return;let j=E.getBoundingClientRect(),V=Math.max(j.width,280),q=Math.min(V,window.innerWidth-20),te=Math.max(10,Math.min(j.left,window.innerWidth-q-10)),D=window.innerHeight-j.bottom-12,U=j.top-12,ie=D<220&&U>D,C=Math.max(160,Math.min(340,ie?U:D));b.style.width=`${q}px`,b.style.left=`${te}px`,ie?(b.style.top="auto",b.style.bottom=`${window.innerHeight-j.top+4}px`):(b.style.bottom="auto",b.style.top=`${j.bottom+4}px`);let S=b.querySelector(".ms-list");S&&(S.style.maxHeight=`${Math.max(120,C-92)}px`)},N=(E,j=!1)=>{r=E,v=j,j||(M=!1),g(),X(),L(),j&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},H=async()=>{let E=O();if(!(!E||p)){p=!0,X(),R&&G();try{let j=await t.transport.refreshAdapterModels(E);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[j.adapterName||E]:j.models||[]}),t.onModelsRefreshed?.(j.adapterName||E,j.models||[]),y(`\u5DF2\u5237\u65B0 ${E} \u6A21\u578B\u5217\u8868\uFF08${(j.models||[]).length} \u4E2A\uFF09`)}catch(j){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${j.message}`)}finally{p=!1,X(),R&&G()}}},Z=()=>{let E=F.trim().toLowerCase(),j=[];a&&(!E||i.toLowerCase().includes(E)||"\u9ED8\u8BA4".includes(E)||"\u7559\u7A7A".includes(E))&&j.push({type:"empty"});for(let V of u())(!E||V.displayName.toLowerCase().includes(E)||V.value.toLowerCase().includes(E)||V.description.toLowerCase().includes(E)||V.sourceLabel.toLowerCase().includes(E))&&j.push({type:"entry",entry:V});return j},G=()=>{if(!b)return;let E=b.querySelector(".ms-list");if(!E)return;let j=Z();if(j.length===0){E.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${o(F)}\u300D\u7684\u6A21\u578B${d?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let V={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},q=[],te=0,D=null;for(let U of j){if(U.type==="empty"){let Y=!v&&r==="",le=te===$;q.push(`
          <button type="button" class="ms-option${Y?" is-selected":""}${le?" is-highlighted":""}" data-ms-idx="${te}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${o(i)}</span>
            </div>
            ${Y?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),te++;continue}let{entry:ie}=U;ie.group!==D&&(D=ie.group,q.push(`<div class="ms-group-label">${o(V[ie.group])}</div>`));let C=!v&&r.toLowerCase()===ie.value.toLowerCase(),S=te===$,T=ie.tierKey?`<span class="ms-tier-tag tier-badge-${ie.tierKey}">${o(ie.tierKey.toUpperCase())}</span>`:"";q.push(`
        <button type="button" class="ms-option${C?" is-selected":""}${S?" is-highlighted":""}" data-ms-idx="${te}" data-ms-val="${o(ie.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${T}
              <span class="ms-option-name">${o(ie.displayName)}</span>
              ${ie.subtitle?`<span class="ms-option-id mono">${o(ie.subtitle)}</span>`:""}
              <span class="ms-option-source">${o(ie.sourceLabel)}</span>
            </div>
            ${ie.description?`<div class="ms-option-desc">${o(ie.description)}</div>`:""}
          </div>
          ${C?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),te++}E.innerHTML=q.join(""),E.querySelectorAll("[data-ms-val]").forEach(U=>{U.onclick=()=>{N(U.dataset.msVal??"",!1)}})},W=()=>{if(R){g();return}xt&&xt!==g&&xt(),xt=g,R=!0,F="",$=-1;let E=B(),j=!!E?.capabilities?.supportsDynamicModelSync,V=O();b=document.createElement("div"),b.className="ms-dropdown",b.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${o(E?.displayName||V||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${j?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${o(E?.displayName||V)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${re("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(b),G(),A(),X();let q=b.querySelector(".ms-search-input");q.oninput=()=>{F=q.value,$=0,G()},q.onkeydown=U=>{let ie=Z();if(U.key==="ArrowDown")U.preventDefault(),ie.length>0&&($=($+1)%ie.length,G(),b?.querySelector(`[data-ms-idx="${$}"]`)?.scrollIntoView({block:"nearest"}));else if(U.key==="ArrowUp")U.preventDefault(),ie.length>0&&($=$<=0?ie.length-1:$-1,G(),b?.querySelector(`[data-ms-idx="${$}"]`)?.scrollIntoView({block:"nearest"}));else if(U.key==="Enter"){U.preventDefault();let C=ie[$>=0?$:0];C?N(C.type==="empty"?"":C.entry.value,!1):d&&F.trim()&&N(F.trim(),!0)}};let te=b.querySelector(".ms-dropdown-refresh");te&&(te.onclick=()=>{H()});let D=b.querySelector(".ms-custom-trigger");D&&(D.onclick=()=>{let U=F.trim()||r;N(U,!0)}),window.setTimeout(()=>q.focus(),0),document.addEventListener("mousedown",x,!0),document.addEventListener("keydown",m,!0),window.addEventListener("resize",A)},X=()=>{let j=!!B()?.capabilities?.supportsDynamicModelSync,V=P(r),q="";v?q=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${o(r||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:r?V?q=`
        <span class="ms-trigger-text">
          ${V.tierKey?`<span class="ms-tier-tag tier-badge-${V.tierKey}">${o(V.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${o(V.displayName)}</span>
          ${V.subtitle?`<span class="ms-trigger-id mono">${o(V.subtitle)}</span>`:""}
        </span>
      `:q=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${o(r)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:q=`<span class="ms-trigger-text ms-trigger-placeholder">${o(a?i:f)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${R?" is-open":""}" aria-expanded="${R?"true":"false"}">
          ${q}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${j?`<button type="button" class="btn btn-sm ms-refresh-btn${p?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${p?"disabled":""}>${re("refresh",13)}</button>`:""}
      </div>
      ${d&&v?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${o(r)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${h?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${M?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let te=e.querySelector(".ms-trigger");te.onclick=()=>W();let D=e.querySelector(".ms-refresh-btn");D&&(D.onclick=()=>{H()});let U=e.querySelector(".ms-custom-input");U&&(U.oninput=()=>{r=U.value.trim(),L()});let ie=e.querySelector(".ms-save-custom-cb");ie&&(ie.onchange=()=>{M=ie.checked,L()});let C=e.querySelector(".ms-back-picker-btn");C&&(C.onclick=()=>{v=!1,M=!1,X(),W()})};return X(),{getValue:()=>r.trim(),isCustomValue:()=>v||!!r.trim()&&!k(r.trim()),shouldSaveCustom:()=>v&&M,setState(E){E.boardState!==void 0&&(n=E.boardState),E.adapterName!==void 0&&(s=E.adapterName),E.includeTierOptions!==void 0&&(l=E.includeTierOptions),E.allowEmpty!==void 0&&(a=E.allowEmpty),E.value!==void 0&&(r=E.value,v=!1,M=!1),X(),R&&G()},destroy(){g(),e.innerHTML=""}}}var ws=!1,ue=null;function Wt(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function dn(e){if(!ue)return;let t=ue.resolve;ue=null,ve("pathPickerModal"),t(e)}async function Ye(e){if(!ue)return;let t=Wt();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ue.transport.browseFileSystem({path:e,mode:ue.mode,includeHidden:ue.includeHidden});if(!ue)return;ue.lastResult=n,ue.currentPath=n.currentPath||"",ue.mode==="directory"&&(ue.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),xn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${o(n.message)}</div>`}}function xn(){if(!ue||!ue.lastResult)return;let e=Wt(),t=ue.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ue.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(a=>{let i=a.kind==="home"?"home":a.kind==="drive"?"hard-drive":a.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===a.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${o(a.fullPath)}" title="${o(a.fullPath)}">${re(i,12)}<span>${o(a.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(a=>{a.onclick=()=>{Ye(a.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${re("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((a,i,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${i===l.length-1?"is-active":""}" data-pp-crumb="${o(a.fullPath)}" title="${o(a.fullPath)}">${o(a.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(a=>{a.onclick=()=>{let i=a.dataset.ppCrumb||"";Ye(i==="__roots__"?"__roots__":i)}});let s=ue.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(a=>!s||a.name.toLowerCase().includes(s));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=r.map(a=>{let i=!!(ue?.selectedPath&&ue.selectedPath.toLowerCase()===a.fullPath.toLowerCase()),l=a.isDirectory?a.isGitRepository?"git-branch":"folder":"file-text",d=a.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",h=!a.isDirectory&&typeof a.sizeBytes=="number"?`<span class="text-faint mono">${a.sizeBytes<1024?`${a.sizeBytes} B`:`${(a.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",f=a.isDirectory||ue?.mode==="all"?`<button type="button" class="btn btn-xs ${i?"btn-primary":""}" data-pp-select="${o(a.fullPath)}">\u9009\u4E2D</button>`:"",v=a.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${i?"is-selected":""}" data-pp-row="${o(a.fullPath)}" data-pp-dir="${a.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${a.isGitRepository?"is-git":""}">${re(l,15)}</span>
              <span class="path-entry-name" title="${o(a.fullPath)}">${o(a.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${h}
              ${v}
              ${f}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(a=>{let i=a.dataset.ppRow||"",l=a.dataset.ppDir==="1";a.onclick=()=>{ue&&(l?Ye(i):(ue.selectedPath=i,wn(),xn()))},a.ondblclick=()=>{ue&&(!l||ue.mode==="directory")&&dn(i)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(a=>{a.onclick=i=>{i.stopPropagation(),ue&&(ue.selectedPath=a.dataset.ppSelect||"",wn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let d=(l.dataset.ppRow||"").toLowerCase()===ue?.selectedPath.toLowerCase();l.classList.toggle("is-selected",d)}))}})),wn()}function wn(){if(!ue)return;let e=Wt(),t=ue.selectedPath||ue.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Ia(){if(ws)return;ws=!0;let e=Wt();Ie({id:"pathPickerModal",onClose:()=>{if(ue){let n=ue.resolve;ue=null,n(null)}}}),e.closeBtn.onclick=()=>dn(null),e.cancelBtn.onclick=()=>dn(null),e.confirmBtn.onclick=()=>{let n=ue?.selectedPath||ue?.currentPath||"";n&&dn(n)},e.goBtn.onclick=()=>{Ye(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Ye(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ue?.lastResult&&Ye(ue.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Ye("__roots__")},e.refreshBtn.onclick=()=>{ue&&Ye(ue.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ue&&(ue.includeHidden=e.hiddenCb.checked,Ye(ue.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ue&&(ue.filterText=e.filterInput.value,xn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ue||!ue.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){y("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ue.transport.createDirectory(ue.currentPath,n);e.newFolderWrap.classList.add("hidden"),y(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await Ye(s.fullPath)}catch(s){y(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Ca(e,t={}){Ia(),ue&&(ue.resolve(null),ue=null);let n=Wt();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ue={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Me("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Ye(t.initialPath?.trim()||void 0)})}function Ut(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(s,e),s.appendChild(e));let a=document.createElement("button");a.type="button",a.className="btn btn-sm path-browse-btn",a.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",a.innerHTML=`${re("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,a.onclick=()=>{Ca(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(i=>{i&&(e.value=i,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(a)}function Ba(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function xs(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function Ms(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${o(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function cn(e,t,n){let s=t.repositories||[],r=t.activeRepositoryId||null,a=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(i=>{let l=!!(r&&i.id===r),d=i.exists?i.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':i.runningTaskCount>0||i.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${i.runningTaskCount}${i.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${i.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${i.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${o(i.id)}" title="${o(i.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${o(i.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${o(i.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${xs(i.vcsKind)}
              ${Ms(i)}
              ${(i.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${o(i.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
              ${i.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${d}
            </div>
          </div>
          <div class="repo-switcher-path mono">${o(i.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${re("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${a}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${re("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${re("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(i=>{i.onclick=()=>{let l=i.dataset.switchRepo||"";if(!l||l===r){e.classList.add("hidden");return}i.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Ss(e,t,n,s){let r=t.adapters||[],a=t.userConfig,i=a?.defaultAdapter||"auto",l=a?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${i==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${o(l)}\uFF09`:""}</option>`,...r.map($=>{let b=$.displayName||$.name,O=$.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${o($.name)}"${i===$.name?" selected":""}>${o(b)} (${O})</option>`})].join(""),h=r.map($=>`
    <span class="tag ${$.isAvailable?"tag-hash":""}" title="${o($.statusSummary)}">
      ${o($.displayName||$.name)}: ${$.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <h3>${re("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${re("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${re("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u6863\u4F4D\uFF08Harness\uFF09</span></h3>
          <div class="card-meta">${h||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
  `,Ut(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Ut(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let f=e.querySelector("#emptyAddRepoForm");f.onsubmit=$=>{$.preventDefault();let b=e.querySelector("#emptyAddRepoBtn"),O=e.querySelector("#emptyAddRepoPath").value.trim(),B=e.querySelector("#emptyAddRepoName").value.trim(),Q=e.querySelector("#emptyAddRepoBranch").value.trim(),u=e.querySelector("#emptyAddInitGit").checked;O&&(b.disabled=!0,b.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:O,name:B||void 0,baseBranch:Q||void 0,createDirectory:!1,initializeGit:u,createInitialCommit:!0,activate:!0}).then(async P=>{y(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{y(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let v=e.querySelector("#emptyCreateRepoForm");v.onsubmit=$=>{$.preventDefault();let b=e.querySelector("#emptyCreateRepoBtn"),O=e.querySelector("#emptyCreateRepoPath").value.trim(),B=e.querySelector("#emptyCreateRepoName").value.trim(),Q=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",u=e.querySelector("#emptyCreateInitCommit").checked;O&&(b.disabled=!0,b.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:O,name:B||void 0,baseBranch:Q,createDirectory:!0,initializeGit:!0,createInitialCommit:u,activate:!0}).then(async P=>{y(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${P.repository.name}`),await s.onRepositoryChanged()}).catch(P=>{y(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let M=e.querySelector("#emptyUserPrefForm"),p=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),F=et(R,{transport:n,boardState:t,adapterName:p.value,value:a?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});p.onchange=()=>{F.setState({adapterName:p.value})},M.onsubmit=$=>{$.preventDefault();let b=p.value,O=F.getValue();n.updateUserConfig({defaultAdapter:b,defaultModel:O}).then(async()=>{y("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(B=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${B.message}`)})}}function Ps(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),r=document.getElementById("repoMgrTabReposBtn"),a=document.getElementById("repoMgrTabUserBtn"),i="repos",l=null,d=[],h=null,f=null,v=[],M=()=>{for(let O of v)O.destroy();v=[]},p=()=>{M(),ve("repoManagerModal")};Ie({id:"repoManagerModal",onClose:p}),document.getElementById("closeRepoManagerBtn").onclick=p,r.onclick=()=>{i="repos",F()},a.onclick=()=>{i="user",F()};async function R(O){l=O;try{let B=await e.listRepositories();d=B.repositories||[],h=B.activeRepositoryId||null,f=B.userConfig||O?.userConfig||null}catch{d=O?.repositories||[],h=O?.activeRepositoryId||null,f=O?.userConfig||null}F()}function F(){r.classList.toggle("active",i==="repos"),a.classList.toggle("active",i==="user"),i==="repos"?$():b()}function $(){M();let O=d.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':d.map(u=>{let P=!!(h&&u.id===h);return`
          <div class="repo-mgr-row ${P?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${o(u.name)}</strong>
                <span class="tag">${o(u.baseBranch||"main")}</span>
                ${xs(u.vcsKind)}
                ${Ms(u)}
                ${P?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${u.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${u.loadError?`<span class="tag tag-warn" title="${o(u.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${u.activeTaskCount} \xB7 \u8FD0\u884C ${u.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${o(u.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${o(u.dataDirectory)}</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${o(u.id)}" ${u.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${o(u.id)}">
                    <option value="Agent"${(u.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${u.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${u.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${o(u.id)}">
                    <option value="EnforceWhenDeclared"${(u.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${u.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${u.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${u.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${o(u.id)}">
                    <option value="Auto"${(u.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${u.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${u.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${o(u.id)}" ${u.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${o(u.id)}" value="${o((u.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${o(u.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${P?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${o(u.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${o(u.id)}" data-mgr-name="${o(u.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${d.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${O}</div>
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
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(u=>{u.onchange=()=>{let P=u.dataset.mgrWtToggle||"";if(!P)return;let k=u.checked;u.disabled=!0,e.updateRepositorySettings(P,{requireWalkthrough:k}).then(async L=>{d=L.repositories||d,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${L.repository.name}\u300D${k?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(L=>{u.checked=!k,y(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-review-policy]").forEach(u=>{let P=u.dataset.mgrReviewPolicy||"",k=u.value;u.dataset.prev=k,u.onchange=()=>{if(!P)return;let L=u.value,g=u.dataset.prev||"Agent";u.disabled=!0,e.updateRepositorySettings(P,{reviewPolicy:L}).then(async x=>{d=x.repositories||d,u.dataset.prev=L,y(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(x=>{u.value=g,y(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-scope-mode]").forEach(u=>{let P=u.dataset.mgrScopeMode||"",k=u.value;u.dataset.prev=k,u.onchange=()=>{if(!P)return;let L=u.value,g=u.dataset.prev||"EnforceWhenDeclared";u.disabled=!0,e.updateRepositorySettings(P,{scopeEnforcement:L}).then(async x=>{d=x.repositories||d,u.dataset.prev=L,y(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(x=>{u.value=g,y(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-isolation-mode]").forEach(u=>{let P=u.dataset.mgrIsolationMode||"",k=u.value;u.dataset.prev=k,u.onchange=()=>{if(!P)return;let L=u.value,g=u.dataset.prev||"Auto";u.disabled=!0,e.updateRepositorySettings(P,{workspaceIsolationMode:L}).then(async x=>{d=x.repositories||d,u.dataset.prev=L,y(`\u5DF2\u5C06\u300C${x.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated(),await R(l)}).catch(x=>{u.value=g,y(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-self-expand]").forEach(u=>{u.onchange=()=>{let P=u.dataset.mgrSelfExpand||"";if(!P)return;let k=u.checked;u.disabled=!0,e.updateRepositorySettings(P,{allowAgentSelfExpandScope:k}).then(async L=>{d=L.repositories||d,y(`\u5DF2\u4E3A\u300C${L.repository.name}\u300D${k?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(L=>{u.checked=!k,y(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-save-scopes]").forEach(u=>{let P=u.dataset.mgrSaveScopes||"",k=s.querySelector(`[data-mgr-scopes-input="${CSS.escape(P)}"]`),L=()=>{if(!P||!k)return;let g=Ba(k.value);u.disabled=!0,u.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(P,{defaultAllowedScopes:g}).then(async x=>{d=x.repositories||d;let m=x.repository.defaultAllowedScopes||[];k.value=m.join(", "),y(m.length>0?`\u5DF2\u4FDD\u5B58\u300C${x.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${m.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${x.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(x=>{y(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{u.disabled=!1,u.textContent="\u4FDD\u5B58\u8303\u56F4"})};u.onclick=L,k&&(k.onkeydown=g=>{g.key==="Enter"&&(g.preventDefault(),L())})}),s.querySelectorAll("[data-mgr-switch]").forEach(u=>{u.onclick=()=>{let P=u.dataset.mgrSwitch||"";P&&(u.disabled=!0,e.switchRepository(P).then(async k=>{y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${k.repository.name}`),p(),await t.onRepositoryChanged()}).catch(k=>{y(`\u5207\u6362\u5931\u8D25\uFF1A${k.message}`),u.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(u=>{u.onclick=()=>{let P=u.dataset.mgrRemove||"",k=u.dataset.mgrName||P;P&&(async()=>{if(await Xe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${k}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(P,!1),y(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${k}`),await t.onRepositoryChanged(),await R(l)}catch(g){let x=g.message;if(x.includes("force=true")){if(!await Xe(`${x}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(P,!0),y(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${k}`),await t.onRepositoryChanged(),await R(l)}else y(`\u79FB\u9664\u5931\u8D25\uFF1A${x}`)}})()}});let B=s.querySelector("#mgrRepoPath");Ut(B,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let Q=s.querySelector("#mgrAddRepoForm");Q.onsubmit=u=>{u.preventDefault();let P=s.querySelector("#mgrAddRepoSubmitBtn"),k=s.querySelector("#mgrRepoPath").value.trim(),L=s.querySelector("#mgrRepoName").value.trim(),g=s.querySelector("#mgrRepoBranch").value.trim(),x=s.querySelector("#mgrVcsKind")?.value||"Auto",m=s.querySelector("#mgrIsolationMode")?.value||"Auto",A=s.querySelector("#mgrCreateDir").checked,N=s.querySelector("#mgrInitGit").checked||A&&(x==="Auto"||x==="Git"),H=s.querySelector("#mgrInitCommit").checked;k&&(P.disabled=!0,P.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:k,name:L||void 0,baseBranch:g||void 0,vcsKind:x,workspaceIsolationMode:m,createDirectory:A,initializeGit:N,createInitialCommit:H,activate:!0}).then(async Z=>{y(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${Z.repository.name}`),p(),await t.onRepositoryChanged()}).catch(Z=>{y(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${Z.message}`)}).finally(()=>{P.disabled=!1,P.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function b(){M();let O=f,B=l?.adapters||[],Q=O?.defaultAdapter||"auto",u=O?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",P=[`<option value="auto"${Q==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${u?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${o(u)}\uFF09`:""}</option>`,...B.map(H=>{let Z=H.displayName||H.name;return`<option value="${o(H.name)}"${Q===H.name?" selected":""}>${o(Z)}\uFF08${H.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),k=H=>[`<option value=""${!H||H==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${u?`\uFF08${o(u)}\uFF09`:""}</option>`,...B.map(Z=>{let G=Z.displayName||Z.name;return`<option value="${o(Z.name)}"${H.toLowerCase()===Z.name.toLowerCase()?" selected":""}>${o(G)}\uFF08${Z.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),L=Mt.map(H=>{let G=O?.modelTiers?.[H.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${H.badgeClass}">${o(H.label.toUpperCase())}</span>
              <strong>${o(H.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${o(H.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${H.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${H.key}">${k(G)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${H.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${o(O?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${o(O?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${re("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${L}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${P}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${o(O?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${o(O?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${O?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let g=s.querySelector("#ucDefaultAdapter"),x=et(s.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:g.value,value:O?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});v.push(x);let m={};for(let H of Mt){let Z=s.querySelector(`#ucTierAdapter_${H.key}`),G=s.querySelector(`#ucTierModelHost_${H.key}`),W=O?.modelTiers?.[H.key],X=Z.value||g.value||"auto",E=et(G,{transport:e,boardState:l,adapterName:X,value:W?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${H.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});v.push(E),m[H.key]={adapterSelect:Z,modelSelector:E},Z.onchange=()=>{let V=Z.value||g.value||"auto",q=V==="auto"?O?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":V,te=l?.modelsByAdapter?.[q]||[],D=E.getValue(),U=!D||te.some(ie=>ie.modelId.toLowerCase()===D.toLowerCase());E.setState({adapterName:V,value:U?D:te[0]?.modelId||""})};let j=s.querySelector(`[data-clear-tier="${H.key}"]`);j&&(j.onclick=()=>{Z.value="",E.setState({adapterName:g.value||"auto",value:""})})}g.onchange=()=>{x.setState({adapterName:g.value});for(let H of Mt){let Z=m[H.key];Z.adapterSelect.value||Z.modelSelector.setState({adapterName:g.value||"auto"})}};let A=s.querySelector("#ucDefaultWorktreeRoot");Ut(A,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let N=s.querySelector("#userConfigForm");N.onsubmit=H=>{H.preventDefault();let Z=s.querySelector("#ucSaveBtn"),G=g.value,W=x.getValue(),X=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),E=s.querySelector("#ucServerHost").value.trim(),j=Number(s.querySelector("#ucServerPort").value)||18490,V={pro:{adapterName:m.pro.adapterSelect.value,model:m.pro.modelSelector.getValue()},flash:{adapterName:m.flash.adapterSelect.value,model:m.flash.modelSelector.getValue()},lite:{adapterName:m.lite.adapterSelect.value,model:m.lite.modelSelector.getValue()}};Z.disabled=!0,e.updateUserConfig({defaultAdapter:G,defaultModel:W,modelTiers:V,defaultWorktreeRoot:X,serverHost:E,serverPort:j}).then(async q=>{f=q,l&&(l.userConfig=q),y("\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),b()}).catch(q=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${q.message}`)}).finally(()=>{Z.disabled=!1})}}return{open(O,B="repos"){i=B,Me("repoManagerModal"),R(O)},close:p}}function Es(e,t,n,s){let r=document.getElementById("scheduleModal"),a=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),h=document.getElementById("schKind"),f=document.getElementById("schIntervalWrap"),v=document.getElementById("schCronWrap"),M=document.getElementById("schIntervalMinutes"),p=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),F=document.getElementById("schPrecheckCommand"),$=document.getElementById("schPrecheckTimeout"),b=document.getElementById("schTitleTemplate"),O=document.getElementById("schDesc"),B=document.getElementById("schPriority"),Q=document.getElementById("schMode"),u=document.getElementById("schAutoMerge"),P=document.getElementById("schTierShortcutHost"),k=document.getElementById("schAdapter"),L=document.getElementById("schModelSelectorHost"),g=document.getElementById("schPreset"),x=document.getElementById("schTagPicker"),m=document.getElementById("schEnabled"),A=document.getElementById("schPublish"),N=null,H=null,Z=new Set,G=null,W=()=>{let C=h.value==="Cron";f.classList.toggle("hidden",C),v.classList.toggle("hidden",!C)},X=()=>{ln(P,N,{adapterName:k.value,model:G?.getValue()||""},{onSelectTier:(C,S)=>{if(k.value==="auto")E("auto",C);else if(S.isConfigured){let T=N?.adapters.find(Y=>Y.name.toLowerCase()===S.adapterName.toLowerCase());T&&(k.value=T.name),E(k.value,S.model)}else E(k.value,C),y(`${C.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);X()},onOpenTierConfig:s})},E=(C,S)=>{if(!N)return;let T=C==="auto",Y=T?ze(N):C,le=N.modelsByAdapter?.[Y]||[],ne=S??(T?"flash":N.config.defaultModel||le[0]?.modelId||"pro");G?G.setState({boardState:N,adapterName:C,value:ne,includeTierOptions:T}):G=et(L,{transport:e,boardState:N,adapterName:C,value:ne,allowEmpty:!1,includeTierOptions:T,allowCustom:!0,onChange:()=>X()}),X()},j=(C,S,T)=>{if(!N)return;let Y=ze(N),le=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${o(Y)}\uFF09</option>`,...N.adapters.map(ce=>`<option value="${o(ce.name)}">${o(ce.displayName||ce.name)} (${ce.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];C&&C!=="auto"&&!N.adapters.some(ce=>ce.name===C)&&le.push(`<option value="${o(C)}">${o(C)}</option>`),k.innerHTML=le.join("");let ne=C||Y;k.value=ne,E(ne,S);let fe=[...new Set(["default",...N.config.verifyPresets||[],"skip"])];g.innerHTML=fe.map(ce=>`<option value="${o(ce)}">${ce==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ce==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(ce)}</option>`).join(""),g.value=T||"default";let we=st(N.snapshot.tags||[]);if(we.length===0){x.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}x.innerHTML=we.map(({tag:ce,depth:de})=>`
      <label class="picker-row" style="padding-left:${de*14+4}px;">
        <input type="checkbox" data-sch-tag="${ce.id}" ${Z.has(ce.id)?"checked":""} />
        <span class="color-dot" style="background:${o(ce.color)};"></span>
        <span class="picker-text">${o(ce.name)}</span>
      </label>
    `).join(""),x.querySelectorAll("[data-sch-tag]").forEach(ce=>{ce.onchange=()=>{let de=Number(ce.dataset.schTag);ce.checked?Z.add(de):Z.delete(de)}})},V=()=>{H=null,Z=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),h.value="Interval",M.value="60",p.value="0 9 * * *",R.value="",F.value="",$.value="120",B.value="50",Q.value="AutoImplement",u.value=N?.config.autoMergeByDefault===!1?"false":"true",m.checked=!0,A.checked=!0,W(),j()},q=C=>{H=C.id,Z=new Set(C.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${C.id}\uFF1A${C.name}`,d.value=C.name,h.value=C.scheduleKind,M.value=String(C.intervalMinutes||60),p.value=C.cronExpression||"0 9 * * *",R.value="",F.value=C.precheckCommand||"",$.value=String(C.precheckTimeoutSeconds||120),b.value=C.taskTitleTemplate,O.value=C.taskDescription||"",B.value=String(C.priority),Q.value=C.executionMode,u.value=C.autoMerge?"true":"false",m.checked=C.enabled,A.checked=C.publishImmediately,W(),j(C.adapterName,C.model,C.verifyPreset)},te=C=>{if(C.scheduleKind==="Cron")return`Cron: ${C.cronExpression||"-"}`;let S=C.intervalMinutes;return S%1440===0?`\u6BCF ${S/1440} \u5929`:S%60===0?`\u6BCF ${S/60} \u5C0F\u65F6`:`\u6BCF ${S} \u5206\u949F`},D=C=>{let S=!!(C.precheckCommand&&C.precheckCommand.trim()),T=C.lastPrecheckOutcome&&C.lastPrecheckOutcome!=="None";if(!S&&!T&&(C.healthySkipCount||0)<=0)return"";let Y=Lt(C.lastPrecheckOutcome),le=`${C.precheckTimeoutSeconds||120}s`,ne=C.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${o(Ae(C.lastPrecheckAtUtc))}</span>`:"",fe=S?`<div class="schedule-precheck-cmd" title="${o(C.precheckCommand)}">\u547D\u4EE4 (${le})\uFF1A${o(C.precheckCommand)}</div>`:"",we=C.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${o(C.lastPrecheckSummary)}">${o(C.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${Y.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${Y.tagClass}">${o(Y.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${C.healthySkipCount||0} \u6B21</span>
          </span>
          ${ne}
        </div>
        ${fe}
        ${we}
      </div>
    `},U=()=>{if(!N)return;let C=N.snapshot.scheduledTasks||[];if(C.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}a.innerHTML=C.map(T=>{let Y=T.lastTaskStatus?He[T.lastTaskStatus]||T.lastTaskStatus:"\u5DF2\u79FB\u9664",le=!!(T.lastTaskId&&T.lastTaskStatus&&!["Done","Cancelled"].includes(T.lastTaskStatus)),ne=!!(T.precheckCommand&&T.precheckCommand.trim()),fe=Lt(T.lastPrecheckOutcome),we=T.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${T.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${T.lastTaskId} [${o(Y)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',ce=D(T),de=T.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${o(T.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${T.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${T.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${T.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${T.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",be=ne||T.lastPrecheckOutcome&&T.lastPrecheckOutcome!=="None"?`<span class="tag ${fe.tagClass}">${o(fe.label)}</span>`:"",Se=ne||(T.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${T.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${T.hasOverlapWarning||T.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${o(T.name)}</strong>
              <span class="tag ${T.enabled?"tag-hash":""}">${T.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${o(te(T))}</span>
              ${be}
              ${!ne&&le?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${T.id} \xB7 \u5EFA\u5355 ${T.triggerCount} \u6B21${Se}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${o(T.taskTitleTemplate)} \xB7 ${o(T.model)} \xB7 P${T.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${T.enabled?o(Ae(T.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${T.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${o(Ae(T.lastTriggeredAtUtc))}`:""}
          </div>
          ${ce}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${we}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${T.id}" data-next-enabled="${T.enabled?"false":"true"}">${T.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${T.id}">${ne?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${T.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${T.id}">\u5220\u9664</button>
            </div>
          </div>
          ${de}
        </div>
      `}).join("");let S=new Map(C.map(T=>[T.id,T]));a.querySelectorAll("[data-jump-sch-task]").forEach(T=>{T.onclick=()=>{ve("scheduleModal"),n(Number(T.dataset.jumpSchTask))}}),a.querySelectorAll("[data-toggle-sch]").forEach(T=>{T.onclick=()=>{let Y=Number(T.dataset.toggleSch),le=T.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(Y,le),y(le?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(ne){y(`\u5207\u6362\u5931\u8D25\uFF1A${ne.message}`)}})()}}),a.querySelectorAll("[data-trigger-sch]").forEach(T=>{T.onclick=()=>{let Y=Number(T.dataset.triggerSch),le=T.textContent||"\u7ACB\u5373\u89E6\u53D1";T.disabled=!0,T.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let ne=await e.triggerScheduleNow(Y);y(ne.message||(ne.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(ne){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${ne.message}`)}finally{T.disabled=!1,T.textContent=le}})()}}),a.querySelectorAll("[data-clear-sch-warn]").forEach(T=>{T.onclick=()=>{let Y=Number(T.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(Y),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(le){y(`\u6D88\u9664\u5931\u8D25\uFF1A${le.message}`)}})()}}),a.querySelectorAll("[data-edit-sch]").forEach(T=>{T.onclick=()=>{let Y=S.get(Number(T.dataset.editSch));Y&&q(Y)}}),a.querySelectorAll("[data-del-sch]").forEach(T=>{T.onclick=()=>{let Y=Number(T.dataset.delSch);(async()=>{try{await e.deleteSchedule(Y),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),H===Y&&V(),await t()}catch(le){y(`\u5220\u9664\u5931\u8D25\uFF1A${le.message}`)}})()}})};h.onchange=W,k.onchange=()=>{let C=k.value,S=G?.getValue()||"",T=C==="auto"?ze(N):C,Y=N?.modelsByAdapter?.[T]||[],le=C==="auto"||Y.some(ne=>ne.modelId.toLowerCase()===S.toLowerCase());E(C,le?S:Y[0]?.modelId||S)},R.onchange=()=>{R.value&&(p.value=R.value)};let ie=()=>{G?.destroy(),G=null,ve("scheduleModal")};return Ie({id:"scheduleModal",onClose:ie}),document.getElementById("closeScheduleModalBtn").onclick=ie,document.getElementById("resetScheduleFormBtn").onclick=()=>V(),i.addEventListener("submit",C=>{C.preventDefault(),(async()=>{try{let S=F.value.trim(),T=Number($.value),Y=Number.isFinite(T)&&$.value.trim()!==""?Math.round(T):120,le={name:d.value.trim(),enabled:m.checked,scheduleKind:h.value,intervalMinutes:Number(M.value)||60,cronExpression:h.value==="Cron"?p.value.trim():null,taskTitleTemplate:b.value.trim(),taskDescription:O.value.trim(),priority:Number(B.value)||50,executionMode:Q.value,autoMerge:u.value==="true",adapterName:k.value,model:G?.getValue()||"pro",verifyPreset:g.value,tagIds:[...Z],publishImmediately:A.checked,precheckCommand:S||null,clearPrecheckCommand:H!==null&&!S,precheckTimeoutSeconds:Y};H!==null?(await e.updateSchedule(H,le),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(le),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),V(),await t()}catch(S){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${S.message}`)}})()}),{open(C){N=C,V(),U(),Me("scheduleModal",{focusSelector:"#schName"})},refresh(C){N=C,r.classList.contains("hidden")||(G?.setState({boardState:C}),X(),U())}}}var pt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Is(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],r=n[2],a=n[3];return`#${s}${s}${r}${r}${a}${a}`.toLowerCase()}return t}function Cs(e,t={}){let n=Is(t.initialColor||pt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${o(n)};"></span>
          <input type="color" class="color-native-input" value="${o(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${re("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${o(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${pt.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="\u9009\u62E9\u989C\u8272 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),a=e.querySelector(".color-hex-input"),i=Array.from(e.querySelectorAll("[data-preset-color]")),l=(d,h)=>{n=Is(d,n),s.value=n,a.value=n,r.style.background=n;for(let f of i)f.classList.toggle("is-active",(f.dataset.presetColor||"").toLowerCase()===n);h&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),a.addEventListener("input",()=>{let d=a.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&l(d,!0)}),a.addEventListener("blur",()=>{l(a.value,!0)});for(let d of i)d.onclick=()=>{l(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>l(d,!1)}}function Bs(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),a=document.getElementById("tagFormTitle"),i=document.getElementById("tagName"),l=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),h=document.getElementById("tagDesc"),f=document.getElementById("tagDefaultModelHost"),v=document.getElementById("tagDefaultPreset"),M=document.getElementById("tagDefaultWalkthrough"),p=document.getElementById("tagPromptHint"),R=document.getElementById("tagSortOrder"),F=document.getElementById("tagDeletePolicy"),$=Cs(d,{initialColor:pt[0]}),b=null,O=null,B=null,Q=(g,x="")=>{if(!b)return;let m=st(b.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...m.filter(H=>H.tag.id!==g).map(H=>`<option value="${H.tag.id}">${"\u3000".repeat(H.depth)}${o(H.tag.name)}</option>`)].join("");let A=ze(b);B?B.setState({boardState:b,adapterName:A,value:x,includeTierOptions:!0}):B=et(f,{transport:e,boardState:b,adapterName:A,value:x,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let N=[...new Set(["default",...b.config.verifyPresets||[],"skip"])];v.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...N.map(H=>`<option value="${o(H)}">${H==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":H==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(H)}</option>`)].join("")},u=(g=null)=>{O=null,a.textContent=g?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${g}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),$.setValue(pt[0]),R.value="0",M.value="",Q(null,""),l.value=g?String(g):""},P=g=>{O=g.id,a.textContent=`\u7F16\u8F91\u6807\u7B7E #${g.id}\uFF1A${g.name}`,Q(g.id,g.defaultModel||""),i.value=g.name,l.value=g.parentId?String(g.parentId):"",$.setValue(g.color||pt[0]),h.value=g.description||"",v.value=g.defaultVerifyPreset||"",M.value=g.defaultRequireWalkthrough===!0?"true":g.defaultRequireWalkthrough===!1?"false":"",p.value=g.promptHint||"",R.value=String(g.sortOrder||0)},k=()=>{if(!b)return;let g=st(b.snapshot.tags||[]);if(g.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=g.map(({tag:m,depth:A})=>`
      <div class="tag-tree-row" style="padding-left:${A*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${o(m.color)};"></span>
          <strong>${o(m.name)}</strong>
          ${m.defaultModel?`<span class="tag">${o(m.defaultModel)}</span>`:""}
          ${m.defaultVerifyPreset?`<span class="tag">${o(m.defaultVerifyPreset)}</span>`:""}
          ${m.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':m.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${m.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${m.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${m.id}">\u5220</button>
        </div>
      </div>
    `).join("");let x=new Map((b.snapshot.tags||[]).map(m=>[m.id,m]));s.querySelectorAll("[data-add-child]").forEach(m=>{m.onclick=()=>u(Number(m.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(m=>{m.onclick=()=>{let A=x.get(Number(m.dataset.editTag));A&&P(A)}}),s.querySelectorAll("[data-del-tag]").forEach(m=>{m.onclick=()=>{let A=Number(m.dataset.delTag);(async()=>{try{await e.deleteTag(A,F.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),O===A&&u(),await t()}catch(N){y(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}})()}})},L=()=>{B?.destroy(),B=null,ve("tagModal")};return Ie({id:"tagModal",onClose:L}),document.getElementById("closeTagModalBtn").onclick=L,document.getElementById("resetTagFormBtn").onclick=()=>u(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let g=await e.seedDefaultTags();y(g.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${g.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(g){y(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${g.message}`)}})()},r.addEventListener("submit",g=>{g.preventDefault(),(async()=>{try{let x=l.value?Number(l.value):null,m={name:i.value.trim(),color:$.getValue()||pt[0],description:h.value.trim(),sortOrder:Number(R.value)||0},A=B?.getValue()||"";O!==null?(x!==null?m.parentId=x:m.clearParentId=!0,A?m.defaultModel=A:m.clearDefaultModel=!0,v.value?m.defaultVerifyPreset=v.value:m.clearDefaultVerifyPreset=!0,M.value==="true"?m.defaultRequireWalkthrough=!0:M.value==="false"?m.defaultRequireWalkthrough=!1:m.clearDefaultRequireWalkthrough=!0,p.value.trim()?m.promptHint=p.value.trim():m.clearPromptHint=!0,await e.updateTag(O,m),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(x!==null&&(m.parentId=x),A&&(m.defaultModel=A),v.value&&(m.defaultVerifyPreset=v.value),M.value==="true"?m.defaultRequireWalkthrough=!0:M.value==="false"&&(m.defaultRequireWalkthrough=!1),p.value.trim()&&(m.promptHint=p.value.trim()),await e.createTag(m),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),u(),await t()}catch(x){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${x.message}`)}})()}),{open(g){b=g,u(),k(),Me("tagModal",{focusSelector:"#tagName"})},refresh(g){b=g,n.classList.contains("hidden")||(B?.setState({boardState:g}),k())}}}function Ls(e,t,n){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),a=document.getElementById("taskForm"),i=document.getElementById("inTitle"),l=document.getElementById("inDesc"),d=document.getElementById("inPriority"),h=document.getElementById("inMode"),f=document.getElementById("inAutoMerge"),v=document.getElementById("inParentTask"),M=document.getElementById("taskTierShortcutHost"),p=document.getElementById("inAdapter"),R=document.getElementById("inModelSelectorHost"),F=document.getElementById("inPreset"),$=document.getElementById("inRequireWalkthrough"),b=document.getElementById("publishFieldWrap"),O=document.getElementById("inPublish"),B=document.getElementById("tagPicker"),Q=document.getElementById("depSearchInput"),u=document.getElementById("depShowDone"),P=document.getElementById("depSelectedChips"),k=document.getElementById("depPicker"),L=document.getElementById("submitTaskBtn"),g=document.getElementById("taskAddImgBtn"),x=document.getElementById("taskAddFileBtn"),m=document.getElementById("taskAttImageInput"),A=document.getElementById("taskAttFileInput"),N=document.getElementById("taskAttDropZone"),H=document.getElementById("taskAttEmptyHint"),Z=document.getElementById("taskAttList"),G=null,W=null,X=new Set,E=new Set,j=[],V=new Set,q=0,te=!1,D=!1,U=!1,ie="",C=null;$.onchange=()=>{U=!0};let S=()=>{ln(M,G,{adapterName:p.value,model:C?.getValue()||""},{onSelectTier:(K,_)=>{if(te=!0,_.isConfigured){if(G?.adapters?.some(me=>me.name.toLowerCase()===_.adapterName.toLowerCase())){let me=G.adapters.find(pe=>pe.name.toLowerCase()===_.adapterName.toLowerCase()).name;p.value=me}fe(p.value,_.model)}else fe(p.value,K),y(`${K.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);S()},onOpenTierConfig:n?()=>{n()}:void 0})},T=()=>JSON.stringify({title:i.value,desc:l.value,priority:d.value,mode:h.value,autoMerge:f.value,parent:v.value,adapter:p.value,model:C?.getValue()||"",preset:F.value,walkthrough:$.checked,publish:O.checked,deps:[...X].sort((K,_)=>K-_),tags:[...E].sort((K,_)=>K-_),attIds:j.map(K=>K.id)}),Y=()=>s.classList.contains("hidden")?!1:q>0||V.size>0?!0:T()!==ie,le=()=>{H.classList.toggle("hidden",j.length>0||q>0);let K=q>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${q} \u4E2A\u9644\u4EF6...</span>`:"";Z.innerHTML=Yt(j,e)+K,kt(Z,j,e,{onRemovePending:async _=>{j=j.filter(me=>me.id!==_.id),le(),V.has(_.id)&&(V.delete(_.id),await e.deleteAttachment(_.id).catch(()=>{}))}})},ne=async K=>{if(K.length!==0){q+=K.length,le();try{let _=await Rt(K,e,{maxCount:50,currentCount:j.length});for(let me of _)j.push(me),V.add(me.id);_.length>0&&y(`\u5DF2\u6DFB\u52A0 ${_.length} \u4E2A\u9644\u4EF6`)}catch(_){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${_.message}`)}finally{q=Math.max(0,q-K.length),le()}}};g.onclick=()=>{m.value="",m.click()},x.onclick=()=>{A.value="",A.click()},m.onchange=()=>{let K=m.files?Array.from(m.files):[];K.length>0&&ne(K)},A.onchange=()=>{let K=A.files?Array.from(A.files):[];K.length>0&&ne(K)},dt(N,K=>{ne(K)}),dt(l,K=>{ne(K)}),l.addEventListener("paste",K=>{let _=bt(K.clipboardData);_.length>0&&(K.preventDefault(),ne(_))});let fe=(K,_)=>{if(!G)return;let me=G.modelsByAdapter?.[K]||[],pe=_||me[0]?.modelId||"";C?C.setState({boardState:G,adapterName:K,value:pe}):C=et(R,{transport:e,boardState:G,adapterName:K,value:pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{te=!0,S()}}),S()},we=()=>{if(!G)return;let K=st(G.snapshot.tags||[]);if(K.length===0){B.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}B.innerHTML=K.map(({tag:_,depth:me})=>{let pe=E.has(_.id)?"checked":"",Ee=[_.defaultModel?`\u6A21\u578B:${_.defaultModel}`:"",_.defaultVerifyPreset?`\u9A8C\u8BC1:${_.defaultVerifyPreset}`:"",_.defaultRequireWalkthrough===!0?"\u9700WT":_.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${me*14+4}px;">
          <input type="checkbox" value="${_.id}" ${pe} />
          <span class="color-dot" style="background:${o(_.color)};"></span>
          <span>${o(_.name)}</span>
          ${Ee?`<span class="task-id">(${o(Ee)})</span>`:""}
        </label>
      `}).join(""),B.querySelectorAll('input[type="checkbox"]').forEach(_=>{_.onchange=()=>{let me=Number(_.value);_.checked?E.add(me):E.delete(me),!W&&G&&ce(G.snapshot.tags)}})},ce=K=>{let _=new Map(K.map(xe=>[xe.id,xe])),me=null,pe=null,Ee=null;for(let xe of E){let ye=xe,se=new Set;for(;ye&&!se.has(ye);){se.add(ye);let z=_.get(ye);if(!z)break;!me&&z.defaultModel&&(me=z.defaultModel),!pe&&z.defaultVerifyPreset&&(pe=z.defaultVerifyPreset),Ee===null&&typeof z.defaultRequireWalkthrough=="boolean"&&(Ee=z.defaultRequireWalkthrough),ye=z.parentId}}if(!te&&me){let xe=rn(me);if(xe&&G){let ye=qt(G,xe);if(ye.isConfigured){let se=G.adapters.find(z=>z.name.toLowerCase()===ye.adapterName.toLowerCase());se&&(p.value=se.name),fe(p.value,ye.model)}else fe(p.value,me)}else fe(p.value,me)}if(!D&&pe&&(F.value=pe),!U){let xe=!!v.value;$.checked=xe?!1:Ee!==null?Ee:!!G?.config?.requireWalkthroughByDefault}},de=()=>{if(!G)return;let K=G.snapshot.tasks,_=new Map((G.snapshot.tags||[]).map(se=>[se.id,se])),me=new Map(K.map(se=>[se.id,se])),pe=Q.value.trim().toLowerCase(),Ee=u.checked,xe=W?.id??-1;X.size===0?P.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(P.innerHTML=[...X].map(se=>{let z=me.get(se),he=z?`#${z.id} ${z.title}`:`#${se}`;return`<span class="chip">#${se} ${o(z?z.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${se}" title="${o(he)}">\xD7</button></span>`}).join(""),P.querySelectorAll("[data-remove-dep]").forEach(se=>{se.onclick=()=>{X.delete(Number(se.dataset.removeDep)),de()}}));let ye=K.filter(se=>!se.isArchived&&se.id!==xe&&se.status!=="Cancelled").filter(se=>Ee||se.status!=="Done"||X.has(se.id)).filter(se=>{if(!pe)return!0;let z=pe.startsWith("#")?pe.slice(1):pe,he=(se.tagIds||[]).map(Pe=>_.get(Pe)?.name||"").join(" ").toLowerCase();return String(se.id).includes(z)||se.title.toLowerCase().includes(pe)||(He[se.status]||se.status).toLowerCase().includes(pe)||he.includes(pe)}).sort((se,z)=>{let he=se.status==="Done"?1:0,Pe=z.status==="Done"?1:0;return he!==Pe?he-Pe:z.id-se.id});k.innerHTML=ye.length>0?ye.slice(0,80).map(se=>{let z=X.has(se.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${se.id}" ${z} />
              <span class="status-badge st-${o(se.status)}">${o(He[se.status]||se.status)}</span>
              <span class="task-key task-key-sm">#${se.id}</span>
              <span class="picker-text">${o(se.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',k.querySelectorAll('input[type="checkbox"]').forEach(se=>{se.onchange=()=>{let z=Number(se.value);se.checked?X.add(z):X.delete(z),de()}})};p.onchange=()=>{te=!0;let K=p.value,_=C?.getValue()||"",me=G?.modelsByAdapter?.[K]||[],pe=me.some(Ee=>Ee.modelId.toLowerCase()===_.toLowerCase());fe(K,pe?_:me[0]?.modelId||_)},F.onchange=()=>{D=!0},v.onchange=()=>{!W&&G&&ce(G.snapshot.tags)},Q.oninput=de,u.onchange=de;let be=(K,_,me,pe,Ee,xe)=>{G=K,p.innerHTML=K.adapters.map(z=>`<option value="${o(z.name)}">${o(z.displayName||z.name)} (${z.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),p.value=pe;let ye=[...new Set(["default",...K.config.verifyPresets||[],"skip"])];F.innerHTML=ye.map(z=>`<option value="${o(z)}">${z==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":z==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(z)}</option>`).join(""),F.value=ye.includes(xe)?xe:"default";let se=K.snapshot.tasks.filter(z=>!z.isArchived&&z.id!==_&&z.status!=="Cancelled");v.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...se.map(z=>`<option value="${z.id}">#${z.id} [${o(He[z.status]||z.status)}] ${o(z.title)}</option>`)].join(""),v.value=me?String(me):"",fe(pe,Ee),Q.value="",u.checked=!1,we(),de()},Se=(K,_=null)=>{W=null,te=!1,D=!1,U=!1,X=new Set,E=new Set,j=[],V=new Set,q=0,r.textContent=_?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${_}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",L.textContent="\u521B\u5EFA\u5DE5\u5355",b.classList.remove("hidden"),a.reset(),d.value="50",h.value="AutoImplement",f.value=K.config.autoMergeByDefault?"true":"false",$.checked=_?!1:!!K.config.requireWalkthroughByDefault,O.checked=!0,be(K,null,_,ze(K),K.config.defaultModel||"pro","default"),le(),ie=T(),Me("taskModal",{focusSelector:"#inTitle"})},Ge=(K,_,me)=>{if(W=_,te=!0,D=!0,U=!0,X=new Set(_.dependencyIds||[]),E=new Set(_.tagIds||[]),j=me?[...me]:[],V=new Set,q=0,r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${_.id}`,L.textContent="\u4FDD\u5B58\u4FEE\u6539",b.classList.add("hidden"),i.value=_.title,l.value=_.description,d.value=String(_.priority),h.value=_.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",f.value=_.autoMerge?"true":"false",$.checked=!!_.requireWalkthrough,be(K,_.id,_.parentTaskId??null,_.adapterName,_.model,_.verifyPreset),le(),ie=T(),Me("taskModal",{focusSelector:"#inTitle"}),!me){let pe=_.id;e.getTask(pe).then(Ee=>{if(W?.id===pe&&Ee.detail.attachments){let xe=j.filter(ye=>V.has(ye.id));j=[...Ee.detail.attachments,...xe],le(),ie=T()}}).catch(()=>{})}},Ce=()=>{let K=[...V];V.clear();for(let _ of K)e.deleteAttachment(_).catch(()=>{})},Be=()=>{Ce(),C?.destroy(),C=null,ve("taskModal"),W=null,j=[]};return Ie({id:"taskModal",onClose:Be,hasUnsavedChanges:Y,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Be,document.getElementById("cancelTaskModalBtn").onclick=Be,a.addEventListener("submit",K=>{K.preventDefault(),(async()=>{try{let _=p.value,me=C?.getValue()||"",pe=!!C?.isCustomValue(),Ee=!!C?.shouldSaveCustom();if(!me){y("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(pe&&Ee&&await e.saveModel(_,me,me,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),q>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let xe=v.value,ye=xe?Number(xe):void 0,se=j.map(he=>he.id),z={title:i.value.trim(),description:l.value.trim(),priority:Number(d.value),executionMode:h.value,autoMerge:f.value==="true",requireWalkthrough:$.checked,adapterName:_,model:me,verifyPreset:F.value,dependencyIds:[...X],tagIds:[...E],attachmentIds:se};if(W)ye?z.parentTaskId=ye:z.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(W.status)||delete z.dependencyIds,await e.updateTask(W.id,z),V.clear(),y(`\u5DE5\u5355 #${W.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{ye&&(z.parentTaskId=ye),z.publishImmediately=O.checked;let he=await e.createTask(z);V.clear(),y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${he.id}`)}Be(),await t()}catch(_){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${_.message}`)}})()}),{openCreate:Se,openEdit:Ge,refresh:K=>{G=K,s.classList.contains("hidden")||(C?.setState({boardState:K}),S())},close:Be}}var Hs="agentboard.theme",Mn=new Set,ct=La(),As=null,Rs=!1;function La(){try{let e=window.localStorage.getItem(Hs);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Aa(e){try{window.localStorage.setItem(Hs,e)}catch{}}function Ds(){return ct}function Pn(){return ct==="light"||ct==="dark"?ct:As||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Sn(){let e=Pn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=ct,t.style.colorScheme=e;for(let n of Mn)n(e,ct);return e}function Fs(){if(!Rs&&(Rs=!0,Sn(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{ct==="system"&&Sn()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ns(e){return ct=e,Aa(e),Sn()}function Os(e){return Mn.add(e),()=>Mn.delete(e)}function En(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Ra=new Set(["Draft","Blocked","Queued"]),Ha=new Set(["Planning","Running","Waiting","MergeQueued"]),Da=new Set(["Done","Cancelled"]),qs=8,Ve=null;function jt(e){Ve&&Ve.container===e&&(e.removeEventListener("scroll",Ve.onScroll),e.removeEventListener("click",Ve.onClick),e.removeEventListener("keydown",Ve.onKeyDown),Ve.resizeObserver&&Ve.resizeObserver.disconnect(),Ve.scrollRafId!==null&&window.cancelAnimationFrame(Ve.scrollRafId),Ve.measureRafId!==null&&window.cancelAnimationFrame(Ve.measureRafId),Ve=null),delete e.dataset.vboardMounted}function Vs(e,t){let n=Ve;if(!n||n.container!==e)return;let s=n.items.findIndex(a=>a.kind==="section-head"&&a.section===t);if(s<0)return;let r=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function zs(e,t,n,s){let{snapshot:r,mergeQueue:a}=t,i=new Map(r.tags.map(W=>[W.id,W])),l=new Map;for(let W of r.scheduledTasks||[])if(W.hasOverlapWarning&&W.lastTaskId){let X=l.get(W.lastTaskId)||[];X.push(W),l.set(W.lastTaskId,X)}let d=new Set(r.staleSessionTaskIds||[]),h=r.sessionActivities||{},f=r.unreadMessageCounts||{},v=Va(r.tasks,r.subtaskProgressByTaskId),M=Yn(t.testQueue),p=Xn(a),R=a?.active??null,F=new Map(r.tasks.map(W=>[W.id,W])),$=r.statusEnteredAtUtcByTaskId||{},b={boardState:t,taskById:F,tagById:i,blockingSchedulesByTaskId:l,staleSet:d,sessionActivities:h,unreadCounts:f,subtaskProgressMap:v,testRunByTaskMap:M,mergeEntryByTaskMap:p,activeMerge:R,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds},O=r.tasks.filter(W=>!W.isArchived&&(W.status==="Failed"||W.status==="PlanReady")).sort((W,X)=>{let E=Us(W,$),j=Us(X,$);return E-j||W.id-X.id}),B=r.tasks.filter(W=>!W.isArchived&&W.status!=="Failed"&&W.status!=="PlanReady"),Q=js(B),u=_s(Q),P=B.filter(W=>Ra.has(W.status)).length,k=B.filter(W=>Ha.has(W.status)).length,L=B.filter(W=>Da.has(W.status)).length,g=B.filter(W=>W.status==="Done").map(W=>W.id),x=r.tasks.filter(W=>!!W.isArchived),m=n.archivedSectionExpanded?x.length:r.archivedTaskCount??x.length,A=n.archivedSectionExpanded?js(x):[],N=_s(A),H=Fa(e,b,s),Z=e.clientWidth||window.innerWidth||1024;H.lastContainerWidth>0&&Math.abs(Z-H.lastContainerWidth)>12&&H.measuredHeights.clear(),H.lastContainerWidth=Z,H.ctx=b,H.callbacks=s,H.mainParentIds=u,H.archivedParentIds=N,H.doneIds=g;let G=Na({attentionTasks:O,mainTasksCount:B.length,mainForest:Q,mainParentIds:u,notStartedCount:P,inProgressCount:k,completedCount:L,doneIds:g,archivedCountDisplay:m,archivedForest:A,archivedParentIds:N,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,containerWidth:Z});H.items=G,Cn(H),un(H,!0)}function Fa(e,t,n){if(Ve&&Ve.container===e&&e.dataset.vboardMounted==="1")return Ve;jt(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),a={container:e,spacerEl:s,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{a.scrollRafId===null&&(a.scrollRafId=window.requestAnimationFrame(()=>{a.scrollRafId=null,un(a,!1)}))},onClick:i=>Ua(i,a),onKeyDown:i=>ja(i,a)};return e.addEventListener("scroll",a.onScroll,{passive:!0}),e.addEventListener("click",a.onClick),e.addEventListener("keydown",a.onKeyDown),typeof ResizeObserver<"u"&&(a.resizeObserver=new ResizeObserver(()=>{let i=e.clientWidth||0;i>0&&Math.abs(i-a.lastContainerWidth)>12?(a.lastContainerWidth=i,a.measuredHeights.clear(),Cn(a),un(a,!0)):un(a,!1)}),a.resizeObserver.observe(e)),Ve=a,a}function Na(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:r,mainParentIds:a,notStartedCount:i,inProgressCount:l,completedCount:d,doneIds:h,archivedCountDisplay:f,archivedForest:v,archivedParentIds:M,archivedExpanded:p,collapsedTaskIds:R,containerWidth:F}=e,$=n.filter(B=>B.status==="Failed").length,b=n.filter(B=>B.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${$>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${$}</span>`:""}
          ${b>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${b}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${re("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((B,Q)=>{t.push({kind:"task-row",key:`task:att:${B.id}`,section:"attention",task:B,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:Q===n.length-1,estimatedHeight:In(B,F)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${re("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${re("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${h.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${re("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${h.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let O=Ws(r,R);if(O.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):O.forEach((B,Q)=>{t.push({kind:"task-row",key:`task:main:${B.node.task.id}`,section:"main",task:B.node.task,depth:B.depth,hasChildren:B.hasChildren,isExpanded:B.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:B.node.parentInSameSection,isLastInSection:Q===O.length-1,estimatedHeight:In(B.node.task,F)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:p?48:44,isSolo:!p,hasItems:p&&v.length>0,isCollapsed:!p,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${p?"true":"false"}">
        <div class="board-section-title-group">
          <span class="section-collapse-caret">${re(p?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${f}</span>
          <span class="text-faint">${p?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${p&&M.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${re("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${re("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),p){let B=Ws(v,R);B.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):B.forEach((Q,u)=>{t.push({kind:"task-row",key:`task:arch:${Q.node.task.id}`,section:"archived",task:Q.node.task,depth:Q.depth,hasChildren:Q.hasChildren,isExpanded:Q.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:Q.node.parentInSameSection,isLastInSection:u===B.length-1,estimatedHeight:In(Q.node.task,F)})})}return t}function In(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Cn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],r=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Oa(e,t,n){if(n<=0)return 0;let s=0,r=n-1;for(;s<r;){let a=s+r+1>>1;e[a]<=t?s=a:r=a-1}return s}function un(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),a=s+r,i=Oa(e.offsets,s,n),l=i;for(;l<n-1&&e.offsets[l+1]<a;)l++;let d=Math.max(0,i-qs),h=Math.min(n-1,l+qs);if(!t&&d===e.lastRenderStart&&h===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=h;let f=[];for(let M=d;M<=h;M++)f.push(Wa(e.items[M],e.ctx));let v=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(v)}px, 0)`,e.windowEl.innerHTML=f.join(""),Tt(),qa(e,d)}function qa(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,r=!1;for(let l=0;l<n.length;l++){let d=n[l],h=d.dataset.vkey;if(!h)continue;let f=d.offsetHeight;if(f>0){let v=e.measuredHeights.get(h);(v===void 0||Math.abs(v-f)>=1)&&(e.measuredHeights.set(h,f),r=!0)}}if(!r)return;Cn(e);let a=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(a)}px, 0)`;let i=a-s;e.container.scrollTop>0&&Math.abs(i)>=1&&Math.abs(i)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+i))})}function Wa(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${o(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",h=e.hasItems?"is-has-items":"is-empty",f=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${h} ${f} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let r=_a(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),a=`vsec-${e.section}`,i=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${a} ${i}" data-vkey="${o(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Ua(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-toggle-tree]");if(s){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(s.dataset.toggleTree));return}let r=n.closest(".card-force-wake");if(r){e.stopPropagation(),t.callbacks.onForceWake(Number(r.dataset.taskId));return}let a=n.closest(".card-archive-btn");if(a){e.stopPropagation(),t.callbacks.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true");return}let i=n.closest(".card-approve-btn");if(i){e.stopPropagation(),t.callbacks.onApprovePlan(Number(i.dataset.taskId));return}let l=n.closest(".card-retry-btn");if(l){e.stopPropagation(),t.callbacks.onRetryTask(Number(l.dataset.taskId));return}let d=n.closest(".card-start-now-btn");if(d){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(d.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let f=[...t.doneIds];if(f.length===0)return;(async()=>await Xe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${f.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(f))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let h=n.closest(".task-row-card");h&&h.dataset.taskId&&t.callbacks.onSelectTask(Number(h.dataset.taskId))}function ja(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Ws(e,t){let n=[],s=(r,a)=>{for(let i of r){let l=i.children.length>0,d=!t.has(i.task.id);n.push({node:i,depth:a,hasChildren:l,isExpanded:d}),l&&d&&s(i.children,a+1)}};return s(e,0),n}function Us(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function js(e){let t=new Map(e.map(d=>[d.id,d])),n=new Map,s=[];for(let d of e)if(d.parentTaskId&&t.has(d.parentTaskId)&&d.parentTaskId!==d.id){let h=n.get(d.parentTaskId)||[];h.push(d),n.set(d.parentTaskId,h)}else s.push(d);s.sort((d,h)=>d.id-h.id);for(let d of n.values())d.sort((h,f)=>h.id-f.id);let r=new Set,a=(d,h)=>{r.add(d.id);let f=n.get(d.id)||[],v=[];for(let M of f)r.has(M.id)||v.push(a(M,!0));return{task:d,children:v,parentInSameSection:h}},i=s.map(d=>a(d,!1)),l=e.filter(d=>!r.has(d.id)).sort((d,h)=>d.id-h.id);for(let d of l)r.has(d.id)||i.push(a(d,!1));return i}function _s(e){let t=[],n=s=>{for(let r of s)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function _a(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],r=t.staleSet.has(e.id),a=t.sessionActivities[String(e.id)],i=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,h=t.testRunByTaskMap.get(e.id),f=`card-st-${e.status}`,v=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",M=s.length>0?"card-schedule-warn":"",p=e.isArchived?"card-is-archived":"",R="";n.isTreeSection&&(n.hasChildren?R=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${re(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:R='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let F="";e.status==="Failed"&&e.lastError?F=`<div class="row-excerpt row-excerpt-err" title="${o(e.lastError)}">${o(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(F=`<div class="row-excerpt row-excerpt-warn" title="${o(e.planSummary)}">${o(e.planSummary)}</div>`);let $=[];if(n.showEnteredWait){let P=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,k=Math.max(0,(Date.now()-new Date(P).getTime())/1e3);$.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${re("clock",12)}
        <span data-live-since="${o(P)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${o(Ne(k))}</span>
      </span>
    `)}if(e.status==="Waiting"){let P=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(k=>`#${k}`).join(","):"\u4FE1\u7BB1";$.push(`
      <span class="telemetry-pill is-wait" title="${o(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${re("clock",12)}
        <span>\u7B49 ${o(P)} \xB7 ${o(Zt(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let b=en(t.subtaskProgressMap.get(e.id),"row");if(b&&$.push(b),e.status==="MergeQueued"){let P=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,k=t.mergeEntryByTaskMap.get(e.id),L=tn(P,k,h);L&&$.push(`<div class="row-progress-slot">${L}</div>`)}else{let P=Ft(h,e.status,!0);P&&$.push(`<div class="row-progress-slot">${P}</div>`)}let O=Ka(a,r);O&&$.push(O);let B=[];e.parentTaskId&&!n.parentInSameSection&&B.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${re("arrow-up",10)}#${e.parentTaskId}</span>`),i>0&&B.push(`<span class="tag tag-msg">${re("mail",11)}<span>${i}</span></span>`),l>0&&B.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${re("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?B.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${re("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${re("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&B.push(`<span class="tag" title="Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${re("file-text",11)}<span>WT</span></span>`),d&&B.push(`<span class="tag tag-warn">${re("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let P of s)B.push(`<span class="tag tag-err" title="${o(P.overlapWarningMessage||"")}">${re("alert",11)}<span>\u963B\u585E:${o(P.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&B.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&B.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(P=>`#${P}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?B.push(`<span class="tag tag-hash">${o(ut(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&B.push(`<span class="tag tag-branch">\u5206\u652F@${o(ut(e.deliveredBranchHash))}</span>`);let Q=(e.tagIds||[]).map(P=>t.tagById.get(P)).filter(P=>!!P);for(let P of Q.slice(0,2))B.push(`<span class="tag tag-custom" style="border-color:${o(P.color)};color:${o(P.color)};">${o(P.name)}</span>`);Q.length>2&&B.push(`<span class="tag">+${Q.length-2}</span>`);let u=[];return!e.isArchived&&za(e,t)&&u.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${re("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&u.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${re("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&u.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${re("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&u.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${re("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&u.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${re("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&u.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${re("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${f} ${M} ${p}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        ${R}
        <span class="task-key ${v}">#${e.id}</span>
        <span class="status-badge st-${o(e.status)}">${o(He[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${o(e.title)}">${o(e.title)}</div>
          ${F}
        </div>
      </div>
      <div class="row-center">
        ${$.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${B.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${o(e.model)}">P${e.priority} \xB7 ${o(e.model)}</span>
        ${u.length>0?`<div class="row-actions">${u.join("")}</div>`:""}
      </div>
    </article>
  `}function Va(e,t){let n=new Map;if(t){for(let[r,a]of Object.entries(t)){let i=Number(r);Number.isFinite(i)&&a&&a.totalCount>0&&n.set(i,a)}return n}let s=new Map;for(let r of e){if(!r.parentTaskId)continue;let a=s.get(r.parentTaskId)||[];a.push(r),s.set(r.parentTaskId,a)}for(let[r,a]of s.entries()){let i=Xt(a);i&&n.set(r,i)}return n}function za(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let r=t.taskById.get(s);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function Ka(e,t){let n=e?.detail?` title="${o(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${re("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${re("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${re("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${re("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${re("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${re("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${re("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${re("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Bn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Ln=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],An=80,gt=new Set,Qe="full",Ks="",Qs=0,Gs=0,Le=0,Ue=0,Rn=0,_t=null,Qa=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Ga(e,t,n){let s=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),a=s/r,i=Ln[Ln.length-1];for(let f of Ln)if(f>=a){i=f;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/i)*i,h=[];for(let f=d;f<=t;f+=i){let v=(f-e)/s*100;v>=0&&v<=100&&h.push({ms:f,pct:v,label:Jt(f,l)})}return(h.length===0||h[0].pct>14)&&h.unshift({ms:e,pct:0,label:Jt(e,l)}),h[h.length-1].pct<86&&h.push({ms:t,pct:100,label:Jt(t,l)}),h}function Js(e,t,n,s){_t&&(_t.disconnect(),_t=null),e.className="timeline-page";let r=new Map(n.map(S=>[S.id,S])),a=new Date(t.windowStartUtc).getTime(),i=Math.max(a+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;Ks!==l||Ue<=Le||Le<a-12e4||Ue>i+3e5?(Ks=l,Le=a,Ue=i):Math.abs(Ue-Gs)<9e4&&Math.abs(Le-Qs)<9e4?(Le=a,Ue=i):(Le=Math.max(a,Math.min(Le,i-6e4)),Ue=Math.min(i,Math.max(Le+6e4,Ue))),Qs=a,Gs=i;let d=t.excludedArchivedTaskCount??0,h=Qa.map(S=>`
    <button type="button" class="view-btn ${s.rangePreset===S.key?"active":""}" data-tl-range="${S.key}">${S.label}</button>
  `).join(""),f=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${d>0?` (${d})`:""}</button>`,v=Bn.map(S=>`
      <button type="button" class="legend-item legend-toggle ${gt.has(S.key)?"is-hidden":""}" data-series-toggle="${S.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${S.swatchClass}" style="border-top-color:${S.color};"></i>
        <span>${o(S.label)}</span>
      </button>
    `).join(""),M=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(S=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${yt[S]};"></i>
      ${o(He[S])}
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
          ${h}
        </div>
        ${f}
      </div>
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${v}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Qe==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Qe==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Qe==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Qe==="mini"?"is-mini":Qe==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let p=e.querySelector("#tlWorkspace"),R=e.querySelector("#tlChartBand"),F=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),b=e.querySelector("#tlTopAxisTrack"),O=e.querySelector("#tlTopTicks"),B=e.querySelector("#tlBottomTicks"),Q=e.querySelector("#tlScroll"),u=e.querySelector("#tlRowsHost"),P=e.querySelector("#tlCrosshairLine"),k=e.querySelector("#tlCrosshairPill"),L=e.querySelector("#tlChartTooltip"),g=Date.now(),x=t.concurrencySeries||[],m=x.map(S=>new Date(S.atUtc).getTime()),A=[],N=()=>b.getBoundingClientRect(),H=()=>window.innerWidth<=640?60:44,Z=()=>{let S=Math.max(240,b.clientWidth||640);A=Ga(Le,Ue,S);let T=A.map((Y,le)=>`<span class="tl-tick-label ${le===0&&Y.pct<4?"is-first":le===A.length-1&&Y.pct>96?"is-last":""}" style="left:${Y.pct.toFixed(3)}%;">${o(Y.label)}</span>`).join("");O.innerHTML=T,B.innerHTML=T},G=()=>{if(Qe==="collapsed")return;let S=Math.max(240,Math.floor($.clientWidth||b.clientWidth||640)),T=Qe==="mini"?64:154,Y=10,ne=Math.max(24,T-Y-8),fe=Math.max(1,Ue-Le),we=Bn.filter(z=>!gt.has(z.key)),ce=x.reduce((z,he)=>Math.max(z,he.activeExecutionCount,he.activeTestCount??0,he.queuedTestCount??0,he.waitingCount,he.mergeQueuedCount,he.planReadyCount),0),de=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ce+1,2),be=z=>(z-Le)/fe*S,Se=z=>Y+ne-z/de*ne;F.innerHTML=`<span>${de}</span>${Qe==="full"?`<span>${Math.round(de/2)}</span>`:""}<span>0</span>`;let Ge=ne/de,Ce=Math.min(3.2,Math.max(1.8,Ge*.22)),Be=Y+2,De=Y+ne-1.5,K=new Map;for(let z of we)K.set(z.key,new Array(x.length));for(let z=0;z<x.length;z++){let he=x[z],Pe=new Map;for(let Re of we){let Fe=Re.pick(he),Ke=Pe.get(Fe)||[];Ke.push(Re),Pe.set(Fe,Ke)}for(let[Re,Fe]of Pe.entries()){let Ke=Se(Re),I=Fe.length;for(let ee=0;ee<I;ee++){let je=Ke;I>1?je=Re===0?De-(I-1-ee)*Ce:Ke+(ee-(I-1)/2)*Ce:Re===0&&(je=De),K.get(Fe[ee].key)[z]=Math.max(Be,Math.min(De,je))}}}let _=z=>{if(x.length===0)return"";let he=K.get(z.key);if(!he||he.length===0)return"";let Pe=`M ${be(m[0]).toFixed(1)} ${he[0].toFixed(1)}`;for(let Re=1;Re<x.length;Re++){let Fe=he[Re-1].toFixed(1),Ke=be(m[Re]).toFixed(1),I=he[Re].toFixed(1);Pe+=` L ${Ke} ${Fe} L ${Ke} ${I}`}return Pe},me=()=>{if(x.length===0||gt.has("active"))return"";let z=`M ${be(m[0]).toFixed(1)} ${Se(x[0].activeExecutionCount).toFixed(1)}`;for(let Fe=1;Fe<x.length;Fe++){let Ke=Se(x[Fe-1].activeExecutionCount).toFixed(1),I=be(m[Fe]).toFixed(1),ee=Se(x[Fe].activeExecutionCount).toFixed(1);z+=` L ${I} ${Ke} L ${I} ${ee}`}let he=be(m[x.length-1]).toFixed(1),Pe=be(m[0]).toFixed(1),Re=(Y+ne).toFixed(1);return`${z} L ${he} ${Re} L ${Pe} ${Re} Z`},pe=A.map(z=>{let he=z.pct/100*S;return`<line x1="${he.toFixed(1)}" y1="${Y}" x2="${he.toFixed(1)}" y2="${(Y+ne).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ee=[0,Math.round(de/2),de].filter((z,he,Pe)=>Pe.indexOf(z)===he).map(z=>{let he=Se(z);return`<line x1="0" y1="${he.toFixed(1)}" x2="${S}" y2="${he.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),xe=Se(t.maxConcurrency),ye=me(),se=we.map(z=>{let he=_(z);if(!he)return"";let Pe=z.dashArray?` stroke-dasharray="${z.dashArray}"`:"";return`<path d="${he}" fill="none" stroke="${z.color}" stroke-width="${z.strokeWidth}"${Pe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${S}" height="${T}" viewBox="0 0 ${S} ${T}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ee}
        ${pe}
        <line x1="0" y1="${xe.toFixed(1)}" x2="${S}" y2="${xe.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${ye?`<path d="${ye}" fill="rgba(94,139,255,0.14)" />`:""}
        ${se}
      </svg>
    `},W=()=>{let S=t.tasks.length;if(S===0){u.style.paddingTop="0px",u.style.paddingBottom="0px",u.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let T=H(),Y=Math.max(1,Ue-Le),le=S>An,ne=0,fe=S;if(le){let de=Q.clientHeight||480,be=Math.ceil(de/T);ne=Math.max(0,Math.floor(Q.scrollTop/T)-8),fe=Math.min(S,ne+be+16),u.style.paddingTop=`${ne*T}px`,u.style.paddingBottom=`${Math.max(0,S-fe)*T}px`}else u.style.paddingTop="0px",u.style.paddingBottom="0px";let we=A.map(de=>`<span class="gantt-gridline" style="left:${de.pct.toFixed(3)}%;"></span>`).join(""),ce=t.tasks.slice(ne,fe);u.innerHTML=ce.map(de=>{let be=de.tagIds.slice(0,1).map(Ce=>{let Be=r.get(Ce);return Be?`<span class="tag tag-custom" style="border-color:${o(Be.color)};color:${o(Be.color)};">${o(Be.name)}</span>`:""}).join(""),Se=de.spans.map(Ce=>{let Be=new Date(Ce.startedAtUtc).getTime(),De=Ce.endedAtUtc?new Date(Ce.endedAtUtc).getTime():g;if(De<=Le||Be>=Ue)return"";let K=Math.max(Le,Be),_=Math.min(Ue,De);if(_<=K)return"";let me=(K-Le)/Y*100,pe=Math.max(.45,(_-K)/Y*100),Ee=yt[Ce.status]||"#64748b",xe=Math.max(0,(De-Be)/1e3),ye=`${He[Ce.status]||Ce.status}\uFF08\u7B2C ${Ce.attempt} \u6B21\uFF09
${Ae(Ce.startedAtUtc)} ~ ${Ce.endedAtUtc?Ae(Ce.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ne(xe)}${Ce.note?`
\u8BF4\u660E\uFF1A${Ce.note}`:""}`;return`<div class="gantt-seg" style="left:${me.toFixed(3)}%;width:${pe.toFixed(3)}%;background:${Ee};" title="${o(ye)}"></div>`}).join(""),Ge=de.currentStatus==="Failed"?"task-key-err":de.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${de.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Ge}">#${de.taskId}</span>
              <span class="gantt-title" title="${o(de.title)}">${o(de.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${o(de.currentStatus)}" style="padding:1px 6px;font-size:10px;">${o(He[de.currentStatus]||de.currentStatus)}</span>
              ${be}
            </div>
          </div>
          <div class="gantt-track">
            ${we}
            <div class="gantt-bar-wrap">${Se}</div>
          </div>
        </div>
      `}).join("")},X=()=>{Z(),G(),W()},E=(S,T)=>{let Y=N(),le=p.getBoundingClientRect();if(Y.width<=0)return;let ne=S-Y.left;if(ne<0||ne>Y.width){j();return}let fe=Y.left-le.left+ne,we=(Qe==="collapsed"?b:R).getBoundingClientRect().top-le.top,ce=Q.getBoundingClientRect().bottom-le.top;P.style.top=`${Math.max(0,Math.round(we))}px`,P.style.height=`${Math.max(0,Math.round(ce-we))}px`,P.style.transform=`translateX(${fe.toFixed(1)}px)`,P.classList.remove("hidden");let de=ne/Y.width,be=Le+de*(Ue-Le);k.textContent=yn(be);let Se=Math.max(58,Math.min(Y.width-58,ne));if(k.style.left=`${Se.toFixed(0)}px`,k.classList.remove("hidden"),T&&x.length>0&&Qe!=="collapsed"){let Ge=0;for(let pe=0;pe<m.length&&m[pe]<=be;pe++)Ge=pe;let Ce=x[Ge],Be=Bn.map(pe=>`
        <div class="chart-tooltip-row" ${gt.has(pe.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${pe.color};"></i>${o(pe.label)}</span>
          <span class="chart-tooltip-val">${pe.pick(Ce)}</span>
        </div>
      `).join("");L.innerHTML=`
        <div class="chart-tooltip-time">${o(yn(be))}</div>
        ${Be}
      `,L.classList.remove("hidden");let De=L.offsetWidth||180,K=R.getBoundingClientRect().top-le.top+8,_=fe+12,me=_+De>le.width-8?Math.max(8,fe-De-12):_;L.style.top=`${Math.round(K)}px`,L.style.left=`${Math.round(me)}px`}else L.classList.add("hidden")},j=()=>{P.classList.add("hidden"),k.classList.add("hidden"),L.classList.add("hidden")},V=(S,T=.5)=>{let Y=Math.max(6e4,i-a),le=Ue-Le,ne=Math.min(Y,6e4),fe=Math.max(ne,Math.min(Y,le*S)),ce=Le+le*T-fe*T,de=ce+fe;ce<a&&(ce=a,de=Math.min(i,ce+fe)),de>i&&(de=i,ce=Math.max(a,de-fe)),Le=ce,Ue=de,X()},q=()=>{Le=a,Ue=i,X()},te=e.querySelector("#tlToggleArchivedBtn");te&&(te.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(S=>{S.onclick=()=>{let T=S.dataset.tlRange;T&&T!==s.rangePreset&&s.onChangeRangePreset(T)}}),e.querySelectorAll("[data-series-toggle]").forEach(S=>{S.onclick=()=>{let T=S.dataset.seriesToggle;gt.has(T)?(gt.delete(T),S.classList.remove("is-hidden")):(gt.add(T),S.classList.add("is-hidden")),G()}}),e.querySelectorAll("[data-chart-mode]").forEach(S=>{S.onclick=()=>{Qe=S.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(T=>T.classList.toggle("active",T===S)),R.classList.toggle("is-mini",Qe==="mini"),R.classList.toggle("is-collapsed",Qe==="collapsed"),X()}}),e.querySelector("#tlZoomInBtn").onclick=()=>V(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>V(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>q(),b.ondblclick=()=>q();let D=null,U=0,ie=0;b.onmousedown=S=>{D=S.clientX,U=Le,ie=Ue;let T=le=>{if(D===null)return;let ne=Math.max(1,b.clientWidth),fe=le.clientX-D,we=ie-U,ce=-(fe/ne)*we,de=U+ce,be=ie+ce;de<a&&(de=a,be=a+we),be>i&&(be=i,de=Math.max(a,i-we)),Le=de,Ue=be,X()},Y=()=>{D=null,window.removeEventListener("mousemove",T),window.removeEventListener("mouseup",Y)};window.addEventListener("mousemove",T),window.addEventListener("mouseup",Y)};let C=(S,T)=>{if(T&&!S.ctrlKey&&!S.metaKey)return;S.preventDefault();let Y=N(),le=Y.width>0?Math.max(0,Math.min(1,(S.clientX-Y.left)/Y.width)):.5;V(S.deltaY>0?1.35:.74,le)};if(b.addEventListener("wheel",S=>C(S,!1),{passive:!1}),p.addEventListener("wheel",S=>C(S,!0),{passive:!1}),$.onmousemove=S=>E(S.clientX,!0),Q.onmousemove=S=>E(S.clientX,!1),p.onmouseleave=()=>j(),u.onclick=S=>{let T=S.target.closest(".gantt-row");T&&T.dataset.taskId&&s.onSelectTask(Number(T.dataset.taskId))},Q.onscroll=()=>{Rn=Q.scrollTop,t.tasks.length>An&&W()},X(),Q.scrollTop=Rn,t.tasks.length>An&&Rn>0&&W(),typeof ResizeObserver<"u"){let S=Math.floor(b.clientWidth);_t=new ResizeObserver(()=>{let T=Math.floor(b.clientWidth);T>0&&Math.abs(T-S)>=6&&(S=T,X())}),_t.observe(b)}}function Zs(e){Fs();let t=null,n=null,s=null,r="board",a=!1,i=new Set,l=!0,d="24h",h=new Map,f=0,v=!1,M,p="",R="",F=null,$=!1,b={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},O=document.getElementById("mainContent"),B=document.getElementById("systemAlertBar"),Q=document.getElementById("repoPopover"),u=document.getElementById("queuePopover"),P=document.getElementById("resourcePopover"),k=document.getElementById("toolsMenuPopover"),L=document.getElementById("filterPopover"),g=document.getElementById("repoBadge"),x=document.querySelector(".view-switch"),m=document.getElementById("queuePillBtn"),A=document.getElementById("resourcePillBtn"),N=document.getElementById("toolsMenuBtn"),H=document.getElementById("moreFilterBtn"),Z=document.getElementById("refreshBtn"),G=document.getElementById("createBtn"),W=document.querySelector(".filterbar"),X=document.getElementById("filterTimePreset"),E=document.getElementById("customTimeWrap"),j=document.getElementById("filterCustomFrom"),V=document.getElementById("filterCustomTo"),q=document.getElementById("filterTerminalOnly"),te=document.getElementById("filterTagSelect"),D=document.getElementById("filterIncludeChildTags"),U=document.getElementById("filterSearch"),ie=document.getElementById("filterCountBadge"),C=document.getElementById("clearFilterBtn"),S=document.getElementById("activeFilterCount"),T=document.getElementById("archiveBoxBtn"),Y=()=>{Z.innerHTML=`${re("refresh",13)}<span>\u5237\u65B0</span>`,G.innerHTML=`${re("plus",13)}<span>\u65B0\u5EFA</span>`,k.querySelectorAll("[data-menu-icon]").forEach(w=>{let J=w.dataset.menuIcon;if(J){let oe=w.textContent||"";w.innerHTML=`${re(J,14)}<span>${o(oe)}</span>`}});let c={system:"monitor",light:"sun",dark:"moon"};k.querySelectorAll("[data-theme-pref]").forEach(w=>{let J=w.dataset.themePref,oe=w.textContent||"";w.innerHTML=`${re(c[J],12)}<span>${o(oe)}</span>`})},le=()=>{let c=Ds(),w=Pn();k.querySelectorAll("[data-theme-pref]").forEach(J=>{J.classList.toggle("active",J.dataset.themePref===c)}),N.title=`\u5916\u89C2\u4E3B\u9898\uFF08${En(c,w)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};Y(),le(),Os(()=>{le(),r==="timeline"&&t&&n&&se(t)&&Pe()}),k.querySelectorAll("[data-theme-pref]").forEach(c=>{c.onclick=()=>{let w=c.dataset.themePref,J=Ns(w);y(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${En(w,J)}`)}}),vs();let ne=c=>{for(let w of[Q,u,P,k,L])w!==c&&w.classList.add("hidden")},fe=()=>{ce(),a=!1,i.clear(),h.clear(),b.selectedTagId=null,b.search="",te.value="",U.value="",n=null,p="",R=""},we=Ps(e,{onRepositoryChanged:async()=>{fe(),await ee(!1,!0)},onUserConfigUpdated:async()=>{await ee(!1,!0)}}),ce=()=>{s=null,rs(),ve("detailDrawer")};Ie({id:"detailDrawer",onClose:ce,hasUnsavedChanges:is,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ie({id:"attachModal",onClose:()=>ve("attachModal"),hasUnsavedChanges:()=>{let c=document.getElementById("attachModal");if(!c||c.classList.contains("hidden"))return!1;let w=document.getElementById("inAttachSessionId").value.trim(),J=document.getElementById("inAttachTitle").value.trim(),oe=document.getElementById("inAttachDesc").value.trim();return!!(w||J||oe)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ie({id:"perfPlanModal",onClose:()=>ve("perfPlanModal")}),Ie({id:"fastForwardModal",onClose:()=>ve("fastForwardModal")});let de=()=>{we.open(t,"user")},be=Ls(e,async()=>{await ee(!1,!0)},de),Se=Bs(e,async()=>{await ee(!1,!0)}),Ge=bs(e,async()=>{await ee(!1,!0)},de),Ce=hs(e),Be=ys(e),De=Es(e,async()=>{await ee(!1,!0)},c=>{I(c,!1)},de),K={onSelectTask:c=>{I(c,!1)},onUpdateRuntime:async(c,w,J,oe,ge)=>{try{await e.updateRuntime(c,w,J,oe,ge),ge&&y("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await ee(!1,!0)}catch(Te){y(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Te.message}`)}},onProbeAntigravity:async()=>{try{let c=await e.probeAntigravity();return y(c.message||(c.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await ee(!1,!0),c}catch(c){return y(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${c.message}`),null}},onConnectAntigravity:async c=>{try{let w=await e.connectAntigravity(c);return y(w.message||(w.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),w.connected&&await ee(!1,!0),w}catch(w){return y(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${w.message}`),null}},onProbeAdapter:async c=>{try{let w=await e.probeAdapter(c),J=w.connected?`${c} \u8FDE\u63A5\u6B63\u5E38`:`${c} \u672A\u8FDE\u63A5`,oe=typeof w.syncedModelCount=="number"&&w.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${w.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return y(`${w.message||J}${oe}`),await ee(!1,!0),w}catch(w){return y(`\u68C0\u6D4B ${c} \u8FDE\u63A5\u5931\u8D25\uFF1A${w.message}`),null}},onRefreshAdapterModels:async c=>{try{let w=await e.refreshAdapterModels(c),J=w.models?.length??0;return y(`\u5DF2\u5237\u65B0 ${w.adapterName||c} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${J} \u4E2A\u6A21\u578B\uFF09`),await ee(!1,!0),w}catch(w){return y(`\u5237\u65B0 ${c} \u6A21\u578B\u5931\u8D25\uFF1A${w.message}`),null}},onApplyPerformancePreset:async c=>{try{let w=await e.applyPerformancePreset(c,!1);y(w.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${w.record.presetName}\u300D\uFF1A${w.record.summary}`:`\u9884\u8BBE\u300C${w.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${w.record.errorMessage||w.record.summary}`),await ee(!1,!0)}catch(w){y(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${w.message}`)}},onOpenPerformancePlanModal:()=>{ne(),me()},onShowToast:c=>{y(c)}},_={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async c=>{let w=await e.setPerformancePlanEnabled(c);return await ee(!0,!0),w},onSavePreset:async c=>{let w=await e.savePerformancePreset(c);return await ee(!0,!0),w.snapshot},onDeletePreset:async c=>{let w=await e.deletePerformancePreset(c);return await ee(!0,!0),w},onApplyPreset:async(c,w)=>{let J=await e.applyPerformancePreset(c,w);return await ee(!0,!0),J},onSaveRule:async c=>{let w=await e.savePerformanceRule(c);return await ee(!0,!0),w.snapshot},onDeleteRule:async c=>{let w=await e.deletePerformanceRule(c);return await ee(!0,!0),w},onToggleRule:async(c,w)=>{let J=await e.togglePerformanceRule(c,w);return await ee(!0,!0),J.snapshot},onApplyTemplate:async c=>{let w=await e.applyPerformanceTemplate(c);return await ee(!0,!0),w},onConfirm:(c,w,J="\u786E\u5B9A",oe=!1)=>Xe(w,c,J,oe),onShowToast:c=>y(c)};async function me(){Me("perfPlanModal"),t?.performancePlan&&_e(t.performancePlan,_);try{let c=await e.getPerformancePlans();_e(c,_)}catch(c){y(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${c.message}`)}}function pe(){if(!t||!t.snapshot){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let c=document.getElementById("fastForwardTargetHint");c&&(c.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Me("fastForwardModal")}async function Ee(){if(!se(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}r!=="board"&&(r="board"),a?Pe():(a=!0,await ee(!1,!0)),window.requestAnimationFrame(()=>{Vs(O,"archived")})}function xe(c){let w=c.snapshot?(()=>{let{generatedAtUtc:J,...oe}=c.snapshot;return oe})():null;return JSON.stringify({hasActiveRepository:c.hasActiveRepository!==!1&&!!c.snapshot,activeRepositoryId:c.activeRepositoryId??null,repositories:c.repositories??[],userConfig:c.userConfig??null,snapshot:w,adapters:c.adapters,modelsByAdapter:c.modelsByAdapter,connectedWaiterTaskIds:c.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:c.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:c.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:c.pendingMergeRetryTaskIds,testQueue:c.testQueue,mergeQueue:c.mergeQueue,performancePlan:c.performancePlan})}function ye(c,w){if(t){y(`${c}\uFF1A${w}`);return}jt(O),O.className="tree-page",O.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${o(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${o(w)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let J=document.getElementById("retryBootBtn");J&&(J.onclick=()=>{ee(!1,!0)})}function se(c){return!!(c&&c.hasActiveRepository!==!1&&c.snapshot)}function z(){if(!t)return;let c=t.repositories||[],w=document.getElementById("menuRepoMgrMeta");w&&(w.textContent=c.length>0?`${c.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let J=document.getElementById("menuPerfPlanMeta");if(J){let ke=t.performancePlan;ke?ke.enabled?ke.nextTrigger?J.textContent=`\u4E0B\u6B21 ${ke.nextTrigger.displayText}`:J.textContent=ke.presets.length>0?`${ke.presets.length} \u9884\u8BBE`:"":J.textContent="\u5DF2\u505C\u7528":J.textContent=""}if(!se(t)){g.textContent=c.length>0?`\u9009\u62E9\u4ED3\u5E93 (${c.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",x.classList.add("hidden"),W.classList.add("hidden"),B.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ke=(t.adapters||[]).filter(fn=>fn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${ke}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",m.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),T.textContent="\u5DF2\u5F52\u6863 (0)",T.classList.add("hidden"),P.classList.contains("hidden")||on(P,t,K),Q.classList.contains("hidden")||cn(Q,t,Oe);return}x.classList.remove("hidden"),W.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:oe,testQueue:ge,mergeQueue:Te}=t;g.textContent=`${oe.repositoryName} \xB7 ${oe.baseBranch} \u25BE`;let Je=Math.max(1,oe.totalLogicalProcessors??16),it=oe.testMaxCpuCores??0,St=it>0&&it<Je?`${it}\u6838`:"\u6EE1\u6838",ft=document.getElementById("slotLiveDot");ft.className=oe.dispatchPaused?"live-dot is-warn":oe.activeSlotCount>0?"live-dot is-run":"live-dot";let nt=t.performancePlan?.currentMaxCpuPerformancePercent,Pt=nt!=null&&nt<100?` \xB7 CPU ${nt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${oe.activeSlotCount}/${oe.maxConcurrency} \xB7 ${St}${Pt}`;let lt=t.performancePlan?.recentEvents?.[0];$?lt&&lt.eventId!==F&&(F=lt.eventId,lt.triggerSource==="schedule"&&y(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${lt.presetName}\u300D\uFF1A${lt.summary}`)):($=!0,F=lt?.eventId||null);let Et=Te?.active,$e=Te?.queued?.length??0,pn=ge?.running||[],Vt=ge?.queued?.length??0,zt=document.getElementById("queueLiveDot"),Kt=document.getElementById("queuePillText");if(m.classList.remove("is-active","is-test-running","is-warn"),Et){m.classList.add("is-active"),zt.className="live-dot is-merge";let ke=$e+Vt;Kt.textContent=`\u5408\u5165 #${Et.taskId} ${Et.stageLabel}${ke>0?` (+${ke})`:""}`}else if(pn.length>0){m.classList.add("is-test-running"),zt.className="live-dot is-test";let ke=pn[0],fn=(ke.totalStepCount||0)>0?` ${Math.min(ke.currentStepIndex||(ke.completedStepCount||0)+1,ke.totalStepCount)}/${ke.totalStepCount}`:"",na=ke.estimatedRemainingMs?` ~${We(ke.estimatedRemainingMs)}`:"",On=Math.max(0,pn.length-1)+Vt+$e;Kt.textContent=`\u6D4B\u8BD5 #${ke.taskId}${fn}${na}${On>0?` (+${On})`:""}`}else $e>0||Vt>0?(m.classList.add("is-warn"),zt.className="live-dot is-warn",Kt.textContent=`\u961F\u5217\u7B49\u5F85 ${$e+Vt}`):(zt.className="live-dot",Kt.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Hn=document.getElementById("pauseDispatchBtn");Hn.innerHTML=oe.dispatchPaused?`${re("play",12)}<span>\u6062\u590D</span>`:`${re("pause",12)}<span>\u6682\u505C</span>`,Hn.className=oe.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Dn=oe.scheduledTasks||[],It=Dn.filter(ke=>ke.hasOverlapWarning),Fn=Dn.filter(ke=>ke.enabled).length;document.getElementById("menuScheduleMeta").textContent=It.length>0?`\u26A0 ${It.length} \u544A\u8B66`:Fn>0?`${Fn} \u542F\u7528`:"";let gn=document.getElementById("toolsAlertBadge");It.length>0?(gn.textContent=String(It.length),gn.classList.remove("hidden")):gn.classList.add("hidden");let Ys=oe.archivedTaskCount??0;T.textContent=`\u5DF2\u5F52\u6863 (${Ys})`,T.classList.toggle("hidden",r!=="board");let Xs=st(oe.tags||[]),ea=b.selectedTagId!==null?String(b.selectedTagId):"";te.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Xs.map(ke=>`<option value="${ke.tag.id}">${"\u3000".repeat(ke.depth)}${o(ke.tag.name)}</option>`)].join(""),te.value=ea;let vt=0;b.timePreset!=="all"&&vt++,b.filterTerminalOnly||vt++,b.includeChildTags||vt++,S.textContent=String(vt),S.classList.toggle("hidden",vt===0);let ta=vt>0||!!b.search.trim()||b.selectedTagId!==null;C.classList.toggle("hidden",!ta);let hn=oe.activeTotalTaskCount??oe.tasks.filter(ke=>!ke.isArchived).length,Nn=oe.tasks.filter(ke=>!ke.isArchived).length;ie.textContent=Nn===hn?`\u6D3B\u8DC3 ${hn} \u6761`:`\u663E\u793A ${Nn} / ${hn} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),he(It),u.classList.contains("hidden")||$n(u,t,K),P.classList.contains("hidden")||on(P,t,K),Q.classList.contains("hidden")||cn(Q,t,Oe)}function he(c){if(!t)return;let{snapshot:w}=t,J=[];w.mergeLockTaskId&&J.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${w.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${re("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${w.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Te of c)J.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Te.lastTaskId||0}" title="${o(Te.overlapWarningMessage||"")}">
          ${re("alert",12)}<span>\u5B9A\u65F6\u300C${o(Te.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Te.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let oe=w.staleSessionTaskIds||[];if(oe.length>0&&J.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${oe[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${re("alert",12)}<span>${oe.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${oe.slice(0,3).join(", #")}${oe.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),J.length===0){B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML=`
      <div class="alert-strip-items">${J.join("")}</div>
      ${c.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,B.querySelectorAll("[data-alert-unlock-lock]").forEach(Te=>{Te.onclick=()=>{let Je=Number(Te.dataset.alertUnlockLock);(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Je} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&K.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),B.querySelectorAll("[data-alert-schedule-task]").forEach(Te=>{Te.onclick=()=>{let Je=Number(Te.dataset.alertScheduleTask);Je>0?I(Je,!1):t&&De.open(t)}}),B.querySelectorAll("[data-alert-jump-task]").forEach(Te=>{Te.onclick=()=>{I(Number(Te.dataset.alertJumpTask),!1)}});let ge=B.querySelector("#alertOpenScheduleBtn");ge&&(ge.onclick=()=>{t&&De.open(t)})}function Pe(){if(t){if(z(),!se(t)){jt(O),Ss(O,t,e,{onRepositoryChanged:async()=>{fe(),await ee(!1,!0)},onUserConfigUpdated:async()=>{await ee(!1,!0)}});return}r==="board"?zs(O,t,{archivedSectionExpanded:a,collapsedTaskIds:i},{onSelectTask:c=>{I(c,!1)},onForceWake:c=>{(async()=>{try{await e.forceWake(c,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${c} \u5DF2\u5F3A\u5236\u5524\u9192`),await ee(!1,!0)}catch(w){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${w.message}`)}})()},onApprovePlan:c=>{(async()=>{try{await e.approvePlan(c,!0),y(`\u5DE5\u5355 #${c} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await ee(!1,!0)}catch(w){y(`\u6279\u51C6\u5931\u8D25\uFF1A${w.message}`)}})()},onRetryTask:c=>{(async()=>{try{await e.retryTask(c),y(`\u5DE5\u5355 #${c} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await ee(!1,!0)}catch(w){y(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${w.message}`)}})()},onStartTaskNow:c=>{(async()=>{try{await e.startTaskNow(c),y(`\u5DE5\u5355 #${c} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await ee(!1,!0)}catch(w){y(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${w.message}`)}})()},onArchiveTask:(c,w)=>{(async()=>{try{let J=await e.archiveTask(c,w);y(J.message||(w?`\u5DE5\u5355 #${c} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`)),w&&s===c&&ce(),await ee(!1,!0)}catch(J){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${J.message}`)}})()},onBulkArchiveDone:c=>{c.length&&(async()=>{y(`\u6B63\u5728\u5F52\u6863 ${c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let w=await e.archiveTasksBatch(c,!0);s!==null&&c.includes(s)&&ce(),y(w.message||`\u5DF2\u5F52\u6863 ${w.archivedTaskCount??c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await ee(!1,!0)}catch(w){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${w.message}`)}})()},onToggleTreeNode:c=>{i.has(c)?i.delete(c):i.add(c),Pe()},onSetTreeCollapsedAll:(c,w)=>{for(let J of c)w?i.add(J):i.delete(J);Pe()},onToggleArchivedSection:()=>{a=!a,ee(!1,!0)}}):(jt(O),n?Js(O,n,t.snapshot.tags||[],{onSelectTask:c=>{I(c,!1)},includeArchived:l,onToggleIncludeArchived:()=>{l=!l,ee(!1,!0)},rangePreset:b.timePreset!=="all"?b.timePreset==="custom"?"custom":b.timePreset:d,onChangeRangePreset:c=>{d=c,b.timePreset!=="all"&&(b.timePreset="all",X.value="all",E.classList.add("hidden")),ee(!1,!0)}}):(O.className="tree-page",O.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Tt(),be.refresh(t),Se.refresh(t),Ge.refresh(t),De.refresh(t)}}function Re(c,w){if(h.delete(c),h.set(c,w),h.size>40){let J=h.keys().next().value;J!==void 0&&h.delete(J)}}function Fe(c){let w=t?.snapshot;if(!w)return null;let J=w.tasks||[],oe=J.find($e=>$e.id===c);if(!oe)return null;let ge=new Map(J.map($e=>[$e.id,$e])),Te=new Map((w.tags||[]).map($e=>[$e.id,$e])),Je=oe.parentTaskId?ge.get(oe.parentTaskId)??null:null,it=J.filter($e=>$e.parentTaskId===c),St=J.filter($e=>($e.dependencyIds||[]).includes(c)),ft=(oe.dependencyIds||[]).map($e=>ge.get($e)).filter($e=>!!$e).map($e=>({taskId:$e.id,title:$e.title,status:$e.status,mergedCommitHash:$e.mergedCommitHash??null})),nt=(oe.tagIds||[]).map($e=>Te.get($e)).filter($e=>!!$e),Pt=t?.testQueue,Et=[...Pt?.running||[],...Pt?.queued||[],...Pt?.recentCompleted||[]].find($e=>$e.taskId===c)??null;return{detail:{task:oe,parentTask:Je,subtasks:it,subtaskProgress:w.subtaskProgressByTaskId?.[String(c)]??null,tags:nt,prerequisites:ft,dependents:St,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:w.unreadMessageCounts?.[String(c)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(c),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(c),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(c),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(c),isStaleSession:(w.staleSessionTaskIds||[]).includes(c),sessionActivity:w.sessionActivities?.[String(c)]??null,latestTestRun:Et}}function Ke(c){let w=new Map((t?.snapshot.tasks||[]).map(ge=>[ge.id,ge])),J=t?.mergeQueue?.active??null,oe=t?.mergeQueue?.queued?.find(ge=>ge.taskId===c.detail.task.id);ls(c,e,{onRefresh:()=>ee(!0,!0),onSelectTask:ge=>{I(ge,!1)},onEditTask:(ge,Te)=>{t&&be.openEdit(t,ge,Te)},onCreateSubtask:ge=>{t&&be.openCreate(t,ge)},onOpenDocument:ge=>{Ce.openDocument(ge)},onOpenTaskLogs:ge=>{Be.openLiveLogs(ge)},onOpenTestLogFile:ge=>{let Te=ge.startsWith("run-")?`${ge}.log`:`run-${ge}.log`;Be.openLogFile("test",Te)},onCloseDrawer:ce},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:w,activeMerge:J,mergeQueueEntry:oe}),Tt()}async function I(c,w){if(w){let oe=document.getElementById("detailDrawer");if(!oe||oe.classList.contains("hidden"))return}let J=++f;if(s=c,!w){let oe=h.get(c),ge=oe??Fe(c);if(ge&&(Ke(ge),!oe)){let Te=document.getElementById("detailSlotEvents");Te&&(Te.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let oe=await e.getTask(c);if(J!==f||s!==c)return;Re(c,oe),Ke(oe)}catch(oe){!w&&J===f&&s===c&&y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${oe.message}`)}}async function ee(c=!1,w=!1){if(!v){v=!0;try{let J=bn(b,a),oe=await e.getSnapshot(J),ge=xe(oe),Te=w||!t||ge!==p;t=oe,p=ge;let Je=!1;if(r==="timeline"&&se(t)){let it=b.timePreset==="all"?{...b,timePreset:d}:b,St=bn(it,l),ft=await e.getTimeline(St),nt=JSON.stringify(ft);Je=w||!n||nt!==R,n=ft,R=nt}Te||Je?Pe():z(),s!==null&&se(t)&&await I(s,!0)}catch(J){let oe=J.message||String(J);t?c||y(`\u5237\u65B0\u5931\u8D25\uFF1A${oe}`):ye("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",oe)}finally{v=!1}}}let je=(c,w,J,oe="auto")=>{let ge=c.classList.contains("hidden");if(ne(c),!ge){c.classList.add("hidden");return}J&&J(),c.classList.remove("hidden"),$s(c,w,oe)},Oe={onSwitchRepo:async c=>{try{let w=await e.switchRepository(c);y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${w.repository.name}`),fe(),await ee(!1,!0)}catch(w){y(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${w.message}`)}},onOpenManager:c=>{we.open(t,c)}};g.onclick=c=>{c.stopPropagation(),je(Q,g,()=>{t&&cn(Q,t,Oe)},"left")},m.onclick=c=>{if(c.stopPropagation(),!se(t)){we.open(t,"repos");return}je(u,m,()=>{t&&$n(u,t,K)},"right")},A.onclick=c=>{c.stopPropagation(),je(P,A,()=>{t&&on(P,t,K)},"right")},N.onclick=c=>{c.stopPropagation(),je(k,N,void 0,"right")},H.onclick=c=>{c.stopPropagation(),je(L,H,void 0,"left")},window.addEventListener("resize",()=>ne()),document.addEventListener("click",c=>{let w=c.target;!Q.contains(w)&&!u.contains(w)&&!P.contains(w)&&!k.contains(w)&&!L.contains(w)&&ne()}),Z.onclick=()=>{ee(!1,!0)},G.onclick=()=>{ne(),se(t)&&be.openCreate(t,null)},T.onclick=()=>{ne(),Ee()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ne(),we.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ne(),me()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ne(),pe()},document.getElementById("menuScheduleBtn").onclick=()=>{ne(),se(t)?De.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{ne(),se(t)?Se.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{ne(),se(t)?Ge.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{ne(),Be.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(ne(),!se(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Me("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ve("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ve("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ve("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ve("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ve("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let c=document.getElementById("confirmFastForwardBtn"),w=document.getElementById("fastForwardCleanUntracked").checked;c.disabled=!0,c.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(w).then(J=>(ve("fastForwardModal"),y(J.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),ee(!1,!0))).catch(J=>{y(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${J.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Gt("detailDrawer","button")};let tt=c=>{r!==c&&(r=c,Pe(),c==="timeline"&&ee(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>tt("board"),document.getElementById("viewTimelineBtn").onclick=()=>tt("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;K.onUpdateRuntime(c).then(()=>{y(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},X.onchange=()=>{b.timePreset=X.value,E.classList.toggle("hidden",b.timePreset!=="custom"),ee(!1,!0)},j.onchange=()=>{b.customFrom=j.value,ee(!1,!0)},V.onchange=()=>{b.customTo=V.value,ee(!1,!0)},q.onchange=()=>{b.filterTerminalOnly=q.checked,ee(!1,!0)},te.onchange=()=>{b.selectedTagId=te.value?Number(te.value):null,ee(!1,!0)},D.onchange=()=>{b.includeChildTags=D.checked,ee(!1,!0)},U.oninput=()=>{b.search=U.value,window.clearTimeout(M),M=window.setTimeout(()=>{ee(!0,!0)},250)},C.onclick=()=>{b.timePreset="all",b.customFrom="",b.customTo="",b.filterTerminalOnly=!0,b.search="",b.selectedTagId=null,b.includeChildTags=!0,X.value="all",E.classList.add("hidden"),j.value="",V.value="",q.checked=!0,te.value="",D.checked=!0,U.value="",ee(!1,!0)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let w=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ve("attachModal"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${w.id}`),await ee(!1,!0)}catch(w){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${w.message}`)}})()}),window.addEventListener("keydown",c=>{if(c.key==="Escape"){ne();return}if(jn()!==null)return;let w=c.target?.tagName;w==="INPUT"||w==="TEXTAREA"||w==="SELECT"||c.ctrlKey||c.metaKey||c.altKey||(c.key==="/"?(c.preventDefault(),U.focus(),U.select()):c.key==="1"?tt("board"):c.key==="2"&&tt("timeline"))}),window.addEventListener("error",c=>{ye("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let w=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");ye("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",w)}),(async()=>{try{await e.connect(c=>{t=c,p=xe(c),Pe()},()=>{ee(!0,!1)},c=>{let w=document.getElementById("bootSubText");w&&!t&&(w.textContent=c)}),t||await ee(!1,!0)}catch(c){ye("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function ht(e){let t=new URLSearchParams;for(let[s,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(s,r.join(",")):t.set(s,String(r)));let n=t.toString();return n?`?${n}`:""}async function ae(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),r=s?JSON.parse(s):{};if(!n.ok)throw new Error(r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return r}var mn=class{mode="web";async connect(t,n){let s=()=>{let r=new EventSource("/api/events");r.addEventListener("board_changed",()=>n()),r.onerror=()=>{r.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return ae(`/api/board${ht(t)}`)}listArchivedTasks(t){return ae(`/api/tasks/archived${ht(t)}`)}getTask(t){return ae(`/api/tasks/${t}`)}createTask(t){return ae("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ae(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return ae("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ae(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ae(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ae(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ae(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ae(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return ae(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return ae(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ae(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return ae(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return ae("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return ae(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return ae(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ae(`/api/analytics/timeline${ht(t)}`)}inspectCommits(t){return ae(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,r){return ae(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ae(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:s}),a=await r.text(),i=a?JSON.parse(a):{};if(!r.ok)throw new Error(i.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${r.status}\uFF09`);return i}deleteAttachment(t){return ae(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return ae(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return ae(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return ae(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return ae(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let r=this.encodeTaskFileUrl(t,n),a=document.createElement("a");a.href=`${r}?download=1`,a.download=s||n.split("/").pop()||"file",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}queryLogs(t={}){return ae(`/api/logs${ht(t)}`)}listLogFiles(t="all"){return ae(`/api/logs/files${ht({kind:t})}`)}readLogFileTail(t,n,s=400){return ae(`/api/logs/files/content${ht({kind:t,file:n,tailLines:s})}`)}createTag(t){return ae("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ae(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ae(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ae("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,r){return ae("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:r})})}deleteModel(t,n){return ae(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,r,a){return ae("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:r,clearMergeLock:a})})}listOrphanWorktrees(){return ae("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return ae("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ae("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ae("/api/performance-plans")}setPerformancePlanEnabled(t){return ae("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ae("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ae("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ae("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ae("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ae(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ae(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ae(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ae(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ae(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ae("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ae("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ae(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ae(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ae("/api/repos")}addOrCreateRepository(t){return ae("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ae(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ae(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ae(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ae("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ae(`/api/fs/browse${ht({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ae("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}};Zs(new mn);})();
