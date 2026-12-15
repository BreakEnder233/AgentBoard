(()=>{var Sa={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function se(e,t=14,n=""){let a=Sa[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var Ma=1e3,xa=10,fn=new Map,Qe=[],Yt=new Map,ss=!1;function Hn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function as(){Qe.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ma+t*xa))})}function Pa(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function os(){ss||(ss=!0,window.addEventListener("keydown",e=>{if(Qe.length===0)return;let t=Qe[Qe.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Qe.pop();return}if(e.key==="Escape"){if(fn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),hn(t.id,"escape");return}if(e.key==="Tab"){let a=Hn(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Pe(e){os(),fn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;Yt.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{Yt.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=Yt.get(e.id)===!0;Yt.set(e.id,!1),a&&n.target===t&&hn(e.id,"backdrop")}))}function we(e,t){os(),fn.has(e)||Pe({id:e});let n=document.getElementById(e);if(!n)return;let a=Qe.findIndex(r=>r.id===e),i=null;if(a>=0)i=Qe[a].openerEl,Qe.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Qe.push({id:e,openerEl:i}),as(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Hn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ke(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Yt.delete(e);let n=Qe.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=Qe[n].openerEl,Qe.splice(n,1)),as(),a&&a.isConnected&&Qe.length===0)a.focus();else if(Qe.length>0){let i=document.getElementById(Qe[Qe.length-1].id);i&&!i.contains(document.activeElement)&&Hn(i)[0]?.focus()}}function hn(e,t="button"){let n=fn.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Pa(a),y(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||ke(e)):ke(e),!0)}function mt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Dn(){for(let e=Qe.length-1;e>=0;e--){let t=Qe[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function qe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var We={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},qt={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ls={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function yt(e){return e?e.slice(0,10):""}function Re(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function vn(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Fn(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function Ke(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Fe(e){return e==null||!Number.isFinite(e)?"":Ke(Math.max(0,e)/1e3)}function yn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ke(t)}`}var rs=4500,Ea=1e4;function Ba(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function y(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Ba(e),i=t?.durationMs??(a?Ea:rs);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??rs)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let l=a?`<span class="toast-icon toast-icon-err">${se("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${se("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${se("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function gt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){y(e);return}navigator.clipboard.writeText(e).then(()=>y(`${t}\uFF1A${e}`)).catch(()=>y(e))}function ft(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(l)||[];c.push(r),t.set(l,c)}for(let r of t.values())r.sort((l,c)=>l.sortOrder-c.sortOrder||l.id-c.id);let a=[],i=new Set,o=(r,l,c)=>{let k=t.get(r)||[];for(let p of k){if(i.has(p.id))continue;i.add(p.id);let h=c?`${c} / ${p.name}`:p.name;a.push({tag:p,depth:l,fullPath:h}),o(p.id,l+1,h)}};return o(null,0,""),a}function Nn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Xt=null,is=!1;function Ve(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),k=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!l||!c||!k?Promise.resolve(!1):(Xt&&Xt(!1),is||(is=!0,Pe({id:"confirmModal",onClose:()=>{Xt?.(!1)}})),o.textContent=t,r.textContent=e,l.textContent=n,l.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(p=>{let h=!1,P=g=>{h||(h=!0,Xt=null,l.onclick=null,c.onclick=null,k.onclick=null,ke("confirmModal"),p(g))};Xt=P,l.onclick=()=>P(!0),c.onclick=()=>P(!1),k.onclick=()=>P(!1),we("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function en(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}var jt=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function nn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function tn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=qe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(p=>p.name.toLowerCase()===o.toLowerCase()),l=a?.model?.trim()||t,k=(e?.modelsByAdapter?.[o]||[]).find(p=>p.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:l,modelDisplayName:k?.displayName||l}}function Vt(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=nn(o),l=jt.map(k=>{let p=tn(t,k.key),h=p.isConfigured&&p.adapterName.toLowerCase()===i&&p.model.toLowerCase()===o,P=r===k.key&&(i==="auto"||i===""||!p.isConfigured),g=h||P,L=p.isConfigured?`${p.adapterDisplayName} \xB7 ${p.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",U=p.isConfigured?`${k.label} \u6863\u4F4D \u2192 ${p.adapterDisplayName} (${p.adapterName}) / ${p.modelDisplayName} (${p.model})`:`${k.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${k.badgeClass}${g?" is-active":""}${p.isConfigured?"":" is-unconfigured"}" data-tier-key="${k.key}" title="${s(U)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(k.label)}</span>
          ${g?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(L)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${se("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(k=>{k.onclick=()=>{let p=k.dataset.tierKey,h=tn(t,p);a.onSelectTier(p,h)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var Ia={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function Ca(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function La(e){return Ia[e]||e||"\u6A21\u578B"}var Wt=null;function rt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,c=t.allowCustom!==!1,k=!!t.allowSaveCustom,p=t.placeholder||"\u9009\u62E9\u6A21\u578B...",h=!1,P=!1,g=!1,L=!1,U="",M=-1,W=null;e.classList.add("ms-host");let V=()=>a&&a!=="auto"&&a!=="tier"?a:qe(n),H=()=>{let I=V();return n?.adapters?.find(z=>z.name.toLowerCase()===I.toLowerCase())||null},X=()=>{let I=V();if(!n?.modelsByAdapter)return[];let z=n.modelsByAdapter[I];if(z)return z;let _=Object.keys(n.modelsByAdapter).find(R=>R.toLowerCase()===I.toLowerCase());return _?n.modelsByAdapter[_]:[]},O=()=>{let I=[],z=new Set;if(l)for(let R of jt){let Z=tn(n,R.key),j=Z.isConfigured?`\u2192 ${Z.adapterDisplayName} / ${Z.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${Z.adapterDisplayName})`;I.push({group:"tier",value:R.key,displayName:`${R.label} \u6863\u4F4D`,subtitle:R.key,description:`${R.shortDesc} ${j}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:R.key}),z.add(R.key.toLowerCase())}let _=X();for(let R of _){let Z=R.modelId.toLowerCase();l&&z.has(Z)||(z.add(Z),I.push({group:Ca(R),value:R.modelId,displayName:R.displayName||R.modelId,subtitle:R.displayName&&R.displayName!==R.modelId?R.modelId:"",description:R.description||"",sourceLabel:La(R.source)}))}return I},v=I=>{if(!I)return null;let z=O(),_=z.find(R=>R.value.toLowerCase()===I.toLowerCase());if(_)return _;if(l){let R=nn(I);if(R)return z.find(Z=>Z.group==="tier"&&Z.value===R)||null}return null},u=I=>I?v(I)!==null:o,w=()=>{t.onChange?.(i,{isCustom:h||!!i&&!u(i),saveCustom:P})},d=()=>{L&&(L=!1,U="",M=-1,W&&(W.remove(),W=null),document.removeEventListener("mousedown",$,!0),document.removeEventListener("keydown",b,!0),window.removeEventListener("resize",C),Wt===d&&(Wt=null),A())},$=I=>{let z=I.target;z&&(e.contains(z)||W?.contains(z)||d())},b=I=>{L&&I.key==="Escape"&&(I.preventDefault(),I.stopPropagation(),d())},C=()=>{if(!W)return;let I=e.querySelector(".ms-trigger");if(!I)return;let z=I.getBoundingClientRect(),_=Math.max(z.width,280),R=Math.min(_,window.innerWidth-20),Z=Math.max(10,Math.min(z.left,window.innerWidth-R-10)),j=window.innerHeight-z.bottom-12,Q=z.top-12,ae=j<220&&Q>j,F=Math.max(160,Math.min(340,ae?Q:j));W.style.width=`${R}px`,W.style.left=`${Z}px`,ae?(W.style.top="auto",W.style.bottom=`${window.innerHeight-z.top+4}px`):(W.style.bottom="auto",W.style.top=`${z.bottom+4}px`);let N=W.querySelector(".ms-list");N&&(N.style.maxHeight=`${Math.max(120,F-92)}px`)},q=(I,z=!1)=>{i=I,h=z,z||(P=!1),d(),A(),w(),z&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},S=async()=>{let I=V();if(!(!I||g)){g=!0,A(),L&&x();try{let z=await t.transport.refreshAdapterModels(I);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[z.adapterName||I]:z.models||[]}),t.onModelsRefreshed?.(z.adapterName||I,z.models||[]),y(`\u5DF2\u5237\u65B0 ${I} \u6A21\u578B\u5217\u8868\uFF08${(z.models||[]).length} \u4E2A\uFF09`)}catch(z){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${z.message}`)}finally{g=!1,A(),L&&x()}}},D=()=>{let I=U.trim().toLowerCase(),z=[];o&&(!I||r.toLowerCase().includes(I)||"\u9ED8\u8BA4".includes(I)||"\u7559\u7A7A".includes(I))&&z.push({type:"empty"});for(let _ of O())(!I||_.displayName.toLowerCase().includes(I)||_.value.toLowerCase().includes(I)||_.description.toLowerCase().includes(I)||_.sourceLabel.toLowerCase().includes(I))&&z.push({type:"entry",entry:_});return z},x=()=>{if(!W)return;let I=W.querySelector(".ms-list");if(!I)return;let z=D();if(z.length===0){I.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(U)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let _={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},R=[],Z=0,j=null;for(let Q of z){if(Q.type==="empty"){let E=!h&&i==="",G=Z===M;R.push(`
          <button type="button" class="ms-option${E?" is-selected":""}${G?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${E?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),Z++;continue}let{entry:ae}=Q;ae.group!==j&&(j=ae.group,R.push(`<div class="ms-group-label">${s(_[ae.group])}</div>`));let F=!h&&i.toLowerCase()===ae.value.toLowerCase(),N=Z===M,T=ae.tierKey?`<span class="ms-tier-tag tier-badge-${ae.tierKey}">${s(ae.tierKey.toUpperCase())}</span>`:"";R.push(`
        <button type="button" class="ms-option${F?" is-selected":""}${N?" is-highlighted":""}" data-ms-idx="${Z}" data-ms-val="${s(ae.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${T}
              <span class="ms-option-name">${s(ae.displayName)}</span>
              ${ae.subtitle?`<span class="ms-option-id mono">${s(ae.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(ae.sourceLabel)}</span>
            </div>
            ${ae.description?`<div class="ms-option-desc">${s(ae.description)}</div>`:""}
          </div>
          ${F?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),Z++}I.innerHTML=R.join(""),I.querySelectorAll("[data-ms-val]").forEach(Q=>{Q.onclick=()=>{q(Q.dataset.msVal??"",!1)}})},f=()=>{if(L){d();return}Wt&&Wt!==d&&Wt(),Wt=d,L=!0,U="",M=-1;let I=H(),z=!!I?.capabilities?.supportsDynamicModelSync,_=V();W=document.createElement("div"),W.className="ms-dropdown",W.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(I?.displayName||_||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${z?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(I?.displayName||_)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${se("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(W),x(),C(),A();let R=W.querySelector(".ms-search-input");R.oninput=()=>{U=R.value,M=0,x()},R.onkeydown=Q=>{let ae=D();if(Q.key==="ArrowDown")Q.preventDefault(),ae.length>0&&(M=(M+1)%ae.length,x(),W?.querySelector(`[data-ms-idx="${M}"]`)?.scrollIntoView({block:"nearest"}));else if(Q.key==="ArrowUp")Q.preventDefault(),ae.length>0&&(M=M<=0?ae.length-1:M-1,x(),W?.querySelector(`[data-ms-idx="${M}"]`)?.scrollIntoView({block:"nearest"}));else if(Q.key==="Enter"){Q.preventDefault();let F=ae[M>=0?M:0];F?q(F.type==="empty"?"":F.entry.value,!1):c&&U.trim()&&q(U.trim(),!0)}};let Z=W.querySelector(".ms-dropdown-refresh");Z&&(Z.onclick=()=>{S()});let j=W.querySelector(".ms-custom-trigger");j&&(j.onclick=()=>{let Q=U.trim()||i;q(Q,!0)}),window.setTimeout(()=>R.focus(),0),document.addEventListener("mousedown",$,!0),document.addEventListener("keydown",b,!0),window.addEventListener("resize",C)},A=()=>{let z=!!H()?.capabilities?.supportsDynamicModelSync,_=v(i),R="";h?R=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?_?R=`
        <span class="ms-trigger-text">
          ${_.tierKey?`<span class="ms-tier-tag tier-badge-${_.tierKey}">${s(_.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(_.displayName)}</span>
          ${_.subtitle?`<span class="ms-trigger-id mono">${s(_.subtitle)}</span>`:""}
        </span>
      `:R=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:R=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:p)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${L?" is-open":""}" aria-expanded="${L?"true":"false"}">
          ${R}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${z?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${g?"disabled":""}>${se("refresh",13)}</button>`:""}
      </div>
      ${c&&h?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${k?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${P?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let Z=e.querySelector(".ms-trigger");Z.onclick=()=>f();let j=e.querySelector(".ms-refresh-btn");j&&(j.onclick=()=>{S()});let Q=e.querySelector(".ms-custom-input");Q&&(Q.oninput=()=>{i=Q.value.trim(),w()});let ae=e.querySelector(".ms-save-custom-cb");ae&&(ae.onchange=()=>{P=ae.checked,w()});let F=e.querySelector(".ms-back-picker-btn");F&&(F.onclick=()=>{h=!1,P=!1,A(),f()})};return A(),{getValue:()=>i.trim(),isCustomValue:()=>h||!!i.trim()&&!u(i.trim()),shouldSaveCustom:()=>h&&P,setState(I){I.boardState!==void 0&&(n=I.boardState),I.adapterName!==void 0&&(a=I.adapterName),I.includeTierOptions!==void 0&&(l=I.includeTierOptions),I.allowEmpty!==void 0&&(o=I.allowEmpty),I.value!==void 0&&(i=I.value,h=!1,P=!1),A(),L&&x()},destroy(){d(),e.innerHTML=""}}}function ds(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),k=document.getElementById("bePriorityHint"),p=document.getElementById("beMode"),h=document.getElementById("beAutoMerge"),P=document.getElementById("beRequireWalkthrough"),g=document.getElementById("bePreset"),L=document.getElementById("beParentTask"),U=document.getElementById("beModelMode"),M=document.getElementById("beTierShortcutHost"),W=document.getElementById("beModelCustomWrap"),V=document.getElementById("beAdapter"),H=document.getElementById("beModelSelectorHost"),X=document.getElementById("beModelHint"),O=document.getElementById("beTagMode"),v=document.getElementById("beTagPickerWrap"),u=document.getElementById("beTagPicker"),w=document.getElementById("bePublishDraftsWrap"),d=document.getElementById("bePublishDrafts"),$=document.getElementById("bePublishDraftsLabel"),b=document.getElementById("beChangeSummary"),C=document.getElementById("submitBatchEditBtn"),q=null,S=[],D="keep",x=null,f=new Set,A=null,I=()=>S.filter(T=>T.status!=="Done"&&T.status!=="Cancelled"),z=(T,E)=>{let G=T?.closest(".field");G&&G.classList.toggle("is-batch-modified",E)},_=()=>{if(U.value=D,W.classList.toggle("hidden",D!=="custom"),z(U,D!=="keep"),q){let E=qe(q),G=q.config?.defaultModel||"pro";D==="keep"?X.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":D==="default"?X.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${E} / ${G}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:D==="tier"&&x?X.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${x.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:X.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}Vt(M,q,{adapterName:D==="custom"?V.value:"auto",model:D==="tier"?x||"":D==="custom"&&A?.getValue()||""},{onSelectTier:(E,G)=>{D="tier",x=E,G.isConfigured||y(`${E.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),_(),Q()},onOpenTierConfig:n?()=>n():void 0});let T=M.querySelector(".tier-shortcut-bar");if(T){let E=document.createElement("button");E.type="button",E.className=`btn btn-xs${D==="keep"?" btn-primary":""}`,E.textContent=D==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",E.onclick=()=>{D="keep",x=null,_(),Q()},T.prepend(E);let G=document.createElement("button");G.type="button",G.className=`btn btn-xs${D==="default"?" btn-primary":""}`,G.textContent=D==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",G.onclick=()=>{D="default",x=null,_(),Q()},T.appendChild(G)}},R=(T,E)=>{if(!q)return;let G=q.modelsByAdapter?.[T]||[],ne=E||G[0]?.modelId||"";A?A.setState({boardState:q,adapterName:T,value:ne}):A=rt(H,{transport:e,boardState:q,adapterName:T,value:ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{Q()}})},Z=()=>{let T=O.value;if(v.classList.toggle("hidden",!T),z(O,!!T),!T||!q)return;let E=ft(q.snapshot.tags||[]);if(E.length===0){u.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}u.innerHTML=E.map(({tag:G,depth:ne})=>{let he=f.has(G.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ne*14+4}px;">
          <input type="checkbox" value="${G.id}" ${he} />
          <span class="color-dot" style="background:${s(G.color)};"></span>
          <span>${s(G.name)}</span>
        </label>
      `}).join(""),u.querySelectorAll('input[type="checkbox"]').forEach(G=>{G.onchange=()=>{let ne=Number(G.value);G.checked?f.add(ne):f.delete(ne),Q()}})},j=()=>{let E={taskIds:I().map(Te=>Te.id)},G=[],ne=c.value.trim();if(ne!==""&&(E.priority=Number(ne),G.push(`\u4F18\u5148\u7EA7 \u2192 P${ne}`)),z(c,ne!==""),p.value&&(E.executionMode=p.value,G.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${p.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":"\u81EA\u52A8\u5F00\u53D1"}`)),z(p,!!p.value),h.value&&(E.autoMerge=h.value==="true",G.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${E.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),z(h,!!h.value),P.value&&(E.requireWalkthrough=P.value==="true",G.push(`Walkthrough \u2192 ${E.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),z(P,!!P.value),D==="default")E.useDefaultModel=!0,G.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(D==="tier"&&x)E.adapterName="auto",E.model=x,G.push(`\u6A21\u578B \u2192 ${x.toUpperCase()} \u6863\u4F4D`);else if(D==="custom"){let Te=A?.getValue()?.trim()||"";V.value&&Te&&(E.adapterName=V.value,E.model=Te,G.push(`\u6A21\u578B \u2192 ${V.value} / ${Te}`))}g.value&&(E.verifyPreset=g.value,G.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${g.value}`)),z(g,!!g.value),L.value==="__clear__"?(E.clearParentTaskId=!0,G.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):L.value&&(E.parentTaskId=Number(L.value),G.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${L.value}`)),z(L,!!L.value);let he=O.value;return he==="replace"?(E.tagIds=[...f],G.push(`\u6807\u7B7E\u8986\u76D6 (${f.size} \u9879)`)):he==="add"&&f.size>0?(E.addTagIds=[...f],G.push(`\u8FFD\u52A0\u6807\u7B7E (+${f.size})`)):he==="remove"&&f.size>0&&(E.removeTagIds=[...f],G.push(`\u79FB\u9664\u6807\u7B7E (-${f.size})`)),d.checked&&!w.classList.contains("hidden")&&(E.publishDrafts=!0,G.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:E,labels:G}},Q=()=>{let T=I(),{labels:E}=j();if(T.length===0){b.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",C.disabled=!0;return}if(E.length===0){b.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${T.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,C.disabled=!0;return}b.textContent=`\u5C06\u66F4\u65B0 ${T.length} \u6761\u5DE5\u5355\u7684 ${E.length} \u9879\u6539\u52A8\uFF1A${E.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,C.disabled=!1};c.oninput=Q,p.onchange=Q,h.onchange=Q,P.onchange=Q,g.onchange=Q,L.onchange=Q,d.onchange=Q,U.onchange=()=>{let T=U.value;if(D=T,T==="tier"&&!x?x="pro":T!=="tier"&&(x=null),T==="custom"&&q){let E=V.value||qe(q),G=q.modelsByAdapter?.[E]||[];R(E,A?.getValue()||G[0]?.modelId||q.config?.defaultModel||"pro")}_(),Q()},V.onchange=()=>{let T=V.value,E=A?.getValue()||"",G=q?.modelsByAdapter?.[T]||[],ne=G.some(he=>he.modelId.toLowerCase()===E.toLowerCase());R(T,ne?E:G[0]?.modelId||E),Q()},O.onchange=()=>{Z(),Q()};let ae=(T,E)=>{q=T,S=[...E],D="keep",x=null,f=new Set;let G=I(),ne=S.length-G.length,he=G.filter(ue=>ue.status==="Draft").length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${S.length} \u6761\uFF09`;let Te=S.slice(0,12).map(ue=>`#${ue.id}`).join("\u3001");o.textContent=`${Te}${S.length>12?` \u7B49\u5171 ${S.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`,ne>0?(r.textContent=`\u63D0\u793A\uFF1A\u6240\u9009\u5DE5\u5355\u4E2D\u5305\u542B ${ne} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${G.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`,r.classList.remove("hidden")):r.classList.add("hidden"),l.reset(),c.value="";let de=[...new Set(G.map(ue=>ue.priority))];de.length===1?k.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${de[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:de.length>1?k.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...de)} ~ P${Math.max(...de)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:k.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",p.value="",h.value="",P.value="",V.innerHTML=T.adapters.map(ue=>`<option value="${s(ue.name)}">${s(ue.displayName||ue.name)} (${ue.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),V.value=qe(T);let me=[...new Set(["default",...T.config.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...me.map(ue=>`<option value="${s(ue)}">${ue==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ue==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ue)}</option>`)].join(""),g.value="";let Me=new Set(S.map(ue=>ue.id)),He=T.snapshot.tasks.filter(ue=>!ue.isArchived&&!Me.has(ue.id)&&ue.status!=="Cancelled");L.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...He.map(ue=>`<option value="${ue.id}">#${ue.id} [${s(We[ue.status]||ue.status)}] ${s(ue.title)}</option>`)].join(""),L.value="",O.value="",v.classList.add("hidden"),he>0?(w.classList.remove("hidden"),d.checked=!1,$.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${he} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(w.classList.add("hidden"),d.checked=!1),_(),Q(),we("batchEditModal")},F=()=>{A?.destroy(),A=null,S=[],ke("batchEditModal")};return Pe({id:"batchEditModal",onClose:F}),document.getElementById("closeBatchEditModalBtn").onclick=F,document.getElementById("cancelBatchEditBtn").onclick=F,l.addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let{payload:E,labels:G}=j();if(E.taskIds.length===0){y("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(G.length===0){y("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(D==="custom"){let he=!!A?.isCustomValue(),Te=!!A?.shouldSaveCustom();he&&Te&&E.adapterName&&E.model&&await e.saveModel(E.adapterName,E.model,E.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}C.disabled=!0,C.textContent="\u6B63\u5728\u5E94\u7528...";let ne=await e.batchUpdateTasks(E);if(ne.failedTasks&&ne.failedTasks.length>0){let he=ne.failedTasks[0];y(`${ne.message}\uFF08\u4F8B\u5982 #${he.taskId}\uFF1A${he.error}\uFF09`)}else y(ne.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${ne.updatedCount} \u6761\u5DE5\u5355`);F(),await t(ne.updatedCount>0)}catch(E){y(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${E.message}`)}finally{C.disabled=!1,C.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:ae,refresh:T=>{q=T,a.classList.contains("hidden")||(A?.setState({boardState:T}),_())},close:F}}function cs(e,t){return t.priority-e.priority||e.id-t.id}function us(e,t){if(e.length<=1)return{nodes:e.map(u=>({task:u,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(u.dependencyIds||[]).filter(w=>w!==u.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(u=>u.id)),a=new Map(e.map(u=>[u.id,u])),i=new Map,o=new Map,r=new Map,l=new Map,c=new Map;for(let u of e)i.set(u.id,[]),o.set(u.id,[]),r.set(u.id,[]),l.set(u.id,0),c.set(u.id,[]);let k=new Map,p=(u,w)=>{let d=k.get(u);if(d)return d;if(w.has(u))return new Set;w.add(u);let $=new Set,b=t?.get(u);if(b)for(let C of b.dependencyIds||[])if(n.has(C))$.add(C);else for(let q of p(C,w))$.add(q);return w.delete(u),k.set(u,$),$},h=!1;for(let u of e){let w=new Set,d=i.get(u.id),$=o.get(u.id),b=r.get(u.id);for(let C of u.dependencyIds||[])if(C!==u.id){if(n.has(C))d.includes(C)||d.push(C),w.add(C);else if(b.includes(C)||b.push(C),t){let q=p(C,new Set);for(let S of q)S!==u.id&&!d.includes(S)&&!$.includes(S)&&($.push(S),w.add(S))}}for(let C of w)h=!0,c.get(C).push(u.id),l.set(u.id,(l.get(u.id)||0)+1)}let P=new Map,g=[];for(let u of e)P.set(u.id,0),(l.get(u.id)||0)===0&&g.push(u);let L=()=>{g.sort((u,w)=>(P.get(u.id)||0)-(P.get(w.id)||0)||cs(u,w))};L();let U=[];for(;g.length>0;){let u=g.shift();U.push(u.id);let w=P.get(u.id)||0,d=!1;for(let $ of c.get(u.id)||[]){let b=Math.max(P.get($)||0,w+1);P.set($,b);let C=(l.get($)||0)-1;l.set($,C),C===0&&(g.push(a.get($)),d=!0)}d&&L()}let M=new Set(U),W=U.reduce((u,w)=>Math.max(u,P.get(w)||0),0),V=e.filter(u=>!M.has(u.id)),H=V.length>0;H&&V.sort((u,w)=>(l.get(u.id)||0)-(l.get(w.id)||0)||cs(u,w));let X=[];for(let u of U)X.push({task:a.get(u),waveIndex:P.get(u)||0,inSiblingDeps:i.get(u)||[],indirectSiblingDeps:o.get(u)||[],externalDeps:r.get(u)||[],inCycle:!1});let O=U.length>0?W+1:0;for(let u of V)X.push({task:u,waveIndex:O,inSiblingDeps:i.get(u.id)||[],indirectSiblingDeps:o.get(u.id)||[],externalDeps:r.get(u.id)||[],inCycle:!0});let v=X.length>0?Math.max(...X.map(u=>u.waveIndex))+1:0;return{nodes:X,waveCount:v,hasInternalDeps:h,hasCycle:H}}var Aa=25*1024*1024;function sn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function gs(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function ps(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=Ra(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function Ra(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function _t(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(ps(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(ps(a))}return t}function Ha(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function an(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){y(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){y(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>Aa){y(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(l),o++}return a}function On(e,t,n){if(!e||e.length===0)return"";let a=e.filter(k=>k.isImage),i=e.filter(k=>!k.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(k=>{let p=t.getCachedAttachmentPreviewUrl(k),h=p?`src="${s(p)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(k.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(k.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(k.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(k.id)}" ${h} alt="${s(k.fileName)}" loading="lazy" />
                ${p?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(k.fileName)} (${sn(k.sizeBytes)})">${s(k.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(k.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(k=>`
          <div class="att-file-row" data-att-id="${s(k.id)}">
            <span class="att-file-icon">${gs(k)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(k.fileName)}">${s(k.fileName)}</span>
              <span class="att-size">${sn(k.sizeBytes)} \xB7 ${s(k.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(k.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(k.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(k.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${c}</div>`}function bn(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${gs(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${sn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${sn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function Da(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function zt(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));Da(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?on(l,n):n.downloadAttachment(l).catch(c=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&gt(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(c=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(a.onDelete(l)).catch(c=>y(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(a.onRemovePending(l)).catch(c=>y(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var ms=!1;function on(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),k=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${sn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let p=n||t.getCachedAttachmentPreviewUrl(e);p?i.src=p:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(P=>{i.src=P}).catch(P=>{y(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${P.message}`)}));let h=()=>{ke("imageLightbox")};ms||(ms=!0,Pe({id:"imageLightbox",onClose:h})),k&&(k.onclick=h),l&&(l.onclick=()=>gt(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch(P=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${P.message}`))}),we("imageLightbox")}function Pt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=Ha(a.dataTransfer);i.length>0&&t(i)}}function $n(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function Tn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",k=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(k)} (${n}%)</span>
        ${c}
      </span>
    `;if(t==="detail"){let p=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&p.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&p.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&p.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(l)}">
        <div class="subtask-progress-head">
          <span>${p.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${s(k)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function fs(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function hs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function vs(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function ys(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,l=t.find(k=>k.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let k=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),p=Math.min(.95,Math.max(.08,k/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*p))),basePct:i,spanPct:o,currentStepEstMs:l}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function rn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return Ke(Math.max(0,(a-n)/1e3))}function Fa(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${Fe(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Fe(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function kn(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(p,h)=>`<span class="merge-stage-seg ${h+1<i?"is-done":h+1===i?"is-active":""}"></span>`).join(""),r=rn(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Fe(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",k=n&&n.status==="Running"?ln(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(l)}">${s(r)}${s(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${k}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Fe(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function ln(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=vs(e);if(e.status==="Running"){let o=ys(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",p=e.plannedSteps?.find(M=>M.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,h=e.startedAtUtc||"",P=e.estimatedTotalMs||0,g=rn(h),L=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Fe(e.estimatedRemainingMs)}`:"",U=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||p}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(p)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(h)}"
            data-live-est-ms="${P>0?P:""}">${s(g)}${s(L)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${U}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||h)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Fa(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Fe(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=rn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function bs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=rn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Fe(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${Fe(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function $s(e){if(!e)return"";let t=vs(e),n=ys(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=rn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,k=c?`
      <div class="test-step-list">
        ${c.map(h=>{let P=h.status==="Succeeded"?"is-pass":h.status==="Running"?"is-run":h.status==="Failed"?"is-fail":"is-pending",g=h.status==="Succeeded"?"\u2713":h.status==="Running"?"\u27F3":h.status==="Failed"?"\u2715":"\u25CB",L="";if(h.actualDurationMs)L=`${(h.actualDurationMs/1e3).toFixed(1)}s${h.exitCode!==null&&h.exitCode!==void 0&&h.exitCode!==0?` \xB7 exit=${h.exitCode}`:""}`;else if(h.status==="Running"){let U=h.estimatedDurationMs?` / \u9884\u8BA1 ~${Fe(h.estimatedDurationMs)}`:"";L=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(U)}">\u8FDB\u884C\u4E2D${s(U)}</span>`}else h.estimatedDurationMs?L=`\u9884\u8BA1 ~${Fe(h.estimatedDurationMs)}`:L=h.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${P}" title="${s(h.command)}">
              <span>${g} [${h.index}] <strong>${s(h.shortLabel)}</strong> <span class="text-faint mono">${s(h.command)}</span></span>
              <span class="test-progress-meta">${L}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((h,P)=>`
            <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
              <span>${h.succeeded?"\u2713":"\u2715"} [${P+1}] ${s(h.command)}</span>
              <span class="test-progress-meta">exit=${h.exitCode} \xB7 ${(h.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",p=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${Fe(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${Fe(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` \xB7 ${s(o)}`:""}${s(p)}</span>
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
        ${k}
      </div>
    </div>
  `}var cn=null,ks=new Map,wn=new Set,dn=new Map,$t=0;function ws(){cn=null,$t=0}function Ss(){if(cn===null)return!1;if($t>0)return!0;let e=dn.get(cn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Ms(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),c=document.getElementById("detailId");c.textContent=`#${r.id}`,c.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,c.onclick=()=>gt(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let k=document.getElementById("detailStatus");if(k.textContent=We[r.status]||r.status,k.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(cn===r.id&&!!l.querySelector("#detailSlotTop"))){cn=r.id,l.innerHTML=`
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
    `;let U=ks.get(r.id);if(U){let M=document.getElementById("commitInspectArea");M&&(M.innerHTML=Ps(U))}Ua(r.id,t,n)}let h=l.scrollTop,P=document.getElementById("detailMsgList"),g=P.scrollTop;xs(e,t,n,a,o),l.scrollTop=h,P.scrollTop=g,document.getElementById("detailDrawer").classList.contains("hidden")&&we("detailDrawer")}function xs(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:c,mergeWaiterConnected:k,pendingMergeRetry:p,isStaleSession:h,sessionActivity:P}=e,g=o.task,L=[];if(["Done","Cancelled"].includes(g.status)||L.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),g.status==="Draft"&&L.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),g.status==="Queued"){let K=(o.prerequisites||[]).filter(tt=>tt.status!=="Done"&&tt.status!=="Cancelled"),Ae=K.length>0,bt=Ae?`\u524D\u7F6E\u4F9D\u8D56 ${K.map(tt=>`#${tt.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";L.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Ae?"disabled":""} title="${s(bt)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}g.status==="Waiting"&&L.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&L.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),g.status==="PlanReady"&&L.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&L.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&L.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let U=g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,M=r==="NotFound";g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(h||U||M)&&L.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(g.status==="Failed"||g.status==="Cancelled")&&L.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),L.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),L.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let V=(o.subtasks?.length||0)>0;g.isArchived?(L.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),V&&L.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(L.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),V&&L.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let H=[];g.isArchived&&H.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Re(g.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),p&&H.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let X=a.schedules.filter(K=>K.hasOverlapWarning&&K.lastTaskId===g.id);for(let K of X)H.push(`<div class="banner banner-err">\u26A0 ${s(K.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${K.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);U?H.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):M?H.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):h&&H.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&H.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let O=a.activeMerge&&a.activeMerge.taskId===g.id?a.activeMerge:null,v=g.status==="MergeQueued"||O?bs(O,a.mergeQueueEntry):"",u=$s(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${L.join("")}</div>
    ${H.join("")}
    ${v}
    ${u}
  `;let w=o.tags?.length?o.tags.map(K=>`<span class="tag tag-custom" style="border-color:${s(K.color)};color:${s(K.color)};">${s(K.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',d=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(We[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',$=g.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(K=>`#${K}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(g.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${s(yn(g.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${g.waitReason?`<br/>\u539F\u56E0\uFF1A${s(g.waitReason)}`:""}
      </div>
    `:"",b=g.scheduledTaskId?a.schedules.find(K=>K.id===g.scheduledTaskId):null,C=g.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(b?`${b.name} (#${b.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(g.scheduledIssueKey)}</span>`:""}
        ${ja(b)}
      </div>
    `:"",q=g.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${k?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",S=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),D=S.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${S.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${S.map(K=>`<code>${s(K)}</code>`).join("\u3001")}</div>`:"",x=Oa(o.stageSpans||[]),f=o.attachments||[],A=o.workspaceFiles||[],I=o.storageDirPath||"",z=["Done","Cancelled"].includes(g.status),_=!z&&!g.isArchived,R=g.walkthroughDocPath?A.find(K=>K.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):A.find(K=>K.role==="walkthrough"),Z=g.planDocPath?A.find(K=>K.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):A.find(K=>K.role==="plan"),j=o.governance,Q=(o.subtasks||[]).some(K=>K.status!=="Cancelled"),ae=j?.parentAuditRoundCount??0,F=j?.latestParentAuditVerdict==="Passed"&&!j?.parentAuditStale,N=j?.latestParentAuditReportPath||null,E=Q&&!!(j?.requireParentAuditRound||ae>0)?`
      <div class="section">
        <div class="wt-banner-card ${F?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${F?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${ae} \u8F6E\uFF09`:ae>0?j?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${ae} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${ae} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(j?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${j?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(j.latestParentAuditorId)}${N?` \xB7 ${s(N)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${N?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!z&&!g.isArchived&&!F?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",G=g.requireWalkthrough||R?`
      <div class="section">
        <div class="wt-banner-card ${R?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${R?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${R?`${s(R.relativePath)} \xB7 ${(R.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(Re(R.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${R?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${_?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${R?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",ne=A.filter(K=>!K.isImage),he=ne.length>0?`
      <div class="ws-file-list">
        ${ne.map(K=>{let Ae=K.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':K.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':K.isMarkdown?'<span class="tag">MD</span>':K.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',bt=K.sizeBytes<1024?`${K.sizeBytes} B`:`${(K.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(K.relativePath)}" data-ws-istext="${K.isText?"1":"0"}" title="${s(K.storagePath)}">
                ${Ae}
                <span class="ws-file-path">${s(K.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${bt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${K.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(K.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${K.isText&&_?`<button type="button" class="btn btn-xs" data-ws-edit="${s(K.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(K.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${_?`<button type="button" class="btn btn-xs" data-ws-delete="${s(K.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Te=f.filter(K=>K.isImage),de=A.filter(K=>K.isImage&&!Te.some(Ae=>Ae.id===K.attachmentId)),me=f.filter(K=>!K.isImage&&!A.some(Ae=>Ae.attachmentId===K.id)),Me=[...Te,...me],He=Me.length>0?On(Me,t,{canDelete:_}):"",ue=de.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${de.map(K=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(K.relativePath)}" title="${s(K.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(K.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(K.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(K.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(K.relativePath)}">\u2B07</button>
              ${_?`<button type="button" class="btn btn-xs" data-ws-delete="${s(K.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ge=Math.max(A.length,f.length),De=ge===0?`<div class="text-muted" style="font-size:12px;">${_?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",Ce=g.contextRefs||[],Le=g.excludedScopes||[],_e=g.changedFiles||[],oe=o.parentContext,pe=!!oe?.sharedContextDocRelativePath||Ce.length>0||Le.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${oe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${oe.parentTaskId}/${s(oe.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${oe?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${oe.parentTaskId} / ${s(oe.sharedContextDocRelativePath)}${oe.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(oe.sharedContextTotalBytes/1024).toFixed(1)} KB${oe.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${Ce.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${Ce.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ce.map(K=>s(K)).join(`
`)}</div>`:""}
          ${Le.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${Le.map(K=>`<span class="tag">${s(K)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",ye=_e.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${_e.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${_e.map(K=>s(K)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${G}
    ${E}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(g.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${pe}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${ge}\uFF09</h3>
        <div class="action-bar">
          ${Z?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${_?`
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
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(I)}">\u{1F4C1} ${s(I)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${he}
      <div id="detailTaskAttGallery">${He}</div>
      ${ue}
      ${De}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${w}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${d}</div>
        ${C}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${g.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":g.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${g.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${g.priority} \xB7 ${g.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(g.adapterName)} / <strong>${s(g.model)}</strong>${Na(g.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(g.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${g.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${q}
        ${$}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(g.sessionTitle||"-")}${r?` [${s(r)}]`:""}${Wa(P)}<br/>
          ${P?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(Re(P.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${D}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${s(g.branchName||"-")}<br/>${s(g.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${g.mergedCommitHash?`\u4E3B\u5E72\uFF1A${s(g.mergedCommitHash)}`:g.deliveredBranchHash?`\u5206\u652F\uFF1A${s(g.deliveredBranchHash)}`:"-"}
        </div>
        ${g.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${s(g.planSummary)}${g.planDocPath?`
${s(g.planDocPath)}`:""}</div>`:""}
        ${g.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(g.walkthroughDocPath)}</div>`:""}
        ${g.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${s(g.completionSummary)}</div>`:""}
        ${ye}
        ${g.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(g.lastError)}</div>`:""}
      </div>
    </div>
    ${x}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(K=>!K.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let Ee=document.getElementById("detailMsgList"),Be=[];Ee.innerHTML=(o.messages||[]).length>0?o.messages.map(K=>{let Ae=K.senderRole==="User"?"\u7528\u6237":K.fromTaskId?`\u5DE5\u5355 #${K.fromTaskId}`:K.senderRole,bt=K.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':K.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',tt=K.attachments||[];tt.length>0&&Be.push(...tt);let Bt=tt.length>0?`<div class="msg-attachments">${On(tt,t,{canDelete:!1,compact:!0})}</div>`:"",nt=K.content?`<div class="msg-body">${s(K.content)}</div>`:tt.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${K.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(Ae)}</strong> \xB7 <span class="tag">${s(ls[K.kind]||K.kind)}</span> ${bt}</span>
              <span class="text-muted">${Re(K.createdAtUtc)}</span>
            </div>
            ${nt}
            ${Bt}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',Be.length>0&&zt(Ee,Be,t);let ce=new Map(a.allTasksById);for(let K of o.subtasks||[])ce.set(K.id,K);let ee=(o.subtasks||[]).filter(K=>!K.isArchived),te=(o.subtasks||[]).filter(K=>K.isArchived),Se=o.subtaskProgress||$n(o.subtasks||[]),Ne=Tn(Se,"detail"),et=K=>{if(K.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Ae=us(K,ce),bt=Ae.hasInternalDeps&&Ae.waveCount>1,tt=new Map;for(let le of Ae.nodes)tt.set(le.waveIndex,(tt.get(le.waveIndex)||0)+1);let Bt=-1,nt=[];Ae.hasCycle&&nt.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let le of Ae.nodes){if(bt&&le.waveIndex!==Bt){Bt=le.waveIndex;let ut=tt.get(le.waveIndex)||1,m=le.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${le.waveIndex+1} \u6279${ut>1?` \xB7 \u53EF\u5E76\u884C \xD7${ut}`:""}`;nt.push(`<div class="wave-group-head"><span class="wave-pill">${s(m)}</span></div>`)}let Ze=le.task,Jt=[...le.inSiblingDeps.map(ut=>Ts(ut,ce,!1)),...le.externalDeps.map(ut=>Ts(ut,ce,!0))].join("");nt.push(`
        <div class="subtask-row" data-jump-task="${Ze.id}">
          <span class="task-key task-key-sm">#${Ze.id}</span>
          <span class="status-badge st-${s(Ze.status)}">${s(We[Ze.status]||Ze.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Ze.title)}</span>
          ${Jt}
          ${Ze.mergedCommitHash?`<span class="tag tag-hash">${s(yt(Ze.mergedCommitHash))}</span>`:""}
          ${!Ze.mergedCommitHash&&Ze.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(yt(Ze.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return nt.join("")},at=wn.has(g.id),ct=te.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${te.length})</span>
        <span>${at?"\u25BE":"\u25B8"}</span>
      </button>
      ${at?`<div class="stack-sm">${et(te)}</div>`:""}
    `:"",St=o.prerequisites.length?o.prerequisites.map(K=>`
        <div class="subtask-row" data-jump-task="${K.taskId}">
          <span class="task-key task-key-sm">#${K.taskId}</span>
          <span class="status-badge st-${s(K.status)}">${s(We[K.status]||K.status)}</span>
          <span>${s(K.title)}</span>
          ${K.mergedCommitHash?`<span class="tag tag-hash">${s(yt(K.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Ht=o.dependents.length?o.dependents.map(K=>`<button type="button" class="link-chip" data-jump-task="${K.id}">#${K.id} ${s(K.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${ee.length}${te.length>0?` \xB7 \u5DF2\u5F52\u6863 ${te.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${Ne}
      <div class="stack-sm">${et(ee)}</div>
      ${ct}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${St}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Ht}</div>
    </div>
  `;let ze=g.status!=="Done"&&g.status!=="Cancelled",Dt=document.getElementById("detailSlotCancel");ze&&!Dt.querySelector("#actCancel")?Dt.innerHTML=`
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
    `:ze||(Dt.innerHTML="");let Ft=o.events.slice().reverse().map(K=>`
    <div class="event-item">
      <div class="event-time">${Re(K.createdAtUtc)} \xB7 ${s(K.kind)}</div>
      <div>${s(K.message)}</div>
      ${K.detail?`<pre class="event-detail">${s(K.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${Ft}</div>
    </div>
  `,qa(g,i,t,n,e,a)}function Na(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function Ts(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${We[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function Oa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-l)/1e3)}}),a=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let c=l/a*100,k=qt[r.status]||"#64748b",p=`${We[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Ke(l)}`;return`<div style="width:${c.toFixed(2)}%;background:${k};height:100%;" title="${s(p)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${qt[r.status]||"#64748b"};margin-right:5px;"></i>${s(We[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Re(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Re(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Ke(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Ke(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Ps(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${Re(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Ua(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let U=document.getElementById("commitInspectArea");U.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let M=await t.inspectCommits(e);ks.set(e,M),U.innerHTML=Ps(M)}catch(M){U.innerHTML=`<div class="banner banner-err">${s(M.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),k=document.getElementById("msgAddFileBtn"),p=document.getElementById("msgAttImageInput"),h=document.getElementById("msgAttFileInput"),P=()=>dn.get(e)||[],g=()=>{if(!r)return;let U=P();r.classList.toggle("hidden",U.length===0&&$t===0);let M=$t>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${$t} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=bn(U,t)+M,zt(r,U,t,{onRemovePending:async W=>{let V=P().filter(H=>H.id!==W.id);dn.set(e,V),g(),await t.deleteAttachment(W.id).catch(()=>{})}})},L=async U=>{if(U.length!==0){$t+=U.length,g();try{let M=P(),W=await an(U,t,{maxCount:10,currentCount:M.length});W.length>0&&(dn.set(e,[...M,...W]),y(`\u5DF2\u9644\u52A0 ${W.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(M){y(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${M.message}`)}finally{$t=Math.max(0,$t-U.length),g()}}};g(),c&&p&&(c.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let U=p.files?Array.from(p.files):[];U.length>0&&L(U)}),k&&h&&(k.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let U=h.files?Array.from(h.files):[];U.length>0&&L(U)}),o&&Pt(o,U=>{L(U)}),l&&l.addEventListener("paste",U=>{let M=_t(U.clipboardData);M.length>0&&(U.preventDefault(),L(M))}),i&&(i.onsubmit=U=>{U.preventDefault(),(async()=>{try{if($t>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let M=document.getElementById("msgKind").value,W=document.getElementById("msgContent"),V=W.value.trim(),H=P();if(!V&&H.length===0){y("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,V,M,H.map(X=>X.id)),W.value="",dn.delete(e),g(),y(H.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${H.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(M){y(`\u53D1\u9001\u5931\u8D25\uFF1A${M.message}`)}})()})}function qa(e,t,n,a,i,o){let r=(S,D)=>{let x=document.getElementById(S);x&&(x.onclick=()=>{D().catch(f=>y(f.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),k=document.getElementById("detailTaskAttGallery"),p=i.detail.attachments||[];k&&p.length>0&&zt(k,p,n,{onDelete:async S=>{await n.deleteAttachment(S.id),y(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${S.fileName}`),await a.onRefresh()}});let P=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=i.detail.workspaceFiles||[],L=e.walkthroughDocPath?g.find(S=>S.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(S=>S.role==="walkthrough"),U=e.planDocPath?g.find(S=>S.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(S=>S.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(S=>{S.onclick=()=>{let D=S.dataset.openTestLog;D&&a.onOpenTestLogFile(D)}});let M=document.getElementById("detailOpenTaskLogsBtn");M&&(M.onclick=()=>a.onOpenTaskLogs(e.id));let W=async()=>{let S=await n.openTaskStorageFolder(e.id);y(S.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",W),r("detailOpenStorageDirBtn",W);let V=document.getElementById("detailCopyStorageDirBtn");V&&i.detail.storageDirPath&&(V.onclick=()=>gt(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let H=document.getElementById("detailReadWalkthroughBtn");H&&L&&(H.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!P,onSaved:a.onRefresh}));let X=document.getElementById("detailEditWalkthroughBtn");X&&(X.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let O=document.getElementById("detailReadParentAuditBtn");O&&auditReportPath&&(O.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:auditReportPath,mode:"preview",readOnly:!0}));let v=document.getElementById("detailApproveParentAuditBtn");v&&(v.onclick=()=>{(async()=>{if(await Ve(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,{title:"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7",confirmText:"\u786E\u8BA4\u901A\u8FC7"})){v.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),y(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(D){y(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${D.message}`),v.disabled=!1}}})()});let u=document.getElementById("detailReadPlanBtn");u&&U&&(u.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:U.relativePath,mode:"preview",readOnly:!P,onSaved:a.onRefresh}));let w=document.getElementById("detailReadParentContextBtn"),d=i.detail.parentContext;w&&d?.sharedContextDocRelativePath&&(w.onclick=()=>a.onOpenDocument({taskId:d.parentTaskId,taskTitle:d.parentTitle,relativePath:d.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let $=document.getElementById("detailNewDocBtn");if($&&($.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsOpen||"",x=S.dataset.wsIstext==="1";D&&(x?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:D,mode:"preview",readOnly:!P,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,D).catch(f=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${f.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsPreview||"";D&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:D,mode:"preview",readOnly:!P,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsEdit||"";D&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:D,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsOpenImg||"",x=g.find(f=>f.relativePath===D);!D||!x||n.getTaskFileUrl(e.id,D,x.mimeType).then(f=>{let A={id:x.attachmentId||`file:${e.id}:${D}`,taskId:e.id,ownerKind:"Task",fileName:x.fileName,mimeType:x.mimeType,sizeBytes:x.sizeBytes,isImage:!0,storagePath:x.storagePath,relativePath:x.relativePath,createdAtUtc:x.updatedAtUtc,downloadUrl:f};on(A,n,f)}).catch(f=>y(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${f.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsDownload||"";D&&n.downloadTaskFile(e.id,D).catch(x=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${x.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(S=>{S.onclick=()=>{let D=S.dataset.wsDelete||"";D&&n.deleteTaskFile(e.id,D).then(()=>(y(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${D}`),a.onRefresh())).catch(x=>y(`\u5220\u9664\u5931\u8D25\uFF1A${x.message}`))}})),P&&c){let S=async I=>{if(I.length!==0)try{let z=await an(I,n,{taskId:e.id,maxCount:50,currentCount:p.length});z.length>0&&(y(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${z.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(z){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${z.message}`)}};Pt(c,I=>{S(I)});let D=document.getElementById("detailAddImgBtn"),x=document.getElementById("detailAddFileBtn"),f=document.getElementById("detailAttImgInput"),A=document.getElementById("detailAttFileInput");D&&f&&(D.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let I=f.files?Array.from(f.files):[];I.length>0&&S(I)}),x&&A&&(x.onclick=()=>{A.value="",A.click()},A.onchange=()=>{let I=A.files?Array.from(A.files):[];I.length>0&&S(I)})}let b=document.getElementById("actCreateSub");b&&(b.onclick=()=>a.onCreateSubtask(e.id));let C=document.getElementById("copySessionBtn");C&&(C.onclick=()=>gt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let q=document.getElementById("toggleArchivedSubsBtn");q&&(q.onclick=()=>{wn.has(e.id)?wn.delete(e.id):wn.add(e.id),xs(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(S=>{S.onclick=()=>a.onSelectTask(Number(S.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(S=>{S.onclick=D=>{D.stopPropagation(),a.onSelectTask(Number(S.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await a.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let S=await n.archiveTask(e.id,!0,!1);y(S.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let S=await n.archiveTask(e.id,!0,!0);y(S.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let S=await n.archiveTask(e.id,!1,!1);y(S.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let S=await n.archiveTask(e.id,!1,!0);y(S.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let S=document.getElementById("cancelPolicy").value,D=document.getElementById("cancelCleanWt").checked,x=await n.cancelTask(e.id,S,D),f=Array.isArray(x?.cancelled)?x.cancelled.length:Array.isArray(x?.cancelledIds)?x.cancelledIds.length:1;y(f>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${f-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function Wa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ja(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=en(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Re(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Es(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function Bs(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Ct(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${l}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let k=i.length,p=Es(t,l),h=s(r||""),P=c?` title="${s(c)}"`:"";return p?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(p)}" alt="${h}"${P} loading="lazy" />${h?`<span class="md-img-caption">${h}</span>`:""}</span>`):Bs(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(l)}" alt="${h}"${P} loading="lazy" />${h?`<span class="md-img-caption">${h}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${h||s(l)}]</span>`),`\0MEDIA${k}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let k=i.length,p=s(r),h=c?` title="${s(c)}"`:"",P=Es(t,l);return P?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(P)}"${h}>${p}</a>`):Bs(l)?i.push(`<a href="${s(l)}" target="_blank" rel="noopener noreferrer"${h}>${p}</a>`):l.startsWith("#")?i.push(`<a href="${s(l)}"${h}>${p}</a>`):i.push(`<span class="md-file-ref"${h}>${p} <span class="text-faint mono">(${s(l)})</span></span>`),`\0MEDIA${k}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function Un(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Is(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Un(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Sn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let p=l[1],h=l[2]||"",P=[];for(o++;o<a.length&&!new RegExp(`^\\s*${p[0]}{${p.length},}\\s*$`).test(a[o]);)P.push(a[o]),o++;o<a.length&&o++;let g=h?`<div class="md-code-head"><span>${s(h)}</span></div>`:"";i.push(`<div class="md-code-block">${g}<pre><code>${s(P.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let p=c[1].length;i.push(`<h${p}>${Ct(c[2],n)}</h${p}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let p=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)p.push(a[o].replace(/^\s*>\s?/,"")),o++;let h=p[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(h){let P=h[1].toUpperCase(),g={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},L=[h[2],...p.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${P.toLowerCase()}"><div class="md-alert-title">${g[P]||P}</div><div class="md-alert-body">${Sn(L,t)}</div></div>`)}else i.push(`<blockquote>${Sn(p.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&Is(a[o+1])){let p=Un(r);o+=2;let h=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)h.push(Un(a[o])),o++;let P=p.map(L=>`<th>${Ct(L,n)}</th>`).join(""),g=h.map(L=>`<tr>${p.map((U,M)=>`<td>${Ct(L[M]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${P}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let p=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let h=a[o].replace(/^\s*[-*+]\s+/,""),P=h.match(/^\[( |x|X)\]\s+(.*)$/);if(P){let g=P[1].toLowerCase()==="x";p.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${Ct(P[2],n)}</span></li>`)}else p.push(`<li>${Ct(h,n)}</li>`);o++}i.push(`<ul>${p.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let p=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let h=a[o].replace(/^\s*\d+\.\s+/,"");p.push(`<li>${Ct(h,n)}</li>`),o++}i.push(`<ol>${p.join("")}</ol>`);continue}let k=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&Is(a[o+1]));)k.push(a[o]),o++;i.push(`<p>${k.map(p=>Ct(p,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Mn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`;function Ls(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),k=document.getElementById("docInsertImgBtn"),p=document.getElementById("docInsertImgInput"),h=document.getElementById("docMarkPlanCb"),P=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),L=document.getElementById("docPreviewPane"),U=document.getElementById("docEditorPane"),M=document.getElementById("docEditorTextarea"),W=document.getElementById("docSaveBtn"),V=document.getElementById("docCopyPathBtn"),H=document.getElementById("docDownloadBtn"),X=document.getElementById("closeDocViewerBtn"),O=0,v="",u=null,w="preview",d=!1,$=!1,b="",C="",q,S=()=>t.classList.contains("hidden")||d||w!=="edit"?!1:M.value!==C||i.value.trim()!==b,D=async(j,Q)=>{if(o)try{let F=((await e.listTaskFiles(j)).files||[]).filter(N=>N.isText||N.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...F.map(N=>`<option value="${s(N.relativePath)}">${s(N.relativePath)}</option>`)].join(""),Q&&F.some(N=>N.relativePath.toLowerCase()===Q.toLowerCase())){let N=F.find(T=>T.relativePath.toLowerCase()===Q.toLowerCase());o.value=N?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},x=(j,Q)=>{j.querySelectorAll("img[data-md-rel-img]").forEach(ae=>{let F=ae.dataset.mdRelImg||"";F&&e.getTaskFileUrl(Q,F).then(N=>{ae.src=N,ae.style.cursor="zoom-in",ae.onclick=()=>{let T={id:`file:${Q}:${F}`,ownerKind:"Task",fileName:F.split("/").pop()||F,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:F,createdAtUtc:"",downloadUrl:N};on(T,e,N)}}).catch(()=>{ae.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${F}]`})}),j.querySelectorAll("a[data-md-rel-link]").forEach(ae=>{ae.onclick=F=>{F.preventDefault();let N=ae.dataset.mdRelLink||"";if(!N)return;let T=N.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(T)?R({taskId:Q,taskTitle:v,relativePath:N,mode:"preview",readOnly:d,onSaved:q}):e.downloadTaskFile(Q,N).catch(G=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${G.message}`))}})},f=()=>{let j=(i.value||u?.relativePath||"").trim(),Q=M.value;!j||/\.(md|markdown)$/i.test(j)?(L.innerHTML=Q.trim()?`<article class="md-body">${Sn(Q,{currentRelativePath:j})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',x(L,O)):L.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(j)}</span></div><pre><code>${s(Q)}</code></pre></div>`},A=()=>{let j=!d;l.classList.toggle("hidden",!j),W.classList.toggle("hidden",!j||w!=="edit"),c.classList.toggle("hidden",!j||w!=="edit"),k.classList.toggle("hidden",!j||w!=="edit"),g.classList.toggle("hidden",!j||w!=="edit"),r.classList.toggle("active",w==="preview"),l.classList.toggle("active",w==="edit"),i.readOnly=!j||!$&&w==="preview",w==="preview"?(L.classList.remove("hidden"),U.classList.add("hidden"),f()):(L.classList.add("hidden"),U.classList.remove("hidden"),M.focus())},I=j=>{let Q=M.selectionStart??M.value.length,ae=M.selectionEnd??M.value.length,F=M.value.slice(0,Q),N=M.value.slice(ae);M.value=`${F}${j}${N}`;let T=Q+j.length;M.selectionStart=T,M.selectionEnd=T,M.focus()},z=async j=>{if(!O||d||j.length===0)return;let Q=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let ae of j)try{let F=(ae.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),N=Q?`${Q}/assets/${F}`:`assets/${F}`,T=await e.uploadAttachment(ae,{taskId:O,relativePath:N,overwrite:!0}),E=T.relativePath||N,G=Q&&E.startsWith(`${Q}/`)?`./${E.slice(Q.length+1)}`:`./${E}`,ne=T.isImage?`
![${T.fileName}](${G})
`:`
[${T.fileName}](${G})
`;I(ne),y(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${E}`)}catch(F){y(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${F.message}`)}},_=async()=>{let j=i.value.trim();if(!j){y("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}W.disabled=!0;try{let Q=await e.writeTaskTextFile(O,j,{content:M.value,markAsPlan:h.checked,markAsWalkthrough:P.checked});u=Q.file,$=!1,i.value=Q.file.relativePath,b=Q.file.relativePath,C=M.value,a.textContent=Q.file.storagePath,y(`\u5DF2\u4FDD\u5B58 ${Q.file.relativePath}`),D(O,Q.file.relativePath),q&&await q(),w="preview",A()}catch(Q){y(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${Q.message}`)}finally{W.disabled=!1}},R=async j=>{if(O=j.taskId,v=j.taskTitle,d=!!j.readOnly,q=j.onSaved,u=null,n.textContent=`\u5DE5\u5355 #${j.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${j.taskTitle}`,h.checked=!!j.defaultMarkAsPlan,P.checked=!!j.defaultMarkAsWalkthrough,D(j.taskId,j.relativePath),j.relativePath){i.value=j.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",L.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',we("docViewerModal");try{let Q=await e.readTaskTextFile(j.taskId,j.relativePath);u=Q.file,$=!1,i.value=Q.file.relativePath,a.textContent=Q.file.storagePath,M.value=Q.content,b=Q.file.relativePath,C=Q.content,h.checked=j.defaultMarkAsPlan||Q.file.role==="plan",P.checked=j.defaultMarkAsWalkthrough||Q.file.role==="walkthrough",w=d?"preview":j.mode||"preview"}catch(Q){!d&&j.mode==="edit"?($=!0,M.value=j.initialTemplate==="walkthrough"?Mn:j.initialTemplate==="plan"?Cs:"",b=i.value.trim(),C=M.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",w="edit"):(L.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(Q.message)}</div>`,w="preview")}}else $=!0,i.value=j.initialTemplate==="walkthrough"?"walkthrough.md":j.initialTemplate==="plan"?"plan.md":"docs/notes.md",M.value=j.initialTemplate==="walkthrough"?Mn:j.initialTemplate==="plan"?Cs:`# \u6587\u6863\u6807\u9898

`,b=i.value.trim(),C=M.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",w=d?"preview":"edit",we("docViewerModal");A()},Z=()=>{ke("docViewerModal")};return Pe({id:"docViewerModal",onClose:Z,hasUnsavedChanges:S,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let j=o.value;if(!(!j||!O)){if(S()){y("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=u?.relativePath||"";return}R({taskId:O,taskTitle:v,relativePath:j,mode:"preview",readOnly:d,onSaved:q})}}),r.onclick=()=>{w="preview",A()},l.onclick=()=>{d||(w="edit",A())},c.onclick=()=>{M.value.trim()&&!M.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?I(`

${Mn}`):M.value.trim()||(M.value=Mn),P.checked=!0,i.value.trim()||(i.value="walkthrough.md")},k.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let j=p.files?Array.from(p.files):[];j.length>0&&z(j)},Pt(M,j=>{z(j)}),M.addEventListener("paste",j=>{let Q=_t(j.clipboardData);Q.length>0&&(j.preventDefault(),z(Q))}),M.addEventListener("keydown",j=>{(j.ctrlKey||j.metaKey)&&j.key.toLowerCase()==="s"&&(j.preventDefault(),!d&&w==="edit"&&_())}),W.onclick=()=>{_()},V.onclick=()=>{let j=u?.storagePath||i.value.trim();j&&gt(j,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},H.onclick=()=>{let j=u?.relativePath||i.value.trim();!j||!O||e.downloadTaskFile(O,j).catch(Q=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${Q.message}`))},X.onclick=Z,{openDocument:R,close:Z}}var As=null;function Rs(){As===null&&(As=window.setInterval(Kt,1e3))}function Kt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let c=l/1e3,k=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ke(c)})${r}`):k>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u7EA6\u5269 ${Ke(k)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${Ke(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${Ke(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${c}%`})}function Hs(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),k=document.getElementById("logAutoRefreshCb"),p=document.getElementById("logRefreshLiveBtn"),h=document.getElementById("logLiveMeta"),P=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),L=document.getElementById("logFileSelect"),U=document.getElementById("logTailLinesSelect"),M=document.getElementById("logRefreshFileBtn"),W=document.getElementById("logCopyPathBtn"),V=document.getElementById("logFileMeta"),H=document.getElementById("logFileContent"),X=document.getElementById("closeLogViewerBtn"),O="live",v=null,u=[],w="",d=()=>{v!==null&&(window.clearInterval(v),v=null)},$=()=>{d(),!t.classList.contains("hidden")&&O==="live"&&k.checked&&(v=window.setInterval(()=>{q()},3e3))},b=I=>{O=I,n.classList.toggle("active",I==="live"),a.classList.toggle("active",I==="files"),i.classList.toggle("hidden",I!=="live"),o.classList.toggle("hidden",I!=="files"),$()},C=I=>{if(I.length===0){P.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let z=[...I].reverse();P.innerHTML=z.map(_=>{let R=(_.level||"Information").toLowerCase(),Z=R==="error"||R==="critical"?"log-lvl-err":R==="warning"?"log-lvl-warn":R==="debug"||R==="trace"?"log-lvl-dbg":"log-lvl-inf",j=(_.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Z}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Re(_.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(_.level)}</span>
            <span class="mono text-muted" title="${s(_.category)}">${s(j)}</span>
            ${_.taskId?`<span class="tag tag-parent">#${_.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(_.message)}</div>
          ${_.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(_.exception)}</pre></details>`:""}
        </div>
      `}).join("")},q=async()=>{try{let I=l.value.trim().replace(/^#/,""),z=I&&/^\d+$/.test(I)?Number(I):void 0,_=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:z,limit:300});h.textContent=`\u5171 ${_.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${_.logsDirectory}`,C(_.entries||[])}catch(I){h.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${I.message}`}},S=async(I,z)=>{try{let _=g.value||"all",R=await e.listLogFiles(_);if(u=R.files||[],u.length===0){L.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',V.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${R.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${R.testLogsDirectory}`,H.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(L.innerHTML=u.map(Z=>{let j=(Z.sizeBytes/1024).toFixed(1),Q=Z.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ae=`${Z.kind}::${Z.fileName}`;return`<option value="${s(ae)}">${s(Q)} ${s(Z.fileName)} (${j} KB)</option>`}).join(""),I&&z){let Z=`${I}::${z}`,j=u.find(Q=>`${Q.kind}::${Q.fileName}`.toLowerCase()===Z.toLowerCase());j&&(L.value=`${j.kind}::${j.fileName}`)}await D()}catch(_){V.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${_.message}`}},D=async()=>{let I=L.value;if(!I||!I.includes("::"))return;let[z,_]=I.split("::"),R=Number(U.value)||400;H.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Z=await e.readLogFileTail(z==="test"?"test":"server",_,R);w=Z.file.fullPath,V.textContent=`${Z.file.fullPath} \xB7 \u5171 ${Z.totalLines} \u884C${Z.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${R} \u884C\uFF09`:""}`,H.textContent=Z.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",H.scrollTop=H.scrollHeight}catch(Z){H.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Z.message}`}},x=async I=>{l.value=I?String(I):"",we("logViewerModal"),b("live"),await q()},f=async(I,z)=>{g.value=I,we("logViewerModal"),b("files"),await S(I,z)},A=()=>{d(),ke("logViewerModal")};return Pe({id:"logViewerModal",onClose:A}),n.onclick=()=>{b("live"),q()},a.onclick=()=>{b("files"),S()},r.onchange=()=>{q()},p.onclick=()=>{q()},k.onchange=$,c.addEventListener("keydown",I=>{I.key==="Enter"&&q()}),l.addEventListener("keydown",I=>{I.key==="Enter"&&q()}),g.onchange=()=>{S()},L.onchange=()=>{D()},U.onchange=()=>{D()},M.onclick=()=>{D()},W.onclick=()=>{w?gt(w,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):y("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},X.onclick=A,{openLiveLogs:x,openLogFile:f,close:A}}function Ds(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),k=document.getElementById("maintModelId"),p=document.getElementById("maintModelName"),h=document.getElementById("maintModelDesc"),P=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),L=document.getElementById("cleanAllWorktreesBtn"),U=document.getElementById("cleanDeleteBranches"),M=null,W=[],V=()=>{if(!M)return;let O=i.value||qe(M),v=M.adapters?.find(w=>w.name===O);if(o){let w=!!v?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!w)}let u=M.modelsByAdapter?.[O]||[];l.innerHTML=u.length>0?u.map(w=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(w.displayName)}</strong>
              <span class="tag mono">${s(w.modelId)}</span>
              <span class="tag">${s(w.source)}</span>
              ${w.description?`<span class="task-id">${s(w.description)}</span>`:""}
            </div>
            ${w.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(w.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(w=>{w.onclick=()=>{let d=w.dataset.delModel;(async()=>{try{await e.deleteModel(O,d),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${d}`),await t()}catch($){y(`\u5220\u9664\u5931\u8D25\uFF1A${$.message}`)}})()}})},H=()=>{if(W.length===0){P.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}P.innerHTML=W.map((O,v)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(O.worktreePath)}</div>
          <div class="task-id">${s(O.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(O.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${v}">\u6E05\u7406</button>
      </div>
    `).join(""),P.querySelectorAll("[data-clean-idx]").forEach(O=>{O.onclick=()=>{let v=W[Number(O.dataset.cleanIdx)];v&&(async()=>{try{let u=await e.cleanupOrphanWorktrees([v.worktreePath],U.checked);y(`\u5DF2\u6E05\u7406 ${u.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await X()}catch(u){y(`\u6E05\u7406\u5931\u8D25\uFF1A${u.message}`)}})()}})},X=async()=>{P.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{W=await e.listOrphanWorktrees(),H()}catch(O){P.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(O.message)}</div>`}};return Pe({id:"maintModal",onClose:()=>ke("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ke("maintModal"),i.onchange=V,o&&(o.onclick=()=>{let O=i.value||qe(M);O&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let v=await e.refreshAdapterModels(O);y(`\u5DF2\u5237\u65B0 ${O} \u6A21\u578B\u5217\u8868\uFF08${(v.models||[]).length} \u4E2A\uFF09`),await t()}catch(v){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${v.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{ke("maintModal"),n()}),g.onclick=()=>{X()},L.onclick=()=>{(async()=>{try{let O=await e.cleanupOrphanWorktrees([],U.checked);y(`\u5171\u6E05\u7406 ${O.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await X()}catch(O){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${O.message}`)}})()},c.addEventListener("submit",O=>{O.preventDefault(),(async()=>{try{let v=i.value||qe(M);await e.saveModel(v,k.value.trim(),p.value.trim(),h.value.trim()),c.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(v){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${v.message}`)}})()}),{open(O){M=O;let v=qe(O);i.innerHTML=O.adapters.map(u=>`<option value="${s(u.name)}" ${u.name===v?"selected":""}>${s(u.displayName||u.name)}</option>`).join(""),V(),we("maintModal"),X()},refresh(O){M=O,a.classList.contains("hidden")||V()}}}var Va=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Tt=null,Qt=!1,kt=null,Gt=!1;function _a(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function za(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ye(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Tt&&e.presets.find(d=>d.id===Tt)||null,l=kt&&e.rules.find(d=>d.id===kt)||null,c=e.presets.length>0?e.presets.map(d=>{let $=e.activePresetId===d.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${$?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(d.name)}</strong>
                ${$?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${d.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(d.description)}</div>`:""}
              <div class="card-meta">${za(d)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(d.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',k=new Map(e.presets.map(d=>[d.id,d])),p=e.rules.length>0?e.rules.map(d=>{let $=k.get(d.presetId),b=d.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":d.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${d.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(b)}</span>
                <span class="tag">${s(_a(d.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s($?$.name:d.presetId)}</strong>
                ${d.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(d.name||"")}${d.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Re(d.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(d.id)}" data-next-enabled="${d.enabled?"0":"1"}">${d.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(d.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(d.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',h=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(d=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${d.triggerSource==="schedule"?"tag-branch":""}">${d.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(d.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(d.summary)}</span>
            ${d.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${s(d.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Re(d.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',P=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",g=Qt?`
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
            <option value="keep" ${P==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${P==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${P==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",L=l?.daysOfWeek||[1,2,3,4,5],U=Gt?`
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
          ${Va.map(d=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${d.value}" ${L.includes(d.value)?"checked":""} />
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
      ${h}
    </div>
  `;let M=n.querySelector("#perfPlanGlobalEnabled");M&&(M.onchange=()=>{t.onSetEnabled(M.checked).then(d=>{t.onShowToast(d.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ye(d,t)}).catch(d=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${d.message}`))});let W=n.querySelector("#perfApplyTemplateBtn");W&&(W.onclick=async()=>{let d=e.presets.length>0||e.rules.length>0,$=!1;if(d){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;$=!1}try{let b=await t.onApplyTemplate($);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ye(b,t)}catch(b){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${b.message}`)}});let V=n.querySelector("#perfAddPresetBtn");V&&(V.onclick=()=>{Tt=null,Qt=!0,Ye(e,t)});let H=n.querySelector("#perfCancelPresetFormBtn");H&&(H.onclick=()=>{Tt=null,Qt=!1,Ye(e,t)});let X=n.querySelector("#perfPresetForm");X&&(X.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfPresetName")?.value||"").trim(),b=(n.querySelector("#perfPresetDesc")?.value||"").trim(),C=n.querySelector("#perfPresetDispatch")?.value||"keep",q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),S=(n.querySelector("#perfPresetCores")?.value||"").trim(),D=(n.querySelector("#perfPresetConc")?.value||"").trim(),x=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),f={id:Tt||"",name:$,description:b,dispatchPaused:C==="pause"?!0:C==="resume"?!1:null,maxCpuPerformancePercent:q!==""?Number(q):null,testMaxCpuCores:S!==""?Number(S):null,maxConcurrency:D!==""?Number(D):null,maxConcurrentTestRuns:x!==""?Number(x):null};try{let A=await t.onSavePreset(f);Tt=null,Qt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${$}\u300D`),Ye(A,t)}catch(A){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${A.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"";d.disabled=!0;try{let b=await t.onApplyPreset($,!1);t.onShowToast(b.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${b.record.presetName}\u300D\uFF1A${b.record.summary}`:`\u9884\u8BBE\u300C${b.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${b.record.errorMessage||b.record.summary}`),Ye(b.snapshot,t)}catch(b){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${b.message}`)}finally{d.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(d=>{d.onclick=()=>{Tt=d.dataset.presetId||null,Qt=!0,Ye(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.presetId||"",b=e.presets.find(q=>q.id===$);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${b?.name||$}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let q=await t.onDeletePreset($);Tt===$&&(Tt=null,Qt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ye(q,t)}catch(q){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}}});let O=n.querySelector("#perfAddRuleBtn");O&&(O.onclick=()=>{kt=null,Gt=!0,Ye(e,t)});let v=n.querySelector("#perfCancelRuleFormBtn");v&&(v.onclick=()=>{kt=null,Gt=!1,Ye(e,t)});let u=d=>{n.querySelectorAll(".perf-rule-day-cb").forEach($=>{$.checked=d.includes(Number($.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>u([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>u([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>u([0,6]));let w=n.querySelector("#perfRuleForm");w&&(w.onsubmit=async d=>{d.preventDefault();let $=(n.querySelector("#perfRuleTime")?.value||"").trim(),b=n.querySelector("#perfRulePreset")?.value||"",C=(n.querySelector("#perfRuleName")?.value||"").trim(),q=n.querySelector("#perfRuleNotify")?.checked??!0,S=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(D=>D.checked).map(D=>Number(D.value));try{let D=await t.onSaveRule({id:kt||"",name:C,enabled:l?.enabled??!0,presetId:b,daysOfWeek:S,timeOfDay:$,notifyOnTrigger:q});kt=null,Gt=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ye(D,t)}catch(D){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${D.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"",b=d.dataset.nextEnabled==="1";try{let C=await t.onToggleRule($,b);t.onShowToast(b?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ye(C,t)}catch(C){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${C.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(d=>{d.onclick=()=>{kt=d.dataset.ruleId||null,Gt=!0,Ye(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(d=>{d.onclick=async()=>{let $=d.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let C=await t.onDeleteRule($);kt===$&&(kt=null,Gt=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ye(C,t)}catch(C){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${C.message}`)}}})}function Fs(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,c=r.name===t?1:0;if(l!==c)return c-l;let k=o.isAvailable?1:0,p=r.isAvailable?1:0;return k!==p?p-k:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,k=!!o.capabilities?.supportsDynamicModelSync,p=!!o.capabilities?.supportsConnectionConfig,h=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",P=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",g=c||k||p?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${k?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${p?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${s(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${P}
            ${h}
          </div>
          ${g}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Ns(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Ka(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Qa(e){return`pwsh -File "${e}"`}function Ga(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function Os(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,c=e.offsetHeight||0,p=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-l,h=Math.max(r,i-l-r),P=Math.max(r,Math.min(p,h));e.style.left=`${Math.round(P)}px`,e.style.right="auto";let g=a.bottom+6,L=g;if(c>0&&g+c>o-r&&a.top-c-6>=r)L=a.top-c-6;else{let U=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),M=Math.max(r,o-U-r);L=Math.max(r,Math.min(g,M))}e.style.top=`${Math.round(L)}px`}function qn(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],l=i?.running||[],c=i?.queued||[],k=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,p=o?l.find(H=>H.taskId===o.taskId&&H.kind==="MergeVerify"):void 0,h=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${kn(o,void 0,p)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',P=r.length>0?r.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${H.queuePosition}</strong> <span class="task-key task-key-sm">#${H.taskId}</span> ${s(H.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${H.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${H.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${H.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Fe(H.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${H.priority}</span>
          </div>
        </div>
      `).join(""):"",g=l.length>0?l.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${H.taskId}</span> <strong>${s(H.taskTitle)}</strong></span>
          </div>
          ${ln(H,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',L=c.length>0?c.map(H=>`
        <div class="queue-entry" data-pop-task="${H.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${H.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${H.taskId}</span> ${s(H.taskTitle)}</span>
            <span class="test-progress-meta">${H.estimatedRemainingMs?`\u7EA6\u7B49 ~${Fe(H.estimatedRemainingMs)}`:s(H.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",U=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",M=(i?.diagnostics||[]).filter(H=>H.severity==="Warning"||H.severity==="Error"),W=M.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${M.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(M[0].title)}</span>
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
    ${W}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${h}
        ${P?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${P}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${k} \xB7 \u961F ${c.length}</span>
        </div>
        ${g}
        ${L?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${L}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(H=>{H.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(H.dataset.popTask))}});let V=e.querySelector("#popUnlockMergeBtn");if(V&&a?.mergeLockTaskId){let H=a.mergeLockTaskId;V.onclick=()=>{(async()=>await Ve(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${H} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let H of["popOpenProfilerBtn","popBannerProfilerBtn"]){let X=e.querySelector(`#${H}`);X&&n.onOpenTestProfilerModal&&(X.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function xn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,k=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,p=Math.max(1,i?.totalLogicalProcessors??16),h=i?.testMaxCpuCores??0,P=h>0&&h<p?`${h}/${p}`:`\u4E0D\u9650(${p})`,g=o.find(f=>f.name==="antigravity"),L=e.dataset.antigravityConnectOpen==="1",U=Ka(t),M=Qa(U),W=Ga(U),V=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",H=Fs(o,V,L),X=l&&i?`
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
          <span class="stepper-val">${P}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${X}
    ${Ja(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${V?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(V)}</span>`:""}
      </div>
      ${H}
      ${g?`
      <div id="resAntigravityForm" class="${L?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(W)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(M)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(U)}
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
  `;let O=e.querySelector("#resDecConc");O&&(O.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let v=e.querySelector("#resIncConc");v&&(v.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let u=e.querySelector("#resDecTest");u&&(u.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,k-1))});let w=e.querySelector("#resIncTest");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,k+1))});let d=e.querySelector("#resDecCores");d&&(d.onclick=()=>{if(p<=1)return;let f=h<=0||h>=p?p-1:Math.max(1,h-1);n.onUpdateRuntime(void 0,void 0,void 0,f)});let $=e.querySelector("#resIncCores");$&&($.onclick=()=>{if(h<=0||h>=p)return;let f=h+1>=p?0:h+1;n.onUpdateRuntime(void 0,void 0,void 0,f)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(f=>{f.onclick=()=>{let A=f.dataset.presetId||"";!A||!n.onApplyPerformancePreset||(f.disabled=!0,n.onApplyPerformancePreset(A).finally(()=>{f.disabled=!1}))}});let b=e.querySelector("#resProbeAntigravityBtn");b&&(b.onclick=()=>{n.onProbeAntigravity&&(b.disabled=!0,b.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{b.disabled=!1,b.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let C=e.querySelector("#resToggleConnectBtn"),q=e.querySelector("#resAntigravityForm");C&&q&&(C.onclick=()=>{let f=q.classList.contains("hidden");e.dataset.antigravityConnectOpen=f?"1":"0",q.classList.toggle("hidden",!f),C.textContent=f?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let S=e.querySelector("#resCopyChatPromptBtn");S&&(S.onclick=()=>{navigator.clipboard?.writeText(W).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${W}`)})});let D=e.querySelector("#resCopySyncCmdBtn");D&&(D.onclick=()=>{navigator.clipboard?.writeText(M).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${M}`)})});let x=e.querySelector("#resAgSubmitBtn");x&&(x.onclick=()=>{if(!n.onConnectAntigravity)return;let f=e.querySelector("#resAgAddress")?.value.trim()??"",A=e.querySelector("#resAgToken")?.value.trim()??"",I=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!f||!A){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}x.disabled=!0,x.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:f,csrfToken:A,projectId:I||void 0}).then(z=>{z?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{x.disabled=!1,x.textContent="\u8FDE\u63A5"})}),Ns(e,n)}function Ja(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var Us=!1,ve=null;function un(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Pn(e){if(!ve)return;let t=ve.resolve;ve=null,ke("pathPickerModal"),t(e)}async function ht(e){if(!ve)return;let t=un();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ve.transport.browseFileSystem({path:e,mode:ve.mode,includeHidden:ve.includeHidden});if(!ve)return;ve.lastResult=n,ve.currentPath=n.currentPath||"",ve.mode==="directory"&&(ve.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),jn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function jn(){if(!ve||!ve.lastResult)return;let e=un(),t=ve.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ve.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${se(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{ht(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${se("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";ht(r==="__roots__"?"__roots__":r)}});let a=ve.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(ve?.selectedPath&&ve.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),l=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",k=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",p=o.isDirectory||ve?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",h=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${se(l,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${k}
              ${h}
              ${p}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",l=o.dataset.ppDir==="1";o.onclick=()=>{ve&&(l?ht(r):(ve.selectedPath=r,Wn(),jn()))},o.ondblclick=()=>{ve&&(!l||ve.mode==="directory")&&Pn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),ve&&(ve.selectedPath=o.dataset.ppSelect||"",Wn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let c=(l.dataset.ppRow||"").toLowerCase()===ve?.selectedPath.toLowerCase();l.classList.toggle("is-selected",c)}))}})),Wn()}function Wn(){if(!ve)return;let e=un(),t=ve.selectedPath||ve.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Za(){if(Us)return;Us=!0;let e=un();Pe({id:"pathPickerModal",onClose:()=>{if(ve){let n=ve.resolve;ve=null,n(null)}}}),e.closeBtn.onclick=()=>Pn(null),e.cancelBtn.onclick=()=>Pn(null),e.confirmBtn.onclick=()=>{let n=ve?.selectedPath||ve?.currentPath||"";n&&Pn(n)},e.goBtn.onclick=()=>{ht(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),ht(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ve?.lastResult&&ht(ve.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{ht("__roots__")},e.refreshBtn.onclick=()=>{ve&&ht(ve.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ve&&(ve.includeHidden=e.hiddenCb.checked,ht(ve.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ve&&(ve.filterText=e.filterInput.value,jn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ve||!ve.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){y("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await ve.transport.createDirectory(ve.currentPath,n);e.newFolderWrap.classList.add("hidden"),y(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await ht(a.fullPath)}catch(a){y(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Ya(e,t={}){Za(),ve&&(ve.resolve(null),ve=null);let n=un();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{ve={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},we("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),ht(t.initialPath?.trim()||void 0)})}function pn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${se("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Ya(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Xa(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function qs(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function Ws(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function En(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let l=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${qs(r.vcsKind)}
              ${Ws(r)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${se("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${a.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${se("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${se("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function js(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${s(l)}\uFF09`:""}</option>`,...i.map(M=>{let W=M.displayName||M.name,V=M.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(M.name)}"${r===M.name?" selected":""}>${s(W)} (${V})</option>`})].join(""),k=i.map(M=>`
    <span class="tag ${M.isAvailable?"tag-hash":""}" title="${s(M.statusSummary)}">
      ${s(M.displayName||M.name)}: ${M.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <h3>${se("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${se("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${se("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u6863\u4F4D\uFF08Harness\uFF09</span></h3>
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
  `,pn(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),pn(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let p=e.querySelector("#emptyAddRepoForm");p.onsubmit=M=>{M.preventDefault();let W=e.querySelector("#emptyAddRepoBtn"),V=e.querySelector("#emptyAddRepoPath").value.trim(),H=e.querySelector("#emptyAddRepoName").value.trim(),X=e.querySelector("#emptyAddRepoBranch").value.trim(),O=e.querySelector("#emptyAddInitGit").checked;V&&(W.disabled=!0,W.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:V,name:H||void 0,baseBranch:X||void 0,createDirectory:!1,initializeGit:O,createInitialCommit:!0,activate:!0}).then(async v=>{y(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${v.repository.name}`),await a.onRepositoryChanged()}).catch(v=>{y(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${v.message}`)}).finally(()=>{W.disabled=!1,W.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let h=e.querySelector("#emptyCreateRepoForm");h.onsubmit=M=>{M.preventDefault();let W=e.querySelector("#emptyCreateRepoBtn"),V=e.querySelector("#emptyCreateRepoPath").value.trim(),H=e.querySelector("#emptyCreateRepoName").value.trim(),X=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",O=e.querySelector("#emptyCreateInitCommit").checked;V&&(W.disabled=!0,W.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:V,name:H||void 0,baseBranch:X,createDirectory:!0,initializeGit:!0,createInitialCommit:O,activate:!0}).then(async v=>{y(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${v.repository.name}`),await a.onRepositoryChanged()}).catch(v=>{y(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${v.message}`)}).finally(()=>{W.disabled=!1,W.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let P=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),L=e.querySelector("#emptyPrefModelHost"),U=rt(L,{transport:n,boardState:t,adapterName:g.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{U.setState({adapterName:g.value})},P.onsubmit=M=>{M.preventDefault();let W=g.value,V=U.getValue();n.updateUserConfig({defaultAdapter:W,defaultModel:V}).then(async()=>{y("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(H=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${H.message}`)})}}function Vs(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,c=[],k=null,p=null,h=[],P=()=>{for(let V of h)V.destroy();h=[]},g=()=>{P(),ke("repoManagerModal")};Pe({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,i.onclick=()=>{r="repos",U()},o.onclick=()=>{r="user",U()};async function L(V){l=V;try{let H=await e.listRepositories();c=H.repositories||[],k=H.activeRepositoryId||null,p=H.userConfig||V?.userConfig||null}catch{c=V?.repositories||[],k=V?.activeRepositoryId||null,p=V?.userConfig||null}U()}function U(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?M():W()}function M(){P();let V=l?.adapters||[],H=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(v=>{let u=!!(k&&v.id===k),w=v.configuredDefaultAdapter||"",d=[`<option value=""${w?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${p?.effectiveDefaultAdapter?`\uFF08${s(p.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...V.map(q=>{let S=q.displayName||q.name;return`<option value="${s(q.name)}"${w.toLowerCase()===q.name.toLowerCase()?" selected":""}>${s(S)}\uFF08${q.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),$=!!(v.configuredDefaultAdapter||v.configuredDefaultModel),b=v.effectiveDefaultAdapter||p?.effectiveDefaultAdapter||"-",C=v.effectiveDefaultModel||p?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${u?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(v.name)}</strong>
                <span class="tag">${s(v.baseBranch||"main")}</span>
                ${qs(v.vcsKind)}
                ${Ws(v)}
                ${$?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(b)} / ${s(C)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${u?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${v.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${v.loadError?`<span class="tag tag-warn" title="${s(v.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${v.activeTaskCount} \xB7 \u8FD0\u884C ${v.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(v.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(v.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(v.id)}">${d}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(v.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(v.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${$?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(v.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(b)}</code> / <code>${s(C)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(v.id)}" ${v.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(v.id)}" ${v.requireParentAuditRound!==!1?"checked":""} />
                <span>\u7236\u5355\u6536\u5C3E\u524D\u542F\u7528\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u987B\u6D3E\u72EC\u7ACB\u5B50\u4EE3\u7406\u5FAA\u73AF\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u3001\u6E05\u7406\u6280\u672F\u503A\u4E0E\u7A0B\u5E8F\u8FB9\u754C\u76F4\u5230\u5171\u8BC6\uFF0C\u9ED8\u8BA4\u5F00\u542F\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${s(v.id)}">
                    <option value="Agent"${(v.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${v.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${v.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${s(v.id)}">
                    <option value="EnforceWhenDeclared"${(v.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${v.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${v.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${v.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${s(v.id)}">
                    <option value="Auto"${(v.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${v.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${v.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(v.id)}" ${v.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(v.id)}" value="${s((v.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(v.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${u?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(v.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(v.id)}" data-mgr-name="${s(v.name)}">\u79FB\u9664</button>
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
    `;for(let v of c){let u=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(v.id)}"]`),w=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(v.id)}"]`),d=a.querySelector(`[data-mgr-save-model="${CSS.escape(v.id)}"]`),$=a.querySelector(`[data-mgr-reset-model="${CSS.escape(v.id)}"]`);if(!u||!w||!d)continue;let b=rt(w,{transport:e,boardState:l,adapterName:u.value||"auto",value:v.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});h.push(b),u.onchange=()=>{b.setState({adapterName:u.value||"auto"})},d.onclick=()=>{d.disabled=!0,d.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(v.id,{defaultAdapter:u.value,defaultModel:b.getValue()}).then(async C=>{c=C.repositories||c;let q=C.syncedTaskCount??0,S=q>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${q} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u5DF2\u4FDD\u5B58\u300C${C.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${S}`),await t.onUserConfigUpdated(),M()}).catch(C=>{y(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{d.disabled=!1,d.textContent="\u4FDD\u5B58\u6A21\u578B"})},$&&($.onclick=()=>{$.disabled=!0,e.updateRepositorySettings(v.id,{defaultAdapter:"",defaultModel:""}).then(async C=>{c=C.repositories||c;let q=C.syncedTaskCount??0,S=q>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${q} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u5DF2\u6062\u590D\u300C${C.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${S}`),await t.onUserConfigUpdated(),M()}).catch(C=>{y(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{$.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(v=>{v.onchange=()=>{let u=v.dataset.mgrWtToggle||"";if(!u)return;let w=v.checked;v.disabled=!0,e.updateRepositorySettings(u,{requireWalkthrough:w}).then(async d=>{c=d.repositories||c,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${d.repository.name}\u300D${w?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(d=>{v.checked=!w,y(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(v=>{v.onchange=()=>{let u=v.dataset.mgrAuditToggle||"";if(!u)return;let w=v.checked;v.disabled=!0,e.updateRepositorySettings(u,{requireParentAuditRound:w}).then(async d=>{c=d.repositories||c,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${d.repository.name}\u300D${w?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(d=>{v.checked=!w,y(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(v=>{let u=v.dataset.mgrReviewPolicy||"",w=v.value;v.dataset.prev=w,v.onchange=()=>{if(!u)return;let d=v.value,$=v.dataset.prev||"Agent";v.disabled=!0,e.updateRepositorySettings(u,{reviewPolicy:d}).then(async b=>{c=b.repositories||c,v.dataset.prev=d,y(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{v.value=$,y(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(v=>{let u=v.dataset.mgrScopeMode||"",w=v.value;v.dataset.prev=w,v.onchange=()=>{if(!u)return;let d=v.value,$=v.dataset.prev||"EnforceWhenDeclared";v.disabled=!0,e.updateRepositorySettings(u,{scopeEnforcement:d}).then(async b=>{c=b.repositories||c,v.dataset.prev=d,y(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated()}).catch(b=>{v.value=$,y(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(v=>{let u=v.dataset.mgrIsolationMode||"",w=v.value;v.dataset.prev=w,v.onchange=()=>{if(!u)return;let d=v.value,$=v.dataset.prev||"Auto";v.disabled=!0,e.updateRepositorySettings(u,{workspaceIsolationMode:d}).then(async b=>{c=b.repositories||c,v.dataset.prev=d,y(`\u5DF2\u5C06\u300C${b.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${d}`),await t.onUserConfigUpdated(),await L(l)}).catch(b=>{v.value=$,y(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(v=>{v.onchange=()=>{let u=v.dataset.mgrSelfExpand||"";if(!u)return;let w=v.checked;v.disabled=!0,e.updateRepositorySettings(u,{allowAgentSelfExpandScope:w}).then(async d=>{c=d.repositories||c,y(`\u5DF2\u4E3A\u300C${d.repository.name}\u300D${w?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(d=>{v.checked=!w,y(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${d.message}`)}).finally(()=>{v.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(v=>{let u=v.dataset.mgrSaveScopes||"",w=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(u)}"]`),d=()=>{if(!u||!w)return;let $=Xa(w.value);v.disabled=!0,v.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(u,{defaultAllowedScopes:$}).then(async b=>{c=b.repositories||c;let C=b.repository.defaultAllowedScopes||[];w.value=C.join(", "),y(C.length>0?`\u5DF2\u4FDD\u5B58\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${C.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${b.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(b=>{y(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{v.disabled=!1,v.textContent="\u4FDD\u5B58\u8303\u56F4"})};v.onclick=d,w&&(w.onkeydown=$=>{$.key==="Enter"&&($.preventDefault(),d())})}),a.querySelectorAll("[data-mgr-switch]").forEach(v=>{v.onclick=()=>{let u=v.dataset.mgrSwitch||"";u&&(v.disabled=!0,e.switchRepository(u).then(async w=>{y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${w.repository.name}`),g(),await t.onRepositoryChanged()}).catch(w=>{y(`\u5207\u6362\u5931\u8D25\uFF1A${w.message}`),v.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(v=>{v.onclick=()=>{let u=v.dataset.mgrRemove||"",w=v.dataset.mgrName||u;u&&(async()=>{if(await Ve(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${w}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(u,!1),y(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${w}`),await t.onRepositoryChanged(),await L(l)}catch($){let b=$.message;if(b.includes("force=true")){if(!await Ve(`${b}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(u,!0),y(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${w}`),await t.onRepositoryChanged(),await L(l)}else y(`\u79FB\u9664\u5931\u8D25\uFF1A${b}`)}})()}});let X=a.querySelector("#mgrRepoPath");pn(X,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let O=a.querySelector("#mgrAddRepoForm");O.onsubmit=v=>{v.preventDefault();let u=a.querySelector("#mgrAddRepoSubmitBtn"),w=a.querySelector("#mgrRepoPath").value.trim(),d=a.querySelector("#mgrRepoName").value.trim(),$=a.querySelector("#mgrRepoBranch").value.trim(),b=a.querySelector("#mgrVcsKind")?.value||"Auto",C=a.querySelector("#mgrIsolationMode")?.value||"Auto",q=a.querySelector("#mgrCreateDir").checked,S=a.querySelector("#mgrInitGit").checked||q&&(b==="Auto"||b==="Git"),D=a.querySelector("#mgrInitCommit").checked;w&&(u.disabled=!0,u.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:w,name:d||void 0,baseBranch:$||void 0,vcsKind:b,workspaceIsolationMode:C,createDirectory:q,initializeGit:S,createInitialCommit:D,activate:!0}).then(async x=>{y(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${x.repository.name}`),g(),await t.onRepositoryChanged()}).catch(x=>{y(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${x.message}`)}).finally(()=>{u.disabled=!1,u.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function W(){P();let V=p,H=l?.adapters||[],X=V?.defaultAdapter||"auto",O=V?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",v=[`<option value="auto"${X==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${O?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(O)}\uFF09`:""}</option>`,...H.map(S=>{let D=S.displayName||S.name;return`<option value="${s(S.name)}"${X===S.name?" selected":""}>${s(D)}\uFF08${S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),u=S=>[`<option value=""${!S||S==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${O?`\uFF08${s(O)}\uFF09`:""}</option>`,...H.map(D=>{let x=D.displayName||D.name;return`<option value="${s(D.name)}"${S.toLowerCase()===D.name.toLowerCase()?" selected":""}>${s(x)}\uFF08${D.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),w=jt.map(S=>{let x=V?.modelTiers?.[S.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${S.badgeClass}">${s(S.label.toUpperCase())}</span>
              <strong>${s(S.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(S.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${S.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${S.key}">${u(x)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${S.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(V?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(V?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${se("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${w}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${v}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(V?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(V?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${V?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(V?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(V?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let d=a.querySelector("#ucDefaultAdapter"),$=rt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:d.value,value:V?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});h.push($);let b={};for(let S of jt){let D=a.querySelector(`#ucTierAdapter_${S.key}`),x=a.querySelector(`#ucTierModelHost_${S.key}`),f=V?.modelTiers?.[S.key],A=D.value||d.value||"auto",I=rt(x,{transport:e,boardState:l,adapterName:A,value:f?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${S.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});h.push(I),b[S.key]={adapterSelect:D,modelSelector:I},D.onchange=()=>{let _=D.value||d.value||"auto",R=_==="auto"?V?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":_,Z=l?.modelsByAdapter?.[R]||[],j=I.getValue(),Q=!j||Z.some(ae=>ae.modelId.toLowerCase()===j.toLowerCase());I.setState({adapterName:_,value:Q?j:Z[0]?.modelId||""})};let z=a.querySelector(`[data-clear-tier="${S.key}"]`);z&&(z.onclick=()=>{D.value="",I.setState({adapterName:d.value||"auto",value:""})})}d.onchange=()=>{$.setState({adapterName:d.value});for(let S of jt){let D=b[S.key];D.adapterSelect.value||D.modelSelector.setState({adapterName:d.value||"auto"})}};let C=a.querySelector("#ucDefaultWorktreeRoot");pn(C,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let q=a.querySelector("#userConfigForm");q.onsubmit=S=>{S.preventDefault();let D=a.querySelector("#ucSaveBtn"),x=d.value,f=$.getValue(),A=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),I=a.querySelector("#ucServerHost").value.trim(),z=Number(a.querySelector("#ucServerPort").value)||18490,_=a.querySelector("#ucUpdateFeedUrl").value,R={pro:{adapterName:b.pro.adapterSelect.value,model:b.pro.modelSelector.getValue()},flash:{adapterName:b.flash.adapterSelect.value,model:b.flash.modelSelector.getValue()},lite:{adapterName:b.lite.adapterSelect.value,model:b.lite.modelSelector.getValue()}};D.disabled=!0,e.updateUserConfig({defaultAdapter:x,defaultModel:f,modelTiers:R,defaultWorktreeRoot:A,serverHost:I,serverPort:z,updateFeedUrl:_.trim()}).then(async Z=>{p=Z,l&&(l.userConfig=Z);let j=Z.syncedTaskCount??0,Q=j>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${j} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${Q}`),await t.onUserConfigUpdated(),W()}).catch(Z=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Z.message}`)}).finally(()=>{D.disabled=!1})}}return{open(V,H="repos"){r=H,we("repoManagerModal"),L(V)},close:g}}function _s(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),k=document.getElementById("schKind"),p=document.getElementById("schIntervalWrap"),h=document.getElementById("schCronWrap"),P=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),L=document.getElementById("schCronPreset"),U=document.getElementById("schPrecheckCommand"),M=document.getElementById("schPrecheckTimeout"),W=document.getElementById("schTitleTemplate"),V=document.getElementById("schDesc"),H=document.getElementById("schPriority"),X=document.getElementById("schMode"),O=document.getElementById("schAutoMerge"),v=document.getElementById("schTierShortcutHost"),u=document.getElementById("schAdapter"),w=document.getElementById("schModelSelectorHost"),d=document.getElementById("schPreset"),$=document.getElementById("schTagPicker"),b=document.getElementById("schEnabled"),C=document.getElementById("schPublish"),q=null,S=null,D=new Set,x=null,f=()=>{let F=k.value==="Cron";p.classList.toggle("hidden",F),h.classList.toggle("hidden",!F)},A=()=>{Vt(v,q,{adapterName:u.value,model:x?.getValue()||""},{onSelectTier:(F,N)=>{if(u.value==="auto")I("auto",F);else if(N.isConfigured){let T=q?.adapters.find(E=>E.name.toLowerCase()===N.adapterName.toLowerCase());T&&(u.value=T.name),I(u.value,N.model)}else I(u.value,F),y(`${F.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);A()},onOpenTierConfig:a})},I=(F,N)=>{if(!q)return;let T=F==="auto",E=T?qe(q):F,G=q.modelsByAdapter?.[E]||[],ne=N??(T?"flash":q.config.defaultModel||G[0]?.modelId||"pro");x?x.setState({boardState:q,adapterName:F,value:ne,includeTierOptions:T}):x=rt(w,{transport:e,boardState:q,adapterName:F,value:ne,allowEmpty:!1,includeTierOptions:T,allowCustom:!0,onChange:()=>A()}),A()},z=(F,N,T)=>{if(!q)return;let E=qe(q),G=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(E)}\uFF09</option>`,...q.adapters.map(de=>`<option value="${s(de.name)}">${s(de.displayName||de.name)} (${de.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];F&&F!=="auto"&&!q.adapters.some(de=>de.name===F)&&G.push(`<option value="${s(F)}">${s(F)}</option>`),u.innerHTML=G.join("");let ne=F||E;u.value=ne,I(ne,N);let he=[...new Set(["default",...q.config.verifyPresets||[],"skip"])];d.innerHTML=he.map(de=>`<option value="${s(de)}">${de==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":de==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(de)}</option>`).join(""),d.value=T||"default";let Te=ft(q.snapshot.tags||[]);if(Te.length===0){$.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}$.innerHTML=Te.map(({tag:de,depth:me})=>`
      <label class="picker-row" style="padding-left:${me*14+4}px;">
        <input type="checkbox" data-sch-tag="${de.id}" ${D.has(de.id)?"checked":""} />
        <span class="color-dot" style="background:${s(de.color)};"></span>
        <span class="picker-text">${s(de.name)}</span>
      </label>
    `).join(""),$.querySelectorAll("[data-sch-tag]").forEach(de=>{de.onchange=()=>{let me=Number(de.dataset.schTag);de.checked?D.add(me):D.delete(me)}})},_=()=>{S=null,D=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),k.value="Interval",P.value="60",g.value="0 9 * * *",L.value="",U.value="",M.value="0",H.value="50",X.value="AutoImplement",O.value=q?.config.autoMergeByDefault===!1?"false":"true",b.checked=!0,C.checked=!0,f(),z()},R=F=>{S=F.id,D=new Set(F.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${F.id}\uFF1A${F.name}`,c.value=F.name,k.value=F.scheduleKind,P.value=String(F.intervalMinutes||60),g.value=F.cronExpression||"0 9 * * *",L.value="",U.value=F.precheckCommand||"",M.value=String(typeof F.precheckTimeoutSeconds=="number"&&F.precheckTimeoutSeconds>=0?F.precheckTimeoutSeconds:0),W.value=F.taskTitleTemplate,V.value=F.taskDescription||"",H.value=String(F.priority),X.value=F.executionMode,O.value=F.autoMerge?"true":"false",b.checked=F.enabled,C.checked=F.publishImmediately,f(),z(F.adapterName,F.model,F.verifyPreset)},Z=F=>{if(F.scheduleKind==="Cron")return`Cron: ${F.cronExpression||"-"}`;let N=F.intervalMinutes;return N%1440===0?`\u6BCF ${N/1440} \u5929`:N%60===0?`\u6BCF ${N/60} \u5C0F\u65F6`:`\u6BCF ${N} \u5206\u949F`},j=F=>{let N=!!(F.precheckCommand&&F.precheckCommand.trim()),T=F.lastPrecheckOutcome&&F.lastPrecheckOutcome!=="None";if(!N&&!T&&(F.healthySkipCount||0)<=0)return"";let E=en(F.lastPrecheckOutcome),G=F.precheckTimeoutSeconds>0?`${F.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",ne=F.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(Re(F.lastPrecheckAtUtc))}</span>`:"",he=N?`<div class="schedule-precheck-cmd" title="${s(F.precheckCommand)}">\u547D\u4EE4 (${G})\uFF1A${s(F.precheckCommand)}</div>`:"",Te=F.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(F.lastPrecheckSummary)}">${s(F.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${E.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${E.tagClass}">${s(E.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${F.healthySkipCount||0} \u6B21</span>
          </span>
          ${ne}
        </div>
        ${he}
        ${Te}
      </div>
    `},Q=()=>{if(!q)return;let F=q.snapshot.scheduledTasks||[];if(F.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=F.map(T=>{let E=T.lastTaskStatus?We[T.lastTaskStatus]||T.lastTaskStatus:"\u5DF2\u79FB\u9664",G=!!(T.lastTaskId&&T.lastTaskStatus&&!["Done","Cancelled"].includes(T.lastTaskStatus)),ne=!!(T.precheckCommand&&T.precheckCommand.trim()),he=en(T.lastPrecheckOutcome),Te=T.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${T.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${T.lastTaskId} [${s(E)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',de=j(T),me=T.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(T.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${T.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${T.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${T.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${T.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Me=ne||T.lastPrecheckOutcome&&T.lastPrecheckOutcome!=="None"?`<span class="tag ${he.tagClass}">${s(he.label)}</span>`:"",He=ne||(T.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${T.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${T.hasOverlapWarning||T.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(T.name)}</strong>
              <span class="tag ${T.enabled?"tag-hash":""}">${T.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(Z(T))}</span>
              ${Me}
              ${!ne&&G?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${T.id} \xB7 \u5EFA\u5355 ${T.triggerCount} \u6B21${He}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(T.taskTitleTemplate)} \xB7 ${s(T.model)} \xB7 P${T.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${T.enabled?s(Re(T.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${T.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(Re(T.lastTriggeredAtUtc))}`:""}
          </div>
          ${de}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${Te}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${T.id}" data-next-enabled="${T.enabled?"false":"true"}">${T.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${T.id}">${ne?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${T.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${T.id}">\u5220\u9664</button>
            </div>
          </div>
          ${me}
        </div>
      `}).join("");let N=new Map(F.map(T=>[T.id,T]));o.querySelectorAll("[data-jump-sch-task]").forEach(T=>{T.onclick=()=>{ke("scheduleModal"),n(Number(T.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(T=>{T.onclick=()=>{let E=Number(T.dataset.toggleSch),G=T.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(E,G),y(G?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(ne){y(`\u5207\u6362\u5931\u8D25\uFF1A${ne.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(T=>{T.onclick=()=>{let E=Number(T.dataset.triggerSch),G=T.textContent||"\u7ACB\u5373\u89E6\u53D1";T.disabled=!0,T.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let ne=await e.triggerScheduleNow(E);y(ne.message||(ne.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(ne){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${ne.message}`)}finally{T.disabled=!1,T.textContent=G}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(T=>{T.onclick=()=>{let E=Number(T.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(E),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(G){y(`\u6D88\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(T=>{T.onclick=()=>{let E=N.get(Number(T.dataset.editSch));E&&R(E)}}),o.querySelectorAll("[data-del-sch]").forEach(T=>{T.onclick=()=>{let E=Number(T.dataset.delSch);(async()=>{try{await e.deleteSchedule(E),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),S===E&&_(),await t()}catch(G){y(`\u5220\u9664\u5931\u8D25\uFF1A${G.message}`)}})()}})};k.onchange=f,u.onchange=()=>{let F=u.value,N=x?.getValue()||"",T=F==="auto"?qe(q):F,E=q?.modelsByAdapter?.[T]||[],G=F==="auto"||E.some(ne=>ne.modelId.toLowerCase()===N.toLowerCase());I(F,G?N:E[0]?.modelId||N)},L.onchange=()=>{L.value&&(g.value=L.value)};let ae=()=>{x?.destroy(),x=null,ke("scheduleModal")};return Pe({id:"scheduleModal",onClose:ae}),document.getElementById("closeScheduleModalBtn").onclick=ae,document.getElementById("resetScheduleFormBtn").onclick=()=>_(),r.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let N=U.value.trim(),T=Number(M.value),E=Number.isFinite(T)&&M.value.trim()!==""?Math.max(0,Math.round(T)):0,G={name:c.value.trim(),enabled:b.checked,scheduleKind:k.value,intervalMinutes:Number(P.value)||60,cronExpression:k.value==="Cron"?g.value.trim():null,taskTitleTemplate:W.value.trim(),taskDescription:V.value.trim(),priority:Number(H.value)||50,executionMode:X.value,autoMerge:O.value==="true",adapterName:u.value,model:x?.getValue()||"pro",verifyPreset:d.value,tagIds:[...D],publishImmediately:C.checked,precheckCommand:N||null,clearPrecheckCommand:S!==null&&!N,precheckTimeoutSeconds:E};S!==null?(await e.updateSchedule(S,G),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(G),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),_(),await t()}catch(N){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${N.message}`)}})()}),{open(F){q=F,_(),Q(),we("scheduleModal",{focusSelector:"#schName"})},refresh(F){q=F,i.classList.contains("hidden")||(x?.setState({boardState:F}),A(),Q())}}}var eo=600,to=18e4,Lt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),no=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Ge(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Bn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function so(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Bn(e)}/s`}function ao(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Bn(e.downloadedBytes),i=e.totalBytes?` / ${Bn(e.totalBytes)}`:"",o=so(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function zs(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,l=!1,c=!1,k=!1,p=null,h=!1,P=null,g=!1,L=null,U=null,M,W=!1,V=!1,H=()=>{ke("updateModal")};Pe({id:"updateModal",onClose:H}),a.onclick=H;let X=(f,A)=>{g===f&&!A||(g=f,f&&L===null?L=Date.now():f||(L=null),t.onReconnectingChange(f,A))},O=()=>{M!==void 0&&(window.clearTimeout(M),M=void 0)},v=()=>{O(),M=window.setTimeout(()=>{d()},eo)},u=f=>{i=f,p=null,t.onStatusLoaded?.(f)},w=f=>{if(O(),h=!1,P=null,U=null,X(!1),u(f),x(),f.lastResult?.rolledBack){let I=f.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Ge(f.lastResult.fromVersion)}`;y(I,{isError:!0,durationMs:12e3});return}let A=Ge(f.lastResult?.toVersion||f.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),y(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${A}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(f),y(`\u5DF2\u66F4\u65B0\u81F3 ${A}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function d(){if(!W){W=!0;try{let f=await e.getUpdateStatus();if(h&&P&&f.bootId&&f.bootId!==P){w(f);return}if(u(f),f.state==="Switching"){h=!0,P||(P=f.bootId),X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),x(),v();return}if(Lt.has(f.state)){x(),v();return}O();let A=h;h=!1,P=null,X(!1),x(),A&&f.state==="Failed"&&f.errorMessage&&y(`\u66F4\u65B0\u5931\u8D25\uFF1A${f.errorMessage}`,{isError:!0})}catch{if(h||g||i?.state==="Switching"){if(g||X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(L?Date.now()-L:0)>=to){O(),h=!1,X(!1),U="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",x(),y(U,{isError:!0});return}x(),v()}else O()}finally{W=!1}}}function $(){O(),v()}async function b(){o=!0,p=null,mt("updateModal")&&x();try{let f=await e.getUpdateStatus();return u(f),Lt.has(f.state)&&(f.state!=="Checking"&&(h=!0,P||(P=f.bootId)),f.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),f}catch(f){return p=f.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,mt("updateModal")&&x()}}async function C(){if(!(r||h||g)){r=!0,U=null,p=null,x();try{let f=await e.checkForUpdates();u(f),f.state==="Failed"&&f.errorMessage?y(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${f.errorMessage}`,{isError:!0}):f.lastCheck&&(f.lastCheck.hasUpdate?y(`\u53D1\u73B0\u65B0\u7248\u672C ${Ge(f.lastCheck.latestVersion)}`):y("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(f){let A=f.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";p=A,y(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${A}`,{isError:!0})}finally{r=!1,x()}}}async function q(){if(!i||!i.lastCheck?.canApply||h||g)return;let f=i.activeMergeCount>0||i.activeTestCount>0;if(!(k&&f&&!await Ve(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){P=i.bootId,h=!0,U=null,p=null,x();try{let A=await e.applyUpdate(k);if(u(A),A.bootId&&P&&A.bootId!==P){w(A);return}A.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Lt.has(A.state)?(x(),$()):(h=!1,P=null,x(),A.state==="Failed"&&A.errorMessage&&y(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${A.errorMessage}`,{isError:!0}))}catch(A){let I=A.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";h=!1,P=null,p=I,x(),y(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${I}`,{isError:!0})}}}async function S(){if(!l){l=!0,x();try{let f=await e.cancelUpdate();u(f),Lt.has(f.state)||(O(),h=!1,P=null,X(!1)),y("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(f){y(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${f.message}`,{isError:!0})}finally{l=!1,x()}}}async function D(){if(!c){c=!0,x();try{let f=await e.dismissUpdateResult();u(f)}catch(f){y(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${f.message}`,{isError:!0})}finally{c=!1,x()}}}function x(){if(!mt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(p||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let ge=n.querySelector("#updateRetryLoadBtn");ge&&(ge.onclick=()=>{b()});return}let f=i,A=f.installMode==="ReleaseBundle",I=A?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',z=yt(f.currentCommit),_=r||g||Lt.has(f.state),R=g||Lt.has(f.state),Z=!g&&no.has(f.state),j=A?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(f.effectiveFeedUrl||f.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${_?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(f.gitBranch||"\u672A\u77E5\u5206\u652F")}${f.gitUpstream?` \u2192 ${s(f.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,Q="";if(f.lastResult){let ge=f.lastResult,Ce=ge.rolledBack||!ge.succeeded?"banner-err":"banner-ok",Le=ge.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Ge(ge.fromVersion)}`:ge.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${Ge(ge.fromVersion)} \u2192 ${Ge(ge.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${Ge(ge.fromVersion)} \u2192 ${Ge(ge.toVersion)}\uFF09`;Q=`
        <div class="banner ${Ce} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Le)}</strong></div>
            ${ge.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ge.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(Re(ge.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let ae=U||p||(f.state==="Failed"?f.errorMessage:null),F=ae?`<div class="banner banner-err">${s(ae)}</div>`:"",N="";if(R){let ge=ao(f,g),De=ge.percent!==null?`${Math.max(2,Math.min(100,ge.percent))}%`:"100%",Ce=g||f.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Le=g||f.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",_e=g||f.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${f.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";N=`
        <div class="${Le}">
          <div class="test-progress-head">
            <span><strong>${s(ge.title)}</strong></span>
            <span class="test-progress-meta">${s(ge.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Ce}" style="width:${De};"></span>
          </div>
          ${_e}
          ${Z?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let T="",E=f.lastCheck;if(E&&!g&&f.state!=="Switching")if(!E.hasUpdate)T=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(Ge(E.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(Re(E.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ge=[];E.assetSizeBytes&&ge.push(`<span class="tag">\u5305\u4F53\u79EF ${s(Bn(E.assetSizeBytes))}</span>`),E.latestCommit&&ge.push(`<span class="tag mono">${s(yt(E.latestCommit))}</span>`),!A&&E.behindCount>0&&ge.push(`<span class="tag tag-hash">\u843D\u540E ${E.behindCount} \u63D0\u4EA4</span>`),!A&&E.aheadCount>0&&ge.push(`<span class="tag tag-warn">\u9886\u5148 ${E.aheadCount} \u63D0\u4EA4</span>`),!A&&E.dirtyFileCount>0&&ge.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${E.dirtyFileCount} \u9879</span>`),E.publishedAtUtc&&ge.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(Re(E.publishedAtUtc))}</span>`);let De=f.activeMergeCount>0||f.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${f.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${f.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",Ce=E.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(E.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,Le=E.canApply&&!R?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${k?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";T=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(Re(E.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Ge(E.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(Ge(E.latestVersion))}</strong>
              ${ge.join("")}
            </div>
            ${E.releaseNotes?`<pre class="update-notes-pre">${s(E.releaseNotes)}</pre>`:""}
            ${De}
            ${Ce}
            ${Le}
          </div>
        `}else!E&&!R&&(T=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let G=!!(E?.hasUpdate&&E?.canApply&&!_),ne=!!E?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Ge(f.currentVersion))}</span>
            ${z?`<span class="tag mono" title="${s(f.currentCommit)}">${s(z)}</span>`:""}
            ${I}
          </div>
          ${f.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(Re(f.builtAtUtc))}</span>`:""}
        </div>
        ${f.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(f.installDirectory)}</div>`:""}
        ${j}
      </div>

      ${Q}
      ${F}
      ${N}
      ${T}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${_?"disabled":""}>
          ${se("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${ne?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${G?"":"disabled"}>
              ${se("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let he=n.querySelector("#updateEditFeedBtn");he&&(he.onclick=()=>{H(),t.onOpenUpdateFeedSettings()});let Te=n.querySelector("#updateDismissResultBtn");Te&&(Te.onclick=()=>{D()});let de=n.querySelector("#updateCancelBtn");de&&(de.onclick=()=>{S()});let me=n.querySelector("#updateForceDuringMergeCb");me&&(me.onchange=()=>{k=me.checked});let Me=n.querySelector("#updateCheckBtn");Me&&(Me.onclick=()=>{C()});let He=n.querySelector("#updateApplyBtn");He&&(He.onclick=()=>{q()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=H)}return{open(){we("updateModal"),x(),b()},close:H,async loadInitialStatus(){try{let f=await e.getUpdateStatus();if(u(f),Lt.has(f.state)&&(f.state!=="Checking"&&(h=!0,P=f.bootId),f.state==="Switching"&&X(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),$()),!V&&f.lastResult){V=!0;let A=f.lastResult;A.rolledBack?y(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${Ge(A.fromVersion)}${A.message?`\uFF1A${A.message}`:""}`,{isError:!0,durationMs:12e3}):A.succeeded?y(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${Ge(A.toVersion)}`,{durationMs:6e3}):y(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${A.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return f}catch{return null}}}}var oo=600,Ks=6e4;function ro(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),l=i%24;return l>0?`${r} \u5929 ${l} \u5C0F\u65F6`:`${r} \u5929`}function Qs(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,l=null,c="normal",k=null,p=null,h=null,P,g=!1,L=()=>{ke("systemModal")};Pe({id:"systemModal",onClose:L}),a.onclick=L;let U=()=>{P!==void 0&&(window.clearTimeout(P),P=void 0)},M=(d,$)=>{c=d,t.onLifecycleModeChange(d,$)},W=()=>{U(),P=window.setTimeout(()=>{V()},oo)};async function V(){if(!(g||c!=="restarting")){g=!0;try{let d=await e.getSystemStatus();if(k&&d.bootId&&d.bootId!==k){U(),i=d,r=null,h=null,k=null,p=null,l=null,M("normal"),e.resumeAutoSync(),mt("systemModal")&&w(),y(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted();return}if((p?Date.now()-p:0)>=Ks){U(),h="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",M("normal"),mt("systemModal")&&w(),y(h,{isError:!0});return}W()}catch{if((p?Date.now()-p:0)>=Ks){U(),h="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",M("normal"),mt("systemModal")&&w(),y(h,{isError:!0});return}W()}finally{g=!1}}}async function H(){if(c!=="restarting"){o=!0,r=null,mt("systemModal")&&w();try{i=await e.getSystemStatus(),r=null,h=null,c==="stopped"&&(M("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(d){r=d.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,mt("systemModal")&&w()}}}function X(d){if(!d)return"";let $=[];return d.runningTaskCount>0&&$.push(`${d.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),d.activeMergeCount>0&&$.push(`${d.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),d.activeTestCount>0&&$.push(`${d.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),$.join("\u3001")}async function O(){if(l||c==="restarting")return;let d=X(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await Ve($,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){l="restart",r=null,h=null,k=i?.bootId||null,w();try{let C=await e.restartSystem();!k&&C.bootId&&(k=C.bootId),l=null,p=Date.now(),M("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),w(),W()}catch(C){l=null;let q=C.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=q,w(),y(`\u91CD\u542F\u5931\u8D25\uFF1A${q}`,{isError:!0})}}}async function v(){if(l||c==="restarting")return;let d=X(i),$=d?`\u5F53\u524D\u4ECD\u6709 ${d}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await Ve($,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){l="shutdown",r=null,h=null,w();try{await e.shutdownSystem(),l=null,U(),e.stopAutoSync(),M("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),w(),y("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(C){l=null;let q=C.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=q,w(),y(`\u5173\u95ED\u5931\u8D25\uFF1A${q}`,{isError:!0})}}}async function u(){if(!o){o=!0,r=null,w();try{let d=await e.getSystemStatus();i=d,M("normal"),e.resumeAutoSync(),y(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${d.pid}\uFF09`),await t.onRestartCompleted()}catch(d){r=d.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",y("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,mt("systemModal")&&w()}}}function w(){let d=i,$=c==="restarting",b=c==="stopped",C=!!d?.isUpdating,q=$||b||C||l!==null,S=d?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Ge(d.version))}</span>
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
              <span title="\u542F\u52A8\u4E8E ${s(Re(d.startedAtUtc))}">${s(ro(d.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",D="";if($)D=`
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
      `;else if(b)D=`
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
      `;else if(C)D=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let R=X(d);R&&(D=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(R)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let x=h||r,f=x?`<div class="banner banner-err">${s(x)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${S}
        ${D}
        ${f}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${se("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${q?"disabled":""}>
              ${se("refresh",13)}<span>${l==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${se("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${q?"disabled":""}>
              ${se("power",13)}<span>${l==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${b?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||$?"disabled":""}>
              ${se("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let A=n.querySelector("#systemRestartBtn");A&&(A.onclick=()=>{O()});let I=n.querySelector("#systemShutdownBtn");I&&(I.onclick=()=>{v()});let z=n.querySelector("#systemRefreshBtn");z&&(z.onclick=()=>{H()});let _=n.querySelector("#systemReconnectBtn");_&&(_.onclick=()=>{u()})}return{open(){we("systemModal"),w(),c!=="restarting"&&c!=="stopped"&&H()},reconnect(){return u()},getMode(){return c}}}var At=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Gs(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Js(e,t={}){let n=Gs(t.initialColor||At[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${se("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${At.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(c,k)=>{n=Gs(c,n),a.value=n,o.value=n,i.style.background=n;for(let p of r)p.classList.toggle("is-active",(p.dataset.presetColor||"").toLowerCase()===n);k&&t.onChange?.(n)};a.addEventListener("input",()=>{l(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&l(c,!0)}),o.addEventListener("blur",()=>{l(o.value,!0)});for(let c of r)c.onclick=()=>{l(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>l(c,!1)}}function Zs(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),k=document.getElementById("tagDesc"),p=document.getElementById("tagDefaultModelHost"),h=document.getElementById("tagDefaultPreset"),P=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagPromptHint"),L=document.getElementById("tagSortOrder"),U=document.getElementById("tagDeletePolicy"),M=Js(c,{initialColor:At[0]}),W=null,V=null,H=null,X=(d,$="")=>{if(!W)return;let b=ft(W.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...b.filter(S=>S.tag.id!==d).map(S=>`<option value="${S.tag.id}">${"\u3000".repeat(S.depth)}${s(S.tag.name)}</option>`)].join("");let C=qe(W);H?H.setState({boardState:W,adapterName:C,value:$,includeTierOptions:!0}):H=rt(p,{transport:e,boardState:W,adapterName:C,value:$,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let q=[...new Set(["default",...W.config.verifyPresets||[],"skip"])];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...q.map(S=>`<option value="${s(S)}">${S==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":S==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(S)}</option>`)].join("")},O=(d=null)=>{V=null,o.textContent=d?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${d}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),M.setValue(At[0]),L.value="0",P.value="",X(null,""),l.value=d?String(d):""},v=d=>{V=d.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${d.id}\uFF1A${d.name}`,X(d.id,d.defaultModel||""),r.value=d.name,l.value=d.parentId?String(d.parentId):"",M.setValue(d.color||At[0]),k.value=d.description||"",h.value=d.defaultVerifyPreset||"",P.value=d.defaultRequireWalkthrough===!0?"true":d.defaultRequireWalkthrough===!1?"false":"",g.value=d.promptHint||"",L.value=String(d.sortOrder||0)},u=()=>{if(!W)return;let d=ft(W.snapshot.tags||[]);if(d.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=d.map(({tag:b,depth:C})=>`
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
    `).join("");let $=new Map((W.snapshot.tags||[]).map(b=>[b.id,b]));a.querySelectorAll("[data-add-child]").forEach(b=>{b.onclick=()=>O(Number(b.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(b=>{b.onclick=()=>{let C=$.get(Number(b.dataset.editTag));C&&v(C)}}),a.querySelectorAll("[data-del-tag]").forEach(b=>{b.onclick=()=>{let C=Number(b.dataset.delTag);(async()=>{try{await e.deleteTag(C,U.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),V===C&&O(),await t()}catch(q){y(`\u5220\u9664\u5931\u8D25\uFF1A${q.message}`)}})()}})},w=()=>{H?.destroy(),H=null,ke("tagModal")};return Pe({id:"tagModal",onClose:w}),document.getElementById("closeTagModalBtn").onclick=w,document.getElementById("resetTagFormBtn").onclick=()=>O(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let d=await e.seedDefaultTags();y(d.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${d.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(d){y(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${d.message}`)}})()},i.addEventListener("submit",d=>{d.preventDefault(),(async()=>{try{let $=l.value?Number(l.value):null,b={name:r.value.trim(),color:M.getValue()||At[0],description:k.value.trim(),sortOrder:Number(L.value)||0},C=H?.getValue()||"";V!==null?($!==null?b.parentId=$:b.clearParentId=!0,C?b.defaultModel=C:b.clearDefaultModel=!0,h.value?b.defaultVerifyPreset=h.value:b.clearDefaultVerifyPreset=!0,P.value==="true"?b.defaultRequireWalkthrough=!0:P.value==="false"?b.defaultRequireWalkthrough=!1:b.clearDefaultRequireWalkthrough=!0,g.value.trim()?b.promptHint=g.value.trim():b.clearPromptHint=!0,await e.updateTag(V,b),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):($!==null&&(b.parentId=$),C&&(b.defaultModel=C),h.value&&(b.defaultVerifyPreset=h.value),P.value==="true"?b.defaultRequireWalkthrough=!0:P.value==="false"&&(b.defaultRequireWalkthrough=!1),g.value.trim()&&(b.promptHint=g.value.trim()),await e.createTag(b),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),O(),await t()}catch($){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${$.message}`)}})()}),{open(d){W=d,O(),u(),we("tagModal",{focusSelector:"#tagName"})},refresh(d){W=d,n.classList.contains("hidden")||(H?.setState({boardState:d}),u())}}}function Ys(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),l=document.getElementById("inDesc"),c=document.getElementById("inPriority"),k=document.getElementById("inMode"),p=document.getElementById("inAutoMerge"),h=document.getElementById("inParentTask"),P=document.getElementById("taskTierShortcutHost"),g=document.getElementById("inAdapter"),L=document.getElementById("inModelSelectorHost"),U=document.getElementById("inPreset"),M=document.getElementById("inRequireWalkthrough"),W=document.getElementById("publishFieldWrap"),V=document.getElementById("inPublish"),H=document.getElementById("tagPicker"),X=document.getElementById("depSearchInput"),O=document.getElementById("depShowDone"),v=document.getElementById("depSelectedChips"),u=document.getElementById("depPicker"),w=document.getElementById("submitTaskBtn"),d=document.getElementById("taskAddImgBtn"),$=document.getElementById("taskAddFileBtn"),b=document.getElementById("taskAttImageInput"),C=document.getElementById("taskAttFileInput"),q=document.getElementById("taskAttDropZone"),S=document.getElementById("taskAttEmptyHint"),D=document.getElementById("taskAttList"),x=null,f=null,A=new Set,I=new Set,z=[],_=new Set,R=0,Z=!1,j=!1,Q=!1,ae=null,F=!0,N="",T=null;M.onchange=()=>{Q=!0};let E=()=>{Vt(P,x,{adapterName:g.value,model:ae||T?.getValue()||""},{onSelectTier:(J,pe)=>{if(Z=!0,F=!1,ae=J,pe.isConfigured){if(x?.adapters?.some(ye=>ye.name.toLowerCase()===pe.adapterName.toLowerCase())){let ye=x.adapters.find(Ee=>Ee.name.toLowerCase()===pe.adapterName.toLowerCase()).name;g.value=ye}de(g.value,pe.model)}else de(g.value,J),y(`${J.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);E()},onOpenTierConfig:n?()=>{n()}:void 0});let oe=P.querySelector(".tier-shortcut-bar");if(oe&&x){let J=qe(x),pe=x.config?.defaultModel||"pro",ye=document.createElement("button");ye.type="button",ye.className=`btn btn-xs${F?" btn-primary":""}`,ye.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${J} / ${pe}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,ye.textContent=F?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",ye.onclick=()=>{Z=!0,F=!0,ae=null,g.value=J,de(J,pe)},oe.appendChild(ye)}},G=()=>JSON.stringify({title:r.value,desc:l.value,priority:c.value,mode:k.value,autoMerge:p.value,parent:h.value,adapter:g.value,model:T?.getValue()||"",preset:U.value,walkthrough:M.checked,publish:V.checked,deps:[...A].sort((oe,J)=>oe-J),tags:[...I].sort((oe,J)=>oe-J),attIds:z.map(oe=>oe.id)}),ne=()=>a.classList.contains("hidden")?!1:R>0||_.size>0?!0:G()!==N,he=()=>{S.classList.toggle("hidden",z.length>0||R>0);let oe=R>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${R} \u4E2A\u9644\u4EF6...</span>`:"";D.innerHTML=bn(z,e)+oe,zt(D,z,e,{onRemovePending:async J=>{z=z.filter(pe=>pe.id!==J.id),he(),_.has(J.id)&&(_.delete(J.id),await e.deleteAttachment(J.id).catch(()=>{}))}})},Te=async oe=>{if(oe.length!==0){R+=oe.length,he();try{let J=await an(oe,e,{maxCount:50,currentCount:z.length});for(let pe of J)z.push(pe),_.add(pe.id);J.length>0&&y(`\u5DF2\u6DFB\u52A0 ${J.length} \u4E2A\u9644\u4EF6`)}catch(J){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${J.message}`)}finally{R=Math.max(0,R-oe.length),he()}}};d.onclick=()=>{b.value="",b.click()},$.onclick=()=>{C.value="",C.click()},b.onchange=()=>{let oe=b.files?Array.from(b.files):[];oe.length>0&&Te(oe)},C.onchange=()=>{let oe=C.files?Array.from(C.files):[];oe.length>0&&Te(oe)},Pt(q,oe=>{Te(oe)}),Pt(l,oe=>{Te(oe)}),l.addEventListener("paste",oe=>{let J=_t(oe.clipboardData);J.length>0&&(oe.preventDefault(),Te(J))});let de=(oe,J)=>{if(!x)return;let pe=x.modelsByAdapter?.[oe]||[],ye=J||pe[0]?.modelId||"";T?T.setState({boardState:x,adapterName:oe,value:ye}):T=rt(L,{transport:e,boardState:x,adapterName:oe,value:ye,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{Z=!0,F=!1,ae=null,E()}}),E()},me=()=>{if(!x)return;let oe=ft(x.snapshot.tags||[]);if(oe.length===0){H.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}H.innerHTML=oe.map(({tag:J,depth:pe})=>{let ye=I.has(J.id)?"checked":"",Ee=[J.defaultModel?`\u6A21\u578B:${J.defaultModel}`:"",J.defaultVerifyPreset?`\u9A8C\u8BC1:${J.defaultVerifyPreset}`:"",J.defaultRequireWalkthrough===!0?"\u9700WT":J.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${J.id}" ${ye} />
          <span class="color-dot" style="background:${s(J.color)};"></span>
          <span>${s(J.name)}</span>
          ${Ee?`<span class="task-id">(${s(Ee)})</span>`:""}
        </label>
      `}).join(""),H.querySelectorAll('input[type="checkbox"]').forEach(J=>{J.onchange=()=>{let pe=Number(J.value);J.checked?I.add(pe):I.delete(pe),!f&&x&&Me(x.snapshot.tags)}})},Me=oe=>{let J=new Map(oe.map(Be=>[Be.id,Be])),pe=null,ye=null,Ee=null;for(let Be of I){let ce=Be,ee=new Set;for(;ce&&!ee.has(ce);){ee.add(ce);let te=J.get(ce);if(!te)break;!pe&&te.defaultModel&&(pe=te.defaultModel),!ye&&te.defaultVerifyPreset&&(ye=te.defaultVerifyPreset),Ee===null&&typeof te.defaultRequireWalkthrough=="boolean"&&(Ee=te.defaultRequireWalkthrough),ce=te.parentId}}if(!Z&&pe){let Be=nn(pe);if(Be&&x){F=!1,ae=Be;let ce=tn(x,Be);if(ce.isConfigured){let ee=x.adapters.find(te=>te.name.toLowerCase()===ce.adapterName.toLowerCase());ee&&(g.value=ee.name),de(g.value,ce.model)}else de(g.value,pe)}else F=!1,ae=null,de(g.value,pe)}else if(!Z&&!pe&&x){F=!0,ae=null;let Be=qe(x);g.value=Be,de(Be,x.config?.defaultModel||"pro")}if(!j&&ye&&(U.value=ye),!Q){let Be=!!h.value;M.checked=Be?!1:Ee!==null?Ee:!!x?.config?.requireWalkthroughByDefault}},He=()=>{if(!x)return;let oe=x.snapshot.tasks,J=new Map((x.snapshot.tags||[]).map(ee=>[ee.id,ee])),pe=new Map(oe.map(ee=>[ee.id,ee])),ye=X.value.trim().toLowerCase(),Ee=O.checked,Be=f?.id??-1;A.size===0?v.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(v.innerHTML=[...A].map(ee=>{let te=pe.get(ee),Se=te?`#${te.id} ${te.title}`:`#${ee}`;return`<span class="chip">#${ee} ${s(te?te.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${ee}" title="${s(Se)}">\xD7</button></span>`}).join(""),v.querySelectorAll("[data-remove-dep]").forEach(ee=>{ee.onclick=()=>{A.delete(Number(ee.dataset.removeDep)),He()}}));let ce=oe.filter(ee=>!ee.isArchived&&ee.id!==Be&&ee.status!=="Cancelled").filter(ee=>Ee||ee.status!=="Done"||A.has(ee.id)).filter(ee=>{if(!ye)return!0;let te=ye.startsWith("#")?ye.slice(1):ye,Se=(ee.tagIds||[]).map(Ne=>J.get(Ne)?.name||"").join(" ").toLowerCase();return String(ee.id).includes(te)||ee.title.toLowerCase().includes(ye)||(We[ee.status]||ee.status).toLowerCase().includes(ye)||Se.includes(ye)}).sort((ee,te)=>{let Se=ee.status==="Done"?1:0,Ne=te.status==="Done"?1:0;return Se!==Ne?Se-Ne:te.id-ee.id});u.innerHTML=ce.length>0?ce.slice(0,80).map(ee=>{let te=A.has(ee.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${ee.id}" ${te} />
              <span class="status-badge st-${s(ee.status)}">${s(We[ee.status]||ee.status)}</span>
              <span class="task-key task-key-sm">#${ee.id}</span>
              <span class="picker-text">${s(ee.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',u.querySelectorAll('input[type="checkbox"]').forEach(ee=>{ee.onchange=()=>{let te=Number(ee.value);ee.checked?A.add(te):A.delete(te),He()}})};g.onchange=()=>{Z=!0,F=!1,ae=null;let oe=g.value,J=T?.getValue()||"",pe=x?.modelsByAdapter?.[oe]||[],ye=pe.some(Ee=>Ee.modelId.toLowerCase()===J.toLowerCase());de(oe,ye?J:pe[0]?.modelId||J)},U.onchange=()=>{j=!0},h.onchange=()=>{!f&&x&&Me(x.snapshot.tags)},X.oninput=He,O.onchange=He;let ue=(oe,J,pe,ye,Ee,Be)=>{x=oe,g.innerHTML=oe.adapters.map(te=>`<option value="${s(te.name)}">${s(te.displayName||te.name)} (${te.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),g.value=ye;let ce=[...new Set(["default",...oe.config.verifyPresets||[],"skip"])];U.innerHTML=ce.map(te=>`<option value="${s(te)}">${te==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":te==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(te)}</option>`).join(""),U.value=ce.includes(Be)?Be:"default";let ee=oe.snapshot.tasks.filter(te=>!te.isArchived&&te.id!==J&&te.status!=="Cancelled");h.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...ee.map(te=>`<option value="${te.id}">#${te.id} [${s(We[te.status]||te.status)}] ${s(te.title)}</option>`)].join(""),h.value=pe?String(pe):"",de(ye,Ee),X.value="",O.checked=!1,me(),He()},ge=(oe,J=null,pe)=>{f=null,Z=!1,j=!1,Q=!1,F=!0,ae=null,A=new Set,I=new Set,z=[],_=new Set,R=0,i.textContent=J?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${J}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",w.textContent="\u521B\u5EFA\u5DE5\u5355",W.classList.remove("hidden"),o.reset(),c.value="50",k.value="AutoImplement",p.value=oe.config.autoMergeByDefault?"true":"false",M.checked=J?!1:!!oe.config.requireWalkthroughByDefault,V.checked=!0,ue(oe,null,J,qe(oe),oe.config.defaultModel||"pro","default"),he(),pe?.title&&(r.value=pe.title),pe?.description&&(l.value=pe.description),N=G(),we("taskModal",{focusSelector:"#inTitle"})},De=(oe,J,pe)=>{if(f=J,Z=!1,j=!0,Q=!0,F=J.modelSource==="default",ae=J.modelSource?.startsWith("tier:")?nn(J.modelSource.slice(5)):null,A=new Set(J.dependencyIds||[]),I=new Set(J.tagIds||[]),z=pe?[...pe]:[],_=new Set,R=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${J.id}`,w.textContent="\u4FDD\u5B58\u4FEE\u6539",W.classList.add("hidden"),r.value=J.title,l.value=J.description,c.value=String(J.priority),k.value=J.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",p.value=J.autoMerge?"true":"false",M.checked=!!J.requireWalkthrough,ue(oe,J.id,J.parentTaskId??null,J.adapterName,J.model,J.verifyPreset),he(),prefill?.title&&(r.value=prefill.title),prefill?.description&&(l.value=prefill.description),N=G(),we("taskModal",{focusSelector:"#inTitle"}),!pe){let ye=J.id;e.getTask(ye).then(Ee=>{if(f?.id===ye&&Ee.detail.attachments){let Be=z.filter(ce=>_.has(ce.id));z=[...Ee.detail.attachments,...Be],he(),N=G()}}).catch(()=>{})}},Ce=()=>{let oe=[..._];_.clear();for(let J of oe)e.deleteAttachment(J).catch(()=>{})},Le=()=>{Ce(),T?.destroy(),T=null,ke("taskModal"),f=null,z=[]};return Pe({id:"taskModal",onClose:Le,hasUnsavedChanges:ne,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Le,document.getElementById("cancelTaskModalBtn").onclick=Le,o.addEventListener("submit",oe=>{oe.preventDefault(),(async()=>{try{let J=g.value,pe=T?.getValue()||"",ye=!!T?.isCustomValue(),Ee=!!T?.shouldSaveCustom();if(!pe){y("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ye&&Ee&&await e.saveModel(J,pe,pe,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),R>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Be=h.value,ce=Be?Number(Be):void 0,ee=z.map(Se=>Se.id),te={title:r.value.trim(),description:l.value.trim(),priority:Number(c.value),executionMode:k.value,autoMerge:p.value==="true",requireWalkthrough:M.checked,verifyPreset:U.value,dependencyIds:[...A],tagIds:[...I],attachmentIds:ee};if(f)Z&&(F?te.useDefaultModel=!0:ae?(te.adapterName="auto",te.model=ae):(te.adapterName=J,te.model=pe)),ce?te.parentTaskId=ce:te.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(f.status)||delete te.dependencyIds,await e.updateTask(f.id,te),_.clear(),y(`\u5DE5\u5355 #${f.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{F||(ae?(te.adapterName="auto",te.model=ae):Z&&(te.adapterName=J,te.model=pe)),ce&&(te.parentTaskId=ce),te.publishImmediately=V.checked;let Se=await e.createTask(te);_.clear(),y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${Se.id}`)}Le(),await t()}catch(J){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${J.message}`)}})()}),{openCreate:ge,openEdit:De,refresh:oe=>{x=oe,a.classList.contains("hidden")||(T?.setState({boardState:oe}),E())},close:Le}}function Xs(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),c="radar",k=null,p=null,h=null,P="",g="",L=!1,U="Tools/Testing/SmartTest.json",M=!1,W=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},V=()=>{if(W(),M&&!k&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?H():c==="slow"?X():O()},H=()=>{if(!k){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let $=k.latestProfile,b=k.activeDiagnostics||[],C=k.recentRuns||[],q=(k.flakyTests||[]).filter(R=>R.flakyTransitions>0).length,S=$?`${$.effectiveParallelism.toFixed(2)}x (${Math.round($.parallelismEfficiencyRatio*100)}%)`:"-",D=$?Fe($.wallDurationMs):"-",x=$?`${$.totalCases} \u9879\uFF08${$.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",f=b.length>0?b.map(R=>`
            <div class="prof-diag-card ${R.severity==="Error"?"prof-diag-err":R.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(R.code)}</span>
                <strong>${s(R.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(R.message)}</div>
              ${R.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(R.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',A=$&&$.stepProfiles.length>0?`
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
              ${$.stepProfiles.map(R=>`
                <tr class="${R.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(R.stepCommand)}">${R.isSerialBottleneck?"\u26A0 ":""}${s(R.shortLabel)}</td>
                  <td>${s(Fe(R.wallDurationMs))}</td>
                  <td>${R.cumulativeCaseDurationMs>0?s(Fe(R.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${R.allocatedCores} \u6838</td>
                  <td>${R.effectiveParallelism>0?`${R.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${R.totalCases>0?`${R.totalCases}${R.failedCases>0?` (${R.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",I=Math.max(1,...C.map(R=>R.wallDurationMs)),z=C.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${C.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${C.slice().reverse().map(R=>{let Z=Math.max(4,Math.round(R.wallDurationMs/I*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${R.taskId} \xB7 ${s(R.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${R.failedCases>0?"is-fail":""}" style="width:${Z}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(Fe(R.wallDurationMs))} \xB7 ${R.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(D)}</div>
          <div class="prof-kpi-sub">${s(x)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(S)}</div>
          <div class="prof-kpi-sub">${$?`\u914D\u989D ${$.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${b.length}</div>
          <div class="prof-kpi-sub">${k.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${q}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${f}</div>
      ${A}
      ${z}
    `;let _=document.getElementById("profCreateOptTaskBtn");_&&(_.onclick=()=>{let R=[];if(b.length>0){R.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let Z of b)R.push(`- [${Z.code}] ${Z.title}: ${Z.message}${Z.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${Z.suggestion}\uFF09`:""}`);R.push("")}if((k?.slowestSuites||[]).length>0){R.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let Z of(k?.slowestSuites||[]).slice(0,8))R.push(`- ${Z.suiteKey}: \u4E2D\u4F4D ${(Z.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${Z.sharePercent}% / ${Z.caseCount} \u7528\u4F8B\uFF09`)}d(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",R.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},X=()=>{let $=k?.slowestSuites||[],b=k?.latestProfile?.topSlowCases||[],C=k?.flakyTests||[],q=$.length>0?`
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
              ${$.map(x=>{let f=x.deltaVsBaselineMs?`${x.deltaVsBaselineMs>0?"+":""}${Fe(x.deltaVsBaselineMs)}`:"-",A=(x.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(x.suiteKey)}</td>
                    <td>${s(Fe(x.medianDurationMs))}</td>
                    <td>${s(Fe(x.latestDurationMs))}</td>
                    <td ${A}>${s(f)}</td>
                    <td>${x.caseCount}</td>
                    <td>${x.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',S=b.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${b.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${b.map(x=>`
                <tr>
                  <td class="mono">${s(x.suiteKey)}</td>
                  <td class="mono">${s(x.caseName)}</td>
                  <td>${s(Fe(x.durationMs))}</td>
                  <td>${s(x.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",D=C.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${C.map(x=>`
                <tr>
                  <td class="mono">${s(`${x.suiteKey}.${x.caseName}`)}</td>
                  <td><strong style="color:${x.flakyTransitions>0?"var(--warn)":"inherit"};">${x.flakyTransitions}</strong></td>
                  <td>${x.passCount} / ${x.failCount}</td>
                  <td class="text-muted">${s(x.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${q}
      ${S}
      ${D}
    `},O=()=>{let $=p?.configHealth||k?.configHealth,b=$?`${$.status}${$.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",C=p?.previewSteps||[],q=(h?.projectGraph?.length?h.projectGraph:p?.projectGraph)||[],S=h?JSON.stringify(h.recommendedSmartTest,null,2):"";n.innerHTML=`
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(g)}" placeholder="\u4F8B\u5982 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${L?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${C.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${C.length} \u6B65${p?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(p.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${C.map(_=>`
                <tr>
                  <td>${_.index}</td>
                  <td>${s(_.shortLabel)}</td>
                  <td class="mono">${_.parallelBatchId?s(_.parallelBatchId):"\u4E32\u884C"}${_.overrideMaxCpuCores?` \xB7 ${_.overrideMaxCpuCores}\u6838(off=${_.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(_.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${q.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${q.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${q.slice(0,20).map(_=>`
                <tr>
                  <td><strong>${s(_.name)}</strong></td>
                  <td>${_.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${s(_.directoryPrefix||_.relativePath)}</td>
                  <td class="mono">${_.coveredTestIds.length>0?s(_.coveredTestIds.join(", ")):"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${h?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${s(h.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(U)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${h.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${h.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(S)}</pre>
      `:""}
    `;let D=document.getElementById("profPresetSelect");D.value=P,D.onchange=()=>{P=D.value};let x=document.getElementById("profChangedPathsInput");x.onchange=()=>{g=x.value};let f=document.getElementById("profForceFullCb");f.onchange=()=>{L=f.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{u()},document.getElementById("profGenerateDraftBtn").onclick=()=>{w(!1)};let A=document.getElementById("profWritePathInput");A&&(A.onchange=()=>{U=A.value.trim()||"Tools/Testing/SmartTest.json"});let I=document.getElementById("profCopyDraftBtn");I&&S&&(I.onclick=()=>{navigator.clipboard.writeText(S).then(()=>y("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let z=document.getElementById("profWriteDraftBtn");z&&(z.onclick=()=>{(async()=>{let _=(A?.value||U).trim()||"Tools/Testing/SmartTest.json";await Ve(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${_} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await w(!0,_)})()})},v=async()=>{M=!0,V();try{k=await e.getTestProfiler(15,15)}catch($){y(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${$.message}`)}finally{M=!1,V()}},u=async()=>{try{let $=g.split(/[,;\n]/).map(b=>b.trim()).filter(Boolean);p=await e.previewSmartTest({preset:P||void 0,changedPaths:$.length>0?$:void 0,forceFull:L}),V()}catch($){y(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${$.message}`)}},w=async($,b)=>{try{h=await e.generateSmartTest({preset:P||void 0,writeFile:$,outputPath:b||U}),$?(y(h.writtenFilePath?`\u5DF2\u5199\u5165 ${h.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await u()):V()}catch(C){y(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${C.message}`)}},d=()=>{ke("testProfilerModal")};return Pe({id:"testProfilerModal",onClose:d}),l.onclick=d,r.onclick=()=>{c==="smart"?u():v()},a.onclick=()=>{c="radar",V()},i.onclick=()=>{c="slow",V()},o.onclick=()=>{c="smart",V(),p||u()},{open:async()=>{c="radar",we("testProfilerModal"),await v()},close:d}}var na="agentboard.theme",Vn=new Set,Et=io(),ea=null,ta=!1;function io(){try{let e=window.localStorage.getItem(na);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function lo(e){try{window.localStorage.setItem(na,e)}catch{}}function sa(){return Et}function zn(){return Et==="light"||Et==="dark"?Et:ea||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function _n(){let e=zn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Et,t.style.colorScheme=e;for(let n of Vn)n(e,Et);return e}function aa(){if(!ta&&(ta=!0,_n(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Et==="system"&&_n()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function oa(e){return Et=e,lo(e),_n()}function ra(e){return Vn.add(e),()=>Vn.delete(e)}function Kn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var co=new Set(["Draft","Blocked","Queued"]),uo=new Set(["Planning","Running","Waiting","MergeQueued"]),po=new Set(["Done","Cancelled"]),ia=8,Xe=null;function mn(e){Xe&&Xe.container===e&&(e.removeEventListener("scroll",Xe.onScroll),e.removeEventListener("click",Xe.onClick),e.removeEventListener("keydown",Xe.onKeyDown),Xe.resizeObserver&&Xe.resizeObserver.disconnect(),Xe.scrollRafId!==null&&window.cancelAnimationFrame(Xe.scrollRafId),Xe.measureRafId!==null&&window.cancelAnimationFrame(Xe.measureRafId),Xe=null),delete e.dataset.vboardMounted}function pa(e,t){let n=Xe;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function ma(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(f=>[f.id,f])),l=new Map;for(let f of i.scheduledTasks||[])if(f.hasOverlapWarning&&f.lastTaskId){let A=l.get(f.lastTaskId)||[];A.push(f),l.set(f.lastTaskId,A)}let c=new Set(i.staleSessionTaskIds||[]),k=i.sessionActivities||{},p=i.unreadMessageCounts||{},h=To(i.tasks,i.subtaskProgressByTaskId),P=fs(t.testQueue),g=hs(o),L=o?.active??null,U=new Map(i.tasks.map(f=>[f.id,f])),M=i.statusEnteredAtUtcByTaskId||{},W={boardState:t,taskById:U,tagById:r,blockingSchedulesByTaskId:l,staleSet:c,sessionActivities:k,unreadCounts:p,subtaskProgressMap:h,testRunByTaskMap:P,mergeEntryByTaskMap:g,activeMerge:L,statusEnteredAtByTask:M,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},V=i.tasks.filter(f=>!f.isArchived&&(f.status==="Failed"||f.status==="PlanReady")).sort((f,A)=>{let I=da(f,M),z=da(A,M);return I-z||f.id-A.id}),H=i.tasks.filter(f=>!f.isArchived&&f.status!=="Failed"&&f.status!=="PlanReady"),X=ca(H),O=ua(X),v=H.filter(f=>co.has(f.status)).length,u=H.filter(f=>uo.has(f.status)).length,w=H.filter(f=>po.has(f.status)).length,d=H.filter(f=>f.status==="Done").map(f=>f.id),$=i.tasks.filter(f=>!!f.isArchived),b=n.archivedSectionExpanded?$.length:i.archivedTaskCount??$.length,C=n.archivedSectionExpanded?ca($,"desc"):[],q=ua(C),S=mo(e,W,a),D=e.clientWidth||window.innerWidth||1024;S.lastContainerWidth>0&&Math.abs(D-S.lastContainerWidth)>12&&S.measuredHeights.clear(),S.lastContainerWidth=D,S.ctx=W,S.callbacks=a,S.mainParentIds=O,S.archivedParentIds=q,S.doneIds=d,S.sectionTaskIds={attention:V.map(f=>f.id),main:H.map(f=>f.id),archived:n.archivedSectionExpanded?$.map(f=>f.id):[]};let x=go({attentionTasks:V,mainTasksCount:H.length,mainForest:X,mainParentIds:O,notStartedCount:v,inProgressCount:u,completedCount:w,doneIds:d,archivedCountDisplay:b,archivedForest:C,archivedParentIds:q,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:S.sectionTaskIds,containerWidth:D});S.orderedVisibleTaskIds=x.filter(f=>f.kind==="task-row").map(f=>f.task.id),S.items=x,Gn(S),In(S,!0)}function mo(e,t,n){if(Xe&&Xe.container===e&&e.dataset.vboardMounted==="1")return Xe;mn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,In(o,!1)}))},onClick:r=>yo(r,o),onKeyDown:r=>bo(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Gn(o),In(o,!0)):In(o,!1)}),o.resizeObserver.observe(e)),Xe=o,o}function go(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:l,completedCount:c,doneIds:k,archivedCountDisplay:p,archivedForest:h,archivedParentIds:P,archivedExpanded:g,collapsedTaskIds:L,selectedTaskIds:U,sectionTaskIds:M,containerWidth:W}=e,V=v=>{let u=M[v]||[];if(u.length===0)return"";let w=u.filter(b=>U.has(b)).length,d=w>0&&w===u.length,$=w>0&&w<u.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${v}" title="${d?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${u.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${$?" is-partial":""}" data-section-select="${v}" ${d?"checked":""} />
      </label>
    `},H=n.filter(v=>v.status==="Failed").length,X=n.filter(v=>v.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${V("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${H>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${H}</span>`:""}
          ${X>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${X}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${se("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((v,u)=>{t.push({kind:"task-row",key:`task:att:${v.id}`,section:"attention",task:v,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:u===n.length-1,estimatedHeight:Qn(v,W)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${V("main")}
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${se("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${se("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${k.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${se("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${k.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let O=la(i,L);if(O.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):O.forEach((v,u)=>{t.push({kind:"task-row",key:`task:main:${v.node.task.id}`,section:"main",task:v.node.task,depth:v.depth,hasChildren:v.hasChildren,isExpanded:v.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:v.node.parentInSameSection,isLastInSection:u===O.length-1,estimatedHeight:Qn(v.node.task,W)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&h.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?V("archived"):""}
          <span class="section-collapse-caret">${se(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${p}</span>
          <span class="text-faint">${g?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&P.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${se("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${se("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),g){let v=la(h,L);v.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):v.forEach((u,w)=>{t.push({kind:"task-row",key:`task:arch:${u.node.task.id}`,section:"archived",task:u.node.task,depth:u.depth,hasChildren:u.hasChildren,isExpanded:u.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:u.node.parentInSameSection,isLastInSection:w===v.length-1,estimatedHeight:Qn(u.node.task,W)})})}return t}function Qn(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Gn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function fo(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function In(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=fo(e.offsets,a,n),l=r;for(;l<n-1&&e.offsets[l+1]<o;)l++;let c=Math.max(0,r-ia),k=Math.min(n-1,l+ia);if(!t&&c===e.lastRenderStart&&k===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=k;let p=[];for(let P=c;P<=k;P++)p.push(vo(e.items[P],e.ctx));let h=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(h)}px, 0)`,e.windowEl.innerHTML=p.join(""),Kt(),ho(e,c)}function ho(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let c=n[l],k=c.dataset.vkey;if(!k)continue;let p=c.offsetHeight;if(p>0){let h=e.measuredHeights.get(k);(h===void 0||Math.abs(h-p)>=1)&&(e.measuredHeights.set(k,p),i=!0)}}if(!i)return;Gn(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function vo(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",k=e.hasItems?"is-has-items":"is-empty",p=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${k} ${p} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let l=0;l<n;l++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=$o(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function yo(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let U=a.dataset.sectionSelect,M=t.sectionTaskIds[U]||[];t.callbacks.onToggleSectionSelection(M,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let k=n.closest(".card-force-wake");if(k){e.stopPropagation(),t.callbacks.onForceWake(Number(k.dataset.taskId));return}let p=n.closest(".card-archive-btn");if(p){e.stopPropagation(),t.callbacks.onArchiveTask(Number(p.dataset.taskId),p.dataset.nextArchived==="true");return}let h=n.closest(".card-approve-btn");if(h){e.stopPropagation(),t.callbacks.onApprovePlan(Number(h.dataset.taskId));return}let P=n.closest(".card-retry-btn");if(P){e.stopPropagation(),t.callbacks.onRetryTask(Number(P.dataset.taskId));return}let g=n.closest(".card-start-now-btn");if(g){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(g.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let U=[...t.doneIds];if(U.length===0)return;(async()=>await Ve(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${U.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(U))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let L=n.closest(".task-row-card");if(L&&L.dataset.taskId){let U=Number(L.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(U,!t.ctx.selectedTaskIds.has(U),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(U)}}function bo(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function la(e,t){let n=[],a=(i,o)=>{for(let r of i){let l=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:l,isExpanded:c}),l&&c&&a(r.children,o+1)}};return a(e,0),n}function da(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function ca(e,t="asc"){let n=new Map(e.map(p=>[p.id,p])),a=new Map,i=[];for(let p of e)if(p.parentTaskId&&n.has(p.parentTaskId)&&p.parentTaskId!==p.id){let h=a.get(p.parentTaskId)||[];h.push(p),a.set(p.parentTaskId,h)}else i.push(p);let o=t==="desc"?(p,h)=>h.id-p.id:(p,h)=>p.id-h.id;i.sort(o);for(let p of a.values())p.sort((h,P)=>h.id-P.id);let r=new Set,l=(p,h)=>{r.add(p.id);let P=a.get(p.id)||[],g=[];for(let L of P)r.has(L.id)||g.push(l(L,!0));return{task:p,children:g,parentInSameSection:h}},c=i.map(p=>l(p,!1)),k=e.filter(p=>!r.has(p.id)).sort(o);for(let p of k)r.has(p.id)||c.push(l(p,!1));return c}function ua(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function $o(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=t.staleSet.has(e.id),o=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,c=t.boardState.snapshot.mergeLockTaskId===e.id,k=t.testRunByTaskMap.get(e.id),p=`card-st-${e.status}`,h=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",P=a.length>0?"card-schedule-warn":"",g=e.isArchived?"card-is-archived":"",L=t.selectedTaskIds.has(e.id),U=L?"card-is-selected":"",M="";n.isTreeSection&&(n.hasChildren?M=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${se(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:M='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let W="";e.status==="Failed"&&e.lastError?W=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(W=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let V=[];if(n.showEnteredWait){let w=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(w).getTime())/1e3);V.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${se("clock",12)}
        <span data-live-since="${s(w)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(Ke(d))}</span>
      </span>
    `)}if(e.status==="Waiting"){let w=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"\u4FE1\u7BB1";V.push(`
      <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${se("clock",12)}
        <span>\u7B49 ${s(w)} \xB7 ${s(yn(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let H=Tn(t.subtaskProgressMap.get(e.id),"row");if(H&&V.push(H),e.status==="MergeQueued"){let w=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),$=kn(w,d,k);$&&V.push(`<div class="row-progress-slot">${$}</div>`)}else{let w=ln(k,e.status,!0);w&&V.push(`<div class="row-progress-slot">${w}</div>`)}let X=wo(o,i);X&&V.push(X);let O=[];e.parentTaskId&&!n.parentInSameSection&&O.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${se("arrow-up",10)}#${e.parentTaskId}</span>`),r>0&&O.push(`<span class="tag tag-msg">${se("mail",11)}<span>${r}</span></span>`),l>0&&O.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${se("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?O.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${se("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${se("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&O.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${se("file-text",11)}<span>WT</span></span>`),c&&O.push(`<span class="tag tag-warn">${se("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let w of a)O.push(`<span class="tag tag-err" title="${s(w.overlapWarningMessage||"")}">${se("alert",11)}<span>\u963B\u585E:${s(w.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&O.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&O.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(w=>`#${w}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?O.push(`<span class="tag tag-hash">${s(yt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&O.push(`<span class="tag tag-branch">\u5206\u652F@${s(yt(e.deliveredBranchHash))}</span>`);let v=(e.tagIds||[]).map(w=>t.tagById.get(w)).filter(w=>!!w);for(let w of v.slice(0,2))O.push(`<span class="tag tag-custom" style="border-color:${s(w.color)};color:${s(w.color)};">${s(w.name)}</span>`);v.length>2&&O.push(`<span class="tag">+${v.length-2}</span>`);let u=[];return u.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${se("folder",12)}</button>`),!e.isArchived&&ko(e,t)&&u.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${se("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&u.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${se("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&u.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${se("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&u.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${se("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&u.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${se("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&u.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${se("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${p} ${P} ${g} ${U}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${L?"checked":""} />
        </label>
        ${M}
        <span class="task-key ${h}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(We[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${W}
        </div>
      </div>
      <div class="row-center">
        ${V.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${O.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${u.length>0?`<div class="row-actions">${u.join("")}</div>`:""}
      </div>
    </article>
  `}function To(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=$n(o);r&&n.set(i,r)}return n}function ko(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function wo(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${se("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${se("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${se("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${se("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${se("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${se("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${se("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${se("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Jn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Zn=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Yn=80,Rt=new Set,it="full",ga="",fa=0,ha=0,Oe=0,Je=0,Xn=0,gn=null,So=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Mo(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Zn[Zn.length-1];for(let p of Zn)if(p>=o){r=p;break}let l=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,k=[];for(let p=c;p<=t;p+=r){let h=(p-e)/a*100;h>=0&&h<=100&&k.push({ms:p,pct:h,label:vn(p,l)})}return(k.length===0||k[0].pct>14)&&k.unshift({ms:e,pct:0,label:vn(e,l)}),k[k.length-1].pct<86&&k.push({ms:t,pct:100,label:vn(t,l)}),k}function va(e,t,n,a){gn&&(gn.disconnect(),gn=null),e.className="timeline-page";let i=new Map(n.map(N=>[N.id,N])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;ga!==l||Je<=Oe||Oe<o-12e4||Je>r+3e5?(ga=l,Oe=o,Je=r):Math.abs(Je-ha)<9e4&&Math.abs(Oe-fa)<9e4?(Oe=o,Je=r):(Oe=Math.max(o,Math.min(Oe,r-6e4)),Je=Math.min(r,Math.max(Oe+6e4,Je))),fa=o,ha=r;let c=t.excludedArchivedTaskCount??0,k=So.map(N=>`
    <button type="button" class="view-btn ${a.rangePreset===N.key?"active":""}" data-tl-range="${N.key}">${N.label}</button>
  `).join(""),p=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,h=Jn.map(N=>`
      <button type="button" class="legend-item legend-toggle ${Rt.has(N.key)?"is-hidden":""}" data-series-toggle="${N.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${N.swatchClass}" style="border-top-color:${N.color};"></i>
        <span>${s(N.label)}</span>
      </button>
    `).join(""),P=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(N=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${qt[N]};"></i>
      ${s(We[N])}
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
          ${h}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${it==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${it==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${it==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${it==="mini"?"is-mini":it==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${P}
    </div>
  `;let g=e.querySelector("#tlWorkspace"),L=e.querySelector("#tlChartBand"),U=e.querySelector("#tlYAxisCol"),M=e.querySelector("#tlChartWrap"),W=e.querySelector("#tlTopAxisTrack"),V=e.querySelector("#tlTopTicks"),H=e.querySelector("#tlBottomTicks"),X=e.querySelector("#tlScroll"),O=e.querySelector("#tlRowsHost"),v=e.querySelector("#tlCrosshairLine"),u=e.querySelector("#tlCrosshairPill"),w=e.querySelector("#tlChartTooltip"),d=Date.now(),$=t.concurrencySeries||[],b=$.map(N=>new Date(N.atUtc).getTime()),C=[],q=()=>W.getBoundingClientRect(),S=()=>window.innerWidth<=640?60:44,D=()=>{let N=Math.max(240,W.clientWidth||640);C=Mo(Oe,Je,N);let T=C.map((E,G)=>`<span class="tl-tick-label ${G===0&&E.pct<4?"is-first":G===C.length-1&&E.pct>96?"is-last":""}" style="left:${E.pct.toFixed(3)}%;">${s(E.label)}</span>`).join("");V.innerHTML=T,H.innerHTML=T},x=()=>{if(it==="collapsed")return;let N=Math.max(240,Math.floor(M.clientWidth||W.clientWidth||640)),T=it==="mini"?64:154,E=10,ne=Math.max(24,T-E-8),he=Math.max(1,Je-Oe),Te=Jn.filter(ce=>!Rt.has(ce.key)),de=$.reduce((ce,ee)=>Math.max(ce,ee.activeExecutionCount,ee.activeTestCount??0,ee.queuedTestCount??0,ee.waitingCount,ee.mergeQueuedCount,ee.planReadyCount),0),me=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,de+1,2),Me=ce=>(ce-Oe)/he*N,He=ce=>E+ne-ce/me*ne;U.innerHTML=`<span>${me}</span>${it==="full"?`<span>${Math.round(me/2)}</span>`:""}<span>0</span>`;let ue=ne/me,ge=Math.min(3.2,Math.max(1.8,ue*.22)),De=E+2,Ce=E+ne-1.5,Le=new Map;for(let ce of Te)Le.set(ce.key,new Array($.length));for(let ce=0;ce<$.length;ce++){let ee=$[ce],te=new Map;for(let Se of Te){let Ne=Se.pick(ee),et=te.get(Ne)||[];et.push(Se),te.set(Ne,et)}for(let[Se,Ne]of te.entries()){let et=He(Se),at=Ne.length;for(let ct=0;ct<at;ct++){let St=et;at>1?St=Se===0?Ce-(at-1-ct)*ge:et+(ct-(at-1)/2)*ge:Se===0&&(St=Ce),Le.get(Ne[ct].key)[ce]=Math.max(De,Math.min(Ce,St))}}}let _e=ce=>{if($.length===0)return"";let ee=Le.get(ce.key);if(!ee||ee.length===0)return"";let te=`M ${Me(b[0]).toFixed(1)} ${ee[0].toFixed(1)}`;for(let Se=1;Se<$.length;Se++){let Ne=ee[Se-1].toFixed(1),et=Me(b[Se]).toFixed(1),at=ee[Se].toFixed(1);te+=` L ${et} ${Ne} L ${et} ${at}`}return te},oe=()=>{if($.length===0||Rt.has("active"))return"";let ce=`M ${Me(b[0]).toFixed(1)} ${He($[0].activeExecutionCount).toFixed(1)}`;for(let Ne=1;Ne<$.length;Ne++){let et=He($[Ne-1].activeExecutionCount).toFixed(1),at=Me(b[Ne]).toFixed(1),ct=He($[Ne].activeExecutionCount).toFixed(1);ce+=` L ${at} ${et} L ${at} ${ct}`}let ee=Me(b[$.length-1]).toFixed(1),te=Me(b[0]).toFixed(1),Se=(E+ne).toFixed(1);return`${ce} L ${ee} ${Se} L ${te} ${Se} Z`},J=C.map(ce=>{let ee=ce.pct/100*N;return`<line x1="${ee.toFixed(1)}" y1="${E}" x2="${ee.toFixed(1)}" y2="${(E+ne).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),pe=[0,Math.round(me/2),me].filter((ce,ee,te)=>te.indexOf(ce)===ee).map(ce=>{let ee=He(ce);return`<line x1="0" y1="${ee.toFixed(1)}" x2="${N}" y2="${ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ye=He(t.maxConcurrency),Ee=oe(),Be=Te.map(ce=>{let ee=_e(ce);if(!ee)return"";let te=ce.dashArray?` stroke-dasharray="${ce.dashArray}"`:"";return`<path d="${ee}" fill="none" stroke="${ce.color}" stroke-width="${ce.strokeWidth}"${te} stroke-linejoin="round" stroke-linecap="round" />`}).join("");M.innerHTML=`
      <svg width="${N}" height="${T}" viewBox="0 0 ${N} ${T}" class="concurrency-svg" preserveAspectRatio="none">
        ${pe}
        ${J}
        <line x1="0" y1="${ye.toFixed(1)}" x2="${N}" y2="${ye.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Ee?`<path d="${Ee}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Be}
      </svg>
    `},f=()=>{let N=t.tasks.length;if(N===0){O.style.paddingTop="0px",O.style.paddingBottom="0px",O.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let T=S(),E=Math.max(1,Je-Oe),G=N>Yn,ne=0,he=N;if(G){let me=X.clientHeight||480,Me=Math.ceil(me/T);ne=Math.max(0,Math.floor(X.scrollTop/T)-8),he=Math.min(N,ne+Me+16),O.style.paddingTop=`${ne*T}px`,O.style.paddingBottom=`${Math.max(0,N-he)*T}px`}else O.style.paddingTop="0px",O.style.paddingBottom="0px";let Te=C.map(me=>`<span class="gantt-gridline" style="left:${me.pct.toFixed(3)}%;"></span>`).join(""),de=t.tasks.slice(ne,he);O.innerHTML=de.map(me=>{let Me=me.tagIds.slice(0,1).map(ge=>{let De=i.get(ge);return De?`<span class="tag tag-custom" style="border-color:${s(De.color)};color:${s(De.color)};">${s(De.name)}</span>`:""}).join(""),He=me.spans.map(ge=>{let De=new Date(ge.startedAtUtc).getTime(),Ce=ge.endedAtUtc?new Date(ge.endedAtUtc).getTime():d;if(Ce<=Oe||De>=Je)return"";let Le=Math.max(Oe,De),_e=Math.min(Je,Ce);if(_e<=Le)return"";let oe=(Le-Oe)/E*100,J=Math.max(.45,(_e-Le)/E*100),pe=qt[ge.status]||"#64748b",ye=Math.max(0,(Ce-De)/1e3),Ee=`${We[ge.status]||ge.status}\uFF08\u7B2C ${ge.attempt} \u6B21\uFF09
${Re(ge.startedAtUtc)} ~ ${ge.endedAtUtc?Re(ge.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ke(ye)}${ge.note?`
\u8BF4\u660E\uFF1A${ge.note}`:""}`;return`<div class="gantt-seg" style="left:${oe.toFixed(3)}%;width:${J.toFixed(3)}%;background:${pe};" title="${s(Ee)}"></div>`}).join(""),ue=me.currentStatus==="Failed"?"task-key-err":me.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${me.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${me.taskId}</span>
              <span class="gantt-title" title="${s(me.title)}">${s(me.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(me.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(We[me.currentStatus]||me.currentStatus)}</span>
              ${Me}
            </div>
          </div>
          <div class="gantt-track">
            ${Te}
            <div class="gantt-bar-wrap">${He}</div>
          </div>
        </div>
      `}).join("")},A=()=>{D(),x(),f()},I=(N,T)=>{let E=q(),G=g.getBoundingClientRect();if(E.width<=0)return;let ne=N-E.left;if(ne<0||ne>E.width){z();return}let he=E.left-G.left+ne,Te=(it==="collapsed"?W:L).getBoundingClientRect().top-G.top,de=X.getBoundingClientRect().bottom-G.top;v.style.top=`${Math.max(0,Math.round(Te))}px`,v.style.height=`${Math.max(0,Math.round(de-Te))}px`,v.style.transform=`translateX(${he.toFixed(1)}px)`,v.classList.remove("hidden");let me=ne/E.width,Me=Oe+me*(Je-Oe);u.textContent=Fn(Me);let He=Math.max(58,Math.min(E.width-58,ne));if(u.style.left=`${He.toFixed(0)}px`,u.classList.remove("hidden"),T&&$.length>0&&it!=="collapsed"){let ue=0;for(let J=0;J<b.length&&b[J]<=Me;J++)ue=J;let ge=$[ue],De=Jn.map(J=>`
        <div class="chart-tooltip-row" ${Rt.has(J.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${J.color};"></i>${s(J.label)}</span>
          <span class="chart-tooltip-val">${J.pick(ge)}</span>
        </div>
      `).join("");w.innerHTML=`
        <div class="chart-tooltip-time">${s(Fn(Me))}</div>
        ${De}
      `,w.classList.remove("hidden");let Ce=w.offsetWidth||180,Le=L.getBoundingClientRect().top-G.top+8,_e=he+12,oe=_e+Ce>G.width-8?Math.max(8,he-Ce-12):_e;w.style.top=`${Math.round(Le)}px`,w.style.left=`${Math.round(oe)}px`}else w.classList.add("hidden")},z=()=>{v.classList.add("hidden"),u.classList.add("hidden"),w.classList.add("hidden")},_=(N,T=.5)=>{let E=Math.max(6e4,r-o),G=Je-Oe,ne=Math.min(E,6e4),he=Math.max(ne,Math.min(E,G*N)),de=Oe+G*T-he*T,me=de+he;de<o&&(de=o,me=Math.min(r,de+he)),me>r&&(me=r,de=Math.max(o,me-he)),Oe=de,Je=me,A()},R=()=>{Oe=o,Je=r,A()},Z=e.querySelector("#tlToggleArchivedBtn");Z&&(Z.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(N=>{N.onclick=()=>{let T=N.dataset.tlRange;T&&T!==a.rangePreset&&a.onChangeRangePreset(T)}}),e.querySelectorAll("[data-series-toggle]").forEach(N=>{N.onclick=()=>{let T=N.dataset.seriesToggle;Rt.has(T)?(Rt.delete(T),N.classList.remove("is-hidden")):(Rt.add(T),N.classList.add("is-hidden")),x()}}),e.querySelectorAll("[data-chart-mode]").forEach(N=>{N.onclick=()=>{it=N.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(T=>T.classList.toggle("active",T===N)),L.classList.toggle("is-mini",it==="mini"),L.classList.toggle("is-collapsed",it==="collapsed"),A()}}),e.querySelector("#tlZoomInBtn").onclick=()=>_(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>_(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>R(),W.ondblclick=()=>R();let j=null,Q=0,ae=0;W.onmousedown=N=>{j=N.clientX,Q=Oe,ae=Je;let T=G=>{if(j===null)return;let ne=Math.max(1,W.clientWidth),he=G.clientX-j,Te=ae-Q,de=-(he/ne)*Te,me=Q+de,Me=ae+de;me<o&&(me=o,Me=o+Te),Me>r&&(Me=r,me=Math.max(o,r-Te)),Oe=me,Je=Me,A()},E=()=>{j=null,window.removeEventListener("mousemove",T),window.removeEventListener("mouseup",E)};window.addEventListener("mousemove",T),window.addEventListener("mouseup",E)};let F=(N,T)=>{if(T&&!N.ctrlKey&&!N.metaKey)return;N.preventDefault();let E=q(),G=E.width>0?Math.max(0,Math.min(1,(N.clientX-E.left)/E.width)):.5;_(N.deltaY>0?1.35:.74,G)};if(W.addEventListener("wheel",N=>F(N,!1),{passive:!1}),g.addEventListener("wheel",N=>F(N,!0),{passive:!1}),M.onmousemove=N=>I(N.clientX,!0),X.onmousemove=N=>I(N.clientX,!1),g.onmouseleave=()=>z(),O.onclick=N=>{let T=N.target.closest(".gantt-row");T&&T.dataset.taskId&&a.onSelectTask(Number(T.dataset.taskId))},X.onscroll=()=>{Xn=X.scrollTop,t.tasks.length>Yn&&f()},A(),X.scrollTop=Xn,t.tasks.length>Yn&&Xn>0&&f(),typeof ResizeObserver<"u"){let N=Math.floor(W.clientWidth);gn=new ResizeObserver(()=>{let T=Math.floor(W.clientWidth);T>0&&Math.abs(T-N)>=6&&(N=T,A())}),gn.observe(W)}}function ya(e){aa();let t=null,n=null,a=null,i="board",o=!1,r=new Set,l=new Set,c=null,k=!0,p="24h",h=new Map,P=0,g=!1,L,U="",M="",W=null,V=!1,H=!1,X="",O="normal",v="",u={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},w=document.getElementById("mainContent"),d=document.getElementById("systemAlertBar"),$=document.getElementById("batchActionBar"),b=document.getElementById("repoPopover"),C=document.getElementById("queuePopover"),q=document.getElementById("resourcePopover"),S=document.getElementById("toolsMenuPopover"),D=document.getElementById("filterPopover"),x=document.getElementById("repoBadge"),f=document.querySelector(".view-switch"),A=document.getElementById("queuePillBtn"),I=document.getElementById("resourcePillBtn"),z=document.getElementById("toolsMenuBtn"),_=document.getElementById("moreFilterBtn"),R=document.getElementById("refreshBtn"),Z=document.getElementById("createBtn"),j=document.querySelector(".filterbar"),Q=document.getElementById("filterTimePreset"),ae=document.getElementById("customTimeWrap"),F=document.getElementById("filterCustomFrom"),N=document.getElementById("filterCustomTo"),T=document.getElementById("filterTerminalOnly"),E=document.getElementById("filterTagSelect"),G=document.getElementById("filterIncludeChildTags"),ne=document.getElementById("filterSearch"),he=document.getElementById("filterCountBadge"),Te=document.getElementById("clearFilterBtn"),de=document.getElementById("activeFilterCount"),me=document.getElementById("archiveBoxBtn"),Me=()=>{R.innerHTML=`${se("refresh",13)}<span>\u5237\u65B0</span>`,Z.innerHTML=`${se("plus",13)}<span>\u65B0\u5EFA</span>`,S.querySelectorAll("[data-menu-icon]").forEach(B=>{let Y=B.dataset.menuIcon;if(Y){let ie=B.textContent||"";B.innerHTML=`${se(Y,14)}<span>${s(ie)}</span>`}});let m={system:"monitor",light:"sun",dark:"moon"};S.querySelectorAll("[data-theme-pref]").forEach(B=>{let Y=B.dataset.themePref,ie=B.textContent||"";B.innerHTML=`${se(m[Y],12)}<span>${s(ie)}</span>`})},He=()=>{let m=sa(),B=zn();S.querySelectorAll("[data-theme-pref]").forEach(Y=>{Y.classList.toggle("active",Y.dataset.themePref===m)}),z.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Kn(m,B)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};Me(),He(),ra(()=>{He(),i==="timeline"&&t&&n&&ze(t)&&Ae()}),S.querySelectorAll("[data-theme-pref]").forEach(m=>{m.onclick=()=>{let B=m.dataset.themePref,Y=oa(B);y(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Kn(B,Y)}`)}}),Rs();let ue=m=>{for(let B of[b,C,q,S,D])B!==m&&B.classList.add("hidden")},ge=()=>{Ce(),o=!1,r.clear(),l.clear(),c=null,h.clear(),u.selectedTagId=null,u.search="",E.value="",ne.value="",n=null,U="",M=""},De=Vs(e,{onRepositoryChanged:async()=>{ge(),await le(!1,!0)},onUserConfigUpdated:async()=>{await le(!1,!0)}}),Ce=()=>{a=null,ws(),ke("detailDrawer")};Pe({id:"detailDrawer",onClose:Ce,hasUnsavedChanges:Ss,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Pe({id:"attachModal",onClose:()=>ke("attachModal"),hasUnsavedChanges:()=>{let m=document.getElementById("attachModal");if(!m||m.classList.contains("hidden"))return!1;let B=document.getElementById("inAttachSessionId").value.trim(),Y=document.getElementById("inAttachTitle").value.trim(),ie=document.getElementById("inAttachDesc").value.trim();return!!(B||Y||ie)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Pe({id:"perfPlanModal",onClose:()=>ke("perfPlanModal")}),Pe({id:"fastForwardModal",onClose:()=>ke("fastForwardModal")});let Le=()=>{De.open(t,"user")},_e=Ys(e,async()=>{await le(!1,!0)},Le),oe=ds(e,async m=>{m&&(l.clear(),c=null),await le(!1,!0)},Le),J=Zs(e,async()=>{await le(!1,!0)}),pe=Ds(e,async()=>{await le(!1,!0)},Le),ye=Ls(e),Ee=Hs(e),Be=Xs(e,(m,B)=>{ze(t)&&_e.openCreate(t,null,{title:m,description:B})}),ce=zs(e,{onOpenUpdateFeedSettings:()=>{De.open(t,"user")},onReconnectingChange:(m,B)=>{H=m,X=B||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let Y=(t?.snapshot?.scheduledTasks||[]).filter(ie=>ie.hasOverlapWarning);Ft(Y)},onStatusLoaded:m=>{let B=document.getElementById("menuUpdateMeta");if(B){let Y=Ge(m.currentVersion);B.textContent=m.lastCheck?.hasUpdate?`${Y} \xB7 \u6709\u65B0\u7248`:Y}},onUpdateCompleted:async()=>{await le(!1,!0)}}),ee=Qs(e,{onLifecycleModeChange:(m,B)=>{O=m,v=B||"";let Y=(t?.snapshot?.scheduledTasks||[]).filter(ie=>ie.hasOverlapWarning);Ft(Y)},onRestartCompleted:async()=>{await le(!1,!0)}}),te=_s(e,async()=>{await le(!1,!0)},m=>{nt(m,!1)},Le),Se={onSelectTask:m=>{nt(m,!1)},onUpdateRuntime:async(m,B,Y,ie,be)=>{try{await e.updateRuntime(m,B,Y,ie,be),be&&y("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await le(!1,!0)}catch($e){y(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${$e.message}`)}},onProbeAntigravity:async()=>{try{let m=await e.probeAntigravity();return y(m.message||(m.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await le(!1,!0),m}catch(m){return y(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${m.message}`),null}},onConnectAntigravity:async m=>{try{let B=await e.connectAntigravity(m);return y(B.message||(B.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),B.connected&&await le(!1,!0),B}catch(B){return y(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${B.message}`),null}},onProbeAdapter:async m=>{try{let B=await e.probeAdapter(m),Y=B.connected?`${m} \u8FDE\u63A5\u6B63\u5E38`:`${m} \u672A\u8FDE\u63A5`,ie=typeof B.syncedModelCount=="number"&&B.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${B.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return y(`${B.message||Y}${ie}`),await le(!1,!0),B}catch(B){return y(`\u68C0\u6D4B ${m} \u8FDE\u63A5\u5931\u8D25\uFF1A${B.message}`),null}},onRefreshAdapterModels:async m=>{try{let B=await e.refreshAdapterModels(m),Y=B.models?.length??0;return y(`\u5DF2\u5237\u65B0 ${B.adapterName||m} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${Y} \u4E2A\u6A21\u578B\uFF09`),await le(!1,!0),B}catch(B){return y(`\u5237\u65B0 ${m} \u6A21\u578B\u5931\u8D25\uFF1A${B.message}`),null}},onApplyPerformancePreset:async m=>{try{let B=await e.applyPerformancePreset(m,!1);y(B.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${B.record.presetName}\u300D\uFF1A${B.record.summary}`:`\u9884\u8BBE\u300C${B.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${B.record.errorMessage||B.record.summary}`),await le(!1,!0)}catch(B){y(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${B.message}`)}},onOpenPerformancePlanModal:()=>{ue(),et()},onOpenTestProfilerModal:()=>{ue(),ze(t)&&Be.open(t)},onShowToast:m=>{y(m)}},Ne={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async m=>{let B=await e.setPerformancePlanEnabled(m);return await le(!0,!0),B},onSavePreset:async m=>{let B=await e.savePerformancePreset(m);return await le(!0,!0),B.snapshot},onDeletePreset:async m=>{let B=await e.deletePerformancePreset(m);return await le(!0,!0),B},onApplyPreset:async(m,B)=>{let Y=await e.applyPerformancePreset(m,B);return await le(!0,!0),Y},onSaveRule:async m=>{let B=await e.savePerformanceRule(m);return await le(!0,!0),B.snapshot},onDeleteRule:async m=>{let B=await e.deletePerformanceRule(m);return await le(!0,!0),B},onToggleRule:async(m,B)=>{let Y=await e.togglePerformanceRule(m,B);return await le(!0,!0),Y.snapshot},onApplyTemplate:async m=>{let B=await e.applyPerformanceTemplate(m);return await le(!0,!0),B},onConfirm:(m,B,Y="\u786E\u5B9A",ie=!1)=>Ve(B,m,Y,ie),onShowToast:m=>y(m)};async function et(){we("perfPlanModal"),t?.performancePlan&&Ye(t.performancePlan,Ne);try{let m=await e.getPerformancePlans();Ye(m,Ne)}catch(m){y(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${m.message}`)}}function at(){if(!t||!t.snapshot){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let m=document.getElementById("fastForwardTargetHint");m&&(m.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,we("fastForwardModal")}async function ct(){if(!ze(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?Ae():(o=!0,await le(!1,!0)),window.requestAnimationFrame(()=>{pa(w,"archived")})}function St(m){let B=m.snapshot?(()=>{let{generatedAtUtc:Y,...ie}=m.snapshot;return ie})():null;return JSON.stringify({hasActiveRepository:m.hasActiveRepository!==!1&&!!m.snapshot,activeRepositoryId:m.activeRepositoryId??null,repositories:m.repositories??[],userConfig:m.userConfig??null,snapshot:B,adapters:m.adapters,modelsByAdapter:m.modelsByAdapter,connectedWaiterTaskIds:m.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:m.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:m.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:m.pendingMergeRetryTaskIds,testQueue:m.testQueue,mergeQueue:m.mergeQueue,performancePlan:m.performancePlan})}function Ht(m,B){if(t){y(`${m}\uFF1A${B}`);return}mn(w),w.className="tree-page",w.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(m)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(B)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let Y=document.getElementById("retryBootBtn");Y&&(Y.onclick=()=>{le(!1,!0)})}function ze(m){return!!(m&&m.hasActiveRepository!==!1&&m.snapshot)}function Dt(){if(!t)return;let m=t.repositories||[],B=document.getElementById("menuRepoMgrMeta");B&&(B.textContent=m.length>0?`${m.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let Y=document.getElementById("menuPerfPlanMeta");if(Y){let Ie=t.performancePlan;Ie?Ie.enabled?Ie.nextTrigger?Y.textContent=`\u4E0B\u6B21 ${Ie.nextTrigger.displayText}`:Y.textContent=Ie.presets.length>0?`${Ie.presets.length} \u9884\u8BBE`:"":Y.textContent="\u5DF2\u505C\u7528":Y.textContent=""}if(!ze(t)){x.textContent=m.length>0?`\u9009\u62E9\u4ED3\u5E93 (${m.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",f.classList.add("hidden"),j.classList.add("hidden"),H||O!=="normal"?Ft([]):d.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Ie=(t.adapters||[]).filter(Rn=>Rn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${Ie}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",A.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),me.textContent="\u5DF2\u5F52\u6863 (0)",me.classList.add("hidden"),q.classList.contains("hidden")||xn(q,t,Se),b.classList.contains("hidden")||En(b,t,Jt);return}f.classList.remove("hidden"),j.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ie,testQueue:be,mergeQueue:$e}=t;x.textContent=`${ie.repositoryName} \xB7 ${ie.baseBranch} \u25BE`;let je=Math.max(1,ie.totalLogicalProcessors??16),ot=ie.testMaxCpuCores??0,st=ot>0&&ot<je?`${ot}\u6838`:"\u6EE1\u6838",vt=document.getElementById("slotLiveDot");vt.className=ie.dispatchPaused?"live-dot is-warn":ie.activeSlotCount>0?"live-dot is-run":"live-dot";let lt=t.performancePlan?.currentMaxCpuPerformancePercent,Mt=lt!=null&&lt<100?` \xB7 CPU ${lt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${ie.activeSlotCount}/${ie.maxConcurrency} \xB7 ${st}${Mt}`;let pt=t.performancePlan?.recentEvents?.[0];V?pt&&pt.eventId!==W&&(W=pt.eventId,pt.triggerSource==="schedule"&&y(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${pt.presetName}\u300D\uFF1A${pt.summary}`)):(V=!0,W=pt?.eventId||null);let xt=$e?.active,xe=$e?.queued?.length??0,Nt=be?.running||[],It=be?.queued?.length??0,fe=document.getElementById("queueLiveDot"),Ue=document.getElementById("queuePillText");if(A.classList.remove("is-active","is-test-running","is-warn"),xt){A.classList.add("is-active"),fe.className="live-dot is-merge";let Ie=xe+It;Ue.textContent=`\u5408\u5165 #${xt.taskId} ${xt.stageLabel}${Ie>0?` (+${Ie})`:""}`}else if(Nt.length>0){A.classList.add("is-test-running"),fe.className="live-dot is-test";let Ie=Nt[0],Rn=(Ie.totalStepCount||0)>0?` ${Math.min(Ie.currentStepIndex||(Ie.completedStepCount||0)+1,Ie.totalStepCount)}/${Ie.totalStepCount}`:"",wa=Ie.estimatedRemainingMs?` ~${Fe(Ie.estimatedRemainingMs)}`:"",ns=Math.max(0,Nt.length-1)+It+xe;Ue.textContent=`\u6D4B\u8BD5 #${Ie.taskId}${Rn}${wa}${ns>0?` (+${ns})`:""}`}else xe>0||It>0?(A.classList.add("is-warn"),fe.className="live-dot is-warn",Ue.textContent=`\u961F\u5217\u7B49\u5F85 ${xe+It}`):(fe.className="live-dot",Ue.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let dt=document.getElementById("pauseDispatchBtn");dt.innerHTML=ie.dispatchPaused?`${se("play",12)}<span>\u6062\u590D</span>`:`${se("pause",12)}<span>\u6682\u505C</span>`,dt.className=ie.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let Ot=ie.scheduledTasks||[],Zt=Ot.filter(Ie=>Ie.hasOverlapWarning),es=Ot.filter(Ie=>Ie.enabled).length;document.getElementById("menuScheduleMeta").textContent=Zt.length>0?`\u26A0 ${Zt.length} \u544A\u8B66`:es>0?`${es} \u542F\u7528`:"";let Ln=document.getElementById("toolsAlertBadge");Zt.length>0?(Ln.textContent=String(Zt.length),Ln.classList.remove("hidden")):Ln.classList.add("hidden");let ba=ie.archivedTaskCount??0;me.textContent=`\u5DF2\u5F52\u6863 (${ba})`,me.classList.toggle("hidden",i!=="board");let $a=ft(ie.tags||[]),Ta=u.selectedTagId!==null?String(u.selectedTagId):"";E.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...$a.map(Ie=>`<option value="${Ie.tag.id}">${"\u3000".repeat(Ie.depth)}${s(Ie.tag.name)}</option>`)].join(""),E.value=Ta;let Ut=0;u.timePreset!=="all"&&Ut++,u.filterTerminalOnly||Ut++,u.includeChildTags||Ut++,de.textContent=String(Ut),de.classList.toggle("hidden",Ut===0);let ka=Ut>0||!!u.search.trim()||u.selectedTagId!==null;Te.classList.toggle("hidden",!ka);let An=ie.activeTotalTaskCount??ie.tasks.filter(Ie=>!Ie.isArchived).length,ts=ie.tasks.filter(Ie=>!Ie.isArchived).length;he.textContent=ts===An?`\u6D3B\u8DC3 ${An} \u6761`:`\u663E\u793A ${ts} / ${An} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Ft(Zt),K(),C.classList.contains("hidden")||qn(C,t,Se),q.classList.contains("hidden")||xn(q,t,Se),b.classList.contains("hidden")||En(b,t,Jt)}function Ft(m){if(H){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${se("refresh",12)}<span>${s(X||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let $e=d.querySelector("#alertOpenUpdateModalBtn");$e&&($e.onclick=()=>ce.open());return}if(O==="restarting"){d.classList.add("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${se("refresh",12)}<span>${s(v||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let $e=d.querySelector("#alertOpenSystemModalBtn");$e&&($e.onclick=()=>ee.open());return}if(O==="stopped"){d.classList.remove("is-reconnecting"),d.classList.remove("hidden"),d.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${se("power",12)}<span>${s(v||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let $e=d.querySelector("#alertOpenSystemModalBtn");$e&&($e.onclick=()=>ee.open());let je=d.querySelector("#alertReconnectSystemBtn");je&&(je.onclick=()=>{ee.reconnect()});return}if(d.classList.remove("is-reconnecting"),!t||!ze(t)){d.classList.add("hidden"),d.innerHTML="";return}let{snapshot:B}=t,Y=[];B.mergeLockTaskId&&Y.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${B.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${se("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${B.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let $e of m)Y.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${$e.lastTaskId||0}" title="${s($e.overlapWarningMessage||"")}">
          ${se("alert",12)}<span>\u5B9A\u65F6\u300C${s($e.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${$e.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let ie=B.staleSessionTaskIds||[];if(ie.length>0&&Y.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ie[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${se("alert",12)}<span>${ie.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${ie.slice(0,3).join(", #")}${ie.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),Y.length===0){d.classList.add("hidden"),d.innerHTML="";return}d.classList.remove("hidden"),d.innerHTML=`
      <div class="alert-strip-items">${Y.join("")}</div>
      ${m.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,d.querySelectorAll("[data-alert-unlock-lock]").forEach($e=>{$e.onclick=()=>{let je=Number($e.dataset.alertUnlockLock);(async()=>await Ve(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${je} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&Se.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),d.querySelectorAll("[data-alert-schedule-task]").forEach($e=>{$e.onclick=()=>{let je=Number($e.dataset.alertScheduleTask);je>0?nt(je,!1):t&&te.open(t)}}),d.querySelectorAll("[data-alert-jump-task]").forEach($e=>{$e.onclick=()=>{nt(Number($e.dataset.alertJumpTask),!1)}});let be=d.querySelector("#alertOpenScheduleBtn");be&&(be.onclick=()=>{t&&te.open(t)})}function K(){if(!t||!ze(t)||i!=="board"){$.classList.add("hidden"),$.innerHTML="";return}let m=t.snapshot.tasks||[],B=new Map(m.map(fe=>[fe.id,fe]));for(let fe of[...l])B.has(fe)||l.delete(fe);if(l.size===0){$.classList.add("hidden"),$.innerHTML="";return}let Y=[...l].map(fe=>B.get(fe)).filter(fe=>!!fe),ie=Y.filter(fe=>fe.status!=="Done"&&fe.status!=="Cancelled"),be=Y.filter(fe=>!fe.isArchived&&fe.status==="Draft"),$e=Y.filter(fe=>!fe.isArchived&&(fe.status==="Failed"||fe.status==="Cancelled")),je=Y.filter(fe=>!fe.isArchived),ot=Y.filter(fe=>!!fe.isArchived),st=Y.filter(fe=>!fe.isArchived&&fe.status!=="Done"&&fe.status!=="Cancelled"),vt=m.filter(fe=>!fe.isArchived&&["Draft","Blocked","Queued"].includes(fe.status));$.classList.remove("hidden"),$.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${Y.length}</strong> \u6761\u5DE5\u5355</span>
        ${vt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${vt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${m.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ie.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${se("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${ie.length>0?` (${ie.length})`:""}</span></button>
        ${be.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${se("play",12)}<span>\u53D1\u5E03 (${be.length})</span></button>`:""}
        ${$e.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${se("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${$e.length})</span></button>`:""}
        ${je.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${se("archive",12)}<span>\u5F52\u6863 (${je.length})</span></button>`:""}
        ${ot.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${se("archive-restore",12)}<span>\u6062\u590D (${ot.length})</span></button>`:""}
        ${st.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${se("x",12)}<span>\u64A4\u9500 (${st.length})</span></button>`:""}
      </div>
    `;let lt=$.querySelector("#batchSelectNotStartedBtn");lt&&(lt.onclick=()=>{l.clear();for(let fe of vt)l.add(fe.id);Ae()}),$.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let fe of m)l.add(fe.id);Ae()},$.querySelector("#batchClearSelectionBtn").onclick=()=>{l.clear(),c=null,Ae()};let Mt=$.querySelector("#batchOpenEditBtn");Mt&&(Mt.onclick=()=>{t&&Y.length>0&&oe.open(t,Y)});let pt=$.querySelector("#batchPublishBtn");pt&&(pt.onclick=()=>{(async()=>{try{let fe=await e.batchUpdateTasks({taskIds:be.map(Ue=>Ue.id),publishDrafts:!0});y(fe.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${fe.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),l.clear(),await le(!1,!0)}catch(fe){y(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${fe.message}`)}})()});let xt=$.querySelector("#batchRetryBtn");xt&&(xt.onclick=()=>{(async()=>{let fe=0,Ue=0;for(let dt of $e)try{await e.retryTask(dt.id),fe++}catch{Ue++}y(Ue===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${fe} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${fe} \u6761\u5DE5\u5355\uFF0C${Ue} \u6761\u5931\u8D25`),l.clear(),await le(!1,!0)})()});let xe=$.querySelector("#batchArchiveBtn");xe&&(xe.onclick=()=>{(async()=>{if(await Ve(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${je.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ue=je.map(Ot=>Ot.id),dt=await e.archiveTasksBatch(Ue,!0);a!==null&&Ue.includes(a)&&Ce(),y(dt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ue.length} \u6761\u5DE5\u5355`),l.clear(),await le(!1,!0)}catch(Ue){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ue.message}`)}})()});let Nt=$.querySelector("#batchUnarchiveBtn");Nt&&(Nt.onclick=()=>{(async()=>{try{let fe=ot.map(dt=>dt.id),Ue=await e.archiveTasksBatch(fe,!1);y(Ue.message||`\u5DF2\u6279\u91CF\u6062\u590D ${fe.length} \u6761\u5DE5\u5355`),l.clear(),await le(!1,!0)}catch(fe){y(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${fe.message}`)}})()});let It=$.querySelector("#batchCancelBtn");It&&(It.onclick=()=>{(async()=>{if(!await Ve(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${st.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ue=0,dt=0;for(let Ot of st)try{await e.cancelTask(Ot.id,"KeepDependentsBlocked",!1),Ue++}catch{dt++}y(dt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ue} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ue} \u6761\u5DE5\u5355\uFF0C${dt} \u6761\u5931\u8D25`),l.clear(),await le(!1,!0)})()})}function Ae(){if(t){if(Dt(),!ze(t)){$.classList.add("hidden"),mn(w),js(w,t,e,{onRepositoryChanged:async()=>{ge(),await le(!1,!0)},onUserConfigUpdated:async()=>{await le(!1,!0)}});return}i==="board"?ma(w,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:l},{onSelectTask:m=>{nt(m,!1)},onToggleTaskSelection:(m,B,Y,ie)=>{if(Y&&c!==null&&ie.length>0){let be=ie.indexOf(c),$e=ie.indexOf(m);if(be>=0&&$e>=0){let je=Math.min(be,$e),ot=Math.max(be,$e);for(let st=je;st<=ot;st++)B?l.add(ie[st]):l.delete(ie[st])}else B?l.add(m):l.delete(m)}else B?l.add(m):l.delete(m);c=m,Ae()},onToggleSectionSelection:(m,B)=>{for(let Y of m)B?l.add(Y):l.delete(Y);Ae()},onOpenTaskFolder:m=>{(async()=>{try{let B=await e.openTaskStorageFolder(m);y(B.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${m} \u6587\u4EF6\u7A7A\u95F4`)}catch(B){y(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${B.message}`)}})()},onForceWake:m=>{(async()=>{try{await e.forceWake(m,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${m} \u5DF2\u5F3A\u5236\u5524\u9192`),await le(!1,!0)}catch(B){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${B.message}`)}})()},onApprovePlan:m=>{(async()=>{try{await e.approvePlan(m,!0),y(`\u5DE5\u5355 #${m} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await le(!1,!0)}catch(B){y(`\u6279\u51C6\u5931\u8D25\uFF1A${B.message}`)}})()},onRetryTask:m=>{(async()=>{try{await e.retryTask(m),y(`\u5DE5\u5355 #${m} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await le(!1,!0)}catch(B){y(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${B.message}`)}})()},onStartTaskNow:m=>{(async()=>{try{await e.startTaskNow(m),y(`\u5DE5\u5355 #${m} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await le(!1,!0)}catch(B){y(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${B.message}`)}})()},onArchiveTask:(m,B)=>{(async()=>{try{let Y=await e.archiveTask(m,B);y(Y.message||(B?`\u5DE5\u5355 #${m} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${m} \u5DF2\u53D6\u6D88\u5F52\u6863`)),B&&a===m&&Ce(),await le(!1,!0)}catch(Y){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${Y.message}`)}})()},onBulkArchiveDone:m=>{m.length&&(async()=>{y(`\u6B63\u5728\u5F52\u6863 ${m.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let B=await e.archiveTasksBatch(m,!0);a!==null&&m.includes(a)&&Ce(),y(B.message||`\u5DF2\u5F52\u6863 ${B.archivedTaskCount??m.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await le(!1,!0)}catch(B){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${B.message}`)}})()},onToggleTreeNode:m=>{r.has(m)?r.delete(m):r.add(m),Ae()},onSetTreeCollapsedAll:(m,B)=>{for(let Y of m)B?r.add(Y):r.delete(Y);Ae()},onToggleArchivedSection:()=>{o=!o,le(!1,!0)}}):(mn(w),n?va(w,n,t.snapshot.tags||[],{onSelectTask:m=>{nt(m,!1)},includeArchived:k,onToggleIncludeArchived:()=>{k=!k,le(!1,!0)},rangePreset:u.timePreset!=="all"?u.timePreset==="custom"?"custom":u.timePreset:p,onChangeRangePreset:m=>{p=m,u.timePreset!=="all"&&(u.timePreset="all",Q.value="all",ae.classList.add("hidden")),le(!1,!0)}}):(w.className="tree-page",w.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),Kt(),_e.refresh(t),oe.refresh(t),J.refresh(t),pe.refresh(t),te.refresh(t)}}function bt(m,B){if(h.delete(m),h.set(m,B),h.size>40){let Y=h.keys().next().value;Y!==void 0&&h.delete(Y)}}function tt(m){let B=t?.snapshot;if(!B)return null;let Y=B.tasks||[],ie=Y.find(xe=>xe.id===m);if(!ie)return null;let be=new Map(Y.map(xe=>[xe.id,xe])),$e=new Map((B.tags||[]).map(xe=>[xe.id,xe])),je=ie.parentTaskId?be.get(ie.parentTaskId)??null:null,ot=Y.filter(xe=>xe.parentTaskId===m),st=Y.filter(xe=>(xe.dependencyIds||[]).includes(m)),vt=(ie.dependencyIds||[]).map(xe=>be.get(xe)).filter(xe=>!!xe).map(xe=>({taskId:xe.id,title:xe.title,status:xe.status,mergedCommitHash:xe.mergedCommitHash??null})),lt=(ie.tagIds||[]).map(xe=>$e.get(xe)).filter(xe=>!!xe),Mt=t?.testQueue,xt=[...Mt?.running||[],...Mt?.queued||[],...Mt?.recentCompleted||[]].find(xe=>xe.taskId===m)??null;return{detail:{task:ie,parentTask:je,subtasks:ot,subtaskProgress:B.subtaskProgressByTaskId?.[String(m)]??null,tags:lt,prerequisites:vt,dependents:st,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:B.unreadMessageCounts?.[String(m)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(m),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(m),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(m),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(m),isStaleSession:(B.staleSessionTaskIds||[]).includes(m),sessionActivity:B.sessionActivities?.[String(m)]??null,latestTestRun:xt}}function Bt(m){let B=new Map((t?.snapshot.tasks||[]).map(be=>[be.id,be])),Y=t?.mergeQueue?.active??null,ie=t?.mergeQueue?.queued?.find(be=>be.taskId===m.detail.task.id);Ms(m,e,{onRefresh:()=>le(!0,!0),onSelectTask:be=>{nt(be,!1)},onEditTask:(be,$e)=>{t&&_e.openEdit(t,be,$e)},onCreateSubtask:be=>{t&&_e.openCreate(t,be)},onOpenDocument:be=>{ye.openDocument(be)},onOpenTaskLogs:be=>{Ee.openLiveLogs(be)},onOpenTestLogFile:be=>{let $e=be.startsWith("run-")?`${be}.log`:`run-${be}.log`;Ee.openLogFile("test",$e)},onCloseDrawer:Ce},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:B,activeMerge:Y,mergeQueueEntry:ie}),Kt()}async function nt(m,B){if(B){let ie=document.getElementById("detailDrawer");if(!ie||ie.classList.contains("hidden"))return}let Y=++P;if(a=m,!B){let ie=h.get(m),be=ie??tt(m);if(be&&(Bt(be),!ie)){let $e=document.getElementById("detailSlotEvents");$e&&($e.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let ie=await e.getTask(m);if(Y!==P||a!==m)return;bt(m,ie),Bt(ie)}catch(ie){if(H||O!=="normal")return;!B&&Y===P&&a===m&&y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${ie.message}`)}}async function le(m=!1,B=!1){if(!g&&!(m&&O==="stopped")){g=!0;try{let Y=Nn(u,o),ie=await e.getSnapshot(Y),be=St(ie),$e=B||!t||be!==U;t=ie,U=be;let je=!1;if(i==="timeline"&&ze(t)){let ot=u.timePreset==="all"?{...u,timePreset:p}:u,st=Nn(ot,k),vt=await e.getTimeline(st),lt=JSON.stringify(vt);je=B||!n||lt!==M,n=vt,M=lt}$e||je?Ae():Dt(),a!==null&&ze(t)&&await nt(a,!0)}catch(Y){if(H||O!=="normal")return;let ie=Y.message||String(Y);t?m||y(`\u5237\u65B0\u5931\u8D25\uFF1A${ie}`):Ht("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",ie)}finally{g=!1}}}let Ze=(m,B,Y,ie="auto")=>{let be=m.classList.contains("hidden");if(ue(m),!be){m.classList.add("hidden");return}Y&&Y(),m.classList.remove("hidden"),Os(m,B,ie)},Jt={onSwitchRepo:async m=>{try{let B=await e.switchRepository(m);y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${B.repository.name}`),ge(),await le(!1,!0)}catch(B){y(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${B.message}`)}},onOpenManager:m=>{De.open(t,m)}};x.onclick=m=>{m.stopPropagation(),Ze(b,x,()=>{t&&En(b,t,Jt)},"left")},A.onclick=m=>{if(m.stopPropagation(),!ze(t)){De.open(t,"repos");return}Ze(C,A,()=>{t&&qn(C,t,Se)},"right")},I.onclick=m=>{m.stopPropagation(),Ze(q,I,()=>{t&&xn(q,t,Se)},"right")},z.onclick=m=>{m.stopPropagation(),Ze(S,z,void 0,"right")},_.onclick=m=>{m.stopPropagation(),Ze(D,_,void 0,"left")},window.addEventListener("resize",()=>ue()),document.addEventListener("click",m=>{let B=m.target;!b.contains(B)&&!C.contains(B)&&!q.contains(B)&&!S.contains(B)&&!D.contains(B)&&ue()}),R.onclick=()=>{le(!1,!0)},Z.onclick=()=>{ue(),ze(t)&&_e.openCreate(t,null)},me.onclick=()=>{ue(),ct()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ue(),De.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ue(),et()},document.getElementById("menuTestProfilerBtn").onclick=()=>{ue(),ze(t)?Be.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ue(),at()},document.getElementById("menuScheduleBtn").onclick=()=>{ue(),ze(t)?te.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{ue(),ze(t)?J.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{ue(),ze(t)?pe.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{ue(),Ee.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{ue(),ce.open()},document.getElementById("menuSystemBtn").onclick=()=>{ue(),ee.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(ue(),!ze(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}we("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ke("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ke("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ke("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ke("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ke("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let m=document.getElementById("confirmFastForwardBtn"),B=document.getElementById("fastForwardCleanUntracked").checked;m.disabled=!0,m.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(B).then(Y=>(ke("fastForwardModal"),y(Y.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),le(!1,!0))).catch(Y=>{y(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${Y.message}`)}).finally(()=>{m.disabled=!1,m.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{hn("detailDrawer","button")};let ut=m=>{i!==m&&(i=m,Ae(),m==="timeline"&&le(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>ut("board"),document.getElementById("viewTimelineBtn").onclick=()=>ut("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let m=!t.snapshot.dispatchPaused;Se.onUpdateRuntime(m).then(()=>{y(m?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},Q.onchange=()=>{u.timePreset=Q.value,ae.classList.toggle("hidden",u.timePreset!=="custom"),le(!1,!0)},F.onchange=()=>{u.customFrom=F.value,le(!1,!0)},N.onchange=()=>{u.customTo=N.value,le(!1,!0)},T.onchange=()=>{u.filterTerminalOnly=T.checked,le(!1,!0)},E.onchange=()=>{u.selectedTagId=E.value?Number(E.value):null,le(!1,!0)},G.onchange=()=>{u.includeChildTags=G.checked,le(!1,!0)},ne.oninput=()=>{u.search=ne.value,window.clearTimeout(L),L=window.setTimeout(()=>{le(!0,!0)},250)},Te.onclick=()=>{u.timePreset="all",u.customFrom="",u.customTo="",u.filterTerminalOnly=!0,u.search="",u.selectedTagId=null,u.includeChildTags=!0,Q.value="all",ae.classList.add("hidden"),F.value="",N.value="",T.checked=!0,E.value="",G.checked=!0,ne.value="",le(!1,!0)},document.getElementById("attachForm").addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let B=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ke("attachModal"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${B.id}`),await le(!1,!0)}catch(B){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${B.message}`)}})()}),window.addEventListener("keydown",m=>{if(m.key==="Escape"){ue(),Dn()===null&&l.size>0&&(l.clear(),c=null,Ae());return}if(Dn()!==null)return;let B=m.target?.tagName;B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||m.ctrlKey||m.metaKey||m.altKey||(m.key==="/"?(m.preventDefault(),ne.focus(),ne.select()):m.key==="1"?ut("board"):m.key==="2"&&ut("timeline"))}),window.addEventListener("error",m=>{Ht("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",m.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",m=>{if(H||O!=="normal")return;let B=m.reason instanceof Error?m.reason.message:String(m.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Ht("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",B)}),(async()=>{try{await e.connect(m=>{t=m,U=St(m),Ae()},()=>{le(!0,!1)},m=>{let B=document.getElementById("bootSubText");B&&!t&&(B.textContent=m)}),t||await le(!1,!0),ce.loadInitialStatus()}catch(m){Ht("\u8FDE\u63A5 AgentBoard \u5931\u8D25",m.message||String(m))}})()}function wt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function re(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Cn=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return re(`/api/board${wt(t)}`)}listArchivedTasks(t){return re(`/api/tasks/archived${wt(t)}`)}getTask(t){return re(`/api/tasks/${t}`)}createTask(t){return re("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return re(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return re("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return re("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return re(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return re(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return re(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return re(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return re(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return re(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t){return re(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return re(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return re(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return re(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return re("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a){return re(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a})})}forceWake(t,n){return re(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return re(`/api/analytics/timeline${wt(t)}`)}inspectCommits(t){return re(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return re(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return re(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return re(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return re(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return re(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return re(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return re(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return re(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return re(`/api/logs${wt(t)}`)}listLogFiles(t="all"){return re(`/api/logs/files${wt({kind:t})}`)}readLogFileTail(t,n,a=400){return re(`/api/logs/files/content${wt({kind:t,file:n,tailLines:a})}`)}createTag(t){return re("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return re(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return re(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return re("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return re("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return re(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return re("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return re("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return re("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return re("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return re("/api/performance-plans")}setPerformancePlanEnabled(t){return re("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return re("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return re(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return re(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return re("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return re(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return re(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return re("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return re("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return re(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return re(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return re(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return re(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return re(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return re("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return re("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return re(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return re(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return re("/api/repos")}addOrCreateRepository(t){return re("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return re(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return re(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return re(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return re("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return re(`/api/fs/browse${wt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return re("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return re("/api/update/status")}checkForUpdates(){return re("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return re("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return re("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return re("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return re("/api/system/status")}restartSystem(){return re("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return re("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return re(`/api/tests/profiler${wt({top:t,recentRuns:n})}`)}previewSmartTest(t){return re(`/api/tests/smart-config/preview${wt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return re("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};ya(new Cn);})();
