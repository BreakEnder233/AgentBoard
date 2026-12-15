(()=>{var Sa={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ne(e,t=14,n=""){let s=Sa[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Ma=1e3,xa=10,pn=new Map,Ge=[],Qt=new Map,ss=!1;function Rn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function as(){Ge.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ma+t*xa))})}function Pa(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function os(){ss||(ss=!0,window.addEventListener("keydown",e=>{if(Ge.length===0)return;let t=Ge[Ge.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Ge.pop();return}if(e.key==="Escape"){if(pn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),mn(t.id,"escape");return}if(e.key==="Tab"){let s=Rn(n);if(s.length===0)return;let i=s[0],o=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ee(e){os(),pn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Qt.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Qt.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Qt.get(e.id)===!0;Qt.set(e.id,!1),s&&n.target===t&&mn(e.id,"backdrop")}))}function Me(e,t){os(),pn.has(e)||Ee({id:e});let n=document.getElementById(e);if(!n)return;let s=Ge.findIndex(r=>r.id===e),i=null;if(s>=0)i=Ge[s].openerEl,Ge.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Ge.push({id:e,openerEl:i}),as(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Rn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Te(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Qt.delete(e);let n=Ge.findIndex(i=>i.id===e),s=null;if(n>=0&&(s=Ge[n].openerEl,Ge.splice(n,1)),as(),s&&s.isConnected&&Ge.length===0)s.focus();else if(Ge.length>0){let i=document.getElementById(Ge[Ge.length-1].id);i&&!i.contains(document.activeElement)&&Rn(i)[0]?.focus()}}function mn(e,t="button"){let n=pn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Pa(s),h(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Te(e)):Te(e),!0)}function pt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Hn(){for(let e=Ge.length-1;e>=0;e--){let t=Ge[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function We(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(s)return s;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var je={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},Ft={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ls={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function vt(e){return e?e.slice(0,10):""}function Ae(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function gn(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${s}:${i}`}function Dn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${o}:${r}`}function Ke(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function De(e){return e==null||!Number.isFinite(e)?"":Ke(Math.max(0,e)/1e3)}function fn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ke(t)}`}var rs=4500,Ea=1e4;function Ba(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function h(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Ba(e),i=t?.durationMs??(s?Ea:rs);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??rs)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${ne("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ne("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${ne("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function mt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){h(e);return}navigator.clipboard.writeText(e).then(()=>h(`${t}\uFF1A${e}`)).catch(()=>h(e))}function gt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(l)||[];c.push(r),t.set(l,c)}for(let r of t.values())r.sort((l,c)=>l.sortOrder-c.sortOrder||l.id-c.id);let s=[],i=new Set,o=(r,l,c)=>{let k=t.get(r)||[];for(let p of k){if(i.has(p.id))continue;i.add(p.id);let f=c?`${c} / ${p.name}`:p.name;s.push({tag:p,depth:l,fullPath:f}),o(p.id,l+1,f)}};return o(null,0,""),s}function Fn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,i=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Gt=null,is=!1;function Qe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),k=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!l||!c||!k?Promise.resolve(!1):(Gt&&Gt(!1),is||(is=!0,Ee({id:"confirmModal",onClose:()=>{Gt?.(!1)}})),o.textContent=t,r.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(p=>{let f=!1,x=g=>{f||(f=!0,Gt=null,l.onclick=null,c.onclick=null,k.onclick=null,Te("confirmModal"),p(g))};Gt=x,l.onclick=()=>x(!0),c.onclick=()=>x(!1),k.onclick=()=>x(!1),Me("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Jt(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var Ot=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function Yt(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Zt(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],i=We(e),o=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:i,r=e?.adapters?.find(p=>p.name.toLowerCase()===o.toLowerCase()),l=s?.model?.trim()||t,k=(e?.modelsByAdapter?.[o]||[]).find(p=>p.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:l,modelDisplayName:k?.displayName||l}}function Ut(e,t,n,s){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=Yt(o),l=Ot.map(k=>{let p=Zt(t,k.key),f=p.isConfigured&&p.adapterName.toLowerCase()===i&&p.model.toLowerCase()===o,x=r===k.key&&(i==="auto"||i===""||!p.isConfigured),g=f||x,A=p.isConfigured?`${p.adapterDisplayName} \xB7 ${p.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",U=p.isConfigured?`${k.label} \u6863\u4F4D \u2192 ${p.adapterDisplayName} (${p.adapterName}) / ${p.modelDisplayName} (${p.model})`:`${k.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${k.badgeClass}${g?" is-active":""}${p.isConfigured?"":" is-unconfigured"}" data-tier-key="${k.key}" title="${a(U)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(k.label)}</span>
          ${g?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${a(A)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${ne("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(k=>{k.onclick=()=>{let p=k.dataset.tierKey,f=Zt(t,p);s.onSelectTier(p,f)}});let c=e.querySelector(".tier-config-link");c&&s.onOpenTierConfig&&(c.onclick=()=>s.onOpenTierConfig?.())}var Ia={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function Ca(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function La(e){return Ia[e]||e||"\u6A21\u578B"}var Nt=null;function it(e,t){let n=t.boardState,s=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,c=t.allowCustom!==!1,k=!!t.allowSaveCustom,p=t.placeholder||"\u9009\u62E9\u6A21\u578B...",f=!1,x=!1,g=!1,A=!1,U="",M=-1,q=null;e.classList.add("ms-host");let W=()=>s&&s!=="auto"&&s!=="tier"?s:We(n),D=()=>{let L=W();return n?.adapters?.find(Q=>Q.name.toLowerCase()===L.toLowerCase())||null},X=()=>{let L=W();if(!n?.modelsByAdapter)return[];let Q=n.modelsByAdapter[L];if(Q)return Q;let V=Object.keys(n.modelsByAdapter).find(R=>R.toLowerCase()===L.toLowerCase());return V?n.modelsByAdapter[V]:[]},F=()=>{let L=[],Q=new Set;if(l)for(let R of Ot){let Z=Zt(n,R.key),z=Z.isConfigured?`\u2192 ${Z.adapterDisplayName} / ${Z.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${Z.adapterDisplayName})`;L.push({group:"tier",value:R.key,displayName:`${R.label} \u6863\u4F4D`,subtitle:R.key,description:`${R.shortDesc} ${z}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:R.key}),Q.add(R.key.toLowerCase())}let V=X();for(let R of V){let Z=R.modelId.toLowerCase();l&&Q.has(Z)||(Q.add(Z),L.push({group:Ca(R),value:R.modelId,displayName:R.displayName||R.modelId,subtitle:R.displayName&&R.displayName!==R.modelId?R.modelId:"",description:R.description||"",sourceLabel:La(R.source)}))}return L},y=L=>{if(!L)return null;let Q=F(),V=Q.find(R=>R.value.toLowerCase()===L.toLowerCase());if(V)return V;if(l){let R=Yt(L);if(R)return Q.find(Z=>Z.group==="tier"&&Z.value===R)||null}return null},u=L=>L?y(L)!==null:o,S=()=>{t.onChange?.(i,{isCustom:f||!!i&&!u(i),saveCustom:x})},d=()=>{A&&(A=!1,U="",M=-1,q&&(q.remove(),q=null),document.removeEventListener("mousedown",$,!0),document.removeEventListener("keydown",b,!0),window.removeEventListener("resize",w),Nt===d&&(Nt=null),H())},$=L=>{let Q=L.target;Q&&(e.contains(Q)||q?.contains(Q)||d())},b=L=>{A&&L.key==="Escape"&&(L.preventDefault(),L.stopPropagation(),d())},w=()=>{if(!q)return;let L=e.querySelector(".ms-trigger");if(!L)return;let Q=L.getBoundingClientRect(),V=Math.max(Q.width,280),R=Math.min(V,window.innerWidth-20),Z=Math.max(10,Math.min(Q.left,window.innerWidth-R-10)),z=window.innerHeight-Q.bottom-12,K=Q.top-12,ae=z<220&&K>z,N=Math.max(160,Math.min(340,ae?K:z));q.style.width=`${R}px`,q.style.left=`${Z}px`,ae?(q.style.top="auto",q.style.bottom=`${window.innerHeight-Q.top+4}px`):(q.style.bottom="auto",q.style.top=`${Q.bottom+4}px`);let O=q.querySelector(".ms-list");O&&(O.style.maxHeight=`${Math.max(120,N-92)}px`)},E=(L,Q=!1)=>{i=L,f=Q,Q||(x=!1),d(),H(),S(),Q&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},I=async()=>{let L=W();if(!(!L||g)){g=!0,H(),A&&C();try{let Q=await t.transport.refreshAdapterModels(L);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[Q.adapterName||L]:Q.models||[]}),t.onModelsRefreshed?.(Q.adapterName||L,Q.models||[]),h(`\u5DF2\u5237\u65B0 ${L} \u6A21\u578B\u5217\u8868\uFF08${(Q.models||[]).length} \u4E2A\uFF09`)}catch(Q){h(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${Q.message}`)}finally{g=!1,H(),A&&C()}}},j=()=>{let L=U.trim().toLowerCase(),Q=[];o&&(!L||r.toLowerCase().includes(L)||"\u9ED8\u8BA4".includes(L)||"\u7559\u7A7A".includes(L))&&Q.push({type:"empty"});for(let V of F())(!L||V.displayName.toLowerCase().includes(L)||V.value.toLowerCase().includes(L)||V.description.toLowerCase().includes(L)||V.sourceLabel.toLowerCase().includes(L))&&Q.push({type:"entry",entry:V});return Q},C=()=>{if(!q)return;let L=q.querySelector(".ms-list");if(!L)return;let Q=j();if(Q.length===0){L.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${a(U)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let V={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},R=[],Z=0,z=null;for(let K of Q){if(K.type==="empty"){let P=!f&&i==="",G=Z===M;R.push(`
          <button type="button" class="ms-option${P?" is-selected":""}${G?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(r)}</span>
            </div>
            ${P?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),Z++;continue}let{entry:ae}=K;ae.group!==z&&(z=ae.group,R.push(`<div class="ms-group-label">${a(V[ae.group])}</div>`));let N=!f&&i.toLowerCase()===ae.value.toLowerCase(),O=Z===M,T=ae.tierKey?`<span class="ms-tier-tag tier-badge-${ae.tierKey}">${a(ae.tierKey.toUpperCase())}</span>`:"";R.push(`
        <button type="button" class="ms-option${N?" is-selected":""}${O?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="${a(ae.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${T}
              <span class="ms-option-name">${a(ae.displayName)}</span>
              ${ae.subtitle?`<span class="ms-option-id mono">${a(ae.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(ae.sourceLabel)}</span>
            </div>
            ${ae.description?`<div class="ms-option-desc">${a(ae.description)}</div>`:""}
          </div>
          ${N?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),Z++}L.innerHTML=R.join(""),L.querySelectorAll("[data-ms-val]").forEach(K=>{K.onclick=()=>{E(K.dataset.msVal??"",!1)}})},v=()=>{if(A){d();return}Nt&&Nt!==d&&Nt(),Nt=d,A=!0,U="",M=-1;let L=D(),Q=!!L?.capabilities?.supportsDynamicModelSync,V=W();q=document.createElement("div"),q.className="ms-dropdown",q.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${a(L?.displayName||V||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${Q?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${a(L?.displayName||V)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${ne("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(q),C(),w(),H();let R=q.querySelector(".ms-search-input");R.oninput=()=>{U=R.value,M=0,C()},R.onkeydown=K=>{let ae=j();if(K.key==="ArrowDown")K.preventDefault(),ae.length>0&&(M=(M+1)%ae.length,C(),q?.querySelector(`[data-ms-idx="${M}"]`)?.scrollIntoView({block:"nearest"}));else if(K.key==="ArrowUp")K.preventDefault(),ae.length>0&&(M=M<=0?ae.length-1:M-1,C(),q?.querySelector(`[data-ms-idx="${M}"]`)?.scrollIntoView({block:"nearest"}));else if(K.key==="Enter"){K.preventDefault();let N=ae[M>=0?M:0];N?E(N.type==="empty"?"":N.entry.value,!1):c&&U.trim()&&E(U.trim(),!0)}};let Z=q.querySelector(".ms-dropdown-refresh");Z&&(Z.onclick=()=>{I()});let z=q.querySelector(".ms-custom-trigger");z&&(z.onclick=()=>{let K=U.trim()||i;E(K,!0)}),window.setTimeout(()=>R.focus(),0),document.addEventListener("mousedown",$,!0),document.addEventListener("keydown",b,!0),window.addEventListener("resize",w)},H=()=>{let Q=!!D()?.capabilities?.supportsDynamicModelSync,V=y(i),R="";f?R=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${a(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?V?R=`
        <span class="ms-trigger-text">
          ${V.tierKey?`<span class="ms-tier-tag tier-badge-${V.tierKey}">${a(V.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(V.displayName)}</span>
          ${V.subtitle?`<span class="ms-trigger-id mono">${a(V.subtitle)}</span>`:""}
        </span>
      `:R=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:R=`<span class="ms-trigger-text ms-trigger-placeholder">${a(o?r:p)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${A?" is-open":""}" aria-expanded="${A?"true":"false"}">
          ${R}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${Q?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${g?"disabled":""}>${ne("refresh",13)}</button>`:""}
      </div>
      ${c&&f?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${k?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${x?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let Z=e.querySelector(".ms-trigger");Z.onclick=()=>v();let z=e.querySelector(".ms-refresh-btn");z&&(z.onclick=()=>{I()});let K=e.querySelector(".ms-custom-input");K&&(K.oninput=()=>{i=K.value.trim(),S()});let ae=e.querySelector(".ms-save-custom-cb");ae&&(ae.onchange=()=>{x=ae.checked,S()});let N=e.querySelector(".ms-back-picker-btn");N&&(N.onclick=()=>{f=!1,x=!1,H(),v()})};return H(),{getValue:()=>i.trim(),isCustomValue:()=>f||!!i.trim()&&!u(i.trim()),shouldSaveCustom:()=>f&&x,setState(L){L.boardState!==void 0&&(n=L.boardState),L.adapterName!==void 0&&(s=L.adapterName),L.includeTierOptions!==void 0&&(l=L.includeTierOptions),L.allowEmpty!==void 0&&(o=L.allowEmpty),L.value!==void 0&&(i=L.value,f=!1,x=!1),H(),A&&C()},destroy(){d(),e.innerHTML=""}}}function ds(e,t,n){let s=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),k=document.getElementById("bePriorityHint"),p=document.getElementById("beMode"),f=document.getElementById("beAutoMerge"),x=document.getElementById("beRequireWalkthrough"),g=document.getElementById("bePreset"),A=document.getElementById("beParentTask"),U=document.getElementById("beModelMode"),M=document.getElementById("beTierShortcutHost"),q=document.getElementById("beModelCustomWrap"),W=document.getElementById("beAdapter"),D=document.getElementById("beModelSelectorHost"),X=document.getElementById("beModelHint"),F=document.getElementById("beTagMode"),y=document.getElementById("beTagPickerWrap"),u=document.getElementById("beTagPicker"),S=document.getElementById("bePublishDraftsWrap"),d=document.getElementById("bePublishDrafts"),$=document.getElementById("bePublishDraftsLabel"),b=document.getElementById("beChangeSummary"),w=document.getElementById("submitBatchEditBtn"),E=null,I=[],j="keep",C=null,v=new Set,H=null,L=()=>I.filter(T=>T.status!=="Done"&&T.status!=="Cancelled"),Q=(T,P)=>{let G=T?.closest(".field");G&&G.classList.toggle("is-batch-modified",P)},V=()=>{if(U.value=j,q.classList.toggle("hidden",j!=="custom"),Q(U,j!=="keep"),E){let P=We(E),G=E.config?.defaultModel||"pro";j==="keep"?X.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":j==="default"?X.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${P} / ${G}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:j==="tier"&&C?X.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${C.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:X.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}Ut(M,E,{adapterName:j==="custom"?W.value:"auto",model:j==="tier"?C||"":j==="custom"&&H?.getValue()||""},{onSelectTier:(P,G)=>{j="tier",C=P,G.isConfigured||h(`${P.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),V(),K()},onOpenTierConfig:n?()=>n():void 0});let T=M.querySelector(".tier-shortcut-bar");if(T){let P=document.createElement("button");P.type="button",P.className=`btn btn-xs${j==="keep"?" btn-primary":""}`,P.textContent=j==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",P.onclick=()=>{j="keep",C=null,V(),K()},T.prepend(P);let G=document.createElement("button");G.type="button",G.className=`btn btn-xs${j==="default"?" btn-primary":""}`,G.textContent=j==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",G.onclick=()=>{j="default",C=null,V(),K()},T.appendChild(G)}},R=(T,P)=>{if(!E)return;let G=E.modelsByAdapter?.[T]||[],te=P||G[0]?.modelId||"";H?H.setState({boardState:E,adapterName:T,value:te}):H=it(D,{transport:e,boardState:E,adapterName:T,value:te,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{K()}})},Z=()=>{let T=F.value;if(y.classList.toggle("hidden",!T),Q(F,!!T),!T||!E)return;let P=gt(E.snapshot.tags||[]);if(P.length===0){u.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}u.innerHTML=P.map(({tag:G,depth:te})=>{let he=v.has(G.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${te*14+4}px;">
          <input type="checkbox" value="${G.id}" ${he} />
          <span class="color-dot" style="background:${a(G.color)};"></span>
          <span>${a(G.name)}</span>
        </label>
      `}).join(""),u.querySelectorAll('input[type="checkbox"]').forEach(G=>{G.onchange=()=>{let te=Number(G.value);G.checked?v.add(te):v.delete(te),K()}})},z=()=>{let P={taskIds:L().map(ke=>ke.id)},G=[],te=c.value.trim();if(te!==""&&(P.priority=Number(te),G.push(`\u4F18\u5148\u7EA7 \u2192 P${te}`)),Q(c,te!==""),p.value&&(P.executionMode=p.value,G.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${p.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":"\u81EA\u52A8\u5F00\u53D1"}`)),Q(p,!!p.value),f.value&&(P.autoMerge=f.value==="true",G.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${P.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),Q(f,!!f.value),x.value&&(P.requireWalkthrough=x.value==="true",G.push(`Walkthrough \u2192 ${P.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),Q(x,!!x.value),j==="default")P.useDefaultModel=!0,G.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(j==="tier"&&C)P.adapterName="auto",P.model=C,G.push(`\u6A21\u578B \u2192 ${C.toUpperCase()} \u6863\u4F4D`);else if(j==="custom"){let ke=H?.getValue()?.trim()||"";W.value&&ke&&(P.adapterName=W.value,P.model=ke,G.push(`\u6A21\u578B \u2192 ${W.value} / ${ke}`))}g.value&&(P.verifyPreset=g.value,G.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${g.value}`)),Q(g,!!g.value),A.value==="__clear__"?(P.clearParentTaskId=!0,G.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):A.value&&(P.parentTaskId=Number(A.value),G.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${A.value}`)),Q(A,!!A.value);let he=F.value;return he==="replace"?(P.tagIds=[...v],G.push(`\u6807\u7B7E\u8986\u76D6 (${v.size} \u9879)`)):he==="add"&&v.size>0?(P.addTagIds=[...v],G.push(`\u8FFD\u52A0\u6807\u7B7E (+${v.size})`)):he==="remove"&&v.size>0&&(P.removeTagIds=[...v],G.push(`\u79FB\u9664\u6807\u7B7E (-${v.size})`)),d.checked&&!S.classList.contains("hidden")&&(P.publishDrafts=!0,G.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:P,labels:G}},K=()=>{let T=L(),{labels:P}=z();if(T.length===0){b.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",w.disabled=!0;return}if(P.length===0){b.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${T.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,w.disabled=!0;return}b.textContent=`\u5C06\u66F4\u65B0 ${T.length} \u6761\u5DE5\u5355\u7684 ${P.length} \u9879\u6539\u52A8\uFF1A${P.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,w.disabled=!1};c.oninput=K,p.onchange=K,f.onchange=K,x.onchange=K,g.onchange=K,A.onchange=K,d.onchange=K,U.onchange=()=>{let T=U.value;if(j=T,T==="tier"&&!C?C="pro":T!=="tier"&&(C=null),T==="custom"&&E){let P=W.value||We(E),G=E.modelsByAdapter?.[P]||[];R(P,H?.getValue()||G[0]?.modelId||E.config?.defaultModel||"pro")}V(),K()},W.onchange=()=>{let T=W.value,P=H?.getValue()||"",G=E?.modelsByAdapter?.[T]||[],te=G.some(he=>he.modelId.toLowerCase()===P.toLowerCase());R(T,te?P:G[0]?.modelId||P),K()},F.onchange=()=>{Z(),K()};let ae=(T,P)=>{E=T,I=[...P],j="keep",C=null,v=new Set;let G=L(),te=I.length-G.length,he=G.filter(de=>de.status==="Draft").length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${I.length} \u6761\uFF09`;let ke=I.slice(0,12).map(de=>`#${de.id}`).join("\u3001");o.textContent=`${ke}${I.length>12?` \u7B49\u5171 ${I.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`,te>0?(r.textContent=`\u63D0\u793A\uFF1A\u6240\u9009\u5DE5\u5355\u4E2D\u5305\u542B ${te} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${G.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`,r.classList.remove("hidden")):r.classList.add("hidden"),l.reset(),c.value="";let le=[...new Set(G.map(de=>de.priority))];le.length===1?k.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${le[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:le.length>1?k.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...le)} ~ P${Math.max(...le)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:k.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",p.value="",f.value="",x.value="",W.innerHTML=T.adapters.map(de=>`<option value="${a(de.name)}">${a(de.displayName||de.name)} (${de.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),W.value=We(T);let ce=[...new Set(["default",...T.config.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...ce.map(de=>`<option value="${a(de)}">${de==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":de==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(de)}</option>`)].join(""),g.value="";let xe=new Set(I.map(de=>de.id)),we=T.snapshot.tasks.filter(de=>!de.isArchived&&!xe.has(de.id)&&de.status!=="Cancelled");A.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...we.map(de=>`<option value="${de.id}">#${de.id} [${a(je[de.status]||de.status)}] ${a(de.title)}</option>`)].join(""),A.value="",F.value="",y.classList.add("hidden"),he>0?(S.classList.remove("hidden"),d.checked=!1,$.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${he} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(S.classList.add("hidden"),d.checked=!1),V(),K(),Me("batchEditModal")},N=()=>{H?.destroy(),H=null,I=[],Te("batchEditModal")};return Ee({id:"batchEditModal",onClose:N}),document.getElementById("closeBatchEditModalBtn").onclick=N,document.getElementById("cancelBatchEditBtn").onclick=N,l.addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let{payload:P,labels:G}=z();if(P.taskIds.length===0){h("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(G.length===0){h("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(j==="custom"){let he=!!H?.isCustomValue(),ke=!!H?.shouldSaveCustom();he&&ke&&P.adapterName&&P.model&&await e.saveModel(P.adapterName,P.model,P.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}w.disabled=!0,w.textContent="\u6B63\u5728\u5E94\u7528...";let te=await e.batchUpdateTasks(P);if(te.failedTasks&&te.failedTasks.length>0){let he=te.failedTasks[0];h(`${te.message}\uFF08\u4F8B\u5982 #${he.taskId}\uFF1A${he.error}\uFF09`)}else h(te.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${te.updatedCount} \u6761\u5DE5\u5355`);N(),await t(te.updatedCount>0)}catch(P){h(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${P.message}`)}finally{w.disabled=!1,w.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:ae,refresh:T=>{E=T,s.classList.contains("hidden")||(H?.setState({boardState:T}),V())},close:N}}function cs(e,t){return t.priority-e.priority||e.id-t.id}function us(e,t){if(e.length<=1)return{nodes:e.map(u=>({task:u,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(u.dependencyIds||[]).filter(S=>S!==u.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(u=>u.id)),s=new Map(e.map(u=>[u.id,u])),i=new Map,o=new Map,r=new Map,l=new Map,c=new Map;for(let u of e)i.set(u.id,[]),o.set(u.id,[]),r.set(u.id,[]),l.set(u.id,0),c.set(u.id,[]);let k=new Map,p=(u,S)=>{let d=k.get(u);if(d)return d;if(S.has(u))return new Set;S.add(u);let $=new Set,b=t?.get(u);if(b)for(let w of b.dependencyIds||[])if(n.has(w))$.add(w);else for(let E of p(w,S))$.add(E);return S.delete(u),k.set(u,$),$},f=!1;for(let u of e){let S=new Set,d=i.get(u.id),$=o.get(u.id),b=r.get(u.id);for(let w of u.dependencyIds||[])if(w!==u.id){if(n.has(w))d.includes(w)||d.push(w),S.add(w);else if(b.includes(w)||b.push(w),t){let E=p(w,new Set);for(let I of E)I!==u.id&&!d.includes(I)&&!$.includes(I)&&($.push(I),S.add(I))}}for(let w of S)f=!0,c.get(w).push(u.id),l.set(u.id,(l.get(u.id)||0)+1)}let x=new Map,g=[];for(let u of e)x.set(u.id,0),(l.get(u.id)||0)===0&&g.push(u);let A=()=>{g.sort((u,S)=>(x.get(u.id)||0)-(x.get(S.id)||0)||cs(u,S))};A();let U=[];for(;g.length>0;){let u=g.shift();U.push(u.id);let S=x.get(u.id)||0,d=!1;for(let $ of c.get(u.id)||[]){let b=Math.max(x.get($)||0,S+1);x.set($,b);let w=(l.get($)||0)-1;l.set($,w),w===0&&(g.push(s.get($)),d=!0)}d&&A()}let M=new Set(U),q=U.reduce((u,S)=>Math.max(u,x.get(S)||0),0),W=e.filter(u=>!M.has(u.id)),D=W.length>0;D&&W.sort((u,S)=>(l.get(u.id)||0)-(l.get(S.id)||0)||cs(u,S));let X=[];for(let u of U)X.push({task:s.get(u),waveIndex:x.get(u)||0,inSiblingDeps:i.get(u)||[],indirectSiblingDeps:o.get(u)||[],externalDeps:r.get(u)||[],inCycle:!1});let F=U.length>0?q+1:0;for(let u of W)X.push({task:u,waveIndex:F,inSiblingDeps:i.get(u.id)||[],indirectSiblingDeps:o.get(u.id)||[],externalDeps:r.get(u.id)||[],inCycle:!0});let y=X.length>0?Math.max(...X.map(u=>u.waveIndex))+1:0;return{nodes:X,waveCount:y,hasInternalDeps:f,hasCycle:D}}var Aa=25*1024*1024;function Xt(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function gs(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function ps(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=Ra(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${s}${i}`,{type:e.type||"application/octet-stream"})}function Ra(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function qt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(ps(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(ps(s))}return t}function Ha(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function en(e,t,n){let s=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){h(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){h(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>Aa){h(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),o++}return s}function Nn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(k=>k.isImage),i=e.filter(k=>!k.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(k=>{let p=t.getCachedAttachmentPreviewUrl(k),f=p?`src="${a(p)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(k.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(k.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${a(k.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(k.id)}" ${f} alt="${a(k.fileName)}" loading="lazy" />
                ${p?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(k.fileName)} (${Xt(k.sizeBytes)})">${a(k.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(k.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(k=>`
          <div class="att-file-row" data-att-id="${a(k.id)}">
            <span class="att-file-icon">${gs(k)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(k.fileName)}">${a(k.fileName)}</span>
              <span class="att-size">${Xt(k.sizeBytes)} \xB7 ${a(k.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(k.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${c}</div>`}function hn(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${gs(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${Xt(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${i}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${Xt(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function Da(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=s.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function Wt(e,t,n,s){let i=new Map(t.map(o=>[o.id,o]));Da(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?tn(l,n):n.downloadAttachment(l).catch(c=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&mt(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(c=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(c=>h(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(c=>h(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var ms=!1;function tn(e,t,n){let s=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),k=document.getElementById("closeLightboxBtn");if(!s||!i||!o||!r)return;o.textContent=`${e.fileName} (${Xt(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let p=n||t.getCachedAttachmentPreviewUrl(e);p?i.src=p:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(x=>{i.src=x}).catch(x=>{h(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${x.message}`)}));let f=()=>{Te("imageLightbox")};ms||(ms=!0,Ee({id:"imageLightbox",onClose:f})),k&&(k.onclick=f),l&&(l.onclick=()=>mt(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch(x=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${x.message}`))}),Me("imageLightbox")}function Pt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=Ha(s.dataTransfer);i.length>0&&t(i)}}function vn(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function yn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",k=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(k)} (${n}%)</span>
        ${c}
      </span>
    `;if(t==="detail"){let p=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&p.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&p.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&p.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(l)}">
        <div class="subtask-progress-head">
          <span>${p.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${a(k)} ${c}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function fs(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function hs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function vs(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function ys(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,o=1/n*100,l=t.find(k=>k.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let k=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),p=Math.min(.95,Math.max(.08,k/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*p))),basePct:i,spanPct:o,currentStepEstMs:l}}let c=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function nn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ke(Math.max(0,(s-n)/1e3))}function Fa(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${De(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${De(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(i)}${a(o)}</span>`}).join("")}
    </div>
  `}function bn(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),o=Array.from({length:s},(p,f)=>`<span class="merge-stage-seg ${f+1<i?"is-done":f+1===i?"is-active":""}"></span>`).join(""),r=nn(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${De(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${a(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",k=n&&n.status==="Running"?sn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${a(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(r)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${k}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${De(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function sn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=vs(e);if(e.status==="Running"){let o=ys(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",p=e.plannedSteps?.find(M=>M.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,f=e.startedAtUtc||"",x=e.estimatedTotalMs||0,g=nn(f),A=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${De(e.estimatedRemainingMs)}`:"",U=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||p}`)}">
        <div class="test-progress-head">
          <span>${a(i)} \xB7 <strong>${a(p)}</strong> (${a(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(f)}"
            data-live-est-ms="${x>0?x:""}">${a(g)}${a(A)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${U}"
            style="width:${o.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||f)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Fa(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${De(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${a(i)}\u6392\u961F <strong>${a(o)}</strong></span>
          <span class="test-progress-meta">${a(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=nn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function bs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,c)=>`<span class="merge-stage-seg ${c+1<s?"is-done":c+1===s?"is-active":""}"></span>`).join(""),o=nn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${De(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${De(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function $s(e){if(!e)return"";let t=vs(e),n=ys(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=nn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,k=c?`
      <div class="test-step-list">
        ${c.map(f=>{let x=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",g=f.status==="Succeeded"?"\u2713":f.status==="Running"?"\u27F3":f.status==="Failed"?"\u2715":"\u25CB",A="";if(f.actualDurationMs)A=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` \xB7 exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let U=f.estimatedDurationMs?` / \u9884\u8BA1 ~${De(f.estimatedDurationMs)}`:"";A=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(U)}">\u8FDB\u884C\u4E2D${a(U)}</span>`}else f.estimatedDurationMs?A=`\u9884\u8BA1 ~${De(f.estimatedDurationMs)}`:A=f.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${x}" title="${a(f.command)}">
              <span>${g} [${f.index}] <strong>${a(f.shortLabel)}</strong> <span class="text-faint mono">${a(f.command)}</span></span>
              <span class="test-progress-meta">${A}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,x)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"\u2713":"\u2715"} [${x+1}] ${a(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} \xB7 ${(f.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",p=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${De(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${De(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}\u8FDB\u5EA6\uFF08${a(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${o?` \xB7 ${a(o)}`:""}${a(p)}</span>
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
        ${k}
      </div>
    </div>
  `}var on=null,ks=new Map,$n=new Set,an=new Map,bt=0;function ws(){on=null,bt=0}function Ss(){if(on===null)return!1;if(bt>0)return!0;let e=an.get(on);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Ms(e,t,n,s){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),c=document.getElementById("detailId");c.textContent=`#${r.id}`,c.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,c.onclick=()=>mt(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let k=document.getElementById("detailStatus");if(k.textContent=je[r.status]||r.status,k.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(on===r.id&&!!l.querySelector("#detailSlotTop"))){on=r.id,l.innerHTML=`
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
    `;let U=ks.get(r.id);if(U){let M=document.getElementById("commitInspectArea");M&&(M.innerHTML=Ps(U))}Ua(r.id,t,n)}let f=l.scrollTop,x=document.getElementById("detailMsgList"),g=x.scrollTop;xs(e,t,n,s,o),l.scrollTop=f,x.scrollTop=g,document.getElementById("detailDrawer").classList.contains("hidden")&&Me("detailDrawer")}function xs(e,t,n,s,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:c,mergeWaiterConnected:k,pendingMergeRetry:p,isStaleSession:f,sessionActivity:x}=e,g=o.task,A=[];if(["Done","Cancelled"].includes(g.status)||A.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),g.status==="Draft"&&A.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),g.status==="Queued"){let _=(o.prerequisites||[]).filter(ze=>ze.status!=="Done"&&ze.status!=="Cancelled"),Fe=_.length>0,at=Fe?`\u524D\u7F6E\u4F9D\u8D56 ${_.map(ze=>`#${ze.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";A.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Fe?"disabled":""} title="${a(at)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}g.status==="Waiting"&&A.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&A.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),g.status==="PlanReady"&&A.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&A.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&A.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let U=g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,M=r==="NotFound";g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(f||U||M)&&A.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(g.status==="Failed"||g.status==="Cancelled")&&A.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),A.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),A.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let W=(o.subtasks?.length||0)>0;g.isArchived?(A.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),W&&A.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(A.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),W&&A.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let D=[];g.isArchived&&D.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Ae(g.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),p&&D.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let X=s.schedules.filter(_=>_.hasOverlapWarning&&_.lastTaskId===g.id);for(let _ of X)D.push(`<div class="banner banner-err">\u26A0 ${a(_.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${_.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);U?D.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):M?D.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&D.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&D.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let F=s.activeMerge&&s.activeMerge.taskId===g.id?s.activeMerge:null,y=g.status==="MergeQueued"||F?bs(F,s.mergeQueueEntry):"",u=$s(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${A.join("")}</div>
    ${D.join("")}
    ${y}
    ${u}
  `;let S=o.tags?.length?o.tags.map(_=>`<span class="tag tag-custom" style="border-color:${a(_.color)};color:${a(_.color)};">${a(_.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',d=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${a(je[o.parentTask.status]||o.parentTask.status)}] ${a(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',$=g.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(_=>`#${_}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${a(g.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${a(fn(g.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${g.waitReason?`<br/>\u539F\u56E0\uFF1A${a(g.waitReason)}`:""}
      </div>
    `:"",b=g.scheduledTaskId?s.schedules.find(_=>_.id===g.scheduledTaskId):null,w=g.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${a(b?`${b.name} (#${b.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${a(g.scheduledIssueKey)}</span>`:""}
        ${ja(b)}
      </div>
    `:"",E=g.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${k?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",I=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),j=I.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${I.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${I.map(_=>`<code>${a(_)}</code>`).join("\u3001")}</div>`:"",C=Oa(o.stageSpans||[]),v=o.attachments||[],H=o.workspaceFiles||[],L=o.storageDirPath||"",V=!["Done","Cancelled"].includes(g.status)&&!g.isArchived,R=g.walkthroughDocPath?H.find(_=>_.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):H.find(_=>_.role==="walkthrough"),Z=g.planDocPath?H.find(_=>_.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):H.find(_=>_.role==="plan"),z=g.requireWalkthrough||R?`
      <div class="section">
        <div class="wt-banner-card ${R?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${R?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${R?`${a(R.relativePath)} \xB7 ${(R.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${a(Ae(R.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${R?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${V?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${R?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",K=H.filter(_=>!_.isImage),ae=K.length>0?`
      <div class="ws-file-list">
        ${K.map(_=>{let Fe=_.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':_.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':_.isMarkdown?'<span class="tag">MD</span>':_.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',at=_.sizeBytes<1024?`${_.sizeBytes} B`:`${(_.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(_.relativePath)}" data-ws-istext="${_.isText?"1":"0"}" title="${a(_.storagePath)}">
                ${Fe}
                <span class="ws-file-path">${a(_.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${at}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${_.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(_.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${_.isText&&V?`<button type="button" class="btn btn-xs" data-ws-edit="${a(_.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(_.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${V?`<button type="button" class="btn btn-xs" data-ws-delete="${a(_.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",N=v.filter(_=>_.isImage),O=H.filter(_=>_.isImage&&!N.some(Fe=>Fe.id===_.attachmentId)),T=v.filter(_=>!_.isImage&&!H.some(Fe=>Fe.attachmentId===_.id)),P=[...N,...T],G=P.length>0?Nn(P,t,{canDelete:V}):"",te=O.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${O.map(_=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(_.relativePath)}" title="${a(_.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${a(_.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(_.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(_.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(_.relativePath)}">\u2B07</button>
              ${V?`<button type="button" class="btn btn-xs" data-ws-delete="${a(_.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",he=Math.max(H.length,v.length),ke=he===0?`<div class="text-muted" style="font-size:12px;">${V?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",le=g.contextRefs||[],ce=g.excludedScopes||[],xe=g.changedFiles||[],we=o.parentContext,ge=!!we?.sharedContextDocRelativePath||le.length>0||ce.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${we?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${we.parentTaskId}/${a(we.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${we?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${we.parentTaskId} / ${a(we.sharedContextDocRelativePath)}${we.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(we.sharedContextTotalBytes/1024).toFixed(1)} KB${we.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${le.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${le.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${le.map(_=>a(_)).join(`
`)}</div>`:""}
          ${ce.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${ce.map(_=>`<span class="tag">${a(_)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",He=xe.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${xe.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${xe.map(_=>a(_)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${z}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${a(g.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${ge}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${he}\uFF09</h3>
        <div class="action-bar">
          ${Z?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${V?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${L?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(L)}">\u{1F4C1} ${a(L)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${ae}
      <div id="detailTaskAttGallery">${G}</div>
      ${te}
      ${ke}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${S}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${d}</div>
        ${w}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${g.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":g.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${g.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${g.priority} \xB7 ${g.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${a(g.adapterName)} / <strong>${a(g.model)}</strong>${Na(g.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${a(g.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${g.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${E}
        ${$}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${a(g.sessionTitle||"-")}${r?` [${a(r)}]`:""}${Wa(x)}<br/>
          ${x?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${a(Ae(x.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${a(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${j}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${a(g.branchName||"-")}<br/>${a(g.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${g.mergedCommitHash?`\u4E3B\u5E72\uFF1A${a(g.mergedCommitHash)}`:g.deliveredBranchHash?`\u5206\u652F\uFF1A${a(g.deliveredBranchHash)}`:"-"}
        </div>
        ${g.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${a(g.planSummary)}${g.planDocPath?`
${a(g.planDocPath)}`:""}</div>`:""}
        ${g.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(g.walkthroughDocPath)}</div>`:""}
        ${g.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${a(g.completionSummary)}</div>`:""}
        ${He}
        ${g.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${a(g.lastError)}</div>`:""}
      </div>
    </div>
    ${C}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(_=>!_.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let Re=document.getElementById("detailMsgList"),Le=[];Re.innerHTML=(o.messages||[]).length>0?o.messages.map(_=>{let Fe=_.senderRole==="User"?"\u7528\u6237":_.fromTaskId?`\u5DE5\u5355 #${_.fromTaskId}`:_.senderRole,at=_.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':_.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',ze=_.attachments||[];ze.length>0&&Le.push(...ze);let Ue=ze.length>0?`<div class="msg-attachments">${Nn(ze,t,{canDelete:!1,compact:!0})}</div>`:"",yt=_.content?`<div class="msg-body">${a(_.content)}</div>`:ze.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${_.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(Fe)}</strong> \xB7 <span class="tag">${a(ls[_.kind]||_.kind)}</span> ${at}</span>
              <span class="text-muted">${Ae(_.createdAtUtc)}</span>
            </div>
            ${yt}
            ${Ue}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',Le.length>0&&Wt(Re,Le,t);let Ve=new Map(s.allTasksById);for(let _ of o.subtasks||[])Ve.set(_.id,_);let ie=(o.subtasks||[]).filter(_=>!_.isArchived),J=(o.subtasks||[]).filter(_=>_.isArchived),pe=o.subtaskProgress||vn(o.subtasks||[]),ye=yn(pe,"detail"),Be=_=>{if(_.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Fe=us(_,Ve),at=Fe.hasInternalDeps&&Fe.waveCount>1,ze=new Map;for(let et of Fe.nodes)ze.set(et.waveIndex,(ze.get(et.waveIndex)||0)+1);let Ue=-1,yt=[];Fe.hasCycle&&yt.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let et of Fe.nodes){if(at&&et.waveIndex!==Ue){Ue=et.waveIndex;let wt=ze.get(et.waveIndex)||1,Bn=et.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${et.waveIndex+1} \u6279${wt>1?` \xB7 \u53EF\u5E76\u884C \xD7${wt}`:""}`;yt.push(`<div class="wave-group-head"><span class="wave-pill">${a(Bn)}</span></div>`)}let rt=et.task,nt=[...et.inSiblingDeps.map(wt=>Ts(wt,Ve,!1)),...et.externalDeps.map(wt=>Ts(wt,Ve,!0))].join("");yt.push(`
        <div class="subtask-row" data-jump-task="${rt.id}">
          <span class="task-key task-key-sm">#${rt.id}</span>
          <span class="status-badge st-${a(rt.status)}">${a(je[rt.status]||rt.status)}</span>
          <span style="flex:1;min-width:120px;">${a(rt.title)}</span>
          ${nt}
          ${rt.mergedCommitHash?`<span class="tag tag-hash">${a(vt(rt.mergedCommitHash))}</span>`:""}
          ${!rt.mergedCommitHash&&rt.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${a(vt(rt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return yt.join("")},Ce=$n.has(g.id),ue=J.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${J.length})</span>
        <span>${Ce?"\u25BE":"\u25B8"}</span>
      </button>
      ${Ce?`<div class="stack-sm">${Be(J)}</div>`:""}
    `:"",ee=o.prerequisites.length?o.prerequisites.map(_=>`
        <div class="subtask-row" data-jump-task="${_.taskId}">
          <span class="task-key task-key-sm">#${_.taskId}</span>
          <span class="status-badge st-${a(_.status)}">${a(je[_.status]||_.status)}</span>
          <span>${a(_.title)}</span>
          ${_.mergedCommitHash?`<span class="tag tag-hash">${a(vt(_.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',se=o.dependents.length?o.dependents.map(_=>`<button type="button" class="link-chip" data-jump-task="${_.id}">#${_.id} ${a(_.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ie.length}${J.length>0?` \xB7 \u5DF2\u5F52\u6863 ${J.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ye}
      <div class="stack-sm">${Be(ie)}</div>
      ${ue}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${ee}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${se}</div>
    </div>
  `;let Se=g.status!=="Done"&&g.status!=="Cancelled",Ne=document.getElementById("detailSlotCancel");Se&&!Ne.querySelector("#actCancel")?Ne.innerHTML=`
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
    `:Se||(Ne.innerHTML="");let tt=o.events.slice().reverse().map(_=>`
    <div class="event-item">
      <div class="event-time">${Ae(_.createdAtUtc)} \xB7 ${a(_.kind)}</div>
      <div>${a(_.message)}</div>
      ${_.detail?`<pre class="event-detail">${a(_.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${tt}</div>
    </div>
  `,qa(g,i,t,n,e,s)}function Na(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${a(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${a(t)} \u6863\u4F4D</span>`}return""}function Ts(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${je[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function Oa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let c=l/s*100,k=Ft[r.status]||"#64748b",p=`${je[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Ke(l)}`;return`<div style="width:${c.toFixed(2)}%;background:${k};height:100%;" title="${a(p)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Ft[r.status]||"#64748b"};margin-right:5px;"></i>${a(je[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Ae(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Ae(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Ke(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Ke(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Ps(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${a(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(s.shortHash)}</span>
          <span>${a(s.subject)}</span>
          <span class="text-muted">${a(s.author)} \xB7 ${Ae(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${a(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function Ua(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let U=document.getElementById("commitInspectArea");U.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let M=await t.inspectCommits(e);ks.set(e,M),U.innerHTML=Ps(M)}catch(M){U.innerHTML=`<div class="banner banner-err">${a(M.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),k=document.getElementById("msgAddFileBtn"),p=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),x=()=>an.get(e)||[],g=()=>{if(!r)return;let U=x();r.classList.toggle("hidden",U.length===0&&bt===0);let M=bt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${bt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=hn(U,t)+M,Wt(r,U,t,{onRemovePending:async q=>{let W=x().filter(D=>D.id!==q.id);an.set(e,W),g(),await t.deleteAttachment(q.id).catch(()=>{})}})},A=async U=>{if(U.length!==0){bt+=U.length,g();try{let M=x(),q=await en(U,t,{maxCount:10,currentCount:M.length});q.length>0&&(an.set(e,[...M,...q]),h(`\u5DF2\u9644\u52A0 ${q.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(M){h(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${M.message}`)}finally{bt=Math.max(0,bt-U.length),g()}}};g(),c&&p&&(c.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let U=p.files?Array.from(p.files):[];U.length>0&&A(U)}),k&&f&&(k.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let U=f.files?Array.from(f.files):[];U.length>0&&A(U)}),o&&Pt(o,U=>{A(U)}),l&&l.addEventListener("paste",U=>{let M=qt(U.clipboardData);M.length>0&&(U.preventDefault(),A(M))}),i&&(i.onsubmit=U=>{U.preventDefault(),(async()=>{try{if(bt>0){h("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let M=document.getElementById("msgKind").value,q=document.getElementById("msgContent"),W=q.value.trim(),D=x();if(!W&&D.length===0){h("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,W,M,D.map(X=>X.id)),q.value="",an.delete(e),g(),h(D.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${D.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(M){h(`\u53D1\u9001\u5931\u8D25\uFF1A${M.message}`)}})()})}function qa(e,t,n,s,i,o){let r=(w,E)=>{let I=document.getElementById(w);I&&(I.onclick=()=>{E().catch(j=>h(j.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),k=document.getElementById("detailTaskAttGallery"),p=i.detail.attachments||[];k&&p.length>0&&Wt(k,p,n,{onDelete:async w=>{await n.deleteAttachment(w.id),h(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${w.fileName}`),await s.onRefresh()}});let x=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=i.detail.workspaceFiles||[],A=e.walkthroughDocPath?g.find(w=>w.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(w=>w.role==="walkthrough"),U=e.planDocPath?g.find(w=>w.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(w=>w.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(w=>{w.onclick=()=>{let E=w.dataset.openTestLog;E&&s.onOpenTestLogFile(E)}});let M=document.getElementById("detailOpenTaskLogsBtn");M&&(M.onclick=()=>s.onOpenTaskLogs(e.id));let q=async()=>{let w=await n.openTaskStorageFolder(e.id);h(w.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",q),r("detailOpenStorageDirBtn",q);let W=document.getElementById("detailCopyStorageDirBtn");W&&i.detail.storageDirPath&&(W.onclick=()=>mt(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let D=document.getElementById("detailReadWalkthroughBtn");D&&A&&(D.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!x,onSaved:s.onRefresh}));let X=document.getElementById("detailEditWalkthroughBtn");X&&(X.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let F=document.getElementById("detailReadPlanBtn");F&&U&&(F.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:U.relativePath,mode:"preview",readOnly:!x,onSaved:s.onRefresh}));let y=document.getElementById("detailReadParentContextBtn"),u=i.detail.parentContext;y&&u?.sharedContextDocRelativePath&&(y.onclick=()=>s.onOpenDocument({taskId:u.parentTaskId,taskTitle:u.parentTitle,relativePath:u.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let S=document.getElementById("detailNewDocBtn");if(S&&(S.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsOpen||"",I=w.dataset.wsIstext==="1";E&&(I?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!x,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,E).catch(j=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${j.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsPreview||"";E&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!x,onSaved:s.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsEdit||"";E&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsOpenImg||"",I=g.find(j=>j.relativePath===E);!E||!I||n.getTaskFileUrl(e.id,E,I.mimeType).then(j=>{let C={id:I.attachmentId||`file:${e.id}:${E}`,taskId:e.id,ownerKind:"Task",fileName:I.fileName,mimeType:I.mimeType,sizeBytes:I.sizeBytes,isImage:!0,storagePath:I.storagePath,relativePath:I.relativePath,createdAtUtc:I.updatedAtUtc,downloadUrl:j};tn(C,n,j)}).catch(j=>h(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${j.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsDownload||"";E&&n.downloadTaskFile(e.id,E).catch(I=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${I.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(w=>{w.onclick=()=>{let E=w.dataset.wsDelete||"";E&&n.deleteTaskFile(e.id,E).then(()=>(h(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${E}`),s.onRefresh())).catch(I=>h(`\u5220\u9664\u5931\u8D25\uFF1A${I.message}`))}})),x&&c){let w=async v=>{if(v.length!==0)try{let H=await en(v,n,{taskId:e.id,maxCount:50,currentCount:p.length});H.length>0&&(h(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${H.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(H){h(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${H.message}`)}};Pt(c,v=>{w(v)});let E=document.getElementById("detailAddImgBtn"),I=document.getElementById("detailAddFileBtn"),j=document.getElementById("detailAttImgInput"),C=document.getElementById("detailAttFileInput");E&&j&&(E.onclick=()=>{j.value="",j.click()},j.onchange=()=>{let v=j.files?Array.from(j.files):[];v.length>0&&w(v)}),I&&C&&(I.onclick=()=>{C.value="",C.click()},C.onchange=()=>{let v=C.files?Array.from(C.files):[];v.length>0&&w(v)})}let d=document.getElementById("actCreateSub");d&&(d.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>mt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let b=document.getElementById("toggleArchivedSubsBtn");b&&(b.onclick=()=>{$n.has(e.id)?$n.delete(e.id):$n.add(e.id),xs(i,n,s,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(w=>{w.onclick=()=>s.onSelectTask(Number(w.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(w=>{w.onclick=E=>{E.stopPropagation(),s.onSelectTask(Number(w.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),h(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let w=await n.archiveTask(e.id,!0,!1);h(w.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let w=await n.archiveTask(e.id,!0,!0);h(w.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let w=await n.archiveTask(e.id,!1,!1);h(w.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let w=await n.archiveTask(e.id,!1,!0);h(w.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let w=document.getElementById("cancelPolicy").value,E=document.getElementById("cancelCleanWt").checked,I=await n.cancelTask(e.id,w,E),j=Array.isArray(I?.cancelled)?I.cancelled.length:Array.isArray(I?.cancelledIds)?I.cancelledIds.length:1;h(j>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${j-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),h("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function Wa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ja(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=Jt(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Ae(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Es(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function Bs(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function It(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${a(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let k=i.length,p=Es(t,l),f=a(r||""),x=c?` title="${a(c)}"`:"";return p?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(p)}" alt="${f}"${x} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):Bs(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${f}"${x} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${f||a(l)}]</span>`),`\0MEDIA${k}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let k=i.length,p=a(r),f=c?` title="${a(c)}"`:"",x=Es(t,l);return x?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(x)}"${f}>${p}</a>`):Bs(l)?i.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${f}>${p}</a>`):l.startsWith("#")?i.push(`<a href="${a(l)}"${f}>${p}</a>`):i.push(`<span class="md-file-ref"${f}>${p} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${k}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),s}function On(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Is(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=On(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Tn(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<s.length;){let r=s[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let p=l[1],f=l[2]||"",x=[];for(o++;o<s.length&&!new RegExp(`^\\s*${p[0]}{${p.length},}\\s*$`).test(s[o]);)x.push(s[o]),o++;o<s.length&&o++;let g=f?`<div class="md-code-head"><span>${a(f)}</span></div>`:"";i.push(`<div class="md-code-block">${g}<pre><code>${a(x.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let p=c[1].length;i.push(`<h${p}>${It(c[2],n)}</h${p}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let p=[];for(;o<s.length&&/^\s*>\s?/.test(s[o]);)p.push(s[o].replace(/^\s*>\s?/,"")),o++;let f=p[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(f){let x=f[1].toUpperCase(),g={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},A=[f[2],...p.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${x.toLowerCase()}"><div class="md-alert-title">${g[x]||x}</div><div class="md-alert-body">${Tn(A,t)}</div></div>`)}else i.push(`<blockquote>${Tn(p.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<s.length&&Is(s[o+1])){let p=On(r);o+=2;let f=[];for(;o<s.length&&s[o].trim()&&s[o].includes("|");)f.push(On(s[o])),o++;let x=p.map(A=>`<th>${It(A,n)}</th>`).join(""),g=f.map(A=>`<tr>${p.map((U,M)=>`<td>${It(A[M]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${x}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let p=[];for(;o<s.length&&/^\s*[-*+]\s+/.test(s[o]);){let f=s[o].replace(/^\s*[-*+]\s+/,""),x=f.match(/^\[( |x|X)\]\s+(.*)$/);if(x){let g=x[1].toLowerCase()==="x";p.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${It(x[2],n)}</span></li>`)}else p.push(`<li>${It(f,n)}</li>`);o++}i.push(`<ul>${p.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let p=[];for(;o<s.length&&/^\s*\d+\.\s+/.test(s[o]);){let f=s[o].replace(/^\s*\d+\.\s+/,"");p.push(`<li>${It(f,n)}</li>`),o++}i.push(`<ol>${p.join("")}</ol>`);continue}let k=[];for(;o<s.length&&s[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[o])&&!/^#{1,6}\s+/.test(s[o])&&!/^\s*>\s?/.test(s[o])&&!/^\s*[-*+]\s+/.test(s[o])&&!/^\s*\d+\.\s+/.test(s[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[o])&&!(s[o].includes("|")&&o+1<s.length&&Is(s[o+1]));)k.push(s[o]),o++;i.push(`<p>${k.map(p=>It(p,n)).join("<br/>")}</p>`)}return i.join(`
`)}var kn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,Cs=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function Ls(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),k=document.getElementById("docInsertImgBtn"),p=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),x=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),A=document.getElementById("docPreviewPane"),U=document.getElementById("docEditorPane"),M=document.getElementById("docEditorTextarea"),q=document.getElementById("docSaveBtn"),W=document.getElementById("docCopyPathBtn"),D=document.getElementById("docDownloadBtn"),X=document.getElementById("closeDocViewerBtn"),F=0,y="",u=null,S="preview",d=!1,$=!1,b="",w="",E,I=()=>t.classList.contains("hidden")||d||S!=="edit"?!1:M.value!==w||i.value.trim()!==b,j=async(z,K)=>{if(o)try{let N=((await e.listTaskFiles(z)).files||[]).filter(O=>O.isText||O.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...N.map(O=>`<option value="${a(O.relativePath)}">${a(O.relativePath)}</option>`)].join(""),K&&N.some(O=>O.relativePath.toLowerCase()===K.toLowerCase())){let O=N.find(T=>T.relativePath.toLowerCase()===K.toLowerCase());o.value=O?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},C=(z,K)=>{z.querySelectorAll("img[data-md-rel-img]").forEach(ae=>{let N=ae.dataset.mdRelImg||"";N&&e.getTaskFileUrl(K,N).then(O=>{ae.src=O,ae.style.cursor="zoom-in",ae.onclick=()=>{let T={id:`file:${K}:${N}`,ownerKind:"Task",fileName:N.split("/").pop()||N,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:N,createdAtUtc:"",downloadUrl:O};tn(T,e,O)}}).catch(()=>{ae.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${N}]`})}),z.querySelectorAll("a[data-md-rel-link]").forEach(ae=>{ae.onclick=N=>{N.preventDefault();let O=ae.dataset.mdRelLink||"";if(!O)return;let T=O.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(T)?R({taskId:K,taskTitle:y,relativePath:O,mode:"preview",readOnly:d,onSaved:E}):e.downloadTaskFile(K,O).catch(G=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${G.message}`))}})},v=()=>{let z=(i.value||u?.relativePath||"").trim(),K=M.value;!z||/\.(md|markdown)$/i.test(z)?(A.innerHTML=K.trim()?`<article class="md-body">${Tn(K,{currentRelativePath:z})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',C(A,F)):A.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(z)}</span></div><pre><code>${a(K)}</code></pre></div>`},H=()=>{let z=!d;l.classList.toggle("hidden",!z),q.classList.toggle("hidden",!z||S!=="edit"),c.classList.toggle("hidden",!z||S!=="edit"),k.classList.toggle("hidden",!z||S!=="edit"),g.classList.toggle("hidden",!z||S!=="edit"),r.classList.toggle("active",S==="preview"),l.classList.toggle("active",S==="edit"),i.readOnly=!z||!$&&S==="preview",S==="preview"?(A.classList.remove("hidden"),U.classList.add("hidden"),v()):(A.classList.add("hidden"),U.classList.remove("hidden"),M.focus())},L=z=>{let K=M.selectionStart??M.value.length,ae=M.selectionEnd??M.value.length,N=M.value.slice(0,K),O=M.value.slice(ae);M.value=`${N}${z}${O}`;let T=K+z.length;M.selectionStart=T,M.selectionEnd=T,M.focus()},Q=async z=>{if(!F||d||z.length===0)return;let K=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let ae of z)try{let N=(ae.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),O=K?`${K}/assets/${N}`:`assets/${N}`,T=await e.uploadAttachment(ae,{taskId:F,relativePath:O,overwrite:!0}),P=T.relativePath||O,G=K&&P.startsWith(`${K}/`)?`./${P.slice(K.length+1)}`:`./${P}`,te=T.isImage?`
![${T.fileName}](${G})
`:`
[${T.fileName}](${G})
`;L(te),h(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${P}`)}catch(N){h(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${N.message}`)}},V=async()=>{let z=i.value.trim();if(!z){h("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}q.disabled=!0;try{let K=await e.writeTaskTextFile(F,z,{content:M.value,markAsPlan:f.checked,markAsWalkthrough:x.checked});u=K.file,$=!1,i.value=K.file.relativePath,b=K.file.relativePath,w=M.value,s.textContent=K.file.storagePath,h(`\u5DF2\u4FDD\u5B58 ${K.file.relativePath}`),j(F,K.file.relativePath),E&&await E(),S="preview",H()}catch(K){h(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${K.message}`)}finally{q.disabled=!1}},R=async z=>{if(F=z.taskId,y=z.taskTitle,d=!!z.readOnly,E=z.onSaved,u=null,n.textContent=`\u5DE5\u5355 #${z.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${z.taskTitle}`,f.checked=!!z.defaultMarkAsPlan,x.checked=!!z.defaultMarkAsWalkthrough,j(z.taskId,z.relativePath),z.relativePath){i.value=z.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",A.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Me("docViewerModal");try{let K=await e.readTaskTextFile(z.taskId,z.relativePath);u=K.file,$=!1,i.value=K.file.relativePath,s.textContent=K.file.storagePath,M.value=K.content,b=K.file.relativePath,w=K.content,f.checked=z.defaultMarkAsPlan||K.file.role==="plan",x.checked=z.defaultMarkAsWalkthrough||K.file.role==="walkthrough",S=d?"preview":z.mode||"preview"}catch(K){!d&&z.mode==="edit"?($=!0,M.value=z.initialTemplate==="walkthrough"?kn:z.initialTemplate==="plan"?Cs:"",b=i.value.trim(),w=M.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",S="edit"):(A.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${a(K.message)}</div>`,S="preview")}}else $=!0,i.value=z.initialTemplate==="walkthrough"?"walkthrough.md":z.initialTemplate==="plan"?"plan.md":"docs/notes.md",M.value=z.initialTemplate==="walkthrough"?kn:z.initialTemplate==="plan"?Cs:`# \u6587\u6863\u6807\u9898

`,b=i.value.trim(),w=M.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",S=d?"preview":"edit",Me("docViewerModal");H()},Z=()=>{Te("docViewerModal")};return Ee({id:"docViewerModal",onClose:Z,hasUnsavedChanges:I,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let z=o.value;if(!(!z||!F)){if(I()){h("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=u?.relativePath||"";return}R({taskId:F,taskTitle:y,relativePath:z,mode:"preview",readOnly:d,onSaved:E})}}),r.onclick=()=>{S="preview",H()},l.onclick=()=>{d||(S="edit",H())},c.onclick=()=>{M.value.trim()&&!M.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?L(`

${kn}`):M.value.trim()||(M.value=kn),x.checked=!0,i.value.trim()||(i.value="walkthrough.md")},k.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let z=p.files?Array.from(p.files):[];z.length>0&&Q(z)},Pt(M,z=>{Q(z)}),M.addEventListener("paste",z=>{let K=qt(z.clipboardData);K.length>0&&(z.preventDefault(),Q(K))}),M.addEventListener("keydown",z=>{(z.ctrlKey||z.metaKey)&&z.key.toLowerCase()==="s"&&(z.preventDefault(),!d&&S==="edit"&&V())}),q.onclick=()=>{V()},W.onclick=()=>{let z=u?.storagePath||i.value.trim();z&&mt(z,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},D.onclick=()=>{let z=u?.relativePath||i.value.trim();!z||!F||e.downloadTaskFile(F,z).catch(K=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${K.message}`))},X.onclick=Z,{openDocument:R,close:Z}}var As=null;function Rs(){As===null&&(As=window.setInterval(jt,1e3))}function jt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let c=l/1e3,k=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ke(c)})${r}`):k>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u7EA6\u5269 ${Ke(k)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${Ke(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),c=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${c}%`})}function Hs(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),k=document.getElementById("logAutoRefreshCb"),p=document.getElementById("logRefreshLiveBtn"),f=document.getElementById("logLiveMeta"),x=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),A=document.getElementById("logFileSelect"),U=document.getElementById("logTailLinesSelect"),M=document.getElementById("logRefreshFileBtn"),q=document.getElementById("logCopyPathBtn"),W=document.getElementById("logFileMeta"),D=document.getElementById("logFileContent"),X=document.getElementById("closeLogViewerBtn"),F="live",y=null,u=[],S="",d=()=>{y!==null&&(window.clearInterval(y),y=null)},$=()=>{d(),!t.classList.contains("hidden")&&F==="live"&&k.checked&&(y=window.setInterval(()=>{E()},3e3))},b=L=>{F=L,n.classList.toggle("active",L==="live"),s.classList.toggle("active",L==="files"),i.classList.toggle("hidden",L!=="live"),o.classList.toggle("hidden",L!=="files"),$()},w=L=>{if(L.length===0){x.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let Q=[...L].reverse();x.innerHTML=Q.map(V=>{let R=(V.level||"Information").toLowerCase(),Z=R==="error"||R==="critical"?"log-lvl-err":R==="warning"?"log-lvl-warn":R==="debug"||R==="trace"?"log-lvl-dbg":"log-lvl-inf",z=(V.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Z}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(Ae(V.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(V.level)}</span>
            <span class="mono text-muted" title="${a(V.category)}">${a(z)}</span>
            ${V.taskId?`<span class="tag tag-parent">#${V.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(V.message)}</div>
          ${V.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${a(V.exception)}</pre></details>`:""}
        </div>
      `}).join("")},E=async()=>{try{let L=l.value.trim().replace(/^#/,""),Q=L&&/^\d+$/.test(L)?Number(L):void 0,V=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:Q,limit:300});f.textContent=`\u5171 ${V.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${V.logsDirectory}`,w(V.entries||[])}catch(L){f.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${L.message}`}},I=async(L,Q)=>{try{let V=g.value||"all",R=await e.listLogFiles(V);if(u=R.files||[],u.length===0){A.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',W.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${R.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${R.testLogsDirectory}`,D.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(A.innerHTML=u.map(Z=>{let z=(Z.sizeBytes/1024).toFixed(1),K=Z.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ae=`${Z.kind}::${Z.fileName}`;return`<option value="${a(ae)}">${a(K)} ${a(Z.fileName)} (${z} KB)</option>`}).join(""),L&&Q){let Z=`${L}::${Q}`,z=u.find(K=>`${K.kind}::${K.fileName}`.toLowerCase()===Z.toLowerCase());z&&(A.value=`${z.kind}::${z.fileName}`)}await j()}catch(V){W.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${V.message}`}},j=async()=>{let L=A.value;if(!L||!L.includes("::"))return;let[Q,V]=L.split("::"),R=Number(U.value)||400;D.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Z=await e.readLogFileTail(Q==="test"?"test":"server",V,R);S=Z.file.fullPath,W.textContent=`${Z.file.fullPath} \xB7 \u5171 ${Z.totalLines} \u884C${Z.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${R} \u884C\uFF09`:""}`,D.textContent=Z.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",D.scrollTop=D.scrollHeight}catch(Z){D.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Z.message}`}},C=async L=>{l.value=L?String(L):"",Me("logViewerModal"),b("live"),await E()},v=async(L,Q)=>{g.value=L,Me("logViewerModal"),b("files"),await I(L,Q)},H=()=>{d(),Te("logViewerModal")};return Ee({id:"logViewerModal",onClose:H}),n.onclick=()=>{b("live"),E()},s.onclick=()=>{b("files"),I()},r.onchange=()=>{E()},p.onclick=()=>{E()},k.onchange=$,c.addEventListener("keydown",L=>{L.key==="Enter"&&E()}),l.addEventListener("keydown",L=>{L.key==="Enter"&&E()}),g.onchange=()=>{I()},A.onchange=()=>{j()},U.onchange=()=>{j()},M.onclick=()=>{j()},q.onclick=()=>{S?mt(S,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):h("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},X.onclick=H,{openLiveLogs:C,openLogFile:v,close:H}}function Ds(e,t,n){let s=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),k=document.getElementById("maintModelId"),p=document.getElementById("maintModelName"),f=document.getElementById("maintModelDesc"),x=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),A=document.getElementById("cleanAllWorktreesBtn"),U=document.getElementById("cleanDeleteBranches"),M=null,q=[],W=()=>{if(!M)return;let F=i.value||We(M),y=M.adapters?.find(S=>S.name===F);if(o){let S=!!y?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!S)}let u=M.modelsByAdapter?.[F]||[];l.innerHTML=u.length>0?u.map(S=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(S.displayName)}</strong>
              <span class="tag mono">${a(S.modelId)}</span>
              <span class="tag">${a(S.source)}</span>
              ${S.description?`<span class="task-id">${a(S.description)}</span>`:""}
            </div>
            ${S.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(S.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(S=>{S.onclick=()=>{let d=S.dataset.delModel;(async()=>{try{await e.deleteModel(F,d),h(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${d}`),await t()}catch($){h(`\u5220\u9664\u5931\u8D25\uFF1A${$.message}`)}})()}})},D=()=>{if(q.length===0){x.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}x.innerHTML=q.map((F,y)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(F.worktreePath)}</div>
          <div class="task-id">${a(F.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${a(F.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${y}">\u6E05\u7406</button>
      </div>
    `).join(""),x.querySelectorAll("[data-clean-idx]").forEach(F=>{F.onclick=()=>{let y=q[Number(F.dataset.cleanIdx)];y&&(async()=>{try{let u=await e.cleanupOrphanWorktrees([y.worktreePath],U.checked);h(`\u5DF2\u6E05\u7406 ${u.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await X()}catch(u){h(`\u6E05\u7406\u5931\u8D25\uFF1A${u.message}`)}})()}})},X=async()=>{x.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{q=await e.listOrphanWorktrees(),D()}catch(F){x.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${a(F.message)}</div>`}};return Ee({id:"maintModal",onClose:()=>Te("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Te("maintModal"),i.onchange=W,o&&(o.onclick=()=>{let F=i.value||We(M);F&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let y=await e.refreshAdapterModels(F);h(`\u5DF2\u5237\u65B0 ${F} \u6A21\u578B\u5217\u8868\uFF08${(y.models||[]).length} \u4E2A\uFF09`),await t()}catch(y){h(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${y.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{Te("maintModal"),n()}),g.onclick=()=>{X()},A.onclick=()=>{(async()=>{try{let F=await e.cleanupOrphanWorktrees([],U.checked);h(`\u5171\u6E05\u7406 ${F.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await X()}catch(F){h(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${F.message}`)}})()},c.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let y=i.value||We(M);await e.saveModel(y,k.value.trim(),p.value.trim(),f.value.trim()),c.reset(),h("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(y){h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${y.message}`)}})()}),{open(F){M=F;let y=We(F);i.innerHTML=F.adapters.map(u=>`<option value="${a(u.name)}" ${u.name===y?"selected":""}>${a(u.displayName||u.name)}</option>`).join(""),W(),Me("maintModal"),X()},refresh(F){M=F,s.classList.contains("hidden")||W()}}}var Va=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],$t=null,Vt=!1,Tt=null,_t=!1;function _a(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function za(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ye(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=$t&&e.presets.find(d=>d.id===$t)||null,l=Tt&&e.rules.find(d=>d.id===Tt)||null,c=e.presets.length>0?e.presets.map(d=>{let $=e.activePresetId===d.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${$?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(d.name)}</strong>
                ${$?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${d.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(d.description)}</div>`:""}
              <div class="card-meta">${za(d)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(d.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',k=new Map(e.presets.map(d=>[d.id,d])),p=e.rules.length>0?e.rules.map(d=>{let $=k.get(d.presetId),b=d.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":d.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${d.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(b)}</span>
                <span class="tag">${a(_a(d.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${a($?$.name:d.presetId)}</strong>
                ${d.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(d.name||"")}${d.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Ae(d.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(d.id)}" data-next-enabled="${d.enabled?"0":"1"}">${d.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',f=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(d=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${d.triggerSource==="schedule"?"tag-branch":""}">${d.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${a(d.presetName)}</strong>
            <span class="text-muted"> \xB7 ${a(d.summary)}</span>
            ${d.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${a(d.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ae(d.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',x=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",g=Vt?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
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
            <option value="keep" ${x==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${x==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${x==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",A=l?.daysOfWeek||[1,2,3,4,5],U=_t?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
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
            ${e.presets.map(d=>`<option value="${a(d.id)}" ${l?.presetId===d.id?"selected":""}>${a(d.name)}</option>`).join("")}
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
          ${Va.map(d=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${d.value}" ${A.includes(d.value)?"checked":""} />
              <span>${d.label}</span>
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
      ${c}
      ${g}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${p}
      ${U}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${f}
    </div>
  `;let M=n.querySelector("#perfPlanGlobalEnabled");M&&(M.onchange=()=>{t.onSetEnabled(M.checked).then(d=>{t.onShowToast(d.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ye(d,t)}).catch(d=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${d.message}`))});let q=n.querySelector("#perfApplyTemplateBtn");q&&(q.onclick=async()=>{let d=e.presets.length>0||e.rules.length>0,$=!1;if(d){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;$=!1}try{let b=await t.onApplyTemplate($);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ye(b,t)}catch(b){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${b.message}`)}});let W=n.querySelector("#perfAddPresetBtn");W&&(W.onclick=()=>{$t=null,Vt=!0,Ye(e,t)});let D=n.querySelector("#perfCancelPresetFormBtn");D&&(D.onclick=()=>{$t=null,Vt=!1,Ye(e,t)});let X=n.querySelector("#perfPresetForm");X&&(X.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfPresetName")?.value||"").trim(),b=(n.querySelector("#perfPresetDesc")?.value||"").trim(),w=n.querySelector("#perfPresetDispatch")?.value||"keep",E=(n.querySelector("#perfPresetCpu")?.value||"").trim(),I=(n.querySelector("#perfPresetCores")?.value||"").trim(),j=(n.querySelector("#perfPresetConc")?.value||"").trim(),C=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),v={id:$t||"",name:$,description:b,dispatchPaused:w==="pause"?!0:w==="resume"?!1:null,maxCpuPerformancePercent:E!==""?Number(E):null,testMaxCpuCores:I!==""?Number(I):null,maxConcurrency:j!==""?Number(j):null,maxConcurrentTestRuns:C!==""?Number(C):null};try{let H=await t.onSavePreset(v);$t=null,Vt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${$}\u300D`),Ye(H,t)}catch(H){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${H.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"";d.disabled=!0;try{let b=await t.onApplyPreset($,!1);t.onShowToast(b.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${b.record.presetName}\u300D\uFF1A${b.record.summary}`:`\u9884\u8BBE\u300C${b.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${b.record.errorMessage||b.record.summary}`),Ye(b.snapshot,t)}catch(b){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${b.message}`)}finally{d.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(d=>{d.onclick=()=>{$t=d.dataset.presetId||null,Vt=!0,Ye(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"",b=e.presets.find(E=>E.id===$);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${b?.name||$}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let E=await t.onDeletePreset($);$t===$&&($t=null,Vt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ye(E,t)}catch(E){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${E.message}`)}}});let F=n.querySelector("#perfAddRuleBtn");F&&(F.onclick=()=>{Tt=null,_t=!0,Ye(e,t)});let y=n.querySelector("#perfCancelRuleFormBtn");y&&(y.onclick=()=>{Tt=null,_t=!1,Ye(e,t)});let u=d=>{n.querySelectorAll(".perf-rule-day-cb").forEach($=>{$.checked=d.includes(Number($.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>u([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>u([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>u([0,6]));let S=n.querySelector("#perfRuleForm");S&&(S.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfRuleTime")?.value||"").trim(),b=n.querySelector("#perfRulePreset")?.value||"",w=(n.querySelector("#perfRuleName")?.value||"").trim(),E=n.querySelector("#perfRuleNotify")?.checked??!0,I=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(j=>j.checked).map(j=>Number(j.value));try{let j=await t.onSaveRule({id:Tt||"",name:w,enabled:l?.enabled??!0,presetId:b,daysOfWeek:I,timeOfDay:$,notifyOnTrigger:E});Tt=null,_t=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ye(j,t)}catch(j){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${j.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"",b=d.dataset.nextEnabled==="1";try{let w=await t.onToggleRule($,b);t.onShowToast(b?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ye(w,t)}catch(w){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${w.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(d=>{d.onclick=()=>{Tt=d.dataset.ruleId||null,_t=!0,Ye(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let w=await t.onDeleteRule($);Tt===$&&(Tt=null,_t=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ye(w,t)}catch(w){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${w.message}`)}}})}function Fs(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,c=r.name===t?1:0;if(l!==c)return c-l;let k=o.isAvailable?1:0,p=r.isAvailable?1:0;return k!==p?p-k:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,k=!!o.capabilities?.supportsDynamicModelSync,p=!!o.capabilities?.supportsConnectionConfig,f=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${a(o.transportKind)}</span>`:"",x=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",g=c||k||p?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${a(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${k?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${a(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${p?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${a(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${a(o.statusSummary)}">
              ${a(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${x}
            ${f}
          </div>
          ${g}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Ns(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Ka(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function Qa(e){return`pwsh -File "${e}"`}function Ga(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function Os(e,t,n="auto"){let s=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,c=e.offsetHeight||0,p=n==="left"||n==="auto"&&s.left+s.width/2<i/2?s.left:s.right-l,f=Math.max(r,i-l-r),x=Math.max(r,Math.min(p,f));e.style.left=`${Math.round(x)}px`,e.style.right="auto";let g=s.bottom+6,A=g;if(c>0&&g+c>o-r&&s.top-c-6>=r)A=s.top-c-6;else{let U=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),M=Math.max(r,o-U-r);A=Math.max(r,Math.min(g,M))}e.style.top=`${Math.round(A)}px`}function Un(e,t,n){let s=t.mergeQueue,i=t.testQueue,o=s?.active,r=s?.queued||[],l=i?.running||[],c=i?.queued||[],k=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,p=o?l.find(D=>D.taskId===o.taskId&&D.kind==="MergeVerify"):void 0,f=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${a(o.taskTitle)}</strong></span>
         </div>
         ${bn(o,void 0,p)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',x=r.length>0?r.map(D=>`
        <div class="queue-entry" data-pop-task="${D.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${D.queuePosition}</strong> <span class="task-key task-key-sm">#${D.taskId}</span> ${a(D.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${D.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${D.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${D.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${De(D.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${D.priority}</span>
          </div>
        </div>
      `).join(""):"",g=l.length>0?l.map(D=>`
        <div class="queue-entry" data-pop-task="${D.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${D.taskId}</span> <strong>${a(D.taskTitle)}</strong></span>
          </div>
          ${sn(D,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',A=c.length>0?c.map(D=>`
        <div class="queue-entry" data-pop-task="${D.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${D.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${D.taskId}</span> ${a(D.taskTitle)}</span>
            <span class="test-progress-meta">${D.estimatedRemainingMs?`\u7EA6\u7B49 ~${De(D.estimatedRemainingMs)}`:a(D.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",U=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",M=(i?.diagnostics||[]).filter(D=>D.severity==="Warning"||D.severity==="Error"),q=M.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${M.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${a(M[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${k}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${U}
    ${q}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${f}
        ${x?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${x}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${k} \xB7 \u961F ${c.length}</span>
        </div>
        ${g}
        ${A?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${A}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(D=>{D.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(D.dataset.popTask))}});let W=e.querySelector("#popUnlockMergeBtn");if(W&&s?.mergeLockTaskId){let D=s.mergeLockTaskId;W.onclick=()=>{(async()=>await Qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${D} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let D of["popOpenProfilerBtn","popBannerProfilerBtn"]){let X=e.querySelector(`#${D}`);X&&n.onOpenTestProfilerModal&&(X.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function wn(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,k=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,p=Math.max(1,i?.totalLogicalProcessors??16),f=i?.testMaxCpuCores??0,x=f>0&&f<p?`${f}/${p}`:`\u4E0D\u9650(${p})`,g=o.find(v=>v.name==="antigravity"),A=e.dataset.antigravityConnectOpen==="1",U=Ka(t),M=Qa(U),q=Ga(U),W=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",D=Fs(o,W,A),X=l&&i?`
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
          <span class="stepper-val">${k}</span>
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
          <span class="stepper-val">${x}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${a(i.repositoryName)} (${a(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${X}
    ${Ja(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${W?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${a(W)}</span>`:""}
      </div>
      ${D}
      ${g?`
      <div id="resAntigravityForm" class="${A?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(q)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(M)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${a(U)}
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
  `;let F=e.querySelector("#resDecConc");F&&(F.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let y=e.querySelector("#resIncConc");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let u=e.querySelector("#resDecTest");u&&(u.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,k-1))});let S=e.querySelector("#resIncTest");S&&(S.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,k+1))});let d=e.querySelector("#resDecCores");d&&(d.onclick=()=>{if(p<=1)return;let v=f<=0||f>=p?p-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,v)});let $=e.querySelector("#resIncCores");$&&($.onclick=()=>{if(f<=0||f>=p)return;let v=f+1>=p?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,v)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(v=>{v.onclick=()=>{let H=v.dataset.presetId||"";!H||!n.onApplyPerformancePreset||(v.disabled=!0,n.onApplyPerformancePreset(H).finally(()=>{v.disabled=!1}))}});let b=e.querySelector("#resProbeAntigravityBtn");b&&(b.onclick=()=>{n.onProbeAntigravity&&(b.disabled=!0,b.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{b.disabled=!1,b.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let w=e.querySelector("#resToggleConnectBtn"),E=e.querySelector("#resAntigravityForm");w&&E&&(w.onclick=()=>{let v=E.classList.contains("hidden");e.dataset.antigravityConnectOpen=v?"1":"0",E.classList.toggle("hidden",!v),w.textContent=v?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let I=e.querySelector("#resCopyChatPromptBtn");I&&(I.onclick=()=>{navigator.clipboard?.writeText(q).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${q}`)})});let j=e.querySelector("#resCopySyncCmdBtn");j&&(j.onclick=()=>{navigator.clipboard?.writeText(M).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${M}`)})});let C=e.querySelector("#resAgSubmitBtn");C&&(C.onclick=()=>{if(!n.onConnectAntigravity)return;let v=e.querySelector("#resAgAddress")?.value.trim()??"",H=e.querySelector("#resAgToken")?.value.trim()??"",L=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!v||!H){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}C.disabled=!0,C.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:v,csrfToken:H,projectId:L||void 0}).then(Q=>{Q?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{C.disabled=!1,C.textContent="\u8FDE\u63A5"})}),Ns(e,n)}function Ja(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(o.id)}" title="${a(o.description||o.name)}">${a(o.name)}</button>`).join("");return`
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
  `}var Us=!1,ve=null;function rn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Sn(e){if(!ve)return;let t=ve.resolve;ve=null,Te("pathPickerModal"),t(e)}async function ft(e){if(!ve)return;let t=rn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ve.transport.browseFileSystem({path:e,mode:ve.mode,includeHidden:ve.includeHidden});if(!ve)return;ve.lastResult=n,ve.currentPath=n.currentPath||"",ve.mode==="directory"&&(ve.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),Wn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${a(n.message)}</div>`}}function Wn(){if(!ve||!ve.lastResult)return;let e=rn(),t=ve.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ve.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(o.fullPath)}" title="${a(o.fullPath)}">${ne(r,12)}<span>${a(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{ft(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${ne("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${a(o.fullPath)}" title="${a(o.fullPath)}">${a(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";ft(r==="__roots__"?"__roots__":r)}});let s=ve.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!s||o.name.toLowerCase().includes(s));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(ve?.selectedPath&&ve.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),l=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",k=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",p=o.isDirectory||ve?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${a(o.fullPath)}">\u9009\u4E2D</button>`:"",f=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${a(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${ne(l,15)}</span>
              <span class="path-entry-name" title="${a(o.fullPath)}">${a(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${k}
              ${f}
              ${p}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",l=o.dataset.ppDir==="1";o.onclick=()=>{ve&&(l?ft(r):(ve.selectedPath=r,qn(),Wn()))},o.ondblclick=()=>{ve&&(!l||ve.mode==="directory")&&Sn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),ve&&(ve.selectedPath=o.dataset.ppSelect||"",qn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let c=(l.dataset.ppRow||"").toLowerCase()===ve?.selectedPath.toLowerCase();l.classList.toggle("is-selected",c)}))}})),qn()}function qn(){if(!ve)return;let e=rn(),t=ve.selectedPath||ve.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Za(){if(Us)return;Us=!0;let e=rn();Ee({id:"pathPickerModal",onClose:()=>{if(ve){let n=ve.resolve;ve=null,n(null)}}}),e.closeBtn.onclick=()=>Sn(null),e.cancelBtn.onclick=()=>Sn(null),e.confirmBtn.onclick=()=>{let n=ve?.selectedPath||ve?.currentPath||"";n&&Sn(n)},e.goBtn.onclick=()=>{ft(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),ft(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ve?.lastResult&&ft(ve.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{ft("__roots__")},e.refreshBtn.onclick=()=>{ve&&ft(ve.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ve&&(ve.includeHidden=e.hiddenCb.checked,ft(ve.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ve&&(ve.filterText=e.filterInput.value,Wn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ve||!ve.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){h("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ve.transport.createDirectory(ve.currentPath,n);e.newFolderWrap.classList.add("hidden"),h(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await ft(s.fullPath)}catch(s){h(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Ya(e,t={}){Za(),ve&&(ve.resolve(null),ve=null);let n=rn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ve={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Me("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),ft(t.initialPath?.trim()||void 0)})}function ln(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(s,e),s.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${ne("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Ya(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(o)}function Xa(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function qs(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function Ws(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${a(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function Mn(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,o=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(r.id)}" title="${a(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${a(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${a(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${qs(r.vcsKind)}
              ${Ws(r)}
              ${(r.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${a(r.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${c}
            </div>
          </div>
          <div class="repo-switcher-path mono">${a(r.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ne("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ne("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ne("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function js(e,t,n,s){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${a(l)}\uFF09`:""}</option>`,...i.map(M=>{let q=M.displayName||M.name,W=M.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${a(M.name)}"${r===M.name?" selected":""}>${a(q)} (${W})</option>`})].join(""),k=i.map(M=>`
    <span class="tag ${M.isAvailable?"tag-hash":""}" title="${a(M.statusSummary)}">
      ${a(M.displayName||M.name)}: ${M.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <div class="card-meta">${k||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
    </div>
  `,ln(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),ln(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let p=e.querySelector("#emptyAddRepoForm");p.onsubmit=M=>{M.preventDefault();let q=e.querySelector("#emptyAddRepoBtn"),W=e.querySelector("#emptyAddRepoPath").value.trim(),D=e.querySelector("#emptyAddRepoName").value.trim(),X=e.querySelector("#emptyAddRepoBranch").value.trim(),F=e.querySelector("#emptyAddInitGit").checked;W&&(q.disabled=!0,q.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:W,name:D||void 0,baseBranch:X||void 0,createDirectory:!1,initializeGit:F,createInitialCommit:!0,activate:!0}).then(async y=>{h(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${y.repository.name}`),await s.onRepositoryChanged()}).catch(y=>{h(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${y.message}`)}).finally(()=>{q.disabled=!1,q.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let f=e.querySelector("#emptyCreateRepoForm");f.onsubmit=M=>{M.preventDefault();let q=e.querySelector("#emptyCreateRepoBtn"),W=e.querySelector("#emptyCreateRepoPath").value.trim(),D=e.querySelector("#emptyCreateRepoName").value.trim(),X=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",F=e.querySelector("#emptyCreateInitCommit").checked;W&&(q.disabled=!0,q.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:W,name:D||void 0,baseBranch:X,createDirectory:!0,initializeGit:!0,createInitialCommit:F,activate:!0}).then(async y=>{h(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${y.repository.name}`),await s.onRepositoryChanged()}).catch(y=>{h(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${y.message}`)}).finally(()=>{q.disabled=!1,q.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let x=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),A=e.querySelector("#emptyPrefModelHost"),U=it(A,{transport:n,boardState:t,adapterName:g.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{U.setState({adapterName:g.value})},x.onsubmit=M=>{M.preventDefault();let q=g.value,W=U.getValue();n.updateUserConfig({defaultAdapter:q,defaultModel:W}).then(async()=>{h("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(D=>{h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${D.message}`)})}}function Vs(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,c=[],k=null,p=null,f=[],x=()=>{for(let W of f)W.destroy();f=[]},g=()=>{x(),Te("repoManagerModal")};Ee({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,i.onclick=()=>{r="repos",U()},o.onclick=()=>{r="user",U()};async function A(W){l=W;try{let D=await e.listRepositories();c=D.repositories||[],k=D.activeRepositoryId||null,p=D.userConfig||W?.userConfig||null}catch{c=W?.repositories||[],k=W?.activeRepositoryId||null,p=W?.userConfig||null}U()}function U(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?M():q()}function M(){x();let W=l?.adapters||[],D=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(y=>{let u=!!(k&&y.id===k),S=y.configuredDefaultAdapter||"",d=[`<option value=""${S?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${p?.effectiveDefaultAdapter?`\uFF08${a(p.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...W.map(E=>{let I=E.displayName||E.name;return`<option value="${a(E.name)}"${S.toLowerCase()===E.name.toLowerCase()?" selected":""}>${a(I)}\uFF08${E.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),$=!!(y.configuredDefaultAdapter||y.configuredDefaultModel),b=y.effectiveDefaultAdapter||p?.effectiveDefaultAdapter||"-",w=y.effectiveDefaultModel||p?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${u?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(y.name)}</strong>
                <span class="tag">${a(y.baseBranch||"main")}</span>
                ${qs(y.vcsKind)}
                ${Ws(y)}
                ${$?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${a(b)} / ${a(w)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${u?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${y.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${y.loadError?`<span class="tag tag-warn" title="${a(y.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${y.activeTaskCount} \xB7 \u8FD0\u884C ${y.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${a(y.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${a(y.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${a(y.id)}">${d}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${a(y.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${a(y.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${$?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${a(y.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${a(b)}</code> / <code>${a(w)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${a(y.id)}" ${y.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${a(y.id)}">
                    <option value="Agent"${(y.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${y.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${y.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${a(y.id)}">
                    <option value="EnforceWhenDeclared"${(y.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${y.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${y.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${y.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${a(y.id)}">
                    <option value="Auto"${(y.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${y.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${y.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${a(y.id)}" ${y.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${a(y.id)}" value="${a((y.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${a(y.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${u?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(y.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(y.id)}" data-mgr-name="${a(y.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${c.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${D}</div>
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
    `;for(let y of c){let u=s.querySelector(`[data-mgr-default-adapter="${CSS.escape(y.id)}"]`),S=s.querySelector(`[data-mgr-default-model-host="${CSS.escape(y.id)}"]`),d=s.querySelector(`[data-mgr-save-model="${CSS.escape(y.id)}"]`),$=s.querySelector(`[data-mgr-reset-model="${CSS.escape(y.id)}"]`);if(!u||!S||!d)continue;let b=it(S,{transport:e,boardState:l,adapterName:u.value||"auto",value:y.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});f.push(b),u.onchange=()=>{b.setState({adapterName:u.value||"auto"})},d.onclick=()=>{d.disabled=!0,d.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(y.id,{defaultAdapter:u.value,defaultModel:b.getValue()}).then(async w=>{c=w.repositories||c;let E=w.syncedTaskCount??0,I=E>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${E} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u5DF2\u4FDD\u5B58\u300C${w.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${I}`),await t.onUserConfigUpdated(),M()}).catch(w=>{h(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{d.disabled=!1,d.textContent="\u4FDD\u5B58\u6A21\u578B"})},$&&($.onclick=()=>{$.disabled=!0,e.updateRepositorySettings(y.id,{defaultAdapter:"",defaultModel:""}).then(async w=>{c=w.repositories||c;let E=w.syncedTaskCount??0,I=E>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${E} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u5DF2\u6062\u590D\u300C${w.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${I}`),await t.onUserConfigUpdated(),M()}).catch(w=>{h(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{$.disabled=!1})})}s.querySelectorAll("[data-mgr-wt-toggle]").forEach(y=>{y.onchange=()=>{let u=y.dataset.mgrWtToggle||"";if(!u)return;let S=y.checked;y.disabled=!0,e.updateRepositorySettings(u,{requireWalkthrough:S}).then(async d=>{c=d.repositories||c,h(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${d.repository.name}\u300D${S?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(d=>{y.checked=!S,h(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{y.disabled=!1})}}),s.querySelectorAll("[data-mgr-review-policy]").forEach(y=>{let u=y.dataset.mgrReviewPolicy||"",S=y.value;y.dataset.prev=S,y.onchange=()=>{if(!u)return;let d=y.value,$=y.dataset.prev||"Agent";y.disabled=!0,e.updateRepositorySettings(u,{reviewPolicy:d}).then(async b=>{c=b.repositories||c,y.dataset.prev=d,h(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{y.value=$,h(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{y.disabled=!1})}}),s.querySelectorAll("[data-mgr-scope-mode]").forEach(y=>{let u=y.dataset.mgrScopeMode||"",S=y.value;y.dataset.prev=S,y.onchange=()=>{if(!u)return;let d=y.value,$=y.dataset.prev||"EnforceWhenDeclared";y.disabled=!0,e.updateRepositorySettings(u,{scopeEnforcement:d}).then(async b=>{c=b.repositories||c,y.dataset.prev=d,h(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{y.value=$,h(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{y.disabled=!1})}}),s.querySelectorAll("[data-mgr-isolation-mode]").forEach(y=>{let u=y.dataset.mgrIsolationMode||"",S=y.value;y.dataset.prev=S,y.onchange=()=>{if(!u)return;let d=y.value,$=y.dataset.prev||"Auto";y.disabled=!0,e.updateRepositorySettings(u,{workspaceIsolationMode:d}).then(async b=>{c=b.repositories||c,y.dataset.prev=d,h(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated(),await A(l)}).catch(b=>{y.value=$,h(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{y.disabled=!1})}}),s.querySelectorAll("[data-mgr-self-expand]").forEach(y=>{y.onchange=()=>{let u=y.dataset.mgrSelfExpand||"";if(!u)return;let S=y.checked;y.disabled=!0,e.updateRepositorySettings(u,{allowAgentSelfExpandScope:S}).then(async d=>{c=d.repositories||c,h(`\u5DF2\u4E3A\u300C${d.repository.name}\u300D${S?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(d=>{y.checked=!S,h(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{y.disabled=!1})}}),s.querySelectorAll("[data-mgr-save-scopes]").forEach(y=>{let u=y.dataset.mgrSaveScopes||"",S=s.querySelector(`[data-mgr-scopes-input="${CSS.escape(u)}"]`),d=()=>{if(!u||!S)return;let $=Xa(S.value);y.disabled=!0,y.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(u,{defaultAllowedScopes:$}).then(async b=>{c=b.repositories||c;let w=b.repository.defaultAllowedScopes||[];S.value=w.join(", "),h(w.length>0?`\u5DF2\u4FDD\u5B58\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${w.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(b=>{h(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{y.disabled=!1,y.textContent="\u4FDD\u5B58\u8303\u56F4"})};y.onclick=d,S&&(S.onkeydown=$=>{$.key==="Enter"&&($.preventDefault(),d())})}),s.querySelectorAll("[data-mgr-switch]").forEach(y=>{y.onclick=()=>{let u=y.dataset.mgrSwitch||"";u&&(y.disabled=!0,e.switchRepository(u).then(async S=>{h(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${S.repository.name}`),g(),await t.onRepositoryChanged()}).catch(S=>{h(`\u5207\u6362\u5931\u8D25\uFF1A${S.message}`),y.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(y=>{y.onclick=()=>{let u=y.dataset.mgrRemove||"",S=y.dataset.mgrName||u;u&&(async()=>{if(await Qe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${S}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(u,!1),h(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${S}`),await t.onRepositoryChanged(),await A(l)}catch($){let b=$.message;if(b.includes("force=true")){if(!await Qe(`${b}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(u,!0),h(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${S}`),await t.onRepositoryChanged(),await A(l)}else h(`\u79FB\u9664\u5931\u8D25\uFF1A${b}`)}})()}});let X=s.querySelector("#mgrRepoPath");ln(X,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let F=s.querySelector("#mgrAddRepoForm");F.onsubmit=y=>{y.preventDefault();let u=s.querySelector("#mgrAddRepoSubmitBtn"),S=s.querySelector("#mgrRepoPath").value.trim(),d=s.querySelector("#mgrRepoName").value.trim(),$=s.querySelector("#mgrRepoBranch").value.trim(),b=s.querySelector("#mgrVcsKind")?.value||"Auto",w=s.querySelector("#mgrIsolationMode")?.value||"Auto",E=s.querySelector("#mgrCreateDir").checked,I=s.querySelector("#mgrInitGit").checked||E&&(b==="Auto"||b==="Git"),j=s.querySelector("#mgrInitCommit").checked;S&&(u.disabled=!0,u.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:S,name:d||void 0,baseBranch:$||void 0,vcsKind:b,workspaceIsolationMode:w,createDirectory:E,initializeGit:I,createInitialCommit:j,activate:!0}).then(async C=>{h(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${C.repository.name}`),g(),await t.onRepositoryChanged()}).catch(C=>{h(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{u.disabled=!1,u.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function q(){x();let W=p,D=l?.adapters||[],X=W?.defaultAdapter||"auto",F=W?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",y=[`<option value="auto"${X==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${F?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${a(F)}\uFF09`:""}</option>`,...D.map(I=>{let j=I.displayName||I.name;return`<option value="${a(I.name)}"${X===I.name?" selected":""}>${a(j)}\uFF08${I.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),u=I=>[`<option value=""${!I||I==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${F?`\uFF08${a(F)}\uFF09`:""}</option>`,...D.map(j=>{let C=j.displayName||j.name;return`<option value="${a(j.name)}"${I.toLowerCase()===j.name.toLowerCase()?" selected":""}>${a(C)}\uFF08${j.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),S=Ot.map(I=>{let C=W?.modelTiers?.[I.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${I.badgeClass}">${a(I.label.toUpperCase())}</span>
              <strong>${a(I.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${a(I.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${I.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${I.key}">${u(C)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${I.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${a(W?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${a(W?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ne("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${S}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${y}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(W?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${a(W?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${W?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(W?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${a(W?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let d=s.querySelector("#ucDefaultAdapter"),$=it(s.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:d.value,value:W?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});f.push($);let b={};for(let I of Ot){let j=s.querySelector(`#ucTierAdapter_${I.key}`),C=s.querySelector(`#ucTierModelHost_${I.key}`),v=W?.modelTiers?.[I.key],H=j.value||d.value||"auto",L=it(C,{transport:e,boardState:l,adapterName:H,value:v?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${I.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});f.push(L),b[I.key]={adapterSelect:j,modelSelector:L},j.onchange=()=>{let V=j.value||d.value||"auto",R=V==="auto"?W?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":V,Z=l?.modelsByAdapter?.[R]||[],z=L.getValue(),K=!z||Z.some(ae=>ae.modelId.toLowerCase()===z.toLowerCase());L.setState({adapterName:V,value:K?z:Z[0]?.modelId||""})};let Q=s.querySelector(`[data-clear-tier="${I.key}"]`);Q&&(Q.onclick=()=>{j.value="",L.setState({adapterName:d.value||"auto",value:""})})}d.onchange=()=>{$.setState({adapterName:d.value});for(let I of Ot){let j=b[I.key];j.adapterSelect.value||j.modelSelector.setState({adapterName:d.value||"auto"})}};let w=s.querySelector("#ucDefaultWorktreeRoot");ln(w,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let E=s.querySelector("#userConfigForm");E.onsubmit=I=>{I.preventDefault();let j=s.querySelector("#ucSaveBtn"),C=d.value,v=$.getValue(),H=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),L=s.querySelector("#ucServerHost").value.trim(),Q=Number(s.querySelector("#ucServerPort").value)||18490,V=s.querySelector("#ucUpdateFeedUrl").value,R={pro:{adapterName:b.pro.adapterSelect.value,model:b.pro.modelSelector.getValue()},flash:{adapterName:b.flash.adapterSelect.value,model:b.flash.modelSelector.getValue()},lite:{adapterName:b.lite.adapterSelect.value,model:b.lite.modelSelector.getValue()}};j.disabled=!0,e.updateUserConfig({defaultAdapter:C,defaultModel:v,modelTiers:R,defaultWorktreeRoot:H,serverHost:L,serverPort:Q,updateFeedUrl:V.trim()}).then(async Z=>{p=Z,l&&(l.userConfig=Z);let z=Z.syncedTaskCount??0,K=z>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${z} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${K}`),await t.onUserConfigUpdated(),q()}).catch(Z=>{h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Z.message}`)}).finally(()=>{j.disabled=!1})}}return{open(W,D="repos"){r=D,Me("repoManagerModal"),A(W)},close:g}}function _s(e,t,n,s){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),k=document.getElementById("schKind"),p=document.getElementById("schIntervalWrap"),f=document.getElementById("schCronWrap"),x=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),A=document.getElementById("schCronPreset"),U=document.getElementById("schPrecheckCommand"),M=document.getElementById("schPrecheckTimeout"),q=document.getElementById("schTitleTemplate"),W=document.getElementById("schDesc"),D=document.getElementById("schPriority"),X=document.getElementById("schMode"),F=document.getElementById("schAutoMerge"),y=document.getElementById("schTierShortcutHost"),u=document.getElementById("schAdapter"),S=document.getElementById("schModelSelectorHost"),d=document.getElementById("schPreset"),$=document.getElementById("schTagPicker"),b=document.getElementById("schEnabled"),w=document.getElementById("schPublish"),E=null,I=null,j=new Set,C=null,v=()=>{let N=k.value==="Cron";p.classList.toggle("hidden",N),f.classList.toggle("hidden",!N)},H=()=>{Ut(y,E,{adapterName:u.value,model:C?.getValue()||""},{onSelectTier:(N,O)=>{if(u.value==="auto")L("auto",N);else if(O.isConfigured){let T=E?.adapters.find(P=>P.name.toLowerCase()===O.adapterName.toLowerCase());T&&(u.value=T.name),L(u.value,O.model)}else L(u.value,N),h(`${N.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);H()},onOpenTierConfig:s})},L=(N,O)=>{if(!E)return;let T=N==="auto",P=T?We(E):N,G=E.modelsByAdapter?.[P]||[],te=O??(T?"flash":E.config.defaultModel||G[0]?.modelId||"pro");C?C.setState({boardState:E,adapterName:N,value:te,includeTierOptions:T}):C=it(S,{transport:e,boardState:E,adapterName:N,value:te,allowEmpty:!1,includeTierOptions:T,allowCustom:!0,onChange:()=>H()}),H()},Q=(N,O,T)=>{if(!E)return;let P=We(E),G=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${a(P)}\uFF09</option>`,...E.adapters.map(le=>`<option value="${a(le.name)}">${a(le.displayName||le.name)} (${le.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];N&&N!=="auto"&&!E.adapters.some(le=>le.name===N)&&G.push(`<option value="${a(N)}">${a(N)}</option>`),u.innerHTML=G.join("");let te=N||P;u.value=te,L(te,O);let he=[...new Set(["default",...E.config.verifyPresets||[],"skip"])];d.innerHTML=he.map(le=>`<option value="${a(le)}">${le==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":le==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(le)}</option>`).join(""),d.value=T||"default";let ke=gt(E.snapshot.tags||[]);if(ke.length===0){$.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}$.innerHTML=ke.map(({tag:le,depth:ce})=>`
      <label class="picker-row" style="padding-left:${ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${le.id}" ${j.has(le.id)?"checked":""} />
        <span class="color-dot" style="background:${a(le.color)};"></span>
        <span class="picker-text">${a(le.name)}</span>
      </label>
    `).join(""),$.querySelectorAll("[data-sch-tag]").forEach(le=>{le.onchange=()=>{let ce=Number(le.dataset.schTag);le.checked?j.add(ce):j.delete(ce)}})},V=()=>{I=null,j=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),k.value="Interval",x.value="60",g.value="0 9 * * *",A.value="",U.value="",M.value="0",D.value="50",X.value="AutoImplement",F.value=E?.config.autoMergeByDefault===!1?"false":"true",b.checked=!0,w.checked=!0,v(),Q()},R=N=>{I=N.id,j=new Set(N.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${N.id}\uFF1A${N.name}`,c.value=N.name,k.value=N.scheduleKind,x.value=String(N.intervalMinutes||60),g.value=N.cronExpression||"0 9 * * *",A.value="",U.value=N.precheckCommand||"",M.value=String(typeof N.precheckTimeoutSeconds=="number"&&N.precheckTimeoutSeconds>=0?N.precheckTimeoutSeconds:0),q.value=N.taskTitleTemplate,W.value=N.taskDescription||"",D.value=String(N.priority),X.value=N.executionMode,F.value=N.autoMerge?"true":"false",b.checked=N.enabled,w.checked=N.publishImmediately,v(),Q(N.adapterName,N.model,N.verifyPreset)},Z=N=>{if(N.scheduleKind==="Cron")return`Cron: ${N.cronExpression||"-"}`;let O=N.intervalMinutes;return O%1440===0?`\u6BCF ${O/1440} \u5929`:O%60===0?`\u6BCF ${O/60} \u5C0F\u65F6`:`\u6BCF ${O} \u5206\u949F`},z=N=>{let O=!!(N.precheckCommand&&N.precheckCommand.trim()),T=N.lastPrecheckOutcome&&N.lastPrecheckOutcome!=="None";if(!O&&!T&&(N.healthySkipCount||0)<=0)return"";let P=Jt(N.lastPrecheckOutcome),G=N.precheckTimeoutSeconds>0?`${N.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",te=N.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${a(Ae(N.lastPrecheckAtUtc))}</span>`:"",he=O?`<div class="schedule-precheck-cmd" title="${a(N.precheckCommand)}">\u547D\u4EE4 (${G})\uFF1A${a(N.precheckCommand)}</div>`:"",ke=N.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(N.lastPrecheckSummary)}">${a(N.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${P.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${P.tagClass}">${a(P.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${N.healthySkipCount||0} \u6B21</span>
          </span>
          ${te}
        </div>
        ${he}
        ${ke}
      </div>
    `},K=()=>{if(!E)return;let N=E.snapshot.scheduledTasks||[];if(N.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=N.map(T=>{let P=T.lastTaskStatus?je[T.lastTaskStatus]||T.lastTaskStatus:"\u5DF2\u79FB\u9664",G=!!(T.lastTaskId&&T.lastTaskStatus&&!["Done","Cancelled"].includes(T.lastTaskStatus)),te=!!(T.precheckCommand&&T.precheckCommand.trim()),he=Jt(T.lastPrecheckOutcome),ke=T.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${T.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${T.lastTaskId} [${a(P)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',le=z(T),ce=T.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${a(T.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${T.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${T.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${T.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${T.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",xe=te||T.lastPrecheckOutcome&&T.lastPrecheckOutcome!=="None"?`<span class="tag ${he.tagClass}">${a(he.label)}</span>`:"",we=te||(T.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${T.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${T.hasOverlapWarning||T.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(T.name)}</strong>
              <span class="tag ${T.enabled?"tag-hash":""}">${T.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${a(Z(T))}</span>
              ${xe}
              ${!te&&G?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${T.id} \xB7 \u5EFA\u5355 ${T.triggerCount} \u6B21${we}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${a(T.taskTitleTemplate)} \xB7 ${a(T.model)} \xB7 P${T.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${T.enabled?a(Ae(T.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${T.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${a(Ae(T.lastTriggeredAtUtc))}`:""}
          </div>
          ${le}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ke}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${T.id}" data-next-enabled="${T.enabled?"false":"true"}">${T.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${T.id}">${te?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${T.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${T.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ce}
        </div>
      `}).join("");let O=new Map(N.map(T=>[T.id,T]));o.querySelectorAll("[data-jump-sch-task]").forEach(T=>{T.onclick=()=>{Te("scheduleModal"),n(Number(T.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(T=>{T.onclick=()=>{let P=Number(T.dataset.toggleSch),G=T.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(P,G),h(G?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(te){h(`\u5207\u6362\u5931\u8D25\uFF1A${te.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(T=>{T.onclick=()=>{let P=Number(T.dataset.triggerSch),G=T.textContent||"\u7ACB\u5373\u89E6\u53D1";T.disabled=!0,T.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let te=await e.triggerScheduleNow(P);h(te.message||(te.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(te){h(`\u89E6\u53D1\u5931\u8D25\uFF1A${te.message}`)}finally{T.disabled=!1,T.textContent=G}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(T=>{T.onclick=()=>{let P=Number(T.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(P),h("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(G){h(`\u6D88\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(T=>{T.onclick=()=>{let P=O.get(Number(T.dataset.editSch));P&&R(P)}}),o.querySelectorAll("[data-del-sch]").forEach(T=>{T.onclick=()=>{let P=Number(T.dataset.delSch);(async()=>{try{await e.deleteSchedule(P),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),I===P&&V(),await t()}catch(G){h(`\u5220\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}})};k.onchange=v,u.onchange=()=>{let N=u.value,O=C?.getValue()||"",T=N==="auto"?We(E):N,P=E?.modelsByAdapter?.[T]||[],G=N==="auto"||P.some(te=>te.modelId.toLowerCase()===O.toLowerCase());L(N,G?O:P[0]?.modelId||O)},A.onchange=()=>{A.value&&(g.value=A.value)};let ae=()=>{C?.destroy(),C=null,Te("scheduleModal")};return Ee({id:"scheduleModal",onClose:ae}),document.getElementById("closeScheduleModalBtn").onclick=ae,document.getElementById("resetScheduleFormBtn").onclick=()=>V(),r.addEventListener("submit",N=>{N.preventDefault(),(async()=>{try{let O=U.value.trim(),T=Number(M.value),P=Number.isFinite(T)&&M.value.trim()!==""?Math.max(0,Math.round(T)):0,G={name:c.value.trim(),enabled:b.checked,scheduleKind:k.value,intervalMinutes:Number(x.value)||60,cronExpression:k.value==="Cron"?g.value.trim():null,taskTitleTemplate:q.value.trim(),taskDescription:W.value.trim(),priority:Number(D.value)||50,executionMode:X.value,autoMerge:F.value==="true",adapterName:u.value,model:C?.getValue()||"pro",verifyPreset:d.value,tagIds:[...j],publishImmediately:w.checked,precheckCommand:O||null,clearPrecheckCommand:I!==null&&!O,precheckTimeoutSeconds:P};I!==null?(await e.updateSchedule(I,G),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(G),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),V(),await t()}catch(O){h(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${O.message}`)}})()}),{open(N){E=N,V(),K(),Me("scheduleModal",{focusSelector:"#schName"})},refresh(N){E=N,i.classList.contains("hidden")||(C?.setState({boardState:N}),H(),K())}}}var eo=600,to=18e4,Ct=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),no=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Je(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function xn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function so(e){return e==null||!Number.isFinite(e)||e<=0?"":`${xn(e)}/s`}function ao(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=xn(e.downloadedBytes),i=e.totalBytes?` / ${xn(e.totalBytes)}`:"",o=so(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${s}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function zs(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,l=!1,c=!1,k=!1,p=null,f=!1,x=null,g=!1,A=null,U=null,M,q=!1,W=!1,D=()=>{Te("updateModal")};Ee({id:"updateModal",onClose:D}),s.onclick=D;let X=(v,H)=>{g===v&&!H||(g=v,v&&A===null?A=Date.now():v||(A=null),t.onReconnectingChange(v,H))},F=()=>{M!==void 0&&(window.clearTimeout(M),M=void 0)},y=()=>{F(),M=window.setTimeout(()=>{d()},eo)},u=v=>{i=v,p=null,t.onStatusLoaded?.(v)},S=v=>{if(F(),f=!1,x=null,U=null,X(!1),u(v),C(),v.lastResult?.rolledBack){let L=v.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(v.lastResult.fromVersion)}`;h(L,{isError:!0,durationMs:12e3});return}let H=Je(v.lastResult?.toVersion||v.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),h(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${H}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(v),h(`\u5DF2\u66F4\u65B0\u81F3 ${H}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function d(){if(!q){q=!0;try{let v=await e.getUpdateStatus();if(f&&x&&v.bootId&&v.bootId!==x){S(v);return}if(u(v),v.state==="Switching"){f=!0,x||(x=v.bootId),X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),C(),y();return}if(Ct.has(v.state)){C(),y();return}F();let H=f;f=!1,x=null,X(!1),C(),H&&v.state==="Failed"&&v.errorMessage&&h(`\u66F4\u65B0\u5931\u8D25\uFF1A${v.errorMessage}`,{isError:!0})}catch{if(f||g||i?.state==="Switching"){if(g||X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(A?Date.now()-A:0)>=to){F(),f=!1,X(!1),U="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",C(),h(U,{isError:!0});return}C(),y()}else F()}finally{q=!1}}}function $(){F(),y()}async function b(){o=!0,p=null,pt("updateModal")&&C();try{let v=await e.getUpdateStatus();return u(v),Ct.has(v.state)&&(v.state!=="Checking"&&(f=!0,x||(x=v.bootId)),v.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),v}catch(v){return p=v.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,pt("updateModal")&&C()}}async function w(){if(!(r||f||g)){r=!0,U=null,p=null,C();try{let v=await e.checkForUpdates();u(v),v.state==="Failed"&&v.errorMessage?h(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${v.errorMessage}`,{isError:!0}):v.lastCheck&&(v.lastCheck.hasUpdate?h(`\u53D1\u73B0\u65B0\u7248\u672C ${Je(v.lastCheck.latestVersion)}`):h("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(v){let H=v.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";p=H,h(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${H}`,{isError:!0})}finally{r=!1,C()}}}async function E(){if(!i||!i.lastCheck?.canApply||f||g)return;let v=i.activeMergeCount>0||i.activeTestCount>0;if(!(k&&v&&!await Qe(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){x=i.bootId,f=!0,U=null,p=null,C();try{let H=await e.applyUpdate(k);if(u(H),H.bootId&&x&&H.bootId!==x){S(H);return}H.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Ct.has(H.state)?(C(),$()):(f=!1,x=null,C(),H.state==="Failed"&&H.errorMessage&&h(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${H.errorMessage}`,{isError:!0}))}catch(H){let L=H.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";f=!1,x=null,p=L,C(),h(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${L}`,{isError:!0})}}}async function I(){if(!l){l=!0,C();try{let v=await e.cancelUpdate();u(v),Ct.has(v.state)||(F(),f=!1,x=null,X(!1)),h("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(v){h(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${v.message}`,{isError:!0})}finally{l=!1,C()}}}async function j(){if(!c){c=!0,C();try{let v=await e.dismissUpdateResult();u(v)}catch(v){h(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${v.message}`,{isError:!0})}finally{c=!1,C()}}}function C(){if(!pt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${a(p||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let ge=n.querySelector("#updateRetryLoadBtn");ge&&(ge.onclick=()=>{b()});return}let v=i,H=v.installMode==="ReleaseBundle",L=H?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',Q=vt(v.currentCommit),V=r||g||Ct.has(v.state),R=g||Ct.has(v.state),Z=!g&&no.has(v.state),z=H?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(v.effectiveFeedUrl||v.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${V?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${a(v.gitBranch||"\u672A\u77E5\u5206\u652F")}${v.gitUpstream?` \u2192 ${a(v.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,K="";if(v.lastResult){let ge=v.lastResult,Re=ge.rolledBack||!ge.succeeded?"banner-err":"banner-ok",Le=ge.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(ge.fromVersion)}`:ge.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${Je(ge.fromVersion)} \u2192 ${Je(ge.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${Je(ge.fromVersion)} \u2192 ${Je(ge.toVersion)}\uFF09`;K=`
        <div class="banner ${Re} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(Le)}</strong></div>
            ${ge.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(ge.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${a(Ae(ge.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let ae=U||p||(v.state==="Failed"?v.errorMessage:null),N=ae?`<div class="banner banner-err">${a(ae)}</div>`:"",O="";if(R){let ge=ao(v,g),He=ge.percent!==null?`${Math.max(2,Math.min(100,ge.percent))}%`:"100%",Re=g||v.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Le=g||v.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Ve=g||v.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${v.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";O=`
        <div class="${Le}">
          <div class="test-progress-head">
            <span><strong>${a(ge.title)}</strong></span>
            <span class="test-progress-meta">${a(ge.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Re}" style="width:${He};"></span>
          </div>
          ${Ve}
          ${Z?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let T="",P=v.lastCheck;if(P&&!g&&v.state!=="Switching")if(!P.hasUpdate)T=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${a(Je(P.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${a(Ae(P.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ge=[];P.assetSizeBytes&&ge.push(`<span class="tag">\u5305\u4F53\u79EF ${a(xn(P.assetSizeBytes))}</span>`),P.latestCommit&&ge.push(`<span class="tag mono">${a(vt(P.latestCommit))}</span>`),!H&&P.behindCount>0&&ge.push(`<span class="tag tag-hash">\u843D\u540E ${P.behindCount} \u63D0\u4EA4</span>`),!H&&P.aheadCount>0&&ge.push(`<span class="tag tag-warn">\u9886\u5148 ${P.aheadCount} \u63D0\u4EA4</span>`),!H&&P.dirtyFileCount>0&&ge.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${P.dirtyFileCount} \u9879</span>`),P.publishedAtUtc&&ge.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${a(Ae(P.publishedAtUtc))}</span>`);let He=v.activeMergeCount>0||v.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${v.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${v.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",Re=P.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${a(P.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,Le=P.canApply&&!R?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${k?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";T=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${a(Ae(P.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(Je(P.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${a(Je(P.latestVersion))}</strong>
              ${ge.join("")}
            </div>
            ${P.releaseNotes?`<pre class="update-notes-pre">${a(P.releaseNotes)}</pre>`:""}
            ${He}
            ${Re}
            ${Le}
          </div>
        `}else!P&&!R&&(T=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let G=!!(P?.hasUpdate&&P?.canApply&&!V),te=!!P?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(Je(v.currentVersion))}</span>
            ${Q?`<span class="tag mono" title="${a(v.currentCommit)}">${a(Q)}</span>`:""}
            ${L}
          </div>
          ${v.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${a(Ae(v.builtAtUtc))}</span>`:""}
        </div>
        ${v.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${a(v.installDirectory)}</div>`:""}
        ${z}
      </div>

      ${K}
      ${N}
      ${O}
      ${T}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${V?"disabled":""}>
          ${ne("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${te?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${G?"":"disabled"}>
              ${ne("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let he=n.querySelector("#updateEditFeedBtn");he&&(he.onclick=()=>{D(),t.onOpenUpdateFeedSettings()});let ke=n.querySelector("#updateDismissResultBtn");ke&&(ke.onclick=()=>{j()});let le=n.querySelector("#updateCancelBtn");le&&(le.onclick=()=>{I()});let ce=n.querySelector("#updateForceDuringMergeCb");ce&&(ce.onchange=()=>{k=ce.checked});let xe=n.querySelector("#updateCheckBtn");xe&&(xe.onclick=()=>{w()});let we=n.querySelector("#updateApplyBtn");we&&(we.onclick=()=>{E()});let de=n.querySelector("#updateCloseFootBtn");de&&(de.onclick=D)}return{open(){Me("updateModal"),C(),b()},close:D,async loadInitialStatus(){try{let v=await e.getUpdateStatus();if(u(v),Ct.has(v.state)&&(v.state!=="Checking"&&(f=!0,x=v.bootId),v.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),!W&&v.lastResult){W=!0;let H=v.lastResult;H.rolledBack?h(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Je(H.fromVersion)}${H.message?`\uFF1A${H.message}`:""}`,{isError:!0,durationMs:12e3}):H.succeeded?h(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${Je(H.toVersion)}`,{durationMs:6e3}):h(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${H.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return v}catch{return null}}}}var oo=600,Ks=6e4;function ro(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let s=Math.floor(n/60);if(s<60)return`${s} \u5206\u949F`;let i=Math.floor(s/60),o=s%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),l=i%24;return l>0?`${r} \u5929 ${l} \u5C0F\u65F6`:`${r} \u5929`}function Qs(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,l=null,c="normal",k=null,p=null,f=null,x,g=!1,A=()=>{Te("systemModal")};Ee({id:"systemModal",onClose:A}),s.onclick=A;let U=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},M=(d,$)=>{c=d,t.onLifecycleModeChange(d,$)},q=()=>{U(),x=window.setTimeout(()=>{W()},oo)};async function W(){if(!(g||c!=="restarting")){g=!0;try{let d=await e.getSystemStatus();if(k&&d.bootId&&d.bootId!==k){U(),i=d,r=null,f=null,k=null,p=null,l=null,M("normal"),e.resumeAutoSync(),pt("systemModal")&&S(),h(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted();return}if((p?Date.now()-p:0)>=Ks){U(),f="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",M("normal"),pt("systemModal")&&S(),h(f,{isError:!0});return}q()}catch{if((p?Date.now()-p:0)>=Ks){U(),f="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",M("normal"),pt("systemModal")&&S(),h(f,{isError:!0});return}q()}finally{g=!1}}}async function D(){if(c!=="restarting"){o=!0,r=null,pt("systemModal")&&S();try{i=await e.getSystemStatus(),r=null,f=null,c==="stopped"&&(M("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(d){r=d.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,pt("systemModal")&&S()}}}function X(d){if(!d)return"";let $=[];return d.runningTaskCount>0&&$.push(`${d.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),d.activeMergeCount>0&&$.push(`${d.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),d.activeTestCount>0&&$.push(`${d.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),$.join("\u3001")}async function F(){if(l||c==="restarting")return;let d=X(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await Qe($,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){l="restart",r=null,f=null,k=i?.bootId||null,S();try{let w=await e.restartSystem();!k&&w.bootId&&(k=w.bootId),l=null,p=Date.now(),M("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),S(),q()}catch(w){l=null;let E=w.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=E,S(),h(`\u91CD\u542F\u5931\u8D25\uFF1A${E}`,{isError:!0})}}}async function y(){if(l||c==="restarting")return;let d=X(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await Qe($,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){l="shutdown",r=null,f=null,S();try{await e.shutdownSystem(),l=null,U(),e.stopAutoSync(),M("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),S(),h("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(w){l=null;let E=w.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=E,S(),h(`\u5173\u95ED\u5931\u8D25\uFF1A${E}`,{isError:!0})}}}async function u(){if(!o){o=!0,r=null,S();try{let d=await e.getSystemStatus();i=d,M("normal"),e.resumeAutoSync(),h(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted()}catch(d){r=d.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",h("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,pt("systemModal")&&S()}}}function S(){let d=i,$=c==="restarting",b=c==="stopped",w=!!d?.isUpdating,E=$||b||w||l!==null,I=d?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${a(Je(d.version))}</span>
              <span class="tag">${d.isDaemon?"\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B":"\u524D\u53F0\u8FD0\u884C"}</span>
              <span class="tag">${d.installMode==="ReleaseBundle"?"\u81EA\u5305\u542B\u53D1\u884C\u5305":"\u6E90\u7801\u6A21\u5F0F"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${d.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">\u76D1\u542C\u5730\u5740</span>
              <span class="mono">${a(d.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u8FD0\u884C\u65F6\u957F</span>
              <span title="\u542F\u52A8\u4E8E ${a(Ae(d.startedAtUtc))}">${a(ro(d.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u52A0\u8F7D\u4ED3\u5E93</span>
              <span>${d.loadedRepositoryCount} \u4E2A</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u6D3B\u8DC3\u8D1F\u8F7D</span>
              <span>${d.runningTaskCount} \u5DE5\u5355 \xB7 ${d.activeMergeCount} \u5408\u5E76 \xB7 ${d.activeTestCount} \u6D4B\u8BD5</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",j="";if($)j=`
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
      `;else if(b)j=`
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
      `;else if(w)j=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let R=X(d);R&&(j=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${a(R)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let C=f||r,v=C?`<div class="banner banner-err">${a(C)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${I}
        ${j}
        ${v}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ne("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${E?"disabled":""}>
              ${ne("refresh",13)}<span>${l==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ne("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${E?"disabled":""}>
              ${ne("power",13)}<span>${l==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${b?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||$?"disabled":""}>
              ${ne("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let H=n.querySelector("#systemRestartBtn");H&&(H.onclick=()=>{F()});let L=n.querySelector("#systemShutdownBtn");L&&(L.onclick=()=>{y()});let Q=n.querySelector("#systemRefreshBtn");Q&&(Q.onclick=()=>{D()});let V=n.querySelector("#systemReconnectBtn");V&&(V.onclick=()=>{u()})}return{open(){Me("systemModal"),S(),c!=="restarting"&&c!=="stopped"&&D()},reconnect(){return u()},getMode(){return c}}}var Lt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Gs(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],i=n[2],o=n[3];return`#${s}${s}${i}${i}${o}${o}`.toLowerCase()}return t}function Js(e,t={}){let n=Gs(t.initialColor||Lt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${a(n)};"></span>
          <input type="color" class="color-native-input" value="${a(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${ne("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${a(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${Lt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(c,k)=>{n=Gs(c,n),s.value=n,o.value=n,i.style.background=n;for(let p of r)p.classList.toggle("is-active",(p.dataset.presetColor||"").toLowerCase()===n);k&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&l(c,!0)}),o.addEventListener("blur",()=>{l(o.value,!0)});for(let c of r)c.onclick=()=>{l(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>l(c,!1)}}function Zs(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),k=document.getElementById("tagDesc"),p=document.getElementById("tagDefaultModelHost"),f=document.getElementById("tagDefaultPreset"),x=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagPromptHint"),A=document.getElementById("tagSortOrder"),U=document.getElementById("tagDeletePolicy"),M=Js(c,{initialColor:Lt[0]}),q=null,W=null,D=null,X=(d,$="")=>{if(!q)return;let b=gt(q.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...b.filter(I=>I.tag.id!==d).map(I=>`<option value="${I.tag.id}">${"\u3000".repeat(I.depth)}${a(I.tag.name)}</option>`)].join("");let w=We(q);D?D.setState({boardState:q,adapterName:w,value:$,includeTierOptions:!0}):D=it(p,{transport:e,boardState:q,adapterName:w,value:$,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let E=[...new Set(["default",...q.config.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...E.map(I=>`<option value="${a(I)}">${I==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":I==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(I)}</option>`)].join("")},F=(d=null)=>{W=null,o.textContent=d?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${d}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),M.setValue(Lt[0]),A.value="0",x.value="",X(null,""),l.value=d?String(d):""},y=d=>{W=d.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${d.id}\uFF1A${d.name}`,X(d.id,d.defaultModel||""),r.value=d.name,l.value=d.parentId?String(d.parentId):"",M.setValue(d.color||Lt[0]),k.value=d.description||"",f.value=d.defaultVerifyPreset||"",x.value=d.defaultRequireWalkthrough===!0?"true":d.defaultRequireWalkthrough===!1?"false":"",g.value=d.promptHint||"",A.value=String(d.sortOrder||0)},u=()=>{if(!q)return;let d=gt(q.snapshot.tags||[]);if(d.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=d.map(({tag:b,depth:w})=>`
      <div class="tag-tree-row" style="padding-left:${w*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(b.color)};"></span>
          <strong>${a(b.name)}</strong>
          ${b.defaultModel?`<span class="tag">${a(b.defaultModel)}</span>`:""}
          ${b.defaultVerifyPreset?`<span class="tag">${a(b.defaultVerifyPreset)}</span>`:""}
          ${b.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':b.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${b.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${b.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${b.id}">\u5220</button>
        </div>
      </div>
    `).join("");let $=new Map((q.snapshot.tags||[]).map(b=>[b.id,b]));s.querySelectorAll("[data-add-child]").forEach(b=>{b.onclick=()=>F(Number(b.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(b=>{b.onclick=()=>{let w=$.get(Number(b.dataset.editTag));w&&y(w)}}),s.querySelectorAll("[data-del-tag]").forEach(b=>{b.onclick=()=>{let w=Number(b.dataset.delTag);(async()=>{try{await e.deleteTag(w,U.value),h("\u6807\u7B7E\u5DF2\u79FB\u9664"),W===w&&F(),await t()}catch(E){h(`\u5220\u9664\u5931\u8D25\uFF1A${E.message}`)}})()}})},S=()=>{D?.destroy(),D=null,Te("tagModal")};return Ee({id:"tagModal",onClose:S}),document.getElementById("closeTagModalBtn").onclick=S,document.getElementById("resetTagFormBtn").onclick=()=>F(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let d=await e.seedDefaultTags();h(d.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${d.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(d){h(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${d.message}`)}})()},i.addEventListener("submit",d=>{d.preventDefault(),(async()=>{try{let $=l.value?Number(l.value):null,b={name:r.value.trim(),color:M.getValue()||Lt[0],description:k.value.trim(),sortOrder:Number(A.value)||0},w=D?.getValue()||"";W!==null?($!==null?b.parentId=$:b.clearParentId=!0,w?b.defaultModel=w:b.clearDefaultModel=!0,f.value?b.defaultVerifyPreset=f.value:b.clearDefaultVerifyPreset=!0,x.value==="true"?b.defaultRequireWalkthrough=!0:x.value==="false"?b.defaultRequireWalkthrough=!1:b.clearDefaultRequireWalkthrough=!0,g.value.trim()?b.promptHint=g.value.trim():b.clearPromptHint=!0,await e.updateTag(W,b),h("\u6807\u7B7E\u5DF2\u66F4\u65B0")):($!==null&&(b.parentId=$),w&&(b.defaultModel=w),f.value&&(b.defaultVerifyPreset=f.value),x.value==="true"?b.defaultRequireWalkthrough=!0:x.value==="false"&&(b.defaultRequireWalkthrough=!1),g.value.trim()&&(b.promptHint=g.value.trim()),await e.createTag(b),h("\u6807\u7B7E\u5DF2\u521B\u5EFA")),F(),await t()}catch($){h(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${$.message}`)}})()}),{open(d){q=d,F(),u(),Me("tagModal",{focusSelector:"#tagName"})},refresh(d){q=d,n.classList.contains("hidden")||(D?.setState({boardState:d}),u())}}}function Ys(e,t,n){let s=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),l=document.getElementById("inDesc"),c=document.getElementById("inPriority"),k=document.getElementById("inMode"),p=document.getElementById("inAutoMerge"),f=document.getElementById("inParentTask"),x=document.getElementById("taskTierShortcutHost"),g=document.getElementById("inAdapter"),A=document.getElementById("inModelSelectorHost"),U=document.getElementById("inPreset"),M=document.getElementById("inRequireWalkthrough"),q=document.getElementById("publishFieldWrap"),W=document.getElementById("inPublish"),D=document.getElementById("tagPicker"),X=document.getElementById("depSearchInput"),F=document.getElementById("depShowDone"),y=document.getElementById("depSelectedChips"),u=document.getElementById("depPicker"),S=document.getElementById("submitTaskBtn"),d=document.getElementById("taskAddImgBtn"),$=document.getElementById("taskAddFileBtn"),b=document.getElementById("taskAttImageInput"),w=document.getElementById("taskAttFileInput"),E=document.getElementById("taskAttDropZone"),I=document.getElementById("taskAttEmptyHint"),j=document.getElementById("taskAttList"),C=null,v=null,H=new Set,L=new Set,Q=[],V=new Set,R=0,Z=!1,z=!1,K=!1,ae=null,N=!0,O="",T=null;M.onchange=()=>{K=!0};let P=()=>{Ut(x,C,{adapterName:g.value,model:ae||T?.getValue()||""},{onSelectTier:(J,pe)=>{if(Z=!0,N=!1,ae=J,pe.isConfigured){if(C?.adapters?.some(ye=>ye.name.toLowerCase()===pe.adapterName.toLowerCase())){let ye=C.adapters.find(Be=>Be.name.toLowerCase()===pe.adapterName.toLowerCase()).name;g.value=ye}le(g.value,pe.model)}else le(g.value,J),h(`${J.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);P()},onOpenTierConfig:n?()=>{n()}:void 0});let ie=x.querySelector(".tier-shortcut-bar");if(ie&&C){let J=We(C),pe=C.config?.defaultModel||"pro",ye=document.createElement("button");ye.type="button",ye.className=`btn btn-xs${N?" btn-primary":""}`,ye.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${J} / ${pe}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,ye.textContent=N?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",ye.onclick=()=>{Z=!0,N=!0,ae=null,g.value=J,le(J,pe)},ie.appendChild(ye)}},G=()=>JSON.stringify({title:r.value,desc:l.value,priority:c.value,mode:k.value,autoMerge:p.value,parent:f.value,adapter:g.value,model:T?.getValue()||"",preset:U.value,walkthrough:M.checked,publish:W.checked,deps:[...H].sort((ie,J)=>ie-J),tags:[...L].sort((ie,J)=>ie-J),attIds:Q.map(ie=>ie.id)}),te=()=>s.classList.contains("hidden")?!1:R>0||V.size>0?!0:G()!==O,he=()=>{I.classList.toggle("hidden",Q.length>0||R>0);let ie=R>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${R} \u4E2A\u9644\u4EF6...</span>`:"";j.innerHTML=hn(Q,e)+ie,Wt(j,Q,e,{onRemovePending:async J=>{Q=Q.filter(pe=>pe.id!==J.id),he(),V.has(J.id)&&(V.delete(J.id),await e.deleteAttachment(J.id).catch(()=>{}))}})},ke=async ie=>{if(ie.length!==0){R+=ie.length,he();try{let J=await en(ie,e,{maxCount:50,currentCount:Q.length});for(let pe of J)Q.push(pe),V.add(pe.id);J.length>0&&h(`\u5DF2\u6DFB\u52A0 ${J.length} \u4E2A\u9644\u4EF6`)}catch(J){h(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${J.message}`)}finally{R=Math.max(0,R-ie.length),he()}}};d.onclick=()=>{b.value="",b.click()},$.onclick=()=>{w.value="",w.click()},b.onchange=()=>{let ie=b.files?Array.from(b.files):[];ie.length>0&&ke(ie)},w.onchange=()=>{let ie=w.files?Array.from(w.files):[];ie.length>0&&ke(ie)},Pt(E,ie=>{ke(ie)}),Pt(l,ie=>{ke(ie)}),l.addEventListener("paste",ie=>{let J=qt(ie.clipboardData);J.length>0&&(ie.preventDefault(),ke(J))});let le=(ie,J)=>{if(!C)return;let pe=C.modelsByAdapter?.[ie]||[],ye=J||pe[0]?.modelId||"";T?T.setState({boardState:C,adapterName:ie,value:ye}):T=it(A,{transport:e,boardState:C,adapterName:ie,value:ye,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{Z=!0,N=!1,ae=null,P()}}),P()},ce=()=>{if(!C)return;let ie=gt(C.snapshot.tags||[]);if(ie.length===0){D.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}D.innerHTML=ie.map(({tag:J,depth:pe})=>{let ye=L.has(J.id)?"checked":"",Be=[J.defaultModel?`\u6A21\u578B:${J.defaultModel}`:"",J.defaultVerifyPreset?`\u9A8C\u8BC1:${J.defaultVerifyPreset}`:"",J.defaultRequireWalkthrough===!0?"\u9700WT":J.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${J.id}" ${ye} />
          <span class="color-dot" style="background:${a(J.color)};"></span>
          <span>${a(J.name)}</span>
          ${Be?`<span class="task-id">(${a(Be)})</span>`:""}
        </label>
      `}).join(""),D.querySelectorAll('input[type="checkbox"]').forEach(J=>{J.onchange=()=>{let pe=Number(J.value);J.checked?L.add(pe):L.delete(pe),!v&&C&&xe(C.snapshot.tags)}})},xe=ie=>{let J=new Map(ie.map(Ce=>[Ce.id,Ce])),pe=null,ye=null,Be=null;for(let Ce of L){let ue=Ce,ee=new Set;for(;ue&&!ee.has(ue);){ee.add(ue);let se=J.get(ue);if(!se)break;!pe&&se.defaultModel&&(pe=se.defaultModel),!ye&&se.defaultVerifyPreset&&(ye=se.defaultVerifyPreset),Be===null&&typeof se.defaultRequireWalkthrough=="boolean"&&(Be=se.defaultRequireWalkthrough),ue=se.parentId}}if(!Z&&pe){let Ce=Yt(pe);if(Ce&&C){N=!1,ae=Ce;let ue=Zt(C,Ce);if(ue.isConfigured){let ee=C.adapters.find(se=>se.name.toLowerCase()===ue.adapterName.toLowerCase());ee&&(g.value=ee.name),le(g.value,ue.model)}else le(g.value,pe)}else N=!1,ae=null,le(g.value,pe)}else if(!Z&&!pe&&C){N=!0,ae=null;let Ce=We(C);g.value=Ce,le(Ce,C.config?.defaultModel||"pro")}if(!z&&ye&&(U.value=ye),!K){let Ce=!!f.value;M.checked=Ce?!1:Be!==null?Be:!!C?.config?.requireWalkthroughByDefault}},we=()=>{if(!C)return;let ie=C.snapshot.tasks,J=new Map((C.snapshot.tags||[]).map(ee=>[ee.id,ee])),pe=new Map(ie.map(ee=>[ee.id,ee])),ye=X.value.trim().toLowerCase(),Be=F.checked,Ce=v?.id??-1;H.size===0?y.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(y.innerHTML=[...H].map(ee=>{let se=pe.get(ee),Se=se?`#${se.id} ${se.title}`:`#${ee}`;return`<span class="chip">#${ee} ${a(se?se.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${ee}" title="${a(Se)}">\xD7</button></span>`}).join(""),y.querySelectorAll("[data-remove-dep]").forEach(ee=>{ee.onclick=()=>{H.delete(Number(ee.dataset.removeDep)),we()}}));let ue=ie.filter(ee=>!ee.isArchived&&ee.id!==Ce&&ee.status!=="Cancelled").filter(ee=>Be||ee.status!=="Done"||H.has(ee.id)).filter(ee=>{if(!ye)return!0;let se=ye.startsWith("#")?ye.slice(1):ye,Se=(ee.tagIds||[]).map(Ne=>J.get(Ne)?.name||"").join(" ").toLowerCase();return String(ee.id).includes(se)||ee.title.toLowerCase().includes(ye)||(je[ee.status]||ee.status).toLowerCase().includes(ye)||Se.includes(ye)}).sort((ee,se)=>{let Se=ee.status==="Done"?1:0,Ne=se.status==="Done"?1:0;return Se!==Ne?Se-Ne:se.id-ee.id});u.innerHTML=ue.length>0?ue.slice(0,80).map(ee=>{let se=H.has(ee.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${ee.id}" ${se} />
              <span class="status-badge st-${a(ee.status)}">${a(je[ee.status]||ee.status)}</span>
              <span class="task-key task-key-sm">#${ee.id}</span>
              <span class="picker-text">${a(ee.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',u.querySelectorAll('input[type="checkbox"]').forEach(ee=>{ee.onchange=()=>{let se=Number(ee.value);ee.checked?H.add(se):H.delete(se),we()}})};g.onchange=()=>{Z=!0,N=!1,ae=null;let ie=g.value,J=T?.getValue()||"",pe=C?.modelsByAdapter?.[ie]||[],ye=pe.some(Be=>Be.modelId.toLowerCase()===J.toLowerCase());le(ie,ye?J:pe[0]?.modelId||J)},U.onchange=()=>{z=!0},f.onchange=()=>{!v&&C&&xe(C.snapshot.tags)},X.oninput=we,F.onchange=we;let de=(ie,J,pe,ye,Be,Ce)=>{C=ie,g.innerHTML=ie.adapters.map(se=>`<option value="${a(se.name)}">${a(se.displayName||se.name)} (${se.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),g.value=ye;let ue=[...new Set(["default",...ie.config.verifyPresets||[],"skip"])];U.innerHTML=ue.map(se=>`<option value="${a(se)}">${se==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":se==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":a(se)}</option>`).join(""),U.value=ue.includes(Ce)?Ce:"default";let ee=ie.snapshot.tasks.filter(se=>!se.isArchived&&se.id!==J&&se.status!=="Cancelled");f.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...ee.map(se=>`<option value="${se.id}">#${se.id} [${a(je[se.status]||se.status)}] ${a(se.title)}</option>`)].join(""),f.value=pe?String(pe):"",le(ye,Be),X.value="",F.checked=!1,ce(),we()},ge=(ie,J=null,pe)=>{v=null,Z=!1,z=!1,K=!1,N=!0,ae=null,H=new Set,L=new Set,Q=[],V=new Set,R=0,i.textContent=J?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${J}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",S.textContent="\u521B\u5EFA\u5DE5\u5355",q.classList.remove("hidden"),o.reset(),c.value="50",k.value="AutoImplement",p.value=ie.config.autoMergeByDefault?"true":"false",M.checked=J?!1:!!ie.config.requireWalkthroughByDefault,W.checked=!0,de(ie,null,J,We(ie),ie.config.defaultModel||"pro","default"),he(),pe?.title&&(r.value=pe.title),pe?.description&&(l.value=pe.description),O=G(),Me("taskModal",{focusSelector:"#inTitle"})},He=(ie,J,pe)=>{if(v=J,Z=!1,z=!0,K=!0,N=J.modelSource==="default",ae=J.modelSource?.startsWith("tier:")?Yt(J.modelSource.slice(5)):null,H=new Set(J.dependencyIds||[]),L=new Set(J.tagIds||[]),Q=pe?[...pe]:[],V=new Set,R=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${J.id}`,S.textContent="\u4FDD\u5B58\u4FEE\u6539",q.classList.add("hidden"),r.value=J.title,l.value=J.description,c.value=String(J.priority),k.value=J.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",p.value=J.autoMerge?"true":"false",M.checked=!!J.requireWalkthrough,de(ie,J.id,J.parentTaskId??null,J.adapterName,J.model,J.verifyPreset),he(),prefill?.title&&(r.value=prefill.title),prefill?.description&&(l.value=prefill.description),O=G(),Me("taskModal",{focusSelector:"#inTitle"}),!pe){let ye=J.id;e.getTask(ye).then(Be=>{if(v?.id===ye&&Be.detail.attachments){let Ce=Q.filter(ue=>V.has(ue.id));Q=[...Be.detail.attachments,...Ce],he(),O=G()}}).catch(()=>{})}},Re=()=>{let ie=[...V];V.clear();for(let J of ie)e.deleteAttachment(J).catch(()=>{})},Le=()=>{Re(),T?.destroy(),T=null,Te("taskModal"),v=null,Q=[]};return Ee({id:"taskModal",onClose:Le,hasUnsavedChanges:te,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Le,document.getElementById("cancelTaskModalBtn").onclick=Le,o.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let J=g.value,pe=T?.getValue()||"",ye=!!T?.isCustomValue(),Be=!!T?.shouldSaveCustom();if(!pe){h("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ye&&Be&&await e.saveModel(J,pe,pe,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),R>0){h("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Ce=f.value,ue=Ce?Number(Ce):void 0,ee=Q.map(Se=>Se.id),se={title:r.value.trim(),description:l.value.trim(),priority:Number(c.value),executionMode:k.value,autoMerge:p.value==="true",requireWalkthrough:M.checked,verifyPreset:U.value,dependencyIds:[...H],tagIds:[...L],attachmentIds:ee};if(v)Z&&(N?se.useDefaultModel=!0:ae?(se.adapterName="auto",se.model=ae):(se.adapterName=J,se.model=pe)),ue?se.parentTaskId=ue:se.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(v.status)||delete se.dependencyIds,await e.updateTask(v.id,se),V.clear(),h(`\u5DE5\u5355 #${v.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{N||(ae?(se.adapterName="auto",se.model=ae):Z&&(se.adapterName=J,se.model=pe)),ue&&(se.parentTaskId=ue),se.publishImmediately=W.checked;let Se=await e.createTask(se);V.clear(),h(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${Se.id}`)}Le(),await t()}catch(J){h(`\u64CD\u4F5C\u5931\u8D25\uFF1A${J.message}`)}})()}),{openCreate:ge,openEdit:He,refresh:ie=>{C=ie,s.classList.contains("hidden")||(T?.setState({boardState:ie}),P())},close:Le}}function Xs(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),c="radar",k=null,p=null,f=null,x="",g="",A=!1,U="Tools/Testing/SmartTest.json",M=!1,q=()=>{s.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},W=()=>{if(q(),M&&!k&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?D():c==="slow"?X():F()},D=()=>{if(!k){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let $=k.latestProfile,b=k.activeDiagnostics||[],w=k.recentRuns||[],E=(k.flakyTests||[]).filter(R=>R.flakyTransitions>0).length,I=$?`${$.effectiveParallelism.toFixed(2)}x (${Math.round($.parallelismEfficiencyRatio*100)}%)`:"-",j=$?De($.wallDurationMs):"-",C=$?`${$.totalCases} \u9879\uFF08${$.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",v=b.length>0?b.map(R=>`
            <div class="prof-diag-card ${R.severity==="Error"?"prof-diag-err":R.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(R.code)}</span>
                <strong>${a(R.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(R.message)}</div>
              ${R.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${a(R.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',H=$&&$.stepProfiles.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${$.taskId} \xB7 ${a($.runId)}\uFF09</span></div>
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
              ${$.stepProfiles.map(R=>`
                <tr class="${R.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(R.stepCommand)}">${R.isSerialBottleneck?"\u26A0 ":""}${a(R.shortLabel)}</td>
                  <td>${a(De(R.wallDurationMs))}</td>
                  <td>${R.cumulativeCaseDurationMs>0?a(De(R.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${R.allocatedCores} \u6838</td>
                  <td>${R.effectiveParallelism>0?`${R.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${R.totalCases>0?`${R.totalCases}${R.failedCases>0?` (${R.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",L=Math.max(1,...w.map(R=>R.wallDurationMs)),Q=w.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${w.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${w.slice().reverse().map(R=>{let Z=Math.max(4,Math.round(R.wallDurationMs/L*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${R.taskId} \xB7 ${a(R.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${R.failedCases>0?"is-fail":""}" style="width:${Z}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(De(R.wallDurationMs))} \xB7 ${R.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${a(j)}</div>
          <div class="prof-kpi-sub">${a(C)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${a(I)}</div>
          <div class="prof-kpi-sub">${$?`\u914D\u989D ${$.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${b.length}</div>
          <div class="prof-kpi-sub">${k.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${E}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${v}</div>
      ${H}
      ${Q}
    `;let V=document.getElementById("profCreateOptTaskBtn");V&&(V.onclick=()=>{let R=[];if(b.length>0){R.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let Z of b)R.push(`- [${Z.code}] ${Z.title}: ${Z.message}${Z.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${Z.suggestion}\uFF09`:""}`);R.push("")}if((k?.slowestSuites||[]).length>0){R.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let Z of(k?.slowestSuites||[]).slice(0,8))R.push(`- ${Z.suiteKey}: \u4E2D\u4F4D ${(Z.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${Z.sharePercent}% / ${Z.caseCount} \u7528\u4F8B\uFF09`)}d(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",R.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},X=()=>{let $=k?.slowestSuites||[],b=k?.latestProfile?.topSlowCases||[],w=k?.flakyTests||[],E=$.length>0?`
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
              ${$.map(C=>{let v=C.deltaVsBaselineMs?`${C.deltaVsBaselineMs>0?"+":""}${De(C.deltaVsBaselineMs)}`:"-",H=(C.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${a(C.suiteKey)}</td>
                    <td>${a(De(C.medianDurationMs))}</td>
                    <td>${a(De(C.latestDurationMs))}</td>
                    <td ${H}>${a(v)}</td>
                    <td>${C.caseCount}</td>
                    <td>${C.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',I=b.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${b.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${b.map(C=>`
                <tr>
                  <td class="mono">${a(C.suiteKey)}</td>
                  <td class="mono">${a(C.caseName)}</td>
                  <td>${a(De(C.durationMs))}</td>
                  <td>${a(C.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",j=w.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${w.map(C=>`
                <tr>
                  <td class="mono">${a(`${C.suiteKey}.${C.caseName}`)}</td>
                  <td><strong style="color:${C.flakyTransitions>0?"var(--warn)":"inherit"};">${C.flakyTransitions}</strong></td>
                  <td>${C.passCount} / ${C.failCount}</td>
                  <td class="text-muted">${a(C.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${E}
      ${I}
      ${j}
    `},F=()=>{let $=p?.configHealth||k?.configHealth,b=$?`${$.status}${$.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",w=p?.previewSteps||[],E=(f?.projectGraph?.length?f.projectGraph:p?.projectGraph)||[],I=f?JSON.stringify(f.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${a(b)}</strong>
          ${$?.preset?`<span class="tag">preset: ${a($.preset)}</span>`:""}
          ${$?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${a($?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${a($?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${$?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${$.warnings.map(a).join("\uFF1B")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${a(g)}" placeholder="\u4F8B\u5982 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${A?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${w.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${w.length} \u6B65${p?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${a(p.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${w.map(V=>`
                <tr>
                  <td>${V.index}</td>
                  <td>${a(V.shortLabel)}</td>
                  <td class="mono">${V.parallelBatchId?a(V.parallelBatchId):"\u4E32\u884C"}${V.overrideMaxCpuCores?` \xB7 ${V.overrideMaxCpuCores}\u6838(off=${V.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${a(V.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${E.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${E.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${E.slice(0,20).map(V=>`
                <tr>
                  <td><strong>${a(V.name)}</strong></td>
                  <td>${V.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${a(V.directoryPrefix||V.relativePath)}</td>
                  <td class="mono">${V.coveredTestIds.length>0?a(V.coveredTestIds.join(", ")):"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${f?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${a(f.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${a(U)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${f.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${f.notes.map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(I)}</pre>
      `:""}
    `;let j=document.getElementById("profPresetSelect");j.value=x,j.onchange=()=>{x=j.value};let C=document.getElementById("profChangedPathsInput");C.onchange=()=>{g=C.value};let v=document.getElementById("profForceFullCb");v.onchange=()=>{A=v.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{u()},document.getElementById("profGenerateDraftBtn").onclick=()=>{S(!1)};let H=document.getElementById("profWritePathInput");H&&(H.onchange=()=>{U=H.value.trim()||"Tools/Testing/SmartTest.json"});let L=document.getElementById("profCopyDraftBtn");L&&I&&(L.onclick=()=>{navigator.clipboard.writeText(I).then(()=>h("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let Q=document.getElementById("profWriteDraftBtn");Q&&(Q.onclick=()=>{(async()=>{let V=(H?.value||U).trim()||"Tools/Testing/SmartTest.json";await Qe(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${V} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await S(!0,V)})()})},y=async()=>{M=!0,W();try{k=await e.getTestProfiler(15,15)}catch($){h(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${$.message}`)}finally{M=!1,W()}},u=async()=>{try{let $=g.split(/[,;\n]/).map(b=>b.trim()).filter(Boolean);p=await e.previewSmartTest({preset:x||void 0,changedPaths:$.length>0?$:void 0,forceFull:A}),W()}catch($){h(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${$.message}`)}},S=async($,b)=>{try{f=await e.generateSmartTest({preset:x||void 0,writeFile:$,outputPath:b||U}),$?(h(f.writtenFilePath?`\u5DF2\u5199\u5165 ${f.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await u()):W()}catch(w){h(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${w.message}`)}},d=()=>{Te("testProfilerModal")};return Ee({id:"testProfilerModal",onClose:d}),l.onclick=d,r.onclick=()=>{c==="smart"?u():y()},s.onclick=()=>{c="radar",W()},i.onclick=()=>{c="slow",W()},o.onclick=()=>{c="smart",W(),p||u()},{open:async()=>{c="radar",Me("testProfilerModal"),await y()},close:d}}var na="agentboard.theme",jn=new Set,Et=io(),ea=null,ta=!1;function io(){try{let e=window.localStorage.getItem(na);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function lo(e){try{window.localStorage.setItem(na,e)}catch{}}function sa(){return Et}function _n(){return Et==="light"||Et==="dark"?Et:ea||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Vn(){let e=_n(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Et,t.style.colorScheme=e;for(let n of jn)n(e,Et);return e}function aa(){if(!ta&&(ta=!0,Vn(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Et==="system"&&Vn()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function oa(e){return Et=e,lo(e),Vn()}function ra(e){return jn.add(e),()=>jn.delete(e)}function zn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var co=new Set(["Draft","Blocked","Queued"]),uo=new Set(["Planning","Running","Waiting","MergeQueued"]),po=new Set(["Done","Cancelled"]),ia=8,Xe=null;function dn(e){Xe&&Xe.container===e&&(e.removeEventListener("scroll",Xe.onScroll),e.removeEventListener("click",Xe.onClick),e.removeEventListener("keydown",Xe.onKeyDown),Xe.resizeObserver&&Xe.resizeObserver.disconnect(),Xe.scrollRafId!==null&&window.cancelAnimationFrame(Xe.scrollRafId),Xe.measureRafId!==null&&window.cancelAnimationFrame(Xe.measureRafId),Xe=null),delete e.dataset.vboardMounted}function pa(e,t){let n=Xe;if(!n||n.container!==e)return;let s=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(s<0)return;let i=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function ma(e,t,n,s){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(v=>[v.id,v])),l=new Map;for(let v of i.scheduledTasks||[])if(v.hasOverlapWarning&&v.lastTaskId){let H=l.get(v.lastTaskId)||[];H.push(v),l.set(v.lastTaskId,H)}let c=new Set(i.staleSessionTaskIds||[]),k=i.sessionActivities||{},p=i.unreadMessageCounts||{},f=To(i.tasks,i.subtaskProgressByTaskId),x=fs(t.testQueue),g=hs(o),A=o?.active??null,U=new Map(i.tasks.map(v=>[v.id,v])),M=i.statusEnteredAtUtcByTaskId||{},q={boardState:t,taskById:U,tagById:r,blockingSchedulesByTaskId:l,staleSet:c,sessionActivities:k,unreadCounts:p,subtaskProgressMap:f,testRunByTaskMap:x,mergeEntryByTaskMap:g,activeMerge:A,statusEnteredAtByTask:M,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},W=i.tasks.filter(v=>!v.isArchived&&(v.status==="Failed"||v.status==="PlanReady")).sort((v,H)=>{let L=da(v,M),Q=da(H,M);return L-Q||v.id-H.id}),D=i.tasks.filter(v=>!v.isArchived&&v.status!=="Failed"&&v.status!=="PlanReady"),X=ca(D),F=ua(X),y=D.filter(v=>co.has(v.status)).length,u=D.filter(v=>uo.has(v.status)).length,S=D.filter(v=>po.has(v.status)).length,d=D.filter(v=>v.status==="Done").map(v=>v.id),$=i.tasks.filter(v=>!!v.isArchived),b=n.archivedSectionExpanded?$.length:i.archivedTaskCount??$.length,w=n.archivedSectionExpanded?ca($,"desc"):[],E=ua(w),I=mo(e,q,s),j=e.clientWidth||window.innerWidth||1024;I.lastContainerWidth>0&&Math.abs(j-I.lastContainerWidth)>12&&I.measuredHeights.clear(),I.lastContainerWidth=j,I.ctx=q,I.callbacks=s,I.mainParentIds=F,I.archivedParentIds=E,I.doneIds=d,I.sectionTaskIds={attention:W.map(v=>v.id),main:D.map(v=>v.id),archived:n.archivedSectionExpanded?$.map(v=>v.id):[]};let C=go({attentionTasks:W,mainTasksCount:D.length,mainForest:X,mainParentIds:F,notStartedCount:y,inProgressCount:u,completedCount:S,doneIds:d,archivedCountDisplay:b,archivedForest:w,archivedParentIds:E,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:I.sectionTaskIds,containerWidth:j});I.orderedVisibleTaskIds=C.filter(v=>v.kind==="task-row").map(v=>v.task.id),I.items=C,Qn(I),Pn(I,!0)}function mo(e,t,n){if(Xe&&Xe.container===e&&e.dataset.vboardMounted==="1")return Xe;dn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:s,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Pn(o,!1)}))},onClick:r=>yo(r,o),onKeyDown:r=>bo(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Qn(o),Pn(o,!0)):Pn(o,!1)}),o.resizeObserver.observe(e)),Xe=o,o}function go(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:l,completedCount:c,doneIds:k,archivedCountDisplay:p,archivedForest:f,archivedParentIds:x,archivedExpanded:g,collapsedTaskIds:A,selectedTaskIds:U,sectionTaskIds:M,containerWidth:q}=e,W=y=>{let u=M[y]||[];if(u.length===0)return"";let S=u.filter(b=>U.has(b)).length,d=S>0&&S===u.length,$=S>0&&S<u.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${y}" title="${d?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${u.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${$?" is-partial":""}" data-section-select="${y}" ${d?"checked":""} />
      </label>
    `},D=n.filter(y=>y.status==="Failed").length,X=n.filter(y=>y.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${W("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${D>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${D}</span>`:""}
          ${X>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${X}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ne("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((y,u)=>{t.push({kind:"task-row",key:`task:att:${y.id}`,section:"attention",task:y,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:u===n.length-1,estimatedHeight:Kn(y,q)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${W("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${r}</span>
            <span class="tag tag-plan">\u8FDB\u884C\u4E2D ${l}</span>
            <span class="tag tag-ok">\u5DF2\u5B8C\u6210 ${c}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F</span>
          ${o.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${ne("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${ne("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${k.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${ne("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${k.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let F=la(i,A);if(F.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):F.forEach((y,u)=>{t.push({kind:"task-row",key:`task:main:${y.node.task.id}`,section:"main",task:y.node.task,depth:y.depth,hasChildren:y.hasChildren,isExpanded:y.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:y.node.parentInSameSection,isLastInSection:u===F.length-1,estimatedHeight:Kn(y.node.task,q)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&f.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?W("archived"):""}
          <span class="section-collapse-caret">${ne(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${p}</span>
          <span class="text-faint">${g?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&x.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ne("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ne("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),g){let y=la(f,A);y.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):y.forEach((u,S)=>{t.push({kind:"task-row",key:`task:arch:${u.node.task.id}`,section:"archived",task:u.node.task,depth:u.depth,hasChildren:u.hasChildren,isExpanded:u.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:u.node.parentInSameSection,isLastInSection:S===y.length-1,estimatedHeight:Kn(u.node.task,q)})})}return t}function Kn(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Qn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],i=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function fo(e,t,n){if(n<=0)return 0;let s=0,i=n-1;for(;s<i;){let o=s+i+1>>1;e[o]<=t?s=o:i=o-1}return s}function Pn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=s+i,r=fo(e.offsets,s,n),l=r;for(;l<n-1&&e.offsets[l+1]<o;)l++;let c=Math.max(0,r-ia),k=Math.min(n-1,l+ia);if(!t&&c===e.lastRenderStart&&k===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=k;let p=[];for(let x=c;x<=k;x++)p.push(vo(e.items[x],e.ctx));let f=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(f)}px, 0)`,e.windowEl.innerHTML=p.join(""),jt(),ho(e,c)}function ho(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let c=n[l],k=c.dataset.vkey;if(!k)continue;let p=c.offsetHeight;if(p>0){let f=e.measuredHeights.get(k);(f===void 0||Math.abs(f-p)>=1)&&(e.measuredHeights.set(k,p),i=!0)}}if(!i)return;Qn(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function vo(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",k=e.hasItems?"is-has-items":"is-empty",p=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${k} ${p} ${c}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${c}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let i=$o(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function yo(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let U=s.dataset.sectionSelect,M=t.sectionTaskIds[U]||[];t.callbacks.onToggleSectionSelection(M,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let k=n.closest(".card-force-wake");if(k){e.stopPropagation(),t.callbacks.onForceWake(Number(k.dataset.taskId));return}let p=n.closest(".card-archive-btn");if(p){e.stopPropagation(),t.callbacks.onArchiveTask(Number(p.dataset.taskId),p.dataset.nextArchived==="true");return}let f=n.closest(".card-approve-btn");if(f){e.stopPropagation(),t.callbacks.onApprovePlan(Number(f.dataset.taskId));return}let x=n.closest(".card-retry-btn");if(x){e.stopPropagation(),t.callbacks.onRetryTask(Number(x.dataset.taskId));return}let g=n.closest(".card-start-now-btn");if(g){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(g.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let U=[...t.doneIds];if(U.length===0)return;(async()=>await Qe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${U.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(U))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let A=n.closest(".task-row-card");if(A&&A.dataset.taskId){let U=Number(A.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(U,!t.ctx.selectedTaskIds.has(U),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(U)}}function bo(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function la(e,t){let n=[],s=(i,o)=>{for(let r of i){let l=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:l,isExpanded:c}),l&&c&&s(r.children,o+1)}};return s(e,0),n}function da(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function ca(e,t="asc"){let n=new Map(e.map(p=>[p.id,p])),s=new Map,i=[];for(let p of e)if(p.parentTaskId&&n.has(p.parentTaskId)&&p.parentTaskId!==p.id){let f=s.get(p.parentTaskId)||[];f.push(p),s.set(p.parentTaskId,f)}else i.push(p);let o=t==="desc"?(p,f)=>f.id-p.id:(p,f)=>p.id-f.id;i.sort(o);for(let p of s.values())p.sort((f,x)=>f.id-x.id);let r=new Set,l=(p,f)=>{r.add(p.id);let x=s.get(p.id)||[],g=[];for(let A of x)r.has(A.id)||g.push(l(A,!0));return{task:p,children:g,parentInSameSection:f}},c=i.map(p=>l(p,!1)),k=e.filter(p=>!r.has(p.id)).sort(o);for(let p of k)r.has(p.id)||c.push(l(p,!1));return c}function ua(e){let t=[],n=s=>{for(let i of s)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function $o(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],i=t.staleSet.has(e.id),o=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,c=t.boardState.snapshot.mergeLockTaskId===e.id,k=t.testRunByTaskMap.get(e.id),p=`card-st-${e.status}`,f=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",x=s.length>0?"card-schedule-warn":"",g=e.isArchived?"card-is-archived":"",A=t.selectedTaskIds.has(e.id),U=A?"card-is-selected":"",M="";n.isTreeSection&&(n.hasChildren?M=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${ne(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:M='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let q="";e.status==="Failed"&&e.lastError?q=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${a(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(q=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`);let W=[];if(n.showEnteredWait){let S=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(S).getTime())/1e3);W.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${ne("clock",12)}
        <span data-live-since="${a(S)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${a(Ke(d))}</span>
      </span>
    `)}if(e.status==="Waiting"){let S=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"\u4FE1\u7BB1";W.push(`
      <span class="telemetry-pill is-wait" title="${a(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${ne("clock",12)}
        <span>\u7B49 ${a(S)} \xB7 ${a(fn(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let D=yn(t.subtaskProgressMap.get(e.id),"row");if(D&&W.push(D),e.status==="MergeQueued"){let S=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),$=bn(S,d,k);$&&W.push(`<div class="row-progress-slot">${$}</div>`)}else{let S=sn(k,e.status,!0);S&&W.push(`<div class="row-progress-slot">${S}</div>`)}let X=wo(o,i);X&&W.push(X);let F=[];e.parentTaskId&&!n.parentInSameSection&&F.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${ne("arrow-up",10)}#${e.parentTaskId}</span>`),r>0&&F.push(`<span class="tag tag-msg">${ne("mail",11)}<span>${r}</span></span>`),l>0&&F.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${ne("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?F.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${a(e.walkthroughDocPath)}">${ne("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${ne("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&F.push(`<span class="tag" title="Walkthrough\uFF1A${a(e.walkthroughDocPath)}">${ne("file-text",11)}<span>WT</span></span>`),c&&F.push(`<span class="tag tag-warn">${ne("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let S of s)F.push(`<span class="tag tag-err" title="${a(S.overlapWarningMessage||"")}">${ne("alert",11)}<span>\u963B\u585E:${a(S.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&F.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&F.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(S=>`#${S}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?F.push(`<span class="tag tag-hash">${a(vt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&F.push(`<span class="tag tag-branch">\u5206\u652F@${a(vt(e.deliveredBranchHash))}</span>`);let y=(e.tagIds||[]).map(S=>t.tagById.get(S)).filter(S=>!!S);for(let S of y.slice(0,2))F.push(`<span class="tag tag-custom" style="border-color:${a(S.color)};color:${a(S.color)};">${a(S.name)}</span>`);y.length>2&&F.push(`<span class="tag">+${y.length-2}</span>`);let u=[];return u.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${ne("folder",12)}</button>`),!e.isArchived&&ko(e,t)&&u.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${ne("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&u.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ne("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&u.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ne("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&u.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ne("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&u.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${ne("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&u.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${ne("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${p} ${x} ${g} ${U}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${A?"checked":""} />
        </label>
        ${M}
        <span class="task-key ${f}">#${e.id}</span>
        <span class="status-badge st-${a(e.status)}">${a(je[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${q}
        </div>
      </div>
      <div class="row-center">
        ${W.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${F.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${a(e.model)}">P${e.priority} \xB7 ${a(e.model)}</span>
        ${u.length>0?`<div class="row-actions">${u.join("")}</div>`:""}
      </div>
    </article>
  `}function To(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=s.get(i.parentTaskId)||[];o.push(i),s.set(i.parentTaskId,o)}for(let[i,o]of s.entries()){let r=vn(o);r&&n.set(i,r)}return n}function ko(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function wo(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ne("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ne("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ne("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ne("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ne("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ne("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ne("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${ne("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Gn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Jn=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Zn=80,At=new Set,lt="full",ga="",fa=0,ha=0,Oe=0,Ze=0,Yn=0,cn=null,So=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Mo(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=s/i,r=Jn[Jn.length-1];for(let p of Jn)if(p>=o){r=p;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,k=[];for(let p=c;p<=t;p+=r){let f=(p-e)/s*100;f>=0&&f<=100&&k.push({ms:p,pct:f,label:gn(p,l)})}return(k.length===0||k[0].pct>14)&&k.unshift({ms:e,pct:0,label:gn(e,l)}),k[k.length-1].pct<86&&k.push({ms:t,pct:100,label:gn(t,l)}),k}function va(e,t,n,s){cn&&(cn.disconnect(),cn=null),e.className="timeline-page";let i=new Map(n.map(O=>[O.id,O])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;ga!==l||Ze<=Oe||Oe<o-12e4||Ze>r+3e5?(ga=l,Oe=o,Ze=r):Math.abs(Ze-ha)<9e4&&Math.abs(Oe-fa)<9e4?(Oe=o,Ze=r):(Oe=Math.max(o,Math.min(Oe,r-6e4)),Ze=Math.min(r,Math.max(Oe+6e4,Ze))),fa=o,ha=r;let c=t.excludedArchivedTaskCount??0,k=So.map(O=>`
    <button type="button" class="view-btn ${s.rangePreset===O.key?"active":""}" data-tl-range="${O.key}">${O.label}</button>
  `).join(""),p=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,f=Gn.map(O=>`
      <button type="button" class="legend-item legend-toggle ${At.has(O.key)?"is-hidden":""}" data-series-toggle="${O.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${O.swatchClass}" style="border-top-color:${O.color};"></i>
        <span>${a(O.label)}</span>
      </button>
    `).join(""),x=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(O=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Ft[O]};"></i>
      ${a(je[O])}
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
          ${k}
        </div>
        ${p}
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
            <button type="button" class="view-btn ${lt==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${lt==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${lt==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${lt==="mini"?"is-mini":lt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${x}
    </div>
  `;let g=e.querySelector("#tlWorkspace"),A=e.querySelector("#tlChartBand"),U=e.querySelector("#tlYAxisCol"),M=e.querySelector("#tlChartWrap"),q=e.querySelector("#tlTopAxisTrack"),W=e.querySelector("#tlTopTicks"),D=e.querySelector("#tlBottomTicks"),X=e.querySelector("#tlScroll"),F=e.querySelector("#tlRowsHost"),y=e.querySelector("#tlCrosshairLine"),u=e.querySelector("#tlCrosshairPill"),S=e.querySelector("#tlChartTooltip"),d=Date.now(),$=t.concurrencySeries||[],b=$.map(O=>new Date(O.atUtc).getTime()),w=[],E=()=>q.getBoundingClientRect(),I=()=>window.innerWidth<=640?60:44,j=()=>{let O=Math.max(240,q.clientWidth||640);w=Mo(Oe,Ze,O);let T=w.map((P,G)=>`<span class="tl-tick-label ${G===0&&P.pct<4?"is-first":G===w.length-1&&P.pct>96?"is-last":""}" style="left:${P.pct.toFixed(3)}%;">${a(P.label)}</span>`).join("");W.innerHTML=T,D.innerHTML=T},C=()=>{if(lt==="collapsed")return;let O=Math.max(240,Math.floor(M.clientWidth||q.clientWidth||640)),T=lt==="mini"?64:154,P=10,te=Math.max(24,T-P-8),he=Math.max(1,Ze-Oe),ke=Gn.filter(ue=>!At.has(ue.key)),le=$.reduce((ue,ee)=>Math.max(ue,ee.activeExecutionCount,ee.activeTestCount??0,ee.queuedTestCount??0,ee.waitingCount,ee.mergeQueuedCount,ee.planReadyCount),0),ce=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,le+1,2),xe=ue=>(ue-Oe)/he*O,we=ue=>P+te-ue/ce*te;U.innerHTML=`<span>${ce}</span>${lt==="full"?`<span>${Math.round(ce/2)}</span>`:""}<span>0</span>`;let de=te/ce,ge=Math.min(3.2,Math.max(1.8,de*.22)),He=P+2,Re=P+te-1.5,Le=new Map;for(let ue of ke)Le.set(ue.key,new Array($.length));for(let ue=0;ue<$.length;ue++){let ee=$[ue],se=new Map;for(let Se of ke){let Ne=Se.pick(ee),tt=se.get(Ne)||[];tt.push(Se),se.set(Ne,tt)}for(let[Se,Ne]of se.entries()){let tt=we(Se),_=Ne.length;for(let Fe=0;Fe<_;Fe++){let at=tt;_>1?at=Se===0?Re-(_-1-Fe)*ge:tt+(Fe-(_-1)/2)*ge:Se===0&&(at=Re),Le.get(Ne[Fe].key)[ue]=Math.max(He,Math.min(Re,at))}}}let Ve=ue=>{if($.length===0)return"";let ee=Le.get(ue.key);if(!ee||ee.length===0)return"";let se=`M ${xe(b[0]).toFixed(1)} ${ee[0].toFixed(1)}`;for(let Se=1;Se<$.length;Se++){let Ne=ee[Se-1].toFixed(1),tt=xe(b[Se]).toFixed(1),_=ee[Se].toFixed(1);se+=` L ${tt} ${Ne} L ${tt} ${_}`}return se},ie=()=>{if($.length===0||At.has("active"))return"";let ue=`M ${xe(b[0]).toFixed(1)} ${we($[0].activeExecutionCount).toFixed(1)}`;for(let Ne=1;Ne<$.length;Ne++){let tt=we($[Ne-1].activeExecutionCount).toFixed(1),_=xe(b[Ne]).toFixed(1),Fe=we($[Ne].activeExecutionCount).toFixed(1);ue+=` L ${_} ${tt} L ${_} ${Fe}`}let ee=xe(b[$.length-1]).toFixed(1),se=xe(b[0]).toFixed(1),Se=(P+te).toFixed(1);return`${ue} L ${ee} ${Se} L ${se} ${Se} Z`},J=w.map(ue=>{let ee=ue.pct/100*O;return`<line x1="${ee.toFixed(1)}" y1="${P}" x2="${ee.toFixed(1)}" y2="${(P+te).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),pe=[0,Math.round(ce/2),ce].filter((ue,ee,se)=>se.indexOf(ue)===ee).map(ue=>{let ee=we(ue);return`<line x1="0" y1="${ee.toFixed(1)}" x2="${O}" y2="${ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ye=we(t.maxConcurrency),Be=ie(),Ce=ke.map(ue=>{let ee=Ve(ue);if(!ee)return"";let se=ue.dashArray?` stroke-dasharray="${ue.dashArray}"`:"";return`<path d="${ee}" fill="none" stroke="${ue.color}" stroke-width="${ue.strokeWidth}"${se} stroke-linejoin="round" stroke-linecap="round" />`}).join("");M.innerHTML=`
      <svg width="${O}" height="${T}" viewBox="0 0 ${O} ${T}" class="concurrency-svg" preserveAspectRatio="none">
        ${pe}
        ${J}
        <line x1="0" y1="${ye.toFixed(1)}" x2="${O}" y2="${ye.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ce}
      </svg>
    `},v=()=>{let O=t.tasks.length;if(O===0){F.style.paddingTop="0px",F.style.paddingBottom="0px",F.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let T=I(),P=Math.max(1,Ze-Oe),G=O>Zn,te=0,he=O;if(G){let ce=X.clientHeight||480,xe=Math.ceil(ce/T);te=Math.max(0,Math.floor(X.scrollTop/T)-8),he=Math.min(O,te+xe+16),F.style.paddingTop=`${te*T}px`,F.style.paddingBottom=`${Math.max(0,O-he)*T}px`}else F.style.paddingTop="0px",F.style.paddingBottom="0px";let ke=w.map(ce=>`<span class="gantt-gridline" style="left:${ce.pct.toFixed(3)}%;"></span>`).join(""),le=t.tasks.slice(te,he);F.innerHTML=le.map(ce=>{let xe=ce.tagIds.slice(0,1).map(ge=>{let He=i.get(ge);return He?`<span class="tag tag-custom" style="border-color:${a(He.color)};color:${a(He.color)};">${a(He.name)}</span>`:""}).join(""),we=ce.spans.map(ge=>{let He=new Date(ge.startedAtUtc).getTime(),Re=ge.endedAtUtc?new Date(ge.endedAtUtc).getTime():d;if(Re<=Oe||He>=Ze)return"";let Le=Math.max(Oe,He),Ve=Math.min(Ze,Re);if(Ve<=Le)return"";let ie=(Le-Oe)/P*100,J=Math.max(.45,(Ve-Le)/P*100),pe=Ft[ge.status]||"#64748b",ye=Math.max(0,(Re-He)/1e3),Be=`${je[ge.status]||ge.status}\uFF08\u7B2C ${ge.attempt} \u6B21\uFF09
${Ae(ge.startedAtUtc)} ~ ${ge.endedAtUtc?Ae(ge.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ke(ye)}${ge.note?`
\u8BF4\u660E\uFF1A${ge.note}`:""}`;return`<div class="gantt-seg" style="left:${ie.toFixed(3)}%;width:${J.toFixed(3)}%;background:${pe};" title="${a(Be)}"></div>`}).join(""),de=ce.currentStatus==="Failed"?"task-key-err":ce.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${ce.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${de}">#${ce.taskId}</span>
              <span class="gantt-title" title="${a(ce.title)}">${a(ce.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(ce.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(je[ce.currentStatus]||ce.currentStatus)}</span>
              ${xe}
            </div>
          </div>
          <div class="gantt-track">
            ${ke}
            <div class="gantt-bar-wrap">${we}</div>
          </div>
        </div>
      `}).join("")},H=()=>{j(),C(),v()},L=(O,T)=>{let P=E(),G=g.getBoundingClientRect();if(P.width<=0)return;let te=O-P.left;if(te<0||te>P.width){Q();return}let he=P.left-G.left+te,ke=(lt==="collapsed"?q:A).getBoundingClientRect().top-G.top,le=X.getBoundingClientRect().bottom-G.top;y.style.top=`${Math.max(0,Math.round(ke))}px`,y.style.height=`${Math.max(0,Math.round(le-ke))}px`,y.style.transform=`translateX(${he.toFixed(1)}px)`,y.classList.remove("hidden");let ce=te/P.width,xe=Oe+ce*(Ze-Oe);u.textContent=Dn(xe);let we=Math.max(58,Math.min(P.width-58,te));if(u.style.left=`${we.toFixed(0)}px`,u.classList.remove("hidden"),T&&$.length>0&&lt!=="collapsed"){let de=0;for(let J=0;J<b.length&&b[J]<=xe;J++)de=J;let ge=$[de],He=Gn.map(J=>`
        <div class="chart-tooltip-row" ${At.has(J.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${J.color};"></i>${a(J.label)}</span>
          <span class="chart-tooltip-val">${J.pick(ge)}</span>
        </div>
      `).join("");S.innerHTML=`
        <div class="chart-tooltip-time">${a(Dn(xe))}</div>
        ${He}
      `,S.classList.remove("hidden");let Re=S.offsetWidth||180,Le=A.getBoundingClientRect().top-G.top+8,Ve=he+12,ie=Ve+Re>G.width-8?Math.max(8,he-Re-12):Ve;S.style.top=`${Math.round(Le)}px`,S.style.left=`${Math.round(ie)}px`}else S.classList.add("hidden")},Q=()=>{y.classList.add("hidden"),u.classList.add("hidden"),S.classList.add("hidden")},V=(O,T=.5)=>{let P=Math.max(6e4,r-o),G=Ze-Oe,te=Math.min(P,6e4),he=Math.max(te,Math.min(P,G*O)),le=Oe+G*T-he*T,ce=le+he;le<o&&(le=o,ce=Math.min(r,le+he)),ce>r&&(ce=r,le=Math.max(o,ce-he)),Oe=le,Ze=ce,H()},R=()=>{Oe=o,Ze=r,H()},Z=e.querySelector("#tlToggleArchivedBtn");Z&&(Z.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(O=>{O.onclick=()=>{let T=O.dataset.tlRange;T&&T!==s.rangePreset&&s.onChangeRangePreset(T)}}),e.querySelectorAll("[data-series-toggle]").forEach(O=>{O.onclick=()=>{let T=O.dataset.seriesToggle;At.has(T)?(At.delete(T),O.classList.remove("is-hidden")):(At.add(T),O.classList.add("is-hidden")),C()}}),e.querySelectorAll("[data-chart-mode]").forEach(O=>{O.onclick=()=>{lt=O.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(T=>T.classList.toggle("active",T===O)),A.classList.toggle("is-mini",lt==="mini"),A.classList.toggle("is-collapsed",lt==="collapsed"),H()}}),e.querySelector("#tlZoomInBtn").onclick=()=>V(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>V(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>R(),q.ondblclick=()=>R();let z=null,K=0,ae=0;q.onmousedown=O=>{z=O.clientX,K=Oe,ae=Ze;let T=G=>{if(z===null)return;let te=Math.max(1,q.clientWidth),he=G.clientX-z,ke=ae-K,le=-(he/te)*ke,ce=K+le,xe=ae+le;ce<o&&(ce=o,xe=o+ke),xe>r&&(xe=r,ce=Math.max(o,r-ke)),Oe=ce,Ze=xe,H()},P=()=>{z=null,window.removeEventListener("mousemove",T),window.removeEventListener("mouseup",P)};window.addEventListener("mousemove",T),window.addEventListener("mouseup",P)};let N=(O,T)=>{if(T&&!O.ctrlKey&&!O.metaKey)return;O.preventDefault();let P=E(),G=P.width>0?Math.max(0,Math.min(1,(O.clientX-P.left)/P.width)):.5;V(O.deltaY>0?1.35:.74,G)};if(q.addEventListener("wheel",O=>N(O,!1),{passive:!1}),g.addEventListener("wheel",O=>N(O,!0),{passive:!1}),M.onmousemove=O=>L(O.clientX,!0),X.onmousemove=O=>L(O.clientX,!1),g.onmouseleave=()=>Q(),F.onclick=O=>{let T=O.target.closest(".gantt-row");T&&T.dataset.taskId&&s.onSelectTask(Number(T.dataset.taskId))},X.onscroll=()=>{Yn=X.scrollTop,t.tasks.length>Zn&&v()},H(),X.scrollTop=Yn,t.tasks.length>Zn&&Yn>0&&v(),typeof ResizeObserver<"u"){let O=Math.floor(q.clientWidth);cn=new ResizeObserver(()=>{let T=Math.floor(q.clientWidth);T>0&&Math.abs(T-O)>=6&&(O=T,H())}),cn.observe(q)}}function ya(e){aa();let t=null,n=null,s=null,i="board",o=!1,r=new Set,l=new Set,c=null,k=!0,p="24h",f=new Map,x=0,g=!1,A,U="",M="",q=null,W=!1,D=!1,X="",F="normal",y="",u={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),d=document.getElementById("systemAlertBar"),$=document.getElementById("batchActionBar"),b=document.getElementById("repoPopover"),w=document.getElementById("queuePopover"),E=document.getElementById("resourcePopover"),I=document.getElementById("toolsMenuPopover"),j=document.getElementById("filterPopover"),C=document.getElementById("repoBadge"),v=document.querySelector(".view-switch"),H=document.getElementById("queuePillBtn"),L=document.getElementById("resourcePillBtn"),Q=document.getElementById("toolsMenuBtn"),V=document.getElementById("moreFilterBtn"),R=document.getElementById("refreshBtn"),Z=document.getElementById("createBtn"),z=document.querySelector(".filterbar"),K=document.getElementById("filterTimePreset"),ae=document.getElementById("customTimeWrap"),N=document.getElementById("filterCustomFrom"),O=document.getElementById("filterCustomTo"),T=document.getElementById("filterTerminalOnly"),P=document.getElementById("filterTagSelect"),G=document.getElementById("filterIncludeChildTags"),te=document.getElementById("filterSearch"),he=document.getElementById("filterCountBadge"),ke=document.getElementById("clearFilterBtn"),le=document.getElementById("activeFilterCount"),ce=document.getElementById("archiveBoxBtn"),xe=()=>{R.innerHTML=`${ne("refresh",13)}<span>\u5237\u65B0</span>`,Z.innerHTML=`${ne("plus",13)}<span>\u65B0\u5EFA</span>`,I.querySelectorAll("[data-menu-icon]").forEach(B=>{let Y=B.dataset.menuIcon;if(Y){let re=B.textContent||"";B.innerHTML=`${ne(Y,14)}<span>${a(re)}</span>`}});let m={system:"monitor",light:"sun",dark:"moon"};I.querySelectorAll("[data-theme-pref]").forEach(B=>{let Y=B.dataset.themePref,re=B.textContent||"";B.innerHTML=`${ne(m[Y],12)}<span>${a(re)}</span>`})},we=()=>{let m=sa(),B=_n();I.querySelectorAll("[data-theme-pref]").forEach(Y=>{Y.classList.toggle("active",Y.dataset.themePref===m)}),Q.title=`\u5916\u89C2\u4E3B\u9898\uFF08${zn(m,B)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};xe(),we(),ra(()=>{we(),i==="timeline"&&t&&n&&Ue(t)&&nt()}),I.querySelectorAll("[data-theme-pref]").forEach(m=>{m.onclick=()=>{let B=m.dataset.themePref,Y=oa(B);h(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${zn(B,Y)}`)}}),Rs();let de=m=>{for(let B of[b,w,E,I,j])B!==m&&B.classList.add("hidden")},ge=()=>{Re(),o=!1,r.clear(),l.clear(),c=null,f.clear(),u.selectedTagId=null,u.search="",P.value="",te.value="",n=null,U="",M=""},He=Vs(e,{onRepositoryChanged:async()=>{ge(),await me(!1,!0)},onUserConfigUpdated:async()=>{await me(!1,!0)}}),Re=()=>{s=null,ws(),Te("detailDrawer")};Ee({id:"detailDrawer",onClose:Re,hasUnsavedChanges:Ss,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"attachModal",onClose:()=>Te("attachModal"),hasUnsavedChanges:()=>{let m=document.getElementById("attachModal");if(!m||m.classList.contains("hidden"))return!1;let B=document.getElementById("inAttachSessionId").value.trim(),Y=document.getElementById("inAttachTitle").value.trim(),re=document.getElementById("inAttachDesc").value.trim();return!!(B||Y||re)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"perfPlanModal",onClose:()=>Te("perfPlanModal")}),Ee({id:"fastForwardModal",onClose:()=>Te("fastForwardModal")});let Le=()=>{He.open(t,"user")},Ve=Ys(e,async()=>{await me(!1,!0)},Le),ie=ds(e,async m=>{m&&(l.clear(),c=null),await me(!1,!0)},Le),J=Zs(e,async()=>{await me(!1,!0)}),pe=Ds(e,async()=>{await me(!1,!0)},Le),ye=Ls(e),Be=Hs(e),Ce=Xs(e,(m,B)=>{Ue(t)&&Ve.openCreate(t,null,{title:m,description:B})}),ue=zs(e,{onOpenUpdateFeedSettings:()=>{He.open(t,"user")},onReconnectingChange:(m,B)=>{D=m,X=B||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let Y=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);et(Y)},onStatusLoaded:m=>{let B=document.getElementById("menuUpdateMeta");if(B){let Y=Je(m.currentVersion);B.textContent=m.lastCheck?.hasUpdate?`${Y} \xB7 \u6709\u65B0\u7248`:Y}},onUpdateCompleted:async()=>{await me(!1,!0)}}),ee=Qs(e,{onLifecycleModeChange:(m,B)=>{F=m,y=B||"";let Y=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);et(Y)},onRestartCompleted:async()=>{await me(!1,!0)}}),se=_s(e,async()=>{await me(!1,!0)},m=>{St(m,!1)},Le),Se={onSelectTask:m=>{St(m,!1)},onUpdateRuntime:async(m,B,Y,re,be)=>{try{await e.updateRuntime(m,B,Y,re,be),be&&h("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await me(!1,!0)}catch($e){h(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${$e.message}`)}},onProbeAntigravity:async()=>{try{let m=await e.probeAntigravity();return h(m.message||(m.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await me(!1,!0),m}catch(m){return h(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${m.message}`),null}},onConnectAntigravity:async m=>{try{let B=await e.connectAntigravity(m);return h(B.message||(B.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),B.connected&&await me(!1,!0),B}catch(B){return h(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${B.message}`),null}},onProbeAdapter:async m=>{try{let B=await e.probeAdapter(m),Y=B.connected?`${m} \u8FDE\u63A5\u6B63\u5E38`:`${m} \u672A\u8FDE\u63A5`,re=typeof B.syncedModelCount=="number"&&B.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${B.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return h(`${B.message||Y}${re}`),await me(!1,!0),B}catch(B){return h(`\u68C0\u6D4B ${m} \u8FDE\u63A5\u5931\u8D25\uFF1A${B.message}`),null}},onRefreshAdapterModels:async m=>{try{let B=await e.refreshAdapterModels(m),Y=B.models?.length??0;return h(`\u5DF2\u5237\u65B0 ${B.adapterName||m} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${Y} \u4E2A\u6A21\u578B\uFF09`),await me(!1,!0),B}catch(B){return h(`\u5237\u65B0 ${m} \u6A21\u578B\u5931\u8D25\uFF1A${B.message}`),null}},onApplyPerformancePreset:async m=>{try{let B=await e.applyPerformancePreset(m,!1);h(B.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${B.record.presetName}\u300D\uFF1A${B.record.summary}`:`\u9884\u8BBE\u300C${B.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${B.record.errorMessage||B.record.summary}`),await me(!1,!0)}catch(B){h(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${B.message}`)}},onOpenPerformancePlanModal:()=>{de(),tt()},onOpenTestProfilerModal:()=>{de(),Ue(t)&&Ce.open(t)},onShowToast:m=>{h(m)}},Ne={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async m=>{let B=await e.setPerformancePlanEnabled(m);return await me(!0,!0),B},onSavePreset:async m=>{let B=await e.savePerformancePreset(m);return await me(!0,!0),B.snapshot},onDeletePreset:async m=>{let B=await e.deletePerformancePreset(m);return await me(!0,!0),B},onApplyPreset:async(m,B)=>{let Y=await e.applyPerformancePreset(m,B);return await me(!0,!0),Y},onSaveRule:async m=>{let B=await e.savePerformanceRule(m);return await me(!0,!0),B.snapshot},onDeleteRule:async m=>{let B=await e.deletePerformanceRule(m);return await me(!0,!0),B},onToggleRule:async(m,B)=>{let Y=await e.togglePerformanceRule(m,B);return await me(!0,!0),Y.snapshot},onApplyTemplate:async m=>{let B=await e.applyPerformanceTemplate(m);return await me(!0,!0),B},onConfirm:(m,B,Y="\u786E\u5B9A",re=!1)=>Qe(B,m,Y,re),onShowToast:m=>h(m)};async function tt(){Me("perfPlanModal"),t?.performancePlan&&Ye(t.performancePlan,Ne);try{let m=await e.getPerformancePlans();Ye(m,Ne)}catch(m){h(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${m.message}`)}}function _(){if(!t||!t.snapshot){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let m=document.getElementById("fastForwardTargetHint");m&&(m.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Me("fastForwardModal")}async function Fe(){if(!Ue(t)){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?nt():(o=!0,await me(!1,!0)),window.requestAnimationFrame(()=>{pa(S,"archived")})}function at(m){let B=m.snapshot?(()=>{let{generatedAtUtc:Y,...re}=m.snapshot;return re})():null;return JSON.stringify({hasActiveRepository:m.hasActiveRepository!==!1&&!!m.snapshot,activeRepositoryId:m.activeRepositoryId??null,repositories:m.repositories??[],userConfig:m.userConfig??null,snapshot:B,adapters:m.adapters,modelsByAdapter:m.modelsByAdapter,connectedWaiterTaskIds:m.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:m.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:m.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:m.pendingMergeRetryTaskIds,testQueue:m.testQueue,mergeQueue:m.mergeQueue,performancePlan:m.performancePlan})}function ze(m,B){if(t){h(`${m}\uFF1A${B}`);return}dn(S),S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(m)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(B)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let Y=document.getElementById("retryBootBtn");Y&&(Y.onclick=()=>{me(!1,!0)})}function Ue(m){return!!(m&&m.hasActiveRepository!==!1&&m.snapshot)}function yt(){if(!t)return;let m=t.repositories||[],B=document.getElementById("menuRepoMgrMeta");B&&(B.textContent=m.length>0?`${m.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let Y=document.getElementById("menuPerfPlanMeta");if(Y){let Ie=t.performancePlan;Ie?Ie.enabled?Ie.nextTrigger?Y.textContent=`\u4E0B\u6B21 ${Ie.nextTrigger.displayText}`:Y.textContent=Ie.presets.length>0?`${Ie.presets.length} \u9884\u8BBE`:"":Y.textContent="\u5DF2\u505C\u7528":Y.textContent=""}if(!Ue(t)){C.textContent=m.length>0?`\u9009\u62E9\u4ED3\u5E93 (${m.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",v.classList.add("hidden"),z.classList.add("hidden"),D||F!=="normal"?et([]):d.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Ie=(t.adapters||[]).filter(An=>An.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${Ie}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",H.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),ce.textContent="\u5DF2\u5F52\u6863 (0)",ce.classList.add("hidden"),E.classList.contains("hidden")||wn(E,t,Se),b.classList.contains("hidden")||Mn(b,t,In);return}v.classList.remove("hidden"),z.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:re,testQueue:be,mergeQueue:$e}=t;C.textContent=`${re.repositoryName} \xB7 ${re.baseBranch} \u25BE`;let _e=Math.max(1,re.totalLogicalProcessors??16),ot=re.testMaxCpuCores??0,st=ot>0&&ot<_e?`${ot}\u6838`:"\u6EE1\u6838",ht=document.getElementById("slotLiveDot");ht.className=re.dispatchPaused?"live-dot is-warn":re.activeSlotCount>0?"live-dot is-run":"live-dot";let dt=t.performancePlan?.currentMaxCpuPerformancePercent,Mt=dt!=null&&dt<100?` \xB7 CPU ${dt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${re.activeSlotCount}/${re.maxConcurrency} \xB7 ${st}${Mt}`;let ut=t.performancePlan?.recentEvents?.[0];W?ut&&ut.eventId!==q&&(q=ut.eventId,ut.triggerSource==="schedule"&&h(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${ut.presetName}\u300D\uFF1A${ut.summary}`)):(W=!0,q=ut?.eventId||null);let xt=$e?.active,Pe=$e?.queued?.length??0,Rt=be?.running||[],Bt=be?.queued?.length??0,fe=document.getElementById("queueLiveDot"),qe=document.getElementById("queuePillText");if(H.classList.remove("is-active","is-test-running","is-warn"),xt){H.classList.add("is-active"),fe.className="live-dot is-merge";let Ie=Pe+Bt;qe.textContent=`\u5408\u5165 #${xt.taskId} ${xt.stageLabel}${Ie>0?` (+${Ie})`:""}`}else if(Rt.length>0){H.classList.add("is-test-running"),fe.className="live-dot is-test";let Ie=Rt[0],An=(Ie.totalStepCount||0)>0?` ${Math.min(Ie.currentStepIndex||(Ie.completedStepCount||0)+1,Ie.totalStepCount)}/${Ie.totalStepCount}`:"",wa=Ie.estimatedRemainingMs?` ~${De(Ie.estimatedRemainingMs)}`:"",ns=Math.max(0,Rt.length-1)+Bt+Pe;qe.textContent=`\u6D4B\u8BD5 #${Ie.taskId}${An}${wa}${ns>0?` (+${ns})`:""}`}else Pe>0||Bt>0?(H.classList.add("is-warn"),fe.className="live-dot is-warn",qe.textContent=`\u961F\u5217\u7B49\u5F85 ${Pe+Bt}`):(fe.className="live-dot",qe.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let ct=document.getElementById("pauseDispatchBtn");ct.innerHTML=re.dispatchPaused?`${ne("play",12)}<span>\u6062\u590D</span>`:`${ne("pause",12)}<span>\u6682\u505C</span>`,ct.className=re.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Ht=re.scheduledTasks||[],Kt=Ht.filter(Ie=>Ie.hasOverlapWarning),es=Ht.filter(Ie=>Ie.enabled).length;document.getElementById("menuScheduleMeta").textContent=Kt.length>0?`\u26A0 ${Kt.length} \u544A\u8B66`:es>0?`${es} \u542F\u7528`:"";let Cn=document.getElementById("toolsAlertBadge");Kt.length>0?(Cn.textContent=String(Kt.length),Cn.classList.remove("hidden")):Cn.classList.add("hidden");let ba=re.archivedTaskCount??0;ce.textContent=`\u5DF2\u5F52\u6863 (${ba})`,ce.classList.toggle("hidden",i!=="board");let $a=gt(re.tags||[]),Ta=u.selectedTagId!==null?String(u.selectedTagId):"";P.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...$a.map(Ie=>`<option value="${Ie.tag.id}">${"\u3000".repeat(Ie.depth)}${a(Ie.tag.name)}</option>`)].join(""),P.value=Ta;let Dt=0;u.timePreset!=="all"&&Dt++,u.filterTerminalOnly||Dt++,u.includeChildTags||Dt++,le.textContent=String(Dt),le.classList.toggle("hidden",Dt===0);let ka=Dt>0||!!u.search.trim()||u.selectedTagId!==null;ke.classList.toggle("hidden",!ka);let Ln=re.activeTotalTaskCount??re.tasks.filter(Ie=>!Ie.isArchived).length,ts=re.tasks.filter(Ie=>!Ie.isArchived).length;he.textContent=ts===Ln?`\u6D3B\u8DC3 ${Ln} \u6761`:`\u663E\u793A ${ts} / ${Ln} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),et(Kt),rt(),w.classList.contains("hidden")||Un(w,t,Se),E.classList.contains("hidden")||wn(E,t,Se),b.classList.contains("hidden")||Mn(b,t,In)}function et(m){if(D){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ne("refresh",12)}<span>${a(X||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let $e=d.querySelector("#alertOpenUpdateModalBtn");$e&&($e.onclick=()=>ue.open());return}if(F==="restarting"){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ne("refresh",12)}<span>${a(y||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let $e=d.querySelector("#alertOpenSystemModalBtn");$e&&($e.onclick=()=>ee.open());return}if(F==="stopped"){d.classList.remove("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ne("power",12)}<span>${a(y||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let $e=d.querySelector("#alertOpenSystemModalBtn");$e&&($e.onclick=()=>ee.open());let _e=d.querySelector("#alertReconnectSystemBtn");_e&&(_e.onclick=()=>{ee.reconnect()});return}if(d.classList.remove("is-reconnecting"),!t||!Ue(t)){d.classList.add("hidden"),d.innerHTML="";return}let{snapshot:B}=t,Y=[];B.mergeLockTaskId&&Y.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${B.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${ne("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${B.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let $e of m)Y.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${$e.lastTaskId||0}" title="${a($e.overlapWarningMessage||"")}">
          ${ne("alert",12)}<span>\u5B9A\u65F6\u300C${a($e.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${$e.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let re=B.staleSessionTaskIds||[];if(re.length>0&&Y.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${re[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${ne("alert",12)}<span>${re.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${re.slice(0,3).join(", #")}${re.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),Y.length===0){d.classList.add("hidden"),d.innerHTML="";return}d.classList.remove("hidden"),d.innerHTML=`
      <div class="alert-strip-items">${Y.join("")}</div>
      ${m.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,d.querySelectorAll("[data-alert-unlock-lock]").forEach($e=>{$e.onclick=()=>{let _e=Number($e.dataset.alertUnlockLock);(async()=>await Qe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${_e} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&Se.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),d.querySelectorAll("[data-alert-schedule-task]").forEach($e=>{$e.onclick=()=>{let _e=Number($e.dataset.alertScheduleTask);_e>0?St(_e,!1):t&&se.open(t)}}),d.querySelectorAll("[data-alert-jump-task]").forEach($e=>{$e.onclick=()=>{St(Number($e.dataset.alertJumpTask),!1)}});let be=d.querySelector("#alertOpenScheduleBtn");be&&(be.onclick=()=>{t&&se.open(t)})}function rt(){if(!t||!Ue(t)||i!=="board"){$.classList.add("hidden"),$.innerHTML="";return}let m=t.snapshot.tasks||[],B=new Map(m.map(fe=>[fe.id,fe]));for(let fe of[...l])B.has(fe)||l.delete(fe);if(l.size===0){$.classList.add("hidden"),$.innerHTML="";return}let Y=[...l].map(fe=>B.get(fe)).filter(fe=>!!fe),re=Y.filter(fe=>fe.status!=="Done"&&fe.status!=="Cancelled"),be=Y.filter(fe=>!fe.isArchived&&fe.status==="Draft"),$e=Y.filter(fe=>!fe.isArchived&&(fe.status==="Failed"||fe.status==="Cancelled")),_e=Y.filter(fe=>!fe.isArchived),ot=Y.filter(fe=>!!fe.isArchived),st=Y.filter(fe=>!fe.isArchived&&fe.status!=="Done"&&fe.status!=="Cancelled"),ht=m.filter(fe=>!fe.isArchived&&["Draft","Blocked","Queued"].includes(fe.status));$.classList.remove("hidden"),$.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${Y.length}</strong> \u6761\u5DE5\u5355</span>
        ${ht.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${ht.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${m.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${re.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${ne("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${re.length>0?` (${re.length})`:""}</span></button>
        ${be.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${ne("play",12)}<span>\u53D1\u5E03 (${be.length})</span></button>`:""}
        ${$e.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${ne("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${$e.length})</span></button>`:""}
        ${_e.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${ne("archive",12)}<span>\u5F52\u6863 (${_e.length})</span></button>`:""}
        ${ot.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${ne("archive-restore",12)}<span>\u6062\u590D (${ot.length})</span></button>`:""}
        ${st.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${ne("x",12)}<span>\u64A4\u9500 (${st.length})</span></button>`:""}
      </div>
    `;let dt=$.querySelector("#batchSelectNotStartedBtn");dt&&(dt.onclick=()=>{l.clear();for(let fe of ht)l.add(fe.id);nt()}),$.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let fe of m)l.add(fe.id);nt()},$.querySelector("#batchClearSelectionBtn").onclick=()=>{l.clear(),c=null,nt()};let Mt=$.querySelector("#batchOpenEditBtn");Mt&&(Mt.onclick=()=>{t&&Y.length>0&&ie.open(t,Y)});let ut=$.querySelector("#batchPublishBtn");ut&&(ut.onclick=()=>{(async()=>{try{let fe=await e.batchUpdateTasks({taskIds:be.map(qe=>qe.id),publishDrafts:!0});h(fe.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${fe.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),l.clear(),await me(!1,!0)}catch(fe){h(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${fe.message}`)}})()});let xt=$.querySelector("#batchRetryBtn");xt&&(xt.onclick=()=>{(async()=>{let fe=0,qe=0;for(let ct of $e)try{await e.retryTask(ct.id),fe++}catch{qe++}h(qe===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${fe} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${fe} \u6761\u5DE5\u5355\uFF0C${qe} \u6761\u5931\u8D25`),l.clear(),await me(!1,!0)})()});let Pe=$.querySelector("#batchArchiveBtn");Pe&&(Pe.onclick=()=>{(async()=>{if(await Qe(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${_e.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let qe=_e.map(Ht=>Ht.id),ct=await e.archiveTasksBatch(qe,!0);s!==null&&qe.includes(s)&&Re(),h(ct.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${qe.length} \u6761\u5DE5\u5355`),l.clear(),await me(!1,!0)}catch(qe){h(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${qe.message}`)}})()});let Rt=$.querySelector("#batchUnarchiveBtn");Rt&&(Rt.onclick=()=>{(async()=>{try{let fe=ot.map(ct=>ct.id),qe=await e.archiveTasksBatch(fe,!1);h(qe.message||`\u5DF2\u6279\u91CF\u6062\u590D ${fe.length} \u6761\u5DE5\u5355`),l.clear(),await me(!1,!0)}catch(fe){h(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${fe.message}`)}})()});let Bt=$.querySelector("#batchCancelBtn");Bt&&(Bt.onclick=()=>{(async()=>{if(!await Qe(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${st.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let qe=0,ct=0;for(let Ht of st)try{await e.cancelTask(Ht.id,"KeepDependentsBlocked",!1),qe++}catch{ct++}h(ct===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${qe} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${qe} \u6761\u5DE5\u5355\uFF0C${ct} \u6761\u5931\u8D25`),l.clear(),await me(!1,!0)})()})}function nt(){if(t){if(yt(),!Ue(t)){$.classList.add("hidden"),dn(S),js(S,t,e,{onRepositoryChanged:async()=>{ge(),await me(!1,!0)},onUserConfigUpdated:async()=>{await me(!1,!0)}});return}i==="board"?ma(S,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:l},{onSelectTask:m=>{St(m,!1)},onToggleTaskSelection:(m,B,Y,re)=>{if(Y&&c!==null&&re.length>0){let be=re.indexOf(c),$e=re.indexOf(m);if(be>=0&&$e>=0){let _e=Math.min(be,$e),ot=Math.max(be,$e);for(let st=_e;st<=ot;st++)B?l.add(re[st]):l.delete(re[st])}else B?l.add(m):l.delete(m)}else B?l.add(m):l.delete(m);c=m,nt()},onToggleSectionSelection:(m,B)=>{for(let Y of m)B?l.add(Y):l.delete(Y);nt()},onOpenTaskFolder:m=>{(async()=>{try{let B=await e.openTaskStorageFolder(m);h(B.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${m} \u6587\u4EF6\u7A7A\u95F4`)}catch(B){h(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${B.message}`)}})()},onForceWake:m=>{(async()=>{try{await e.forceWake(m,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),h(`\u5DE5\u5355 #${m} \u5DF2\u5F3A\u5236\u5524\u9192`),await me(!1,!0)}catch(B){h(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${B.message}`)}})()},onApprovePlan:m=>{(async()=>{try{await e.approvePlan(m,!0),h(`\u5DE5\u5355 #${m} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await me(!1,!0)}catch(B){h(`\u6279\u51C6\u5931\u8D25\uFF1A${B.message}`)}})()},onRetryTask:m=>{(async()=>{try{await e.retryTask(m),h(`\u5DE5\u5355 #${m} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await me(!1,!0)}catch(B){h(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${B.message}`)}})()},onStartTaskNow:m=>{(async()=>{try{await e.startTaskNow(m),h(`\u5DE5\u5355 #${m} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await me(!1,!0)}catch(B){h(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${B.message}`)}})()},onArchiveTask:(m,B)=>{(async()=>{try{let Y=await e.archiveTask(m,B);h(Y.message||(B?`\u5DE5\u5355 #${m} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${m} \u5DF2\u53D6\u6D88\u5F52\u6863`)),B&&s===m&&Re(),await me(!1,!0)}catch(Y){h(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${Y.message}`)}})()},onBulkArchiveDone:m=>{m.length&&(async()=>{h(`\u6B63\u5728\u5F52\u6863 ${m.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let B=await e.archiveTasksBatch(m,!0);s!==null&&m.includes(s)&&Re(),h(B.message||`\u5DF2\u5F52\u6863 ${B.archivedTaskCount??m.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await me(!1,!0)}catch(B){h(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${B.message}`)}})()},onToggleTreeNode:m=>{r.has(m)?r.delete(m):r.add(m),nt()},onSetTreeCollapsedAll:(m,B)=>{for(let Y of m)B?r.add(Y):r.delete(Y);nt()},onToggleArchivedSection:()=>{o=!o,me(!1,!0)}}):(dn(S),n?va(S,n,t.snapshot.tags||[],{onSelectTask:m=>{St(m,!1)},includeArchived:k,onToggleIncludeArchived:()=>{k=!k,me(!1,!0)},rangePreset:u.timePreset!=="all"?u.timePreset==="custom"?"custom":u.timePreset:p,onChangeRangePreset:m=>{p=m,u.timePreset!=="all"&&(u.timePreset="all",K.value="all",ae.classList.add("hidden")),me(!1,!0)}}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),jt(),Ve.refresh(t),ie.refresh(t),J.refresh(t),pe.refresh(t),se.refresh(t)}}function wt(m,B){if(f.delete(m),f.set(m,B),f.size>40){let Y=f.keys().next().value;Y!==void 0&&f.delete(Y)}}function Bn(m){let B=t?.snapshot;if(!B)return null;let Y=B.tasks||[],re=Y.find(Pe=>Pe.id===m);if(!re)return null;let be=new Map(Y.map(Pe=>[Pe.id,Pe])),$e=new Map((B.tags||[]).map(Pe=>[Pe.id,Pe])),_e=re.parentTaskId?be.get(re.parentTaskId)??null:null,ot=Y.filter(Pe=>Pe.parentTaskId===m),st=Y.filter(Pe=>(Pe.dependencyIds||[]).includes(m)),ht=(re.dependencyIds||[]).map(Pe=>be.get(Pe)).filter(Pe=>!!Pe).map(Pe=>({taskId:Pe.id,title:Pe.title,status:Pe.status,mergedCommitHash:Pe.mergedCommitHash??null})),dt=(re.tagIds||[]).map(Pe=>$e.get(Pe)).filter(Pe=>!!Pe),Mt=t?.testQueue,xt=[...Mt?.running||[],...Mt?.queued||[],...Mt?.recentCompleted||[]].find(Pe=>Pe.taskId===m)??null;return{detail:{task:re,parentTask:_e,subtasks:ot,subtaskProgress:B.subtaskProgressByTaskId?.[String(m)]??null,tags:dt,prerequisites:ht,dependents:st,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:B.unreadMessageCounts?.[String(m)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(m),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(m),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(m),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(m),isStaleSession:(B.staleSessionTaskIds||[]).includes(m),sessionActivity:B.sessionActivities?.[String(m)]??null,latestTestRun:xt}}function Xn(m){let B=new Map((t?.snapshot.tasks||[]).map(be=>[be.id,be])),Y=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(be=>be.taskId===m.detail.task.id);Ms(m,e,{onRefresh:()=>me(!0,!0),onSelectTask:be=>{St(be,!1)},onEditTask:(be,$e)=>{t&&Ve.openEdit(t,be,$e)},onCreateSubtask:be=>{t&&Ve.openCreate(t,be)},onOpenDocument:be=>{ye.openDocument(be)},onOpenTaskLogs:be=>{Be.openLiveLogs(be)},onOpenTestLogFile:be=>{let $e=be.startsWith("run-")?`${be}.log`:`run-${be}.log`;Be.openLogFile("test",$e)},onCloseDrawer:Re},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:B,activeMerge:Y,mergeQueueEntry:re}),jt()}async function St(m,B){if(B){let re=document.getElementById("detailDrawer");if(!re||re.classList.contains("hidden"))return}let Y=++x;if(s=m,!B){let re=f.get(m),be=re??Bn(m);if(be&&(Xn(be),!re)){let $e=document.getElementById("detailSlotEvents");$e&&($e.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let re=await e.getTask(m);if(Y!==x||s!==m)return;wt(m,re),Xn(re)}catch(re){if(D||F!=="normal")return;!B&&Y===x&&s===m&&h(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${re.message}`)}}async function me(m=!1,B=!1){if(!g&&!(m&&F==="stopped")){g=!0;try{let Y=Fn(u,o),re=await e.getSnapshot(Y),be=at(re),$e=B||!t||be!==U;t=re,U=be;let _e=!1;if(i==="timeline"&&Ue(t)){let ot=u.timePreset==="all"?{...u,timePreset:p}:u,st=Fn(ot,k),ht=await e.getTimeline(st),dt=JSON.stringify(ht);_e=B||!n||dt!==M,n=ht,M=dt}$e||_e?nt():yt(),s!==null&&Ue(t)&&await St(s,!0)}catch(Y){if(D||F!=="normal")return;let re=Y.message||String(Y);t?m||h(`\u5237\u65B0\u5931\u8D25\uFF1A${re}`):ze("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",re)}finally{g=!1}}}let zt=(m,B,Y,re="auto")=>{let be=m.classList.contains("hidden");if(de(m),!be){m.classList.add("hidden");return}Y&&Y(),m.classList.remove("hidden"),Os(m,B,re)},In={onSwitchRepo:async m=>{try{let B=await e.switchRepository(m);h(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${B.repository.name}`),ge(),await me(!1,!0)}catch(B){h(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${B.message}`)}},onOpenManager:m=>{He.open(t,m)}};C.onclick=m=>{m.stopPropagation(),zt(b,C,()=>{t&&Mn(b,t,In)},"left")},H.onclick=m=>{if(m.stopPropagation(),!Ue(t)){He.open(t,"repos");return}zt(w,H,()=>{t&&Un(w,t,Se)},"right")},L.onclick=m=>{m.stopPropagation(),zt(E,L,()=>{t&&wn(E,t,Se)},"right")},Q.onclick=m=>{m.stopPropagation(),zt(I,Q,void 0,"right")},V.onclick=m=>{m.stopPropagation(),zt(j,V,void 0,"left")},window.addEventListener("resize",()=>de()),document.addEventListener("click",m=>{let B=m.target;!b.contains(B)&&!w.contains(B)&&!E.contains(B)&&!I.contains(B)&&!j.contains(B)&&de()}),R.onclick=()=>{me(!1,!0)},Z.onclick=()=>{de(),Ue(t)&&Ve.openCreate(t,null)},ce.onclick=()=>{de(),Fe()},document.getElementById("menuRepoMgrBtn").onclick=()=>{de(),He.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{de(),tt()},document.getElementById("menuTestProfilerBtn").onclick=()=>{de(),Ue(t)?Ce.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{de(),_()},document.getElementById("menuScheduleBtn").onclick=()=>{de(),Ue(t)?se.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{de(),Ue(t)?J.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{de(),Ue(t)?pe.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{de(),Be.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{de(),ue.open()},document.getElementById("menuSystemBtn").onclick=()=>{de(),ee.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(de(),!Ue(t)){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Me("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Te("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let m=document.getElementById("confirmFastForwardBtn"),B=document.getElementById("fastForwardCleanUntracked").checked;m.disabled=!0,m.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(B).then(Y=>(Te("fastForwardModal"),h(Y.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),me(!1,!0))).catch(Y=>{h(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${Y.message}`)}).finally(()=>{m.disabled=!1,m.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{mn("detailDrawer","button")};let un=m=>{i!==m&&(i=m,nt(),m==="timeline"&&me(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>un("board"),document.getElementById("viewTimelineBtn").onclick=()=>un("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let m=!t.snapshot.dispatchPaused;Se.onUpdateRuntime(m).then(()=>{h(m?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},K.onchange=()=>{u.timePreset=K.value,ae.classList.toggle("hidden",u.timePreset!=="custom"),me(!1,!0)},N.onchange=()=>{u.customFrom=N.value,me(!1,!0)},O.onchange=()=>{u.customTo=O.value,me(!1,!0)},T.onchange=()=>{u.filterTerminalOnly=T.checked,me(!1,!0)},P.onchange=()=>{u.selectedTagId=P.value?Number(P.value):null,me(!1,!0)},G.onchange=()=>{u.includeChildTags=G.checked,me(!1,!0)},te.oninput=()=>{u.search=te.value,window.clearTimeout(A),A=window.setTimeout(()=>{me(!0,!0)},250)},ke.onclick=()=>{u.timePreset="all",u.customFrom="",u.customTo="",u.filterTerminalOnly=!0,u.search="",u.selectedTagId=null,u.includeChildTags=!0,K.value="all",ae.classList.add("hidden"),N.value="",O.value="",T.checked=!0,P.value="",G.checked=!0,te.value="",me(!1,!0)},document.getElementById("attachForm").addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let B=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Te("attachModal"),h(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${B.id}`),await me(!1,!0)}catch(B){h(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${B.message}`)}})()}),window.addEventListener("keydown",m=>{if(m.key==="Escape"){de(),Hn()===null&&l.size>0&&(l.clear(),c=null,nt());return}if(Hn()!==null)return;let B=m.target?.tagName;B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||m.ctrlKey||m.metaKey||m.altKey||(m.key==="/"?(m.preventDefault(),te.focus(),te.select()):m.key==="1"?un("board"):m.key==="2"&&un("timeline"))}),window.addEventListener("error",m=>{ze("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",m.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",m=>{if(D||F!=="normal")return;let B=m.reason instanceof Error?m.reason.message:String(m.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");ze("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",B)}),(async()=>{try{await e.connect(m=>{t=m,U=at(m),nt()},()=>{me(!0,!1)},m=>{let B=document.getElementById("bootSubText");B&&!t&&(B.textContent=m)}),t||await me(!1,!0),ue.loadInitialStatus()}catch(m){ze("\u8FDE\u63A5 AgentBoard \u5931\u8D25",m.message||String(m))}})()}function kt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function oe(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var En=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return oe(`/api/board${kt(t)}`)}listArchivedTasks(t){return oe(`/api/tasks/archived${kt(t)}`)}getTask(t){return oe(`/api/tasks/${t}`)}createTask(t){return oe("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return oe(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return oe("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return oe("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return oe(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return oe(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return oe(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return oe(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return oe(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return oe(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return oe(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return oe(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return oe(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return oe("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return oe(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return oe(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return oe(`/api/analytics/timeline${kt(t)}`)}inspectCommits(t){return oe(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return oe(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return oe(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return oe(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return oe(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return oe(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return oe(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return oe(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return oe(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=s||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return oe(`/api/logs${kt(t)}`)}listLogFiles(t="all"){return oe(`/api/logs/files${kt({kind:t})}`)}readLogFileTail(t,n,s=400){return oe(`/api/logs/files/content${kt({kind:t,file:n,tailLines:s})}`)}createTag(t){return oe("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return oe(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return oe(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return oe("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,i){return oe("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return oe(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,o){return oe("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return oe("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return oe("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return oe("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return oe("/api/performance-plans")}setPerformancePlanEnabled(t){return oe("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return oe("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return oe(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return oe(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return oe("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return oe(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return oe(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return oe("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return oe("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return oe(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return oe(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return oe(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return oe(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return oe(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return oe("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return oe("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return oe(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return oe(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return oe("/api/repos")}addOrCreateRepository(t){return oe("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return oe(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return oe(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return oe(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return oe("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return oe(`/api/fs/browse${kt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return oe("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return oe("/api/update/status")}checkForUpdates(){return oe("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return oe("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return oe("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return oe("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return oe("/api/system/status")}restartSystem(){return oe("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return oe("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return oe(`/api/tests/profiler${kt({top:t,recentRuns:n})}`)}previewSmartTest(t){return oe(`/api/tests/smart-config/preview${kt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return oe("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};ya(new En);})();
