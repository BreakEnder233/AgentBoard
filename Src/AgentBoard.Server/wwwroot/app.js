(()=>{var Va={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function re(e,t=14,n=""){let a=Va[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var ja=1e3,_a=10,xn=new Map,st=[],cn=new Map,ks=!1;function Qn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function $s(){st.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(ja+t*_a))})}function za(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ws(){ks||(ks=!0,window.addEventListener("keydown",e=>{if(st.length===0)return;let t=st[st.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){st.pop();return}if(e.key==="Escape"){if(xn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Pn(t.id,"escape");return}if(e.key==="Tab"){let a=Qn(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function He(e){ws(),xn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;cn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{cn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=cn.get(e.id)===!0;cn.set(e.id,!1),a&&n.target===t&&Pn(e.id,"backdrop")}))}function Le(e,t){ws(),xn.has(e)||He({id:e});let n=document.getElementById(e);if(!n)return;let a=st.findIndex(r=>r.id===e),i=null;if(a>=0)i=st[a].openerEl,st.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(st.push({id:e,openerEl:i}),$s(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Qn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Pe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),cn.delete(e);let n=st.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=st[n].openerEl,st.splice(n,1)),$s(),a&&a.isConnected&&st.length===0)a.focus();else if(st.length>0){let i=document.getElementById(st[st.length-1].id);i&&!i.contains(document.activeElement)&&Qn(i)[0]?.focus()}}function Pn(e,t="button"){let n=xn.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(za(a),k(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Pe(e)):Pe(e),!0)}function bt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Gn(){for(let e=st.length-1;e>=0;e--){let t=st[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Qe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var Ge={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},jt={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Ms={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Mt(e){return e?e.slice(0,10):""}function Oe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function In(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Jn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function nt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Ue(e){return e==null||!Number.isFinite(e)?"":nt(Math.max(0,e)/1e3)}function Bn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${nt(t)}`}var Ts=4500,Ka=1e4;function Qa(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function k(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Qa(e),i=t?.durationMs??(a?Ka:Ts);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ts)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let l=a?`<span class="toast-icon toast-icon-err">${re("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${re("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${re("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function kt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){k(e);return}navigator.clipboard.writeText(e).then(()=>k(`${t}\uFF1A${e}`)).catch(()=>k(e))}function $t(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(l)||[];c.push(r),t.set(l,c)}for(let r of t.values())r.sort((l,c)=>l.sortOrder-c.sortOrder||l.id-c.id);let a=[],i=new Set,o=(r,l,c)=>{let v=t.get(r)||[];for(let u of v){if(i.has(u.id))continue;i.add(u.id);let g=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:l,fullPath:g}),o(u.id,l+1,g)}};return o(null,0,""),a}function Zn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var un=null,Ss=!1;function Je(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),v=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!l||!c||!v?Promise.resolve(!1):(un&&un(!1),Ss||(Ss=!0,He({id:"confirmModal",onClose:()=>{un?.(!1)}})),o.textContent=t,r.textContent=e,l.textContent=n,l.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let g=!1,w=m=>{g||(g=!0,un=null,l.onclick=null,c.onclick=null,v.onclick=null,Pe("confirmModal"),u(m))};un=w,l.onclick=()=>w(!0),c.onclick=()=>w(!1),v.onclick=()=>w(!1),Le("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function pn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function mn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Ga(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Ja(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let l of t){let c=l.trim();if(!c||c.startsWith("#"))continue;let v=l.length-l.trimStart().length;if(!a){v===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,i=v);continue}if(v<=i)break;let u=Ga(c),g=u.indexOf(":");if(g<=0)continue;let w=u.slice(0,g).trim(),m=u.slice(g+1).trim();r===null||v<=o?(r&&n.push(r),o=v,r={name:mn(w),type:"string",required:!1,defaultValue:m?mn(m):void 0}):r&&(w==="type"&&m?r.type=mn(m):w==="required"?r.required=m.toLowerCase()==="true":w==="default"&&m!=="null"&&m!=="~"?r.defaultValue=mn(m):w==="description"&&m&&(r.description=mn(m)))}return r&&n.push(r),n}function Za(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function zt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Kt(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(l=>!l.kind||l.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(l=>l.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let l of i)o.push(`<option value="${s(l.canonicalRef)}">${s(Za(l))}</option>`);return o.join("")}function Qt(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`
    <div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",l=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",v=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${l} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(v)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>
    <div class="text-faint" style="font-size:11px;">\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u5355\u8FD0\u884C\u65F6\u6682\u672A\u6301\u4E45\u5316\u81EA\u5B9A\u4E49 inputs \u5217\uFF0C\u53C2\u6570\u5C06\u4F7F\u7528\u5DE5\u4F5C\u6D41\u9ED8\u8BA4\u503C\uFF08\u5982\u6709\u7279\u6B8A\u8981\u6C42\u8BF7\u4E00\u5E76\u5199\u5165\u9700\u6C42\u63CF\u8FF0\uFF09\u3002</div>
  `}function Ps(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}var _t={repoId:null,items:[]},xs=new Map;async function Gt(e,t,n=!1){let a=t??null;if(!n&&_t.items.length>0&&_t.repoId===a)return _t.items;let i=await e.listWorkflows({kind:"workflow"});return _t.repoId=a,_t.items=i.workflows||[],_t.items}async function Jt(e,t){if(!t)return[];let n=xs.get(t);if(n)return n;let a=await e.getWorkflow(t),i=Ja(a.yamlContent);return xs.set(t,i),i}var Yt=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function fn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function gn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=Qe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),l=a?.model?.trim()||t,v=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:l,modelDisplayName:v?.displayName||l}}function Xt(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=fn(o),l=Yt.map(v=>{let u=gn(t,v.key),g=u.isConfigured&&u.adapterName.toLowerCase()===i&&u.model.toLowerCase()===o,w=r===v.key&&(i==="auto"||i===""||!u.isConfigured),m=g||w,I=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",E=u.isConfigured?`${v.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${v.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${v.badgeClass}${m?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${v.key}" title="${s(E)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(v.label)}</span>
          ${m?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(I)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${re("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(v=>{v.onclick=()=>{let u=v.dataset.tierKey,g=gn(t,u);a.onSelectTier(u,g)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var Ya={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function Xa(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function eo(e){return Ya[e]||e||"\u6A21\u578B"}var Zt=null;function mt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,c=t.allowCustom!==!1,v=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",g=!1,w=!1,m=!1,I=!1,E="",S=-1,D=null;e.classList.add("ms-host");let F=()=>a&&a!=="auto"&&a!=="tier"?a:Qe(n),H=()=>{let x=F();return n?.adapters?.find(U=>U.name.toLowerCase()===x.toLowerCase())||null},Y=()=>{let x=F();if(!n?.modelsByAdapter)return[];let U=n.modelsByAdapter[x];if(U)return U;let A=Object.keys(n.modelsByAdapter).find(P=>P.toLowerCase()===x.toLowerCase());return A?n.modelsByAdapter[A]:[]},N=()=>{let x=[],U=new Set;if(l)for(let P of Yt){let J=gn(n,P.key),j=J.isConfigured?`\u2192 ${J.adapterDisplayName} / ${J.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${J.adapterDisplayName})`;x.push({group:"tier",value:P.key,displayName:`${P.label} \u6863\u4F4D`,subtitle:P.key,description:`${P.shortDesc} ${j}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:P.key}),U.add(P.key.toLowerCase())}let A=Y();for(let P of A){let J=P.modelId.toLowerCase();l&&U.has(J)||(U.add(J),x.push({group:Xa(P),value:P.modelId,displayName:P.displayName||P.modelId,subtitle:P.displayName&&P.displayName!==P.modelId?P.modelId:"",description:P.description||"",sourceLabel:eo(P.source)}))}return x},p=x=>{if(!x)return null;let U=N(),A=U.find(P=>P.value.toLowerCase()===x.toLowerCase());if(A)return A;if(l){let P=fn(x);if(P)return U.find(J=>J.group==="tier"&&J.value===P)||null}return null},y=x=>x?p(x)!==null:o,T=()=>{t.onChange?.(i,{isCustom:g||!!i&&!y(i),saveCustom:w})},d=()=>{I&&(I=!1,E="",S=-1,D&&(D.remove(),D=null),document.removeEventListener("mousedown",$,!0),document.removeEventListener("keydown",b,!0),window.removeEventListener("resize",C),Zt===d&&(Zt=null),B())},$=x=>{let U=x.target;U&&(e.contains(U)||D?.contains(U)||d())},b=x=>{I&&x.key==="Escape"&&(x.preventDefault(),x.stopPropagation(),d())},C=()=>{if(!D)return;let x=e.querySelector(".ms-trigger");if(!x)return;let U=x.getBoundingClientRect(),A=Math.max(U.width,280),P=Math.min(A,window.innerWidth-20),J=Math.max(10,Math.min(U.left,window.innerWidth-P-10)),j=window.innerHeight-U.bottom-12,K=U.top-12,ae=j<220&&K>j,fe=Math.max(160,Math.min(340,ae?K:j));D.style.width=`${P}px`,D.style.left=`${J}px`,ae?(D.style.top="auto",D.style.bottom=`${window.innerHeight-U.top+4}px`):(D.style.bottom="auto",D.style.top=`${U.bottom+4}px`);let _=D.querySelector(".ms-list");_&&(_.style.maxHeight=`${Math.max(120,fe-92)}px`)},Q=(x,U=!1)=>{i=x,g=U,U||(w=!1),d(),B(),T(),U&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},V=async()=>{let x=F();if(!(!x||m)){m=!0,B(),I&&W();try{let U=await t.transport.refreshAdapterModels(x);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[U.adapterName||x]:U.models||[]}),t.onModelsRefreshed?.(U.adapterName||x,U.models||[]),k(`\u5DF2\u5237\u65B0 ${x} \u6A21\u578B\u5217\u8868\uFF08${(U.models||[]).length} \u4E2A\uFF09`)}catch(U){k(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${U.message}`)}finally{m=!1,B(),I&&W()}}},L=()=>{let x=E.trim().toLowerCase(),U=[];o&&(!x||r.toLowerCase().includes(x)||"\u9ED8\u8BA4".includes(x)||"\u7559\u7A7A".includes(x))&&U.push({type:"empty"});for(let A of N())(!x||A.displayName.toLowerCase().includes(x)||A.value.toLowerCase().includes(x)||A.description.toLowerCase().includes(x)||A.sourceLabel.toLowerCase().includes(x))&&U.push({type:"entry",entry:A});return U},W=()=>{if(!D)return;let x=D.querySelector(".ms-list");if(!x)return;let U=L();if(U.length===0){x.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(E)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let A={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},P=[],J=0,j=null;for(let K of U){if(K.type==="empty"){let X=!g&&i==="",Se=J===S;P.push(`
          <button type="button" class="ms-option${X?" is-selected":""}${Se?" is-highlighted":""}" data-ms-idx="${J}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${X?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),J++;continue}let{entry:ae}=K;ae.group!==j&&(j=ae.group,P.push(`<div class="ms-group-label">${s(A[ae.group])}</div>`));let fe=!g&&i.toLowerCase()===ae.value.toLowerCase(),_=J===S,se=ae.tierKey?`<span class="ms-tier-tag tier-badge-${ae.tierKey}">${s(ae.tierKey.toUpperCase())}</span>`:"";P.push(`
        <button type="button" class="ms-option${fe?" is-selected":""}${_?" is-highlighted":""}" data-ms-idx="${J}" data-ms-val="${s(ae.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${s(ae.displayName)}</span>
              ${ae.subtitle?`<span class="ms-option-id mono">${s(ae.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(ae.sourceLabel)}</span>
            </div>
            ${ae.description?`<div class="ms-option-desc">${s(ae.description)}</div>`:""}
          </div>
          ${fe?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),J++}x.innerHTML=P.join(""),x.querySelectorAll("[data-ms-val]").forEach(K=>{K.onclick=()=>{Q(K.dataset.msVal??"",!1)}})},h=()=>{if(I){d();return}Zt&&Zt!==d&&Zt(),Zt=d,I=!0,E="",S=-1;let x=H(),U=!!x?.capabilities?.supportsDynamicModelSync,A=F();D=document.createElement("div"),D.className="ms-dropdown",D.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(x?.displayName||A||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${U?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(x?.displayName||A)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${re("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(D),W(),C(),B();let P=D.querySelector(".ms-search-input");P.oninput=()=>{E=P.value,S=0,W()},P.onkeydown=K=>{let ae=L();if(K.key==="ArrowDown")K.preventDefault(),ae.length>0&&(S=(S+1)%ae.length,W(),D?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(K.key==="ArrowUp")K.preventDefault(),ae.length>0&&(S=S<=0?ae.length-1:S-1,W(),D?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(K.key==="Enter"){K.preventDefault();let fe=ae[S>=0?S:0];fe?Q(fe.type==="empty"?"":fe.entry.value,!1):c&&E.trim()&&Q(E.trim(),!0)}};let J=D.querySelector(".ms-dropdown-refresh");J&&(J.onclick=()=>{V()});let j=D.querySelector(".ms-custom-trigger");j&&(j.onclick=()=>{let K=E.trim()||i;Q(K,!0)}),window.setTimeout(()=>P.focus(),0),document.addEventListener("mousedown",$,!0),document.addEventListener("keydown",b,!0),window.addEventListener("resize",C)},B=()=>{let U=!!H()?.capabilities?.supportsDynamicModelSync,A=p(i),P="";g?P=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?A?P=`
        <span class="ms-trigger-text">
          ${A.tierKey?`<span class="ms-tier-tag tier-badge-${A.tierKey}">${s(A.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(A.displayName)}</span>
          ${A.subtitle?`<span class="ms-trigger-id mono">${s(A.subtitle)}</span>`:""}
        </span>
      `:P=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:P=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${I?" is-open":""}" aria-expanded="${I?"true":"false"}">
          ${P}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${U?`<button type="button" class="btn btn-sm ms-refresh-btn${m?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${m?"disabled":""}>${re("refresh",13)}</button>`:""}
      </div>
      ${c&&g?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${v?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${w?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let J=e.querySelector(".ms-trigger");J.onclick=()=>h();let j=e.querySelector(".ms-refresh-btn");j&&(j.onclick=()=>{V()});let K=e.querySelector(".ms-custom-input");K&&(K.oninput=()=>{i=K.value.trim(),T()});let ae=e.querySelector(".ms-save-custom-cb");ae&&(ae.onchange=()=>{w=ae.checked,T()});let fe=e.querySelector(".ms-back-picker-btn");fe&&(fe.onclick=()=>{g=!1,w=!1,B(),h()})};return B(),{getValue:()=>i.trim(),isCustomValue:()=>g||!!i.trim()&&!y(i.trim()),shouldSaveCustom:()=>g&&w,setState(x){x.boardState!==void 0&&(n=x.boardState),x.adapterName!==void 0&&(a=x.adapterName),x.includeTierOptions!==void 0&&(l=x.includeTierOptions),x.allowEmpty!==void 0&&(o=x.allowEmpty),x.value!==void 0&&(i=x.value,g=!1,w=!1),B(),I&&W()},destroy(){d(),e.innerHTML=""}}}function Is(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),v=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),w=document.getElementById("beWorkflowId"),m=document.getElementById("beWorkflowMeta"),I=document.getElementById("beClearWorkflow"),E=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),D=document.getElementById("beRequireWalkthrough"),F=document.getElementById("bePreset"),H=document.getElementById("beParentTask"),Y=document.getElementById("beModelMode"),N=document.getElementById("beTierShortcutHost"),p=document.getElementById("beModelCustomWrap"),y=document.getElementById("beAdapter"),T=document.getElementById("beModelSelectorHost"),d=document.getElementById("beModelHint"),$=document.getElementById("beTagMode"),b=document.getElementById("beTagPickerWrap"),C=document.getElementById("beTagPicker"),Q=document.getElementById("bePublishDraftsWrap"),V=document.getElementById("bePublishDrafts"),L=document.getElementById("bePublishDraftsLabel"),W=document.getElementById("beChangeSummary"),h=document.getElementById("submitBatchEditBtn"),B=null,x=[],U="keep",A=null,P=new Set,J=null,j=[],K=[],ae=0,fe=()=>{let G=se();return G.length>0&&G.every(R=>!!R.workflowRunId)},_=async G=>{let ne=se().some(Ve=>Ve.executionMode==="Workflow"||!!Ve.workflowId),pe=u.value==="Workflow"||u.value===""&&ne;g.classList.toggle("hidden",!pe);let ue=fe();if(u.disabled=ue,w.disabled=ue||I.checked,I.disabled=ue||u.value==="Workflow",u.value==="Workflow"&&(I.checked=!1),!pe){m.textContent="",E.classList.add("hidden"),E.innerHTML="";return}let xe=++ae,je=G!==void 0?G||"":w.value;try{j=await Gt(e,B?.repository?.repoId)}catch{j=[]}if(xe!==ae)return;w.innerHTML=Kt(j,je,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),w.value=je;let Ae=j.find(Ve=>Ve.canonicalRef===je);if(m.textContent=Ae?[Ae.description,Ae.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!je||I.checked){K=[],E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{K=await Jt(e,je)}catch{K=[]}xe===ae&&(E.innerHTML=Qt(K,{},ue,"be"))},se=()=>x.filter(G=>G.status!=="Done"&&G.status!=="Cancelled"),X=(G,R)=>{let ne=G?.closest(".field");ne&&ne.classList.toggle("is-batch-modified",R)},Se=()=>{if(Y.value=U,p.classList.toggle("hidden",U!=="custom"),X(Y,U!=="keep"),B){let R=Qe(B),ne=B.config?.defaultModel||"pro";U==="keep"?d.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":U==="default"?d.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${R} / ${ne}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:U==="tier"&&A?d.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${A.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:d.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}Xt(N,B,{adapterName:U==="custom"?y.value:"auto",model:U==="tier"?A||"":U==="custom"&&J?.getValue()||""},{onSelectTier:(R,ne)=>{U="tier",A=R,ne.isConfigured||k(`${R.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),Se(),q()},onOpenTierConfig:n?()=>n():void 0});let G=N.querySelector(".tier-shortcut-bar");if(G){let R=document.createElement("button");R.type="button",R.className=`btn btn-xs${U==="keep"?" btn-primary":""}`,R.textContent=U==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",R.onclick=()=>{U="keep",A=null,Se(),q()},G.prepend(R);let ne=document.createElement("button");ne.type="button",ne.className=`btn btn-xs${U==="default"?" btn-primary":""}`,ne.textContent=U==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",ne.onclick=()=>{U="default",A=null,Se(),q()},G.appendChild(ne)}},we=(G,R)=>{if(!B)return;let ne=B.modelsByAdapter?.[G]||[],pe=R||ne[0]?.modelId||"";J?J.setState({boardState:B,adapterName:G,value:pe}):J=mt(T,{transport:e,boardState:B,adapterName:G,value:pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{q()}})},Ee=()=>{let G=$.value;if(b.classList.toggle("hidden",!G),X($,!!G),!G||!B)return;let R=$t(B.snapshot.tags||[]);if(R.length===0){C.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}C.innerHTML=R.map(({tag:ne,depth:pe})=>{let ue=P.has(ne.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${ne.id}" ${ue} />
          <span class="color-dot" style="background:${s(ne.color)};"></span>
          <span>${s(ne.name)}</span>
        </label>
      `}).join(""),C.querySelectorAll('input[type="checkbox"]').forEach(ne=>{ne.onchange=()=>{let pe=Number(ne.value);ne.checked?P.add(pe):P.delete(pe),q()}})},Me=()=>{let R={taskIds:se().map(xe=>xe.id)},ne=[],pe=c.value.trim();if(pe!==""&&(R.priority=Number(pe),ne.push(`\u4F18\u5148\u7EA7 \u2192 P${pe}`)),X(c,pe!==""),u.value){R.executionMode=u.value;let xe=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";ne.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${xe}`)}if(X(u,!!u.value),I.checked&&!I.disabled?(R.clearWorkflowId=!0,ne.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A")):w.value&&!g.classList.contains("hidden")&&(R.workflowId=w.value,ne.push(`\u5DE5\u4F5C\u6D41 \u2192 ${w.value}`)),X(w,!!(w.value||I.checked)),S.value&&(R.autoMerge=S.value==="true",ne.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${R.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),X(S,!!S.value),D.value&&(R.requireWalkthrough=D.value==="true",ne.push(`Walkthrough \u2192 ${R.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),X(D,!!D.value),U==="default")R.useDefaultModel=!0,ne.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(U==="tier"&&A)R.adapterName="auto",R.model=A,ne.push(`\u6A21\u578B \u2192 ${A.toUpperCase()} \u6863\u4F4D`);else if(U==="custom"){let xe=J?.getValue()?.trim()||"";y.value&&xe&&(R.adapterName=y.value,R.model=xe,ne.push(`\u6A21\u578B \u2192 ${y.value} / ${xe}`))}F.value&&(R.verifyPreset=F.value,ne.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${F.value}`)),X(F,!!F.value),H.value==="__clear__"?(R.clearParentTaskId=!0,ne.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):H.value&&(R.parentTaskId=Number(H.value),ne.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${H.value}`)),X(H,!!H.value);let ue=$.value;return ue==="replace"?(R.tagIds=[...P],ne.push(`\u6807\u7B7E\u8986\u76D6 (${P.size} \u9879)`)):ue==="add"&&P.size>0?(R.addTagIds=[...P],ne.push(`\u8FFD\u52A0\u6807\u7B7E (+${P.size})`)):ue==="remove"&&P.size>0&&(R.removeTagIds=[...P],ne.push(`\u79FB\u9664\u6807\u7B7E (-${P.size})`)),V.checked&&!Q.classList.contains("hidden")&&(R.publishDrafts=!0,ne.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:R,labels:ne}},q=()=>{let G=se(),{labels:R}=Me();if(G.length===0){W.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",h.disabled=!0;return}if(R.length===0){W.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${G.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,h.disabled=!0;return}W.textContent=`\u5C06\u66F4\u65B0 ${G.length} \u6761\u5DE5\u5355\u7684 ${R.length} \u9879\u6539\u52A8\uFF1A${R.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,h.disabled=!1};c.oninput=q,u.onchange=()=>{_(),q()},w.onchange=()=>{_(w.value),q()},I.onchange=()=>{_(),q()},S.onchange=q,D.onchange=q,F.onchange=q,H.onchange=q,V.onchange=q,Y.onchange=()=>{let G=Y.value;if(U=G,G==="tier"&&!A?A="pro":G!=="tier"&&(A=null),G==="custom"&&B){let R=y.value||Qe(B),ne=B.modelsByAdapter?.[R]||[];we(R,J?.getValue()||ne[0]?.modelId||B.config?.defaultModel||"pro")}Se(),q()},y.onchange=()=>{let G=y.value,R=J?.getValue()||"",ne=B?.modelsByAdapter?.[G]||[],pe=ne.some(ue=>ue.modelId.toLowerCase()===R.toLowerCase());we(G,pe?R:ne[0]?.modelId||R),q()},$.onchange=()=>{Ee(),q()};let ee=(G,R)=>{B=G,x=[...R],U="keep",A=null,P=new Set;let ne=se(),pe=x.length-ne.length,ue=ne.filter(ce=>ce.status==="Draft").length,xe=ne.filter(ce=>!!ce.workflowRunId).length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${x.length} \u6761\uFF09`;let je=x.slice(0,12).map(ce=>`#${ce.id}`).join("\u3001");o.textContent=`${je}${x.length>12?` \u7B49\u5171 ${x.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Ae=[];pe>0&&Ae.push(`\u5305\u542B ${pe} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${ne.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),xe>0&&Ae.push(`\u5176\u4E2D ${xe} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Ae.length>0?(r.textContent=`\u63D0\u793A\uFF1A${Ae.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),l.reset(),c.value="";let Ve=[...new Set(ne.map(ce=>ce.priority))];Ve.length===1?v.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${Ve[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:Ve.length>1?v.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...Ve)} ~ P${Math.max(...Ve)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:v.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",w.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',w.value="",I.checked=!1,K=[],S.value="",D.value="",y.innerHTML=G.adapters.map(ce=>`<option value="${s(ce.name)}">${s(ce.displayName||ce.name)} (${ce.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),y.value=Qe(G);let Ze=[...new Set(["default",...G.config.verifyPresets||[],"skip"])];F.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...Ze.map(ce=>`<option value="${s(ce)}">${ce==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ce==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ce)}</option>`)].join(""),F.value="";let ct=new Set(x.map(ce=>ce.id)),ut=G.snapshot.tasks.filter(ce=>!ce.isArchived&&!ct.has(ce.id)&&ce.status!=="Cancelled");H.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...ut.map(ce=>`<option value="${ce.id}">#${ce.id} [${s(Ge[ce.status]||ce.status)}] ${s(ce.title)}</option>`)].join(""),H.value="",$.value="",b.classList.add("hidden"),ue>0?(Q.classList.remove("hidden"),V.checked=!1,L.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${ue} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(Q.classList.add("hidden"),V.checked=!1),Se(),_(""),q(),Le("batchEditModal")},O=()=>{J?.destroy(),J=null,x=[],Pe("batchEditModal")};return He({id:"batchEditModal",onClose:O}),document.getElementById("closeBatchEditModalBtn").onclick=O,document.getElementById("cancelBatchEditBtn").onclick=O,l.addEventListener("submit",G=>{G.preventDefault(),(async()=>{try{let{payload:R,labels:ne}=Me();if(R.taskIds.length===0){k("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(ne.length===0){k("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(U==="custom"){let ue=!!J?.isCustomValue(),xe=!!J?.shouldSaveCustom();ue&&xe&&R.adapterName&&R.model&&await e.saveModel(R.adapterName,R.model,R.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}h.disabled=!0,h.textContent="\u6B63\u5728\u5E94\u7528...";let pe=await e.batchUpdateTasks(R);if(pe.failedTasks&&pe.failedTasks.length>0){let ue=pe.failedTasks[0];k(`${pe.message}\uFF08\u4F8B\u5982 #${ue.taskId}\uFF1A${ue.error}\uFF09`)}else k(pe.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${pe.updatedCount} \u6761\u5DE5\u5355`);O(),await t(pe.updatedCount>0)}catch(R){k(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${R.message}`)}finally{h.disabled=!1,h.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:ee,refresh:G=>{B=G,a.classList.contains("hidden")||(J?.setState({boardState:G}),Se())},close:O}}function Bs(e,t){return t.priority-e.priority||e.id-t.id}function Es(e,t){if(e.length<=1)return{nodes:e.map(y=>({task:y,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(y.dependencyIds||[]).filter(T=>T!==y.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(y=>y.id)),a=new Map(e.map(y=>[y.id,y])),i=new Map,o=new Map,r=new Map,l=new Map,c=new Map;for(let y of e)i.set(y.id,[]),o.set(y.id,[]),r.set(y.id,[]),l.set(y.id,0),c.set(y.id,[]);let v=new Map,u=(y,T)=>{let d=v.get(y);if(d)return d;if(T.has(y))return new Set;T.add(y);let $=new Set,b=t?.get(y);if(b)for(let C of b.dependencyIds||[])if(n.has(C))$.add(C);else for(let Q of u(C,T))$.add(Q);return T.delete(y),v.set(y,$),$},g=!1;for(let y of e){let T=new Set,d=i.get(y.id),$=o.get(y.id),b=r.get(y.id);for(let C of y.dependencyIds||[])if(C!==y.id){if(n.has(C))d.includes(C)||d.push(C),T.add(C);else if(b.includes(C)||b.push(C),t){let Q=u(C,new Set);for(let V of Q)V!==y.id&&!d.includes(V)&&!$.includes(V)&&($.push(V),T.add(V))}}for(let C of T)g=!0,c.get(C).push(y.id),l.set(y.id,(l.get(y.id)||0)+1)}let w=new Map,m=[];for(let y of e)w.set(y.id,0),(l.get(y.id)||0)===0&&m.push(y);let I=()=>{m.sort((y,T)=>(w.get(y.id)||0)-(w.get(T.id)||0)||Bs(y,T))};I();let E=[];for(;m.length>0;){let y=m.shift();E.push(y.id);let T=w.get(y.id)||0,d=!1;for(let $ of c.get(y.id)||[]){let b=Math.max(w.get($)||0,T+1);w.set($,b);let C=(l.get($)||0)-1;l.set($,C),C===0&&(m.push(a.get($)),d=!0)}d&&I()}let S=new Set(E),D=E.reduce((y,T)=>Math.max(y,w.get(T)||0),0),F=e.filter(y=>!S.has(y.id)),H=F.length>0;H&&F.sort((y,T)=>(l.get(y.id)||0)-(l.get(T.id)||0)||Bs(y,T));let Y=[];for(let y of E)Y.push({task:a.get(y),waveIndex:w.get(y)||0,inSiblingDeps:i.get(y)||[],indirectSiblingDeps:o.get(y)||[],externalDeps:r.get(y)||[],inCycle:!1});let N=E.length>0?D+1:0;for(let y of F)Y.push({task:y,waveIndex:N,inSiblingDeps:i.get(y.id)||[],indirectSiblingDeps:o.get(y.id)||[],externalDeps:r.get(y.id)||[],inCycle:!0});let p=Y.length>0?Math.max(...Y.map(y=>y.waveIndex))+1:0;return{nodes:Y,waveCount:p,hasInternalDeps:g,hasCycle:H}}var to=25*1024*1024;function hn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function As(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Cs(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=no(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function no(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function en(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(Cs(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Cs(a))}return t}function so(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function vn(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){k(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){k(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>to){k(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(l),o++}return a}function Yn(e,t,n){if(!e||e.length===0)return"";let a=e.filter(v=>v.isImage),i=e.filter(v=>!v.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(v=>{let u=t.getCachedAttachmentPreviewUrl(v),g=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(v.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(v.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(v.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(v.id)}" ${g} alt="${s(v.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(v.fileName)} (${hn(v.sizeBytes)})">${s(v.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(v.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(v.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(v.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(v=>`
          <div class="att-file-row" data-att-id="${s(v.id)}">
            <span class="att-file-icon">${As(v)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(v.fileName)}">${s(v.fileName)}</span>
              <span class="att-size">${hn(v.sizeBytes)} \xB7 ${s(v.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(v.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(v.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(v.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${c}</div>`}function En(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${As(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${hn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${hn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function ao(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function tn(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));ao(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?yn(l,n):n.downloadAttachment(l).catch(c=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&kt(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(c=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(a.onDelete(l)).catch(c=>k(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(a.onRemovePending(l)).catch(c=>k(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var Ls=!1;function yn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),v=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${hn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?i.src=u:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(w=>{i.src=w}).catch(w=>{k(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${w.message}`)}));let g=()=>{Pe("imageLightbox")};Ls||(Ls=!0,He({id:"imageLightbox",onClose:g})),v&&(v.onclick=g),l&&(l.onclick=()=>kt(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch(w=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${w.message}`))}),Le("imageLightbox")}function Lt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=so(a.dataTransfer);i.length>0&&t(i)}}function Cn(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function Ln(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",v=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(v)} (${n}%)</span>
        ${c}
      </span>
    `;if(t==="detail"){let u=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&u.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&u.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&u.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(l)}">
        <div class="subtask-progress-head">
          <span>${u.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(v)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Rs(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Hs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ds(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Ws(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,l=t.find(v=>v.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let v=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,v/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*u))),basePct:i,spanPct:o,currentStepEstMs:l}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function bn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return nt(Math.max(0,(a-n)/1e3))}function oo(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${Ue(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ue(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function An(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,g)=>`<span class="merge-stage-seg ${g+1<i?"is-done":g+1===i?"is-active":""}"></span>`).join(""),r=bn(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ue(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",v=n&&n.status==="Running"?kn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(l)}">${s(r)}${s(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${v}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Ue(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function kn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Ds(e);if(e.status==="Running"){let o=Ws(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,g=e.startedAtUtc||"",w=e.estimatedTotalMs||0,m=bn(g),I=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ue(e.estimatedRemainingMs)}`:"",E=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(g)}"
            data-live-est-ms="${w>0?w:""}">${s(m)}${s(I)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${E}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?oo(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Ue(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=bn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Fs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=bn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ue(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Ue(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function Ns(e){if(!e)return"";let t=Ds(e),n=Ws(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=bn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,v=c?`
      <div class="test-step-list">
        ${c.map(g=>{let w=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",m=g.status==="Succeeded"?"\u2713":g.status==="Running"?"\u27F3":g.status==="Failed"?"\u2715":"\u25CB",I="";if(g.actualDurationMs)I=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` \xB7 exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let E=g.estimatedDurationMs?` / \u9884\u8BA1 ~${Ue(g.estimatedDurationMs)}`:"";I=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(E)}">\u8FDB\u884C\u4E2D${s(E)}</span>`}else g.estimatedDurationMs?I=`\u9884\u8BA1 ~${Ue(g.estimatedDurationMs)}`:I=g.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${w}" title="${s(g.command)}">
              <span>${m} [${g.index}] <strong>${s(g.shortLabel)}</strong> <span class="text-faint mono">${s(g.command)}</span></span>
              <span class="test-progress-meta">${I}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,w)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"\u2713":"\u2715"} [${w+1}] ${s(g.command)}</span>
              <span class="test-progress-meta">exit=${g.exitCode} \xB7 ${(g.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",u=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Ue(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Ue(e.estimatedRemainingMs)}`:"";return`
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
          <div class="${l}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(e.logFilePath)}">\u65E5\u5FD7\uFF1A${s(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${s(e.runId)}">\u{1F4CB} \u67E5\u770B\u6D4B\u8BD5\u65E5\u5FD7</button>
          </div>
        `:""}
        ${v}
      </div>
    </div>
  `}var an=null,Us=new Map,Hn=new Set,$n=new Map,Pt=0,nn=new Map,Xn=new Map,es=new Map,At=new Map,sn=new Map,xt=new Set,Rn=new Map,ts=new Map;function qs(){an=null,Pt=0}function Vs(){if(an===null)return!1;if(Pt>0)return!0;let e=$n.get(an);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function js(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),c=document.getElementById("detailId");c.textContent=`#${r.id}`,c.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,c.onclick=()=>kt(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let v=document.getElementById("detailStatus");if(v.textContent=Ge[r.status]||r.status,v.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(an===r.id&&!!l.querySelector("#detailSlotTop"))){an=r.id,l.innerHTML=`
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
    `;let E=Us.get(r.id);if(E){let S=document.getElementById("commitInspectArea");S&&(S.innerHTML=_s(E))}lo(r.id,t,n)}let g=l.scrollTop,w=document.getElementById("detailMsgList"),m=w.scrollTop;ns(e,t,n,a,o),l.scrollTop=g,w.scrollTop=m,document.getElementById("detailDrawer").classList.contains("hidden")&&Le("detailDrawer")}function ns(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:c,mergeWaiterConnected:v,pendingMergeRetry:u,isStaleSession:g,sessionActivity:w}=e,m=o.task,I=m.executionMode==="Workflow"||!!(m.workflowId||m.workflowRunId),E=m.status==="Waiting"&&m.waitKind==="WorkflowApproval",S=m.workflowRunId?nn.get(m.workflowRunId):void 0,F=(S?.executions?.find(z=>z.stepId===S.run.currentStepId)||S?.executions?.[S.executions.length-1])?.stepKind,H=I&&(E||m.status==="WaitingVerify"||F==="Verify"||F==="Deliver"||F==="Approval"||m.status==="Running"&&!m.managedSessionId&&!m.sessionId),Y=H?void 0:r,N=H?!1:g,p=[];if(["Done","Cancelled"].includes(m.status)||p.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&p.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Queued"){let z=(o.prerequisites||[]).filter(M=>M.status!=="Done"&&M.status!=="Cancelled"),Xe=z.length>0,f=Xe?`\u524D\u7F6E\u4F9D\u8D56 ${z.map(M=>`#${M.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";p.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Xe?"disabled":""} title="${s(f)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}m.status==="Waiting"&&!E&&p.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!I&&m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&p.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!I&&m.status==="PlanReady"&&p.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!I&&m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&p.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!I&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&p.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let y=!H&&m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,T=Y==="NotFound";if(!H&&m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(N||y||T)&&p.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),m.status==="Failed"||m.status==="Cancelled")if(I&&m.workflowRunId){let z=ts.get(m.id)||"ResumeFailedStep";p.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${z==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${z==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else p.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');I&&!["Done","Cancelled"].includes(m.status)&&p.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),p.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),p.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let $=(o.subtasks?.length||0)>0;m.isArchived?(p.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),$&&p.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(p.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),$&&p.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let b=[];m.isArchived&&b.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Oe(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&b.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let C=a.schedules.filter(z=>z.hasOverlapWarning&&z.lastTaskId===m.id);for(let z of C)b.push(`<div class="banner banner-err">\u26A0 ${s(z.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${z.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);y?b.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):T?b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):N&&b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&b.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let Q=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,V=m.status==="MergeQueued"||Q?Fs(Q,a.mergeQueueEntry):"",L=Ns(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${p.join("")}</div>
    ${b.join("")}
    ${V}
    ${L}
  `,Dn(e,t,n,a,i),fo(e,t,n,a,i);let W=o.tags?.length?o.tags.map(z=>`<span class="tag tag-custom" style="border-color:${s(z.color)};color:${s(z.color)};">${s(z.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',h=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(Ge[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',B=m.status==="Waiting"?E?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(m.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(z=>`#${z}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(m.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(Bn(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${s(m.waitReason)}`:""}
          </div>
        `:"",x=m.scheduledTaskId?a.schedules.find(z=>z.id===m.scheduledTaskId):null,U=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(x?`${x.name} (#${x.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(m.scheduledIssueKey)}</span>`:""}
        ${po(x)}
      </div>
    `:"",A=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${v?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",P=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),J=P.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${P.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${P.map(z=>`<code>${s(z)}</code>`).join("\u3001")}</div>`:"",j=io(o.stageSpans||[]),K=o.attachments||[],ae=o.workspaceFiles||[],fe=o.storageDirPath||"",_=["Done","Cancelled"].includes(m.status),se=!_&&!m.isArchived,X=m.walkthroughDocPath?ae.find(z=>z.relativePath.toLowerCase()===m.walkthroughDocPath.toLowerCase()):ae.find(z=>z.role==="walkthrough"),Se=m.planDocPath?ae.find(z=>z.relativePath.toLowerCase()===m.planDocPath.toLowerCase()):ae.find(z=>z.role==="plan"),we=o.governance,Ee=(o.subtasks||[]).some(z=>z.status!=="Cancelled"),Me=we?.parentAuditRoundCount??0,q=we?.latestParentAuditVerdict==="Passed"&&!we?.parentAuditStale,ee=we?.latestParentAuditReportPath||null,me=Ee&&!!(we?.requireParentAuditRound||Me>0)?`
      <div class="section">
        <div class="wt-banner-card ${q?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${q?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${Me} \u8F6E\uFF09`:Me>0?we?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${Me} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${Me} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(we?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${we?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(we.latestParentAuditorId)}${ee?` \xB7 ${s(ee)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${ee?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!_&&!m.isArchived&&!q?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",G=m.requireWalkthrough||X?`
      <div class="section">
        <div class="wt-banner-card ${X?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${X?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${X?`${s(X.relativePath)} \xB7 ${(X.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(Oe(X.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${X?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${se?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${X?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",R=ae.filter(z=>!z.isImage),ne=R.length>0?`
      <div class="ws-file-list">
        ${R.map(z=>{let Xe=z.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':z.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':z.isMarkdown?'<span class="tag">MD</span>':z.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',f=z.sizeBytes<1024?`${z.sizeBytes} B`:`${(z.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(z.relativePath)}" data-ws-istext="${z.isText?"1":"0"}" title="${s(z.storagePath)}">
                ${Xe}
                <span class="ws-file-path">${s(z.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${f}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${z.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(z.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${z.isText&&se?`<button type="button" class="btn btn-xs" data-ws-edit="${s(z.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(z.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(z.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",pe=K.filter(z=>z.isImage),ue=ae.filter(z=>z.isImage&&!pe.some(Xe=>Xe.id===z.attachmentId)),xe=K.filter(z=>!z.isImage&&!ae.some(Xe=>Xe.attachmentId===z.id)),je=[...pe,...xe],Ae=je.length>0?Yn(je,t,{canDelete:se}):"",Ve=ue.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${ue.map(z=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(z.relativePath)}" title="${s(z.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(z.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(z.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(z.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(z.relativePath)}">\u2B07</button>
              ${se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(z.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Ze=Math.max(ae.length,K.length),ct=Ze===0?`<div class="text-muted" style="font-size:12px;">${se?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",ut=m.contextRefs||[],ce=m.excludedScopes||[],Ce=m.changedFiles||[],Fe=o.parentContext,tt=!!Fe?.sharedContextDocRelativePath||ut.length>0||ce.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Fe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Fe.parentTaskId}/${s(Fe.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Fe?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Fe.parentTaskId} / ${s(Fe.sharedContextDocRelativePath)}${Fe.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Fe.sharedContextTotalBytes/1024).toFixed(1)} KB${Fe.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${ut.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${ut.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ut.map(z=>s(z)).join(`
`)}</div>`:""}
          ${ce.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${ce.map(z=>`<span class="tag">${s(z)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ye=Ce.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${Ce.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Ce.map(z=>s(z)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${G}
    ${me}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${tt}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${Ze}\uFF09</h3>
        <div class="action-bar">
          ${Se?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${se?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${fe?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(fe)}">\u{1F4C1} ${s(fe)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${ne}
      <div id="detailTaskAttGallery">${Ae}</div>
      ${Ve}
      ${ct}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${W}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${h}</div>
        ${U}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":m.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(zt(m.workflowId)||m.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority} \xB7 ${m.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(m.adapterName)} / <strong>${s(m.model)}</strong>${ro(m.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${A}
        ${B}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(m.sessionTitle||"-")}${r?` [${s(r)}]`:""}${uo(w)}<br/>
          ${w?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(Oe(w.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${J}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(m.branchName||"-")}<br/>${s(m.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${m.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(m.mergedCommitHash)}`:m.deliveredBranchHash?`\u5206\u652F\uFF1A${s(m.deliveredBranchHash)}`:"-"}
        </div>
        ${m.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(m.planSummary)}${m.planDocPath?`
${s(m.planDocPath)}`:""}</div>`:""}
        ${m.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(m.walkthroughDocPath)}</div>`:""}
        ${m.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(m.completionSummary)}</div>`:""}
        ${Ye}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(m.lastError)}</div>`:""}
      </div>
    </div>
    ${j}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(z=>!z.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let dt=document.getElementById("detailMsgList"),le=[];dt.innerHTML=(o.messages||[]).length>0?o.messages.map(z=>{let Xe=z.senderRole==="User"?"\u7528\u6237":z.fromTaskId?`\u5DE5\u5355 #${z.fromTaskId}`:z.senderRole,f=z.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':z.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',M=z.attachments||[];M.length>0&&le.push(...M);let te=M.length>0?`<div class="msg-attachments">${Yn(M,t,{canDelete:!1,compact:!0})}</div>`:"",ie=z.content?`<div class="msg-body">${s(z.content)}</div>`:M.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${z.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(Xe)}</strong> \xB7 <span class="tag">${s(Ms[z.kind]||z.kind)}</span> ${f}</span>
              <span class="text-muted">${Oe(z.createdAtUtc)}</span>
            </div>
            ${ie}
            ${te}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',le.length>0&&tn(dt,le,t);let Z=new Map(a.allTasksById);for(let z of o.subtasks||[])Z.set(z.id,z);let he=(o.subtasks||[]).filter(z=>!z.isArchived),ge=(o.subtasks||[]).filter(z=>z.isArchived),We=o.subtaskProgress||Cn(o.subtasks||[]),Ne=Ln(We,"detail"),Ie=z=>{if(z.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Xe=Es(z,Z),f=Xe.hasInternalDeps&&Xe.waveCount>1,M=new Map;for(let ye of Xe.nodes)M.set(ye.waveIndex,(M.get(ye.waveIndex)||0)+1);let te=-1,ie=[];Xe.hasCycle&&ie.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let ye of Xe.nodes){if(f&&ye.waveIndex!==te){te=ye.waveIndex;let et=M.get(ye.waveIndex)||1,rt=ye.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${ye.waveIndex+1} \u6279${et>1?` \xB7 \u53EF\u5E76\u884C \xD7${et}`:""}`;ie.push(`<div class="wave-group-head"><span class="wave-pill">${s(rt)}</span></div>`)}let be=ye.task,_e=[...ye.inSiblingDeps.map(et=>Os(et,Z,!1)),...ye.externalDeps.map(et=>Os(et,Z,!0))].join("");ie.push(`
        <div class="subtask-row" data-jump-task="${be.id}">
          <span class="task-key task-key-sm">#${be.id}</span>
          <span class="status-badge st-${s(be.status)}">${s(Ge[be.status]||be.status)}</span>
          <span style="flex:1;min-width:120px;">${s(be.title)}</span>
          ${_e}
          ${be.mergedCommitHash?`<span class="tag tag-hash">${s(Mt(be.mergedCommitHash))}</span>`:""}
          ${!be.mergedCommitHash&&be.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Mt(be.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return ie.join("")},de=Hn.has(m.id),$e=ge.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${ge.length})</span>
        <span>${de?"\u25BE":"\u25B8"}</span>
      </button>
      ${de?`<div class="stack-sm">${Ie(ge)}</div>`:""}
    `:"",Be=o.prerequisites.length?o.prerequisites.map(z=>`
        <div class="subtask-row" data-jump-task="${z.taskId}">
          <span class="task-key task-key-sm">#${z.taskId}</span>
          <span class="status-badge st-${s(z.status)}">${s(Ge[z.status]||z.status)}</span>
          <span>${s(z.title)}</span>
          ${z.mergedCommitHash?`<span class="tag tag-hash">${s(Mt(z.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',pt=o.dependents.length?o.dependents.map(z=>`<button type="button" class="link-chip" data-jump-task="${z.id}">#${z.id} ${s(z.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${he.length}${ge.length>0?` \xB7 \u5DF2\u5F52\u6863 ${ge.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${Ne}
      <div class="stack-sm">${Ie(he)}</div>
      ${$e}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${Be}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${pt}</div>
    </div>
  `;let vt=m.status!=="Done"&&m.status!=="Cancelled",ve=document.getElementById("detailSlotCancel");vt&&!ve.querySelector("#actCancel")?ve.innerHTML=`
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
    `:vt||(ve.innerHTML="");let Ht=o.events.slice().reverse().map(z=>`
    <div class="event-item">
      <div class="event-time">${Oe(z.createdAtUtc)} \xB7 ${s(z.kind)}</div>
      <div>${s(z.message)}</div>
      ${z.detail?`<pre class="event-detail">${s(z.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${Ht}</div>
    </div>
  `,co(m,i,t,n,e,a)}function ro(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function Os(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Ge[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function io(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-l)/1e3)}}),a=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let c=l/a*100,v=jt[r.status]||"#64748b",u=`${Ge[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${nt(l)}`;return`<div style="width:${c.toFixed(2)}%;background:${v};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${jt[r.status]||"#64748b"};margin-right:5px;"></i>${s(Ge[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Oe(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Oe(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${nt(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${nt(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function _s(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${Oe(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function lo(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let E=document.getElementById("commitInspectArea");E.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let S=await t.inspectCommits(e);Us.set(e,S),E.innerHTML=_s(S)}catch(S){E.innerHTML=`<div class="banner banner-err">${s(S.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),v=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),w=()=>$n.get(e)||[],m=()=>{if(!r)return;let E=w();r.classList.toggle("hidden",E.length===0&&Pt===0);let S=Pt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Pt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=En(E,t)+S,tn(r,E,t,{onRemovePending:async D=>{let F=w().filter(H=>H.id!==D.id);$n.set(e,F),m(),await t.deleteAttachment(D.id).catch(()=>{})}})},I=async E=>{if(E.length!==0){Pt+=E.length,m();try{let S=w(),D=await vn(E,t,{maxCount:10,currentCount:S.length});D.length>0&&($n.set(e,[...S,...D]),k(`\u5DF2\u9644\u52A0 ${D.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(S){k(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${S.message}`)}finally{Pt=Math.max(0,Pt-E.length),m()}}};m(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let E=u.files?Array.from(u.files):[];E.length>0&&I(E)}),v&&g&&(v.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let E=g.files?Array.from(g.files):[];E.length>0&&I(E)}),o&&Lt(o,E=>{I(E)}),l&&l.addEventListener("paste",E=>{let S=en(E.clipboardData);S.length>0&&(E.preventDefault(),I(S))}),i&&(i.onsubmit=E=>{E.preventDefault(),(async()=>{try{if(Pt>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let S=document.getElementById("msgKind").value,D=document.getElementById("msgContent"),F=D.value.trim(),H=w();if(!F&&H.length===0){k("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,F,S,H.map(Y=>Y.id)),D.value="",$n.delete(e),m(),k(H.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${H.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(S){k(`\u53D1\u9001\u5931\u8D25\uFF1A${S.message}`)}})()})}function co(e,t,n,a,i,o){let r=(L,W)=>{let h=document.getElementById(L);h&&(h.onclick=()=>{W().catch(B=>k(B.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),v=document.getElementById("detailTaskAttGallery"),u=i.detail.attachments||[];v&&u.length>0&&tn(v,u,n,{onDelete:async L=>{await n.deleteAttachment(L.id),k(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${L.fileName}`),await a.onRefresh()}});let w=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,m=i.detail.workspaceFiles||[],I=e.walkthroughDocPath?m.find(L=>L.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):m.find(L=>L.role==="walkthrough"),E=e.planDocPath?m.find(L=>L.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):m.find(L=>L.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(L=>{L.onclick=()=>{let W=L.dataset.openTestLog;W&&a.onOpenTestLogFile(W)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let D=async()=>{let L=await n.openTaskStorageFolder(e.id);k(L.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",D),r("detailOpenStorageDirBtn",D);let F=document.getElementById("detailCopyStorageDirBtn");F&&i.detail.storageDirPath&&(F.onclick=()=>kt(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let H=document.getElementById("detailReadWalkthroughBtn");H&&I&&(H.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I.relativePath,mode:"preview",readOnly:!w,onSaved:a.onRefresh}));let Y=document.getElementById("detailEditWalkthroughBtn");Y&&(Y.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let N=document.getElementById("detailReadParentAuditBtn");N&&auditReportPath&&(N.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:auditReportPath,mode:"preview",readOnly:!0}));let p=document.getElementById("detailApproveParentAuditBtn");p&&(p.onclick=()=>{(async()=>{if(await Je(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,{title:"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7",confirmText:"\u786E\u8BA4\u901A\u8FC7"})){p.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),k(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(W){k(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${W.message}`),p.disabled=!1}}})()});let y=document.getElementById("detailReadPlanBtn");y&&E&&(y.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E.relativePath,mode:"preview",readOnly:!w,onSaved:a.onRefresh}));let T=document.getElementById("detailReadParentContextBtn"),d=i.detail.parentContext;T&&d?.sharedContextDocRelativePath&&(T.onclick=()=>a.onOpenDocument({taskId:d.parentTaskId,taskTitle:d.parentTitle,relativePath:d.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let $=document.getElementById("detailNewDocBtn");if($&&($.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsOpen||"",h=L.dataset.wsIstext==="1";W&&(h?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W,mode:"preview",readOnly:!w,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,W).catch(B=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${B.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsPreview||"";W&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W,mode:"preview",readOnly:!w,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsEdit||"";W&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsOpenImg||"",h=m.find(B=>B.relativePath===W);!W||!h||n.getTaskFileUrl(e.id,W,h.mimeType).then(B=>{let x={id:h.attachmentId||`file:${e.id}:${W}`,taskId:e.id,ownerKind:"Task",fileName:h.fileName,mimeType:h.mimeType,sizeBytes:h.sizeBytes,isImage:!0,storagePath:h.storagePath,relativePath:h.relativePath,createdAtUtc:h.updatedAtUtc,downloadUrl:B};yn(x,n,B)}).catch(B=>k(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${B.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsDownload||"";W&&n.downloadTaskFile(e.id,W).catch(h=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${h.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(L=>{L.onclick=()=>{let W=L.dataset.wsDelete||"";W&&n.deleteTaskFile(e.id,W).then(()=>(k(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${W}`),a.onRefresh())).catch(h=>k(`\u5220\u9664\u5931\u8D25\uFF1A${h.message}`))}})),w&&c){let L=async U=>{if(U.length!==0)try{let A=await vn(U,n,{taskId:e.id,maxCount:50,currentCount:u.length});A.length>0&&(k(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${A.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(A){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${A.message}`)}};Lt(c,U=>{L(U)});let W=document.getElementById("detailAddImgBtn"),h=document.getElementById("detailAddFileBtn"),B=document.getElementById("detailAttImgInput"),x=document.getElementById("detailAttFileInput");W&&B&&(W.onclick=()=>{B.value="",B.click()},B.onchange=()=>{let U=B.files?Array.from(B.files):[];U.length>0&&L(U)}),h&&x&&(h.onclick=()=>{x.value="",x.click()},x.onchange=()=>{let U=x.files?Array.from(x.files):[];U.length>0&&L(U)})}let b=document.getElementById("actCreateSub");b&&(b.onclick=()=>a.onCreateSubtask(e.id));let C=document.getElementById("copySessionBtn");C&&(C.onclick=()=>kt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let Q=document.getElementById("toggleArchivedSubsBtn");Q&&(Q.onclick=()=>{Hn.has(e.id)?Hn.delete(e.id):Hn.add(e.id),ns(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(L=>{L.onclick=()=>a.onSelectTask(Number(L.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(L=>{L.onclick=W=>{W.stopPropagation(),a.onSelectTask(Number(L.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),k(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let V=document.getElementById("wfRetryMode");V&&(V.onchange=()=>{ts.set(e.id,V.value)}),r("actRetry",async()=>{let L=V?.value||ts.get(e.id);await n.retryTask(e.id,L),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${L?` (${L})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await Je(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5DE5\u5355\u5417\uFF1F\uFF08\u5C06\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\uFF09`,{title:"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41",confirmText:"\u786E\u8BA4\u4E2D\u6B62"})&&(await n.cancelTask(e.id,"CancelDependents",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),k(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),k(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let L=await n.archiveTask(e.id,!0,!1);k(L.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let L=await n.archiveTask(e.id,!0,!0);k(L.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let L=await n.archiveTask(e.id,!1,!1);k(L.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let L=await n.archiveTask(e.id,!1,!0);k(L.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let L=document.getElementById("cancelPolicy").value,W=document.getElementById("cancelCleanWt").checked,h=await n.cancelTask(e.id,L,W),B=Array.isArray(h?.cancelled)?h.cancelled.length:Array.isArray(h?.cancelledIds)?h.cancelledIds.length:1;k(B>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${B-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),k("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function uo(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function po(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=pn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Oe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function zs(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function mo(e,t,n){let a=n?.preview,i=t?.executions||[],o=new Map;for(let u of i)o.set(u.stepId,u);let r=[];if(a?.nodes?.length)for(let u of a.nodes)r.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let g of i)u.has(g.stepId)||(u.add(g.stepId),r.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run.currentStepId&&!u.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let l=t?.run.currentStepId||"",c=t?.run.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((u,g)=>{let w=o.get(u.id),m=l===u.id,I=w?.status||"Pending";m&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?I="WaitingApproval":m&&(c==="Running"||e.status==="Running"||e.status==="WaitingVerify")&&(!w||w.status==="Pending"||w.status==="Running")&&(I="Running");let E=zs(I),S=w&&(w.attempt>1||w.loopIteration>0)?`<span class="wf-step-iter">#${w.attempt}${w.loopIteration>0?`/L${w.loopIteration}`:""}</span>`:"";return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${E.cls}${m?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${E.label}`)}">
        <span class="wf-step-icon">${E.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${S}
      </div>
    `}).join("")}</div>`}function go(e,t){if(!e)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=t?.preview?.loopBoundaries||[],i=e.executions||[],o=n.map(([l,c])=>{let v=a.find(g=>g.subflowDomainId===l||g.stepId===l),u=v?` / ${v.maxIterations} (\u8D85\u9650\u2192${v.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(l)}">\u{1F501} ${s(l)}: ${c}${s(u)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(l=>{let c=zs(l.status),v=l.selectedBranch?`\u5206\u652F:${l.selectedBranch}`:"",u=l.verdict?`\u7ED3\u8BBA:${l.verdict}`:"",g=typeof l.exitCode=="number"?`exit:${l.exitCode}`:"",w=l.loopIteration>0?`\u5FAA\u73AF#${l.loopIteration}`:`\u7B2C${l.attempt}\u6B21`,m=l.errorMessage||l.summary||l.reason||"",I=l.endedAtUtc?nt(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(l.stepId)}</span>
        <span class="tag">${s(l.stepKind)}</span>
        <span class="tag">${s(w)}</span>
        ${v?`<span class="tag tag-plan">${s(v)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        ${g?`<span class="tag">${s(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(I)}</span>
        ${m?`<div class="wf-exec-note">${s(m)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>\u6267\u884C\u4E0E\u5FAA\u73AF\u8F6E\u6B21\u8BB0\u5F55</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">\u6682\u65E0\u6709\u754C\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
      </div>
      ${r?`<div class="wf-exec-list">${r}</div>`:""}
    </div>
  `}function Dn(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=r.workflowRunId||"",v=c?nn.get(c):void 0,u=r.workflowId?es.get(r.workflowId):void 0,g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",w=c?At.get(c):void 0,m=v?.pendingApproval||w||null,I=c?sn.get(c):void 0,E=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:c,runStatus:v?.run.status,currentStepId:v?.run.currentStepId,totalSteps:v?.run.totalStepsExecuted,execLen:v?.executions?.length||0,lastExec:v?.executions?.[v.executions.length-1]?.status,lastExecUpdated:v?.executions?.[v.executions.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:m?.stepId,approvalHasNonce:!!m?.approvalNonce,approvalErr:I});if(o.dataset.wfSig===E)return;let S=document.getElementById("wfApprovalNote");S&&c&&Rn.set(c,S.value),o.dataset.wfSig=E;let D="";if(g&&c){let N=m?.approvalNonce||"",p=m?.prompt||r.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",y=Rn.get(c)||"";D=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="tag tag-warn">${s(m?.stepId||v?.run.currentStepId||"approval")}</span>
        </div>
        <div class="wf-approval-prompt">${s(p)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09...">${s(y)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${N?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":I?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(I)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${N?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${N?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${N?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let F=u?.preview?.maxTotalSteps||50,H=v?.run.totalStepsExecuted??0,Y=v?.run.status||(r.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${D}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(r.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(Y)}</strong>
          \xB7 \u6B65\u6570 ${H}/${F}
          ${v?.run.currentStepId?` \xB7 \u5F53\u524D <code>${s(v.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${mo(r,v,u)}
      ${go(v,u)}
    </div>
  `,g&&c){let N=document.getElementById("wfApprovalNote");N&&(N.oninput=()=>{Rn.set(c,N.value)});let p=document.getElementById("actWfRefreshApproval");p&&(p.onclick=()=>{At.delete(c),sn.delete(c),t.getWorkflowApproval(c).then($=>{At.set(c,$),Dn(e,t,n,a,i)}).catch($=>{sn.set(c,$.message),Dn(e,t,n,a,i)})});let y=async $=>{let C=(nn.get(c)?.pendingApproval||At.get(c))?.approvalNonce;if(!C){k("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let Q=document.getElementById("wfApprovalNote")?.value.trim()||void 0,V=document.getElementById("actWfApprove"),L=document.getElementById("actWfReject");V&&(V.disabled=!0),L&&(L.disabled=!0);try{await t.resolveWorkflowApproval(c,$,C,Q),Rn.delete(c),At.delete(c),Xn.delete(c),k($?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(W){k(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${W.message}`),V&&(V.disabled=!1),L&&(L.disabled=!1)}},T=document.getElementById("actWfApprove");T&&(T.onclick=()=>{y(!0)});let d=document.getElementById("actWfReject");d&&(d.onclick=()=>{y(!1)})}}async function fo(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let l=[];if(o.workflowId&&!es.has(o.workflowId)){let u=`preview:${o.workflowId}`;xt.has(u)||(xt.add(u),l.push(t.validateWorkflow(o.workflowId).then(g=>(es.set(o.workflowId,g),!0)).catch(()=>!1).finally(()=>{xt.delete(u)})))}let c=!1;if(o.workflowRunId){let u=o.workflowRunId,g=nn.get(u),w=Xn.get(u)||0,m=["Done","Cancelled"].includes(o.status);if(!g||!m&&Date.now()-w>3e3){let S=`run:${u}`;xt.has(S)||(xt.add(S),Xn.set(u,Date.now()),l.push(t.getWorkflowRun(u).then(D=>(nn.set(u,D),D.pendingApproval?.approvalNonce&&(At.set(u,D.pendingApproval),sn.delete(u)),c=!0,!0)).catch(()=>!1).finally(()=>{xt.delete(S)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let S=!!(nn.get(u)?.pendingApproval?.approvalNonce||At.get(u)?.approvalNonce),D=`approval:${u}`;!S&&!xt.has(D)&&(xt.add(D),l.push(t.getWorkflowApproval(u).then(F=>(At.set(u,F),sn.delete(u),!0)).catch(F=>(sn.set(u,F.message),!0)).finally(()=>{xt.delete(D)})))}}if(l.length===0)return;let v=await Promise.all(l);an===o.id&&v.some(Boolean)&&(c?ns(e,t,n,a,i):Dn(e,t,n,a,i))}function Ks(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function Qs(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Wt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${l}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let v=i.length,u=Ks(t,l),g=s(r||""),w=c?` title="${s(c)}"`:"";return u?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${g}"${w} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):Qs(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(l)}" alt="${g}"${w} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${g||s(l)}]</span>`),`\0MEDIA${v}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let v=i.length,u=s(r),g=c?` title="${s(c)}"`:"",w=Ks(t,l);return w?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(w)}"${g}>${u}</a>`):Qs(l)?i.push(`<a href="${s(l)}" target="_blank" rel="noopener noreferrer"${g}>${u}</a>`):l.startsWith("#")?i.push(`<a href="${s(l)}"${g}>${u}</a>`):i.push(`<span class="md-file-ref"${g}>${u} <span class="text-faint mono">(${s(l)})</span></span>`),`\0MEDIA${v}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function ss(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Gs(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ss(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Wn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let u=l[1],g=l[2]||"",w=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)w.push(a[o]),o++;o<a.length&&o++;let m=g?`<div class="md-code-head"><span>${s(g)}</span></div>`:"";i.push(`<div class="md-code-block">${m}<pre><code>${s(w.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;i.push(`<h${u}>${Wt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let g=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let w=g[1].toUpperCase(),m={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},I=[g[2],...u.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${w.toLowerCase()}"><div class="md-alert-title">${m[w]||w}</div><div class="md-alert-body">${Wn(I,t)}</div></div>`)}else i.push(`<blockquote>${Wn(u.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&Gs(a[o+1])){let u=ss(r);o+=2;let g=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)g.push(ss(a[o])),o++;let w=u.map(I=>`<th>${Wt(I,n)}</th>`).join(""),m=g.map(I=>`<tr>${u.map((E,S)=>`<td>${Wt(I[S]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${w}</tr></thead><tbody>${m}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let g=a[o].replace(/^\s*[-*+]\s+/,""),w=g.match(/^\[( |x|X)\]\s+(.*)$/);if(w){let m=w[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${m?"checked":""} /> <span>${Wt(w[2],n)}</span></li>`)}else u.push(`<li>${Wt(g,n)}</li>`);o++}i.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let g=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${Wt(g,n)}</li>`),o++}i.push(`<ol>${u.join("")}</ol>`);continue}let v=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&Gs(a[o+1]));)v.push(a[o]),o++;i.push(`<p>${v.map(u=>Wt(u,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Fn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,Js=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function Zs(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),v=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),w=document.getElementById("docMarkWtCb"),m=document.getElementById("docRoleFlagsWrap"),I=document.getElementById("docPreviewPane"),E=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),D=document.getElementById("docSaveBtn"),F=document.getElementById("docCopyPathBtn"),H=document.getElementById("docDownloadBtn"),Y=document.getElementById("closeDocViewerBtn"),N=0,p="",y=null,T="preview",d=!1,$=!1,b="",C="",Q,V=()=>t.classList.contains("hidden")||d||T!=="edit"?!1:S.value!==C||i.value.trim()!==b,L=async(j,K)=>{if(o)try{let fe=((await e.listTaskFiles(j)).files||[]).filter(_=>_.isText||_.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...fe.map(_=>`<option value="${s(_.relativePath)}">${s(_.relativePath)}</option>`)].join(""),K&&fe.some(_=>_.relativePath.toLowerCase()===K.toLowerCase())){let _=fe.find(se=>se.relativePath.toLowerCase()===K.toLowerCase());o.value=_?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},W=(j,K)=>{j.querySelectorAll("img[data-md-rel-img]").forEach(ae=>{let fe=ae.dataset.mdRelImg||"";fe&&e.getTaskFileUrl(K,fe).then(_=>{ae.src=_,ae.style.cursor="zoom-in",ae.onclick=()=>{let se={id:`file:${K}:${fe}`,ownerKind:"Task",fileName:fe.split("/").pop()||fe,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:fe,createdAtUtc:"",downloadUrl:_};yn(se,e,_)}}).catch(()=>{ae.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${fe}]`})}),j.querySelectorAll("a[data-md-rel-link]").forEach(ae=>{ae.onclick=fe=>{fe.preventDefault();let _=ae.dataset.mdRelLink||"";if(!_)return;let se=_.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?P({taskId:K,taskTitle:p,relativePath:_,mode:"preview",readOnly:d,onSaved:Q}):e.downloadTaskFile(K,_).catch(Se=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${Se.message}`))}})},h=()=>{let j=(i.value||y?.relativePath||"").trim(),K=S.value;!j||/\.(md|markdown)$/i.test(j)?(I.innerHTML=K.trim()?`<article class="md-body">${Wn(K,{currentRelativePath:j})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',W(I,N)):I.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(j)}</span></div><pre><code>${s(K)}</code></pre></div>`},B=()=>{let j=!d;l.classList.toggle("hidden",!j),D.classList.toggle("hidden",!j||T!=="edit"),c.classList.toggle("hidden",!j||T!=="edit"),v.classList.toggle("hidden",!j||T!=="edit"),m.classList.toggle("hidden",!j||T!=="edit"),r.classList.toggle("active",T==="preview"),l.classList.toggle("active",T==="edit"),i.readOnly=!j||!$&&T==="preview",T==="preview"?(I.classList.remove("hidden"),E.classList.add("hidden"),h()):(I.classList.add("hidden"),E.classList.remove("hidden"),S.focus())},x=j=>{let K=S.selectionStart??S.value.length,ae=S.selectionEnd??S.value.length,fe=S.value.slice(0,K),_=S.value.slice(ae);S.value=`${fe}${j}${_}`;let se=K+j.length;S.selectionStart=se,S.selectionEnd=se,S.focus()},U=async j=>{if(!N||d||j.length===0)return;let K=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let ae of j)try{let fe=(ae.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),_=K?`${K}/assets/${fe}`:`assets/${fe}`,se=await e.uploadAttachment(ae,{taskId:N,relativePath:_,overwrite:!0}),X=se.relativePath||_,Se=K&&X.startsWith(`${K}/`)?`./${X.slice(K.length+1)}`:`./${X}`,we=se.isImage?`
![${se.fileName}](${Se})
`:`
[${se.fileName}](${Se})
`;x(we),k(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${X}`)}catch(fe){k(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${fe.message}`)}},A=async()=>{let j=i.value.trim();if(!j){k("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}D.disabled=!0;try{let K=await e.writeTaskTextFile(N,j,{content:S.value,markAsPlan:g.checked,markAsWalkthrough:w.checked});y=K.file,$=!1,i.value=K.file.relativePath,b=K.file.relativePath,C=S.value,a.textContent=K.file.storagePath,k(`\u5DF2\u4FDD\u5B58 ${K.file.relativePath}`),L(N,K.file.relativePath),Q&&await Q(),T="preview",B()}catch(K){k(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${K.message}`)}finally{D.disabled=!1}},P=async j=>{if(N=j.taskId,p=j.taskTitle,d=!!j.readOnly,Q=j.onSaved,y=null,n.textContent=`\u5DE5\u5355 #${j.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${j.taskTitle}`,g.checked=!!j.defaultMarkAsPlan,w.checked=!!j.defaultMarkAsWalkthrough,L(j.taskId,j.relativePath),j.relativePath){i.value=j.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",I.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Le("docViewerModal");try{let K=await e.readTaskTextFile(j.taskId,j.relativePath);y=K.file,$=!1,i.value=K.file.relativePath,a.textContent=K.file.storagePath,S.value=K.content,b=K.file.relativePath,C=K.content,g.checked=j.defaultMarkAsPlan||K.file.role==="plan",w.checked=j.defaultMarkAsWalkthrough||K.file.role==="walkthrough",T=d?"preview":j.mode||"preview"}catch(K){!d&&j.mode==="edit"?($=!0,S.value=j.initialTemplate==="walkthrough"?Fn:j.initialTemplate==="plan"?Js:"",b=i.value.trim(),C=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",T="edit"):(I.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(K.message)}</div>`,T="preview")}}else $=!0,i.value=j.initialTemplate==="walkthrough"?"walkthrough.md":j.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=j.initialTemplate==="walkthrough"?Fn:j.initialTemplate==="plan"?Js:`# \u6587\u6863\u6807\u9898

`,b=i.value.trim(),C=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",T=d?"preview":"edit",Le("docViewerModal");B()},J=()=>{Pe("docViewerModal")};return He({id:"docViewerModal",onClose:J,hasUnsavedChanges:V,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let j=o.value;if(!(!j||!N)){if(V()){k("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=y?.relativePath||"";return}P({taskId:N,taskTitle:p,relativePath:j,mode:"preview",readOnly:d,onSaved:Q})}}),r.onclick=()=>{T="preview",B()},l.onclick=()=>{d||(T="edit",B())},c.onclick=()=>{S.value.trim()&&!S.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?x(`

${Fn}`):S.value.trim()||(S.value=Fn),w.checked=!0,i.value.trim()||(i.value="walkthrough.md")},v.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let j=u.files?Array.from(u.files):[];j.length>0&&U(j)},Lt(S,j=>{U(j)}),S.addEventListener("paste",j=>{let K=en(j.clipboardData);K.length>0&&(j.preventDefault(),U(K))}),S.addEventListener("keydown",j=>{(j.ctrlKey||j.metaKey)&&j.key.toLowerCase()==="s"&&(j.preventDefault(),!d&&T==="edit"&&A())}),D.onclick=()=>{A()},F.onclick=()=>{let j=y?.storagePath||i.value.trim();j&&kt(j,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},H.onclick=()=>{let j=y?.relativePath||i.value.trim();!j||!N||e.downloadTaskFile(N,j).catch(K=>k(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${K.message}`))},Y.onclick=J,{openDocument:P,close:J}}var Ys=null;function Xs(){Ys===null&&(Ys=window.setInterval(on,1e3))}function on(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let c=l/1e3,v=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${nt(c)})${r}`):v>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u7EA6\u5269 ${nt(v)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${nt(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${c}%`})}function ea(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),v=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),w=document.getElementById("logLiveList"),m=document.getElementById("logFileKindSelect"),I=document.getElementById("logFileSelect"),E=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),D=document.getElementById("logCopyPathBtn"),F=document.getElementById("logFileMeta"),H=document.getElementById("logFileContent"),Y=document.getElementById("closeLogViewerBtn"),N="live",p=null,y=[],T="",d=()=>{p!==null&&(window.clearInterval(p),p=null)},$=()=>{d(),!t.classList.contains("hidden")&&N==="live"&&v.checked&&(p=window.setInterval(()=>{Q()},3e3))},b=x=>{N=x,n.classList.toggle("active",x==="live"),a.classList.toggle("active",x==="files"),i.classList.toggle("hidden",x!=="live"),o.classList.toggle("hidden",x!=="files"),$()},C=x=>{if(x.length===0){w.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let U=[...x].reverse();w.innerHTML=U.map(A=>{let P=(A.level||"Information").toLowerCase(),J=P==="error"||P==="critical"?"log-lvl-err":P==="warning"?"log-lvl-warn":P==="debug"||P==="trace"?"log-lvl-dbg":"log-lvl-inf",j=(A.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${J}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Oe(A.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(A.level)}</span>
            <span class="mono text-muted" title="${s(A.category)}">${s(j)}</span>
            ${A.taskId?`<span class="tag tag-parent">#${A.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(A.message)}</div>
          ${A.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(A.exception)}</pre></details>`:""}
        </div>
      `}).join("")},Q=async()=>{try{let x=l.value.trim().replace(/^#/,""),U=x&&/^\d+$/.test(x)?Number(x):void 0,A=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:U,limit:300});g.textContent=`\u5171 ${A.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${A.logsDirectory}`,C(A.entries||[])}catch(x){g.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${x.message}`}},V=async(x,U)=>{try{let A=m.value||"all",P=await e.listLogFiles(A);if(y=P.files||[],y.length===0){I.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',F.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${P.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${P.testLogsDirectory}`,H.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(I.innerHTML=y.map(J=>{let j=(J.sizeBytes/1024).toFixed(1),K=J.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ae=`${J.kind}::${J.fileName}`;return`<option value="${s(ae)}">${s(K)} ${s(J.fileName)} (${j} KB)</option>`}).join(""),x&&U){let J=`${x}::${U}`,j=y.find(K=>`${K.kind}::${K.fileName}`.toLowerCase()===J.toLowerCase());j&&(I.value=`${j.kind}::${j.fileName}`)}await L()}catch(A){F.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${A.message}`}},L=async()=>{let x=I.value;if(!x||!x.includes("::"))return;let[U,A]=x.split("::"),P=Number(E.value)||400;H.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let J=await e.readLogFileTail(U==="test"?"test":"server",A,P);T=J.file.fullPath,F.textContent=`${J.file.fullPath} \xB7 \u5171 ${J.totalLines} \u884C${J.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${P} \u884C\uFF09`:""}`,H.textContent=J.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",H.scrollTop=H.scrollHeight}catch(J){H.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${J.message}`}},W=async x=>{l.value=x?String(x):"",Le("logViewerModal"),b("live"),await Q()},h=async(x,U)=>{m.value=x,Le("logViewerModal"),b("files"),await V(x,U)},B=()=>{d(),Pe("logViewerModal")};return He({id:"logViewerModal",onClose:B}),n.onclick=()=>{b("live"),Q()},a.onclick=()=>{b("files"),V()},r.onchange=()=>{Q()},u.onclick=()=>{Q()},v.onchange=$,c.addEventListener("keydown",x=>{x.key==="Enter"&&Q()}),l.addEventListener("keydown",x=>{x.key==="Enter"&&Q()}),m.onchange=()=>{V()},I.onchange=()=>{L()},E.onchange=()=>{L()},S.onclick=()=>{L()},D.onclick=()=>{T?kt(T,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):k("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},Y.onclick=B,{openLiveLogs:W,openLogFile:h,close:B}}function ta(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),v=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),w=document.getElementById("maintWorktreeList"),m=document.getElementById("scanWorktreesBtn"),I=document.getElementById("cleanAllWorktreesBtn"),E=document.getElementById("cleanDeleteBranches"),S=null,D=[],F=()=>{if(!S)return;let N=i.value||Qe(S),p=S.adapters?.find(T=>T.name===N);if(o){let T=!!p?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!T)}let y=S.modelsByAdapter?.[N]||[];l.innerHTML=y.length>0?y.map(T=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(T.displayName)}</strong>
              <span class="tag mono">${s(T.modelId)}</span>
              <span class="tag">${s(T.source)}</span>
              ${T.description?`<span class="task-id">${s(T.description)}</span>`:""}
            </div>
            ${T.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(T.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(T=>{T.onclick=()=>{let d=T.dataset.delModel;(async()=>{try{await e.deleteModel(N,d),k(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${d}`),await t()}catch($){k(`\u5220\u9664\u5931\u8D25\uFF1A${$.message}`)}})()}})},H=()=>{if(D.length===0){w.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}w.innerHTML=D.map((N,p)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(N.worktreePath)}</div>
          <div class="task-id">${s(N.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(N.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${p}">\u6E05\u7406</button>
      </div>
    `).join(""),w.querySelectorAll("[data-clean-idx]").forEach(N=>{N.onclick=()=>{let p=D[Number(N.dataset.cleanIdx)];p&&(async()=>{try{let y=await e.cleanupOrphanWorktrees([p.worktreePath],E.checked);k(`\u5DF2\u6E05\u7406 ${y.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await Y()}catch(y){k(`\u6E05\u7406\u5931\u8D25\uFF1A${y.message}`)}})()}})},Y=async()=>{w.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{D=await e.listOrphanWorktrees(),H()}catch(N){w.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(N.message)}</div>`}};return He({id:"maintModal",onClose:()=>Pe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Pe("maintModal"),i.onchange=F,o&&(o.onclick=()=>{let N=i.value||Qe(S);N&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let p=await e.refreshAdapterModels(N);k(`\u5DF2\u5237\u65B0 ${N} \u6A21\u578B\u5217\u8868\uFF08${(p.models||[]).length} \u4E2A\uFF09`),await t()}catch(p){k(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${p.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{Pe("maintModal"),n()}),m.onclick=()=>{Y()},I.onclick=()=>{(async()=>{try{let N=await e.cleanupOrphanWorktrees([],E.checked);k(`\u5171\u6E05\u7406 ${N.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await Y()}catch(N){k(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${N.message}`)}})()},c.addEventListener("submit",N=>{N.preventDefault(),(async()=>{try{let p=i.value||Qe(S);await e.saveModel(p,v.value.trim(),u.value.trim(),g.value.trim()),c.reset(),k("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(p){k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${p.message}`)}})()}),{open(N){S=N;let p=Qe(N);i.innerHTML=N.adapters.map(y=>`<option value="${s(y.name)}" ${y.name===p?"selected":""}>${s(y.displayName||y.name)}</option>`).join(""),F(),Le("maintModal"),Y()},refresh(N){S=N,a.classList.contains("hidden")||F()}}}var ho=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],It=null,rn=!1,Bt=null,ln=!1;function vo(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function yo(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function it(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=It&&e.presets.find(d=>d.id===It)||null,l=Bt&&e.rules.find(d=>d.id===Bt)||null,c=e.presets.length>0?e.presets.map(d=>{let $=e.activePresetId===d.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${$?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(d.name)}</strong>
                ${$?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${d.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(d.description)}</div>`:""}
              <div class="card-meta">${yo(d)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(d.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',v=new Map(e.presets.map(d=>[d.id,d])),u=e.rules.length>0?e.rules.map(d=>{let $=v.get(d.presetId),b=d.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":d.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${d.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(b)}</span>
                <span class="tag">${s(vo(d.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s($?$.name:d.presetId)}</strong>
                ${d.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(d.name||"")}${d.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Oe(d.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(d.id)}" data-next-enabled="${d.enabled?"0":"1"}">${d.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',g=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(d=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${d.triggerSource==="schedule"?"tag-branch":""}">${d.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(d.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(d.summary)}</span>
            ${d.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${s(d.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Oe(d.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',w=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",m=rn?`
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
  `:"",I=l?.daysOfWeek||[1,2,3,4,5],E=ln?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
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
            ${e.presets.map(d=>`<option value="${s(d.id)}" ${l?.presetId===d.id?"selected":""}>${s(d.name)}</option>`).join("")}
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
          ${ho.map(d=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${d.value}" ${I.includes(d.value)?"checked":""} />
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
      ${m}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${u}
      ${E}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${g}
    </div>
  `;let S=n.querySelector("#perfPlanGlobalEnabled");S&&(S.onchange=()=>{t.onSetEnabled(S.checked).then(d=>{t.onShowToast(d.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),it(d,t)}).catch(d=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${d.message}`))});let D=n.querySelector("#perfApplyTemplateBtn");D&&(D.onclick=async()=>{let d=e.presets.length>0||e.rules.length>0,$=!1;if(d){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;$=!1}try{let b=await t.onApplyTemplate($);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),it(b,t)}catch(b){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${b.message}`)}});let F=n.querySelector("#perfAddPresetBtn");F&&(F.onclick=()=>{It=null,rn=!0,it(e,t)});let H=n.querySelector("#perfCancelPresetFormBtn");H&&(H.onclick=()=>{It=null,rn=!1,it(e,t)});let Y=n.querySelector("#perfPresetForm");Y&&(Y.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfPresetName")?.value||"").trim(),b=(n.querySelector("#perfPresetDesc")?.value||"").trim(),C=n.querySelector("#perfPresetDispatch")?.value||"keep",Q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),V=(n.querySelector("#perfPresetCores")?.value||"").trim(),L=(n.querySelector("#perfPresetConc")?.value||"").trim(),W=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),h={id:It||"",name:$,description:b,dispatchPaused:C==="pause"?!0:C==="resume"?!1:null,maxCpuPerformancePercent:Q!==""?Number(Q):null,testMaxCpuCores:V!==""?Number(V):null,maxConcurrency:L!==""?Number(L):null,maxConcurrentTestRuns:W!==""?Number(W):null};try{let B=await t.onSavePreset(h);It=null,rn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${$}\u300D`),it(B,t)}catch(B){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${B.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"";d.disabled=!0;try{let b=await t.onApplyPreset($,!1);t.onShowToast(b.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${b.record.presetName}\u300D\uFF1A${b.record.summary}`:`\u9884\u8BBE\u300C${b.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${b.record.errorMessage||b.record.summary}`),it(b.snapshot,t)}catch(b){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${b.message}`)}finally{d.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(d=>{d.onclick=()=>{It=d.dataset.presetId||null,rn=!0,it(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"",b=e.presets.find(Q=>Q.id===$);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${b?.name||$}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let Q=await t.onDeletePreset($);It===$&&(It=null,rn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),it(Q,t)}catch(Q){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${Q.message}`)}}});let N=n.querySelector("#perfAddRuleBtn");N&&(N.onclick=()=>{Bt=null,ln=!0,it(e,t)});let p=n.querySelector("#perfCancelRuleFormBtn");p&&(p.onclick=()=>{Bt=null,ln=!1,it(e,t)});let y=d=>{n.querySelectorAll(".perf-rule-day-cb").forEach($=>{$.checked=d.includes(Number($.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>y([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>y([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>y([0,6]));let T=n.querySelector("#perfRuleForm");T&&(T.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfRuleTime")?.value||"").trim(),b=n.querySelector("#perfRulePreset")?.value||"",C=(n.querySelector("#perfRuleName")?.value||"").trim(),Q=n.querySelector("#perfRuleNotify")?.checked??!0,V=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(L=>L.checked).map(L=>Number(L.value));try{let L=await t.onSaveRule({id:Bt||"",name:C,enabled:l?.enabled??!0,presetId:b,daysOfWeek:V,timeOfDay:$,notifyOnTrigger:Q});Bt=null,ln=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),it(L,t)}catch(L){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${L.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"",b=d.dataset.nextEnabled==="1";try{let C=await t.onToggleRule($,b);t.onShowToast(b?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),it(C,t)}catch(C){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${C.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(d=>{d.onclick=()=>{Bt=d.dataset.ruleId||null,ln=!0,it(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let C=await t.onDeleteRule($);Bt===$&&(Bt=null,ln=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),it(C,t)}catch(C){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${C.message}`)}}})}function na(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,c=r.name===t?1:0;if(l!==c)return c-l;let v=o.isAvailable?1:0,u=r.isAvailable?1:0;return v!==u?u-v:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,v=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,g=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",w=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",m=c||v||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${v?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${u?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${s(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${w}
            ${g}
          </div>
          ${m}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function sa(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function bo(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function ko(e){return`pwsh -File "${e}"`}function $o(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function aa(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-l,g=Math.max(r,i-l-r),w=Math.max(r,Math.min(u,g));e.style.left=`${Math.round(w)}px`,e.style.right="auto";let m=a.bottom+6,I=m;if(c>0&&m+c>o-r&&a.top-c-6>=r)I=a.top-c-6;else{let E=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),S=Math.max(r,o-E-r);I=Math.max(r,Math.min(m,S))}e.style.top=`${Math.round(I)}px`}function as(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],l=i?.running||[],c=i?.queued||[],v=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,u=o?l.find(H=>H.taskId===o.taskId&&H.kind==="MergeVerify"):void 0,g=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${An(o,void 0,u)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',w=r.length>0?r.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${H.queuePosition}</strong> <span class="task-key task-key-sm">#${H.taskId}</span> ${s(H.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${H.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${H.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${H.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Ue(H.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${H.priority}</span>
          </div>
        </div>
      `).join(""):"",m=l.length>0?l.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${H.taskId}</span> <strong>${s(H.taskTitle)}</strong></span>
          </div>
          ${kn(H,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',I=c.length>0?c.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${H.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${H.taskId}</span> ${s(H.taskTitle)}</span>
            <span class="test-progress-meta">${H.estimatedRemainingMs?`\u7EA6\u7B49 ~${Ue(H.estimatedRemainingMs)}`:s(H.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",E=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",S=(i?.diagnostics||[]).filter(H=>H.severity==="Warning"||H.severity==="Error"),D=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${S.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${v}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${E}
    ${D}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${g}
        ${w?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${w}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${v} \xB7 \u961F ${c.length}</span>
        </div>
        ${m}
        ${I?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${I}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(H=>{H.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(H.dataset.popTask))}});let F=e.querySelector("#popUnlockMergeBtn");if(F&&a?.mergeLockTaskId){let H=a.mergeLockTaskId;F.onclick=()=>{(async()=>await Je(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${H} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let H of["popOpenProfilerBtn","popBannerProfilerBtn"]){let Y=e.querySelector(`#${H}`);Y&&n.onOpenTestProfilerModal&&(Y.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Nn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,v=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,u=Math.max(1,i?.totalLogicalProcessors??16),g=i?.testMaxCpuCores??0,w=g>0&&g<u?`${g}/${u}`:`\u4E0D\u9650(${u})`,m=o.find(h=>h.name==="antigravity"),I=e.dataset.antigravityConnectOpen==="1",E=bo(t),S=ko(E),D=$o(E),F=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",H=na(o,F,I),Y=l&&i?`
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
          <span class="stepper-val">${w}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${Y}
    ${wo(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${F?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(F)}</span>`:""}
      </div>
      ${H}
      ${m?`
      <div id="resAntigravityForm" class="${I?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(D)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(S)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(E)}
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
  `;let N=e.querySelector("#resDecConc");N&&(N.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let p=e.querySelector("#resIncConc");p&&(p.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let y=e.querySelector("#resDecTest");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,v-1))});let T=e.querySelector("#resIncTest");T&&(T.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,v+1))});let d=e.querySelector("#resDecCores");d&&(d.onclick=()=>{if(u<=1)return;let h=g<=0||g>=u?u-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,h)});let $=e.querySelector("#resIncCores");$&&($.onclick=()=>{if(g<=0||g>=u)return;let h=g+1>=u?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,h)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(h=>{h.onclick=()=>{let B=h.dataset.presetId||"";!B||!n.onApplyPerformancePreset||(h.disabled=!0,n.onApplyPerformancePreset(B).finally(()=>{h.disabled=!1}))}});let b=e.querySelector("#resProbeAntigravityBtn");b&&(b.onclick=()=>{n.onProbeAntigravity&&(b.disabled=!0,b.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{b.disabled=!1,b.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let C=e.querySelector("#resToggleConnectBtn"),Q=e.querySelector("#resAntigravityForm");C&&Q&&(C.onclick=()=>{let h=Q.classList.contains("hidden");e.dataset.antigravityConnectOpen=h?"1":"0",Q.classList.toggle("hidden",!h),C.textContent=h?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let V=e.querySelector("#resCopyChatPromptBtn");V&&(V.onclick=()=>{navigator.clipboard?.writeText(D).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${D}`)})});let L=e.querySelector("#resCopySyncCmdBtn");L&&(L.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${S}`)})});let W=e.querySelector("#resAgSubmitBtn");W&&(W.onclick=()=>{if(!n.onConnectAntigravity)return;let h=e.querySelector("#resAgAddress")?.value.trim()??"",B=e.querySelector("#resAgToken")?.value.trim()??"",x=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!h||!B){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}W.disabled=!0,W.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:h,csrfToken:B,projectId:x||void 0}).then(U=>{U?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{W.disabled=!1,W.textContent="\u8FDE\u63A5"})}),sa(e,n)}function wo(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var oa=!1,Te=null;function wn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function On(e){if(!Te)return;let t=Te.resolve;Te=null,Pe("pathPickerModal"),t(e)}async function wt(e){if(!Te)return;let t=wn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await Te.transport.browseFileSystem({path:e,mode:Te.mode,includeHidden:Te.includeHidden});if(!Te)return;Te.lastResult=n,Te.currentPath=n.currentPath||"",Te.mode==="directory"&&(Te.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),rs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function rs(){if(!Te||!Te.lastResult)return;let e=wn(),t=Te.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Te.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${re(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{wt(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${re("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";wt(r==="__roots__"?"__roots__":r)}});let a=Te.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Te?.selectedPath&&Te.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),l=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",v=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||Te?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",g=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${re(l,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${v}
              ${g}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",l=o.dataset.ppDir==="1";o.onclick=()=>{Te&&(l?wt(r):(Te.selectedPath=r,os(),rs()))},o.ondblclick=()=>{Te&&(!l||Te.mode==="directory")&&On(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Te&&(Te.selectedPath=o.dataset.ppSelect||"",os(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let c=(l.dataset.ppRow||"").toLowerCase()===Te?.selectedPath.toLowerCase();l.classList.toggle("is-selected",c)}))}})),os()}function os(){if(!Te)return;let e=wn(),t=Te.selectedPath||Te.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function To(){if(oa)return;oa=!0;let e=wn();He({id:"pathPickerModal",onClose:()=>{if(Te){let n=Te.resolve;Te=null,n(null)}}}),e.closeBtn.onclick=()=>On(null),e.cancelBtn.onclick=()=>On(null),e.confirmBtn.onclick=()=>{let n=Te?.selectedPath||Te?.currentPath||"";n&&On(n)},e.goBtn.onclick=()=>{wt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),wt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Te?.lastResult&&wt(Te.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{wt("__roots__")},e.refreshBtn.onclick=()=>{Te&&wt(Te.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Te&&(Te.includeHidden=e.hiddenCb.checked,wt(Te.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Te&&(Te.filterText=e.filterInput.value,rs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Te||!Te.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){k("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Te.transport.createDirectory(Te.currentPath,n);e.newFolderWrap.classList.add("hidden"),k(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await wt(a.fullPath)}catch(a){k(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function So(e,t={}){To(),Te&&(Te.resolve(null),Te=null);let n=wn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Te={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Le("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),wt(t.initialPath?.trim()||void 0)})}function Tn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${re("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{So(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Mo(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ra(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function ia(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function Un(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let l=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ra(r.vcsKind)}
              ${ia(r)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${re("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${a.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${re("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${re("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function la(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${s(l)}\uFF09`:""}</option>`,...i.map(S=>{let D=S.displayName||S.name,F=S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(S.name)}"${r===S.name?" selected":""}>${s(D)} (${F})</option>`})].join(""),v=i.map(S=>`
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
          <div class="card-meta">${v||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
  `,Tn(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Tn(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=S=>{S.preventDefault();let D=e.querySelector("#emptyAddRepoBtn"),F=e.querySelector("#emptyAddRepoPath").value.trim(),H=e.querySelector("#emptyAddRepoName").value.trim(),Y=e.querySelector("#emptyAddRepoBranch").value.trim(),N=e.querySelector("#emptyAddInitGit").checked;F&&(D.disabled=!0,D.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:F,name:H||void 0,baseBranch:Y||void 0,createDirectory:!1,initializeGit:N,createInitialCommit:!0,activate:!0}).then(async p=>{k(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{k(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=S=>{S.preventDefault();let D=e.querySelector("#emptyCreateRepoBtn"),F=e.querySelector("#emptyCreateRepoPath").value.trim(),H=e.querySelector("#emptyCreateRepoName").value.trim(),Y=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",N=e.querySelector("#emptyCreateInitCommit").checked;F&&(D.disabled=!0,D.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:F,name:H||void 0,baseBranch:Y,createDirectory:!0,initializeGit:!0,createInitialCommit:N,activate:!0}).then(async p=>{k(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{k(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let w=e.querySelector("#emptyUserPrefForm"),m=e.querySelector("#emptyPrefAdapter"),I=e.querySelector("#emptyPrefModelHost"),E=mt(I,{transport:n,boardState:t,adapterName:m.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});m.onchange=()=>{E.setState({adapterName:m.value})},w.onsubmit=S=>{S.preventDefault();let D=m.value,F=E.getValue();n.updateUserConfig({defaultAdapter:D,defaultModel:F}).then(async()=>{k("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(H=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${H.message}`)})}}function da(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,c=[],v=null,u=null,g=[],w=()=>{for(let F of g)F.destroy();g=[]},m=()=>{w(),Pe("repoManagerModal")};He({id:"repoManagerModal",onClose:m}),document.getElementById("closeRepoManagerBtn").onclick=m,i.onclick=()=>{r="repos",E()},o.onclick=()=>{r="user",E()};async function I(F){l=F;try{let H=await e.listRepositories();c=H.repositories||[],v=H.activeRepositoryId||null,u=H.userConfig||F?.userConfig||null}catch{c=F?.repositories||[],v=F?.activeRepositoryId||null,u=F?.userConfig||null}E()}function E(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?S():D()}function S(){w();let F=l?.adapters||[],H=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(p=>{let y=!!(v&&p.id===v),T=p.configuredDefaultAdapter||"",d=[`<option value=""${T?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...F.map(Q=>{let V=Q.displayName||Q.name;return`<option value="${s(Q.name)}"${T.toLowerCase()===Q.name.toLowerCase()?" selected":""}>${s(V)}\uFF08${Q.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),$=!!(p.configuredDefaultAdapter||p.configuredDefaultModel),b=p.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",C=p.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${y?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(p.name)}</strong>
                <span class="tag">${s(p.baseBranch||"main")}</span>
                ${ra(p.vcsKind)}
                ${ia(p)}
                ${$?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(b)} / ${s(C)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${y?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${p.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${p.loadError?`<span class="tag tag-warn" title="${s(p.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${p.activeTaskCount} \xB7 \u8FD0\u884C ${p.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(p.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(p.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(p.id)}">${d}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(p.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(p.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${$?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(p.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(b)}</code> / <code>${s(C)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(p.id)}" ${p.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(p.id)}" ${p.requireParentAuditRound!==!1?"checked":""} />
                <span>\u7236\u5355\u6536\u5C3E\u524D\u542F\u7528\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u987B\u6D3E\u72EC\u7ACB\u5B50\u4EE3\u7406\u5FAA\u73AF\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u3001\u6E05\u7406\u6280\u672F\u503A\u4E0E\u7A0B\u5E8F\u8FB9\u754C\u76F4\u5230\u5171\u8BC6\uFF0C\u9ED8\u8BA4\u5F00\u542F\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${s(p.id)}">
                    <option value="Agent"${(p.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${p.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${p.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${s(p.id)}">
                    <option value="EnforceWhenDeclared"${(p.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${p.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${p.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${p.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${s(p.id)}">
                    <option value="Auto"${(p.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${p.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${p.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(p.id)}" ${p.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(p.id)}" value="${s((p.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(p.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${y?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(p.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(p.id)}" data-mgr-name="${s(p.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${c.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${H}</div>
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
    `;for(let p of c){let y=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(p.id)}"]`),T=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(p.id)}"]`),d=a.querySelector(`[data-mgr-save-model="${CSS.escape(p.id)}"]`),$=a.querySelector(`[data-mgr-reset-model="${CSS.escape(p.id)}"]`);if(!y||!T||!d)continue;let b=mt(T,{transport:e,boardState:l,adapterName:y.value||"auto",value:p.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});g.push(b),y.onchange=()=>{b.setState({adapterName:y.value||"auto"})},d.onclick=()=>{d.disabled=!0,d.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(p.id,{defaultAdapter:y.value,defaultModel:b.getValue()}).then(async C=>{c=C.repositories||c;let Q=C.syncedTaskCount??0,V=Q>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${Q} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u5DF2\u4FDD\u5B58\u300C${C.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${V}`),await t.onUserConfigUpdated(),S()}).catch(C=>{k(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{d.disabled=!1,d.textContent="\u4FDD\u5B58\u6A21\u578B"})},$&&($.onclick=()=>{$.disabled=!0,e.updateRepositorySettings(p.id,{defaultAdapter:"",defaultModel:""}).then(async C=>{c=C.repositories||c;let Q=C.syncedTaskCount??0,V=Q>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${Q} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u5DF2\u6062\u590D\u300C${C.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${V}`),await t.onUserConfigUpdated(),S()}).catch(C=>{k(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{$.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(p=>{p.onchange=()=>{let y=p.dataset.mgrWtToggle||"";if(!y)return;let T=p.checked;p.disabled=!0,e.updateRepositorySettings(y,{requireWalkthrough:T}).then(async d=>{c=d.repositories||c,k(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${d.repository.name}\u300D${T?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(d=>{p.checked=!T,k(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(p=>{p.onchange=()=>{let y=p.dataset.mgrAuditToggle||"";if(!y)return;let T=p.checked;p.disabled=!0,e.updateRepositorySettings(y,{requireParentAuditRound:T}).then(async d=>{c=d.repositories||c,k(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${d.repository.name}\u300D${T?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(d=>{p.checked=!T,k(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(p=>{let y=p.dataset.mgrReviewPolicy||"",T=p.value;p.dataset.prev=T,p.onchange=()=>{if(!y)return;let d=p.value,$=p.dataset.prev||"Agent";p.disabled=!0,e.updateRepositorySettings(y,{reviewPolicy:d}).then(async b=>{c=b.repositories||c,p.dataset.prev=d,k(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{p.value=$,k(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(p=>{let y=p.dataset.mgrScopeMode||"",T=p.value;p.dataset.prev=T,p.onchange=()=>{if(!y)return;let d=p.value,$=p.dataset.prev||"EnforceWhenDeclared";p.disabled=!0,e.updateRepositorySettings(y,{scopeEnforcement:d}).then(async b=>{c=b.repositories||c,p.dataset.prev=d,k(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{p.value=$,k(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(p=>{let y=p.dataset.mgrIsolationMode||"",T=p.value;p.dataset.prev=T,p.onchange=()=>{if(!y)return;let d=p.value,$=p.dataset.prev||"Auto";p.disabled=!0,e.updateRepositorySettings(y,{workspaceIsolationMode:d}).then(async b=>{c=b.repositories||c,p.dataset.prev=d,k(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated(),await I(l)}).catch(b=>{p.value=$,k(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(p=>{p.onchange=()=>{let y=p.dataset.mgrSelfExpand||"";if(!y)return;let T=p.checked;p.disabled=!0,e.updateRepositorySettings(y,{allowAgentSelfExpandScope:T}).then(async d=>{c=d.repositories||c,k(`\u5DF2\u4E3A\u300C${d.repository.name}\u300D${T?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(d=>{p.checked=!T,k(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(p=>{let y=p.dataset.mgrSaveScopes||"",T=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(y)}"]`),d=()=>{if(!y||!T)return;let $=Mo(T.value);p.disabled=!0,p.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(y,{defaultAllowedScopes:$}).then(async b=>{c=b.repositories||c;let C=b.repository.defaultAllowedScopes||[];T.value=C.join(", "),k(C.length>0?`\u5DF2\u4FDD\u5B58\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${C.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(b=>{k(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{p.disabled=!1,p.textContent="\u4FDD\u5B58\u8303\u56F4"})};p.onclick=d,T&&(T.onkeydown=$=>{$.key==="Enter"&&($.preventDefault(),d())})}),a.querySelectorAll("[data-mgr-switch]").forEach(p=>{p.onclick=()=>{let y=p.dataset.mgrSwitch||"";y&&(p.disabled=!0,e.switchRepository(y).then(async T=>{k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${T.repository.name}`),m(),await t.onRepositoryChanged()}).catch(T=>{k(`\u5207\u6362\u5931\u8D25\uFF1A${T.message}`),p.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(p=>{p.onclick=()=>{let y=p.dataset.mgrRemove||"",T=p.dataset.mgrName||y;y&&(async()=>{if(await Je(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${T}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(y,!1),k(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${T}`),await t.onRepositoryChanged(),await I(l)}catch($){let b=$.message;if(b.includes("force=true")){if(!await Je(`${b}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(y,!0),k(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${T}`),await t.onRepositoryChanged(),await I(l)}else k(`\u79FB\u9664\u5931\u8D25\uFF1A${b}`)}})()}});let Y=a.querySelector("#mgrRepoPath");Tn(Y,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let N=a.querySelector("#mgrAddRepoForm");N.onsubmit=p=>{p.preventDefault();let y=a.querySelector("#mgrAddRepoSubmitBtn"),T=a.querySelector("#mgrRepoPath").value.trim(),d=a.querySelector("#mgrRepoName").value.trim(),$=a.querySelector("#mgrRepoBranch").value.trim(),b=a.querySelector("#mgrVcsKind")?.value||"Auto",C=a.querySelector("#mgrIsolationMode")?.value||"Auto",Q=a.querySelector("#mgrCreateDir").checked,V=a.querySelector("#mgrInitGit").checked||Q&&(b==="Auto"||b==="Git"),L=a.querySelector("#mgrInitCommit").checked;T&&(y.disabled=!0,y.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:T,name:d||void 0,baseBranch:$||void 0,vcsKind:b,workspaceIsolationMode:C,createDirectory:Q,initializeGit:V,createInitialCommit:L,activate:!0}).then(async W=>{k(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${W.repository.name}`),m(),await t.onRepositoryChanged()}).catch(W=>{k(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${W.message}`)}).finally(()=>{y.disabled=!1,y.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function D(){w();let F=u,H=l?.adapters||[],Y=F?.defaultAdapter||"auto",N=F?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",p=[`<option value="auto"${Y==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${N?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(N)}\uFF09`:""}</option>`,...H.map(V=>{let L=V.displayName||V.name;return`<option value="${s(V.name)}"${Y===V.name?" selected":""}>${s(L)}\uFF08${V.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),y=V=>[`<option value=""${!V||V==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${N?`\uFF08${s(N)}\uFF09`:""}</option>`,...H.map(L=>{let W=L.displayName||L.name;return`<option value="${s(L.name)}"${V.toLowerCase()===L.name.toLowerCase()?" selected":""}>${s(W)}\uFF08${L.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),T=Yt.map(V=>{let W=F?.modelTiers?.[V.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${V.badgeClass}">${s(V.label.toUpperCase())}</span>
              <strong>${s(V.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(V.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${V.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${V.key}">${y(W)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${V.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(F?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(F?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${re("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${T}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${p}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(F?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(F?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${F?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(F?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(F?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let d=a.querySelector("#ucDefaultAdapter"),$=mt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:d.value,value:F?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});g.push($);let b={};for(let V of Yt){let L=a.querySelector(`#ucTierAdapter_${V.key}`),W=a.querySelector(`#ucTierModelHost_${V.key}`),h=F?.modelTiers?.[V.key],B=L.value||d.value||"auto",x=mt(W,{transport:e,boardState:l,adapterName:B,value:h?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${V.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});g.push(x),b[V.key]={adapterSelect:L,modelSelector:x},L.onchange=()=>{let A=L.value||d.value||"auto",P=A==="auto"?F?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":A,J=l?.modelsByAdapter?.[P]||[],j=x.getValue(),K=!j||J.some(ae=>ae.modelId.toLowerCase()===j.toLowerCase());x.setState({adapterName:A,value:K?j:J[0]?.modelId||""})};let U=a.querySelector(`[data-clear-tier="${V.key}"]`);U&&(U.onclick=()=>{L.value="",x.setState({adapterName:d.value||"auto",value:""})})}d.onchange=()=>{$.setState({adapterName:d.value});for(let V of Yt){let L=b[V.key];L.adapterSelect.value||L.modelSelector.setState({adapterName:d.value||"auto"})}};let C=a.querySelector("#ucDefaultWorktreeRoot");Tn(C,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let Q=a.querySelector("#userConfigForm");Q.onsubmit=V=>{V.preventDefault();let L=a.querySelector("#ucSaveBtn"),W=d.value,h=$.getValue(),B=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),x=a.querySelector("#ucServerHost").value.trim(),U=Number(a.querySelector("#ucServerPort").value)||18490,A=a.querySelector("#ucUpdateFeedUrl").value,P={pro:{adapterName:b.pro.adapterSelect.value,model:b.pro.modelSelector.getValue()},flash:{adapterName:b.flash.adapterSelect.value,model:b.flash.modelSelector.getValue()},lite:{adapterName:b.lite.adapterSelect.value,model:b.lite.modelSelector.getValue()}};L.disabled=!0,e.updateUserConfig({defaultAdapter:W,defaultModel:h,modelTiers:P,defaultWorktreeRoot:B,serverHost:x,serverPort:U,updateFeedUrl:A.trim()}).then(async J=>{u=J,l&&(l.userConfig=J);let j=J.syncedTaskCount??0,K=j>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${j} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";k(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${K}`),await t.onUserConfigUpdated(),D()}).catch(J=>{k(`\u4FDD\u5B58\u5931\u8D25\uFF1A${J.message}`)}).finally(()=>{L.disabled=!1})}}return{open(F,H="repos"){r=H,Le("repoManagerModal"),I(F)},close:m}}function ca(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),v=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),w=document.getElementById("schIntervalMinutes"),m=document.getElementById("schCronExpr"),I=document.getElementById("schCronPreset"),E=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),D=document.getElementById("schTitleTemplate"),F=document.getElementById("schDesc"),H=document.getElementById("schPriority"),Y=document.getElementById("schMode"),N=document.getElementById("schWorkflowWrap"),p=document.getElementById("schWorkflowId"),y=document.getElementById("schWorkflowMeta"),T=document.getElementById("schWorkflowInputsHost"),d=document.getElementById("schAutoMerge"),$=document.getElementById("schTierShortcutHost"),b=document.getElementById("schAdapter"),C=document.getElementById("schModelSelectorHost"),Q=document.getElementById("schPreset"),V=document.getElementById("schTagPicker"),L=document.getElementById("schEnabled"),W=document.getElementById("schPublish"),h=null,B=null,x=new Set,U=null,A=[],P=[],J=0,j=()=>{let q=v.value==="Cron";u.classList.toggle("hidden",q),g.classList.toggle("hidden",!q)},K=async q=>{let ee=Y.value==="Workflow";if(N.classList.toggle("hidden",!ee),!ee){y.textContent="",T.classList.add("hidden"),T.innerHTML="";return}let O=++J,me=q!==void 0?q||"":p.value;me&&!Array.from(p.options).some(R=>R.value===me)&&(p.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(me)}">${s(me)}</option>`,p.value=me);try{A=await Gt(e,h?.repository?.repoId)}catch{A=[]}if(O!==J)return;p.innerHTML=Kt(A,me),p.value=me;let G=A.find(R=>R.canonicalRef===me);if(y.textContent=G?[G.description,G.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!me){P=[],T.classList.add("hidden"),T.innerHTML="";return}T.classList.remove("hidden"),T.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{P=await Jt(e,me)}catch{P=[]}O===J&&(T.innerHTML=Qt(P,{},!1,"sch"))},ae=()=>{Xt($,h,{adapterName:b.value,model:U?.getValue()||""},{onSelectTier:(q,ee)=>{if(b.value==="auto")fe("auto",q);else if(ee.isConfigured){let O=h?.adapters.find(me=>me.name.toLowerCase()===ee.adapterName.toLowerCase());O&&(b.value=O.name),fe(b.value,ee.model)}else fe(b.value,q),k(`${q.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);ae()},onOpenTierConfig:a})},fe=(q,ee)=>{if(!h)return;let O=q==="auto",me=O?Qe(h):q,G=h.modelsByAdapter?.[me]||[],R=ee??(O?"flash":h.config.defaultModel||G[0]?.modelId||"pro");U?U.setState({boardState:h,adapterName:q,value:R,includeTierOptions:O}):U=mt(C,{transport:e,boardState:h,adapterName:q,value:R,allowEmpty:!1,includeTierOptions:O,allowCustom:!0,onChange:()=>ae()}),ae()},_=(q,ee,O)=>{if(!h)return;let me=Qe(h),G=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(me)}\uFF09</option>`,...h.adapters.map(ue=>`<option value="${s(ue.name)}">${s(ue.displayName||ue.name)} (${ue.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];q&&q!=="auto"&&!h.adapters.some(ue=>ue.name===q)&&G.push(`<option value="${s(q)}">${s(q)}</option>`),b.innerHTML=G.join("");let R=q||me;b.value=R,fe(R,ee);let ne=[...new Set(["default",...h.config.verifyPresets||[],"skip"])];Q.innerHTML=ne.map(ue=>`<option value="${s(ue)}">${ue==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ue==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ue)}</option>`).join(""),Q.value=O||"default";let pe=$t(h.snapshot.tags||[]);if(pe.length===0){V.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}V.innerHTML=pe.map(({tag:ue,depth:xe})=>`
      <label class="picker-row" style="padding-left:${xe*14+4}px;">
        <input type="checkbox" data-sch-tag="${ue.id}" ${x.has(ue.id)?"checked":""} />
        <span class="color-dot" style="background:${s(ue.color)};"></span>
        <span class="picker-text">${s(ue.name)}</span>
      </label>
    `).join(""),V.querySelectorAll("[data-sch-tag]").forEach(ue=>{ue.onchange=()=>{let xe=Number(ue.dataset.schTag);ue.checked?x.add(xe):x.delete(xe)}})},se=()=>{B=null,x=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),v.value="Interval",w.value="60",m.value="0 9 * * *",I.value="",E.value="",S.value="0",H.value="50",Y.value="AutoImplement",p.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',p.value="",P=[],d.value=h?.config.autoMergeByDefault===!1?"false":"true",L.checked=!0,W.checked=!0,j(),K(""),_()},X=q=>{if(B=q.id,x=new Set(q.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${q.id}\uFF1A${q.name}`,c.value=q.name,v.value=q.scheduleKind,w.value=String(q.intervalMinutes||60),m.value=q.cronExpression||"0 9 * * *",I.value="",E.value=q.precheckCommand||"",S.value=String(typeof q.precheckTimeoutSeconds=="number"&&q.precheckTimeoutSeconds>=0?q.precheckTimeoutSeconds:0),D.value=q.taskTitleTemplate,F.value=q.taskDescription||"",H.value=String(q.priority),!Array.from(Y.options).some(O=>O.value===q.executionMode)&&q.executionMode){let O=document.createElement("option");O.value=q.executionMode,O.textContent=q.executionMode,O.hidden=!0,Y.appendChild(O)}Y.value=q.executionMode||"AutoImplement";let ee=q.workflowId||"";p.innerHTML=ee?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(ee)}">${s(ee)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',p.value=ee,d.value=q.autoMerge?"true":"false",L.checked=q.enabled,W.checked=q.publishImmediately,j(),K(ee),_(q.adapterName,q.model,q.verifyPreset)},Se=q=>{if(q.scheduleKind==="Cron")return`Cron: ${q.cronExpression||"-"}`;let ee=q.intervalMinutes;return ee%1440===0?`\u6BCF ${ee/1440} \u5929`:ee%60===0?`\u6BCF ${ee/60} \u5C0F\u65F6`:`\u6BCF ${ee} \u5206\u949F`},we=q=>{let ee=!!(q.precheckCommand&&q.precheckCommand.trim()),O=q.lastPrecheckOutcome&&q.lastPrecheckOutcome!=="None";if(!ee&&!O&&(q.healthySkipCount||0)<=0)return"";let me=pn(q.lastPrecheckOutcome),G=q.precheckTimeoutSeconds>0?`${q.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",R=q.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(Oe(q.lastPrecheckAtUtc))}</span>`:"",ne=ee?`<div class="schedule-precheck-cmd" title="${s(q.precheckCommand)}">\u547D\u4EE4 (${G})\uFF1A${s(q.precheckCommand)}</div>`:"",pe=q.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(q.lastPrecheckSummary)}">${s(q.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${me.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${me.tagClass}">${s(me.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${q.healthySkipCount||0} \u6B21</span>
          </span>
          ${R}
        </div>
        ${ne}
        ${pe}
      </div>
    `},Ee=()=>{if(!h)return;let q=h.snapshot.scheduledTasks||[];if(q.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=q.map(O=>{let me=O.lastTaskStatus?Ge[O.lastTaskStatus]||O.lastTaskStatus:"\u5DF2\u79FB\u9664",G=!!(O.lastTaskId&&O.lastTaskStatus&&!["Done","Cancelled"].includes(O.lastTaskStatus)),R=!!(O.precheckCommand&&O.precheckCommand.trim()),ne=pn(O.lastPrecheckOutcome),pe=O.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${O.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${O.lastTaskId} [${s(me)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',ue=we(O),xe=O.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(O.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${O.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${O.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${O.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${O.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",je=R||O.lastPrecheckOutcome&&O.lastPrecheckOutcome!=="None"?`<span class="tag ${ne.tagClass}">${s(ne.label)}</span>`:"",Ae=R||(O.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${O.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${O.hasOverlapWarning||O.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(O.name)}</strong>
              <span class="tag ${O.enabled?"tag-hash":""}">${O.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(Se(O))}</span>
              ${O.executionMode==="Workflow"||O.workflowId?`<span class="tag tag-wf">WF:${s(zt(O.workflowId)||"Workflow")}</span>`:""}
              ${je}
              ${!R&&G?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${O.id} \xB7 \u5EFA\u5355 ${O.triggerCount} \u6B21${Ae}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(O.taskTitleTemplate)} \xB7 ${s(O.model)} \xB7 P${O.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${O.enabled?s(Oe(O.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${O.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(Oe(O.lastTriggeredAtUtc))}`:""}
          </div>
          ${ue}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${pe}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${O.id}" data-next-enabled="${O.enabled?"false":"true"}">${O.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${O.id}">${R?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${O.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${O.id}">\u5220\u9664</button>
            </div>
          </div>
          ${xe}
        </div>
      `}).join("");let ee=new Map(q.map(O=>[O.id,O]));o.querySelectorAll("[data-jump-sch-task]").forEach(O=>{O.onclick=()=>{Pe("scheduleModal"),n(Number(O.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(O=>{O.onclick=()=>{let me=Number(O.dataset.toggleSch),G=O.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(me,G),k(G?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(R){k(`\u5207\u6362\u5931\u8D25\uFF1A${R.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(O=>{O.onclick=()=>{let me=Number(O.dataset.triggerSch),G=O.textContent||"\u7ACB\u5373\u89E6\u53D1";O.disabled=!0,O.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let R=await e.triggerScheduleNow(me);k(R.message||(R.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(R){k(`\u89E6\u53D1\u5931\u8D25\uFF1A${R.message}`)}finally{O.disabled=!1,O.textContent=G}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(O=>{O.onclick=()=>{let me=Number(O.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(me),k("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(G){k(`\u6D88\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(O=>{O.onclick=()=>{let me=ee.get(Number(O.dataset.editSch));me&&X(me)}}),o.querySelectorAll("[data-del-sch]").forEach(O=>{O.onclick=()=>{let me=Number(O.dataset.delSch);(async()=>{try{await e.deleteSchedule(me),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),B===me&&se(),await t()}catch(G){k(`\u5220\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}})};v.onchange=j,Y.onchange=()=>{K()},p.onchange=()=>{K(p.value)},b.onchange=()=>{let q=b.value,ee=U?.getValue()||"",O=q==="auto"?Qe(h):q,me=h?.modelsByAdapter?.[O]||[],G=q==="auto"||me.some(R=>R.modelId.toLowerCase()===ee.toLowerCase());fe(q,G?ee:me[0]?.modelId||ee)},I.onchange=()=>{I.value&&(m.value=I.value)};let Me=()=>{U?.destroy(),U=null,Pe("scheduleModal")};return He({id:"scheduleModal",onClose:Me}),document.getElementById("closeScheduleModalBtn").onclick=Me,document.getElementById("resetScheduleFormBtn").onclick=()=>se(),r.addEventListener("submit",q=>{q.preventDefault(),(async()=>{try{if(Y.value==="Workflow"&&!p.value){k("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let ee=E.value.trim(),O=Number(S.value),me=Number.isFinite(O)&&S.value.trim()!==""?Math.max(0,Math.round(O)):0,G={name:c.value.trim(),enabled:L.checked,scheduleKind:v.value,intervalMinutes:Number(w.value)||60,cronExpression:v.value==="Cron"?m.value.trim():null,taskTitleTemplate:D.value.trim(),taskDescription:F.value.trim(),priority:Number(H.value)||50,executionMode:Y.value,workflowId:Y.value==="Workflow"?p.value:null,clearWorkflowId:B!==null&&Y.value!=="Workflow",autoMerge:d.value==="true",adapterName:b.value,model:U?.getValue()||"pro",verifyPreset:Q.value,tagIds:[...x],publishImmediately:W.checked,precheckCommand:ee||null,clearPrecheckCommand:B!==null&&!ee,precheckTimeoutSeconds:me};B!==null?(await e.updateSchedule(B,G),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(G),k("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),se(),await t()}catch(ee){k(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${ee.message}`)}})()}),{open(q){h=q,se(),Ee(),Le("scheduleModal",{focusSelector:"#schName"})},refresh(q){h=q,i.classList.contains("hidden")||(U?.setState({boardState:q}),ae(),Ee())}}}var xo=600,Po=18e4,Ft=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Io=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function at(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function qn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Bo(e){return e==null||!Number.isFinite(e)||e<=0?"":`${qn(e)}/s`}function Eo(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=qn(e.downloadedBytes),i=e.totalBytes?` / ${qn(e.totalBytes)}`:"",o=Bo(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function ua(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,l=!1,c=!1,v=!1,u=null,g=!1,w=null,m=!1,I=null,E=null,S,D=!1,F=!1,H=()=>{Pe("updateModal")};He({id:"updateModal",onClose:H}),a.onclick=H;let Y=(h,B)=>{m===h&&!B||(m=h,h&&I===null?I=Date.now():h||(I=null),t.onReconnectingChange(h,B))},N=()=>{S!==void 0&&(window.clearTimeout(S),S=void 0)},p=()=>{N(),S=window.setTimeout(()=>{d()},xo)},y=h=>{i=h,u=null,t.onStatusLoaded?.(h)},T=h=>{if(N(),g=!1,w=null,E=null,Y(!1),y(h),W(),h.lastResult?.rolledBack){let x=h.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(h.lastResult.fromVersion)}`;k(x,{isError:!0,durationMs:12e3});return}let B=at(h.lastResult?.toVersion||h.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),k(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${B}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(h),k(`\u5DF2\u66F4\u65B0\u81F3 ${B}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function d(){if(!D){D=!0;try{let h=await e.getUpdateStatus();if(g&&w&&h.bootId&&h.bootId!==w){T(h);return}if(y(h),h.state==="Switching"){g=!0,w||(w=h.bootId),Y(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),W(),p();return}if(Ft.has(h.state)){W(),p();return}N();let B=g;g=!1,w=null,Y(!1),W(),B&&h.state==="Failed"&&h.errorMessage&&k(`\u66F4\u65B0\u5931\u8D25\uFF1A${h.errorMessage}`,{isError:!0})}catch{if(g||m||i?.state==="Switching"){if(m||Y(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(I?Date.now()-I:0)>=Po){N(),g=!1,Y(!1),E="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",W(),k(E,{isError:!0});return}W(),p()}else N()}finally{D=!1}}}function $(){N(),p()}async function b(){o=!0,u=null,bt("updateModal")&&W();try{let h=await e.getUpdateStatus();return y(h),Ft.has(h.state)&&(h.state!=="Checking"&&(g=!0,w||(w=h.bootId)),h.state==="Switching"&&Y(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),h}catch(h){return u=h.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,bt("updateModal")&&W()}}async function C(){if(!(r||g||m)){r=!0,E=null,u=null,W();try{let h=await e.checkForUpdates();y(h),h.state==="Failed"&&h.errorMessage?k(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${h.errorMessage}`,{isError:!0}):h.lastCheck&&(h.lastCheck.hasUpdate?k(`\u53D1\u73B0\u65B0\u7248\u672C ${at(h.lastCheck.latestVersion)}`):k("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(h){let B=h.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=B,k(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${B}`,{isError:!0})}finally{r=!1,W()}}}async function Q(){if(!i||!i.lastCheck?.canApply||g||m)return;let h=i.activeMergeCount>0||i.activeTestCount>0;if(!(v&&h&&!await Je(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){w=i.bootId,g=!0,E=null,u=null,W();try{let B=await e.applyUpdate(v);if(y(B),B.bootId&&w&&B.bootId!==w){T(B);return}B.state==="Switching"&&Y(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Ft.has(B.state)?(W(),$()):(g=!1,w=null,W(),B.state==="Failed"&&B.errorMessage&&k(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${B.errorMessage}`,{isError:!0}))}catch(B){let x=B.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";g=!1,w=null,u=x,W(),k(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${x}`,{isError:!0})}}}async function V(){if(!l){l=!0,W();try{let h=await e.cancelUpdate();y(h),Ft.has(h.state)||(N(),g=!1,w=null,Y(!1)),k("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(h){k(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${h.message}`,{isError:!0})}finally{l=!1,W()}}}async function L(){if(!c){c=!0,W();try{let h=await e.dismissUpdateResult();y(h)}catch(h){k(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${h.message}`,{isError:!0})}finally{c=!1,W()}}}function W(){if(!bt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let R=n.querySelector("#updateRetryLoadBtn");R&&(R.onclick=()=>{b()});return}let h=i,B=h.installMode==="ReleaseBundle",x=B?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',U=Mt(h.currentCommit),A=r||m||Ft.has(h.state),P=m||Ft.has(h.state),J=!m&&Io.has(h.state),j=B?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(h.effectiveFeedUrl||h.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${A?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(h.gitBranch||"\u672A\u77E5\u5206\u652F")}${h.gitUpstream?` \u2192 ${s(h.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,K="";if(h.lastResult){let R=h.lastResult,pe=R.rolledBack||!R.succeeded?"banner-err":"banner-ok",ue=R.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(R.fromVersion)}`:R.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${at(R.fromVersion)} \u2192 ${at(R.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${at(R.fromVersion)} \u2192 ${at(R.toVersion)}\uFF09`;K=`
        <div class="banner ${pe} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(ue)}</strong></div>
            ${R.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(R.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(Oe(R.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let ae=E||u||(h.state==="Failed"?h.errorMessage:null),fe=ae?`<div class="banner banner-err">${s(ae)}</div>`:"",_="";if(P){let R=Eo(h,m),ne=R.percent!==null?`${Math.max(2,Math.min(100,R.percent))}%`:"100%",pe=m||h.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",ue=m||h.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",xe=m||h.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${h.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";_=`
        <div class="${ue}">
          <div class="test-progress-head">
            <span><strong>${s(R.title)}</strong></span>
            <span class="test-progress-meta">${s(R.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${pe}" style="width:${ne};"></span>
          </div>
          ${xe}
          ${J?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let se="",X=h.lastCheck;if(X&&!m&&h.state!=="Switching")if(!X.hasUpdate)se=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(at(X.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(Oe(X.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let R=[];X.assetSizeBytes&&R.push(`<span class="tag">\u5305\u4F53\u79EF ${s(qn(X.assetSizeBytes))}</span>`),X.latestCommit&&R.push(`<span class="tag mono">${s(Mt(X.latestCommit))}</span>`),!B&&X.behindCount>0&&R.push(`<span class="tag tag-hash">\u843D\u540E ${X.behindCount} \u63D0\u4EA4</span>`),!B&&X.aheadCount>0&&R.push(`<span class="tag tag-warn">\u9886\u5148 ${X.aheadCount} \u63D0\u4EA4</span>`),!B&&X.dirtyFileCount>0&&R.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${X.dirtyFileCount} \u9879</span>`),X.publishedAtUtc&&R.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(Oe(X.publishedAtUtc))}</span>`);let ne=h.activeMergeCount>0||h.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${h.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${h.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",pe=X.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(X.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,ue=X.canApply&&!P?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${v?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";se=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(Oe(X.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(at(X.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(at(X.latestVersion))}</strong>
              ${R.join("")}
            </div>
            ${X.releaseNotes?`<pre class="update-notes-pre">${s(X.releaseNotes)}</pre>`:""}
            ${ne}
            ${pe}
            ${ue}
          </div>
        `}else!X&&!P&&(se=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let Se=!!(X?.hasUpdate&&X?.canApply&&!A),we=!!X?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(at(h.currentVersion))}</span>
            ${U?`<span class="tag mono" title="${s(h.currentCommit)}">${s(U)}</span>`:""}
            ${x}
          </div>
          ${h.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(Oe(h.builtAtUtc))}</span>`:""}
        </div>
        ${h.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(h.installDirectory)}</div>`:""}
        ${j}
      </div>

      ${K}
      ${fe}
      ${_}
      ${se}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${A?"disabled":""}>
          ${re("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${we?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${Se?"":"disabled"}>
              ${re("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let Ee=n.querySelector("#updateEditFeedBtn");Ee&&(Ee.onclick=()=>{H(),t.onOpenUpdateFeedSettings()});let Me=n.querySelector("#updateDismissResultBtn");Me&&(Me.onclick=()=>{L()});let q=n.querySelector("#updateCancelBtn");q&&(q.onclick=()=>{V()});let ee=n.querySelector("#updateForceDuringMergeCb");ee&&(ee.onchange=()=>{v=ee.checked});let O=n.querySelector("#updateCheckBtn");O&&(O.onclick=()=>{C()});let me=n.querySelector("#updateApplyBtn");me&&(me.onclick=()=>{Q()});let G=n.querySelector("#updateCloseFootBtn");G&&(G.onclick=H)}return{open(){Le("updateModal"),W(),b()},close:H,async loadInitialStatus(){try{let h=await e.getUpdateStatus();if(y(h),Ft.has(h.state)&&(h.state!=="Checking"&&(g=!0,w=h.bootId),h.state==="Switching"&&Y(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),!F&&h.lastResult){F=!0;let B=h.lastResult;B.rolledBack?k(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(B.fromVersion)}${B.message?`\uFF1A${B.message}`:""}`,{isError:!0,durationMs:12e3}):B.succeeded?k(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${at(B.toVersion)}`,{durationMs:6e3}):k(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${B.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return h}catch{return null}}}}var Co=600,pa=6e4;function Lo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),l=i%24;return l>0?`${r} \u5929 ${l} \u5C0F\u65F6`:`${r} \u5929`}function ma(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,l=null,c="normal",v=null,u=null,g=null,w,m=!1,I=()=>{Pe("systemModal")};He({id:"systemModal",onClose:I}),a.onclick=I;let E=()=>{w!==void 0&&(window.clearTimeout(w),w=void 0)},S=(d,$)=>{c=d,t.onLifecycleModeChange(d,$)},D=()=>{E(),w=window.setTimeout(()=>{F()},Co)};async function F(){if(!(m||c!=="restarting")){m=!0;try{let d=await e.getSystemStatus();if(v&&d.bootId&&d.bootId!==v){E(),i=d,r=null,g=null,v=null,u=null,l=null,S("normal"),e.resumeAutoSync(),bt("systemModal")&&T(),k(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=pa){E(),g="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",S("normal"),bt("systemModal")&&T(),k(g,{isError:!0});return}D()}catch{if((u?Date.now()-u:0)>=pa){E(),g="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",S("normal"),bt("systemModal")&&T(),k(g,{isError:!0});return}D()}finally{m=!1}}}async function H(){if(c!=="restarting"){o=!0,r=null,bt("systemModal")&&T();try{i=await e.getSystemStatus(),r=null,g=null,c==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(d){r=d.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,bt("systemModal")&&T()}}}function Y(d){if(!d)return"";let $=[];return d.runningTaskCount>0&&$.push(`${d.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),d.activeMergeCount>0&&$.push(`${d.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),d.activeTestCount>0&&$.push(`${d.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),$.join("\u3001")}async function N(){if(l||c==="restarting")return;let d=Y(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await Je($,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){l="restart",r=null,g=null,v=i?.bootId||null,T();try{let C=await e.restartSystem();!v&&C.bootId&&(v=C.bootId),l=null,u=Date.now(),S("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),T(),D()}catch(C){l=null;let Q=C.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=Q,T(),k(`\u91CD\u542F\u5931\u8D25\uFF1A${Q}`,{isError:!0})}}}async function p(){if(l||c==="restarting")return;let d=Y(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await Je($,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){l="shutdown",r=null,g=null,T();try{await e.shutdownSystem(),l=null,E(),e.stopAutoSync(),S("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),T(),k("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(C){l=null;let Q=C.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=Q,T(),k(`\u5173\u95ED\u5931\u8D25\uFF1A${Q}`,{isError:!0})}}}async function y(){if(!o){o=!0,r=null,T();try{let d=await e.getSystemStatus();i=d,S("normal"),e.resumeAutoSync(),k(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted()}catch(d){r=d.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",k("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,bt("systemModal")&&T()}}}function T(){let d=i,$=c==="restarting",b=c==="stopped",C=!!d?.isUpdating,Q=$||b||C||l!==null,V=d?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(at(d.version))}</span>
              <span class="tag">${d.isDaemon?"\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B":"\u524D\u53F0\u8FD0\u884C"}</span>
              <span class="tag">${d.installMode==="ReleaseBundle"?"\u81EA\u5305\u542B\u53D1\u884C\u5305":"\u6E90\u7801\u6A21\u5F0F"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${d.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">\u76D1\u542C\u5730\u5740</span>
              <span class="mono">${s(d.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u8FD0\u884C\u65F6\u957F</span>
              <span title="\u542F\u52A8\u4E8E ${s(Oe(d.startedAtUtc))}">${s(Lo(d.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",L="";if($)L=`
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
      `;else if(b)L=`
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
      `;else if(C)L=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let P=Y(d);P&&(L=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(P)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let W=g||r,h=W?`<div class="banner banner-err">${s(W)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${V}
        ${L}
        ${h}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${re("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${Q?"disabled":""}>
              ${re("refresh",13)}<span>${l==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${re("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${Q?"disabled":""}>
              ${re("power",13)}<span>${l==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${b?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||$?"disabled":""}>
              ${re("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let B=n.querySelector("#systemRestartBtn");B&&(B.onclick=()=>{N()});let x=n.querySelector("#systemShutdownBtn");x&&(x.onclick=()=>{p()});let U=n.querySelector("#systemRefreshBtn");U&&(U.onclick=()=>{H()});let A=n.querySelector("#systemReconnectBtn");A&&(A.onclick=()=>{y()})}return{open(){Le("systemModal"),T(),c!=="restarting"&&c!=="stopped"&&H()},reconnect(){return y()},getMode(){return c}}}var Nt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ga(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function fa(e,t={}){let n=ga(t.initialColor||Nt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${re("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${Nt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(c,v)=>{n=ga(c,n),a.value=n,o.value=n,i.style.background=n;for(let u of r)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);v&&t.onChange?.(n)};a.addEventListener("input",()=>{l(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&l(c,!0)}),o.addEventListener("blur",()=>{l(o.value,!0)});for(let c of r)c.onclick=()=>{l(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>l(c,!1)}}function ha(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),v=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),w=document.getElementById("tagDefaultWalkthrough"),m=document.getElementById("tagPromptHint"),I=document.getElementById("tagSortOrder"),E=document.getElementById("tagDeletePolicy"),S=fa(c,{initialColor:Nt[0]}),D=null,F=null,H=null,Y=(d,$="")=>{if(!D)return;let b=$t(D.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...b.filter(V=>V.tag.id!==d).map(V=>`<option value="${V.tag.id}">${"\u3000".repeat(V.depth)}${s(V.tag.name)}</option>`)].join("");let C=Qe(D);H?H.setState({boardState:D,adapterName:C,value:$,includeTierOptions:!0}):H=mt(u,{transport:e,boardState:D,adapterName:C,value:$,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let Q=[...new Set(["default",...D.config.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...Q.map(V=>`<option value="${s(V)}">${V==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":V==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(V)}</option>`)].join("")},N=(d=null)=>{F=null,o.textContent=d?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${d}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),S.setValue(Nt[0]),I.value="0",w.value="",Y(null,""),l.value=d?String(d):""},p=d=>{F=d.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${d.id}\uFF1A${d.name}`,Y(d.id,d.defaultModel||""),r.value=d.name,l.value=d.parentId?String(d.parentId):"",S.setValue(d.color||Nt[0]),v.value=d.description||"",g.value=d.defaultVerifyPreset||"",w.value=d.defaultRequireWalkthrough===!0?"true":d.defaultRequireWalkthrough===!1?"false":"",m.value=d.promptHint||"",I.value=String(d.sortOrder||0)},y=()=>{if(!D)return;let d=$t(D.snapshot.tags||[]);if(d.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=d.map(({tag:b,depth:C})=>`
      <div class="tag-tree-row" style="padding-left:${C*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(b.color)};"></span>
          <strong>${s(b.name)}</strong>
          ${b.defaultModel?`<span class="tag">${s(b.defaultModel)}</span>`:""}
          ${b.defaultVerifyPreset?`<span class="tag">${s(b.defaultVerifyPreset)}</span>`:""}
          ${b.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':b.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${b.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${b.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${b.id}">\u5220</button>
        </div>
      </div>
    `).join("");let $=new Map((D.snapshot.tags||[]).map(b=>[b.id,b]));a.querySelectorAll("[data-add-child]").forEach(b=>{b.onclick=()=>N(Number(b.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(b=>{b.onclick=()=>{let C=$.get(Number(b.dataset.editTag));C&&p(C)}}),a.querySelectorAll("[data-del-tag]").forEach(b=>{b.onclick=()=>{let C=Number(b.dataset.delTag);(async()=>{try{await e.deleteTag(C,E.value),k("\u6807\u7B7E\u5DF2\u79FB\u9664"),F===C&&N(),await t()}catch(Q){k(`\u5220\u9664\u5931\u8D25\uFF1A${Q.message}`)}})()}})},T=()=>{H?.destroy(),H=null,Pe("tagModal")};return He({id:"tagModal",onClose:T}),document.getElementById("closeTagModalBtn").onclick=T,document.getElementById("resetTagFormBtn").onclick=()=>N(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let d=await e.seedDefaultTags();k(d.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${d.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(d){k(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${d.message}`)}})()},i.addEventListener("submit",d=>{d.preventDefault(),(async()=>{try{let $=l.value?Number(l.value):null,b={name:r.value.trim(),color:S.getValue()||Nt[0],description:v.value.trim(),sortOrder:Number(I.value)||0},C=H?.getValue()||"";F!==null?($!==null?b.parentId=$:b.clearParentId=!0,C?b.defaultModel=C:b.clearDefaultModel=!0,g.value?b.defaultVerifyPreset=g.value:b.clearDefaultVerifyPreset=!0,w.value==="true"?b.defaultRequireWalkthrough=!0:w.value==="false"?b.defaultRequireWalkthrough=!1:b.clearDefaultRequireWalkthrough=!0,m.value.trim()?b.promptHint=m.value.trim():b.clearPromptHint=!0,await e.updateTag(F,b),k("\u6807\u7B7E\u5DF2\u66F4\u65B0")):($!==null&&(b.parentId=$),C&&(b.defaultModel=C),g.value&&(b.defaultVerifyPreset=g.value),w.value==="true"?b.defaultRequireWalkthrough=!0:w.value==="false"&&(b.defaultRequireWalkthrough=!1),m.value.trim()&&(b.promptHint=m.value.trim()),await e.createTag(b),k("\u6807\u7B7E\u5DF2\u521B\u5EFA")),N(),await t()}catch($){k(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${$.message}`)}})()}),{open(d){D=d,N(),y(),Le("tagModal",{focusSelector:"#tagName"})},refresh(d){D=d,n.classList.contains("hidden")||(H?.setState({boardState:d}),y())}}}function va(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),l=document.getElementById("inDesc"),c=document.getElementById("inPriority"),v=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),g=document.getElementById("taskWorkflowWrap"),w=document.getElementById("inWorkflowId"),m=document.getElementById("inWorkflowMeta"),I=document.getElementById("inWorkflowInputsHost"),E=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),D=document.getElementById("taskTierShortcutHost"),F=document.getElementById("inAdapter"),H=document.getElementById("inModelSelectorHost"),Y=document.getElementById("inPreset"),N=document.getElementById("inRequireWalkthrough"),p=document.getElementById("publishFieldWrap"),y=document.getElementById("inPublish"),T=document.getElementById("tagPicker"),d=document.getElementById("depSearchInput"),$=document.getElementById("depShowDone"),b=document.getElementById("depSelectedChips"),C=document.getElementById("depPicker"),Q=document.getElementById("submitTaskBtn"),V=document.getElementById("taskAddImgBtn"),L=document.getElementById("taskAddFileBtn"),W=document.getElementById("taskAttImageInput"),h=document.getElementById("taskAttFileInput"),B=document.getElementById("taskAttDropZone"),x=document.getElementById("taskAttEmptyHint"),U=document.getElementById("taskAttList"),A=null,P=null,J=new Set,j=new Set,K=[],ae=new Set,fe=0,_=!1,se=!1,X=!1,Se=!1,we=!1,Ee=null,Me=!0,q="",ee=null,O=[],me=[],G={},R=0;N.onchange=()=>{X=!0};let ne=()=>!!P?.workflowRunId,pe=async(le=!0,Z)=>{let he=v.value==="Workflow",ge=ne();if(u.classList.toggle("hidden",!ge),v.disabled=ge,w.disabled=ge,g.classList.toggle("hidden",!he),!he){m.textContent="",I.classList.add("hidden"),I.innerHTML="";return}let We=++R;G=le?{...G,...Ps(I)}:{};let Ie=Z!==void 0?Z||"":w.value||P?.workflowId||"";Ie&&!Array.from(w.options).some($e=>$e.value===Ie)&&(w.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Ie)}">${s(Ie)}</option>`,w.value=Ie);try{O=await Gt(e,A?.repository?.repoId)}catch{O=[]}if(We!==R)return;w.innerHTML=Kt(O,Ie),w.value=Ie;let de=O.find($e=>$e.canonicalRef===Ie);if(m.textContent=de?[de.description,de.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):Ie?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!Ie){me=[],I.classList.add("hidden"),I.innerHTML="";return}I.classList.remove("hidden"),I.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{me=await Jt(e,Ie)}catch{me=[]}We===R&&(I.innerHTML=Qt(me,G,ge,"task"))},ue=()=>{Xt(D,A,{adapterName:F.value,model:Ee||ee?.getValue()||""},{onSelectTier:(Z,he)=>{if(_=!0,Me=!1,Ee=Z,he.isConfigured){if(A?.adapters?.some(ge=>ge.name.toLowerCase()===he.adapterName.toLowerCase())){let ge=A.adapters.find(We=>We.name.toLowerCase()===he.adapterName.toLowerCase()).name;F.value=ge}Ze(F.value,he.model)}else Ze(F.value,Z),k(`${Z.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);ue()},onOpenTierConfig:n?()=>{n()}:void 0});let le=D.querySelector(".tier-shortcut-bar");if(le&&A){let Z=Qe(A),he=A.config?.defaultModel||"pro",ge=document.createElement("button");ge.type="button",ge.className=`btn btn-xs${Me?" btn-primary":""}`,ge.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${Z} / ${he}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,ge.textContent=Me?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",ge.onclick=()=>{_=!0,Me=!0,Ee=null,F.value=Z,Ze(Z,he)},le.appendChild(ge)}},xe=()=>JSON.stringify({title:r.value,desc:l.value,priority:c.value,mode:v.value,workflowId:w.value,autoMerge:E.value,parent:S.value,adapter:F.value,model:ee?.getValue()||"",preset:Y.value,walkthrough:N.checked,publish:y.checked,deps:[...J].sort((le,Z)=>le-Z),tags:[...j].sort((le,Z)=>le-Z),attIds:K.map(le=>le.id)}),je=()=>a.classList.contains("hidden")?!1:fe>0||ae.size>0?!0:xe()!==q,Ae=()=>{x.classList.toggle("hidden",K.length>0||fe>0);let le=fe>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${fe} \u4E2A\u9644\u4EF6...</span>`:"";U.innerHTML=En(K,e)+le,tn(U,K,e,{onRemovePending:async Z=>{K=K.filter(he=>he.id!==Z.id),Ae(),ae.has(Z.id)&&(ae.delete(Z.id),await e.deleteAttachment(Z.id).catch(()=>{}))}})},Ve=async le=>{if(le.length!==0){fe+=le.length,Ae();try{let Z=await vn(le,e,{maxCount:50,currentCount:K.length});for(let he of Z)K.push(he),ae.add(he.id);Z.length>0&&k(`\u5DF2\u6DFB\u52A0 ${Z.length} \u4E2A\u9644\u4EF6`)}catch(Z){k(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${Z.message}`)}finally{fe=Math.max(0,fe-le.length),Ae()}}};V.onclick=()=>{W.value="",W.click()},L.onclick=()=>{h.value="",h.click()},W.onchange=()=>{let le=W.files?Array.from(W.files):[];le.length>0&&Ve(le)},h.onchange=()=>{let le=h.files?Array.from(h.files):[];le.length>0&&Ve(le)},Lt(B,le=>{Ve(le)}),Lt(l,le=>{Ve(le)}),l.addEventListener("paste",le=>{let Z=en(le.clipboardData);Z.length>0&&(le.preventDefault(),Ve(Z))});let Ze=(le,Z)=>{if(!A)return;let he=A.modelsByAdapter?.[le]||[],ge=Z||he[0]?.modelId||"";ee?ee.setState({boardState:A,adapterName:le,value:ge}):ee=mt(H,{transport:e,boardState:A,adapterName:le,value:ge,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{_=!0,Me=!1,Ee=null,ue()}}),ue()},ct=()=>{if(!A)return;let le=$t(A.snapshot.tags||[]);if(le.length===0){T.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}T.innerHTML=le.map(({tag:Z,depth:he})=>{let ge=j.has(Z.id)?"checked":"",We=[Z.defaultModel?`\u6A21\u578B:${Z.defaultModel}`:"",Z.defaultVerifyPreset?`\u9A8C\u8BC1:${Z.defaultVerifyPreset}`:"",Z.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${Z.defaultWorkflowId}`:"",Z.defaultRequireWalkthrough===!0?"\u9700WT":Z.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${he*14+4}px;">
          <input type="checkbox" value="${Z.id}" ${ge} />
          <span class="color-dot" style="background:${s(Z.color)};"></span>
          <span>${s(Z.name)}</span>
          ${We?`<span class="task-id">(${s(We)})</span>`:""}
        </label>
      `}).join(""),T.querySelectorAll('input[type="checkbox"]').forEach(Z=>{Z.onchange=()=>{let he=Number(Z.value);Z.checked?j.add(he):j.delete(he),!P&&A&&ut(A.snapshot.tags)}})},ut=le=>{let Z=new Map(le.map(Ie=>[Ie.id,Ie])),he=null,ge=null,We=null,Ne=null;for(let Ie of j){let de=Ie,$e=new Set;for(;de&&!$e.has(de);){$e.add(de);let Be=Z.get(de);if(!Be)break;!he&&Be.defaultModel&&(he=Be.defaultModel),!ge&&Be.defaultVerifyPreset&&(ge=Be.defaultVerifyPreset),!Ne&&Be.defaultWorkflowId&&(Ne=Be.defaultWorkflowId),We===null&&typeof Be.defaultRequireWalkthrough=="boolean"&&(We=Be.defaultRequireWalkthrough),de=Be.parentId}}if(!_&&he){let Ie=fn(he);if(Ie&&A){Me=!1,Ee=Ie;let de=gn(A,Ie);if(de.isConfigured){let $e=A.adapters.find(Be=>Be.name.toLowerCase()===de.adapterName.toLowerCase());$e&&(F.value=$e.name),Ze(F.value,de.model)}else Ze(F.value,he)}else Me=!1,Ee=null,Ze(F.value,he)}else if(!_&&!he&&A){Me=!0,Ee=null;let Ie=Qe(A);F.value=Ie,Ze(Ie,A.config?.defaultModel||"pro")}if(!se&&ge&&(Y.value=ge),!X){let Ie=!!S.value;N.checked=Ie?!1:We!==null?We:!!A?.config?.requireWalkthroughByDefault}!Se&&!we&&(Ne?(v.value="Workflow",pe(!1,Ne)):v.value==="Workflow"&&(v.value="AutoImplement",w.value="",pe(!1,"")))},ce=()=>{if(!A)return;let le=A.snapshot.tasks,Z=new Map((A.snapshot.tags||[]).map(de=>[de.id,de])),he=new Map(le.map(de=>[de.id,de])),ge=d.value.trim().toLowerCase(),We=$.checked,Ne=P?.id??-1;J.size===0?b.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(b.innerHTML=[...J].map(de=>{let $e=he.get(de),Be=$e?`#${$e.id} ${$e.title}`:`#${de}`;return`<span class="chip">#${de} ${s($e?$e.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${de}" title="${s(Be)}">\xD7</button></span>`}).join(""),b.querySelectorAll("[data-remove-dep]").forEach(de=>{de.onclick=()=>{J.delete(Number(de.dataset.removeDep)),ce()}}));let Ie=le.filter(de=>!de.isArchived&&de.id!==Ne&&de.status!=="Cancelled").filter(de=>We||de.status!=="Done"||J.has(de.id)).filter(de=>{if(!ge)return!0;let $e=ge.startsWith("#")?ge.slice(1):ge,Be=(de.tagIds||[]).map(pt=>Z.get(pt)?.name||"").join(" ").toLowerCase();return String(de.id).includes($e)||de.title.toLowerCase().includes(ge)||(Ge[de.status]||de.status).toLowerCase().includes(ge)||Be.includes(ge)}).sort((de,$e)=>{let Be=de.status==="Done"?1:0,pt=$e.status==="Done"?1:0;return Be!==pt?Be-pt:$e.id-de.id});C.innerHTML=Ie.length>0?Ie.slice(0,80).map(de=>{let $e=J.has(de.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${de.id}" ${$e} />
              <span class="status-badge st-${s(de.status)}">${s(Ge[de.status]||de.status)}</span>
              <span class="task-key task-key-sm">#${de.id}</span>
              <span class="picker-text">${s(de.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',C.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let $e=Number(de.value);de.checked?J.add($e):J.delete($e),ce()}})};F.onchange=()=>{_=!0,Me=!1,Ee=null;let le=F.value,Z=ee?.getValue()||"",he=A?.modelsByAdapter?.[le]||[],ge=he.some(We=>We.modelId.toLowerCase()===Z.toLowerCase());Ze(le,ge?Z:he[0]?.modelId||Z)},Y.onchange=()=>{se=!0},v.onchange=()=>{Se=!0,pe(!0)},w.onchange=()=>{we=!0,G={},pe(!1,w.value)},S.onchange=()=>{!P&&A&&ut(A.snapshot.tags)},d.oninput=ce,$.onchange=ce;let Ce=(le,Z,he,ge,We,Ne)=>{A=le,F.innerHTML=le.adapters.map($e=>`<option value="${s($e.name)}">${s($e.displayName||$e.name)} (${$e.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),F.value=ge;let Ie=[...new Set(["default",...le.config.verifyPresets||[],"skip"])];Y.innerHTML=Ie.map($e=>`<option value="${s($e)}">${$e==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":$e==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s($e)}</option>`).join(""),Y.value=Ie.includes(Ne)?Ne:"default";let de=le.snapshot.tasks.filter($e=>!$e.isArchived&&$e.id!==Z&&$e.status!=="Cancelled");S.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...de.map($e=>`<option value="${$e.id}">#${$e.id} [${s(Ge[$e.status]||$e.status)}] ${s($e.title)}</option>`)].join(""),S.value=he?String(he):"",Ze(ge,We),d.value="",$.checked=!1,ct(),ce()},Fe=(le,Z=null,he)=>{P=null,_=!1,se=!1,X=!1,Se=!1,we=!1,Me=!0,Ee=null,J=new Set,j=new Set,K=[],ae=new Set,fe=0,me=[],G={},i.textContent=Z?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${Z}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",Q.textContent="\u521B\u5EFA\u5DE5\u5355",p.classList.remove("hidden"),o.reset(),c.value="50",v.value="AutoImplement",v.disabled=!1,w.disabled=!1,w.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',w.value="",E.value=le.config.autoMergeByDefault?"true":"false",N.checked=Z?!1:!!le.config.requireWalkthroughByDefault,y.checked=!0,Ce(le,null,Z,Qe(le),le.config.defaultModel||"pro","default"),pe(!1,""),Ae(),he?.title&&(r.value=he.title),he?.description&&(l.value=he.description),q=xe(),Le("taskModal",{focusSelector:"#inTitle"})},qe=(le,Z,he)=>{if(P=Z,_=!1,se=!0,X=!0,Se=!0,we=!!Z.workflowId,me=[],G={},Me=Z.modelSource==="default",Ee=Z.modelSource?.startsWith("tier:")?fn(Z.modelSource.slice(5)):null,J=new Set(Z.dependencyIds||[]),j=new Set(Z.tagIds||[]),K=he?[...he]:[],ae=new Set,fe=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${Z.id}`,Q.textContent="\u4FDD\u5B58\u4FEE\u6539",p.classList.add("hidden"),r.value=Z.title,l.value=Z.description,c.value=String(Z.priority),!Array.from(v.options).some(Ne=>Ne.value===Z.executionMode)&&Z.executionMode){let Ne=document.createElement("option");Ne.value=Z.executionMode,Ne.textContent=Z.executionMode,Ne.hidden=!0,v.appendChild(Ne)}v.value=Z.executionMode||"AutoImplement";let We=Z.workflowId||"";if(w.innerHTML=We?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(We)}">${s(We)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',w.value=We,E.value=Z.autoMerge?"true":"false",N.checked=!!Z.requireWalkthrough,Ce(le,Z.id,Z.parentTaskId??null,Z.adapterName,Z.model,Z.verifyPreset),pe(!1,We),Ae(),prefill?.title&&(r.value=prefill.title),prefill?.description&&(l.value=prefill.description),q=xe(),Le("taskModal",{focusSelector:"#inTitle"}),!he){let Ne=Z.id;e.getTask(Ne).then(Ie=>{if(P?.id===Ne&&Ie.detail.attachments){let de=K.filter($e=>ae.has($e.id));K=[...Ie.detail.attachments,...de],Ae(),q=xe()}}).catch(()=>{})}},tt=()=>{let le=[...ae];ae.clear();for(let Z of le)e.deleteAttachment(Z).catch(()=>{})},Ye=()=>{tt(),ee?.destroy(),ee=null,Pe("taskModal"),P=null,K=[]};return He({id:"taskModal",onClose:Ye,hasUnsavedChanges:je,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Ye,document.getElementById("cancelTaskModalBtn").onclick=Ye,o.addEventListener("submit",le=>{le.preventDefault(),(async()=>{try{let Z=F.value,he=ee?.getValue()||"",ge=!!ee?.isCustomValue(),We=!!ee?.shouldSaveCustom();if(!he){k("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ge&&We&&await e.saveModel(Z,he,he,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),fe>0){k("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Ne=S.value,Ie=Ne?Number(Ne):void 0,de=K.map(pt=>pt.id),$e=ne();if(v.value==="Workflow"&&!w.value&&!$e){k("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Be={title:r.value.trim(),description:l.value.trim(),priority:Number(c.value),executionMode:v.value,autoMerge:E.value==="true",requireWalkthrough:N.checked,verifyPreset:Y.value,dependencyIds:[...J],tagIds:[...j],attachmentIds:de};if(P)$e?delete Be.executionMode:v.value==="Workflow"&&w.value?Be.workflowId=w.value:P.workflowId&&(Be.clearWorkflowId=!0),_&&(Me?Be.useDefaultModel=!0:Ee?(Be.adapterName="auto",Be.model=Ee):(Be.adapterName=Z,Be.model=he)),Ie?Be.parentTaskId=Ie:Be.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(P.status)||delete Be.dependencyIds,await e.updateTask(P.id,Be),ae.clear(),k(`\u5DE5\u5355 #${P.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{Me||(Ee?(Be.adapterName="auto",Be.model=Ee):_&&(Be.adapterName=Z,Be.model=he)),Ie&&(Be.parentTaskId=Ie),v.value==="Workflow"&&w.value&&(Be.workflowId=w.value),Be.publishImmediately=y.checked;let pt=await e.createTask(Be);ae.clear(),k(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${pt.id}`)}Ye(),await t()}catch(Z){k(`\u64CD\u4F5C\u5931\u8D25\uFF1A${Z.message}`)}})()}),{openCreate:Fe,openEdit:qe,refresh:le=>{A=le,a.classList.contains("hidden")||(ee?.setState({boardState:le}),ue())},close:Ye}}function ya(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),c="radar",v=null,u=null,g=null,w="",m="",I=!1,E="Tools/Testing/SmartTest.json",S=!1,D=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},F=()=>{if(D(),S&&!v&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?H():c==="slow"?Y():N()},H=()=>{if(!v){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let $=v.latestProfile,b=v.activeDiagnostics||[],C=v.recentRuns||[],Q=(v.flakyTests||[]).filter(P=>P.flakyTransitions>0).length,V=$?`${$.effectiveParallelism.toFixed(2)}x (${Math.round($.parallelismEfficiencyRatio*100)}%)`:"-",L=$?Ue($.wallDurationMs):"-",W=$?`${$.totalCases} \u9879\uFF08${$.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",h=b.length>0?b.map(P=>`
            <div class="prof-diag-card ${P.severity==="Error"?"prof-diag-err":P.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(P.code)}</span>
                <strong>${s(P.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(P.message)}</div>
              ${P.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(P.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',B=$&&$.stepProfiles.length>0?`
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
              ${$.stepProfiles.map(P=>`
                <tr class="${P.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(P.stepCommand)}">${P.isSerialBottleneck?"\u26A0 ":""}${s(P.shortLabel)}</td>
                  <td>${s(Ue(P.wallDurationMs))}</td>
                  <td>${P.cumulativeCaseDurationMs>0?s(Ue(P.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${P.allocatedCores} \u6838</td>
                  <td>${P.effectiveParallelism>0?`${P.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${P.totalCases>0?`${P.totalCases}${P.failedCases>0?` (${P.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",x=Math.max(1,...C.map(P=>P.wallDurationMs)),U=C.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${C.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${C.slice().reverse().map(P=>{let J=Math.max(4,Math.round(P.wallDurationMs/x*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${P.taskId} \xB7 ${s(P.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${P.failedCases>0?"is-fail":""}" style="width:${J}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(Ue(P.wallDurationMs))} \xB7 ${P.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(L)}</div>
          <div class="prof-kpi-sub">${s(W)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(V)}</div>
          <div class="prof-kpi-sub">${$?`\u914D\u989D ${$.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${b.length}</div>
          <div class="prof-kpi-sub">${v.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${Q}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${h}</div>
      ${B}
      ${U}
    `;let A=document.getElementById("profCreateOptTaskBtn");A&&(A.onclick=()=>{let P=[];if(b.length>0){P.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let J of b)P.push(`- [${J.code}] ${J.title}: ${J.message}${J.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${J.suggestion}\uFF09`:""}`);P.push("")}if((v?.slowestSuites||[]).length>0){P.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let J of(v?.slowestSuites||[]).slice(0,8))P.push(`- ${J.suiteKey}: \u4E2D\u4F4D ${(J.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${J.sharePercent}% / ${J.caseCount} \u7528\u4F8B\uFF09`)}d(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",P.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},Y=()=>{let $=v?.slowestSuites||[],b=v?.latestProfile?.topSlowCases||[],C=v?.flakyTests||[],Q=$.length>0?`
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
              ${$.map(W=>{let h=W.deltaVsBaselineMs?`${W.deltaVsBaselineMs>0?"+":""}${Ue(W.deltaVsBaselineMs)}`:"-",B=(W.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(W.suiteKey)}</td>
                    <td>${s(Ue(W.medianDurationMs))}</td>
                    <td>${s(Ue(W.latestDurationMs))}</td>
                    <td ${B}>${s(h)}</td>
                    <td>${W.caseCount}</td>
                    <td>${W.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',V=b.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${b.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${b.map(W=>`
                <tr>
                  <td class="mono">${s(W.suiteKey)}</td>
                  <td class="mono">${s(W.caseName)}</td>
                  <td>${s(Ue(W.durationMs))}</td>
                  <td>${s(W.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",L=C.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${C.map(W=>`
                <tr>
                  <td class="mono">${s(`${W.suiteKey}.${W.caseName}`)}</td>
                  <td><strong style="color:${W.flakyTransitions>0?"var(--warn)":"inherit"};">${W.flakyTransitions}</strong></td>
                  <td>${W.passCount} / ${W.failCount}</td>
                  <td class="text-muted">${s(W.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${Q}
      ${V}
      ${L}
    `},N=()=>{let $=u?.configHealth||v?.configHealth,b=$?`${$.status}${$.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",C=u?.previewSteps||[],Q=(g?.projectGraph?.length?g.projectGraph:u?.projectGraph)||[],V=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(b)}</strong>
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(m)}" placeholder="\u4F8B\u5982 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${I?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${C.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${C.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${C.map(A=>`
                <tr>
                  <td>${A.index}</td>
                  <td>${s(A.shortLabel)}</td>
                  <td class="mono">${A.parallelBatchId?s(A.parallelBatchId):"\u4E32\u884C"}${A.overrideMaxCpuCores?` \xB7 ${A.overrideMaxCpuCores}\u6838(off=${A.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(A.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${Q.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${Q.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${Q.slice(0,20).map(A=>`
                <tr>
                  <td><strong>${s(A.name)}</strong></td>
                  <td>${A.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${s(A.directoryPrefix||A.relativePath)}</td>
                  <td class="mono">${A.coveredTestIds.length>0?s(A.coveredTestIds.join(", ")):"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${g?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${s(g.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(E)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${g.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${g.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(V)}</pre>
      `:""}
    `;let L=document.getElementById("profPresetSelect");L.value=w,L.onchange=()=>{w=L.value};let W=document.getElementById("profChangedPathsInput");W.onchange=()=>{m=W.value};let h=document.getElementById("profForceFullCb");h.onchange=()=>{I=h.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{y()},document.getElementById("profGenerateDraftBtn").onclick=()=>{T(!1)};let B=document.getElementById("profWritePathInput");B&&(B.onchange=()=>{E=B.value.trim()||"Tools/Testing/SmartTest.json"});let x=document.getElementById("profCopyDraftBtn");x&&V&&(x.onclick=()=>{navigator.clipboard.writeText(V).then(()=>k("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let U=document.getElementById("profWriteDraftBtn");U&&(U.onclick=()=>{(async()=>{let A=(B?.value||E).trim()||"Tools/Testing/SmartTest.json";await Je(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${A} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await T(!0,A)})()})},p=async()=>{S=!0,F();try{v=await e.getTestProfiler(15,15)}catch($){k(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${$.message}`)}finally{S=!1,F()}},y=async()=>{try{let $=m.split(/[,;\n]/).map(b=>b.trim()).filter(Boolean);u=await e.previewSmartTest({preset:w||void 0,changedPaths:$.length>0?$:void 0,forceFull:I}),F()}catch($){k(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${$.message}`)}},T=async($,b)=>{try{g=await e.generateSmartTest({preset:w||void 0,writeFile:$,outputPath:b||E}),$?(k(g.writtenFilePath?`\u5DF2\u5199\u5165 ${g.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await y()):F()}catch(C){k(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${C.message}`)}},d=()=>{Pe("testProfilerModal")};return He({id:"testProfilerModal",onClose:d}),l.onclick=d,r.onclick=()=>{c==="smart"?y():p()},a.onclick=()=>{c="radar",F()},i.onclick=()=>{c="slow",F()},o.onclick=()=>{c="smart",F(),u||y()},{open:async()=>{c="radar",Le("testProfilerModal"),await p()},close:d}}var $a="agentboard.theme",is=new Set,Rt=Ao(),ba=null,ka=!1;function Ao(){try{let e=window.localStorage.getItem($a);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Ro(e){try{window.localStorage.setItem($a,e)}catch{}}function wa(){return Rt}function ds(){return Rt==="light"||Rt==="dark"?Rt:ba||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ls(){let e=ds(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Rt,t.style.colorScheme=e;for(let n of is)n(e,Rt);return e}function Ta(){if(!ka&&(ka=!0,ls(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Rt==="system"&&ls()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Sa(e){return Rt=e,Ro(e),ls()}function Ma(e){return is.add(e),()=>is.delete(e)}function cs(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Ho=new Set(["Draft","Blocked","Queued"]),Do=new Set(["Planning","Running","Waiting","MergeQueued"]),Wo=new Set(["Done","Cancelled"]),xa=8,lt=null;function Sn(e){lt&&lt.container===e&&(e.removeEventListener("scroll",lt.onScroll),e.removeEventListener("click",lt.onClick),e.removeEventListener("keydown",lt.onKeyDown),lt.resizeObserver&&lt.resizeObserver.disconnect(),lt.scrollRafId!==null&&window.cancelAnimationFrame(lt.scrollRafId),lt.measureRafId!==null&&window.cancelAnimationFrame(lt.measureRafId),lt=null),delete e.dataset.vboardMounted}function Ca(e,t){let n=lt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function La(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(h=>[h.id,h])),l=new Map;for(let h of i.scheduledTasks||[])if(h.hasOverlapWarning&&h.lastTaskId){let B=l.get(h.lastTaskId)||[];B.push(h),l.set(h.lastTaskId,B)}let c=new Set(i.staleSessionTaskIds||[]),v=i.sessionActivities||{},u=i.unreadMessageCounts||{},g=zo(i.tasks,i.subtaskProgressByTaskId),w=Rs(t.testQueue),m=Hs(o),I=o?.active??null,E=new Map(i.tasks.map(h=>[h.id,h])),S=i.statusEnteredAtUtcByTaskId||{},D={boardState:t,taskById:E,tagById:r,blockingSchedulesByTaskId:l,staleSet:c,sessionActivities:v,unreadCounts:u,subtaskProgressMap:g,testRunByTaskMap:w,mergeEntryByTaskMap:m,activeMerge:I,statusEnteredAtByTask:S,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},F=i.tasks.filter(h=>!h.isArchived&&(h.status==="Failed"||h.status==="PlanReady")).sort((h,B)=>{let x=Ia(h,S),U=Ia(B,S);return x-U||h.id-B.id}),H=i.tasks.filter(h=>!h.isArchived&&h.status!=="Failed"&&h.status!=="PlanReady"),Y=Ba(H),N=Ea(Y),p=H.filter(h=>Ho.has(h.status)).length,y=H.filter(h=>Do.has(h.status)).length,T=H.filter(h=>Wo.has(h.status)).length,d=H.filter(h=>h.status==="Done").map(h=>h.id),$=i.tasks.filter(h=>!!h.isArchived),b=n.archivedSectionExpanded?$.length:i.archivedTaskCount??$.length,C=n.archivedSectionExpanded?Ba($,"desc"):[],Q=Ea(C),V=Fo(e,D,a),L=e.clientWidth||window.innerWidth||1024;V.lastContainerWidth>0&&Math.abs(L-V.lastContainerWidth)>12&&V.measuredHeights.clear(),V.lastContainerWidth=L,V.ctx=D,V.callbacks=a,V.mainParentIds=N,V.archivedParentIds=Q,V.doneIds=d,V.sectionTaskIds={attention:F.map(h=>h.id),main:H.map(h=>h.id),archived:n.archivedSectionExpanded?$.map(h=>h.id):[]};let W=No({attentionTasks:F,mainTasksCount:H.length,mainForest:Y,mainParentIds:N,notStartedCount:p,inProgressCount:y,completedCount:T,doneIds:d,archivedCountDisplay:b,archivedForest:C,archivedParentIds:Q,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:V.sectionTaskIds,containerWidth:L});V.orderedVisibleTaskIds=W.filter(h=>h.kind==="task-row").map(h=>h.task.id),V.items=W,ps(V),Vn(V,!0)}function Fo(e,t,n){if(lt&&lt.container===e&&e.dataset.vboardMounted==="1")return lt;Sn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Vn(o,!1)}))},onClick:r=>Vo(r,o),onKeyDown:r=>jo(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),ps(o),Vn(o,!0)):Vn(o,!1)}),o.resizeObserver.observe(e)),lt=o,o}function No(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:l,completedCount:c,doneIds:v,archivedCountDisplay:u,archivedForest:g,archivedParentIds:w,archivedExpanded:m,collapsedTaskIds:I,selectedTaskIds:E,sectionTaskIds:S,containerWidth:D}=e,F=p=>{let y=S[p]||[];if(y.length===0)return"";let T=y.filter(b=>E.has(b)).length,d=T>0&&T===y.length,$=T>0&&T<y.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${p}" title="${d?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${y.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${$?" is-partial":""}" data-section-select="${p}" ${d?"checked":""} />
      </label>
    `},H=n.filter(p=>p.status==="Failed").length,Y=n.filter(p=>p.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${F("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${H>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${H}</span>`:""}
          ${Y>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${Y}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${re("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((p,y)=>{t.push({kind:"task-row",key:`task:att:${p.id}`,section:"attention",task:p,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:y===n.length-1,estimatedHeight:us(p,D)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${F("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${r}</span>
            <span class="tag tag-plan">\u8FDB\u884C\u4E2D ${l}</span>
            <span class="tag tag-ok">\u5DF2\u5B8C\u6210 ${c}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F</span>
          ${o.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${re("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${re("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${v.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${re("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${v.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let N=Pa(i,I);if(N.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):N.forEach((p,y)=>{t.push({kind:"task-row",key:`task:main:${p.node.task.id}`,section:"main",task:p.node.task,depth:p.depth,hasChildren:p.hasChildren,isExpanded:p.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:p.node.parentInSameSection,isLastInSection:y===N.length-1,estimatedHeight:us(p.node.task,D)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:m?48:44,isSolo:!m,hasItems:m&&g.length>0,isCollapsed:!m,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${m?"true":"false"}">
        <div class="board-section-title-group">
          ${m?F("archived"):""}
          <span class="section-collapse-caret">${re(m?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${u}</span>
          <span class="text-faint">${m?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${m&&w.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${re("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${re("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),m){let p=Pa(g,I);p.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):p.forEach((y,T)=>{t.push({kind:"task-row",key:`task:arch:${y.node.task.id}`,section:"archived",task:y.node.task,depth:y.depth,hasChildren:y.hasChildren,isExpanded:y.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:y.node.parentInSameSection,isLastInSection:T===p.length-1,estimatedHeight:us(y.node.task,D)})})}return t}function us(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function ps(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Oo(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Vn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=Oo(e.offsets,a,n),l=r;for(;l<n-1&&e.offsets[l+1]<o;)l++;let c=Math.max(0,r-xa),v=Math.min(n-1,l+xa);if(!t&&c===e.lastRenderStart&&v===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=v;let u=[];for(let w=c;w<=v;w++)u.push(qo(e.items[w],e.ctx));let g=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=u.join(""),on(),Uo(e,c)}function Uo(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let c=n[l],v=c.dataset.vkey;if(!v)continue;let u=c.offsetHeight;if(u>0){let g=e.measuredHeights.get(v);(g===void 0||Math.abs(g-u)>=1)&&(e.measuredHeights.set(v,u),i=!0)}}if(!i)return;ps(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function qo(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",v=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${v} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let l=0;l<n;l++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=_o(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function Vo(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let E=a.dataset.sectionSelect,S=t.sectionTaskIds[E]||[];t.callbacks.onToggleSectionSelection(S,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let v=n.closest(".card-force-wake");if(v){e.stopPropagation(),t.callbacks.onForceWake(Number(v.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let w=n.closest(".card-retry-btn");if(w){e.stopPropagation(),t.callbacks.onRetryTask(Number(w.dataset.taskId));return}let m=n.closest(".card-start-now-btn");if(m){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(m.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let E=[...t.doneIds];if(E.length===0)return;(async()=>await Je(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${E.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(E))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let I=n.closest(".task-row-card");if(I&&I.dataset.taskId){let E=Number(I.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(E,!t.ctx.selectedTaskIds.has(E),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(E)}}function jo(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Pa(e,t){let n=[],a=(i,o)=>{for(let r of i){let l=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:l,isExpanded:c}),l&&c&&a(r.children,o+1)}};return a(e,0),n}function Ia(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Ba(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,i=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let g=a.get(u.parentTaskId)||[];g.push(u),a.set(u.parentTaskId,g)}else i.push(u);let o=t==="desc"?(u,g)=>g.id-u.id:(u,g)=>u.id-g.id;i.sort(o);for(let u of a.values())u.sort((g,w)=>g.id-w.id);let r=new Set,l=(u,g)=>{r.add(u.id);let w=a.get(u.id)||[],m=[];for(let I of w)r.has(I.id)||m.push(l(I,!0));return{task:u,children:m,parentInSameSection:g}},c=i.map(u=>l(u,!1)),v=e.filter(u=>!r.has(u.id)).sort(o);for(let u of v)r.has(u.id)||c.push(l(u,!1));return c}function Ea(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function _o(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",l=i&&(o||e.status==="WaitingVerify"||e.status==="Running"&&!e.managedSessionId)?!1:t.staleSet.has(e.id),c=t.sessionActivities[String(e.id)],v=t.unreadCounts[String(e.id)]||0,u=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,g=t.boardState.snapshot.mergeLockTaskId===e.id,w=t.testRunByTaskMap.get(e.id),m=`card-st-${e.status}`,I=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",E=a.length>0?"card-schedule-warn":"",S=e.isArchived?"card-is-archived":"",D=t.selectedTaskIds.has(e.id),F=D?"card-is-selected":"",H="";n.isTreeSection&&(n.hasChildren?H=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${re(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:H='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let Y="";e.status==="Failed"&&e.lastError?Y=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(Y=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let N=[];if(n.showEnteredWait){let b=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,C=Math.max(0,(Date.now()-new Date(b).getTime())/1e3);N.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${re("clock",12)}
        <span data-live-since="${s(b)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(nt(C))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)N.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${re("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let b=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(C=>`#${C}`).join(","):"\u4FE1\u7BB1";N.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${re("clock",12)}
          <span>\u7B49 ${s(b)} \xB7 ${s(Bn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let p=Ln(t.subtaskProgressMap.get(e.id),"row");if(p&&N.push(p),e.status==="MergeQueued"){let b=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,C=t.mergeEntryByTaskMap.get(e.id),Q=An(b,C,w);Q&&N.push(`<div class="row-progress-slot">${Q}</div>`)}else{let b=kn(w,e.status,!0);b&&N.push(`<div class="row-progress-slot">${b}</div>`)}let y=Qo(c,l);y&&N.push(y);let T=[];e.parentTaskId&&!n.parentInSameSection&&T.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${re("arrow-up",10)}#${e.parentTaskId}</span>`),v>0&&T.push(`<span class="tag tag-msg">${re("mail",11)}<span>${v}</span></span>`),u>0&&T.push(`<span class="tag" title="\u542B ${u} \u4E2A\u9644\u4EF6">${re("paperclip",11)}<span>${u}</span></span>`),e.requireWalkthrough?T.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${re("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${re("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&T.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${re("file-text",11)}<span>WT</span></span>`),g&&T.push(`<span class="tag tag-warn">${re("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let b of a)T.push(`<span class="tag tag-err" title="${s(b.overlapWarningMessage||"")}">${re("alert",11)}<span>\u963B\u585E:${s(b.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&T.push('<span class="tag tag-plan">\u4EC5Plan</span>'),i){let b=zt(e.workflowId)||"Workflow";T.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(b)}</span>`),o?T.push('<span class="tag tag-warn">\u5F85\u5BA1\u6279</span>'):e.status==="WaitingVerify"?T.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):e.workflowRunId&&e.status==="Running"&&!e.managedSessionId&&T.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&T.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(b=>`#${b}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?T.push(`<span class="tag tag-hash">${s(Mt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&T.push(`<span class="tag tag-branch">\u5206\u652F@${s(Mt(e.deliveredBranchHash))}</span>`);let d=(e.tagIds||[]).map(b=>t.tagById.get(b)).filter(b=>!!b);for(let b of d.slice(0,2))T.push(`<span class="tag tag-custom" style="border-color:${s(b.color)};color:${s(b.color)};">${s(b.name)}</span>`);d.length>2&&T.push(`<span class="tag">+${d.length-2}</span>`);let $=[];return $.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${re("folder",12)}</button>`),!e.isArchived&&Ko(e,t)&&$.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${re("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&$.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${re("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&$.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${re("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&$.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${re("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&$.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${re("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&$.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${re("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${m} ${E} ${S} ${F}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${D?"checked":""} />
        </label>
        ${H}
        <span class="task-key ${I}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Ge[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${Y}
        </div>
      </div>
      <div class="row-center">
        ${N.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${T.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${$.length>0?`<div class="row-actions">${$.join("")}</div>`:""}
      </div>
    </article>
  `}function zo(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Cn(o);r&&n.set(i,r)}return n}function Ko(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Qo(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${re("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${re("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${re("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${re("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${re("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${re("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${re("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${re("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var ms=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],gs=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],fs=80,Ot=new Set,gt="full",Aa="",Ra=0,Ha=0,ze=0,ot=0,hs=0,Mn=null,Go=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Jo(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=gs[gs.length-1];for(let u of gs)if(u>=o){r=u;break}let l=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,v=[];for(let u=c;u<=t;u+=r){let g=(u-e)/a*100;g>=0&&g<=100&&v.push({ms:u,pct:g,label:In(u,l)})}return(v.length===0||v[0].pct>14)&&v.unshift({ms:e,pct:0,label:In(e,l)}),v[v.length-1].pct<86&&v.push({ms:t,pct:100,label:In(t,l)}),v}function Da(e,t,n,a){Mn&&(Mn.disconnect(),Mn=null),e.className="timeline-page";let i=new Map(n.map(_=>[_.id,_])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;Aa!==l||ot<=ze||ze<o-12e4||ot>r+3e5?(Aa=l,ze=o,ot=r):Math.abs(ot-Ha)<9e4&&Math.abs(ze-Ra)<9e4?(ze=o,ot=r):(ze=Math.max(o,Math.min(ze,r-6e4)),ot=Math.min(r,Math.max(ze+6e4,ot))),Ra=o,Ha=r;let c=t.excludedArchivedTaskCount??0,v=Go.map(_=>`
    <button type="button" class="view-btn ${a.rangePreset===_.key?"active":""}" data-tl-range="${_.key}">${_.label}</button>
  `).join(""),u=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,g=ms.map(_=>`
      <button type="button" class="legend-item legend-toggle ${Ot.has(_.key)?"is-hidden":""}" data-series-toggle="${_.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${_.swatchClass}" style="border-top-color:${_.color};"></i>
        <span>${s(_.label)}</span>
      </button>
    `).join(""),w=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(_=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${jt[_]};"></i>
      ${s(Ge[_])}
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
          ${v}
        </div>
        ${u}
      </div>
    </section>

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${g}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${gt==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${gt==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${gt==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${gt==="mini"?"is-mini":gt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let m=e.querySelector("#tlWorkspace"),I=e.querySelector("#tlChartBand"),E=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),D=e.querySelector("#tlTopAxisTrack"),F=e.querySelector("#tlTopTicks"),H=e.querySelector("#tlBottomTicks"),Y=e.querySelector("#tlScroll"),N=e.querySelector("#tlRowsHost"),p=e.querySelector("#tlCrosshairLine"),y=e.querySelector("#tlCrosshairPill"),T=e.querySelector("#tlChartTooltip"),d=Date.now(),$=t.concurrencySeries||[],b=$.map(_=>new Date(_.atUtc).getTime()),C=[],Q=()=>D.getBoundingClientRect(),V=()=>window.innerWidth<=640?60:44,L=()=>{let _=Math.max(240,D.clientWidth||640);C=Jo(ze,ot,_);let se=C.map((X,Se)=>`<span class="tl-tick-label ${Se===0&&X.pct<4?"is-first":Se===C.length-1&&X.pct>96?"is-last":""}" style="left:${X.pct.toFixed(3)}%;">${s(X.label)}</span>`).join("");F.innerHTML=se,H.innerHTML=se},W=()=>{if(gt==="collapsed")return;let _=Math.max(240,Math.floor(S.clientWidth||D.clientWidth||640)),se=gt==="mini"?64:154,X=10,we=Math.max(24,se-X-8),Ee=Math.max(1,ot-ze),Me=ms.filter(ce=>!Ot.has(ce.key)),q=$.reduce((ce,Ce)=>Math.max(ce,Ce.activeExecutionCount,Ce.activeTestCount??0,Ce.queuedTestCount??0,Ce.waitingCount,Ce.mergeQueuedCount,Ce.planReadyCount),0),ee=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,q+1,2),O=ce=>(ce-ze)/Ee*_,me=ce=>X+we-ce/ee*we;E.innerHTML=`<span>${ee}</span>${gt==="full"?`<span>${Math.round(ee/2)}</span>`:""}<span>0</span>`;let G=we/ee,R=Math.min(3.2,Math.max(1.8,G*.22)),ne=X+2,pe=X+we-1.5,ue=new Map;for(let ce of Me)ue.set(ce.key,new Array($.length));for(let ce=0;ce<$.length;ce++){let Ce=$[ce],Fe=new Map;for(let qe of Me){let tt=qe.pick(Ce),Ye=Fe.get(tt)||[];Ye.push(qe),Fe.set(tt,Ye)}for(let[qe,tt]of Fe.entries()){let Ye=me(qe),dt=tt.length;for(let le=0;le<dt;le++){let Z=Ye;dt>1?Z=qe===0?pe-(dt-1-le)*R:Ye+(le-(dt-1)/2)*R:qe===0&&(Z=pe),ue.get(tt[le].key)[ce]=Math.max(ne,Math.min(pe,Z))}}}let xe=ce=>{if($.length===0)return"";let Ce=ue.get(ce.key);if(!Ce||Ce.length===0)return"";let Fe=`M ${O(b[0]).toFixed(1)} ${Ce[0].toFixed(1)}`;for(let qe=1;qe<$.length;qe++){let tt=Ce[qe-1].toFixed(1),Ye=O(b[qe]).toFixed(1),dt=Ce[qe].toFixed(1);Fe+=` L ${Ye} ${tt} L ${Ye} ${dt}`}return Fe},je=()=>{if($.length===0||Ot.has("active"))return"";let ce=`M ${O(b[0]).toFixed(1)} ${me($[0].activeExecutionCount).toFixed(1)}`;for(let tt=1;tt<$.length;tt++){let Ye=me($[tt-1].activeExecutionCount).toFixed(1),dt=O(b[tt]).toFixed(1),le=me($[tt].activeExecutionCount).toFixed(1);ce+=` L ${dt} ${Ye} L ${dt} ${le}`}let Ce=O(b[$.length-1]).toFixed(1),Fe=O(b[0]).toFixed(1),qe=(X+we).toFixed(1);return`${ce} L ${Ce} ${qe} L ${Fe} ${qe} Z`},Ae=C.map(ce=>{let Ce=ce.pct/100*_;return`<line x1="${Ce.toFixed(1)}" y1="${X}" x2="${Ce.toFixed(1)}" y2="${(X+we).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ve=[0,Math.round(ee/2),ee].filter((ce,Ce,Fe)=>Fe.indexOf(ce)===Ce).map(ce=>{let Ce=me(ce);return`<line x1="0" y1="${Ce.toFixed(1)}" x2="${_}" y2="${Ce.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ze=me(t.maxConcurrency),ct=je(),ut=Me.map(ce=>{let Ce=xe(ce);if(!Ce)return"";let Fe=ce.dashArray?` stroke-dasharray="${ce.dashArray}"`:"";return`<path d="${Ce}" fill="none" stroke="${ce.color}" stroke-width="${ce.strokeWidth}"${Fe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${_}" height="${se}" viewBox="0 0 ${_} ${se}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ve}
        ${Ae}
        <line x1="0" y1="${Ze.toFixed(1)}" x2="${_}" y2="${Ze.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${ct?`<path d="${ct}" fill="rgba(94,139,255,0.14)" />`:""}
        ${ut}
      </svg>
    `},h=()=>{let _=t.tasks.length;if(_===0){N.style.paddingTop="0px",N.style.paddingBottom="0px",N.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let se=V(),X=Math.max(1,ot-ze),Se=_>fs,we=0,Ee=_;if(Se){let ee=Y.clientHeight||480,O=Math.ceil(ee/se);we=Math.max(0,Math.floor(Y.scrollTop/se)-8),Ee=Math.min(_,we+O+16),N.style.paddingTop=`${we*se}px`,N.style.paddingBottom=`${Math.max(0,_-Ee)*se}px`}else N.style.paddingTop="0px",N.style.paddingBottom="0px";let Me=C.map(ee=>`<span class="gantt-gridline" style="left:${ee.pct.toFixed(3)}%;"></span>`).join(""),q=t.tasks.slice(we,Ee);N.innerHTML=q.map(ee=>{let O=ee.tagIds.slice(0,1).map(R=>{let ne=i.get(R);return ne?`<span class="tag tag-custom" style="border-color:${s(ne.color)};color:${s(ne.color)};">${s(ne.name)}</span>`:""}).join(""),me=ee.spans.map(R=>{let ne=new Date(R.startedAtUtc).getTime(),pe=R.endedAtUtc?new Date(R.endedAtUtc).getTime():d;if(pe<=ze||ne>=ot)return"";let ue=Math.max(ze,ne),xe=Math.min(ot,pe);if(xe<=ue)return"";let je=(ue-ze)/X*100,Ae=Math.max(.45,(xe-ue)/X*100),Ve=jt[R.status]||"#64748b",Ze=Math.max(0,(pe-ne)/1e3),ct=`${Ge[R.status]||R.status}\uFF08\u7B2C ${R.attempt} \u6B21\uFF09
${Oe(R.startedAtUtc)} ~ ${R.endedAtUtc?Oe(R.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${nt(Ze)}${R.note?`
\u8BF4\u660E\uFF1A${R.note}`:""}`;return`<div class="gantt-seg" style="left:${je.toFixed(3)}%;width:${Ae.toFixed(3)}%;background:${Ve};" title="${s(ct)}"></div>`}).join(""),G=ee.currentStatus==="Failed"?"task-key-err":ee.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${ee.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${G}">#${ee.taskId}</span>
              <span class="gantt-title" title="${s(ee.title)}">${s(ee.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(ee.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Ge[ee.currentStatus]||ee.currentStatus)}</span>
              ${O}
            </div>
          </div>
          <div class="gantt-track">
            ${Me}
            <div class="gantt-bar-wrap">${me}</div>
          </div>
        </div>
      `}).join("")},B=()=>{L(),W(),h()},x=(_,se)=>{let X=Q(),Se=m.getBoundingClientRect();if(X.width<=0)return;let we=_-X.left;if(we<0||we>X.width){U();return}let Ee=X.left-Se.left+we,Me=(gt==="collapsed"?D:I).getBoundingClientRect().top-Se.top,q=Y.getBoundingClientRect().bottom-Se.top;p.style.top=`${Math.max(0,Math.round(Me))}px`,p.style.height=`${Math.max(0,Math.round(q-Me))}px`,p.style.transform=`translateX(${Ee.toFixed(1)}px)`,p.classList.remove("hidden");let ee=we/X.width,O=ze+ee*(ot-ze);y.textContent=Jn(O);let me=Math.max(58,Math.min(X.width-58,we));if(y.style.left=`${me.toFixed(0)}px`,y.classList.remove("hidden"),se&&$.length>0&&gt!=="collapsed"){let G=0;for(let Ae=0;Ae<b.length&&b[Ae]<=O;Ae++)G=Ae;let R=$[G],ne=ms.map(Ae=>`
        <div class="chart-tooltip-row" ${Ot.has(Ae.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ae.color};"></i>${s(Ae.label)}</span>
          <span class="chart-tooltip-val">${Ae.pick(R)}</span>
        </div>
      `).join("");T.innerHTML=`
        <div class="chart-tooltip-time">${s(Jn(O))}</div>
        ${ne}
      `,T.classList.remove("hidden");let pe=T.offsetWidth||180,ue=I.getBoundingClientRect().top-Se.top+8,xe=Ee+12,je=xe+pe>Se.width-8?Math.max(8,Ee-pe-12):xe;T.style.top=`${Math.round(ue)}px`,T.style.left=`${Math.round(je)}px`}else T.classList.add("hidden")},U=()=>{p.classList.add("hidden"),y.classList.add("hidden"),T.classList.add("hidden")},A=(_,se=.5)=>{let X=Math.max(6e4,r-o),Se=ot-ze,we=Math.min(X,6e4),Ee=Math.max(we,Math.min(X,Se*_)),q=ze+Se*se-Ee*se,ee=q+Ee;q<o&&(q=o,ee=Math.min(r,q+Ee)),ee>r&&(ee=r,q=Math.max(o,ee-Ee)),ze=q,ot=ee,B()},P=()=>{ze=o,ot=r,B()},J=e.querySelector("#tlToggleArchivedBtn");J&&(J.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(_=>{_.onclick=()=>{let se=_.dataset.tlRange;se&&se!==a.rangePreset&&a.onChangeRangePreset(se)}}),e.querySelectorAll("[data-series-toggle]").forEach(_=>{_.onclick=()=>{let se=_.dataset.seriesToggle;Ot.has(se)?(Ot.delete(se),_.classList.remove("is-hidden")):(Ot.add(se),_.classList.add("is-hidden")),W()}}),e.querySelectorAll("[data-chart-mode]").forEach(_=>{_.onclick=()=>{gt=_.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(se=>se.classList.toggle("active",se===_)),I.classList.toggle("is-mini",gt==="mini"),I.classList.toggle("is-collapsed",gt==="collapsed"),B()}}),e.querySelector("#tlZoomInBtn").onclick=()=>A(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>A(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),D.ondblclick=()=>P();let j=null,K=0,ae=0;D.onmousedown=_=>{j=_.clientX,K=ze,ae=ot;let se=Se=>{if(j===null)return;let we=Math.max(1,D.clientWidth),Ee=Se.clientX-j,Me=ae-K,q=-(Ee/we)*Me,ee=K+q,O=ae+q;ee<o&&(ee=o,O=o+Me),O>r&&(O=r,ee=Math.max(o,r-Me)),ze=ee,ot=O,B()},X=()=>{j=null,window.removeEventListener("mousemove",se),window.removeEventListener("mouseup",X)};window.addEventListener("mousemove",se),window.addEventListener("mouseup",X)};let fe=(_,se)=>{if(se&&!_.ctrlKey&&!_.metaKey)return;_.preventDefault();let X=Q(),Se=X.width>0?Math.max(0,Math.min(1,(_.clientX-X.left)/X.width)):.5;A(_.deltaY>0?1.35:.74,Se)};if(D.addEventListener("wheel",_=>fe(_,!1),{passive:!1}),m.addEventListener("wheel",_=>fe(_,!0),{passive:!1}),S.onmousemove=_=>x(_.clientX,!0),Y.onmousemove=_=>x(_.clientX,!1),m.onmouseleave=()=>U(),N.onclick=_=>{let se=_.target.closest(".gantt-row");se&&se.dataset.taskId&&a.onSelectTask(Number(se.dataset.taskId))},Y.onscroll=()=>{hs=Y.scrollTop,t.tasks.length>fs&&h()},B(),Y.scrollTop=hs,t.tasks.length>fs&&hs>0&&h(),typeof ResizeObserver<"u"){let _=Math.floor(D.clientWidth);Mn=new ResizeObserver(()=>{let se=Math.floor(D.clientWidth);se>0&&Math.abs(se-_)>=6&&(_=se,B())}),Mn.observe(D)}}function Wa(e){Ta();let t=null,n=null,a=null,i="board",o=!1,r=new Set,l=new Set,c=null,v=!0,u="24h",g=new Map,w=0,m=!1,I,E="",S="",D=null,F=!1,H=!1,Y="",N="normal",p="",y={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},T=document.getElementById("mainContent"),d=document.getElementById("systemAlertBar"),$=document.getElementById("batchActionBar"),b=document.getElementById("repoPopover"),C=document.getElementById("queuePopover"),Q=document.getElementById("resourcePopover"),V=document.getElementById("toolsMenuPopover"),L=document.getElementById("filterPopover"),W=document.getElementById("repoBadge"),h=document.querySelector(".view-switch"),B=document.getElementById("queuePillBtn"),x=document.getElementById("resourcePillBtn"),U=document.getElementById("toolsMenuBtn"),A=document.getElementById("moreFilterBtn"),P=document.getElementById("refreshBtn"),J=document.getElementById("createBtn"),j=document.querySelector(".filterbar"),K=document.getElementById("filterTimePreset"),ae=document.getElementById("customTimeWrap"),fe=document.getElementById("filterCustomFrom"),_=document.getElementById("filterCustomTo"),se=document.getElementById("filterTerminalOnly"),X=document.getElementById("filterTagSelect"),Se=document.getElementById("filterIncludeChildTags"),we=document.getElementById("filterSearch"),Ee=document.getElementById("filterCountBadge"),Me=document.getElementById("clearFilterBtn"),q=document.getElementById("activeFilterCount"),ee=document.getElementById("archiveBoxBtn"),O=()=>{P.innerHTML=`${re("refresh",13)}<span>\u5237\u65B0</span>`,J.innerHTML=`${re("plus",13)}<span>\u65B0\u5EFA</span>`,V.querySelectorAll("[data-menu-icon]").forEach(M=>{let te=M.dataset.menuIcon;if(te){let ie=M.textContent||"";M.innerHTML=`${re(te,14)}<span>${s(ie)}</span>`}});let f={system:"monitor",light:"sun",dark:"moon"};V.querySelectorAll("[data-theme-pref]").forEach(M=>{let te=M.dataset.themePref,ie=M.textContent||"";M.innerHTML=`${re(f[te],12)}<span>${s(ie)}</span>`})},me=()=>{let f=wa(),M=ds();V.querySelectorAll("[data-theme-pref]").forEach(te=>{te.classList.toggle("active",te.dataset.themePref===f)}),U.title=`\u5916\u89C2\u4E3B\u9898\uFF08${cs(f,M)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};O(),me(),Ma(()=>{me(),i==="timeline"&&t&&n&&ge(t)&&de()}),V.querySelectorAll("[data-theme-pref]").forEach(f=>{f.onclick=()=>{let M=f.dataset.themePref,te=Sa(M);k(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${cs(M,te)}`)}}),Xs();let G=f=>{for(let M of[b,C,Q,V,L])M!==f&&M.classList.add("hidden")},R=()=>{pe(),o=!1,r.clear(),l.clear(),c=null,g.clear(),y.selectedTagId=null,y.search="",X.value="",we.value="",n=null,E="",S=""},ne=da(e,{onRepositoryChanged:async()=>{R(),await ve(!1,!0)},onUserConfigUpdated:async()=>{await ve(!1,!0)}}),pe=()=>{a=null,qs(),Pe("detailDrawer")};He({id:"detailDrawer",onClose:pe,hasUnsavedChanges:Vs,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),He({id:"attachModal",onClose:()=>Pe("attachModal"),hasUnsavedChanges:()=>{let f=document.getElementById("attachModal");if(!f||f.classList.contains("hidden"))return!1;let M=document.getElementById("inAttachSessionId").value.trim(),te=document.getElementById("inAttachTitle").value.trim(),ie=document.getElementById("inAttachDesc").value.trim();return!!(M||te||ie)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),He({id:"perfPlanModal",onClose:()=>Pe("perfPlanModal")}),He({id:"fastForwardModal",onClose:()=>Pe("fastForwardModal")});let ue=()=>{ne.open(t,"user")},xe=va(e,async()=>{await ve(!1,!0)},ue),je=Is(e,async f=>{f&&(l.clear(),c=null),await ve(!1,!0)},ue),Ae=ha(e,async()=>{await ve(!1,!0)}),Ve=ta(e,async()=>{await ve(!1,!0)},ue),Ze=Zs(e),ct=ea(e),ut=ya(e,(f,M)=>{ge(t)&&xe.openCreate(t,null,{title:f,description:M})}),ce=ua(e,{onOpenUpdateFeedSettings:()=>{ne.open(t,"user")},onReconnectingChange:(f,M)=>{H=f,Y=M||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let te=(t?.snapshot?.scheduledTasks||[]).filter(ie=>ie.hasOverlapWarning);Ne(te)},onStatusLoaded:f=>{let M=document.getElementById("menuUpdateMeta");if(M){let te=at(f.currentVersion);M.textContent=f.lastCheck?.hasUpdate?`${te} \xB7 \u6709\u65B0\u7248`:te}},onUpdateCompleted:async()=>{await ve(!1,!0)}}),Ce=ma(e,{onLifecycleModeChange:(f,M)=>{N=f,p=M||"";let te=(t?.snapshot?.scheduledTasks||[]).filter(ie=>ie.hasOverlapWarning);Ne(te)},onRestartCompleted:async()=>{await ve(!1,!0)}}),Fe=ca(e,async()=>{await ve(!1,!0)},f=>{vt(f,!1)},ue),qe={onSelectTask:f=>{vt(f,!1)},onUpdateRuntime:async(f,M,te,ie,ye)=>{try{await e.updateRuntime(f,M,te,ie,ye),ye&&k("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await ve(!1,!0)}catch(be){k(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${be.message}`)}},onProbeAntigravity:async()=>{try{let f=await e.probeAntigravity();return k(f.message||(f.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await ve(!1,!0),f}catch(f){return k(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${f.message}`),null}},onConnectAntigravity:async f=>{try{let M=await e.connectAntigravity(f);return k(M.message||(M.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),M.connected&&await ve(!1,!0),M}catch(M){return k(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${M.message}`),null}},onProbeAdapter:async f=>{try{let M=await e.probeAdapter(f),te=M.connected?`${f} \u8FDE\u63A5\u6B63\u5E38`:`${f} \u672A\u8FDE\u63A5`,ie=typeof M.syncedModelCount=="number"&&M.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${M.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return k(`${M.message||te}${ie}`),await ve(!1,!0),M}catch(M){return k(`\u68C0\u6D4B ${f} \u8FDE\u63A5\u5931\u8D25\uFF1A${M.message}`),null}},onRefreshAdapterModels:async f=>{try{let M=await e.refreshAdapterModels(f),te=M.models?.length??0;return k(`\u5DF2\u5237\u65B0 ${M.adapterName||f} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${te} \u4E2A\u6A21\u578B\uFF09`),await ve(!1,!0),M}catch(M){return k(`\u5237\u65B0 ${f} \u6A21\u578B\u5931\u8D25\uFF1A${M.message}`),null}},onApplyPerformancePreset:async f=>{try{let M=await e.applyPerformancePreset(f,!1);k(M.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${M.record.presetName}\u300D\uFF1A${M.record.summary}`:`\u9884\u8BBE\u300C${M.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${M.record.errorMessage||M.record.summary}`),await ve(!1,!0)}catch(M){k(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${M.message}`)}},onOpenPerformancePlanModal:()=>{G(),Ye()},onOpenTestProfilerModal:()=>{G(),ge(t)&&ut.open(t)},onShowToast:f=>{k(f)}},tt={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async f=>{let M=await e.setPerformancePlanEnabled(f);return await ve(!0,!0),M},onSavePreset:async f=>{let M=await e.savePerformancePreset(f);return await ve(!0,!0),M.snapshot},onDeletePreset:async f=>{let M=await e.deletePerformancePreset(f);return await ve(!0,!0),M},onApplyPreset:async(f,M)=>{let te=await e.applyPerformancePreset(f,M);return await ve(!0,!0),te},onSaveRule:async f=>{let M=await e.savePerformanceRule(f);return await ve(!0,!0),M.snapshot},onDeleteRule:async f=>{let M=await e.deletePerformanceRule(f);return await ve(!0,!0),M},onToggleRule:async(f,M)=>{let te=await e.togglePerformanceRule(f,M);return await ve(!0,!0),te.snapshot},onApplyTemplate:async f=>{let M=await e.applyPerformanceTemplate(f);return await ve(!0,!0),M},onConfirm:(f,M,te="\u786E\u5B9A",ie=!1)=>Je(M,f,te,ie),onShowToast:f=>k(f)};async function Ye(){Le("perfPlanModal"),t?.performancePlan&&it(t.performancePlan,tt);try{let f=await e.getPerformancePlans();it(f,tt)}catch(f){k(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${f.message}`)}}function dt(){if(!t||!t.snapshot){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let f=document.getElementById("fastForwardTargetHint");f&&(f.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Le("fastForwardModal")}async function le(){if(!ge(t)){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?de():(o=!0,await ve(!1,!0)),window.requestAnimationFrame(()=>{Ca(T,"archived")})}function Z(f){let M=f.snapshot?(()=>{let{generatedAtUtc:te,...ie}=f.snapshot;return ie})():null;return JSON.stringify({hasActiveRepository:f.hasActiveRepository!==!1&&!!f.snapshot,activeRepositoryId:f.activeRepositoryId??null,repositories:f.repositories??[],userConfig:f.userConfig??null,snapshot:M,adapters:f.adapters,modelsByAdapter:f.modelsByAdapter,connectedWaiterTaskIds:f.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:f.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:f.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:f.pendingMergeRetryTaskIds,testQueue:f.testQueue,mergeQueue:f.mergeQueue,performancePlan:f.performancePlan})}function he(f,M){if(t){k(`${f}\uFF1A${M}`);return}Sn(T),T.className="tree-page",T.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(f)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(M)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let te=document.getElementById("retryBootBtn");te&&(te.onclick=()=>{ve(!1,!0)})}function ge(f){return!!(f&&f.hasActiveRepository!==!1&&f.snapshot)}function We(){if(!t)return;let f=t.repositories||[],M=document.getElementById("menuRepoMgrMeta");M&&(M.textContent=f.length>0?`${f.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let te=document.getElementById("menuPerfPlanMeta");if(te){let De=t.performancePlan;De?De.enabled?De.nextTrigger?te.textContent=`\u4E0B\u6B21 ${De.nextTrigger.displayText}`:te.textContent=De.presets.length>0?`${De.presets.length} \u9884\u8BBE`:"":te.textContent="\u5DF2\u505C\u7528":te.textContent=""}if(!ge(t)){W.textContent=f.length>0?`\u9009\u62E9\u4ED3\u5E93 (${f.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",h.classList.add("hidden"),j.classList.add("hidden"),H||N!=="normal"?Ne([]):d.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let De=(t.adapters||[]).filter(Kn=>Kn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${De}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",B.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),ee.textContent="\u5DF2\u5F52\u6863 (0)",ee.classList.add("hidden"),Q.classList.contains("hidden")||Nn(Q,t,qe),b.classList.contains("hidden")||Un(b,t,z);return}h.classList.remove("hidden"),j.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ie,testQueue:ye,mergeQueue:be}=t;W.textContent=`${ie.repositoryName} \xB7 ${ie.baseBranch} \u25BE`;let _e=Math.max(1,ie.totalLogicalProcessors??16),et=ie.testMaxCpuCores??0,rt=et>0&&et<_e?`${et}\u6838`:"\u6EE1\u6838",St=document.getElementById("slotLiveDot");St.className=ie.dispatchPaused?"live-dot is-warn":ie.activeSlotCount>0?"live-dot is-run":"live-dot";let ft=t.performancePlan?.currentMaxCpuPerformancePercent,Et=ft!=null&&ft<100?` \xB7 CPU ${ft}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${ie.activeSlotCount}/${ie.maxConcurrency} \xB7 ${rt}${Et}`;let yt=t.performancePlan?.recentEvents?.[0];F?yt&&yt.eventId!==D&&(D=yt.eventId,yt.triggerSource==="schedule"&&k(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${yt.presetName}\u300D\uFF1A${yt.summary}`)):(F=!0,D=yt?.eventId||null);let Ct=be?.active,Re=be?.queued?.length??0,Ut=ye?.running||[],Dt=ye?.queued?.length??0,ke=document.getElementById("queueLiveDot"),Ke=document.getElementById("queuePillText");if(B.classList.remove("is-active","is-test-running","is-warn"),Ct){B.classList.add("is-active"),ke.className="live-dot is-merge";let De=Re+Dt;Ke.textContent=`\u5408\u5165 #${Ct.taskId} ${Ct.stageLabel}${De>0?` (+${De})`:""}`}else if(Ut.length>0){B.classList.add("is-test-running"),ke.className="live-dot is-test";let De=Ut[0],Kn=(De.totalStepCount||0)>0?` ${Math.min(De.currentStepIndex||(De.completedStepCount||0)+1,De.totalStepCount)}/${De.totalStepCount}`:"",qa=De.estimatedRemainingMs?` ~${Ue(De.estimatedRemainingMs)}`:"",bs=Math.max(0,Ut.length-1)+Dt+Re;Ke.textContent=`\u6D4B\u8BD5 #${De.taskId}${Kn}${qa}${bs>0?` (+${bs})`:""}`}else Re>0||Dt>0?(B.classList.add("is-warn"),ke.className="live-dot is-warn",Ke.textContent=`\u961F\u5217\u7B49\u5F85 ${Re+Dt}`):(ke.className="live-dot",Ke.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let ht=document.getElementById("pauseDispatchBtn");ht.innerHTML=ie.dispatchPaused?`${re("play",12)}<span>\u6062\u590D</span>`:`${re("pause",12)}<span>\u6682\u505C</span>`,ht.className=ie.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let qt=ie.scheduledTasks||[],dn=qt.filter(De=>De.hasOverlapWarning),vs=qt.filter(De=>De.enabled).length;document.getElementById("menuScheduleMeta").textContent=dn.length>0?`\u26A0 ${dn.length} \u544A\u8B66`:vs>0?`${vs} \u542F\u7528`:"";let _n=document.getElementById("toolsAlertBadge");dn.length>0?(_n.textContent=String(dn.length),_n.classList.remove("hidden")):_n.classList.add("hidden");let Fa=ie.archivedTaskCount??0;ee.textContent=`\u5DF2\u5F52\u6863 (${Fa})`,ee.classList.toggle("hidden",i!=="board");let Na=$t(ie.tags||[]),Oa=y.selectedTagId!==null?String(y.selectedTagId):"";X.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Na.map(De=>`<option value="${De.tag.id}">${"\u3000".repeat(De.depth)}${s(De.tag.name)}</option>`)].join(""),X.value=Oa;let Vt=0;y.timePreset!=="all"&&Vt++,y.filterTerminalOnly||Vt++,y.includeChildTags||Vt++,q.textContent=String(Vt),q.classList.toggle("hidden",Vt===0);let Ua=Vt>0||!!y.search.trim()||y.selectedTagId!==null;Me.classList.toggle("hidden",!Ua);let zn=ie.activeTotalTaskCount??ie.tasks.filter(De=>!De.isArchived).length,ys=ie.tasks.filter(De=>!De.isArchived).length;Ee.textContent=ys===zn?`\u6D3B\u8DC3 ${zn} \u6761`:`\u663E\u793A ${ys} / ${zn} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Ne(dn),Ie(),C.classList.contains("hidden")||as(C,t,qe),Q.classList.contains("hidden")||Nn(Q,t,qe),b.classList.contains("hidden")||Un(b,t,z)}function Ne(f){if(H){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${re("refresh",12)}<span>${s(Y||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let be=d.querySelector("#alertOpenUpdateModalBtn");be&&(be.onclick=()=>ce.open());return}if(N==="restarting"){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${re("refresh",12)}<span>${s(p||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let be=d.querySelector("#alertOpenSystemModalBtn");be&&(be.onclick=()=>Ce.open());return}if(N==="stopped"){d.classList.remove("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${re("power",12)}<span>${s(p||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let be=d.querySelector("#alertOpenSystemModalBtn");be&&(be.onclick=()=>Ce.open());let _e=d.querySelector("#alertReconnectSystemBtn");_e&&(_e.onclick=()=>{Ce.reconnect()});return}if(d.classList.remove("is-reconnecting"),!t||!ge(t)){d.classList.add("hidden"),d.innerHTML="";return}let{snapshot:M}=t,te=[];M.mergeLockTaskId&&te.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${M.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${re("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${M.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let be of f)te.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${be.lastTaskId||0}" title="${s(be.overlapWarningMessage||"")}">
          ${re("alert",12)}<span>\u5B9A\u65F6\u300C${s(be.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${be.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let ie=M.staleSessionTaskIds||[];if(ie.length>0&&te.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ie[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${re("alert",12)}<span>${ie.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ie.slice(0,3).join(", #")}${ie.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),te.length===0){d.classList.add("hidden"),d.innerHTML="";return}d.classList.remove("hidden"),d.innerHTML=`
      <div class="alert-strip-items">${te.join("")}</div>
      ${f.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,d.querySelectorAll("[data-alert-unlock-lock]").forEach(be=>{be.onclick=()=>{let _e=Number(be.dataset.alertUnlockLock);(async()=>await Je(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${_e} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&qe.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),d.querySelectorAll("[data-alert-schedule-task]").forEach(be=>{be.onclick=()=>{let _e=Number(be.dataset.alertScheduleTask);_e>0?vt(_e,!1):t&&Fe.open(t)}}),d.querySelectorAll("[data-alert-jump-task]").forEach(be=>{be.onclick=()=>{vt(Number(be.dataset.alertJumpTask),!1)}});let ye=d.querySelector("#alertOpenScheduleBtn");ye&&(ye.onclick=()=>{t&&Fe.open(t)})}function Ie(){if(!t||!ge(t)||i!=="board"){$.classList.add("hidden"),$.innerHTML="";return}let f=t.snapshot.tasks||[],M=new Map(f.map(ke=>[ke.id,ke]));for(let ke of[...l])M.has(ke)||l.delete(ke);if(l.size===0){$.classList.add("hidden"),$.innerHTML="";return}let te=[...l].map(ke=>M.get(ke)).filter(ke=>!!ke),ie=te.filter(ke=>ke.status!=="Done"&&ke.status!=="Cancelled"),ye=te.filter(ke=>!ke.isArchived&&ke.status==="Draft"),be=te.filter(ke=>!ke.isArchived&&(ke.status==="Failed"||ke.status==="Cancelled")),_e=te.filter(ke=>!ke.isArchived),et=te.filter(ke=>!!ke.isArchived),rt=te.filter(ke=>!ke.isArchived&&ke.status!=="Done"&&ke.status!=="Cancelled"),St=f.filter(ke=>!ke.isArchived&&["Draft","Blocked","Queued"].includes(ke.status));$.classList.remove("hidden"),$.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${te.length}</strong> \u6761\u5DE5\u5355</span>
        ${St.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${St.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${f.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ie.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${re("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${ie.length>0?` (${ie.length})`:""}</span></button>
        ${ye.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${re("play",12)}<span>\u53D1\u5E03 (${ye.length})</span></button>`:""}
        ${be.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${re("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${be.length})</span></button>`:""}
        ${_e.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${re("archive",12)}<span>\u5F52\u6863 (${_e.length})</span></button>`:""}
        ${et.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${re("archive-restore",12)}<span>\u6062\u590D (${et.length})</span></button>`:""}
        ${rt.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${re("x",12)}<span>\u64A4\u9500 (${rt.length})</span></button>`:""}
      </div>
    `;let ft=$.querySelector("#batchSelectNotStartedBtn");ft&&(ft.onclick=()=>{l.clear();for(let ke of St)l.add(ke.id);de()}),$.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let ke of f)l.add(ke.id);de()},$.querySelector("#batchClearSelectionBtn").onclick=()=>{l.clear(),c=null,de()};let Et=$.querySelector("#batchOpenEditBtn");Et&&(Et.onclick=()=>{t&&te.length>0&&je.open(t,te)});let yt=$.querySelector("#batchPublishBtn");yt&&(yt.onclick=()=>{(async()=>{try{let ke=await e.batchUpdateTasks({taskIds:ye.map(Ke=>Ke.id),publishDrafts:!0});k(ke.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${ke.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),l.clear(),await ve(!1,!0)}catch(ke){k(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${ke.message}`)}})()});let Ct=$.querySelector("#batchRetryBtn");Ct&&(Ct.onclick=()=>{(async()=>{let ke=0,Ke=0;for(let ht of be)try{await e.retryTask(ht.id),ke++}catch{Ke++}k(Ke===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${ke} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${ke} \u6761\u5DE5\u5355\uFF0C${Ke} \u6761\u5931\u8D25`),l.clear(),await ve(!1,!0)})()});let Re=$.querySelector("#batchArchiveBtn");Re&&(Re.onclick=()=>{(async()=>{if(await Je(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${_e.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ke=_e.map(qt=>qt.id),ht=await e.archiveTasksBatch(Ke,!0);a!==null&&Ke.includes(a)&&pe(),k(ht.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ke.length} \u6761\u5DE5\u5355`),l.clear(),await ve(!1,!0)}catch(Ke){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ke.message}`)}})()});let Ut=$.querySelector("#batchUnarchiveBtn");Ut&&(Ut.onclick=()=>{(async()=>{try{let ke=et.map(ht=>ht.id),Ke=await e.archiveTasksBatch(ke,!1);k(Ke.message||`\u5DF2\u6279\u91CF\u6062\u590D ${ke.length} \u6761\u5DE5\u5355`),l.clear(),await ve(!1,!0)}catch(ke){k(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${ke.message}`)}})()});let Dt=$.querySelector("#batchCancelBtn");Dt&&(Dt.onclick=()=>{(async()=>{if(!await Je(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${rt.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ke=0,ht=0;for(let qt of rt)try{await e.cancelTask(qt.id,"KeepDependentsBlocked",!1),Ke++}catch{ht++}k(ht===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ke} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ke} \u6761\u5DE5\u5355\uFF0C${ht} \u6761\u5931\u8D25`),l.clear(),await ve(!1,!0)})()})}function de(){if(t){if(We(),!ge(t)){$.classList.add("hidden"),Sn(T),la(T,t,e,{onRepositoryChanged:async()=>{R(),await ve(!1,!0)},onUserConfigUpdated:async()=>{await ve(!1,!0)}});return}i==="board"?La(T,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:l},{onSelectTask:f=>{vt(f,!1)},onToggleTaskSelection:(f,M,te,ie)=>{if(te&&c!==null&&ie.length>0){let ye=ie.indexOf(c),be=ie.indexOf(f);if(ye>=0&&be>=0){let _e=Math.min(ye,be),et=Math.max(ye,be);for(let rt=_e;rt<=et;rt++)M?l.add(ie[rt]):l.delete(ie[rt])}else M?l.add(f):l.delete(f)}else M?l.add(f):l.delete(f);c=f,de()},onToggleSectionSelection:(f,M)=>{for(let te of f)M?l.add(te):l.delete(te);de()},onOpenTaskFolder:f=>{(async()=>{try{let M=await e.openTaskStorageFolder(f);k(M.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${f} \u6587\u4EF6\u7A7A\u95F4`)}catch(M){k(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${M.message}`)}})()},onForceWake:f=>{(async()=>{try{await e.forceWake(f,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),k(`\u5DE5\u5355 #${f} \u5DF2\u5F3A\u5236\u5524\u9192`),await ve(!1,!0)}catch(M){k(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${M.message}`)}})()},onApprovePlan:f=>{(async()=>{try{await e.approvePlan(f,!0),k(`\u5DE5\u5355 #${f} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await ve(!1,!0)}catch(M){k(`\u6279\u51C6\u5931\u8D25\uFF1A${M.message}`)}})()},onRetryTask:f=>{(async()=>{try{await e.retryTask(f),k(`\u5DE5\u5355 #${f} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await ve(!1,!0)}catch(M){k(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${M.message}`)}})()},onStartTaskNow:f=>{(async()=>{try{await e.startTaskNow(f),k(`\u5DE5\u5355 #${f} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await ve(!1,!0)}catch(M){k(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${M.message}`)}})()},onArchiveTask:(f,M)=>{(async()=>{try{let te=await e.archiveTask(f,M);k(te.message||(M?`\u5DE5\u5355 #${f} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${f} \u5DF2\u53D6\u6D88\u5F52\u6863`)),M&&a===f&&pe(),await ve(!1,!0)}catch(te){k(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()},onBulkArchiveDone:f=>{f.length&&(async()=>{k(`\u6B63\u5728\u5F52\u6863 ${f.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let M=await e.archiveTasksBatch(f,!0);a!==null&&f.includes(a)&&pe(),k(M.message||`\u5DF2\u5F52\u6863 ${M.archivedTaskCount??f.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await ve(!1,!0)}catch(M){k(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${M.message}`)}})()},onToggleTreeNode:f=>{r.has(f)?r.delete(f):r.add(f),de()},onSetTreeCollapsedAll:(f,M)=>{for(let te of f)M?r.add(te):r.delete(te);de()},onToggleArchivedSection:()=>{o=!o,ve(!1,!0)}}):(Sn(T),n?Da(T,n,t.snapshot.tags||[],{onSelectTask:f=>{vt(f,!1)},includeArchived:v,onToggleIncludeArchived:()=>{v=!v,ve(!1,!0)},rangePreset:y.timePreset!=="all"?y.timePreset==="custom"?"custom":y.timePreset:u,onChangeRangePreset:f=>{u=f,y.timePreset!=="all"&&(y.timePreset="all",K.value="all",ae.classList.add("hidden")),ve(!1,!0)}}):(T.className="tree-page",T.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),on(),xe.refresh(t),je.refresh(t),Ae.refresh(t),Ve.refresh(t),Fe.refresh(t)}}function $e(f,M){if(g.delete(f),g.set(f,M),g.size>40){let te=g.keys().next().value;te!==void 0&&g.delete(te)}}function Be(f){let M=t?.snapshot;if(!M)return null;let te=M.tasks||[],ie=te.find(Re=>Re.id===f);if(!ie)return null;let ye=new Map(te.map(Re=>[Re.id,Re])),be=new Map((M.tags||[]).map(Re=>[Re.id,Re])),_e=ie.parentTaskId?ye.get(ie.parentTaskId)??null:null,et=te.filter(Re=>Re.parentTaskId===f),rt=te.filter(Re=>(Re.dependencyIds||[]).includes(f)),St=(ie.dependencyIds||[]).map(Re=>ye.get(Re)).filter(Re=>!!Re).map(Re=>({taskId:Re.id,title:Re.title,status:Re.status,mergedCommitHash:Re.mergedCommitHash??null})),ft=(ie.tagIds||[]).map(Re=>be.get(Re)).filter(Re=>!!Re),Et=t?.testQueue,Ct=[...Et?.running||[],...Et?.queued||[],...Et?.recentCompleted||[]].find(Re=>Re.taskId===f)??null;return{detail:{task:ie,parentTask:_e,subtasks:et,subtaskProgress:M.subtaskProgressByTaskId?.[String(f)]??null,tags:ft,prerequisites:St,dependents:rt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:M.unreadMessageCounts?.[String(f)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(f),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(f),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(f),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(f),isStaleSession:(M.staleSessionTaskIds||[]).includes(f),sessionActivity:M.sessionActivities?.[String(f)]??null,latestTestRun:Ct}}function pt(f){let M=new Map((t?.snapshot.tasks||[]).map(ye=>[ye.id,ye])),te=t?.mergeQueue?.active??null,ie=t?.mergeQueue?.queued?.find(ye=>ye.taskId===f.detail.task.id);js(f,e,{onRefresh:()=>ve(!0,!0),onSelectTask:ye=>{vt(ye,!1)},onEditTask:(ye,be)=>{t&&xe.openEdit(t,ye,be)},onCreateSubtask:ye=>{t&&xe.openCreate(t,ye)},onOpenDocument:ye=>{Ze.openDocument(ye)},onOpenTaskLogs:ye=>{ct.openLiveLogs(ye)},onOpenTestLogFile:ye=>{let be=ye.startsWith("run-")?`${ye}.log`:`run-${ye}.log`;ct.openLogFile("test",be)},onCloseDrawer:pe},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:M,activeMerge:te,mergeQueueEntry:ie}),on()}async function vt(f,M){if(M){let ie=document.getElementById("detailDrawer");if(!ie||ie.classList.contains("hidden"))return}let te=++w;if(a=f,!M){let ie=g.get(f),ye=ie??Be(f);if(ye&&(pt(ye),!ie)){let be=document.getElementById("detailSlotEvents");be&&(be.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let ie=await e.getTask(f);if(te!==w||a!==f)return;$e(f,ie),pt(ie)}catch(ie){if(H||N!=="normal")return;!M&&te===w&&a===f&&k(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${ie.message}`)}}async function ve(f=!1,M=!1){if(!m&&!(f&&N==="stopped")){m=!0;try{let te=Zn(y,o),ie=await e.getSnapshot(te),ye=Z(ie),be=M||!t||ye!==E;t=ie,E=ye;let _e=!1;if(i==="timeline"&&ge(t)){let et=y.timePreset==="all"?{...y,timePreset:u}:y,rt=Zn(et,v),St=await e.getTimeline(rt),ft=JSON.stringify(St);_e=M||!n||ft!==S,n=St,S=ft}be||_e?de():We(),a!==null&&ge(t)&&await vt(a,!0)}catch(te){if(H||N!=="normal")return;let ie=te.message||String(te);t?f||k(`\u5237\u65B0\u5931\u8D25\uFF1A${ie}`):he("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ie)}finally{m=!1}}}let Ht=(f,M,te,ie="auto")=>{let ye=f.classList.contains("hidden");if(G(f),!ye){f.classList.add("hidden");return}te&&te(),f.classList.remove("hidden"),aa(f,M,ie)},z={onSwitchRepo:async f=>{try{let M=await e.switchRepository(f);k(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${M.repository.name}`),R(),await ve(!1,!0)}catch(M){k(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${M.message}`)}},onOpenManager:f=>{ne.open(t,f)}};W.onclick=f=>{f.stopPropagation(),Ht(b,W,()=>{t&&Un(b,t,z)},"left")},B.onclick=f=>{if(f.stopPropagation(),!ge(t)){ne.open(t,"repos");return}Ht(C,B,()=>{t&&as(C,t,qe)},"right")},x.onclick=f=>{f.stopPropagation(),Ht(Q,x,()=>{t&&Nn(Q,t,qe)},"right")},U.onclick=f=>{f.stopPropagation(),Ht(V,U,void 0,"right")},A.onclick=f=>{f.stopPropagation(),Ht(L,A,void 0,"left")},window.addEventListener("resize",()=>G()),document.addEventListener("click",f=>{let M=f.target;!b.contains(M)&&!C.contains(M)&&!Q.contains(M)&&!V.contains(M)&&!L.contains(M)&&G()}),P.onclick=()=>{ve(!1,!0)},J.onclick=()=>{G(),ge(t)&&xe.openCreate(t,null)},ee.onclick=()=>{G(),le()},document.getElementById("menuRepoMgrBtn").onclick=()=>{G(),ne.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{G(),Ye()},document.getElementById("menuTestProfilerBtn").onclick=()=>{G(),ge(t)?ut.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{G(),dt()},document.getElementById("menuScheduleBtn").onclick=()=>{G(),ge(t)?Fe.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{G(),ge(t)?Ae.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{G(),ge(t)?Ve.open(t):k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{G(),ct.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{G(),ce.open()},document.getElementById("menuSystemBtn").onclick=()=>{G(),Ce.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(G(),!ge(t)){k("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Le("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Pe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Pe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Pe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Pe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Pe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let f=document.getElementById("confirmFastForwardBtn"),M=document.getElementById("fastForwardCleanUntracked").checked;f.disabled=!0,f.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(M).then(te=>(Pe("fastForwardModal"),k(te.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),ve(!1,!0))).catch(te=>{k(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${te.message}`)}).finally(()=>{f.disabled=!1,f.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Pn("detailDrawer","button")};let Xe=f=>{i!==f&&(i=f,de(),f==="timeline"&&ve(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Xe("board"),document.getElementById("viewTimelineBtn").onclick=()=>Xe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let f=!t.snapshot.dispatchPaused;qe.onUpdateRuntime(f).then(()=>{k(f?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},K.onchange=()=>{y.timePreset=K.value,ae.classList.toggle("hidden",y.timePreset!=="custom"),ve(!1,!0)},fe.onchange=()=>{y.customFrom=fe.value,ve(!1,!0)},_.onchange=()=>{y.customTo=_.value,ve(!1,!0)},se.onchange=()=>{y.filterTerminalOnly=se.checked,ve(!1,!0)},X.onchange=()=>{y.selectedTagId=X.value?Number(X.value):null,ve(!1,!0)},Se.onchange=()=>{y.includeChildTags=Se.checked,ve(!1,!0)},we.oninput=()=>{y.search=we.value,window.clearTimeout(I),I=window.setTimeout(()=>{ve(!0,!0)},250)},Me.onclick=()=>{y.timePreset="all",y.customFrom="",y.customTo="",y.filterTerminalOnly=!0,y.search="",y.selectedTagId=null,y.includeChildTags=!0,K.value="all",ae.classList.add("hidden"),fe.value="",_.value="",se.checked=!0,X.value="",Se.checked=!0,we.value="",ve(!1,!0)},document.getElementById("attachForm").addEventListener("submit",f=>{f.preventDefault(),(async()=>{try{let M=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Pe("attachModal"),k(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${M.id}`),await ve(!1,!0)}catch(M){k(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${M.message}`)}})()}),window.addEventListener("keydown",f=>{if(f.key==="Escape"){G(),Gn()===null&&l.size>0&&(l.clear(),c=null,de());return}if(Gn()!==null)return;let M=f.target?.tagName;M==="INPUT"||M==="TEXTAREA"||M==="SELECT"||f.ctrlKey||f.metaKey||f.altKey||(f.key==="/"?(f.preventDefault(),we.focus(),we.select()):f.key==="1"?Xe("board"):f.key==="2"&&Xe("timeline"))}),window.addEventListener("error",f=>{he("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",f.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",f=>{if(H||N!=="normal")return;let M=f.reason instanceof Error?f.reason.message:String(f.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");he("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",M)}),(async()=>{try{await e.connect(f=>{t=f,E=Z(f),de()},()=>{ve(!0,!1)},f=>{let M=document.getElementById("bootSubText");M&&!t&&(M.textContent=f)}),t||await ve(!1,!0),ce.loadInitialStatus()}catch(f){he("\u8FDE\u63A5 AgentBoard \u5931\u8D25",f.message||String(f))}})()}function Tt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function oe(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var jn=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return oe(`/api/board${Tt(t)}`)}listArchivedTasks(t){return oe(`/api/tasks/archived${Tt(t)}`)}getTask(t){return oe(`/api/tasks/${t}`)}createTask(t){return oe("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return oe(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return oe("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return oe("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return oe(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return oe(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return oe(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return oe(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return oe(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return oe(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return oe(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return oe(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return oe(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return oe(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return oe("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return oe(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return oe(`/api/workflows${Tt(t)}`)}getWorkflow(t){return oe(`/api/workflows/item${Tt({ref:t})}`)}validateWorkflow(t){return oe("/api/workflows/validate",{method:"POST",body:JSON.stringify({workflowId:t})})}getWorkflowRun(t){return oe(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return oe(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return oe(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return oe(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return oe(`/api/analytics/timeline${Tt(t)}`)}inspectCommits(t){return oe(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return oe(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return oe(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return oe(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return oe(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return oe(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return oe(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return oe(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return oe(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return oe(`/api/logs${Tt(t)}`)}listLogFiles(t="all"){return oe(`/api/logs/files${Tt({kind:t})}`)}readLogFileTail(t,n,a=400){return oe(`/api/logs/files/content${Tt({kind:t,file:n,tailLines:a})}`)}createTag(t){return oe("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return oe(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return oe(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return oe("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return oe("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return oe(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return oe("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return oe("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return oe("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return oe("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return oe("/api/performance-plans")}setPerformancePlanEnabled(t){return oe("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return oe("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return oe(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return oe(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return oe("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return oe(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return oe(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return oe("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return oe("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return oe(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return oe(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return oe(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return oe(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return oe(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return oe("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return oe("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return oe(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return oe(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return oe("/api/repos")}addOrCreateRepository(t){return oe("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return oe(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return oe(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return oe(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return oe("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return oe(`/api/fs/browse${Tt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return oe("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return oe("/api/update/status")}checkForUpdates(){return oe("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return oe("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return oe("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return oe("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return oe("/api/system/status")}restartSystem(){return oe("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return oe("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return oe(`/api/tests/profiler${Tt({top:t,recentRuns:n})}`)}previewSmartTest(t){return oe(`/api/tests/smart-config/preview${Tt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return oe("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Wa(new jn);})();
