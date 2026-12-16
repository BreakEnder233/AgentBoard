(()=>{var oo={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function le(e,t=14,n=""){let a=oo[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var ro=1e3,io=10,Hn=new Map,ot=[],vn=new Map,Ws=!1;function rs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Ds(){ot.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(ro+t*io))})}function lo(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Fs(){Ws||(Ws=!0,window.addEventListener("keydown",e=>{if(ot.length===0)return;let t=ot[ot.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){ot.pop();return}if(e.key==="Escape"){if(Hn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Wn(t.id,"escape");return}if(e.key==="Tab"){let a=rs(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ae(e){Fs(),Hn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;vn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{vn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=vn.get(e.id)===!0;vn.set(e.id,!1),a&&n.target===t&&Wn(e.id,"backdrop")}))}function Ce(e,t){Fs(),Hn.has(e)||Ae({id:e});let n=document.getElementById(e);if(!n)return;let a=ot.findIndex(r=>r.id===e),i=null;if(a>=0)i=ot[a].openerEl,ot.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(ot.push({id:e,openerEl:i}),Ds(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||rs(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Ie(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),vn.delete(e);let n=ot.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=ot[n].openerEl,ot.splice(n,1)),Ds(),a&&a.isConnected&&ot.length===0)a.focus();else if(ot.length>0){let i=document.getElementById(ot[ot.length-1].id);i&&!i.contains(document.activeElement)&&rs(i)[0]?.focus()}}function Wn(e,t="button"){let n=Hn.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(lo(a),v(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Ie(e)):Ie(e),!0)}function xt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function is(){for(let e=ot.length-1;e>=0;e--){let t=ot[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Xe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var nt={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},an={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Us={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function Dn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"\u5F85\u5BA1\u6279":nt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function Ct(e){return e?e.slice(0,10):""}function Oe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Fn(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function ls(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function st(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function Ve(e){return e==null||!Number.isFinite(e)?"":st(Math.max(0,e)/1e3)}function Nn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${st(t)}`}var Ns=4500,co=1e4;function uo(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function v(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??uo(e),i=t?.durationMs??(a?co:Ns);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ns)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let d=a?`<span class="toast-icon toast-icon-err">${le("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${le("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${le("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function pt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){v(e);return}navigator.clipboard.writeText(e).then(()=>v(`${t}\uFF1A${e}`)).catch(()=>v(e))}function It(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let d=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(d)||[];c.push(r),t.set(d,c)}for(let r of t.values())r.sort((d,c)=>d.sortOrder-c.sortOrder||d.id-c.id);let a=[],i=new Set,o=(r,d,c)=>{let g=t.get(r)||[];for(let u of g){if(i.has(u.id))continue;i.add(u.id);let y=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:d,fullPath:y}),o(u.id,d+1,y)}};return o(null,0,""),a}function ds(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var yn=null,Os=!1;function _e(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),g=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!d||!c||!g?Promise.resolve(!1):(yn&&yn(!1),Os||(Os=!0,Ae({id:"confirmModal",onClose:()=>{yn?.(!1)}})),o.textContent=t,r.textContent=e,d.textContent=n,d.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let y=!1,$=m=>{y||(y=!0,yn=null,d.onclick=null,c.onclick=null,g.onclick=null,Ie("confirmModal"),u(m))};yn=$,d.onclick=()=>$(!0),c.onclick=()=>$(!1),g.onclick=()=>$(!1),Ce("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function bn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function kn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function po(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function mo(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let d of t){let c=d.trim();if(!c||c.startsWith("#"))continue;let g=d.length-d.trimStart().length;if(!a){g===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,i=g);continue}if(g<=i)break;let u=po(c),y=u.indexOf(":");if(y<=0)continue;let $=u.slice(0,y).trim(),m=u.slice(y+1).trim();r===null||g<=o?(r&&n.push(r),o=g,r={name:kn($),type:"string",required:!1,defaultValue:m?kn(m):void 0}):r&&($==="type"&&m?r.type=kn(m):$==="required"?r.required=m.toLowerCase()==="true":$==="default"&&m!=="null"&&m!=="~"?r.defaultValue=kn(m):$==="description"&&m&&(r.description=kn(m)))}return r&&n.push(r),n}function fo(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Lt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function At(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(d=>!d.kind||d.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(d=>d.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let d of i)o.push(`<option value="${s(d.canonicalRef)}">${s(fo(d))}</option>`);return o.join("")}function qt(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",d=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",g=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${d} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(g)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>`}function gt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function jt(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var cs=new Map,us=new Map;function ps(){cs.clear(),us.clear()}function ms(e){switch(e){case"Completed":return{cls:"tag-hash",label:"\u5DF2\u5B8C\u6210"};case"WaitingApproval":return{cls:"tag-warn",label:"\u5F85\u4EBA\u5DE5\u5BA1\u6279"};case"Running":return{cls:"tag-wf",label:"\u8FD0\u884C\u4E2D"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"\u5DF2\u5347\u7EA7":"\u5931\u8D25"};case"Cancelled":return{cls:"",label:"\u5DF2\u53D6\u6D88"};default:return{cls:"",label:e||"\u672A\u77E5"}}}function fs(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"\u2713",label:"\u5DF2\u5B8C\u6210"};case"Running":return{cls:"is-running",icon:"\u25CF",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{cls:"is-approval",icon:"\u23F3",label:"\u5F85\u5BA1\u6279"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"\u2715",label:e==="Escalated"?"\u5347\u7EA7\u4E2D\u65AD":"\u5931\u8D25"};case"Cancelled":return{cls:"is-cancelled",icon:"\u2298",label:"\u5DF2\u4E2D\u6B62"};default:return{cls:"is-pending",icon:"\u25CB",label:"\u5F85\u6267\u884C"}}}async function Rt(e,t,n=!1){let a=t??"__global__";if(!n){let r=cs.get(a);if(r)return r}let o=(await e.listWorkflows({kind:"workflow"})).workflows||[];return cs.set(a,o),o}async function Ht(e,t,n=!1){if(!t)return[];let a=n?void 0:us.get(t);if(a)return a;let i=await e.getWorkflow(t),o=mo(i.yamlContent);return us.set(t,o),o}var rn=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function $n(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function wn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=Xe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),d=a?.model?.trim()||t,g=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:d,modelDisplayName:g?.displayName||d}}function ln(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=$n(o),d=rn.map(g=>{let u=wn(t,g.key),y=u.isConfigured&&u.adapterName.toLowerCase()===i&&u.model.toLowerCase()===o,$=r===g.key&&(i==="auto"||i===""||!u.isConfigured),m=y||$,B=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",R=u.isConfigured?`${g.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${g.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${g.badgeClass}${m?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${g.key}" title="${s(R)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(g.label)}</span>
          ${m?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(B)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${le("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(g=>{g.onclick=()=>{let u=g.dataset.tierKey,y=wn(t,u);a.onSelectTier(u,y)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var go={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function ho(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function vo(e){return go[e]||e||"\u6A21\u578B"}var on=null;function bt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",d=!!t.includeTierOptions,c=t.allowCustom!==!1,g=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",y=!1,$=!1,m=!1,B=!1,R="",S=-1,F=null;e.classList.add("ms-host");let O=()=>a&&a!=="auto"&&a!=="tier"?a:Xe(n),q=()=>{let l=O();return n?.adapters?.find(b=>b.name.toLowerCase()===l.toLowerCase())||null},J=()=>{let l=O();if(!n?.modelsByAdapter)return[];let b=n.modelsByAdapter[l];if(b)return b;let T=Object.keys(n.modelsByAdapter).find(P=>P.toLowerCase()===l.toLowerCase());return T?n.modelsByAdapter[T]:[]},_=()=>{let l=[],b=new Set;if(d)for(let P of rn){let Q=wn(n,P.key),U=Q.isConfigured?`\u2192 ${Q.adapterDisplayName} / ${Q.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${Q.adapterDisplayName})`;l.push({group:"tier",value:P.key,displayName:`${P.label} \u6863\u4F4D`,subtitle:P.key,description:`${P.shortDesc} ${U}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:P.key}),b.add(P.key.toLowerCase())}let T=J();for(let P of T){let Q=P.modelId.toLowerCase();d&&b.has(Q)||(b.add(Q),l.push({group:ho(P),value:P.modelId,displayName:P.displayName||P.modelId,subtitle:P.displayName&&P.displayName!==P.modelId?P.modelId:"",description:P.description||"",sourceLabel:vo(P.source)}))}return l},f=l=>{if(!l)return null;let b=_(),T=b.find(P=>P.value.toLowerCase()===l.toLowerCase());if(T)return T;if(d){let P=$n(l);if(P)return b.find(Q=>Q.group==="tier"&&Q.value===P)||null}return null},k=l=>l?f(l)!==null:o,x=()=>{t.onChange?.(i,{isCustom:y||!!i&&!k(i),saveCustom:$})},p=()=>{B&&(B=!1,R="",S=-1,F&&(F.remove(),F=null),document.removeEventListener("mousedown",I,!0),document.removeEventListener("keydown",M,!0),window.removeEventListener("resize",W),on===p&&(on=null),w())},I=l=>{let b=l.target;b&&(e.contains(b)||F?.contains(b)||p())},M=l=>{B&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),p())},W=()=>{if(!F)return;let l=e.querySelector(".ms-trigger");if(!l)return;let b=l.getBoundingClientRect(),T=Math.max(b.width,280),P=Math.min(T,window.innerWidth-20),Q=Math.max(10,Math.min(b.left,window.innerWidth-P-10)),U=window.innerHeight-b.bottom-12,Y=b.top-12,re=U<220&&Y>U,fe=Math.max(160,Math.min(340,re?Y:U));F.style.width=`${P}px`,F.style.left=`${Q}px`,re?(F.style.top="auto",F.style.bottom=`${window.innerHeight-b.top+4}px`):(F.style.bottom="auto",F.style.top=`${b.bottom+4}px`);let V=F.querySelector(".ms-list");V&&(V.style.maxHeight=`${Math.max(120,fe-92)}px`)},N=(l,b=!1)=>{i=l,y=b,b||($=!1),p(),w(),x(),b&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},z=async()=>{let l=O();if(!(!l||m)){m=!0,w(),B&&A();try{let b=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[b.adapterName||l]:b.models||[]}),t.onModelsRefreshed?.(b.adapterName||l,b.models||[]),v(`\u5DF2\u5237\u65B0 ${l} \u6A21\u578B\u5217\u8868\uFF08${(b.models||[]).length} \u4E2A\uFF09`)}catch(b){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${b.message}`)}finally{m=!1,w(),B&&A()}}},D=()=>{let l=R.trim().toLowerCase(),b=[];o&&(!l||r.toLowerCase().includes(l)||"\u9ED8\u8BA4".includes(l)||"\u7559\u7A7A".includes(l))&&b.push({type:"empty"});for(let T of _())(!l||T.displayName.toLowerCase().includes(l)||T.value.toLowerCase().includes(l)||T.description.toLowerCase().includes(l)||T.sourceLabel.toLowerCase().includes(l))&&b.push({type:"entry",entry:T});return b},A=()=>{if(!F)return;let l=F.querySelector(".ms-list");if(!l)return;let b=D();if(b.length===0){l.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(R)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let T={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},P=[],Q=0,U=null;for(let Y of b){if(Y.type==="empty"){let me=!y&&i==="",$e=Q===S;P.push(`
          <button type="button" class="ms-option${me?" is-selected":""}${$e?" is-highlighted":""}" data-ms-idx="${Q}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${me?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),Q++;continue}let{entry:re}=Y;re.group!==U&&(U=re.group,P.push(`<div class="ms-group-label">${s(T[re.group])}</div>`));let fe=!y&&i.toLowerCase()===re.value.toLowerCase(),V=Q===S,ae=re.tierKey?`<span class="ms-tier-tag tier-badge-${re.tierKey}">${s(re.tierKey.toUpperCase())}</span>`:"";P.push(`
        <button type="button" class="ms-option${fe?" is-selected":""}${V?" is-highlighted":""}" data-ms-idx="${Q}" data-ms-val="${s(re.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${ae}
              <span class="ms-option-name">${s(re.displayName)}</span>
              ${re.subtitle?`<span class="ms-option-id mono">${s(re.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(re.sourceLabel)}</span>
            </div>
            ${re.description?`<div class="ms-option-desc">${s(re.description)}</div>`:""}
          </div>
          ${fe?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),Q++}l.innerHTML=P.join(""),l.querySelectorAll("[data-ms-val]").forEach(Y=>{Y.onclick=()=>{N(Y.dataset.msVal??"",!1)}})},E=()=>{if(B){p();return}on&&on!==p&&on(),on=p,B=!0,R="",S=-1;let l=q(),b=!!l?.capabilities?.supportsDynamicModelSync,T=O();F=document.createElement("div"),F.className="ms-dropdown",F.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(l?.displayName||T||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${b?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(l?.displayName||T)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${le("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(F),A(),W(),w();let P=F.querySelector(".ms-search-input");P.oninput=()=>{R=P.value,S=0,A()},P.onkeydown=Y=>{let re=D();if(Y.key==="ArrowDown")Y.preventDefault(),re.length>0&&(S=(S+1)%re.length,A(),F?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(Y.key==="ArrowUp")Y.preventDefault(),re.length>0&&(S=S<=0?re.length-1:S-1,A(),F?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(Y.key==="Enter"){Y.preventDefault();let fe=re[S>=0?S:0];fe?N(fe.type==="empty"?"":fe.entry.value,!1):c&&R.trim()&&N(R.trim(),!0)}};let Q=F.querySelector(".ms-dropdown-refresh");Q&&(Q.onclick=()=>{z()});let U=F.querySelector(".ms-custom-trigger");U&&(U.onclick=()=>{let Y=R.trim()||i;N(Y,!0)}),window.setTimeout(()=>P.focus(),0),document.addEventListener("mousedown",I,!0),document.addEventListener("keydown",M,!0),window.addEventListener("resize",W)},w=()=>{let b=!!q()?.capabilities?.supportsDynamicModelSync,T=f(i),P="";y?P=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?T?P=`
        <span class="ms-trigger-text">
          ${T.tierKey?`<span class="ms-tier-tag tier-badge-${T.tierKey}">${s(T.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(T.displayName)}</span>
          ${T.subtitle?`<span class="ms-trigger-id mono">${s(T.subtitle)}</span>`:""}
        </span>
      `:P=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:P=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${B?" is-open":""}" aria-expanded="${B?"true":"false"}">
          ${P}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${b?`<button type="button" class="btn btn-sm ms-refresh-btn${m?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${m?"disabled":""}>${le("refresh",13)}</button>`:""}
      </div>
      ${c&&y?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${g?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${$?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let Q=e.querySelector(".ms-trigger");Q.onclick=()=>E();let U=e.querySelector(".ms-refresh-btn");U&&(U.onclick=()=>{z()});let Y=e.querySelector(".ms-custom-input");Y&&(Y.oninput=()=>{i=Y.value.trim(),x()});let re=e.querySelector(".ms-save-custom-cb");re&&(re.onchange=()=>{$=re.checked,x()});let fe=e.querySelector(".ms-back-picker-btn");fe&&(fe.onclick=()=>{y=!1,$=!1,w(),E()})};return w(),{getValue:()=>i.trim(),isCustomValue:()=>y||!!i.trim()&&!k(i.trim()),shouldSaveCustom:()=>y&&$,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(d=l.includeTierOptions),l.allowEmpty!==void 0&&(o=l.allowEmpty),l.value!==void 0&&(i=l.value,y=!1,$=!1),w(),B&&A()},destroy(){p(),e.innerHTML=""}}}function qs(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),g=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),y=document.getElementById("beWorkflowWrap"),$=document.getElementById("beWorkflowId"),m=document.getElementById("beWorkflowMeta"),B=document.getElementById("beClearWorkflow"),R=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),F=document.getElementById("beRequireWalkthrough"),O=document.getElementById("bePreset"),q=document.getElementById("beParentTask"),J=document.getElementById("beModelMode"),_=document.getElementById("beTierShortcutHost"),f=document.getElementById("beModelCustomWrap"),k=document.getElementById("beAdapter"),x=document.getElementById("beModelSelectorHost"),p=document.getElementById("beModelHint"),I=document.getElementById("beTagMode"),M=document.getElementById("beTagPickerWrap"),W=document.getElementById("beTagPicker"),N=document.getElementById("bePublishDraftsWrap"),z=document.getElementById("bePublishDrafts"),D=document.getElementById("bePublishDraftsLabel"),A=document.getElementById("beChangeSummary"),E=document.getElementById("submitBatchEditBtn"),w=null,l=[],b="keep",T=null,P=new Set,Q=null,U=[],Y=[],re=0,fe=()=>{let K=ae();return K.length>0&&K.every(j=>!!j.workflowRunId)},V=async K=>{let X=ae().some(qe=>qe.executionMode==="Workflow"||!!qe.workflowId),te=u.value==="Workflow"||u.value===""&&X;y.classList.toggle("hidden",!te);let ue=fe();if(u.disabled=ue,$.disabled=ue||B.checked,B.disabled=ue||u.value==="Workflow",u.value==="Workflow"&&(B.checked=!1),!te){m.textContent="",R.classList.add("hidden"),R.innerHTML="";return}let ve=++re,Re=K!==void 0?K||"":$.value;try{U=await Rt(e,w?.activeRepositoryId)}catch{U=[]}if(ve!==re)return;$.innerHTML=At(U,Re,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),$.value=Re;let Be=U.find(qe=>qe.canonicalRef===Re);if(m.textContent=Be?[Be.description,Be.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!Re||B.checked){Y=[],R.classList.add("hidden"),R.innerHTML="";return}R.classList.remove("hidden"),R.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{Y=await Ht(e,Re)}catch{Y=[]}ve===re&&(R.innerHTML=qt(Y,{},ue,"be"),he())},ae=()=>l.filter(K=>K.status!=="Done"&&K.status!=="Cancelled"),me=(K,j)=>{let X=K?.closest(".field");X&&X.classList.toggle("is-batch-modified",j)},$e=()=>{if(J.value=b,f.classList.toggle("hidden",b!=="custom"),me(J,b!=="keep"),w){let j=Xe(w),X=w.config?.defaultModel||"pro";b==="keep"?p.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":b==="default"?p.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${j} / ${X}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:b==="tier"&&T?p.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${T.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:p.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}ln(_,w,{adapterName:b==="custom"?k.value:"auto",model:b==="tier"?T||"":b==="custom"&&Q?.getValue()||""},{onSelectTier:(j,X)=>{b="tier",T=j,X.isConfigured||v(`${j.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),$e(),he()},onOpenTierConfig:n?()=>n():void 0});let K=_.querySelector(".tier-shortcut-bar");if(K){let j=document.createElement("button");j.type="button",j.className=`btn btn-xs${b==="keep"?" btn-primary":""}`,j.textContent=b==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",j.onclick=()=>{b="keep",T=null,$e(),he()},K.prepend(j);let X=document.createElement("button");X.type="button",X.className=`btn btn-xs${b==="default"?" btn-primary":""}`,X.textContent=b==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",X.onclick=()=>{b="default",T=null,$e(),he()},K.appendChild(X)}},ie=(K,j)=>{if(!w)return;let X=w.modelsByAdapter?.[K]||[],te=j||X[0]?.modelId||"";Q?Q.setState({boardState:w,adapterName:K,value:te}):Q=bt(x,{transport:e,boardState:w,adapterName:K,value:te,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{he()}})},ce=()=>{let K=I.value;if(M.classList.toggle("hidden",!K),me(I,!!K),!K||!w)return;let j=It(w.snapshot.tags||[]);if(j.length===0){W.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}W.innerHTML=j.map(({tag:X,depth:te})=>{let ue=P.has(X.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${te*14+4}px;">
          <input type="checkbox" value="${X.id}" ${ue} />
          <span class="color-dot" style="background:${s(X.color)};"></span>
          <span>${s(X.name)}</span>
        </label>
      `}).join(""),W.querySelectorAll('input[type="checkbox"]').forEach(X=>{X.onchange=()=>{let te=Number(X.value);X.checked?P.add(te):P.delete(te),he()}})},oe=()=>{let j={taskIds:ae().map(ve=>ve.id)},X=[],te=c.value.trim();if(te!==""&&(j.priority=Number(te),X.push(`\u4F18\u5148\u7EA7 \u2192 P${te}`)),me(c,te!==""),u.value){j.executionMode=u.value;let ve=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";X.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${ve}`)}if(me(u,!!u.value),B.checked&&!B.disabled)j.clearWorkflowId=!0,j.clearWorkflowInputs=!0,X.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A");else if($.value&&!y.classList.contains("hidden")&&(j.workflowId=$.value,X.push(`\u5DE5\u4F5C\u6D41 \u2192 ${$.value}`),!fe())){let ve=jt(gt(R));ve&&(j.workflowInputs=ve,X.push(`\u5DE5\u4F5C\u6D41\u53C2\u6570 (${Object.keys(ve).length} \u9879)`))}if(me($,!!($.value||B.checked)),S.value&&(j.autoMerge=S.value==="true",X.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${j.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),me(S,!!S.value),F.value&&(j.requireWalkthrough=F.value==="true",X.push(`Walkthrough \u2192 ${j.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),me(F,!!F.value),b==="default")j.useDefaultModel=!0,X.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(b==="tier"&&T)j.adapterName="auto",j.model=T,X.push(`\u6A21\u578B \u2192 ${T.toUpperCase()} \u6863\u4F4D`);else if(b==="custom"){let ve=Q?.getValue()?.trim()||"";k.value&&ve&&(j.adapterName=k.value,j.model=ve,X.push(`\u6A21\u578B \u2192 ${k.value} / ${ve}`))}O.value&&(j.verifyPreset=O.value,X.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${O.value}`)),me(O,!!O.value),q.value==="__clear__"?(j.clearParentTaskId=!0,X.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):q.value&&(j.parentTaskId=Number(q.value),X.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${q.value}`)),me(q,!!q.value);let ue=I.value;return ue==="replace"?(j.tagIds=[...P],X.push(`\u6807\u7B7E\u8986\u76D6 (${P.size} \u9879)`)):ue==="add"&&P.size>0?(j.addTagIds=[...P],X.push(`\u8FFD\u52A0\u6807\u7B7E (+${P.size})`)):ue==="remove"&&P.size>0&&(j.removeTagIds=[...P],X.push(`\u79FB\u9664\u6807\u7B7E (-${P.size})`)),z.checked&&!N.classList.contains("hidden")&&(j.publishDrafts=!0,X.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:j,labels:X}},he=()=>{let K=ae(),{labels:j}=oe();if(K.length===0){A.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",E.disabled=!0;return}if(j.length===0){A.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${K.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,E.disabled=!0;return}A.textContent=`\u5C06\u66F4\u65B0 ${K.length} \u6761\u5DE5\u5355\u7684 ${j.length} \u9879\u6539\u52A8\uFF1A${j.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,E.disabled=!1};c.oninput=he,u.onchange=()=>{V(),he()},$.onchange=()=>{V($.value),he()},B.onchange=()=>{V(),he()},R.oninput=he,S.onchange=he,F.onchange=he,O.onchange=he,q.onchange=he,z.onchange=he,J.onchange=()=>{let K=J.value;if(b=K,K==="tier"&&!T?T="pro":K!=="tier"&&(T=null),K==="custom"&&w){let j=k.value||Xe(w),X=w.modelsByAdapter?.[j]||[];ie(j,Q?.getValue()||X[0]?.modelId||w.config?.defaultModel||"pro")}$e(),he()},k.onchange=()=>{let K=k.value,j=Q?.getValue()||"",X=w?.modelsByAdapter?.[K]||[],te=X.some(ue=>ue.modelId.toLowerCase()===j.toLowerCase());ie(K,te?j:X[0]?.modelId||j),he()},I.onchange=()=>{ce(),he()};let H=(K,j)=>{w=K,l=[...j],b="keep",T=null,P=new Set;let X=ae(),te=l.length-X.length,ue=X.filter(ge=>ge.status==="Draft").length,ve=X.filter(ge=>!!ge.workflowRunId).length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${l.length} \u6761\uFF09`;let Re=l.slice(0,12).map(ge=>`#${ge.id}`).join("\u3001");o.textContent=`${Re}${l.length>12?` \u7B49\u5171 ${l.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Be=[];te>0&&Be.push(`\u5305\u542B ${te} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${X.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),ve>0&&Be.push(`\u5176\u4E2D ${ve} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Be.length>0?(r.textContent=`\u63D0\u793A\uFF1A${Be.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),d.reset(),c.value="";let qe=[...new Set(X.map(ge=>ge.priority))];qe.length===1?g.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${qe[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:qe.length>1?g.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...qe)} ~ P${Math.max(...qe)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:g.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",$.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',$.value="",B.checked=!1,Y=[],S.value="",F.value="",k.innerHTML=K.adapters.map(ge=>`<option value="${s(ge.name)}">${s(ge.displayName||ge.name)} (${ge.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),k.value=Xe(K);let Ke=[...new Set(["default",...K.config.verifyPresets||[],"skip"])];O.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...Ke.map(ge=>`<option value="${s(ge)}">${ge==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ge==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ge)}</option>`)].join(""),O.value="";let vt=new Set(l.map(ge=>ge.id)),wt=K.snapshot.tasks.filter(ge=>!ge.isArchived&&!vt.has(ge.id)&&ge.status!=="Cancelled");q.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...wt.map(ge=>`<option value="${ge.id}">#${ge.id} [${s(nt[ge.status]||ge.status)}] ${s(ge.title)}</option>`)].join(""),q.value="",I.value="",M.classList.add("hidden"),ue>0?(N.classList.remove("hidden"),z.checked=!1,D.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${ue} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(N.classList.add("hidden"),z.checked=!1),$e(),V(""),he(),Ce("batchEditModal")},G=()=>{Q?.destroy(),Q=null,l=[],Ie("batchEditModal")};return Ae({id:"batchEditModal",onClose:G}),document.getElementById("closeBatchEditModalBtn").onclick=G,document.getElementById("cancelBatchEditBtn").onclick=G,d.addEventListener("submit",K=>{K.preventDefault(),(async()=>{try{let{payload:j,labels:X}=oe();if(j.taskIds.length===0){v("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(X.length===0){v("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(b==="custom"){let ue=!!Q?.isCustomValue(),ve=!!Q?.shouldSaveCustom();ue&&ve&&j.adapterName&&j.model&&await e.saveModel(j.adapterName,j.model,j.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}E.disabled=!0,E.textContent="\u6B63\u5728\u5E94\u7528...";let te=await e.batchUpdateTasks(j);if(te.failedTasks&&te.failedTasks.length>0){let ue=te.failedTasks[0];v(`${te.message}\uFF08\u4F8B\u5982 #${ue.taskId}\uFF1A${ue.error}\uFF09`)}else v(te.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${te.updatedCount} \u6761\u5DE5\u5355`);G(),await t(te.updatedCount>0)}catch(j){v(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${j.message}`)}finally{E.disabled=!1,E.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:H,refresh:K=>{w=K,a.classList.contains("hidden")||(Q?.setState({boardState:K}),$e())},close:G}}function js(e,t){return t.priority-e.priority||e.id-t.id}function Vs(e,t){if(e.length<=1)return{nodes:e.map(k=>({task:k,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(k.dependencyIds||[]).filter(x=>x!==k.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(k=>k.id)),a=new Map(e.map(k=>[k.id,k])),i=new Map,o=new Map,r=new Map,d=new Map,c=new Map;for(let k of e)i.set(k.id,[]),o.set(k.id,[]),r.set(k.id,[]),d.set(k.id,0),c.set(k.id,[]);let g=new Map,u=(k,x)=>{let p=g.get(k);if(p)return p;if(x.has(k))return new Set;x.add(k);let I=new Set,M=t?.get(k);if(M)for(let W of M.dependencyIds||[])if(n.has(W))I.add(W);else for(let N of u(W,x))I.add(N);return x.delete(k),g.set(k,I),I},y=!1;for(let k of e){let x=new Set,p=i.get(k.id),I=o.get(k.id),M=r.get(k.id);for(let W of k.dependencyIds||[])if(W!==k.id){if(n.has(W))p.includes(W)||p.push(W),x.add(W);else if(M.includes(W)||M.push(W),t){let N=u(W,new Set);for(let z of N)z!==k.id&&!p.includes(z)&&!I.includes(z)&&(I.push(z),x.add(z))}}for(let W of x)y=!0,c.get(W).push(k.id),d.set(k.id,(d.get(k.id)||0)+1)}let $=new Map,m=[];for(let k of e)$.set(k.id,0),(d.get(k.id)||0)===0&&m.push(k);let B=()=>{m.sort((k,x)=>($.get(k.id)||0)-($.get(x.id)||0)||js(k,x))};B();let R=[];for(;m.length>0;){let k=m.shift();R.push(k.id);let x=$.get(k.id)||0,p=!1;for(let I of c.get(k.id)||[]){let M=Math.max($.get(I)||0,x+1);$.set(I,M);let W=(d.get(I)||0)-1;d.set(I,W),W===0&&(m.push(a.get(I)),p=!0)}p&&B()}let S=new Set(R),F=R.reduce((k,x)=>Math.max(k,$.get(x)||0),0),O=e.filter(k=>!S.has(k.id)),q=O.length>0;q&&O.sort((k,x)=>(d.get(k.id)||0)-(d.get(x.id)||0)||js(k,x));let J=[];for(let k of R)J.push({task:a.get(k),waveIndex:$.get(k)||0,inSiblingDeps:i.get(k)||[],indirectSiblingDeps:o.get(k)||[],externalDeps:r.get(k)||[],inCycle:!1});let _=R.length>0?F+1:0;for(let k of O)J.push({task:k,waveIndex:_,inSiblingDeps:i.get(k.id)||[],indirectSiblingDeps:o.get(k.id)||[],externalDeps:r.get(k.id)||[],inCycle:!0});let f=J.length>0?Math.max(...J.map(k=>k.waveIndex))+1:0;return{nodes:J,waveCount:f,hasInternalDeps:y,hasCycle:q}}var yo=25*1024*1024;function Tn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Ks(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function _s(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=bo(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function bo(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function dn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(_s(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(_s(a))}return t}function ko(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function Sn(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){v(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){v(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>yo){v(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let d=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(d),o++}return a}function gs(e,t,n){if(!e||e.length===0)return"";let a=e.filter(g=>g.isImage),i=e.filter(g=>!g.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",d=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(g=>{let u=t.getCachedAttachmentPreviewUrl(g),y=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(g.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(g.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(g.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(g.id)}" ${y} alt="${s(g.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(g.fileName)} (${Tn(g.sizeBytes)})">${s(g.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(g.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(g.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(g.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(g=>`
          <div class="att-file-row" data-att-id="${s(g.id)}">
            <span class="att-file-icon">${Ks(g)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(g.fileName)}">${s(g.fileName)}</span>
              <span class="att-size">${Tn(g.sizeBytes)} \xB7 ${s(g.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(g.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(g.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(g.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${c}</div>`}function On(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Ks(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${Tn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${Tn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function wo(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let d=n.getCachedAttachmentPreviewUrl(r);if(d){i.getAttribute("src")!==d&&(i.src=d),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function cn(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));wo(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attPreview||"");d&&(d.isImage?Mn(d,n):n.downloadAttachment(d).catch(c=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attCopyPath||"");d&&pt(d.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(c=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDelete||"");d&&Promise.resolve(a.onDelete(d)).catch(c=>v(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attRemovePending||"");d&&Promise.resolve(a.onRemovePending(d)).catch(c=>v(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var zs=!1;function Mn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),g=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${Tn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?i.src=u:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then($=>{i.src=$}).catch($=>{v(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${$.message}`)}));let y=()=>{Ie("imageLightbox")};zs||(zs=!0,Ae({id:"imageLightbox",onClose:y})),g&&(g.onclick=y),d&&(d.onclick=()=>pt(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch($=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${$.message}`))}),Ce("imageLightbox")}function Vt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=ko(a.dataTransfer);i.length>0&&t(i)}}function Un(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function qn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let d=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",g=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(d)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(g)} (${n}%)</span>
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
        <span>\u5B50\u5355 ${s(g)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Gs(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Qs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Js(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Ys(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,d=t.find(g=>g.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let g=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,g/d));return{pct:Math.min(97,Math.max(5,Math.round(i+o*u))),basePct:i,spanPct:o,currentStepEstMs:d}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:d}}function xn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return st(Math.max(0,(a-n)/1e3))}function $o(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${Ve(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Ve(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function jn(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,y)=>`<span class="merge-stage-seg ${y+1<i?"is-done":y+1===i?"is-active":""}"></span>`).join(""),r=xn(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",g=n&&n.status==="Running"?In(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(d)}">${s(r)}${s(d)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${g}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${Ve(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function In(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Js(e);if(e.status==="Running"){let o=Ys(e),r=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${d}/${r}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,y=e.startedAtUtc||"",$=e.estimatedTotalMs||0,m=xn(y),B=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"",R=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(y)}"
            data-live-est-ms="${$>0?$:""}">${s(m)}${s(B)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${R}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||y)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?$o(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${Ve(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=xn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Zs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(d,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=xn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${Ve(e.estimatedRemainingMs)}`:"";return`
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
  `}function Xs(e){if(!e)return"";let t=Js(e),n=Ys(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=xn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Yielded"?"\u5DF2\u8BA9\u8DEF\u91CD\u6392":e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,g=c?`
      <div class="test-step-list">
        ${c.map(y=>{let $=y.status==="Succeeded"?"is-pass":y.status==="Running"?"is-run":y.status==="Failed"?"is-fail":"is-pending",m=y.status==="Succeeded"?"\u2713":y.status==="Running"?"\u27F3":y.status==="Failed"?"\u2715":"\u25CB",B="";if(y.actualDurationMs)B=`${(y.actualDurationMs/1e3).toFixed(1)}s${y.exitCode!==null&&y.exitCode!==void 0&&y.exitCode!==0?` \xB7 exit=${y.exitCode}`:""}`;else if(y.status==="Running"){let R=y.estimatedDurationMs?` / \u9884\u8BA1 ~${Ve(y.estimatedDurationMs)}`:"";B=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(R)}">\u8FDB\u884C\u4E2D${s(R)}</span>`}else y.estimatedDurationMs?B=`\u9884\u8BA1 ~${Ve(y.estimatedDurationMs)}`:B=y.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${$}" title="${s(y.command)}">
              <span>${m} [${y.index}] <strong>${s(y.shortLabel)}</strong> <span class="text-faint mono">${s(y.command)}</span></span>
              <span class="test-progress-meta">${B}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((y,$)=>`
            <div class="test-step-item ${y.succeeded?"is-pass":"is-fail"}">
              <span>${y.succeeded?"\u2713":"\u2715"} [${$+1}] ${s(y.command)}</span>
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
        ${g}
      </div>
    </div>
  `}var un=null,ta=new Map,_n=new Set,Pn=new Map,Dt=0,Pt=new Map,zn=new Map,hs=new Map,_t=new Map,zt=new Map,Wt=new Set,Vn=new Map,vs=new Map;function Jt(e,t){return`${e}:${t?.run.currentExecutionId||t?.run.currentStepId||""}`}function En(e){let t=`${e}:`;for(let a of[..._t.keys()])(a===e||a.startsWith(t))&&_t.delete(a);for(let a of[...zt.keys()])(a===e||a.startsWith(t))&&zt.delete(a);let n=Pt.get(e);n&&n.pendingApproval&&Pt.set(e,{...n,pendingApproval:null})}function na(){un=null,Dt=0}function sa(){if(un===null)return!1;if(Dt>0)return!0;let e=Pn.get(un);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function aa(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,d=document.getElementById("detailBody"),c=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",g=document.getElementById("detailId");g.textContent=`#${r.id}`,g.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||c?"task-key-warn":""}`,g.onclick=()=>pt(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let u=document.getElementById("detailStatus");if(u.textContent=Dn(r.status,r.waitKind),u.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(un===r.id&&!!d.querySelector("#detailSlotTop"))){un=r.id,d.innerHTML=`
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
    `;let S=ta.get(r.id);if(S){let F=document.getElementById("commitInspectArea");F&&(F.innerHTML=oa(S))}Mo(r.id,t,n)}let $=d.scrollTop,m=document.getElementById("detailMsgList"),B=m.scrollTop;ys(e,t,n,a,o),d.scrollTop=$,m.scrollTop=B,document.getElementById("detailDrawer").classList.contains("hidden")&&Ce("detailDrawer")}function ys(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:d,collabWaiterConnected:c,mergeWaiterConnected:g,pendingMergeRetry:u,isStaleSession:y,sessionActivity:$}=e,m=o.task,B=m.executionMode==="Workflow"||!!(m.workflowId||m.workflowRunId),R=m.status==="Waiting"&&m.waitKind==="WorkflowApproval",S=m.workflowRunId?Pt.get(m.workflowRunId):void 0,O=(S?.executions?.find(Z=>Z.stepId===S.run.currentStepId)||S?.executions?.[S.executions.length-1])?.stepKind,q=B&&(S?.run.status==="WaitingVerify"||$?.kind==="WaitingTest"||O==="Verify"),J=B&&(R||q||S?.run.status==="WaitingApproval"||O==="Deliver"||O==="Approval"||m.status==="Running"&&!m.sessionId),_=J?void 0:r,f=J?!1:y,k=J&&$&&($.kind==="SuspectedStale"||$.kind==="SessionNotFound")?void 0:$,x=[];if(["Done","Cancelled"].includes(m.status)||x.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&x.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Queued"){let Z=(o.prerequisites||[]).filter(tt=>tt.status!=="Done"&&tt.status!=="Cancelled"),ze=Z.length>0,be=ze?`\u524D\u7F6E\u4F9D\u8D56 ${Z.map(tt=>`#${tt.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";x.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ze?"disabled":""} title="${s(be)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}m.status==="Waiting"&&!R&&x.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!B&&m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&x.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!B&&m.status==="PlanReady"&&x.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!B&&m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&x.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!B&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&x.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let p=!J&&m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,I=_==="NotFound";if(!J&&m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(f||p||I)&&x.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),m.status==="Failed"||m.status==="Cancelled")if(B&&m.workflowRunId){let Z=vs.get(m.id)||"ResumeFailedStep";x.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${Z==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${Z==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else x.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');B&&!["Done","Cancelled"].includes(m.status)&&x.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),x.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),x.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let W=(o.subtasks?.length||0)>0;m.isArchived?(x.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),W&&x.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(x.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),W&&x.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let N=[];m.isArchived&&N.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Oe(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&N.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let z=a.schedules.filter(Z=>Z.hasOverlapWarning&&Z.lastTaskId===m.id);for(let Z of z)N.push(`<div class="banner banner-err">\u26A0 ${s(Z.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${Z.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);p?N.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):I?N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&N.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let D=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,A=m.status==="MergeQueued"||D?Zs(D,a.mergeQueueEntry):"",E=Xs(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${x.join("")}</div>
    ${N.join("")}
    ${A}
    ${E}
  `,Kn(e,t,n,a,i),Co(e,t,n,a,i);let w=o.tags?.length?o.tags.map(Z=>`<span class="tag tag-custom" style="border-color:${s(Z.color)};color:${s(Z.color)};">${s(Z.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',l=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(nt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',b=m.status==="Waiting"?R?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(m.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(Z=>`#${Z}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(m.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(Nn(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${s(m.waitReason)}`:""}
          </div>
        `:"",T=m.scheduledTaskId?a.schedules.find(Z=>Z.id===m.scheduledTaskId):null,P=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(T?`${T.name} (#${T.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(m.scheduledIssueKey)}</span>`:""}
        ${Po(T)}
      </div>
    `:"",Q=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${g?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",U=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),Y=U.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${U.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${U.map(Z=>`<code>${s(Z)}</code>`).join("\u3001")}</div>`:"",re=So(o.stageSpans||[]),fe=o.attachments||[],V=o.workspaceFiles||[],ae=o.storageDirPath||"",me=["Done","Cancelled"].includes(m.status),$e=!me&&!m.isArchived,ie=m.walkthroughDocPath?V.find(Z=>Z.relativePath.toLowerCase()===m.walkthroughDocPath.toLowerCase()):V.find(Z=>Z.role==="walkthrough"),ce=m.planDocPath?V.find(Z=>Z.relativePath.toLowerCase()===m.planDocPath.toLowerCase()):V.find(Z=>Z.role==="plan"),oe=o.governance,he=(o.subtasks||[]).some(Z=>Z.status!=="Cancelled"),H=oe?.parentAuditRoundCount??0,G=oe?.latestParentAuditVerdict==="Passed"&&!oe?.parentAuditStale,C=oe?.latestParentAuditReportPath||null,j=he&&!!(oe?.requireParentAuditRound||H>0)?`
      <div class="section">
        <div class="wt-banner-card ${G?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${G?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${H} \u8F6E\uFF09`:H>0?oe?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${H} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${H} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(oe?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${oe?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(oe.latestParentAuditorId)}${C?` \xB7 ${s(C)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${C?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!me&&!m.isArchived&&!G?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",X=m.requireWalkthrough||ie?`
      <div class="section">
        <div class="wt-banner-card ${ie?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ie?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ie?`${s(ie.relativePath)} \xB7 ${(ie.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(Oe(ie.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${ie?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${$e?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${ie?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",te=V.filter(Z=>!Z.isImage),ue=te.length>0?`
      <div class="ws-file-list">
        ${te.map(Z=>{let ze=Z.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':Z.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':Z.isMarkdown?'<span class="tag">MD</span>':Z.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',be=Z.sizeBytes<1024?`${Z.sizeBytes} B`:`${(Z.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(Z.relativePath)}" data-ws-istext="${Z.isText?"1":"0"}" title="${s(Z.storagePath)}">
                ${ze}
                <span class="ws-file-path">${s(Z.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${be}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${Z.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(Z.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${Z.isText&&$e?`<button type="button" class="btn btn-xs" data-ws-edit="${s(Z.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(Z.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${$e?`<button type="button" class="btn btn-xs" data-ws-delete="${s(Z.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",ve=fe.filter(Z=>Z.isImage),Re=V.filter(Z=>Z.isImage&&!ve.some(ze=>ze.id===Z.attachmentId)),Be=fe.filter(Z=>!Z.isImage&&!V.some(ze=>ze.attachmentId===Z.id)),qe=[...ve,...Be],Ke=qe.length>0?gs(qe,t,{canDelete:$e}):"",vt=Re.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Re.map(Z=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(Z.relativePath)}" title="${s(Z.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(Z.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(Z.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(Z.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(Z.relativePath)}">\u2B07</button>
              ${$e?`<button type="button" class="btn btn-xs" data-ws-delete="${s(Z.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",wt=Math.max(V.length,fe.length),ge=wt===0?`<div class="text-muted" style="font-size:12px;">${$e?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",He=m.contextRefs||[],Je=m.excludedScopes||[],Ge=m.changedFiles||[],je=o.parentContext,it=!!je?.sharedContextDocRelativePath||He.length>0||Je.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${je?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${je.parentTaskId}/${s(je.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${je?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${je.parentTaskId} / ${s(je.sharedContextDocRelativePath)}${je.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(je.sharedContextTotalBytes/1024).toFixed(1)} KB${je.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${He.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${He.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${He.map(Z=>s(Z)).join(`
`)}</div>`:""}
          ${Je.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${Je.map(Z=>`<span class="tag">${s(Z)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",pe=Ge.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${Ge.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Ge.map(Z=>s(Z)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${X}
    ${j}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${it}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${wt}\uFF09</h3>
        <div class="action-bar">
          ${ce?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${$e?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${ae?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(ae)}">\u{1F4C1} ${s(ae)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${ue}
      <div id="detailTaskAttGallery">${Ke}</div>
      ${vt}
      ${ge}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${w}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${l}</div>
        ${P}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":m.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(Lt(m.workflowId)||m.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority} \xB7 ${m.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(m.adapterName)} / <strong>${s(m.model)}</strong>${To(m.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${Q}
        ${b}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(m.sessionTitle||"-")}${_?` [${s(_)}]`:""}${Io(k)}<br/>
          ${k?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(Oe(k.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${Y}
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
        ${pe}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(m.lastError)}</div>`:""}
      </div>
    </div>
    ${re}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(Z=>!Z.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let ee=document.getElementById("detailMsgList"),ke=[];ee.innerHTML=(o.messages||[]).length>0?o.messages.map(Z=>{let ze=Z.senderRole==="User"?"\u7528\u6237":Z.fromTaskId?`\u5DE5\u5355 #${Z.fromTaskId}`:Z.senderRole,be=Z.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':Z.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',tt=Z.attachments||[];tt.length>0&&ke.push(...tt);let Ot=tt.length>0?`<div class="msg-attachments">${gs(tt,t,{canDelete:!1,compact:!0})}</div>`:"",St=Z.content?`<div class="msg-body">${s(Z.content)}</div>`:tt.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${Z.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(ze)}</strong> \xB7 <span class="tag">${s(Us[Z.kind]||Z.kind)}</span> ${be}</span>
              <span class="text-muted">${Oe(Z.createdAtUtc)}</span>
            </div>
            ${St}
            ${Ot}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ke.length>0&&cn(ee,ke,t);let xe=new Map(a.allTasksById);for(let Z of o.subtasks||[])xe.set(Z.id,Z);let Fe=(o.subtasks||[]).filter(Z=>!Z.isArchived),Ue=(o.subtasks||[]).filter(Z=>Z.isArchived),We=o.subtaskProgress||Un(o.subtasks||[]),ye=qn(We,"detail"),we=Z=>{if(Z.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let ze=Vs(Z,xe),be=ze.hasInternalDeps&&ze.waveCount>1,tt=new Map;for(let h of ze.nodes)tt.set(h.waveIndex,(tt.get(h.waveIndex)||0)+1);let Ot=-1,St=[];ze.hasCycle&&St.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let h of ze.nodes){if(be&&h.waveIndex!==Ot){Ot=h.waveIndex;let de=tt.get(h.waveIndex)||1,Pe=h.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${h.waveIndex+1} \u6279${de>1?` \xB7 \u53EF\u5E76\u884C \xD7${de}`:""}`;St.push(`<div class="wave-group-head"><span class="wave-pill">${s(Pe)}</span></div>`)}let L=h.task,ne=[...h.inSiblingDeps.map(de=>ea(de,xe,!1)),...h.externalDeps.map(de=>ea(de,xe,!0))].join("");St.push(`
        <div class="subtask-row" data-jump-task="${L.id}">
          <span class="task-key task-key-sm">#${L.id}</span>
          <span class="status-badge st-${s(L.status)}">${s(nt[L.status]||L.status)}</span>
          <span style="flex:1;min-width:120px;">${s(L.title)}</span>
          ${ne}
          ${L.mergedCommitHash?`<span class="tag tag-hash">${s(Ct(L.mergedCommitHash))}</span>`:""}
          ${!L.mergedCommitHash&&L.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Ct(L.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return St.join("")},Le=_n.has(m.id),Se=Ue.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${Ue.length})</span>
        <span>${Le?"\u25BE":"\u25B8"}</span>
      </button>
      ${Le?`<div class="stack-sm">${we(Ue)}</div>`:""}
    `:"",yt=o.prerequisites.length?o.prerequisites.map(Z=>`
        <div class="subtask-row" data-jump-task="${Z.taskId}">
          <span class="task-key task-key-sm">#${Z.taskId}</span>
          <span class="status-badge st-${s(Z.status)}">${s(nt[Z.status]||Z.status)}</span>
          <span>${s(Z.title)}</span>
          ${Z.mergedCommitHash?`<span class="tag tag-hash">${s(Ct(Z.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',Gt=o.dependents.length?o.dependents.map(Z=>`<button type="button" class="link-chip" data-jump-task="${Z.id}">#${Z.id} ${s(Z.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Fe.length}${Ue.length>0?` \xB7 \u5DF2\u5F52\u6863 ${Ue.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ye}
      <div class="stack-sm">${we(Fe)}</div>
      ${Se}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${yt}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${Gt}</div>
    </div>
  `;let ut=m.status!=="Done"&&m.status!=="Cancelled",gn=document.getElementById("detailSlotCancel");ut&&!gn.querySelector("#actCancel")?gn.innerHTML=`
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
    `:ut||(gn.innerHTML="");let ns=o.events.slice().reverse().map(Z=>`
    <div class="event-item">
      <div class="event-time">${Oe(Z.createdAtUtc)} \xB7 ${s(Z.kind)}</div>
      <div>${s(Z.message)}</div>
      ${Z.detail?`<pre class="event-detail">${s(Z.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${ns}</div>
    </div>
  `,xo(m,i,t,n,e,a)}function To(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function ea(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${nt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function So(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let d=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-d)/1e3)}}),a=n.reduce((r,d)=>r+d.sec,0)||1,i=n.map(({span:r,sec:d})=>{let c=d/a*100,g=an[r.status]||"#64748b",u=`${nt[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${st(d)}`;return`<div style="width:${c.toFixed(2)}%;background:${g};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:r,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${an[r.status]||"#64748b"};margin-right:5px;"></i>${s(nt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Oe(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Oe(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${st(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${st(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function oa(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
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
  `}function Mo(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let R=document.getElementById("commitInspectArea");R.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let S=await t.inspectCommits(e);ta.set(e,S),R.innerHTML=oa(S)}catch(S){R.innerHTML=`<div class="banner banner-err">${s(S.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),g=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),y=document.getElementById("msgAttFileInput"),$=()=>Pn.get(e)||[],m=()=>{if(!r)return;let R=$();r.classList.toggle("hidden",R.length===0&&Dt===0);let S=Dt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Dt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=On(R,t)+S,cn(r,R,t,{onRemovePending:async F=>{let O=$().filter(q=>q.id!==F.id);Pn.set(e,O),m(),await t.deleteAttachment(F.id).catch(()=>{})}})},B=async R=>{if(R.length!==0){Dt+=R.length,m();try{let S=$(),F=await Sn(R,t,{maxCount:10,currentCount:S.length});F.length>0&&(Pn.set(e,[...S,...F]),v(`\u5DF2\u9644\u52A0 ${F.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(S){v(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${S.message}`)}finally{Dt=Math.max(0,Dt-R.length),m()}}};m(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let R=u.files?Array.from(u.files):[];R.length>0&&B(R)}),g&&y&&(g.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let R=y.files?Array.from(y.files):[];R.length>0&&B(R)}),o&&Vt(o,R=>{B(R)}),d&&d.addEventListener("paste",R=>{let S=dn(R.clipboardData);S.length>0&&(R.preventDefault(),B(S))}),i&&(i.onsubmit=R=>{R.preventDefault(),(async()=>{try{if(Dt>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let S=document.getElementById("msgKind").value,F=document.getElementById("msgContent"),O=F.value.trim(),q=$();if(!O&&q.length===0){v("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,O,S,q.map(J=>J.id)),F.value="",Pn.delete(e),m(),v(q.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${q.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(S){v(`\u53D1\u9001\u5931\u8D25\uFF1A${S.message}`)}})()})}function xo(e,t,n,a,i,o){let r=(A,E)=>{let w=document.getElementById(A);w&&(w.onclick=()=>{E().catch(l=>v(l.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),g=document.getElementById("detailTaskAttGallery"),u=i.detail.attachments||[];g&&u.length>0&&cn(g,u,n,{onDelete:async A=>{await n.deleteAttachment(A.id),v(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${A.fileName}`),await a.onRefresh()}});let $=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,m=i.detail.workspaceFiles||[],B=e.walkthroughDocPath?m.find(A=>A.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):m.find(A=>A.role==="walkthrough"),R=e.planDocPath?m.find(A=>A.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):m.find(A=>A.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(A=>{A.onclick=()=>{let E=A.dataset.openTestLog;E&&a.onOpenTestLogFile(E)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let F=async()=>{let A=await n.openTaskStorageFolder(e.id);v(A.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",F),r("detailOpenStorageDirBtn",F);let O=document.getElementById("detailCopyStorageDirBtn");O&&i.detail.storageDirPath&&(O.onclick=()=>pt(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let q=document.getElementById("detailReadWalkthroughBtn");q&&B&&(q.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let J=document.getElementById("detailEditWalkthroughBtn");J&&(J.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let _=i.detail.governance?.latestParentAuditReportPath||null,f=document.getElementById("detailReadParentAuditBtn");f&&_&&(f.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:_,mode:"preview",readOnly:!0}));let k=document.getElementById("detailApproveParentAuditBtn");k&&(k.onclick=()=>{(async()=>{if(await _e(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7","\u786E\u8BA4\u901A\u8FC7")){k.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),v(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(E){v(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${E.message}`),k.disabled=!1}}})()});let x=document.getElementById("detailReadPlanBtn");x&&R&&(x.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let p=document.getElementById("detailReadParentContextBtn"),I=i.detail.parentContext;p&&I?.sharedContextDocRelativePath&&(p.onclick=()=>a.onOpenDocument({taskId:I.parentTaskId,taskTitle:I.parentTitle,relativePath:I.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let M=document.getElementById("detailNewDocBtn");if(M&&(M.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsOpen||"",w=A.dataset.wsIstext==="1";E&&(w?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!$,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,E).catch(l=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${l.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsPreview||"";E&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!$,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsEdit||"";E&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsOpenImg||"",w=m.find(l=>l.relativePath===E);!E||!w||n.getTaskFileUrl(e.id,E,w.mimeType).then(l=>{let b={id:w.attachmentId||`file:${e.id}:${E}`,taskId:e.id,ownerKind:"Task",fileName:w.fileName,mimeType:w.mimeType,sizeBytes:w.sizeBytes,isImage:!0,storagePath:w.storagePath,relativePath:w.relativePath,createdAtUtc:w.updatedAtUtc,downloadUrl:l};Mn(b,n,l)}).catch(l=>v(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${l.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsDownload||"";E&&n.downloadTaskFile(e.id,E).catch(w=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${w.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsDelete||"";E&&n.deleteTaskFile(e.id,E).then(()=>(v(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${E}`),a.onRefresh())).catch(w=>v(`\u5220\u9664\u5931\u8D25\uFF1A${w.message}`))}})),$&&c){let A=async T=>{if(T.length!==0)try{let P=await Sn(T,n,{taskId:e.id,maxCount:50,currentCount:u.length});P.length>0&&(v(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${P.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(P){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${P.message}`)}};Vt(c,T=>{A(T)});let E=document.getElementById("detailAddImgBtn"),w=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),b=document.getElementById("detailAttFileInput");E&&l&&(E.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let T=l.files?Array.from(l.files):[];T.length>0&&A(T)}),w&&b&&(w.onclick=()=>{b.value="",b.click()},b.onchange=()=>{let T=b.files?Array.from(b.files):[];T.length>0&&A(T)})}let W=document.getElementById("actCreateSub");W&&(W.onclick=()=>a.onCreateSubtask(e.id));let N=document.getElementById("copySessionBtn");N&&(N.onclick=()=>pt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let z=document.getElementById("toggleArchivedSubsBtn");z&&(z.onclick=()=>{_n.has(e.id)?_n.delete(e.id):_n.add(e.id),ys(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(A=>{A.onclick=()=>a.onSelectTask(Number(A.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(A=>{A.onclick=E=>{E.stopPropagation(),a.onSelectTask(Number(A.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),v(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let D=document.getElementById("wfRetryMode");D&&(D.onchange=()=>{vs.set(e.id,D.value)}),r("actRetry",async()=>{let A=D?.value||vs.get(e.id);await n.retryTask(e.id,A),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${A?` (${A})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await _e(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5F53\u524D\u5DE5\u5355\u5417\uFF1F\u4EC5\u4E2D\u6B62\u5F53\u524D\u5DE5\u5355\u53CA\u5176\u8FD0\u884C\u5B9E\u4F8B\uFF0C\u4E0B\u6E38\u4F9D\u8D56\u5DE5\u5355\u5C06\u4FDD\u6301\u963B\u585E\uFF08\u4E0D\u4F1A\u8FDE\u5E26\u53D6\u6D88\uFF09\uFF0C\u5E76\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\u3002`,"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u4E2D\u6B62",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),v(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500\uFF08\u4E0B\u6E38\u4F9D\u8D56\u4FDD\u6301\u963B\u585E\uFF09`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let A=await n.archiveTask(e.id,!0,!1);v(A.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let A=await n.archiveTask(e.id,!0,!0);v(A.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let A=await n.archiveTask(e.id,!1,!1);v(A.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let A=await n.archiveTask(e.id,!1,!0);v(A.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let A=document.getElementById("cancelPolicy").value,E=document.getElementById("cancelCleanWt").checked,w=await n.cancelTask(e.id,A,E),l=Array.isArray(w?.cancelled)?w.cancelled.length:Array.isArray(w?.cancelledIds)?w.cancelledIds.length:1;v(l>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${l-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),v("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function Io(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Po(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=bn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Oe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function ra(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function Eo(e,t,n){let a=n?.preview,i=t?.executions||[],o=new Map;for(let u of i)o.set(u.stepId,u);let r=[];if(a?.nodes?.length)for(let u of a.nodes)r.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let y of i)u.has(y.stepId)||(u.add(y.stepId),r.push({id:y.stepId,label:y.stepId,kind:y.stepKind}));t?.run.currentStepId&&!u.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let d=t?.run.currentStepId||"",c=t?.run.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((u,y)=>{let $=o.get(u.id),m=d===u.id,B=$?.status||"Pending";m&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?B="WaitingApproval":m&&(c==="Running"||c==="WaitingVerify"||e.status==="Running")&&(!$||$.status==="Pending"||$.status==="Running")&&(B="Running");let R=ra(B),S=$&&($.globalAttempt>1||$.loopIteration>0)?`<span class="wf-step-iter">#${$.globalAttempt}${$.loopIteration>0?`/L${$.loopIteration}`:""}</span>`:"";return`
      ${y>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${R.cls}${m?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${R.label}`)}">
        <span class="wf-step-icon">${R.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${S}
      </div>
    `}).join("")}</div>`}function Bo(e,t){if(!e)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=t?.preview?.loopBoundaries||[],i=e.executions||[],o=n.map(([d,c])=>{let g=a.find(y=>y.subflowDomainId===d||y.stepId===d),u=g?` / ${g.maxIterations} (\u8D85\u9650\u2192${g.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(d)}">\u{1F501} ${s(d)}: ${c}${s(u)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(d=>{let c=ra(d.status),g=d.transitionEdgeKind?`\u8FB9:${d.transitionEdgeKind}`:"",u=d.verdict?`\u7ED3\u8BBA:${d.verdict}`:"",y=d.nextStepId?`\u2192 ${d.nextStepId}`:"",$=d.loopIteration>0?`\u5FAA\u73AF#${d.loopIteration}`:`\u7B2C${d.globalAttempt}\u6B21`,m=d.error||d.summary||"",B=d.endedAtUtc?st(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(d.stepId)}</span>
        <span class="tag">${s(d.stepKind)}</span>
        <span class="tag">${s($)}</span>
        ${g?`<span class="tag tag-plan">${s(g)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        ${y?`<span class="tag">${s(y)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(B)}</span>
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
  `}function Kn(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=r.workflowRunId||"",g=c?Pt.get(c):void 0,u=r.workflowId?hs.get(r.workflowId):void 0,y=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",$=c?Jt(c,g):"",B=($?_t.get($):void 0)||g?.pendingApproval||null,R=$?zt.get($):void 0,S=g?.maxTotalSteps||u?.preview?.maxTotalSteps||50,F=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:c,runStatus:g?.run.status,currentStepId:g?.run.currentStepId,currentExecutionId:g?.run.currentExecutionId,totalSteps:g?.run.totalStepsExecuted,maxSteps:S,execLen:g?.executions?.length||0,lastExec:g?.executions?.[g.executions.length-1]?.status,lastExecUpdated:g?.executions?.[g.executions.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:R});if(o.dataset.wfSig===F)return;let O=document.getElementById("wfApprovalNote");O&&c&&Vn.set(c,O.value),o.dataset.wfSig=F;let q="";if(y&&c){let f=B?.approvalNonce||"",k=B?.prompt||r.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",x=Vn.get(c)||"";q=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||g?.run.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(k)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${B?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u610F\u89C1\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E\uFF09...":"\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09..."}">${s(x)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${f?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":R?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(R)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${f?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${f?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${f?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let J=g?.run.totalStepsExecuted??0,_=g?.run.status||(r.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${q}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(r.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(_)}</strong>
          \xB7 \u6B65\u6570 ${J}/${S}
          ${g?.run.currentStepId?` \xB7 \u5F53\u524D <code>${s(g.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${Eo(r,g,u)}
      ${Bo(g,u)}
    </div>
  `,y&&c){let f=document.getElementById("wfApprovalNote");f&&(f.oninput=()=>{Vn.set(c,f.value)});let k=()=>{En(c);let W=Jt(c,Pt.get(c));t.getWorkflowApproval(c).then(N=>{_t.set(W,N),zt.delete(W),Kn(e,t,n,a,i)}).catch(N=>{zt.set(W,N.message),Kn(e,t,n,a,i)})},x=document.getElementById("actWfRefreshApproval");x&&(x.onclick=k);let p=async W=>{let N=Pt.get(c),z=Jt(c,N),D=_t.get(z)||N?.pendingApproval,A=D?.approvalNonce;if(!A){v("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let E=document.getElementById("wfApprovalNote"),w=E?.value.trim()||void 0;if(!W&&D?.requireNoteOnReject&&!w){v("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),E?.focus();return}let l=document.getElementById("actWfApprove"),b=document.getElementById("actWfReject");l&&(l.disabled=!0),b&&(b.disabled=!0);try{await t.resolveWorkflowApproval(c,{approved:W,approvalNonce:A,note:w}),Vn.delete(c),En(c),zn.delete(c),v(W?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(T){v(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${T.message}`),En(c),zn.delete(c),k(),l&&(l.disabled=!1),b&&(b.disabled=!1)}},I=document.getElementById("actWfApprove");I&&(I.onclick=()=>{p(!0)});let M=document.getElementById("actWfReject");M&&(M.onclick=()=>{p(!1)})}}async function Co(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let d=[];if(o.workflowId&&!hs.has(o.workflowId)){let u=`preview:${o.workflowId}`;Wt.has(u)||(Wt.add(u),d.push(t.validateWorkflow(o.workflowId).then(y=>(hs.set(o.workflowId,y),!0)).catch(()=>!1).finally(()=>{Wt.delete(u)})))}let c=!1;if(o.workflowRunId){let u=o.workflowRunId,y=Pt.get(u),$=zn.get(u)||0,m=["Done","Cancelled"].includes(o.status);if(!y||!m&&Date.now()-$>3e3){let S=`run:${u}`;Wt.has(S)||(Wt.add(S),zn.set(u,Date.now()),d.push(t.getWorkflowRun(u).then(F=>{if(Pt.set(u,F),F.run.status!=="WaitingApproval"&&!F.run.waitingApproval)En(u);else if(F.pendingApproval?.approvalNonce){let O=Jt(u,F);_t.set(O,F.pendingApproval),zt.delete(O)}return c=!0,!0}).catch(()=>!1).finally(()=>{Wt.delete(S)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let S=Pt.get(u),F=Jt(u,S),O=!!(S?.pendingApproval?.approvalNonce||_t.get(F)?.approvalNonce),q=`approval:${F}`;!O&&!Wt.has(q)&&(Wt.add(q),d.push(t.getWorkflowApproval(u).then(J=>{let _=Jt(u,Pt.get(u));return _t.set(_,J),zt.delete(_),!0}).catch(J=>{let _=Jt(u,Pt.get(u));return zt.set(_,J.message),!0}).finally(()=>{Wt.delete(q)})))}else En(u)}if(d.length===0)return;let g=await Promise.all(d);un===o.id&&g.some(Boolean)&&(c?ys(e,t,n,a,i):Kn(e,t,n,a,i))}function ia(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let d of o)if(!(!d||d===".")){if(d===".."){if(r.length===0)return null;r.pop();continue}r.push(d)}return r.length>0?r.join("/"):null}function la(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Yt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let d=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${d}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let g=i.length,u=ia(t,d),y=s(r||""),$=c?` title="${s(c)}"`:"";return u?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):la(d)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(d)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${y||s(d)}]</span>`),`\0MEDIA${g}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let g=i.length,u=s(r),y=c?` title="${s(c)}"`:"",$=ia(t,d);return $?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s($)}"${y}>${u}</a>`):la(d)?i.push(`<a href="${s(d)}" target="_blank" rel="noopener noreferrer"${y}>${u}</a>`):d.startsWith("#")?i.push(`<a href="${s(d)}"${y}>${u}</a>`):i.push(`<span class="md-file-ref"${y}>${u} <span class="text-faint mono">(${s(d)})</span></span>`),`\0MEDIA${g}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function bs(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function da(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=bs(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Gn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let d=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let u=d[1],y=d[2]||"",$=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)$.push(a[o]),o++;o<a.length&&o++;let m=y?`<div class="md-code-head"><span>${s(y)}</span></div>`:"";i.push(`<div class="md-code-block">${m}<pre><code>${s($.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;i.push(`<h${u}>${Yt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let y=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(y){let $=y[1].toUpperCase(),m={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},B=[y[2],...u.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${$.toLowerCase()}"><div class="md-alert-title">${m[$]||$}</div><div class="md-alert-body">${Gn(B,t)}</div></div>`)}else i.push(`<blockquote>${Gn(u.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&da(a[o+1])){let u=bs(r);o+=2;let y=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)y.push(bs(a[o])),o++;let $=u.map(B=>`<th>${Yt(B,n)}</th>`).join(""),m=y.map(B=>`<tr>${u.map((R,S)=>`<td>${Yt(B[S]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${$}</tr></thead><tbody>${m}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let y=a[o].replace(/^\s*[-*+]\s+/,""),$=y.match(/^\[( |x|X)\]\s+(.*)$/);if($){let m=$[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${m?"checked":""} /> <span>${Yt($[2],n)}</span></li>`)}else u.push(`<li>${Yt(y,n)}</li>`);o++}i.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let y=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${Yt(y,n)}</li>`),o++}i.push(`<ol>${u.join("")}</ol>`);continue}let g=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&da(a[o+1]));)g.push(a[o]),o++;i.push(`<p>${g.map(u=>Yt(u,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Qn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,ca=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function ua(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),g=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),y=document.getElementById("docMarkPlanCb"),$=document.getElementById("docMarkWtCb"),m=document.getElementById("docRoleFlagsWrap"),B=document.getElementById("docPreviewPane"),R=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),F=document.getElementById("docSaveBtn"),O=document.getElementById("docCopyPathBtn"),q=document.getElementById("docDownloadBtn"),J=document.getElementById("closeDocViewerBtn"),_=0,f="",k=null,x="preview",p=!1,I=!1,M="",W="",N,z=()=>t.classList.contains("hidden")||p||x!=="edit"?!1:S.value!==W||i.value.trim()!==M,D=async(U,Y)=>{if(o)try{let fe=((await e.listTaskFiles(U)).files||[]).filter(V=>V.isText||V.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...fe.map(V=>`<option value="${s(V.relativePath)}">${s(V.relativePath)}</option>`)].join(""),Y&&fe.some(V=>V.relativePath.toLowerCase()===Y.toLowerCase())){let V=fe.find(ae=>ae.relativePath.toLowerCase()===Y.toLowerCase());o.value=V?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},A=(U,Y)=>{U.querySelectorAll("img[data-md-rel-img]").forEach(re=>{let fe=re.dataset.mdRelImg||"";fe&&e.getTaskFileUrl(Y,fe).then(V=>{re.src=V,re.style.cursor="zoom-in",re.onclick=()=>{let ae={id:`file:${Y}:${fe}`,ownerKind:"Task",fileName:fe.split("/").pop()||fe,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:fe,createdAtUtc:"",downloadUrl:V};Mn(ae,e,V)}}).catch(()=>{re.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${fe}]`})}),U.querySelectorAll("a[data-md-rel-link]").forEach(re=>{re.onclick=fe=>{fe.preventDefault();let V=re.dataset.mdRelLink||"";if(!V)return;let ae=V.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(ae)?P({taskId:Y,taskTitle:f,relativePath:V,mode:"preview",readOnly:p,onSaved:N}):e.downloadTaskFile(Y,V).catch($e=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${$e.message}`))}})},E=()=>{let U=(i.value||k?.relativePath||"").trim(),Y=S.value;!U||/\.(md|markdown)$/i.test(U)?(B.innerHTML=Y.trim()?`<article class="md-body">${Gn(Y,{currentRelativePath:U})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',A(B,_)):B.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(U)}</span></div><pre><code>${s(Y)}</code></pre></div>`},w=()=>{let U=!p;d.classList.toggle("hidden",!U),F.classList.toggle("hidden",!U||x!=="edit"),c.classList.toggle("hidden",!U||x!=="edit"),g.classList.toggle("hidden",!U||x!=="edit"),m.classList.toggle("hidden",!U||x!=="edit"),r.classList.toggle("active",x==="preview"),d.classList.toggle("active",x==="edit"),i.readOnly=!U||!I&&x==="preview",x==="preview"?(B.classList.remove("hidden"),R.classList.add("hidden"),E()):(B.classList.add("hidden"),R.classList.remove("hidden"),S.focus())},l=U=>{let Y=S.selectionStart??S.value.length,re=S.selectionEnd??S.value.length,fe=S.value.slice(0,Y),V=S.value.slice(re);S.value=`${fe}${U}${V}`;let ae=Y+U.length;S.selectionStart=ae,S.selectionEnd=ae,S.focus()},b=async U=>{if(!_||p||U.length===0)return;let Y=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let re of U)try{let fe=(re.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),V=Y?`${Y}/assets/${fe}`:`assets/${fe}`,ae=await e.uploadAttachment(re,{taskId:_,relativePath:V,overwrite:!0}),me=ae.relativePath||V,$e=Y&&me.startsWith(`${Y}/`)?`./${me.slice(Y.length+1)}`:`./${me}`,ie=ae.isImage?`
![${ae.fileName}](${$e})
`:`
[${ae.fileName}](${$e})
`;l(ie),v(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${me}`)}catch(fe){v(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${fe.message}`)}},T=async()=>{let U=i.value.trim();if(!U){v("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}F.disabled=!0;try{let Y=await e.writeTaskTextFile(_,U,{content:S.value,markAsPlan:y.checked,markAsWalkthrough:$.checked});k=Y.file,I=!1,i.value=Y.file.relativePath,M=Y.file.relativePath,W=S.value,a.textContent=Y.file.storagePath,v(`\u5DF2\u4FDD\u5B58 ${Y.file.relativePath}`),D(_,Y.file.relativePath),N&&await N(),x="preview",w()}catch(Y){v(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${Y.message}`)}finally{F.disabled=!1}},P=async U=>{if(_=U.taskId,f=U.taskTitle,p=!!U.readOnly,N=U.onSaved,k=null,n.textContent=`\u5DE5\u5355 #${U.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${U.taskTitle}`,y.checked=!!U.defaultMarkAsPlan,$.checked=!!U.defaultMarkAsWalkthrough,D(U.taskId,U.relativePath),U.relativePath){i.value=U.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",B.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Ce("docViewerModal");try{let Y=await e.readTaskTextFile(U.taskId,U.relativePath);k=Y.file,I=!1,i.value=Y.file.relativePath,a.textContent=Y.file.storagePath,S.value=Y.content,M=Y.file.relativePath,W=Y.content,y.checked=U.defaultMarkAsPlan||Y.file.role==="plan",$.checked=U.defaultMarkAsWalkthrough||Y.file.role==="walkthrough",x=p?"preview":U.mode||"preview"}catch(Y){!p&&U.mode==="edit"?(I=!0,S.value=U.initialTemplate==="walkthrough"?Qn:U.initialTemplate==="plan"?ca:"",M=i.value.trim(),W=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",x="edit"):(B.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(Y.message)}</div>`,x="preview")}}else I=!0,i.value=U.initialTemplate==="walkthrough"?"walkthrough.md":U.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=U.initialTemplate==="walkthrough"?Qn:U.initialTemplate==="plan"?ca:`# \u6587\u6863\u6807\u9898

`,M=i.value.trim(),W=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",x=p?"preview":"edit",Ce("docViewerModal");w()},Q=()=>{Ie("docViewerModal")};return Ae({id:"docViewerModal",onClose:Q,hasUnsavedChanges:z,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let U=o.value;if(!(!U||!_)){if(z()){v("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=k?.relativePath||"";return}P({taskId:_,taskTitle:f,relativePath:U,mode:"preview",readOnly:p,onSaved:N})}}),r.onclick=()=>{x="preview",w()},d.onclick=()=>{p||(x="edit",w())},c.onclick=()=>{S.value.trim()&&!S.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?l(`

${Qn}`):S.value.trim()||(S.value=Qn),$.checked=!0,i.value.trim()||(i.value="walkthrough.md")},g.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let U=u.files?Array.from(u.files):[];U.length>0&&b(U)},Vt(S,U=>{b(U)}),S.addEventListener("paste",U=>{let Y=dn(U.clipboardData);Y.length>0&&(U.preventDefault(),b(Y))}),S.addEventListener("keydown",U=>{(U.ctrlKey||U.metaKey)&&U.key.toLowerCase()==="s"&&(U.preventDefault(),!p&&x==="edit"&&T())}),F.onclick=()=>{T()},O.onclick=()=>{let U=k?.storagePath||i.value.trim();U&&pt(U,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},q.onclick=()=>{let U=k?.relativePath||i.value.trim();!U||!_||e.downloadTaskFile(_,U).catch(Y=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${Y.message}`))},J.onclick=Q,{openDocument:P,close:Q}}var pa=null;function ma(){pa===null&&(pa=window.setInterval(pn,1e3))}function pn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let c=d/1e3,g=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${st(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${st(c)})${r}`):g>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${st(i)} \xB7 \u7EA6\u5269 ${st(g)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${st(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${st(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let d=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*d)));t.style.width=`${c}%`})}function fa(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),g=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),y=document.getElementById("logLiveMeta"),$=document.getElementById("logLiveList"),m=document.getElementById("logFileKindSelect"),B=document.getElementById("logFileSelect"),R=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),F=document.getElementById("logCopyPathBtn"),O=document.getElementById("logFileMeta"),q=document.getElementById("logFileContent"),J=document.getElementById("closeLogViewerBtn"),_="live",f=null,k=[],x="",p=()=>{f!==null&&(window.clearInterval(f),f=null)},I=()=>{p(),!t.classList.contains("hidden")&&_==="live"&&g.checked&&(f=window.setInterval(()=>{N()},3e3))},M=l=>{_=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),i.classList.toggle("hidden",l!=="live"),o.classList.toggle("hidden",l!=="files"),I()},W=l=>{if(l.length===0){$.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let b=[...l].reverse();$.innerHTML=b.map(T=>{let P=(T.level||"Information").toLowerCase(),Q=P==="error"||P==="critical"?"log-lvl-err":P==="warning"?"log-lvl-warn":P==="debug"||P==="trace"?"log-lvl-dbg":"log-lvl-inf",U=(T.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Oe(T.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(T.level)}</span>
            <span class="mono text-muted" title="${s(T.category)}">${s(U)}</span>
            ${T.taskId?`<span class="tag tag-parent">#${T.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(T.message)}</div>
          ${T.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(T.exception)}</pre></details>`:""}
        </div>
      `}).join("")},N=async()=>{try{let l=d.value.trim().replace(/^#/,""),b=l&&/^\d+$/.test(l)?Number(l):void 0,T=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:b,limit:300});y.textContent=`\u5171 ${T.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${T.logsDirectory}`,W(T.entries||[])}catch(l){y.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${l.message}`}},z=async(l,b)=>{try{let T=m.value||"all",P=await e.listLogFiles(T);if(k=P.files||[],k.length===0){B.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',O.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${P.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${P.testLogsDirectory}`,q.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(B.innerHTML=k.map(Q=>{let U=(Q.sizeBytes/1024).toFixed(1),Y=Q.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",re=`${Q.kind}::${Q.fileName}`;return`<option value="${s(re)}">${s(Y)} ${s(Q.fileName)} (${U} KB)</option>`}).join(""),l&&b){let Q=`${l}::${b}`,U=k.find(Y=>`${Y.kind}::${Y.fileName}`.toLowerCase()===Q.toLowerCase());U&&(B.value=`${U.kind}::${U.fileName}`)}await D()}catch(T){O.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${T.message}`}},D=async()=>{let l=B.value;if(!l||!l.includes("::"))return;let[b,T]=l.split("::"),P=Number(R.value)||400;q.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Q=await e.readLogFileTail(b==="test"?"test":"server",T,P);x=Q.file.fullPath,O.textContent=`${Q.file.fullPath} \xB7 \u5171 ${Q.totalLines} \u884C${Q.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${P} \u884C\uFF09`:""}`,q.textContent=Q.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",q.scrollTop=q.scrollHeight}catch(Q){q.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Q.message}`}},A=async l=>{d.value=l?String(l):"",Ce("logViewerModal"),M("live"),await N()},E=async(l,b)=>{m.value=l,Ce("logViewerModal"),M("files"),await z(l,b)},w=()=>{p(),Ie("logViewerModal")};return Ae({id:"logViewerModal",onClose:w}),n.onclick=()=>{M("live"),N()},a.onclick=()=>{M("files"),z()},r.onchange=()=>{N()},u.onclick=()=>{N()},g.onchange=I,c.addEventListener("keydown",l=>{l.key==="Enter"&&N()}),d.addEventListener("keydown",l=>{l.key==="Enter"&&N()}),m.onchange=()=>{z()},B.onchange=()=>{D()},R.onchange=()=>{D()},S.onclick=()=>{D()},F.onclick=()=>{x?pt(x,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):v("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},J.onclick=w,{openLiveLogs:A,openLogFile:E,close:w}}function ga(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),g=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),m=document.getElementById("scanWorktreesBtn"),B=document.getElementById("cleanAllWorktreesBtn"),R=document.getElementById("cleanDeleteBranches"),S=null,F=[],O=()=>{if(!S)return;let _=i.value||Xe(S),f=S.adapters?.find(x=>x.name===_);if(o){let x=!!f?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!x)}let k=S.modelsByAdapter?.[_]||[];d.innerHTML=k.length>0?k.map(x=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(x.displayName)}</strong>
              <span class="tag mono">${s(x.modelId)}</span>
              <span class="tag">${s(x.source)}</span>
              ${x.description?`<span class="task-id">${s(x.description)}</span>`:""}
            </div>
            ${x.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(x.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',d.querySelectorAll("[data-del-model]").forEach(x=>{x.onclick=()=>{let p=x.dataset.delModel;(async()=>{try{await e.deleteModel(_,p),v(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${p}`),await t()}catch(I){v(`\u5220\u9664\u5931\u8D25\uFF1A${I.message}`)}})()}})},q=()=>{if(F.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=F.map((_,f)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(_.worktreePath)}</div>
          <div class="task-id">${s(_.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(_.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${f}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(_=>{_.onclick=()=>{let f=F[Number(_.dataset.cleanIdx)];f&&(async()=>{try{let k=await e.cleanupOrphanWorktrees([f.worktreePath],R.checked);v(`\u5DF2\u6E05\u7406 ${k.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await J()}catch(k){v(`\u6E05\u7406\u5931\u8D25\uFF1A${k.message}`)}})()}})},J=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{F=await e.listOrphanWorktrees(),q()}catch(_){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(_.message)}</div>`}};return Ae({id:"maintModal",onClose:()=>Ie("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Ie("maintModal"),i.onchange=O,o&&(o.onclick=()=>{let _=i.value||Xe(S);_&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let f=await e.refreshAdapterModels(_);v(`\u5DF2\u5237\u65B0 ${_} \u6A21\u578B\u5217\u8868\uFF08${(f.models||[]).length} \u4E2A\uFF09`),await t()}catch(f){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${f.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{Ie("maintModal"),n()}),m.onclick=()=>{J()},B.onclick=()=>{(async()=>{try{let _=await e.cleanupOrphanWorktrees([],R.checked);v(`\u5171\u6E05\u7406 ${_.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await J()}catch(_){v(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${_.message}`)}})()},c.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let f=i.value||Xe(S);await e.saveModel(f,g.value.trim(),u.value.trim(),y.value.trim()),c.reset(),v("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(f){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${f.message}`)}})()}),{open(_){S=_;let f=Xe(_);i.innerHTML=_.adapters.map(k=>`<option value="${s(k.name)}" ${k.name===f?"selected":""}>${s(k.displayName||k.name)}</option>`).join(""),O(),Ce("maintModal"),J()},refresh(_){S=_,a.classList.contains("hidden")||O()}}}var Lo=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Ft=null,mn=!1,Nt=null,fn=!1;function Ao(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function Ro(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function dt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Ft&&e.presets.find(p=>p.id===Ft)||null,d=Nt&&e.rules.find(p=>p.id===Nt)||null,c=e.presets.length>0?e.presets.map(p=>{let I=e.activePresetId===p.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${I?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(p.name)}</strong>
                ${I?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${p.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(p.description)}</div>`:""}
              <div class="card-meta">${Ro(p)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(p.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(p.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(p.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',g=new Map(e.presets.map(p=>[p.id,p])),u=e.rules.length>0?e.rules.map(p=>{let I=g.get(p.presetId),M=p.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":p.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${p.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(M)}</span>
                <span class="tag">${s(Ao(p.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(I?I.name:p.presetId)}</strong>
                ${p.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(p.name||"")}${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Oe(p.lastTriggeredAtUtc)}`:""}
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
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Oe(p.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',$=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",m=mn?`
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
            <option value="keep" ${$==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${$==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${$==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",B=d?.daysOfWeek||[1,2,3,4,5],R=fn?`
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
          ${Lo.map(p=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${p.value}" ${B.includes(p.value)?"checked":""} />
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
      ${m}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${u}
      ${R}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${y}
    </div>
  `;let S=n.querySelector("#perfPlanGlobalEnabled");S&&(S.onchange=()=>{t.onSetEnabled(S.checked).then(p=>{t.onShowToast(p.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),dt(p,t)}).catch(p=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${p.message}`))});let F=n.querySelector("#perfApplyTemplateBtn");F&&(F.onclick=async()=>{let p=e.presets.length>0||e.rules.length>0,I=!1;if(p){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;I=!1}try{let M=await t.onApplyTemplate(I);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),dt(M,t)}catch(M){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${M.message}`)}});let O=n.querySelector("#perfAddPresetBtn");O&&(O.onclick=()=>{Ft=null,mn=!0,dt(e,t)});let q=n.querySelector("#perfCancelPresetFormBtn");q&&(q.onclick=()=>{Ft=null,mn=!1,dt(e,t)});let J=n.querySelector("#perfPresetForm");J&&(J.onsubmit=async p=>{p.preventDefault();let I=(n.querySelector("#perfPresetName")?.value||"").trim(),M=(n.querySelector("#perfPresetDesc")?.value||"").trim(),W=n.querySelector("#perfPresetDispatch")?.value||"keep",N=(n.querySelector("#perfPresetCpu")?.value||"").trim(),z=(n.querySelector("#perfPresetCores")?.value||"").trim(),D=(n.querySelector("#perfPresetConc")?.value||"").trim(),A=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),E={id:Ft||"",name:I,description:M,dispatchPaused:W==="pause"?!0:W==="resume"?!1:null,maxCpuPerformancePercent:N!==""?Number(N):null,testMaxCpuCores:z!==""?Number(z):null,maxConcurrency:D!==""?Number(D):null,maxConcurrentTestRuns:A!==""?Number(A):null};try{let w=await t.onSavePreset(E);Ft=null,mn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${I}\u300D`),dt(w,t)}catch(w){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${w.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(p=>{p.onclick=async()=>{let I=p.dataset.presetId||"";p.disabled=!0;try{let M=await t.onApplyPreset(I,!1);t.onShowToast(M.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${M.record.presetName}\u300D\uFF1A${M.record.summary}`:`\u9884\u8BBE\u300C${M.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${M.record.errorMessage||M.record.summary}`),dt(M.snapshot,t)}catch(M){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${M.message}`)}finally{p.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(p=>{p.onclick=()=>{Ft=p.dataset.presetId||null,mn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(p=>{p.onclick=async()=>{let I=p.dataset.presetId||"",M=e.presets.find(N=>N.id===I);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${M?.name||I}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let N=await t.onDeletePreset(I);Ft===I&&(Ft=null,mn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),dt(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}});let _=n.querySelector("#perfAddRuleBtn");_&&(_.onclick=()=>{Nt=null,fn=!0,dt(e,t)});let f=n.querySelector("#perfCancelRuleFormBtn");f&&(f.onclick=()=>{Nt=null,fn=!1,dt(e,t)});let k=p=>{n.querySelectorAll(".perf-rule-day-cb").forEach(I=>{I.checked=p.includes(Number(I.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>k([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>k([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>k([0,6]));let x=n.querySelector("#perfRuleForm");x&&(x.onsubmit=async p=>{p.preventDefault();let I=(n.querySelector("#perfRuleTime")?.value||"").trim(),M=n.querySelector("#perfRulePreset")?.value||"",W=(n.querySelector("#perfRuleName")?.value||"").trim(),N=n.querySelector("#perfRuleNotify")?.checked??!0,z=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(D=>D.checked).map(D=>Number(D.value));try{let D=await t.onSaveRule({id:Nt||"",name:W,enabled:d?.enabled??!0,presetId:M,daysOfWeek:z,timeOfDay:I,notifyOnTrigger:N});Nt=null,fn=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),dt(D,t)}catch(D){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${D.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(p=>{p.onclick=async()=>{let I=p.dataset.ruleId||"",M=p.dataset.nextEnabled==="1";try{let W=await t.onToggleRule(I,M);t.onShowToast(M?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),dt(W,t)}catch(W){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${W.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(p=>{p.onclick=()=>{Nt=p.dataset.ruleId||null,fn=!0,dt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(p=>{p.onclick=async()=>{let I=p.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let W=await t.onDeleteRule(I);Nt===I&&(Nt=null,fn=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),dt(W,t)}catch(W){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}}})}function ha(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let d=o.name===t?1:0,c=r.name===t?1:0;if(d!==c)return c-d;let g=o.isAvailable?1:0,u=r.isAvailable?1:0;return g!==u?u-g:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,d=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,g=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,y=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",$=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",m=c||g||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${g?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${u?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${s(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${$}
            ${y}
          </div>
          ${m}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function va(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Ho(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Wo(e){return`pwsh -File "${e}"`}function Do(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function ya(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-d,y=Math.max(r,i-d-r),$=Math.max(r,Math.min(u,y));e.style.left=`${Math.round($)}px`,e.style.right="auto";let m=a.bottom+6,B=m;if(c>0&&m+c>o-r&&a.top-c-6>=r)B=a.top-c-6;else{let R=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),S=Math.max(r,o-R-r);B=Math.max(r,Math.min(m,S))}e.style.top=`${Math.round(B)}px`}function ks(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],d=i?.running||[],c=i?.queued||[],g=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,u=o?d.find(q=>q.taskId===o.taskId&&q.kind==="MergeVerify"):void 0,y=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${jn(o,void 0,u)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',$=r.length>0?r.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${q.queuePosition}</strong> <span class="task-key task-key-sm">#${q.taskId}</span> ${s(q.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${q.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${q.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${q.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${Ve(q.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${q.priority}</span>
          </div>
        </div>
      `).join(""):"",m=d.length>0?d.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${q.taskId}</span> <strong>${s(q.taskTitle)}</strong></span>
          </div>
          ${In(q,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',B=c.length>0?c.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${q.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${q.taskId}</span> ${s(q.taskTitle)}</span>
            <span class="test-progress-meta">${q.estimatedRemainingMs?`\u7EA6\u7B49 ~${Ve(q.estimatedRemainingMs)}`:s(q.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",R=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",S=(i?.diagnostics||[]).filter(q=>q.severity==="Warning"||q.severity==="Error"),F=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${S.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${d.length}/${g}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${R}
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${y}
        ${$?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${$}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${d.length}/${g} \xB7 \u961F ${c.length}</span>
        </div>
        ${m}
        ${B?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${B}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(q=>{q.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(q.dataset.popTask))}});let O=e.querySelector("#popUnlockMergeBtn");if(O&&a?.mergeLockTaskId){let q=a.mergeLockTaskId;O.onclick=()=>{(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${q} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let q of["popOpenProfilerBtn","popBannerProfilerBtn"]){let J=e.querySelector(`#${q}`);J&&n.onOpenTestProfilerModal&&(J.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Jn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,d=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,g=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,u=Math.max(1,i?.totalLogicalProcessors??16),y=i?.testMaxCpuCores??0,$=y>0&&y<u?`${y}/${u}`:`\u4E0D\u9650(${u})`,m=o.find(E=>E.name==="antigravity"),B=e.dataset.antigravityConnectOpen==="1",R=Ho(t),S=Wo(R),F=Do(R),O=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",q=ha(o,O,B),J=d&&i?`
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
          <span class="stepper-val">${g}</span>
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
          <span class="stepper-val">${$}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${d&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${J}
    ${Fo(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${O?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(O)}</span>`:""}
      </div>
      ${q}
      ${m?`
      <div id="resAntigravityForm" class="${B?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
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
          ${s(R)}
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
  `;let _=e.querySelector("#resDecConc");_&&(_.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let f=e.querySelector("#resIncConc");f&&(f.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let k=e.querySelector("#resDecTest");k&&(k.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,g-1))});let x=e.querySelector("#resIncTest");x&&(x.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,g+1))});let p=e.querySelector("#resDecCores");p&&(p.onclick=()=>{if(u<=1)return;let E=y<=0||y>=u?u-1:Math.max(1,y-1);n.onUpdateRuntime(void 0,void 0,void 0,E)});let I=e.querySelector("#resIncCores");I&&(I.onclick=()=>{if(y<=0||y>=u)return;let E=y+1>=u?0:y+1;n.onUpdateRuntime(void 0,void 0,void 0,E)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(E=>{E.onclick=()=>{let w=E.dataset.presetId||"";!w||!n.onApplyPerformancePreset||(E.disabled=!0,n.onApplyPerformancePreset(w).finally(()=>{E.disabled=!1}))}});let M=e.querySelector("#resProbeAntigravityBtn");M&&(M.onclick=()=>{n.onProbeAntigravity&&(M.disabled=!0,M.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{M.disabled=!1,M.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let W=e.querySelector("#resToggleConnectBtn"),N=e.querySelector("#resAntigravityForm");W&&N&&(W.onclick=()=>{let E=N.classList.contains("hidden");e.dataset.antigravityConnectOpen=E?"1":"0",N.classList.toggle("hidden",!E),W.textContent=E?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let z=e.querySelector("#resCopyChatPromptBtn");z&&(z.onclick=()=>{navigator.clipboard?.writeText(F).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${F}`)})});let D=e.querySelector("#resCopySyncCmdBtn");D&&(D.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${S}`)})});let A=e.querySelector("#resAgSubmitBtn");A&&(A.onclick=()=>{if(!n.onConnectAntigravity)return;let E=e.querySelector("#resAgAddress")?.value.trim()??"",w=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!E||!w){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}A.disabled=!0,A.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:E,csrfToken:w,projectId:l||void 0}).then(b=>{b?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{A.disabled=!1,A.textContent="\u8FDE\u63A5"})}),va(e,n)}function Fo(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var ba=!1,Me=null;function Bn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Yn(e){if(!Me)return;let t=Me.resolve;Me=null,Ie("pathPickerModal"),t(e)}async function Et(e){if(!Me)return;let t=Bn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await Me.transport.browseFileSystem({path:e,mode:Me.mode,includeHidden:Me.includeHidden});if(!Me)return;Me.lastResult=n,Me.currentPath=n.currentPath||"",Me.mode==="directory"&&(Me.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),$s()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function $s(){if(!Me||!Me.lastResult)return;let e=Bn(),t=Me.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Me.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${le(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{Et(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${le("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===d.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";Et(r==="__roots__"?"__roots__":r)}});let a=Me.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Me?.selectedPath&&Me.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),d=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",g=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||Me?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",y=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${le(d,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${g}
              ${y}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",d=o.dataset.ppDir==="1";o.onclick=()=>{Me&&(d?Et(r):(Me.selectedPath=r,ws(),$s()))},o.ondblclick=()=>{Me&&(!d||Me.mode==="directory")&&Yn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Me&&(Me.selectedPath=o.dataset.ppSelect||"",ws(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let c=(d.dataset.ppRow||"").toLowerCase()===Me?.selectedPath.toLowerCase();d.classList.toggle("is-selected",c)}))}})),ws()}function ws(){if(!Me)return;let e=Bn(),t=Me.selectedPath||Me.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function No(){if(ba)return;ba=!0;let e=Bn();Ae({id:"pathPickerModal",onClose:()=>{if(Me){let n=Me.resolve;Me=null,n(null)}}}),e.closeBtn.onclick=()=>Yn(null),e.cancelBtn.onclick=()=>Yn(null),e.confirmBtn.onclick=()=>{let n=Me?.selectedPath||Me?.currentPath||"";n&&Yn(n)},e.goBtn.onclick=()=>{Et(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Et(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Me?.lastResult&&Et(Me.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Et("__roots__")},e.refreshBtn.onclick=()=>{Me&&Et(Me.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Me&&(Me.includeHidden=e.hiddenCb.checked,Et(Me.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Me&&(Me.filterText=e.filterInput.value,$s())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Me||!Me.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){v("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Me.transport.createDirectory(Me.currentPath,n);e.newFolderWrap.classList.add("hidden"),v(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await Et(a.fullPath)}catch(a){v(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Oo(e,t={}){No(),Me&&(Me.resolve(null),Me=null);let n=Bn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Me={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ce("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Et(t.initialPath?.trim()||void 0)})}function Cn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${le("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Oo(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Uo(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ka(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function wa(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function Zn(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let d=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ka(r.vcsKind)}
              ${wa(r)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${le("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${a.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${le("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${le("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let d=r.dataset.switchRepo||"";if(!d||d===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function $a(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",d=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${d?`\uFF08\u5F53\u524D\uFF1A${s(d)}\uFF09`:""}</option>`,...i.map(S=>{let F=S.displayName||S.name,O=S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(S.name)}"${r===S.name?" selected":""}>${s(F)} (${O})</option>`})].join(""),g=i.map(S=>`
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
          <h3>${le("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${le("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${le("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u6863\u4F4D\uFF08Harness\uFF09</span></h3>
          <div class="card-meta">${g||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
          <h3 style="margin:0;font-size:13px;">${le("zap",15)}<span>\u65E0\u4ED3\u5E93\u5DE5\u4F5C\u6D41\u80FD\u529B\uFF08Global / Builtin &amp; session_local\uFF09</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">\u26A1 \u8F7B\u91CF\u6D3B\u8DC3\u6D41\u7A0B (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">\u6253\u5F00\u6D41\u7A0B\u5E93</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u6D4F\u89C8\u4E0E\u7F16\u8F91\u5168\u5C40/\u5185\u7F6E\u5DE5\u4F5C\u6D41\u6A21\u677F\uFF0C\u6216\u542F\u52A8\u5E76\u5BA1\u6279\u8F7B\u91CF\u7EA7 session_local (wfl_*) \u8FD0\u884C\u3002</p>
      </div>
    </div>
  `,Cn(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Cn(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=S=>{S.preventDefault();let F=e.querySelector("#emptyAddRepoBtn"),O=e.querySelector("#emptyAddRepoPath").value.trim(),q=e.querySelector("#emptyAddRepoName").value.trim(),J=e.querySelector("#emptyAddRepoBranch").value.trim(),_=e.querySelector("#emptyAddInitGit").checked;O&&(F.disabled=!0,F.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:O,name:q||void 0,baseBranch:J||void 0,createDirectory:!1,initializeGit:_,createInitialCommit:!0,activate:!0}).then(async f=>{v(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{v(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let y=e.querySelector("#emptyCreateRepoForm");y.onsubmit=S=>{S.preventDefault();let F=e.querySelector("#emptyCreateRepoBtn"),O=e.querySelector("#emptyCreateRepoPath").value.trim(),q=e.querySelector("#emptyCreateRepoName").value.trim(),J=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",_=e.querySelector("#emptyCreateInitCommit").checked;O&&(F.disabled=!0,F.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:O,name:q||void 0,baseBranch:J,createDirectory:!0,initializeGit:!0,createInitialCommit:_,activate:!0}).then(async f=>{v(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{v(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let $=e.querySelector("#emptyUserPrefForm"),m=e.querySelector("#emptyPrefAdapter"),B=e.querySelector("#emptyPrefModelHost"),R=bt(B,{transport:n,boardState:t,adapterName:m.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});m.onchange=()=>{R.setState({adapterName:m.value})},$.onsubmit=S=>{S.preventDefault();let F=m.value,O=R.getValue();n.updateUserConfig({defaultAdapter:F,defaultModel:O}).then(async()=>{v("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(q=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${q.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function Ta(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",d=null,c=[],g=null,u=null,y=[],$=()=>{for(let O of y)O.destroy();y=[]},m=()=>{$(),Ie("repoManagerModal")};Ae({id:"repoManagerModal",onClose:m}),document.getElementById("closeRepoManagerBtn").onclick=m,i.onclick=()=>{r="repos",R()},o.onclick=()=>{r="user",R()};async function B(O){d=O;try{let q=await e.listRepositories();c=q.repositories||[],g=q.activeRepositoryId||null,u=q.userConfig||O?.userConfig||null}catch{c=O?.repositories||[],g=O?.activeRepositoryId||null,u=O?.userConfig||null}R()}function R(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?S():F()}function S(){$();let O=d?.adapters||[],q=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(f=>{let k=!!(g&&f.id===g),x=f.configuredDefaultAdapter||"",p=[`<option value=""${x?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...O.map(N=>{let z=N.displayName||N.name;return`<option value="${s(N.name)}"${x.toLowerCase()===N.name.toLowerCase()?" selected":""}>${s(z)}\uFF08${N.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),I=!!(f.configuredDefaultAdapter||f.configuredDefaultModel),M=f.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",W=f.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${k?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(f.name)}</strong>
                <span class="tag">${s(f.baseBranch||"main")}</span>
                ${ka(f.vcsKind)}
                ${wa(f)}
                ${I?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(M)} / ${s(W)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${k?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${f.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${f.loadError?`<span class="tag tag-warn" title="${s(f.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${f.activeTaskCount} \xB7 \u8FD0\u884C ${f.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(f.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(f.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(f.id)}">${p}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(f.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(f.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${I?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(f.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(M)}</code> / <code>${s(W)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(f.id)}" ${f.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(f.id)}" ${f.requireParentAuditRound!==!1?"checked":""} />
                <span>\u7236\u5355\u6536\u5C3E\u524D\u542F\u7528\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u987B\u6D3E\u72EC\u7ACB\u5B50\u4EE3\u7406\u5FAA\u73AF\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u3001\u6E05\u7406\u6280\u672F\u503A\u4E0E\u7A0B\u5E8F\u8FB9\u754C\u76F4\u5230\u5171\u8BC6\uFF0C\u9ED8\u8BA4\u5F00\u542F\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${s(f.id)}">
                    <option value="Agent"${(f.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${f.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${f.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${s(f.id)}">
                    <option value="EnforceWhenDeclared"${(f.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${f.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${f.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${f.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${s(f.id)}">
                    <option value="Auto"${(f.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${f.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${f.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(f.id)}" ${f.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(f.id)}" value="${s((f.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(f.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${k?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(f.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(f.id)}" data-mgr-name="${s(f.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${c.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${q}</div>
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
    `;for(let f of c){let k=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(f.id)}"]`),x=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(f.id)}"]`),p=a.querySelector(`[data-mgr-save-model="${CSS.escape(f.id)}"]`),I=a.querySelector(`[data-mgr-reset-model="${CSS.escape(f.id)}"]`);if(!k||!x||!p)continue;let M=bt(x,{transport:e,boardState:d,adapterName:k.value||"auto",value:f.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(M),k.onchange=()=>{M.setState({adapterName:k.value||"auto"})},p.onclick=()=>{p.disabled=!0,p.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(f.id,{defaultAdapter:k.value,defaultModel:M.getValue()}).then(async W=>{c=W.repositories||c;let N=W.syncedTaskCount??0,z=N>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${N} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u5DF2\u4FDD\u5B58\u300C${W.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${z}`),await t.onUserConfigUpdated(),S()}).catch(W=>{v(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${W.message}`)}).finally(()=>{p.disabled=!1,p.textContent="\u4FDD\u5B58\u6A21\u578B"})},I&&(I.onclick=()=>{I.disabled=!0,e.updateRepositorySettings(f.id,{defaultAdapter:"",defaultModel:""}).then(async W=>{c=W.repositories||c;let N=W.syncedTaskCount??0,z=N>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${N} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u5DF2\u6062\u590D\u300C${W.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${z}`),await t.onUserConfigUpdated(),S()}).catch(W=>{v(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${W.message}`)}).finally(()=>{I.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(f=>{f.onchange=()=>{let k=f.dataset.mgrWtToggle||"";if(!k)return;let x=f.checked;f.disabled=!0,e.updateRepositorySettings(k,{requireWalkthrough:x}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${x?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!x,v(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(f=>{f.onchange=()=>{let k=f.dataset.mgrAuditToggle||"";if(!k)return;let x=f.checked;f.disabled=!0,e.updateRepositorySettings(k,{requireParentAuditRound:x}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${x?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!x,v(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(f=>{let k=f.dataset.mgrReviewPolicy||"",x=f.value;f.dataset.prev=x,f.onchange=()=>{if(!k)return;let p=f.value,I=f.dataset.prev||"Agent";f.disabled=!0,e.updateRepositorySettings(k,{reviewPolicy:p}).then(async M=>{c=M.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${M.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(M=>{f.value=I,v(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${M.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(f=>{let k=f.dataset.mgrScopeMode||"",x=f.value;f.dataset.prev=x,f.onchange=()=>{if(!k)return;let p=f.value,I=f.dataset.prev||"EnforceWhenDeclared";f.disabled=!0,e.updateRepositorySettings(k,{scopeEnforcement:p}).then(async M=>{c=M.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${M.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(M=>{f.value=I,v(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${M.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(f=>{let k=f.dataset.mgrIsolationMode||"",x=f.value;f.dataset.prev=x,f.onchange=()=>{if(!k)return;let p=f.value,I=f.dataset.prev||"Auto";f.disabled=!0,e.updateRepositorySettings(k,{workspaceIsolationMode:p}).then(async M=>{c=M.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${M.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated(),await B(d)}).catch(M=>{f.value=I,v(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${M.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(f=>{f.onchange=()=>{let k=f.dataset.mgrSelfExpand||"";if(!k)return;let x=f.checked;f.disabled=!0,e.updateRepositorySettings(k,{allowAgentSelfExpandScope:x}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u300C${p.repository.name}\u300D${x?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!x,v(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(f=>{let k=f.dataset.mgrSaveScopes||"",x=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(k)}"]`),p=()=>{if(!k||!x)return;let I=Uo(x.value);f.disabled=!0,f.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(k,{defaultAllowedScopes:I}).then(async M=>{c=M.repositories||c;let W=M.repository.defaultAllowedScopes||[];x.value=W.join(", "),v(W.length>0?`\u5DF2\u4FDD\u5B58\u300C${M.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${W.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${M.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(M=>{v(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${M.message}`)}).finally(()=>{f.disabled=!1,f.textContent="\u4FDD\u5B58\u8303\u56F4"})};f.onclick=p,x&&(x.onkeydown=I=>{I.key==="Enter"&&(I.preventDefault(),p())})}),a.querySelectorAll("[data-mgr-switch]").forEach(f=>{f.onclick=()=>{let k=f.dataset.mgrSwitch||"";k&&(f.disabled=!0,e.switchRepository(k).then(async x=>{v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${x.repository.name}`),m(),await t.onRepositoryChanged()}).catch(x=>{v(`\u5207\u6362\u5931\u8D25\uFF1A${x.message}`),f.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(f=>{f.onclick=()=>{let k=f.dataset.mgrRemove||"",x=f.dataset.mgrName||k;k&&(async()=>{if(await _e(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${x}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(k,!1),v(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${x}`),await t.onRepositoryChanged(),await B(d)}catch(I){let M=I.message;if(M.includes("force=true")){if(!await _e(`${M}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(k,!0),v(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${x}`),await t.onRepositoryChanged(),await B(d)}else v(`\u79FB\u9664\u5931\u8D25\uFF1A${M}`)}})()}});let J=a.querySelector("#mgrRepoPath");Cn(J,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#mgrAddRepoForm");_.onsubmit=f=>{f.preventDefault();let k=a.querySelector("#mgrAddRepoSubmitBtn"),x=a.querySelector("#mgrRepoPath").value.trim(),p=a.querySelector("#mgrRepoName").value.trim(),I=a.querySelector("#mgrRepoBranch").value.trim(),M=a.querySelector("#mgrVcsKind")?.value||"Auto",W=a.querySelector("#mgrIsolationMode")?.value||"Auto",N=a.querySelector("#mgrCreateDir").checked,z=a.querySelector("#mgrInitGit").checked||N&&(M==="Auto"||M==="Git"),D=a.querySelector("#mgrInitCommit").checked;x&&(k.disabled=!0,k.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:x,name:p||void 0,baseBranch:I||void 0,vcsKind:M,workspaceIsolationMode:W,createDirectory:N,initializeGit:z,createInitialCommit:D,activate:!0}).then(async A=>{v(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${A.repository.name}`),m(),await t.onRepositoryChanged()}).catch(A=>{v(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${A.message}`)}).finally(()=>{k.disabled=!1,k.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function F(){$();let O=u,q=d?.adapters||[],J=O?.defaultAdapter||"auto",_=O?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"",f=[`<option value="auto"${J==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${_?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(_)}\uFF09`:""}</option>`,...q.map(z=>{let D=z.displayName||z.name;return`<option value="${s(z.name)}"${J===z.name?" selected":""}>${s(D)}\uFF08${z.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),k=z=>[`<option value=""${!z||z==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${_?`\uFF08${s(_)}\uFF09`:""}</option>`,...q.map(D=>{let A=D.displayName||D.name;return`<option value="${s(D.name)}"${z.toLowerCase()===D.name.toLowerCase()?" selected":""}>${s(A)}\uFF08${D.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),x=rn.map(z=>{let A=O?.modelTiers?.[z.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${z.badgeClass}">${s(z.label.toUpperCase())}</span>
              <strong>${s(z.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(z.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${z.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${z.key}">${k(A)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${z.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(O?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(O?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${le("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${x}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${f}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(O?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(O?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${O?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(O?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(O?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let p=a.querySelector("#ucDefaultAdapter"),I=bt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:d,adapterName:p.value,value:O?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(I);let M={};for(let z of rn){let D=a.querySelector(`#ucTierAdapter_${z.key}`),A=a.querySelector(`#ucTierModelHost_${z.key}`),E=O?.modelTiers?.[z.key],w=D.value||p.value||"auto",l=bt(A,{transport:e,boardState:d,adapterName:w,value:E?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${z.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});y.push(l),M[z.key]={adapterSelect:D,modelSelector:l},D.onchange=()=>{let T=D.value||p.value||"auto",P=T==="auto"?O?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"":T,Q=d?.modelsByAdapter?.[P]||[],U=l.getValue(),Y=!U||Q.some(re=>re.modelId.toLowerCase()===U.toLowerCase());l.setState({adapterName:T,value:Y?U:Q[0]?.modelId||""})};let b=a.querySelector(`[data-clear-tier="${z.key}"]`);b&&(b.onclick=()=>{D.value="",l.setState({adapterName:p.value||"auto",value:""})})}p.onchange=()=>{I.setState({adapterName:p.value});for(let z of rn){let D=M[z.key];D.adapterSelect.value||D.modelSelector.setState({adapterName:p.value||"auto"})}};let W=a.querySelector("#ucDefaultWorktreeRoot");Cn(W,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let N=a.querySelector("#userConfigForm");N.onsubmit=z=>{z.preventDefault();let D=a.querySelector("#ucSaveBtn"),A=p.value,E=I.getValue(),w=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),l=a.querySelector("#ucServerHost").value.trim(),b=Number(a.querySelector("#ucServerPort").value)||18490,T=a.querySelector("#ucUpdateFeedUrl").value,P={pro:{adapterName:M.pro.adapterSelect.value,model:M.pro.modelSelector.getValue()},flash:{adapterName:M.flash.adapterSelect.value,model:M.flash.modelSelector.getValue()},lite:{adapterName:M.lite.adapterSelect.value,model:M.lite.modelSelector.getValue()}};D.disabled=!0,e.updateUserConfig({defaultAdapter:A,defaultModel:E,modelTiers:P,defaultWorktreeRoot:w,serverHost:l,serverPort:b,updateFeedUrl:T.trim()}).then(async Q=>{u=Q,d&&(d.userConfig=Q);let U=Q.syncedTaskCount??0,Y=U>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${U} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${Y}`),await t.onUserConfigUpdated(),F()}).catch(Q=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Q.message}`)}).finally(()=>{D.disabled=!1})}}return{open(O,q="repos"){r=q,Ce("repoManagerModal"),B(O)},close:m}}function Sa(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),g=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),y=document.getElementById("schCronWrap"),$=document.getElementById("schIntervalMinutes"),m=document.getElementById("schCronExpr"),B=document.getElementById("schCronPreset"),R=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),F=document.getElementById("schTitleTemplate"),O=document.getElementById("schDesc"),q=document.getElementById("schPriority"),J=document.getElementById("schMode"),_=document.getElementById("schWorkflowWrap"),f=document.getElementById("schWorkflowId"),k=document.getElementById("schWorkflowMeta"),x=document.getElementById("schWorkflowInputsHost"),p=document.getElementById("schAutoMerge"),I=document.getElementById("schTierShortcutHost"),M=document.getElementById("schAdapter"),W=document.getElementById("schModelSelectorHost"),N=document.getElementById("schPreset"),z=document.getElementById("schTagPicker"),D=document.getElementById("schEnabled"),A=document.getElementById("schPublish"),E=null,w=null,l=new Set,b=null,T=[],P=[],Q={},U=0,Y=()=>{let H=g.value==="Cron";u.classList.toggle("hidden",H),y.classList.toggle("hidden",!H)},re=async(H,G=!0)=>{let C=J.value==="Workflow";if(_.classList.toggle("hidden",!C),!C){k.textContent="",x.classList.add("hidden"),x.innerHTML="";return}let K=++U;Q=G?{...Q,...gt(x)}:{};let j=H!==void 0?H||"":f.value;j&&!Array.from(f.options).some(te=>te.value===j)&&(f.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(j)}">${s(j)}</option>`,f.value=j);try{T=await Rt(e,E?.activeRepositoryId)}catch{T=[]}if(K!==U)return;f.innerHTML=At(T,j),f.value=j;let X=T.find(te=>te.canonicalRef===j);if(k.textContent=X?[X.description,X.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!j){P=[],x.classList.add("hidden"),x.innerHTML="";return}x.classList.remove("hidden"),x.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{P=await Ht(e,j)}catch{P=[]}K===U&&(x.innerHTML=qt(P,Q,!1,"sch"))},fe=()=>{ln(I,E,{adapterName:M.value,model:b?.getValue()||""},{onSelectTier:(H,G)=>{if(M.value==="auto")V("auto",H);else if(G.isConfigured){let C=E?.adapters.find(K=>K.name.toLowerCase()===G.adapterName.toLowerCase());C&&(M.value=C.name),V(M.value,G.model)}else V(M.value,H),v(`${H.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);fe()},onOpenTierConfig:a})},V=(H,G)=>{if(!E)return;let C=H==="auto",K=C?Xe(E):H,j=E.modelsByAdapter?.[K]||[],X=G??(C?"flash":E.config.defaultModel||j[0]?.modelId||"pro");b?b.setState({boardState:E,adapterName:H,value:X,includeTierOptions:C}):b=bt(W,{transport:e,boardState:E,adapterName:H,value:X,allowEmpty:!1,includeTierOptions:C,allowCustom:!0,onChange:()=>fe()}),fe()},ae=(H,G,C)=>{if(!E)return;let K=Xe(E),j=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(K)}\uFF09</option>`,...E.adapters.map(ve=>`<option value="${s(ve.name)}">${s(ve.displayName||ve.name)} (${ve.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];H&&H!=="auto"&&!E.adapters.some(ve=>ve.name===H)&&j.push(`<option value="${s(H)}">${s(H)}</option>`),M.innerHTML=j.join("");let X=H||K;M.value=X,V(X,G);let te=[...new Set(["default",...E.config.verifyPresets||[],"skip"])];N.innerHTML=te.map(ve=>`<option value="${s(ve)}">${ve==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ve==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ve)}</option>`).join(""),N.value=C||"default";let ue=It(E.snapshot.tags||[]);if(ue.length===0){z.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}z.innerHTML=ue.map(({tag:ve,depth:Re})=>`
      <label class="picker-row" style="padding-left:${Re*14+4}px;">
        <input type="checkbox" data-sch-tag="${ve.id}" ${l.has(ve.id)?"checked":""} />
        <span class="color-dot" style="background:${s(ve.color)};"></span>
        <span class="picker-text">${s(ve.name)}</span>
      </label>
    `).join(""),z.querySelectorAll("[data-sch-tag]").forEach(ve=>{ve.onchange=()=>{let Re=Number(ve.dataset.schTag);ve.checked?l.add(Re):l.delete(Re)}})},me=()=>{w=null,l=new Set,d.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),g.value="Interval",$.value="60",m.value="0 9 * * *",B.value="",R.value="",S.value="0",q.value="50",J.value="AutoImplement",f.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value="",P=[],Q={},p.value=E?.config.autoMergeByDefault===!1?"false":"true",D.checked=!0,A.checked=!0,Y(),re("",!1),ae()},$e=H=>{if(w=H.id,l=new Set(H.tagIds||[]),d.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${H.id}\uFF1A${H.name}`,c.value=H.name,g.value=H.scheduleKind,$.value=String(H.intervalMinutes||60),m.value=H.cronExpression||"0 9 * * *",B.value="",R.value=H.precheckCommand||"",S.value=String(typeof H.precheckTimeoutSeconds=="number"&&H.precheckTimeoutSeconds>=0?H.precheckTimeoutSeconds:0),F.value=H.taskTitleTemplate,O.value=H.taskDescription||"",q.value=String(H.priority),!Array.from(J.options).some(C=>C.value===H.executionMode)&&H.executionMode){let C=document.createElement("option");C.value=H.executionMode,C.textContent=H.executionMode,C.hidden=!0,J.appendChild(C)}J.value=H.executionMode||"AutoImplement";let G=H.workflowId||"";f.innerHTML=G?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(G)}">${s(G)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value=G,p.value=H.autoMerge?"true":"false",D.checked=H.enabled,A.checked=H.publishImmediately,Q=H.workflowInputs?{...H.workflowInputs}:{},Y(),re(G,!0),ae(H.adapterName,H.model,H.verifyPreset)},ie=H=>{if(H.scheduleKind==="Cron")return`Cron: ${H.cronExpression||"-"}`;let G=H.intervalMinutes;return G%1440===0?`\u6BCF ${G/1440} \u5929`:G%60===0?`\u6BCF ${G/60} \u5C0F\u65F6`:`\u6BCF ${G} \u5206\u949F`},ce=H=>{let G=!!(H.precheckCommand&&H.precheckCommand.trim()),C=H.lastPrecheckOutcome&&H.lastPrecheckOutcome!=="None";if(!G&&!C&&(H.healthySkipCount||0)<=0)return"";let K=bn(H.lastPrecheckOutcome),j=H.precheckTimeoutSeconds>0?`${H.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",X=H.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(Oe(H.lastPrecheckAtUtc))}</span>`:"",te=G?`<div class="schedule-precheck-cmd" title="${s(H.precheckCommand)}">\u547D\u4EE4 (${j})\uFF1A${s(H.precheckCommand)}</div>`:"",ue=H.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(H.lastPrecheckSummary)}">${s(H.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${K.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${K.tagClass}">${s(K.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${H.healthySkipCount||0} \u6B21</span>
          </span>
          ${X}
        </div>
        ${te}
        ${ue}
      </div>
    `},oe=()=>{if(!E)return;let H=E.snapshot.scheduledTasks||[];if(H.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=H.map(C=>{let K=C.lastTaskStatus?nt[C.lastTaskStatus]||C.lastTaskStatus:"\u5DF2\u79FB\u9664",j=!!(C.lastTaskId&&C.lastTaskStatus&&!["Done","Cancelled"].includes(C.lastTaskStatus)),X=!!(C.precheckCommand&&C.precheckCommand.trim()),te=bn(C.lastPrecheckOutcome),ue=C.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${C.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${C.lastTaskId} [${s(K)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',ve=ce(C),Re=C.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(C.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${C.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${C.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${C.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${C.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Be=X||C.lastPrecheckOutcome&&C.lastPrecheckOutcome!=="None"?`<span class="tag ${te.tagClass}">${s(te.label)}</span>`:"",qe=X||(C.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${C.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${C.hasOverlapWarning||C.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(C.name)}</strong>
              <span class="tag ${C.enabled?"tag-hash":""}">${C.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ie(C))}</span>
              ${C.executionMode==="Workflow"||C.workflowId?`<span class="tag tag-wf">WF:${s(Lt(C.workflowId)||"Workflow")}</span>`:""}
              ${Be}
              ${!X&&j?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${C.id} \xB7 \u5EFA\u5355 ${C.triggerCount} \u6B21${qe}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(C.taskTitleTemplate)} \xB7 ${s(C.model)} \xB7 P${C.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${C.enabled?s(Oe(C.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${C.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(Oe(C.lastTriggeredAtUtc))}`:""}
          </div>
          ${ve}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ue}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${C.id}" data-next-enabled="${C.enabled?"false":"true"}">${C.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${C.id}">${X?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${C.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${C.id}">\u5220\u9664</button>
            </div>
          </div>
          ${Re}
        </div>
      `}).join("");let G=new Map(H.map(C=>[C.id,C]));o.querySelectorAll("[data-jump-sch-task]").forEach(C=>{C.onclick=()=>{Ie("scheduleModal"),n(Number(C.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(C=>{C.onclick=()=>{let K=Number(C.dataset.toggleSch),j=C.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(K,j),v(j?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(X){v(`\u5207\u6362\u5931\u8D25\uFF1A${X.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(C=>{C.onclick=()=>{let K=Number(C.dataset.triggerSch),j=C.textContent||"\u7ACB\u5373\u89E6\u53D1";C.disabled=!0,C.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let X=await e.triggerScheduleNow(K);v(X.message||(X.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(X){v(`\u89E6\u53D1\u5931\u8D25\uFF1A${X.message}`)}finally{C.disabled=!1,C.textContent=j}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(C=>{C.onclick=()=>{let K=Number(C.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(K),v("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(j){v(`\u6D88\u9664\u5931\u8D25\uFF1A${j.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(C=>{C.onclick=()=>{let K=G.get(Number(C.dataset.editSch));K&&$e(K)}}),o.querySelectorAll("[data-del-sch]").forEach(C=>{C.onclick=()=>{let K=Number(C.dataset.delSch);(async()=>{try{await e.deleteSchedule(K),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),w===K&&me(),await t()}catch(j){v(`\u5220\u9664\u5931\u8D25\uFF1A${j.message}`)}})()}})};g.onchange=Y,J.onchange=()=>{re(void 0,!0)},f.onchange=()=>{Q={},re(f.value,!1)},M.onchange=()=>{let H=M.value,G=b?.getValue()||"",C=H==="auto"?Xe(E):H,K=E?.modelsByAdapter?.[C]||[],j=H==="auto"||K.some(X=>X.modelId.toLowerCase()===G.toLowerCase());V(H,j?G:K[0]?.modelId||G)},B.onchange=()=>{B.value&&(m.value=B.value)};let he=()=>{b?.destroy(),b=null,Ie("scheduleModal")};return Ae({id:"scheduleModal",onClose:he}),document.getElementById("closeScheduleModalBtn").onclick=he,document.getElementById("resetScheduleFormBtn").onclick=()=>me(),r.addEventListener("submit",H=>{H.preventDefault(),(async()=>{try{if(J.value==="Workflow"&&!f.value){v("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let G;if(J.value==="Workflow"&&f.value){let te={...Q,...gt(x)};for(let ue of P)if(ue.required&&!(te[ue.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${ue.name}`);return}G=jt(te)}let C=R.value.trim(),K=Number(S.value),j=Number.isFinite(K)&&S.value.trim()!==""?Math.max(0,Math.round(K)):0,X={name:c.value.trim(),enabled:D.checked,scheduleKind:g.value,intervalMinutes:Number($.value)||60,cronExpression:g.value==="Cron"?m.value.trim():null,taskTitleTemplate:F.value.trim(),taskDescription:O.value.trim(),priority:Number(q.value)||50,executionMode:J.value,workflowId:J.value==="Workflow"?f.value:null,clearWorkflowId:w!==null&&J.value!=="Workflow",...J.value==="Workflow"&&G?{workflowInputs:G}:{},clearWorkflowInputs:w!==null&&(J.value!=="Workflow"||!G),autoMerge:p.value==="true",adapterName:M.value,model:b?.getValue()||"pro",verifyPreset:N.value,tagIds:[...l],publishImmediately:A.checked,precheckCommand:C||null,clearPrecheckCommand:w!==null&&!C,precheckTimeoutSeconds:j};w!==null?(await e.updateSchedule(w,X),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(X),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),me(),await t()}catch(G){v(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${G.message}`)}})()}),{open(H){E=H,me(),oe(),Ce("scheduleModal",{focusSelector:"#schName"})},refresh(H){E=H,i.classList.contains("hidden")||(b?.setState({boardState:H}),fe(),oe())}}}function qo(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u53EF\u76F4\u63A5\u542F\u52A8\u3002</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`\u8F93\u5165 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function Ma(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),c=document.getElementById("wfLocalLaunchForm"),g=document.getElementById("wfLocalLaunchWfId"),u=document.getElementById("wfLocalLaunchMeta"),y=document.getElementById("wfLocalLaunchInputsHost"),$=document.getElementById("wfLocalLaunchSubmitBtn"),m=document.getElementById("wfLocalRunList"),B=document.getElementById("wfLocalDetailHost"),R=[],S=null,F=null,O=new Map,q=new Map,J=new Map,_=new Map,f=[],k=[],x=0,p=(w,l)=>`${w}:${l?.run.currentExecutionId||l?.run.currentStepId||""}`,I=w=>{let l=`${w}:`;for(let b of[...O.keys()])(b===w||b.startsWith(l))&&O.delete(b);for(let b of[...q.keys()])(b===w||b.startsWith(l))&&q.delete(b)},M=w=>{let l=w.filter(T=>!T.isTerminal).length,b=w.filter(T=>T.waitingApproval||T.status==="WaitingApproval").length;t.onCountsChanged?.(l,b)},W=async w=>{let l=++x,b=w!==void 0?w:g.value;try{f=await Rt(e,null)}catch{f=[]}if(l!==x)return;let T=f.filter(Q=>(!Q.kind||Q.kind==="Workflow")&&!Q.hasCommandVerify);g.innerHTML=At(T,b,"\u2014 \u9009\u62E9\u53EF\u8F7B\u91CF\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41 \u2014"),g.value=b;let P=T.find(Q=>Q.canonicalRef===b);if(u.textContent=P?.description||"",!b){k=[],y.innerHTML="",y.classList.add("hidden");return}y.classList.remove("hidden"),y.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{k=await Ht(e,b)}catch{k=[]}l===x&&(y.innerHTML=qo(k))},N=()=>{let w=o.checked?R.filter(l=>!l.isTerminal):R;if(w.length===0){m.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"\u6682\u65E0\u8FDB\u884C\u4E2D\u7684\u8F7B\u91CF\u6D41\u7A0B\uFF08\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u4EC5\u770B\u6D3B\u8DC3\u201D\u67E5\u770B\u5386\u53F2\u8BB0\u5F55\uFF0C\u6216\u70B9\u51FB\u201C+ \u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B\u201D\uFF09\u3002":"\u6682\u65E0 session_local \u8F7B\u91CF\u6D41\u7A0B\u8BB0\u5F55\u3002\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u968F\u65F6\u542F\u52A8\u3002"}</div>`;return}m.innerHTML=w.map(l=>{let b=ms(l.status),T=S===l.runId,P=l.waitingApproval||l.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${T?"is-selected":""}${P?" is-approval-item":""}" data-local-run="${s(l.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(l.workflowName||Lt(l.workflowId))}</strong>
            <span class="tag ${b.cls}">${s(b.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(l.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">\u6B65\u6570 ${l.totalStepsExecuted}</span>
            ${l.currentStepId?`<span class="tag tag-plan">\u5F53\u524D: ${s(l.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Oe(l.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),m.querySelectorAll("[data-local-run]").forEach(l=>{l.onclick=()=>{let b=l.dataset.localRun;b&&D(b)}})},z=()=>{let w=document.getElementById("wfLocalApprovalNote");if(w&&S&&J.set(S,w.value),!F){B.dataset.wfLocalSig!=="__empty__"&&(B.dataset.wfLocalSig="__empty__",B.innerHTML='<div class="empty-col" style="padding:20px;">\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u8F7B\u91CF\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4EE5\u67E5\u770B\u6B65\u9AA4\u8FDB\u5EA6\u3001\u63D0\u793A\u8BCD\u6216\u6267\u884C\u4EBA\u5DE5\u5BA1\u6279\u3002</div>');return}let{run:l,executions:b,currentPrompt:T}=F,P=l.waitingApproval||l.status==="WaitingApproval",Q=p(l.runId,F),U=F.pendingApproval||O.get(Q)||null,Y=q.get(Q),re=_.get(l.workflowId),fe=ms(l.status),V=F.maxTotalSteps||re?.preview?.maxTotalSteps||50,ae=JSON.stringify({runId:l.runId,status:l.status,isTerminal:l.isTerminal,waitingApproval:P,currentStepId:l.currentStepId,currentExecutionId:l.currentExecutionId,totalStepsExecuted:l.totalStepsExecuted,maxSteps:V,lastError:l.lastError,outcomeSummary:l.outcomeSummary,execLen:b.length,lastExecStatus:b[b.length-1]?.status,lastExecEnded:b[b.length-1]?.endedAtUtc,loopDomains:l.loopDomainIterations,hasPreview:!!re?.preview?.nodes?.length,approvalStep:U?.stepId,approvalNonce:U?.approvalNonce||"",requireNoteOnReject:!!U?.requireNoteOnReject,approvalErr:Y,promptStep:T?.stepId,promptText:T?.fullPrompt||T?.prompt||""});if(B.dataset.wfLocalSig===ae)return;B.dataset.wfLocalSig=ae;let me="";if(P){let G=U?.approvalNonce||"",C=U?.prompt||T?.prompt||"\u5DE5\u4F5C\u6D41\u6682\u505C\u5728\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u9636\u6BB5\u8F93\u51FA\u540E\u6279\u51C6\u6216\u9A73\u56DE\u3002",K=J.get(l.runId)||"";me=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">\u26A0 \u4EBA\u5DE5\u5BA1\u6279\u5173\u5361 (${s(U?.stepId||l.currentStepId||"approval")})</span>
            ${U?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(C)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${U?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\uFF09...":"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\u6216\u9A73\u56DE\u539F\u56E0..."}">${s(K)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${G?"\u5BA1\u6279\u51ED\u8BC1 (approvalNonce) \u5DF2\u5C31\u7EEA":Y?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(Y)}`:"\u6B63\u5728\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u2026"}
            </span>
            <div class="action-bar">
              ${G?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${G?"":"disabled"}>\u2715 \u9A73\u56DE</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${G?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
            </div>
          </div>
        </div>
      `}let $e=new Map(b.map(G=>[G.stepId,G])),ie=re?.preview?.nodes?.length?re.preview.nodes.map(G=>({id:G.id,label:G.label||G.id,kind:G.kind})):b.reduce((G,C)=>(G.some(K=>K.id===C.stepId)||G.push({id:C.stepId,label:C.stepId,kind:C.stepKind}),G),[]),ce=ie.length>0?`<div class="wf-progress-strip">${ie.map((G,C)=>{let K=$e.get(G.id),j=l.currentStepId===G.id,X=K?.status||"Pending";j&&P?X="WaitingApproval":j&&l.status==="Running"&&(!K||K.status==="Pending")&&(X="Running");let te=fs(X),ue=K&&(K.globalAttempt>1||K.loopIteration>0)?`<span class="wf-step-iter">#${K.globalAttempt}${K.loopIteration>0?`/L${K.loopIteration}`:""}</span>`:"";return`
            ${C>0?'<span class="wf-step-arrow">\u2192</span>':""}
            <div class="wf-step-pill ${te.cls}${j?" is-current":""}">
              <span>${te.icon}</span>
              <span class="wf-step-name">${s(G.label)}</span>
              <span class="wf-step-kind">${s(G.kind)}</span>
              ${ue}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6B65\u9AA4\u8282\u70B9\u6570\u636E</div>',he=Object.entries(l.loopDomainIterations||{}).map(([G,C])=>`<span class="tag tag-wf">\u{1F501} ${s(G)}: ${C}</span>`).join(" "),H=b.slice(-15).reverse().map(G=>{let C=fs(G.status),K=G.error||G.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${C.cls}">${C.icon} ${s(G.stepId)}</span>
          <span class="tag">${s(G.stepKind)}</span>
          <span class="tag">${G.loopIteration>0?`\u5FAA\u73AF#${G.loopIteration}`:`\u7B2C${G.globalAttempt}\u6B21`}</span>
          ${G.verdict?`<span class="tag">\u7ED3\u8BBA:${s(G.verdict)}</span>`:""}
          ${G.nextStepId?`<span class="tag">\u2192 ${s(G.nextStepId)}</span>`:""}
          ${K?`<div class="wf-exec-note">${s(K)}</div>`:""}
        </div>
      `}).join("");if(B.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(l.workflowName||l.workflowId)}</strong>
            <span class="tag ${fe.cls}">${s(fe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="\u590D\u5236 Run ID">${s(l.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            \u6A21\u677F: <code>${s(l.workflowId)}</code> \xB7 \u6B65\u6570 ${l.totalStepsExecuted}/${V}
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
      ${me}

      <div class="section">
        <div class="section-head">
          <h3>\u6B65\u9AA4\u8FDB\u5EA6</h3>
          <div class="wf-loop-domains">${he||'<span class="text-faint">\u65E0\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
        </div>
        ${ce}
      </div>

      ${T&&!l.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>\u5F53\u524D\u6B65\u9AA4\u63D0\u793A\u8BCD (${s(T.stepId||"")})</h3>
            ${T.effectiveSessionMode?`<span class="tag">${s(T.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(T.fullPrompt||T.prompt||"\uFF08\u5F53\u524D\u6B65\u9AA4\u4E3A\u670D\u52A1\u7AEF\u81EA\u52A8\u6267\u884C\u6216\u7B49\u5F85\u4E2D\uFF09")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>\u6267\u884C\u5386\u53F2 (${b.length})</h3>
        </div>
        <div class="wf-exec-list">${H||'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55</div>'}</div>
      </div>
    `,document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{pt(l.runId,"\u5DF2\u590D\u5236 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{E(),t.onOpenLibrary?.(l.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await _e(`\u786E\u5B9A\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B ${l.runId} \u5417\uFF1F`,"\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B","\u786E\u8BA4\u53D6\u6D88",!0))try{await e.cancelSessionLocalWorkflow(l.runId,"\u7528\u6237\u5728\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u53D6\u6D88\u8FD0\u884C"),v(`\u5DF2\u53D6\u6D88 ${l.runId}`),await A(l.runId)}catch(C){v(`\u53D6\u6D88\u5931\u8D25\uFF1A${C.message}`)}})()}),P){let G=document.getElementById("wfLocalApprovalNote");G&&(G.oninput=()=>J.set(l.runId,G.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{I(l.runId),delete B.dataset.wfLocalSig,D(l.runId)});let C=async K=>{let j=F?.pendingApproval||O.get(p(l.runId,F)),X=j?.approvalNonce;if(!X){v("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)");return}let te=document.getElementById("wfLocalApprovalNote"),ue=te?.value.trim()||void 0;if(!K&&j?.requireNoteOnReject&&!ue){v("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),te?.focus();return}try{await e.resolveWorkflowApproval(l.runId,{approved:K,approvalNonce:X,note:ue}),J.delete(l.runId),I(l.runId),delete B.dataset.wfLocalSig,v(K?"\u5DF2\u6279\u51C6\u8F7B\u91CF\u6D41\u7A0B\u7EE7\u7EED\u6267\u884C":"\u5DF2\u9A73\u56DE\u8F7B\u91CF\u6D41\u7A0B\u5F53\u524D\u6B65\u9AA4"),await A(l.runId)}catch(ve){v(`\u5BA1\u6279\u5931\u8D25\uFF1A${ve.message}`),I(l.runId),delete B.dataset.wfLocalSig,await D(l.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{C(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{C(!1)})}},D=async w=>{S=w,N();try{let l=await e.getWorkflowRun(w);if(S!==w)return;F=l;let b=l.run.waitingApproval||l.run.status==="WaitingApproval",T=p(w,l);if(!b)I(w);else if(l.pendingApproval?.approvalNonce)O.set(T,l.pendingApproval),q.delete(T);else if(!O.get(T)?.approvalNonce)try{let P=await e.getWorkflowApproval(w);S===w&&(O.set(T,P),q.delete(T))}catch(P){q.set(T,P.message)}if(l.run.workflowId&&!_.has(l.run.workflowId))try{let P=await e.validateWorkflow(l.run.workflowId);_.set(l.run.workflowId,P)}catch{}S===w&&z()}catch(l){delete B.dataset.wfLocalSig,B.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u8FD0\u884C\u8BE6\u60C5\u5931\u8D25\uFF1A${s(l.message)}</div>`}},A=async w=>{try{R=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],M(R),N();let b=w||(S&&R.some(T=>T.runId===S)?S:null)||R.find(T=>!T.isTerminal)?.runId||R[0]?.runId||null;b?await D(b):(S=null,F=null,z())}catch(l){m.innerHTML=`<div class="banner banner-err">${s(l.message)}</div>`}},E=()=>{Ie("sessionLocalModal")};return Ae({id:"sessionLocalModal",onClose:E}),a.onclick=E,i.onclick=()=>{A()},o.onchange=N,r.onclick=()=>{let w=d.classList.contains("hidden");d.classList.toggle("hidden",!w),w&&W()},g.onchange=()=>{W(g.value)},c.addEventListener("submit",w=>{w.preventDefault(),(async()=>{let l=g.value;if(!l){v("\u8BF7\u9009\u62E9\u8981\u542F\u52A8\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let b=gt(y);for(let T of k)if(T.required&&!(b[T.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5FC5\u586B\u53C2\u6570\uFF1A${T.name}`);return}$.disabled=!0,$.textContent="\u542F\u52A8\u4E2D\u2026";try{let P=(await e.startSessionLocalWorkflow({workflowId:l,inputs:Object.keys(b).length>0?b:void 0})).run?.runId;d.classList.add("hidden"),v(P?`\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B ${P}`:"\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B"),await A(P)}catch(T){v(`\u542F\u52A8\u5931\u8D25\uFF1A${T.message}`)}finally{$.disabled=!1,$.textContent="\u542F\u52A8 wfl_* \u8FD0\u884C"}})()}),{async open(w){Ce("sessionLocalModal"),w?(d.classList.remove("hidden"),await W(w)):d.classList.add("hidden"),await A()},async refreshBadge(){try{let w=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});M(w.runs||[])}catch{}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await A()},close:E}}var jo=600,Vo=18e4,Zt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),_o=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function at(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Xn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function zo(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Xn(e)}/s`}function Ko(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Xn(e.downloadedBytes),i=e.totalBytes?` / ${Xn(e.totalBytes)}`:"",o=zo(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function xa(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,d=!1,c=!1,g=!1,u=null,y=!1,$=null,m=null,B=!1,R=null,S=null,F,O=!1,q=!1,J=(l,b)=>{if(!l)return!1;if(b!==null&&l.finishedAtUtc){let T=Date.parse(l.finishedAtUtc);if(Number.isFinite(T)&&T<b-5e3)return!1}return!0},_=()=>{Ie("updateModal")};Ae({id:"updateModal",onClose:_}),a.onclick=_;let f=(l,b)=>{B===l&&!b||(B=l,l&&R===null?R=Date.now():l||(R=null),t.onReconnectingChange(l,b))},k=()=>{F!==void 0&&(window.clearTimeout(F),F=void 0)},x=()=>{k(),F=window.setTimeout(()=>{M()},jo)},p=l=>{i=l,u=null,t.onStatusLoaded?.(l)},I=l=>{let b=m,T=J(l.lastResult,b)?l.lastResult:null,P=T?l:{...l,lastResult:null};if(k(),y=!1,$=null,m=null,S=null,f(!1),p(P),w(),T&&(T.rolledBack||!T.succeeded)){let U=T.message||(T.rolledBack?`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(T.fromVersion)}`:`\u66F4\u65B0\u672A\u6210\u529F\uFF08${at(T.fromVersion)} \u2192 ${at(T.toVersion)}\uFF09`);v(U,{isError:!0,durationMs:12e3});return}let Q=at(T?.toVersion||P.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),v(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${Q}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(P),v(`\u5DF2\u66F4\u65B0\u81F3 ${Q}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function M(){if(!O){O=!0;try{let l=await e.getUpdateStatus();if(y&&$&&l.bootId&&l.bootId!==$){I(l);return}if(p(l),l.state==="Switching"){y=!0,$||($=l.bootId),m===null&&(m=Date.now()),f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),w(),x();return}if(Zt.has(l.state)){w(),x();return}k();let b=y;y=!1,$=null,m=null,f(!1),w(),b&&l.state==="Failed"&&l.errorMessage&&v(`\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0})}catch{if(y||B||i?.state==="Switching"){if(B||f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(R?Date.now()-R:0)>=Vo){k(),y=!1,f(!1),S="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",w(),v(S,{isError:!0});return}w(),x()}else k()}finally{O=!1}}}function W(){k(),x()}async function N(){o=!0,u=null,xt("updateModal")&&w();try{let l=await e.getUpdateStatus();return p(l),Zt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$||($=l.bootId),m===null&&(m=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),W()),l}catch(l){return u=l.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,xt("updateModal")&&w()}}async function z(){if(!(r||y||B)){r=!0,S=null,u=null,w();try{let l=await e.checkForUpdates();p(l),l.state==="Failed"&&l.errorMessage?v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?v(`\u53D1\u73B0\u65B0\u7248\u672C ${at(l.lastCheck.latestVersion)}`):v("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(l){let b=l.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=b,v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${b}`,{isError:!0})}finally{r=!1,w()}}}async function D(){if(!i||!i.lastCheck?.canApply||y||B)return;let l=i.activeMergeCount>0||i.activeTestCount>0;if(!(g&&l&&!await _e(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){$=i.bootId,y=!0,m=Date.now(),S=null,u=null,w();try{let b=await e.applyUpdate(g);if(p(b),b.bootId&&$&&b.bootId!==$){I(b);return}b.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Zt.has(b.state)?(w(),W()):(y=!1,$=null,m=null,w(),b.state==="Failed"&&b.errorMessage&&v(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${b.errorMessage}`,{isError:!0}))}catch(b){let T=b.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";y=!1,$=null,m=null,u=T,w(),v(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${T}`,{isError:!0})}}}async function A(){if(!d){d=!0,w();try{let l=await e.cancelUpdate();p(l),Zt.has(l.state)||(k(),y=!1,$=null,m=null,f(!1)),v("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(l){v(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{d=!1,w()}}}async function E(){if(!c){c=!0,w();try{let l=await e.dismissUpdateResult();p(l)}catch(l){v(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{c=!1,w()}}}function w(){if(!xt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let te=n.querySelector("#updateRetryLoadBtn");te&&(te.onclick=()=>{N()});return}let l=i,b=l.installMode==="ReleaseBundle",T=b?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',P=Ct(l.currentCommit),Q=r||B||Zt.has(l.state),U=B||Zt.has(l.state),Y=!B&&_o.has(l.state),re=b?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${Q?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(l.gitBranch||"\u672A\u77E5\u5206\u652F")}${l.gitUpstream?` \u2192 ${s(l.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,fe="";if(l.lastResult){let te=l.lastResult,ve=te.rolledBack||!te.succeeded?"banner-err":"banner-ok",Re=te.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(te.fromVersion)}`:te.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${at(te.fromVersion)} \u2192 ${at(te.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${at(te.fromVersion)} \u2192 ${at(te.toVersion)}\uFF09`;fe=`
        <div class="banner ${ve} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Re)}</strong></div>
            ${te.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(te.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(Oe(te.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let V=S||u||(l.state==="Failed"?l.errorMessage:null),ae=V?`<div class="banner banner-err">${s(V)}</div>`:"",me="";if(U){let te=Ko(l,B),ue=te.percent!==null?`${Math.max(2,Math.min(100,te.percent))}%`:"100%",ve=B||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Re=B||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Be=B||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${l.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";me=`
        <div class="${Re}">
          <div class="test-progress-head">
            <span><strong>${s(te.title)}</strong></span>
            <span class="test-progress-meta">${s(te.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ve}" style="width:${ue};"></span>
          </div>
          ${Be}
          ${Y?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let $e="",ie=l.lastCheck;if(ie&&!B&&l.state!=="Switching")if(!ie.hasUpdate)$e=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(at(ie.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(Oe(ie.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let te=[];ie.assetSizeBytes&&te.push(`<span class="tag">\u5305\u4F53\u79EF ${s(Xn(ie.assetSizeBytes))}</span>`),ie.latestCommit&&te.push(`<span class="tag mono">${s(Ct(ie.latestCommit))}</span>`),!b&&ie.behindCount>0&&te.push(`<span class="tag tag-hash">\u843D\u540E ${ie.behindCount} \u63D0\u4EA4</span>`),!b&&ie.aheadCount>0&&te.push(`<span class="tag tag-warn">\u9886\u5148 ${ie.aheadCount} \u63D0\u4EA4</span>`),!b&&ie.dirtyFileCount>0&&te.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${ie.dirtyFileCount} \u9879</span>`),ie.publishedAtUtc&&te.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(Oe(ie.publishedAtUtc))}</span>`);let ue=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${l.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${l.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",ve=ie.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(ie.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,Re=ie.canApply&&!U?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${g?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";$e=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(Oe(ie.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(at(ie.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(at(ie.latestVersion))}</strong>
              ${te.join("")}
            </div>
            ${ie.releaseNotes?`<pre class="update-notes-pre">${s(ie.releaseNotes)}</pre>`:""}
            ${ue}
            ${ve}
            ${Re}
          </div>
        `}else!ie&&!U&&($e=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let ce=!!(ie?.hasUpdate&&ie?.canApply&&!Q),oe=!!ie?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(at(l.currentVersion))}</span>
            ${P?`<span class="tag mono" title="${s(l.currentCommit)}">${s(P)}</span>`:""}
            ${T}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(Oe(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(l.installDirectory)}</div>`:""}
        ${re}
      </div>

      ${fe}
      ${ae}
      ${me}
      ${$e}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${Q?"disabled":""}>
          ${le("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${oe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ce?"":"disabled"}>
              ${le("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let he=n.querySelector("#updateEditFeedBtn");he&&(he.onclick=()=>{_(),t.onOpenUpdateFeedSettings()});let H=n.querySelector("#updateDismissResultBtn");H&&(H.onclick=()=>{E()});let G=n.querySelector("#updateCancelBtn");G&&(G.onclick=()=>{A()});let C=n.querySelector("#updateForceDuringMergeCb");C&&(C.onchange=()=>{g=C.checked});let K=n.querySelector("#updateCheckBtn");K&&(K.onclick=()=>{z()});let j=n.querySelector("#updateApplyBtn");j&&(j.onclick=()=>{D()});let X=n.querySelector("#updateCloseFootBtn");X&&(X.onclick=_)}return{open(){Ce("updateModal"),w(),N()},close:_,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(p(l),Zt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$=l.bootId,m===null&&(m=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),W()),!q&&l.lastResult){q=!0;let b=l.lastResult;b.rolledBack?v(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${at(b.fromVersion)}${b.message?`\uFF1A${b.message}`:""}`,{isError:!0,durationMs:12e3}):b.succeeded?v(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${at(b.toVersion)}`,{durationMs:6e3}):v(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${b.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var Go=600,Ia=6e4;function Qo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),d=i%24;return d>0?`${r} \u5929 ${d} \u5C0F\u65F6`:`${r} \u5929`}function Pa(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,d=null,c="normal",g=null,u=null,y=null,$,m=!1,B=()=>{Ie("systemModal")};Ae({id:"systemModal",onClose:B}),a.onclick=B;let R=()=>{$!==void 0&&(window.clearTimeout($),$=void 0)},S=(p,I)=>{c=p,t.onLifecycleModeChange(p,I)},F=()=>{R(),$=window.setTimeout(()=>{O()},Go)};async function O(){if(!(m||c!=="restarting")){m=!0;try{let p=await e.getSystemStatus();if(g&&p.bootId&&p.bootId!==g){R(),i=p,r=null,y=null,g=null,u=null,d=null,S("normal"),e.resumeAutoSync(),xt("systemModal")&&x(),v(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=Ia){R(),y="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",S("normal"),xt("systemModal")&&x(),v(y,{isError:!0});return}F()}catch{if((u?Date.now()-u:0)>=Ia){R(),y="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",S("normal"),xt("systemModal")&&x(),v(y,{isError:!0});return}F()}finally{m=!1}}}async function q(){if(c!=="restarting"){o=!0,r=null,xt("systemModal")&&x();try{i=await e.getSystemStatus(),r=null,y=null,c==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(p){r=p.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,xt("systemModal")&&x()}}}function J(p){if(!p)return"";let I=[];return p.runningTaskCount>0&&I.push(`${p.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),p.activeMergeCount>0&&I.push(`${p.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),p.activeTestCount>0&&I.push(`${p.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),I.join("\u3001")}async function _(){if(d||c==="restarting")return;let p=J(i),I=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await _e(I,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){d="restart",r=null,y=null,g=i?.bootId||null,x();try{let W=await e.restartSystem();!g&&W.bootId&&(g=W.bootId),d=null,u=Date.now(),S("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),x(),F()}catch(W){d=null;let N=W.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=N,x(),v(`\u91CD\u542F\u5931\u8D25\uFF1A${N}`,{isError:!0})}}}async function f(){if(d||c==="restarting")return;let p=J(i),I=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await _e(I,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){d="shutdown",r=null,y=null,x();try{await e.shutdownSystem(),d=null,R(),e.stopAutoSync(),S("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),x(),v("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(W){d=null;let N=W.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=N,x(),v(`\u5173\u95ED\u5931\u8D25\uFF1A${N}`,{isError:!0})}}}async function k(){if(!o){o=!0,r=null,x();try{let p=await e.getSystemStatus();i=p,S("normal"),e.resumeAutoSync(),v(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted()}catch(p){r=p.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",v("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,xt("systemModal")&&x()}}}function x(){let p=i,I=c==="restarting",M=c==="stopped",W=!!p?.isUpdating,N=I||M||W||d!==null,z=p?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(at(p.version))}</span>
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
              <span title="\u542F\u52A8\u4E8E ${s(Oe(p.startedAtUtc))}">${s(Qo(p.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",D="";if(I)D=`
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
      `;else if(M)D=`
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
      `;else if(W)D=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let P=J(p);P&&(D=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(P)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let A=y||r,E=A?`<div class="banner banner-err">${s(A)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${z}
        ${D}
        ${E}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${le("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${N?"disabled":""}>
              ${le("refresh",13)}<span>${d==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${le("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${N?"disabled":""}>
              ${le("power",13)}<span>${d==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${M?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||I?"disabled":""}>
              ${le("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let w=n.querySelector("#systemRestartBtn");w&&(w.onclick=()=>{_()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{f()});let b=n.querySelector("#systemRefreshBtn");b&&(b.onclick=()=>{q()});let T=n.querySelector("#systemReconnectBtn");T&&(T.onclick=()=>{k()})}return{open(){Ce("systemModal"),x(),c!=="restarting"&&c!=="stopped"&&q()},reconnect(){return k()},getMode(){return c}}}var Xt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Ea(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Ba(e,t={}){let n=Ea(t.initialColor||Xt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${le("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${Xt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),d=(c,g)=>{n=Ea(c,n),a.value=n,o.value=n,i.style.background=n;for(let u of r)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);g&&t.onChange?.(n)};a.addEventListener("input",()=>{d(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&d(c,!0)}),o.addEventListener("blur",()=>{d(o.value,!0)});for(let c of r)c.onclick=()=>{d(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>d(c,!1)}}function Ca(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),d=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),g=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),y=document.getElementById("tagDefaultPreset"),$=document.getElementById("tagDefaultWalkthrough"),m=document.getElementById("tagDefaultWorkflowId"),B=document.getElementById("tagWorkflowMeta"),R=document.getElementById("tagWorkflowInputsHost"),S=document.getElementById("tagPromptHint"),F=document.getElementById("tagSortOrder"),O=document.getElementById("tagDeletePolicy"),q=Ba(c,{initialColor:Xt[0]}),J=null,_=null,f=null,k=[],x=[],p={},I=0,M=async(E=!0,w)=>{let l=++I;p=E?{...p,...gt(R)}:{};let b=w!==void 0?w||"":m.value;b&&!Array.from(m.options).some(P=>P.value===b)&&(m.innerHTML=`<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option><option value="${s(b)}">${s(b)}</option>`,m.value=b);try{k=await Rt(e,J?.activeRepositoryId)}catch{k=[]}if(l!==I)return;m.innerHTML=At(k,b,"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09"),m.value=b;let T=k.find(P=>P.canonicalRef===b);if(B.textContent=T?[T.description,T.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!b){x=[],R.classList.add("hidden"),R.innerHTML="";return}R.classList.remove("hidden"),R.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{x=await Ht(e,b)}catch{x=[]}l===I&&(R.innerHTML=qt(x,p,!1,"tag"))},W=(E,w="")=>{if(!J)return;let l=It(J.snapshot.tags||[]);d.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...l.filter(P=>P.tag.id!==E).map(P=>`<option value="${P.tag.id}">${"\u3000".repeat(P.depth)}${s(P.tag.name)}</option>`)].join("");let b=Xe(J);f?f.setState({boardState:J,adapterName:b,value:w,includeTierOptions:!0}):f=bt(u,{transport:e,boardState:J,adapterName:b,value:w,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let T=[...new Set(["default",...J.config.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...T.map(P=>`<option value="${s(P)}">${P==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":P==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(P)}</option>`)].join("")},N=(E=null)=>{_=null,o.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),q.setValue(Xt[0]),F.value="0",$.value="",p={},m.innerHTML='<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',m.value="",W(null,""),d.value=E?String(E):"",M(!1,"")},z=E=>{_=E.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,W(E.id,E.defaultModel||""),r.value=E.name,d.value=E.parentId?String(E.parentId):"",q.setValue(E.color||Xt[0]),g.value=E.description||"",y.value=E.defaultVerifyPreset||"",$.value=E.defaultRequireWalkthrough===!0?"true":E.defaultRequireWalkthrough===!1?"false":"",p=E.defaultWorkflowInputs?{...E.defaultWorkflowInputs}:{},S.value=E.promptHint||"",F.value=String(E.sortOrder||0),M(!0,E.defaultWorkflowId||"")},D=()=>{if(!J)return;let E=It(J.snapshot.tags||[]);if(E.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=E.map(({tag:l,depth:b})=>`
      <div class="tag-tree-row" style="padding-left:${b*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(l.color)};"></span>
          <strong>${s(l.name)}</strong>
          ${l.defaultModel?`<span class="tag">${s(l.defaultModel)}</span>`:""}
          ${l.defaultVerifyPreset?`<span class="tag">${s(l.defaultVerifyPreset)}</span>`:""}
          ${l.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Lt(l.defaultWorkflowId))}</span>`:""}
          ${l.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':l.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${l.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${l.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${l.id}">\u5220</button>
        </div>
      </div>
    `).join("");let w=new Map((J.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>N(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let b=w.get(Number(l.dataset.editTag));b&&z(b)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let b=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(b,O.value),v("\u6807\u7B7E\u5DF2\u79FB\u9664"),_===b&&N(),await t()}catch(T){v(`\u5220\u9664\u5931\u8D25\uFF1A${T.message}`)}})()}})},A=()=>{f?.destroy(),f=null,Ie("tagModal")};return Ae({id:"tagModal",onClose:A}),document.getElementById("closeTagModalBtn").onclick=A,document.getElementById("resetTagFormBtn").onclick=()=>N(),m.onchange=()=>{p={},M(!1,m.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let E=await e.seedDefaultTags();v(E.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${E.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(E){v(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${E.message}`)}})()},i.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let w=d.value?Number(d.value):null,l={name:r.value.trim(),color:q.getValue()||Xt[0],description:g.value.trim(),sortOrder:Number(F.value)||0},b=f?.getValue()||"",T=m.value?jt({...p,...gt(R)}):void 0;_!==null?(w!==null?l.parentId=w:l.clearParentId=!0,b?l.defaultModel=b:l.clearDefaultModel=!0,y.value?l.defaultVerifyPreset=y.value:l.clearDefaultVerifyPreset=!0,$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,m.value?(l.defaultWorkflowId=m.value,T?l.defaultWorkflowInputs=T:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),S.value.trim()?l.promptHint=S.value.trim():l.clearPromptHint=!0,await e.updateTag(_,l),v("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(w!==null&&(l.parentId=w),b&&(l.defaultModel=b),y.value&&(l.defaultVerifyPreset=y.value),$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"&&(l.defaultRequireWalkthrough=!1),m.value&&(l.defaultWorkflowId=m.value,T&&(l.defaultWorkflowInputs=T)),S.value.trim()&&(l.promptHint=S.value.trim()),await e.createTag(l),v("\u6807\u7B7E\u5DF2\u521B\u5EFA")),N(),await t()}catch(w){v(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${w.message}`)}})()}),{open(E){J=E,N(),D(),Ce("tagModal",{focusSelector:"#tagName"})},refresh(E){J=E,n.classList.contains("hidden")||(f?.setState({boardState:E}),D())}}}function La(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),d=document.getElementById("inDesc"),c=document.getElementById("inPriority"),g=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),y=document.getElementById("taskWorkflowWrap"),$=document.getElementById("inWorkflowId"),m=document.getElementById("inWorkflowMeta"),B=document.getElementById("inWorkflowInputsHost"),R=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),F=document.getElementById("taskTierShortcutHost"),O=document.getElementById("inAdapter"),q=document.getElementById("inModelSelectorHost"),J=document.getElementById("inPreset"),_=document.getElementById("inRequireWalkthrough"),f=document.getElementById("publishFieldWrap"),k=document.getElementById("inPublish"),x=document.getElementById("tagPicker"),p=document.getElementById("depSearchInput"),I=document.getElementById("depShowDone"),M=document.getElementById("depSelectedChips"),W=document.getElementById("depPicker"),N=document.getElementById("submitTaskBtn"),z=document.getElementById("taskAddImgBtn"),D=document.getElementById("taskAddFileBtn"),A=document.getElementById("taskAttImageInput"),E=document.getElementById("taskAttFileInput"),w=document.getElementById("taskAttDropZone"),l=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),T=null,P=null,Q=new Set,U=new Set,Y=[],re=new Set,fe=0,V=!1,ae=!1,me=!1,$e=!1,ie=!1,ce=null,oe=!0,he="",H=null,G=[],C=[],K={},j=0;_.onchange=()=>{me=!0};let X=()=>!!P?.workflowRunId,te=async(pe=!0,ee)=>{let ke=g.value==="Workflow",xe=X();if(u.classList.toggle("hidden",!xe),g.disabled=xe,$.disabled=xe,y.classList.toggle("hidden",!ke),!ke){m.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let Fe=++j;K=pe?{...K,...gt(B)}:{};let We=ee!==void 0?ee||"":$.value||P?.workflowId||"";We&&!Array.from($.options).some(we=>we.value===We)&&($.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(We)}">${s(We)}</option>`,$.value=We);try{G=await Rt(e,T?.activeRepositoryId)}catch{G=[]}if(Fe!==j)return;$.innerHTML=At(G,We),$.value=We;let ye=G.find(we=>we.canonicalRef===We);if(m.textContent=ye?[ye.description,ye.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):We?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!We){C=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{C=await Ht(e,We)}catch{C=[]}Fe===j&&(B.innerHTML=qt(C,K,xe,"task"))},ue=()=>{ln(F,T,{adapterName:O.value,model:ce||H?.getValue()||""},{onSelectTier:(ee,ke)=>{if(V=!0,oe=!1,ce=ee,ke.isConfigured){if(T?.adapters?.some(xe=>xe.name.toLowerCase()===ke.adapterName.toLowerCase())){let xe=T.adapters.find(Fe=>Fe.name.toLowerCase()===ke.adapterName.toLowerCase()).name;O.value=xe}Ke(O.value,ke.model)}else Ke(O.value,ee),v(`${ee.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);ue()},onOpenTierConfig:n?()=>{n()}:void 0});let pe=F.querySelector(".tier-shortcut-bar");if(pe&&T){let ee=Xe(T),ke=T.config?.defaultModel||"pro",xe=document.createElement("button");xe.type="button",xe.className=`btn btn-xs${oe?" btn-primary":""}`,xe.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${ee} / ${ke}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,xe.textContent=oe?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",xe.onclick=()=>{V=!0,oe=!0,ce=null,O.value=ee,Ke(ee,ke)},pe.appendChild(xe)}},ve=()=>JSON.stringify({title:r.value,desc:d.value,priority:c.value,mode:g.value,workflowId:$.value,workflowInputs:g.value==="Workflow"?{...K,...gt(B)}:{},autoMerge:R.value,parent:S.value,adapter:O.value,model:H?.getValue()||"",preset:J.value,walkthrough:_.checked,publish:k.checked,deps:[...Q].sort((pe,ee)=>pe-ee),tags:[...U].sort((pe,ee)=>pe-ee),attIds:Y.map(pe=>pe.id)}),Re=()=>a.classList.contains("hidden")?!1:fe>0||re.size>0?!0:ve()!==he,Be=()=>{l.classList.toggle("hidden",Y.length>0||fe>0);let pe=fe>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${fe} \u4E2A\u9644\u4EF6...</span>`:"";b.innerHTML=On(Y,e)+pe,cn(b,Y,e,{onRemovePending:async ee=>{Y=Y.filter(ke=>ke.id!==ee.id),Be(),re.has(ee.id)&&(re.delete(ee.id),await e.deleteAttachment(ee.id).catch(()=>{}))}})},qe=async pe=>{if(pe.length!==0){fe+=pe.length,Be();try{let ee=await Sn(pe,e,{maxCount:50,currentCount:Y.length});for(let ke of ee)Y.push(ke),re.add(ke.id);ee.length>0&&v(`\u5DF2\u6DFB\u52A0 ${ee.length} \u4E2A\u9644\u4EF6`)}catch(ee){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${ee.message}`)}finally{fe=Math.max(0,fe-pe.length),Be()}}};z.onclick=()=>{A.value="",A.click()},D.onclick=()=>{E.value="",E.click()},A.onchange=()=>{let pe=A.files?Array.from(A.files):[];pe.length>0&&qe(pe)},E.onchange=()=>{let pe=E.files?Array.from(E.files):[];pe.length>0&&qe(pe)},Vt(w,pe=>{qe(pe)}),Vt(d,pe=>{qe(pe)}),d.addEventListener("paste",pe=>{let ee=dn(pe.clipboardData);ee.length>0&&(pe.preventDefault(),qe(ee))});let Ke=(pe,ee)=>{if(!T)return;let ke=T.modelsByAdapter?.[pe]||[],xe=ee||ke[0]?.modelId||"";H?H.setState({boardState:T,adapterName:pe,value:xe}):H=bt(q,{transport:e,boardState:T,adapterName:pe,value:xe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{V=!0,oe=!1,ce=null,ue()}}),ue()},vt=()=>{if(!T)return;let pe=It(T.snapshot.tags||[]);if(pe.length===0){x.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}x.innerHTML=pe.map(({tag:ee,depth:ke})=>{let xe=U.has(ee.id)?"checked":"",Fe=[ee.defaultModel?`\u6A21\u578B:${ee.defaultModel}`:"",ee.defaultVerifyPreset?`\u9A8C\u8BC1:${ee.defaultVerifyPreset}`:"",ee.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${ee.defaultWorkflowId}`:"",ee.defaultRequireWalkthrough===!0?"\u9700WT":ee.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ke*14+4}px;">
          <input type="checkbox" value="${ee.id}" ${xe} />
          <span class="color-dot" style="background:${s(ee.color)};"></span>
          <span>${s(ee.name)}</span>
          ${Fe?`<span class="task-id">(${s(Fe)})</span>`:""}
        </label>
      `}).join(""),x.querySelectorAll('input[type="checkbox"]').forEach(ee=>{ee.onchange=()=>{let ke=Number(ee.value);ee.checked?U.add(ke):U.delete(ke),!P&&T&&wt(T.snapshot.tags)}})},wt=pe=>{let ee=new Map(pe.map(ye=>[ye.id,ye])),ke=null,xe=null,Fe=null,Ue=null,We=null;for(let ye of U){let we=ye,Le=new Set;for(;we&&!Le.has(we);){Le.add(we);let Se=ee.get(we);if(!Se)break;!ke&&Se.defaultModel&&(ke=Se.defaultModel),!xe&&Se.defaultVerifyPreset&&(xe=Se.defaultVerifyPreset),!Ue&&Se.defaultWorkflowId?(Ue=Se.defaultWorkflowId,Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(We={...Se.defaultWorkflowInputs})):!We&&Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(We={...Se.defaultWorkflowInputs}),Fe===null&&typeof Se.defaultRequireWalkthrough=="boolean"&&(Fe=Se.defaultRequireWalkthrough),we=Se.parentId}}if(!V&&ke){let ye=$n(ke);if(ye&&T){oe=!1,ce=ye;let we=wn(T,ye);if(we.isConfigured){let Le=T.adapters.find(Se=>Se.name.toLowerCase()===we.adapterName.toLowerCase());Le&&(O.value=Le.name),Ke(O.value,we.model)}else Ke(O.value,ke)}else oe=!1,ce=null,Ke(O.value,ke)}else if(!V&&!ke&&T){oe=!0,ce=null;let ye=Xe(T);O.value=ye,Ke(ye,T.config?.defaultModel||"pro")}if(!ae&&xe&&(J.value=xe),!me){let ye=!!S.value;_.checked=ye?!1:Fe!==null?Fe:!!T?.config?.requireWalkthroughByDefault}!$e&&!ie&&(Ue?(g.value="Workflow",K=We?{...We}:{},te(!0,Ue)):g.value==="Workflow"&&(g.value="AutoImplement",$.value="",K={},te(!1,"")))},ge=()=>{if(!T)return;let pe=T.snapshot.tasks,ee=new Map((T.snapshot.tags||[]).map(ye=>[ye.id,ye])),ke=new Map(pe.map(ye=>[ye.id,ye])),xe=p.value.trim().toLowerCase(),Fe=I.checked,Ue=P?.id??-1;Q.size===0?M.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(M.innerHTML=[...Q].map(ye=>{let we=ke.get(ye),Le=we?`#${we.id} ${we.title}`:`#${ye}`;return`<span class="chip">#${ye} ${s(we?we.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${ye}" title="${s(Le)}">\xD7</button></span>`}).join(""),M.querySelectorAll("[data-remove-dep]").forEach(ye=>{ye.onclick=()=>{Q.delete(Number(ye.dataset.removeDep)),ge()}}));let We=pe.filter(ye=>!ye.isArchived&&ye.id!==Ue&&ye.status!=="Cancelled").filter(ye=>Fe||ye.status!=="Done"||Q.has(ye.id)).filter(ye=>{if(!xe)return!0;let we=xe.startsWith("#")?xe.slice(1):xe,Le=(ye.tagIds||[]).map(Se=>ee.get(Se)?.name||"").join(" ").toLowerCase();return String(ye.id).includes(we)||ye.title.toLowerCase().includes(xe)||(nt[ye.status]||ye.status).toLowerCase().includes(xe)||Le.includes(xe)}).sort((ye,we)=>{let Le=ye.status==="Done"?1:0,Se=we.status==="Done"?1:0;return Le!==Se?Le-Se:we.id-ye.id});W.innerHTML=We.length>0?We.slice(0,80).map(ye=>{let we=Q.has(ye.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${ye.id}" ${we} />
              <span class="status-badge st-${s(ye.status)}">${s(nt[ye.status]||ye.status)}</span>
              <span class="task-key task-key-sm">#${ye.id}</span>
              <span class="picker-text">${s(ye.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',W.querySelectorAll('input[type="checkbox"]').forEach(ye=>{ye.onchange=()=>{let we=Number(ye.value);ye.checked?Q.add(we):Q.delete(we),ge()}})};O.onchange=()=>{V=!0,oe=!1,ce=null;let pe=O.value,ee=H?.getValue()||"",ke=T?.modelsByAdapter?.[pe]||[],xe=ke.some(Fe=>Fe.modelId.toLowerCase()===ee.toLowerCase());Ke(pe,xe?ee:ke[0]?.modelId||ee)},J.onchange=()=>{ae=!0},g.onchange=()=>{$e=!0,te(!0)},$.onchange=()=>{ie=!0,K={},te(!1,$.value)},S.onchange=()=>{!P&&T&&wt(T.snapshot.tags)},p.oninput=ge,I.onchange=ge;let He=(pe,ee,ke,xe,Fe,Ue)=>{T=pe,O.innerHTML=pe.adapters.map(we=>`<option value="${s(we.name)}">${s(we.displayName||we.name)} (${we.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),O.value=xe;let We=[...new Set(["default",...pe.config.verifyPresets||[],"skip"])];J.innerHTML=We.map(we=>`<option value="${s(we)}">${we==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":we==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(we)}</option>`).join(""),J.value=We.includes(Ue)?Ue:"default";let ye=pe.snapshot.tasks.filter(we=>!we.isArchived&&we.id!==ee&&we.status!=="Cancelled");S.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...ye.map(we=>`<option value="${we.id}">#${we.id} [${s(nt[we.status]||we.status)}] ${s(we.title)}</option>`)].join(""),S.value=ke?String(ke):"",Ke(xe,Fe),p.value="",I.checked=!1,vt(),ge()},Je=(pe,ee=null,ke)=>{P=null,V=!1,ae=!1,me=!1,$e=!1,ie=!1,oe=!0,ce=null,Q=new Set,U=new Set,Y=[],re=new Set,fe=0,C=[],K={},i.textContent=ee?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${ee}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",N.textContent="\u521B\u5EFA\u5DE5\u5355",f.classList.remove("hidden"),o.reset(),c.value="50",g.value="AutoImplement",g.disabled=!1,$.disabled=!1,$.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value="",R.value=pe.config.autoMergeByDefault?"true":"false",_.checked=ee?!1:!!pe.config.requireWalkthroughByDefault,k.checked=!0,He(pe,null,ee,Xe(pe),pe.config.defaultModel||"pro","default"),te(!1,""),Be(),ke?.title&&(r.value=ke.title),ke?.description&&(d.value=ke.description),he=ve(),Ce("taskModal",{focusSelector:"#inTitle"})},Ge=(pe,ee,ke)=>{if(P=ee,V=!1,ae=!0,me=!0,$e=!0,ie=!!ee.workflowId,C=[],K=ee.workflowInputs?{...ee.workflowInputs}:{},oe=ee.modelSource==="default",ce=ee.modelSource?.startsWith("tier:")?$n(ee.modelSource.slice(5)):null,Q=new Set(ee.dependencyIds||[]),U=new Set(ee.tagIds||[]),Y=ke?[...ke]:[],re=new Set,fe=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${ee.id}`,N.textContent="\u4FDD\u5B58\u4FEE\u6539",f.classList.add("hidden"),r.value=ee.title,d.value=ee.description,c.value=String(ee.priority),!Array.from(g.options).some(Ue=>Ue.value===ee.executionMode)&&ee.executionMode){let Ue=document.createElement("option");Ue.value=ee.executionMode,Ue.textContent=ee.executionMode,Ue.hidden=!0,g.appendChild(Ue)}g.value=ee.executionMode||"AutoImplement";let Fe=ee.workflowId||"";if($.innerHTML=Fe?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Fe)}">${s(Fe)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value=Fe,R.value=ee.autoMerge?"true":"false",_.checked=!!ee.requireWalkthrough,He(pe,ee.id,ee.parentTaskId??null,ee.adapterName,ee.model,ee.verifyPreset),te(!0,Fe),Be(),he=ve(),Ce("taskModal",{focusSelector:"#inTitle"}),!ke){let Ue=ee.id;e.getTask(Ue).then(We=>{if(P?.id===Ue&&We.detail.attachments){let ye=Y.filter(we=>re.has(we.id));Y=[...We.detail.attachments,...ye],Be(),he=ve()}}).catch(()=>{})}},je=()=>{let pe=[...re];re.clear();for(let ee of pe)e.deleteAttachment(ee).catch(()=>{})},Ye=()=>{je(),H?.destroy(),H=null,Ie("taskModal"),P=null,Y=[]};return Ae({id:"taskModal",onClose:Ye,hasUnsavedChanges:Re,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Ye,document.getElementById("cancelTaskModalBtn").onclick=Ye,o.addEventListener("submit",pe=>{pe.preventDefault(),(async()=>{try{let ee=O.value,ke=H?.getValue()||"",xe=!!H?.isCustomValue(),Fe=!!H?.shouldSaveCustom();if(!ke){v("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(xe&&Fe&&await e.saveModel(ee,ke,ke,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),fe>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Ue=S.value,We=Ue?Number(Ue):void 0,ye=Y.map(yt=>yt.id),we=X();if(g.value==="Workflow"&&!$.value&&!we){v("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Le;if(!we&&g.value==="Workflow"&&$.value){let yt={...K,...gt(B)};for(let Gt of C)if(Gt.required&&!(yt[Gt.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${Gt.name}`);return}Le=jt(yt)}let Se={title:r.value.trim(),description:d.value.trim(),priority:Number(c.value),executionMode:g.value,autoMerge:R.value==="true",requireWalkthrough:_.checked,verifyPreset:J.value,dependencyIds:[...Q],tagIds:[...U],attachmentIds:ye};if(P)we?delete Se.executionMode:g.value==="Workflow"&&$.value?(Se.workflowId=$.value,Le?Se.workflowInputs=Le:P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)):(P.workflowId&&(Se.clearWorkflowId=!0),P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)),V&&(oe?Se.useDefaultModel=!0:ce?(Se.adapterName="auto",Se.model=ce):(Se.adapterName=ee,Se.model=ke)),We?Se.parentTaskId=We:Se.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(P.status)||delete Se.dependencyIds,await e.updateTask(P.id,Se),re.clear(),v(`\u5DE5\u5355 #${P.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{oe||(ce?(Se.adapterName="auto",Se.model=ce):V&&(Se.adapterName=ee,Se.model=ke)),We&&(Se.parentTaskId=We),g.value==="Workflow"&&$.value&&(Se.workflowId=$.value,Le&&(Se.workflowInputs=Le)),Se.publishImmediately=k.checked;let yt=await e.createTask(Se);re.clear(),v(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${yt.id}`)}Ye(),await t()}catch(ee){v(`\u64CD\u4F5C\u5931\u8D25\uFF1A${ee.message}`)}})()}),{openCreate:Je,openEdit:Ge,refresh:pe=>{T=pe,a.classList.contains("hidden")||(H?.setState({boardState:pe}),ue())},close:Ye}}function Aa(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),c="radar",g=null,u=null,y=null,$="",m="",B=!1,R="Tools/Testing/SmartTest.json",S=!1,F=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},O=()=>{if(F(),S&&!g&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?q():c==="slow"?J():_()},q=()=>{if(!g){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let I=g.latestProfile,M=g.activeDiagnostics||[],W=g.recentRuns||[],N=(g.flakyTests||[]).filter(P=>P.flakyTransitions>0).length,z=I?`${I.effectiveParallelism.toFixed(2)}x (${Math.round(I.parallelismEfficiencyRatio*100)}%)`:"-",D=I?Ve(I.wallDurationMs):"-",A=I?`${I.totalCases} \u9879\uFF08${I.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",E=M.length>0?M.map(P=>`
            <div class="prof-diag-card ${P.severity==="Error"?"prof-diag-err":P.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(P.code)}</span>
                <strong>${s(P.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(P.message)}</div>
              ${P.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(P.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',w=I&&I.stepProfiles.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${I.taskId} \xB7 ${s(I.runId)}\uFF09</span></div>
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
              ${I.stepProfiles.map(P=>`
                <tr class="${P.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(P.stepCommand)}">${P.isSerialBottleneck?"\u26A0 ":""}${s(P.shortLabel)}</td>
                  <td>${s(Ve(P.wallDurationMs))}</td>
                  <td>${P.cumulativeCaseDurationMs>0?s(Ve(P.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${P.allocatedCores} \u6838</td>
                  <td>${P.effectiveParallelism>0?`${P.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${P.totalCases>0?`${P.totalCases}${P.failedCases>0?` (${P.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",l=Math.max(1,...W.map(P=>P.wallDurationMs)),b=W.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${W.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${W.slice().reverse().map(P=>{let Q=Math.max(4,Math.round(P.wallDurationMs/l*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${P.taskId} \xB7 ${s(P.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${P.failedCases>0?"is-fail":""}" style="width:${Q}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(Ve(P.wallDurationMs))} \xB7 ${P.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(D)}</div>
          <div class="prof-kpi-sub">${s(A)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(z)}</div>
          <div class="prof-kpi-sub">${I?`\u914D\u989D ${I.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${M.length}</div>
          <div class="prof-kpi-sub">${g.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${N}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${E}</div>
      ${w}
      ${b}
    `;let T=document.getElementById("profCreateOptTaskBtn");T&&(T.onclick=()=>{let P=[];if(M.length>0){P.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let Q of M)P.push(`- [${Q.code}] ${Q.title}: ${Q.message}${Q.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${Q.suggestion}\uFF09`:""}`);P.push("")}if((g?.slowestSuites||[]).length>0){P.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let Q of(g?.slowestSuites||[]).slice(0,8))P.push(`- ${Q.suiteKey}: \u4E2D\u4F4D ${(Q.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${Q.sharePercent}% / ${Q.caseCount} \u7528\u4F8B\uFF09`)}p(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",P.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},J=()=>{let I=g?.slowestSuites||[],M=g?.latestProfile?.topSlowCases||[],W=g?.flakyTests||[],N=I.length>0?`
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
              ${I.map(A=>{let E=A.deltaVsBaselineMs?`${A.deltaVsBaselineMs>0?"+":""}${Ve(A.deltaVsBaselineMs)}`:"-",w=(A.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(A.suiteKey)}</td>
                    <td>${s(Ve(A.medianDurationMs))}</td>
                    <td>${s(Ve(A.latestDurationMs))}</td>
                    <td ${w}>${s(E)}</td>
                    <td>${A.caseCount}</td>
                    <td>${A.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',z=M.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${M.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${M.map(A=>`
                <tr>
                  <td class="mono">${s(A.suiteKey)}</td>
                  <td class="mono">${s(A.caseName)}</td>
                  <td>${s(Ve(A.durationMs))}</td>
                  <td>${s(A.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",D=W.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${W.map(A=>`
                <tr>
                  <td class="mono">${s(`${A.suiteKey}.${A.caseName}`)}</td>
                  <td><strong style="color:${A.flakyTransitions>0?"var(--warn)":"inherit"};">${A.flakyTransitions}</strong></td>
                  <td>${A.passCount} / ${A.failCount}</td>
                  <td class="text-muted">${s(A.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${N}
      ${z}
      ${D}
    `},_=()=>{let I=u?.configHealth||g?.configHealth,M=I?`${I.status}${I.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",W=u?.previewSteps||[],N=(y?.projectGraph?.length?y.projectGraph:u?.projectGraph)||[],z=y?JSON.stringify(y.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(M)}</strong>
          ${I?.preset?`<span class="tag">preset: ${s(I.preset)}</span>`:""}
          ${I?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${s(I?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${s(I?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${I?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${I.warnings.map(s).join("\uFF1B")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${B?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${W.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${W.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${W.map(T=>`
                <tr>
                  <td>${T.index}</td>
                  <td>${s(T.shortLabel)}</td>
                  <td class="mono">${T.parallelBatchId?s(T.parallelBatchId):"\u4E32\u884C"}${T.overrideMaxCpuCores?` \xB7 ${T.overrideMaxCpuCores}\u6838(off=${T.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(T.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${N.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${N.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${N.slice(0,20).map(T=>`
                <tr>
                  <td><strong>${s(T.name)}</strong></td>
                  <td>${T.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${s(T.directoryPrefix||T.relativePath)}</td>
                  <td class="mono">${T.coveredTestIds.length>0?s(T.coveredTestIds.join(", ")):"-"}</td>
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
            <input id="profWritePathInput" type="text" class="mono" value="${s(R)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${y.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${y.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(z)}</pre>
      `:""}
    `;let D=document.getElementById("profPresetSelect");D.value=$,D.onchange=()=>{$=D.value};let A=document.getElementById("profChangedPathsInput");A.onchange=()=>{m=A.value};let E=document.getElementById("profForceFullCb");E.onchange=()=>{B=E.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{k()},document.getElementById("profGenerateDraftBtn").onclick=()=>{x(!1)};let w=document.getElementById("profWritePathInput");w&&(w.onchange=()=>{R=w.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&z&&(l.onclick=()=>{navigator.clipboard.writeText(z).then(()=>v("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let b=document.getElementById("profWriteDraftBtn");b&&(b.onclick=()=>{(async()=>{let T=(w?.value||R).trim()||"Tools/Testing/SmartTest.json";await _e(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${T} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await x(!0,T)})()})},f=async()=>{S=!0,O();try{g=await e.getTestProfiler(15,15)}catch(I){v(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${I.message}`)}finally{S=!1,O()}},k=async()=>{try{let I=m.split(/[,;\n]/).map(M=>M.trim()).filter(Boolean);u=await e.previewSmartTest({preset:$||void 0,changedPaths:I.length>0?I:void 0,forceFull:B}),O()}catch(I){v(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${I.message}`)}},x=async(I,M)=>{try{y=await e.generateSmartTest({preset:$||void 0,writeFile:I,outputPath:M||R}),I?(v(y.writtenFilePath?`\u5DF2\u5199\u5165 ${y.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await k()):O()}catch(W){v(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${W.message}`)}},p=()=>{Ie("testProfilerModal")};return Ae({id:"testProfilerModal",onClose:p}),d.onclick=p,r.onclick=()=>{c==="smart"?k():f()},a.onclick=()=>{c="radar",O()},i.onclick=()=>{c="slow",O()},o.onclick=()=>{c="smart",O(),u||k()},{open:async()=>{c="radar",Ce("testProfilerModal"),await f()},close:p}}var Jo=`schemaVersion: 1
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
`;function Yo(e){switch(e){case"Repo":return{cls:"tag-wf",text:"\u4ED3\u5E93"};case"Global":return{cls:"tag-hash",text:"\u5168\u5C40"};case"Builtin":return{cls:"tag-plan",text:"\u5185\u7F6E"};default:return{cls:"",text:e}}}function Zo(e,t){let n=[];return e.length>0&&n.push(`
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
    `),n.join("")}function Xo(e){if(!e)return'<div class="empty-col" style="padding:18px;">\u6682\u65E0\u5C55\u5E73\u6B65\u9AA4\u56FE\uFF08\u8BF7\u5148\u4FEE\u590D YAML \u6821\u9A8C\u9519\u8BEF\u540E\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\uFF09\u3002</div>';let t=new Map;for(let o of e.edges||[]){let r=t.get(o.fromStepId)||[];r.push(o),t.set(o.fromStepId,r)}let n=(e.subflowDomains||[]).length>0?`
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
    `:"",i=(e.nodes||[]).map((o,r)=>{let d=t.get(o.id)||[],c=[];(o.isEntry||o.id===e.entryStepId)&&c.push('<span class="tag tag-hash">\u5165\u53E3</span>'),o.isTerminal&&c.push('<span class="tag tag-plan">\u7EC8\u7ED3</span>'),o.subflowDomainId&&c.push(`<span class="tag tag-wf" title="\u6240\u5C5E\u5B50\u6D41\u7A0B\u57DF">${s(o.subflowDomainId)}</span>`),o.workspace&&o.workspace!=="Inherit"&&c.push(`<span class="tag">ws:${s(o.workspace)}</span>`),o.session&&o.session!=="Reuse"&&c.push(`<span class="tag">sess:${s(o.session)}</span>`),o.verifyMode&&c.push(`<span class="tag ${o.verifyMode==="Command"?"tag-err":"tag-plan"}">verify:${s(o.verifyMode)}</span>`),o.deliverMode&&c.push(`<span class="tag tag-hash">deliver:${s(o.deliverMode)}</span>`),o.maxIterations&&c.push(`<span class="tag tag-warn">max:${o.maxIterations}</span>`);let g=d.length>0?d.map(u=>{let y=[u.kind,u.branchName?`[${u.branchName}]`:"",u.decisionRole?`(${u.decisionRole})`:""].filter(Boolean).join(" ");return`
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
        <div class="wf-lib-node-edges">${g}</div>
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
  `}function Ra(e,t={}){let n=document.getElementById("workflowLibraryModal"),a=document.getElementById("wfLibList"),i=document.getElementById("wfLibRootHint"),o=document.getElementById("wfLibLayerFilter"),r=document.getElementById("wfLibKindFilter"),d=document.getElementById("wfLibSearch"),c=document.getElementById("wfLibIncludeShadowed"),g=document.getElementById("wfLibRefreshBtn"),u=document.getElementById("wfLibNewBtn"),y=document.getElementById("closeWorkflowLibraryBtn"),$=document.getElementById("wfLibDetailTitle"),m=document.getElementById("wfLibDetailMeta"),B=document.getElementById("wfLibDetailActions"),R=document.getElementById("wfLibDetailDiag"),S=document.getElementById("wfLibPaneGraph"),F=document.getElementById("wfLibPaneMermaid"),O=document.getElementById("wfLibPaneYaml"),q=document.getElementById("wfLibMermaidCode"),J=document.getElementById("wfLibCopyMermaidBtn"),_=document.getElementById("wfLibYamlEditor"),f=document.getElementById("wfLibSaveId"),k=document.getElementById("wfLibSaveScope"),x=document.getElementById("wfLibTrustWrap"),p=document.getElementById("wfLibTrustCommandVerify"),I=document.getElementById("wfLibTrustHint"),M=document.getElementById("wfLibValidateBtn"),W=document.getElementById("wfLibSaveBtn"),N=null,z=null,D=null,A=null,E=null,w="graph",l=!1,b=!1,T=!1,P=ce=>ce.trim().replace(/^(global|repo):/i,""),Q=()=>{n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.classList.toggle("active",ce.dataset.wflibTab===w)}),S.classList.toggle("hidden",w!=="graph"),F.classList.toggle("hidden",w!=="mermaid"),O.classList.toggle("hidden",w!=="yaml")};n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.onclick=()=>{w=ce.dataset.wflibTab||"graph",Q()}});let U=()=>{let ce=!!N?.hasRepoLibrary,oe=k.querySelector('option[value="repo"]');oe&&(oe.disabled=!ce,oe.textContent=ce?"\u4ED3\u5E93\u5E93 (repo:.agentboard/workflows)":"\u4ED3\u5E93\u5E93 (\u5F53\u524D\u65E0\u6D3B\u8DC3\u4ED3\u5E93)"),!ce&&k.value==="repo"&&(k.value="global");let he=!!(E?.hasCommandVerify??D?.hasCommandVerify),H=e.mode==="mcp";x.classList.toggle("hidden",!he),he?(p.disabled=H,H?(p.checked=!1,I.textContent="\u5F53\u524D\u5904\u4E8E MCP App \u901A\u9053\uFF1A\u6309\u5B89\u5168\u7B56\u7565 MCP \u4E25\u7981\u4FDD\u5B58\u542B verify(mode: command) \u7684\u6D41\u7A0B\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668 Web \u770B\u677F\u4E2D\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58\u3002"):I.textContent="\u68C0\u6D4B\u5230 verify(mode: command)\uFF1A\u6267\u884C\u9759\u6001\u547D\u4EE4\u9700\u4EBA\u5DE5\u663E\u5F0F\u6388\u4FE1\uFF1B\u4EC5\u5728\u786E\u8BA4\u547D\u4EE4\u65E0\u6CE8\u5165\u4E14\u5DE5\u4F5C\u533A\u53EF\u4FE1\u65F6\u52FE\u9009\u4FDD\u5B58\u3002"):p.checked=!1;let G=he&&H;W.disabled=T||G,W.title=G?"MCP \u901A\u9053\u7981\u6B62\u4FDD\u5B58\u542B verify(mode: command) \u7684\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u524D\u5F80\u6D4F\u89C8\u5668 Web \u770B\u677F\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58":""},Y=()=>{if(!N){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6B63\u5728\u52A0\u8F7D\u6D41\u7A0B\u5E93\u2026</div>';return}let ce=[];N.globalWorkflowsRoot&&ce.push(`\u5168\u5C40: ${N.globalWorkflowsRoot}`),N.repoWorkflowsRoot&&ce.push(`\u4ED3\u5E93: ${N.repoWorkflowsRoot}`),i.textContent=ce.join(" \xB7 ")||"\u4E09\u5C42\u6D41\u7A0B\u5E93\uFF08repo > global > builtin\uFF09";let oe=d.value.trim().toLowerCase(),he=o.value,H=r.value,G=(N.workflows||[]).filter(C=>he&&C.layer.toLowerCase()!==he.toLowerCase()||H&&C.kind.toLowerCase()!==H.toLowerCase()?!1:oe?C.canonicalRef.toLowerCase().includes(oe)||C.bareId.toLowerCase().includes(oe)||C.name.toLowerCase().includes(oe)||(C.description||"").toLowerCase().includes(oe):!0);if(G.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F\u3002</div>';return}a.innerHTML=G.map(C=>{let K=Yo(C.layer);return`
        <button type="button" class="wf-lib-item ${!l&&z===C.canonicalRef?"is-selected":""}" data-wf-ref="${s(C.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(C.name||C.bareId)}</strong>
            <span class="tag ${K.cls}">${s(K.text)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(C.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${C.kind==="Subflow"?"\u5B50\u6D41\u7A0B":"\u4E3B\u6D41\u7A0B"}</span>
            ${C.isReadOnly?'<span class="tag">\u53EA\u8BFB</span>':""}
            ${C.hasCommandVerify?'<span class="tag tag-err">command\u9A8C\u8BC1</span>':""}
            ${C.shadowedBy?`<span class="tag tag-warn">\u88AB ${s(C.shadowedBy)} \u906E\u853D</span>`:""}
          </div>
          ${C.description?`<div class="wf-lib-item-desc">${s(C.description)}</div>`:""}
        </button>
      `}).join(""),a.querySelectorAll("[data-wf-ref]").forEach(C=>{C.onclick=()=>{let K=C.dataset.wfRef;K&&V(K)}})},re=()=>{if(Q(),U(),!l&&!D){$.textContent="\u8BF7\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u6D41\u6A21\u677F",m.textContent="\u652F\u6301\u67E5\u770B\u5C55\u5E73\u6B65\u9AA4\u56FE\u3001Mermaid \u6E90\u7801\u3001YAML \u5B9A\u4E49\uFF0C\u4EE5\u53CA\u590D\u5236/\u7F16\u8F91/\u5220\u9664\u6D41\u7A0B\u3002",B.innerHTML="",R.innerHTML="",S.innerHTML='<div class="empty-col" style="padding:20px;">\u672A\u9009\u4E2D\u5DE5\u4F5C\u6D41</div>',q.textContent="";return}let ce=E?.preview??null;if(l)$.textContent="\u65B0\u5EFA\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41",m.textContent="\u7F16\u8F91\u53F3\u4FA7 YAML\uFF0C\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\u68C0\u67E5 DAG \u4E0E\u9A8C\u8BC1\u89C4\u5219\uFF0C\u518D\u4FDD\u5B58\u5230\u5168\u5C40\u6216\u5F53\u524D\u4ED3\u5E93\u3002";else if(D){$.textContent=`${A?.name||D.bareId} (${D.canonicalRef})`;let te=[`\u5C42\u7EA7: ${D.layer}`,D.isReadOnly?"\u53EA\u8BFB\u5185\u7F6E":"\u53EF\u7F16\u8F91",D.sourceSha256?`SHA: ${D.sourceSha256.slice(0,10)}`:"",D.filePath||""].filter(Boolean);m.textContent=te.join(" \xB7 ")}let oe=[];!l&&D&&(oe.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">\u590D\u5236\u5230\u5168\u5C40</button>'),N?.hasRepoLibrary&&oe.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">\u590D\u5236\u5230\u4ED3\u5E93</button>'),A?.kind!=="Subflow"&&E?.valid!==!1&&E?.sessionLocalCompatible!==!1&&!D.hasCommandVerify&&t.onStartSessionLocal&&oe.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">\u25B6 \u8F7B\u91CF\u8FD0\u884C (session_local)</button>'),!D.isReadOnly&&D.layer!=="Builtin"&&oe.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">\u5220\u9664\u6D41\u7A0B</button>')),B.innerHTML=oe.join("");let he=E?.diagnostics||D?.diagnostics||[],H=E?.sessionLocalDiagnostics||[];R.innerHTML=Zo(he,H),S.innerHTML=Xo(ce),q.textContent=ce?.mermaid||"// \u5F53\u524D\u5DE5\u4F5C\u6D41\u6682\u65E0 Mermaid \u56FE\u6E90\u7801";let G=te=>{D&&(k.value=te,f.value=D.layer==="Builtin"?`${D.bareId}-custom`:D.bareId,w="yaml",Q(),U(),v(`\u5DF2\u5207\u6362\u81F3 YAML \u7F16\u8F91\u533A\uFF0C\u76EE\u6807\uFF1A${te}:${f.value}\uFF08\u53EF\u4FEE\u6539 ID \u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93\u201D\uFF09`))},C=document.getElementById("wfLibCopyGlobalBtn");C&&(C.onclick=()=>G("global"));let K=document.getElementById("wfLibCopyRepoBtn");K&&(K.onclick=()=>G("repo"));let j=document.getElementById("wfLibStartLocalBtn");j&&D&&(j.onclick=()=>{ie(),t.onStartSessionLocal?.(D.canonicalRef)});let X=document.getElementById("wfLibDeleteBtn");X&&D&&(X.onclick=()=>{$e()})},fe=async(ce=!1)=>{let oe=_.value,he=P(f.value)||D?.bareId||"inline",H=k.value==="repo"&&N?.hasRepoLibrary?"repo":"global";try{let G=ce&&D&&!l?{workflowId:D.canonicalRef}:{workflowId:he,yamlContent:oe,scope:H},C=await e.validateWorkflow(G);if(E=C,!C.preview)try{let K=await e.previewWorkflowGraph(G);K.graph&&(E={...C,preview:K.graph})}catch{}re()}catch(G){v(`\u6821\u9A8C\u5931\u8D25\uFF1A${G.message}`)}},V=async ce=>{l=!1,z=ce,A=N?.workflows.find(oe=>oe.canonicalRef===ce)||null,Y(),S.innerHTML='<div class="empty-col" style="padding:18px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u4E0E\u5C55\u5E73\u6B65\u9AA4\u56FE\u2026</div>';try{let oe=await e.getWorkflow(ce);D=oe,_.value=oe.yamlContent||"",f.value=oe.layer==="Builtin"?`${oe.bareId}-custom`:oe.bareId,k.value=oe.layer==="Repo"&&N?.hasRepoLibrary?"repo":"global",p.checked=!1,await fe(!0)}catch(oe){D=null,E=null,v(`\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u5931\u8D25\uFF1A${oe.message}`),re()}},ae=async ce=>{if(!b){b=!0;try{N=await e.listWorkflows({includeShadowed:c.checked}),Y();let oe=ce||(z&&N.workflows.some(he=>he.canonicalRef===z)?z:null)||N.workflows[0]?.canonicalRef||null;oe&&!l?await V(oe):re()}catch(oe){a.innerHTML=`<div class="banner banner-err">${s(oe.message)}</div>`}finally{b=!1}}},me=async()=>{let ce=P(f.value);if(!ce){v("\u8BF7\u8F93\u5165\u5408\u6CD5\u7684\u5DE5\u4F5C\u6D41 ID\uFF08\u5C0F\u5199\u5B57\u6BCD/\u6570\u5B57/\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF/\u659C\u6760\uFF09");return}let oe=k.value==="repo"&&N?.hasRepoLibrary?"repo":"global",he=_.value;if(!he.trim()){v("YAML \u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");return}let H=e.mode==="web"&&p.checked;T=!0,W.disabled=!0,W.textContent="\u4FDD\u5B58\u4E2D\u2026";try{let G=await e.saveWorkflow({workflowId:ce,yamlContent:he,scope:oe,trustCommandVerify:H});ps(),l=!1,v(`\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A${G.canonicalRef}`),await ae(G.canonicalRef),await t.onLibraryChanged?.()}catch(G){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${G.message}`)}finally{T=!1,W.textContent="\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93",U()}},$e=async()=>{if(!D||D.isReadOnly||D.layer==="Builtin"){v("\u5185\u7F6E\u53EA\u8BFB\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u5220\u9664");return}let ce=D.layer==="Repo"?"repo":"global";if(await _e(`\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41 ${D.canonicalRef} \u5417\uFF1F\uFF08\u5C06\u4ECE\u78C1\u76D8\u79FB\u9664\u5BF9\u5E94 YAML \u6587\u4EF6\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u5728\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\uFF09`,"\u5220\u9664\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u5220\u9664",!0))try{await e.deleteWorkflow(D.canonicalRef,ce),ps(),z=null,D=null,A=null,E=null,v("\u5DE5\u4F5C\u6D41\u5DF2\u5220\u9664"),await ae(),await t.onLibraryChanged?.()}catch(he){v(`\u5220\u9664\u5931\u8D25\uFF1A${he.message}`)}},ie=()=>{Ie("workflowLibraryModal")};return Ae({id:"workflowLibraryModal",onClose:ie}),y.onclick=ie,g.onclick=()=>{ae()},o.onchange=Y,r.onchange=Y,d.oninput=Y,c.onchange=()=>{ae()},k.onchange=U,u.onclick=()=>{l=!0,z=null,D=null,A=null,E=null,_.value=Jo,f.value="custom-flow",k.value=N?.hasRepoLibrary?"repo":"global",p.checked=!1,w="yaml",Y(),re(),fe(!1)},M.onclick=()=>{fe(!1)},W.onclick=()=>{me()},J.onclick=()=>{let ce=q.textContent||"";ce.trim()&&pt(ce,"\u5DF2\u590D\u5236 Mermaid \u6D41\u7A0B\u56FE\u6E90\u7801")},{async open(ce){w="graph",Q(),Ce("workflowLibraryModal"),await ae(ce)},async refreshIfOpen(){n.classList.contains("hidden")||await ae()},close:ie}}var Da="agentboard.theme",Ts=new Set,Kt=er(),Ha=null,Wa=!1;function er(){try{let e=window.localStorage.getItem(Da);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function tr(e){try{window.localStorage.setItem(Da,e)}catch{}}function Fa(){return Kt}function Ms(){return Kt==="light"||Kt==="dark"?Kt:Ha||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ss(){let e=Ms(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Kt,t.style.colorScheme=e;for(let n of Ts)n(e,Kt);return e}function Na(){if(!Wa&&(Wa=!0,Ss(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Kt==="system"&&Ss()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Oa(e){return Kt=e,tr(e),Ss()}function Ua(e){return Ts.add(e),()=>Ts.delete(e)}function xs(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var nr=new Set(["Draft","Blocked","Queued"]),sr=new Set(["Planning","Running","Waiting","MergeQueued"]),ar=new Set(["Done","Cancelled"]),qa=8,ct=null;function Ln(e){ct&&ct.container===e&&(e.removeEventListener("scroll",ct.onScroll),e.removeEventListener("click",ct.onClick),e.removeEventListener("keydown",ct.onKeyDown),ct.resizeObserver&&ct.resizeObserver.disconnect(),ct.scrollRafId!==null&&window.cancelAnimationFrame(ct.scrollRafId),ct.measureRafId!==null&&window.cancelAnimationFrame(ct.measureRafId),ct=null),delete e.dataset.vboardMounted}function Ka(e,t){let n=ct;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Ga(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(w=>[w.id,w])),d=new Map;for(let w of i.scheduledTasks||[])if(w.hasOverlapWarning&&w.lastTaskId){let l=d.get(w.lastTaskId)||[];l.push(w),d.set(w.lastTaskId,l)}let c=new Set(i.staleSessionTaskIds||[]),g=i.sessionActivities||{},u=i.unreadMessageCounts||{},y=mr(i.tasks,i.subtaskProgressByTaskId),$=Gs(t.testQueue),m=Qs(o),B=o?.active??null,R=new Map(i.tasks.map(w=>[w.id,w])),S=i.statusEnteredAtUtcByTaskId||{},F={boardState:t,taskById:R,tagById:r,blockingSchedulesByTaskId:d,staleSet:c,sessionActivities:g,unreadCounts:u,subtaskProgressMap:y,testRunByTaskMap:$,mergeEntryByTaskMap:m,activeMerge:B,statusEnteredAtByTask:S,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},O=w=>!w.isArchived&&(w.status==="Failed"||w.status==="PlanReady"||w.status==="Waiting"&&w.waitKind==="WorkflowApproval"),q=i.tasks.filter(O).sort((w,l)=>{let b=Va(w,S),T=Va(l,S);return b-T||w.id-l.id}),J=i.tasks.filter(w=>!w.isArchived&&!O(w)),_=_a(J),f=za(_),k=J.filter(w=>nr.has(w.status)).length,x=J.filter(w=>sr.has(w.status)).length,p=J.filter(w=>ar.has(w.status)).length,I=J.filter(w=>w.status==="Done").map(w=>w.id),M=i.tasks.filter(w=>!!w.isArchived),W=n.archivedSectionExpanded?M.length:i.archivedTaskCount??M.length,N=n.archivedSectionExpanded?_a(M,"desc"):[],z=za(N),D=or(e,F,a),A=e.clientWidth||window.innerWidth||1024;D.lastContainerWidth>0&&Math.abs(A-D.lastContainerWidth)>12&&D.measuredHeights.clear(),D.lastContainerWidth=A,D.ctx=F,D.callbacks=a,D.mainParentIds=f,D.archivedParentIds=z,D.doneIds=I,D.sectionTaskIds={attention:q.map(w=>w.id),main:J.map(w=>w.id),archived:n.archivedSectionExpanded?M.map(w=>w.id):[]};let E=rr({attentionTasks:q,mainTasksCount:J.length,mainForest:_,mainParentIds:f,notStartedCount:k,inProgressCount:x,completedCount:p,doneIds:I,archivedCountDisplay:W,archivedForest:N,archivedParentIds:z,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:D.sectionTaskIds,containerWidth:A});D.orderedVisibleTaskIds=E.filter(w=>w.kind==="task-row").map(w=>w.task.id),D.items=E,Ps(D),es(D,!0)}function or(e,t,n){if(ct&&ct.container===e&&e.dataset.vboardMounted==="1")return ct;Ln(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,es(o,!1)}))},onClick:r=>cr(r,o),onKeyDown:r=>ur(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Ps(o),es(o,!0)):es(o,!1)}),o.resizeObserver.observe(e)),ct=o,o}function rr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:d,completedCount:c,doneIds:g,archivedCountDisplay:u,archivedForest:y,archivedParentIds:$,archivedExpanded:m,collapsedTaskIds:B,selectedTaskIds:R,sectionTaskIds:S,containerWidth:F}=e,O=f=>{let k=S[f]||[];if(k.length===0)return"";let x=k.filter(M=>R.has(M)).length,p=x>0&&x===k.length,I=x>0&&x<k.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${f}" title="${p?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${k.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${I?" is-partial":""}" data-section-select="${f}" ${p?"checked":""} />
      </label>
    `},q=n.filter(f=>f.status==="Failed").length,J=n.filter(f=>f.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${O("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${q>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${q}</span>`:""}
          ${J>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${J}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${le("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((f,k)=>{t.push({kind:"task-row",key:`task:att:${f.id}`,section:"attention",task:f,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:k===n.length-1,estimatedHeight:Is(f,F)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${O("main")}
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${le("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${le("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${g.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${le("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${g.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let _=ja(i,B);if(_.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):_.forEach((f,k)=>{t.push({kind:"task-row",key:`task:main:${f.node.task.id}`,section:"main",task:f.node.task,depth:f.depth,hasChildren:f.hasChildren,isExpanded:f.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:f.node.parentInSameSection,isLastInSection:k===_.length-1,estimatedHeight:Is(f.node.task,F)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:m?48:44,isSolo:!m,hasItems:m&&y.length>0,isCollapsed:!m,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${m?"true":"false"}">
        <div class="board-section-title-group">
          ${m?O("archived"):""}
          <span class="section-collapse-caret">${le(m?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${u}</span>
          <span class="text-faint">${m?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${m&&$.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${le("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${le("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),m){let f=ja(y,B);f.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):f.forEach((k,x)=>{t.push({kind:"task-row",key:`task:arch:${k.node.task.id}`,section:"archived",task:k.node.task,depth:k.depth,hasChildren:k.hasChildren,isExpanded:k.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:k.node.parentInSameSection,isLastInSection:x===f.length-1,estimatedHeight:Is(k.node.task,F)})})}return t}function Is(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Ps(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function ir(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function es(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=ir(e.offsets,a,n),d=r;for(;d<n-1&&e.offsets[d+1]<o;)d++;let c=Math.max(0,r-qa),g=Math.min(n-1,d+qa);if(!t&&c===e.lastRenderStart&&g===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=g;let u=[];for(let $=c;$<=g;$++)u.push(dr(e.items[$],e.ctx));let y=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(y)}px, 0)`,e.windowEl.innerHTML=u.join(""),pn(),lr(e,c)}function lr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let d=0;d<n.length;d++){let c=n[d],g=c.dataset.vkey;if(!g)continue;let u=c.offsetHeight;if(u>0){let y=e.measuredHeights.get(g);(y===void 0||Math.abs(y-u)>=1)&&(e.measuredHeights.set(g,u),i=!0)}}if(!i)return;Ps(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function dr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",g=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${g} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let d=0;d<n;d++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=pr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function cr(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let R=a.dataset.sectionSelect,S=t.sectionTaskIds[R]||[];t.callbacks.onToggleSectionSelection(S,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let g=n.closest(".card-force-wake");if(g){e.stopPropagation(),t.callbacks.onForceWake(Number(g.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let y=n.closest(".card-approve-btn");if(y){e.stopPropagation(),t.callbacks.onApprovePlan(Number(y.dataset.taskId));return}let $=n.closest(".card-retry-btn");if($){e.stopPropagation(),t.callbacks.onRetryTask(Number($.dataset.taskId));return}let m=n.closest(".card-start-now-btn");if(m){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(m.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let R=[...t.doneIds];if(R.length===0)return;(async()=>await _e(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${R.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(R))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let B=n.closest(".task-row-card");if(B&&B.dataset.taskId){let R=Number(B.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(R,!t.ctx.selectedTaskIds.has(R),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(R)}}function ur(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function ja(e,t){let n=[],a=(i,o)=>{for(let r of i){let d=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:d,isExpanded:c}),d&&c&&a(r.children,o+1)}};return a(e,0),n}function Va(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function _a(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,i=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let y=a.get(u.parentTaskId)||[];y.push(u),a.set(u.parentTaskId,y)}else i.push(u);let o=t==="desc"?(u,y)=>y.id-u.id:(u,y)=>u.id-y.id;i.sort(o);for(let u of a.values())u.sort((y,$)=>y.id-$.id);let r=new Set,d=(u,y)=>{r.add(u.id);let $=a.get(u.id)||[],m=[];for(let B of $)r.has(B.id)||m.push(d(B,!0));return{task:u,children:m,parentInSameSection:y}},c=i.map(u=>d(u,!1)),g=e.filter(u=>!r.has(u.id)).sort(o);for(let u of g)r.has(u.id)||c.push(d(u,!1));return c}function za(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function pr(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],c=i&&(r==="WaitingVerify"||d?.kind==="WaitingTest"),g=i&&(o||c||r==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=g?!1:t.staleSet.has(e.id),y=g&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,$=t.unreadCounts[String(e.id)]||0,m=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,B=t.boardState.snapshot.mergeLockTaskId===e.id,R=t.testRunByTaskMap.get(e.id),S=`card-st-${e.status}`,F=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",O=a.length>0?"card-schedule-warn":"",q=e.isArchived?"card-is-archived":"",J=t.selectedTaskIds.has(e.id),_=J?"card-is-selected":"",f="";n.isTreeSection&&(n.hasChildren?f=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${le(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:f='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let k="";e.status==="Failed"&&e.lastError?k=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(k=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let x=[];if(n.showEnteredWait){let z=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,D=Math.max(0,(Date.now()-new Date(z).getTime())/1e3);x.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${le("clock",12)}
        <span data-live-since="${s(z)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(st(D))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)x.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${le("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let z=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(D=>`#${D}`).join(","):"\u4FE1\u7BB1";x.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${le("clock",12)}
          <span>\u7B49 ${s(z)} \xB7 ${s(Nn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let p=qn(t.subtaskProgressMap.get(e.id),"row");if(p&&x.push(p),e.status==="MergeQueued"){let z=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,D=t.mergeEntryByTaskMap.get(e.id),A=jn(z,D,R);A&&x.push(`<div class="row-progress-slot">${A}</div>`)}else{let z=In(R,e.status,!0);z&&x.push(`<div class="row-progress-slot">${z}</div>`)}let I=gr(y,u);I&&x.push(I);let M=[];e.parentTaskId&&!n.parentInSameSection&&M.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${le("arrow-up",10)}#${e.parentTaskId}</span>`),$>0&&M.push(`<span class="tag tag-msg">${le("mail",11)}<span>${$}</span></span>`),m>0&&M.push(`<span class="tag" title="\u542B ${m} \u4E2A\u9644\u4EF6">${le("paperclip",11)}<span>${m}</span></span>`),e.requireWalkthrough?M.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${le("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&M.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("file-text",11)}<span>WT</span></span>`),B&&M.push(`<span class="tag tag-warn">${le("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let z of a)M.push(`<span class="tag tag-err" title="${s(z.overlapWarningMessage||"")}">${le("alert",11)}<span>\u963B\u585E:${s(z.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&M.push('<span class="tag tag-plan">\u4EC5Plan</span>'),i){let z=Lt(e.workflowId)||"Workflow";M.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(z)}</span>`),c?M.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&M.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&M.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(z=>`#${z}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?M.push(`<span class="tag tag-hash">${s(Ct(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&M.push(`<span class="tag tag-branch">\u5206\u652F@${s(Ct(e.deliveredBranchHash))}</span>`);let W=(e.tagIds||[]).map(z=>t.tagById.get(z)).filter(z=>!!z);for(let z of W.slice(0,2))M.push(`<span class="tag tag-custom" style="border-color:${s(z.color)};color:${s(z.color)};">${s(z.name)}</span>`);W.length>2&&M.push(`<span class="tag">+${W.length-2}</span>`);let N=[];return N.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${le("folder",12)}</button>`),!e.isArchived&&fr(e,t)&&N.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${le("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&N.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${le("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&N.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${le("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&N.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${le("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&N.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&N.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${le("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${S} ${O} ${q} ${_}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${J?"checked":""} />
        </label>
        ${f}
        <span class="task-key ${F}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Dn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${k}
        </div>
      </div>
      <div class="row-center">
        ${x.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${M.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${N.length>0?`<div class="row-actions">${N.join("")}</div>`:""}
      </div>
    </article>
  `}function mr(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Un(o);r&&n.set(i,r)}return n}function fr(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function gr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${le("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${le("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${le("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Es=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Bs=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Cs=80,en=new Set,kt="full",Qa="",Ja=0,Ya=0,Qe=0,rt=0,Ls=0,An=null;function Rn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function hr(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(i=>`<span class="badge badge-muted" title="\u8F93\u5165 ${i.inputTokens.toLocaleString()} / \u8F93\u51FA ${i.outputTokens.toLocaleString()} / \u7F13\u5B58 ${i.cachedTokens.toLocaleString()}">${s(i.key)}: ${Rn(i.totalTokens)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(i=>`<span class="badge badge-info">${s(i.key)} (${i.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">\u4F30\u7B97\u8D39\u7528 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token \u4E0E\u8D39\u7528\u53F0\u8D26">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">\u53F0\u8D26\u8BB0\u5F55 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} \u5355)</span></span>
        <span class="tl-kpi-item">\u7D2F\u8BA1 Token <strong style="color:var(--accent);">${Rn(e.totalTokens)}</strong> <span class="text-faint">(\u5165 ${Rn(e.totalInputTokens)} / \u51FA ${Rn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / \u7F13\u5B58 ${Rn(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">\u6A21\u578B:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">\u9636\u6BB5:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var vr=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function yr(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Bs[Bs.length-1];for(let u of Bs)if(u>=o){r=u;break}let d=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,g=[];for(let u=c;u<=t;u+=r){let y=(u-e)/a*100;y>=0&&y<=100&&g.push({ms:u,pct:y,label:Fn(u,d)})}return(g.length===0||g[0].pct>14)&&g.unshift({ms:e,pct:0,label:Fn(e,d)}),g[g.length-1].pct<86&&g.push({ms:t,pct:100,label:Fn(t,d)}),g}function Za(e,t,n,a){An&&(An.disconnect(),An=null),e.className="timeline-page";let i=new Map(n.map(V=>[V.id,V])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),d=`${a.rangePreset}|${a.includeArchived}`;Qa!==d||rt<=Qe||Qe<o-12e4||rt>r+3e5?(Qa=d,Qe=o,rt=r):Math.abs(rt-Ya)<9e4&&Math.abs(Qe-Ja)<9e4?(Qe=o,rt=r):(Qe=Math.max(o,Math.min(Qe,r-6e4)),rt=Math.min(r,Math.max(Qe+6e4,rt))),Ja=o,Ya=r;let c=t.excludedArchivedTaskCount??0,g=vr.map(V=>`
    <button type="button" class="view-btn ${a.rangePreset===V.key?"active":""}" data-tl-range="${V.key}">${V.label}</button>
  `).join(""),u=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,y=Es.map(V=>`
      <button type="button" class="legend-item legend-toggle ${en.has(V.key)?"is-hidden":""}" data-series-toggle="${V.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${V.swatchClass}" style="border-top-color:${V.color};"></i>
        <span>${s(V.label)}</span>
      </button>
    `).join(""),$=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(V=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${an[V]};"></i>
      ${s(nt[V])}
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
          ${g}
        </div>
        ${u}
      </div>
    </section>

    ${hr(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${y}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${kt==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${kt==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${kt==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${kt==="mini"?"is-mini":kt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${$}
    </div>
  `;let m=e.querySelector("#tlWorkspace"),B=e.querySelector("#tlChartBand"),R=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),F=e.querySelector("#tlTopAxisTrack"),O=e.querySelector("#tlTopTicks"),q=e.querySelector("#tlBottomTicks"),J=e.querySelector("#tlScroll"),_=e.querySelector("#tlRowsHost"),f=e.querySelector("#tlCrosshairLine"),k=e.querySelector("#tlCrosshairPill"),x=e.querySelector("#tlChartTooltip"),p=Date.now(),I=t.concurrencySeries||[],M=I.map(V=>new Date(V.atUtc).getTime()),W=[],N=()=>F.getBoundingClientRect(),z=()=>window.innerWidth<=640?60:44,D=()=>{let V=Math.max(240,F.clientWidth||640);W=yr(Qe,rt,V);let ae=W.map((me,$e)=>`<span class="tl-tick-label ${$e===0&&me.pct<4?"is-first":$e===W.length-1&&me.pct>96?"is-last":""}" style="left:${me.pct.toFixed(3)}%;">${s(me.label)}</span>`).join("");O.innerHTML=ae,q.innerHTML=ae},A=()=>{if(kt==="collapsed")return;let V=Math.max(240,Math.floor(S.clientWidth||F.clientWidth||640)),ae=kt==="mini"?64:154,me=10,ie=Math.max(24,ae-me-8),ce=Math.max(1,rt-Qe),oe=Es.filter(ge=>!en.has(ge.key)),he=I.reduce((ge,He)=>Math.max(ge,He.activeExecutionCount,He.activeTestCount??0,He.queuedTestCount??0,He.waitingCount,He.mergeQueuedCount,He.planReadyCount),0),H=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,he+1,2),G=ge=>(ge-Qe)/ce*V,C=ge=>me+ie-ge/H*ie;R.innerHTML=`<span>${H}</span>${kt==="full"?`<span>${Math.round(H/2)}</span>`:""}<span>0</span>`;let K=ie/H,j=Math.min(3.2,Math.max(1.8,K*.22)),X=me+2,te=me+ie-1.5,ue=new Map;for(let ge of oe)ue.set(ge.key,new Array(I.length));for(let ge=0;ge<I.length;ge++){let He=I[ge],Je=new Map;for(let Ge of oe){let je=Ge.pick(He),Ye=Je.get(je)||[];Ye.push(Ge),Je.set(je,Ye)}for(let[Ge,je]of Je.entries()){let Ye=C(Ge),it=je.length;for(let pe=0;pe<it;pe++){let ee=Ye;it>1?ee=Ge===0?te-(it-1-pe)*j:Ye+(pe-(it-1)/2)*j:Ge===0&&(ee=te),ue.get(je[pe].key)[ge]=Math.max(X,Math.min(te,ee))}}}let ve=ge=>{if(I.length===0)return"";let He=ue.get(ge.key);if(!He||He.length===0)return"";let Je=`M ${G(M[0]).toFixed(1)} ${He[0].toFixed(1)}`;for(let Ge=1;Ge<I.length;Ge++){let je=He[Ge-1].toFixed(1),Ye=G(M[Ge]).toFixed(1),it=He[Ge].toFixed(1);Je+=` L ${Ye} ${je} L ${Ye} ${it}`}return Je},Re=()=>{if(I.length===0||en.has("active"))return"";let ge=`M ${G(M[0]).toFixed(1)} ${C(I[0].activeExecutionCount).toFixed(1)}`;for(let je=1;je<I.length;je++){let Ye=C(I[je-1].activeExecutionCount).toFixed(1),it=G(M[je]).toFixed(1),pe=C(I[je].activeExecutionCount).toFixed(1);ge+=` L ${it} ${Ye} L ${it} ${pe}`}let He=G(M[I.length-1]).toFixed(1),Je=G(M[0]).toFixed(1),Ge=(me+ie).toFixed(1);return`${ge} L ${He} ${Ge} L ${Je} ${Ge} Z`},Be=W.map(ge=>{let He=ge.pct/100*V;return`<line x1="${He.toFixed(1)}" y1="${me}" x2="${He.toFixed(1)}" y2="${(me+ie).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),qe=[0,Math.round(H/2),H].filter((ge,He,Je)=>Je.indexOf(ge)===He).map(ge=>{let He=C(ge);return`<line x1="0" y1="${He.toFixed(1)}" x2="${V}" y2="${He.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ke=C(t.maxConcurrency),vt=Re(),wt=oe.map(ge=>{let He=ve(ge);if(!He)return"";let Je=ge.dashArray?` stroke-dasharray="${ge.dashArray}"`:"";return`<path d="${He}" fill="none" stroke="${ge.color}" stroke-width="${ge.strokeWidth}"${Je} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${V}" height="${ae}" viewBox="0 0 ${V} ${ae}" class="concurrency-svg" preserveAspectRatio="none">
        ${qe}
        ${Be}
        <line x1="0" y1="${Ke.toFixed(1)}" x2="${V}" y2="${Ke.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${vt?`<path d="${vt}" fill="rgba(94,139,255,0.14)" />`:""}
        ${wt}
      </svg>
    `},E=()=>{let V=t.tasks.length;if(V===0){_.style.paddingTop="0px",_.style.paddingBottom="0px",_.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let ae=z(),me=Math.max(1,rt-Qe),$e=V>Cs,ie=0,ce=V;if($e){let H=J.clientHeight||480,G=Math.ceil(H/ae);ie=Math.max(0,Math.floor(J.scrollTop/ae)-8),ce=Math.min(V,ie+G+16),_.style.paddingTop=`${ie*ae}px`,_.style.paddingBottom=`${Math.max(0,V-ce)*ae}px`}else _.style.paddingTop="0px",_.style.paddingBottom="0px";let oe=W.map(H=>`<span class="gantt-gridline" style="left:${H.pct.toFixed(3)}%;"></span>`).join(""),he=t.tasks.slice(ie,ce);_.innerHTML=he.map(H=>{let G=H.tagIds.slice(0,1).map(j=>{let X=i.get(j);return X?`<span class="tag tag-custom" style="border-color:${s(X.color)};color:${s(X.color)};">${s(X.name)}</span>`:""}).join(""),C=H.spans.map(j=>{let X=new Date(j.startedAtUtc).getTime(),te=j.endedAtUtc?new Date(j.endedAtUtc).getTime():p;if(te<=Qe||X>=rt)return"";let ue=Math.max(Qe,X),ve=Math.min(rt,te);if(ve<=ue)return"";let Re=(ue-Qe)/me*100,Be=Math.max(.45,(ve-ue)/me*100),qe=an[j.status]||"#64748b",Ke=Math.max(0,(te-X)/1e3),vt=`${nt[j.status]||j.status}\uFF08\u7B2C ${j.attempt} \u6B21\uFF09
${Oe(j.startedAtUtc)} ~ ${j.endedAtUtc?Oe(j.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${st(Ke)}${j.note?`
\u8BF4\u660E\uFF1A${j.note}`:""}`;return`<div class="gantt-seg" style="left:${Re.toFixed(3)}%;width:${Be.toFixed(3)}%;background:${qe};" title="${s(vt)}"></div>`}).join(""),K=H.currentStatus==="Failed"?"task-key-err":H.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${H.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${K}">#${H.taskId}</span>
              <span class="gantt-title" title="${s(H.title)}">${s(H.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(H.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(nt[H.currentStatus]||H.currentStatus)}</span>
              ${G}
            </div>
          </div>
          <div class="gantt-track">
            ${oe}
            <div class="gantt-bar-wrap">${C}</div>
          </div>
        </div>
      `}).join("")},w=()=>{D(),A(),E()},l=(V,ae)=>{let me=N(),$e=m.getBoundingClientRect();if(me.width<=0)return;let ie=V-me.left;if(ie<0||ie>me.width){b();return}let ce=me.left-$e.left+ie,oe=(kt==="collapsed"?F:B).getBoundingClientRect().top-$e.top,he=J.getBoundingClientRect().bottom-$e.top;f.style.top=`${Math.max(0,Math.round(oe))}px`,f.style.height=`${Math.max(0,Math.round(he-oe))}px`,f.style.transform=`translateX(${ce.toFixed(1)}px)`,f.classList.remove("hidden");let H=ie/me.width,G=Qe+H*(rt-Qe);k.textContent=ls(G);let C=Math.max(58,Math.min(me.width-58,ie));if(k.style.left=`${C.toFixed(0)}px`,k.classList.remove("hidden"),ae&&I.length>0&&kt!=="collapsed"){let K=0;for(let Be=0;Be<M.length&&M[Be]<=G;Be++)K=Be;let j=I[K],X=Es.map(Be=>`
        <div class="chart-tooltip-row" ${en.has(Be.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Be.color};"></i>${s(Be.label)}</span>
          <span class="chart-tooltip-val">${Be.pick(j)}</span>
        </div>
      `).join("");x.innerHTML=`
        <div class="chart-tooltip-time">${s(ls(G))}</div>
        ${X}
      `,x.classList.remove("hidden");let te=x.offsetWidth||180,ue=B.getBoundingClientRect().top-$e.top+8,ve=ce+12,Re=ve+te>$e.width-8?Math.max(8,ce-te-12):ve;x.style.top=`${Math.round(ue)}px`,x.style.left=`${Math.round(Re)}px`}else x.classList.add("hidden")},b=()=>{f.classList.add("hidden"),k.classList.add("hidden"),x.classList.add("hidden")},T=(V,ae=.5)=>{let me=Math.max(6e4,r-o),$e=rt-Qe,ie=Math.min(me,6e4),ce=Math.max(ie,Math.min(me,$e*V)),he=Qe+$e*ae-ce*ae,H=he+ce;he<o&&(he=o,H=Math.min(r,he+ce)),H>r&&(H=r,he=Math.max(o,H-ce)),Qe=he,rt=H,w()},P=()=>{Qe=o,rt=r,w()},Q=e.querySelector("#tlToggleArchivedBtn");Q&&(Q.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(V=>{V.onclick=()=>{let ae=V.dataset.tlRange;ae&&ae!==a.rangePreset&&a.onChangeRangePreset(ae)}}),e.querySelectorAll("[data-series-toggle]").forEach(V=>{V.onclick=()=>{let ae=V.dataset.seriesToggle;en.has(ae)?(en.delete(ae),V.classList.remove("is-hidden")):(en.add(ae),V.classList.add("is-hidden")),A()}}),e.querySelectorAll("[data-chart-mode]").forEach(V=>{V.onclick=()=>{kt=V.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ae=>ae.classList.toggle("active",ae===V)),B.classList.toggle("is-mini",kt==="mini"),B.classList.toggle("is-collapsed",kt==="collapsed"),w()}}),e.querySelector("#tlZoomInBtn").onclick=()=>T(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>T(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),F.ondblclick=()=>P();let U=null,Y=0,re=0;F.onmousedown=V=>{U=V.clientX,Y=Qe,re=rt;let ae=$e=>{if(U===null)return;let ie=Math.max(1,F.clientWidth),ce=$e.clientX-U,oe=re-Y,he=-(ce/ie)*oe,H=Y+he,G=re+he;H<o&&(H=o,G=o+oe),G>r&&(G=r,H=Math.max(o,r-oe)),Qe=H,rt=G,w()},me=()=>{U=null,window.removeEventListener("mousemove",ae),window.removeEventListener("mouseup",me)};window.addEventListener("mousemove",ae),window.addEventListener("mouseup",me)};let fe=(V,ae)=>{if(ae&&!V.ctrlKey&&!V.metaKey)return;V.preventDefault();let me=N(),$e=me.width>0?Math.max(0,Math.min(1,(V.clientX-me.left)/me.width)):.5;T(V.deltaY>0?1.35:.74,$e)};if(F.addEventListener("wheel",V=>fe(V,!1),{passive:!1}),m.addEventListener("wheel",V=>fe(V,!0),{passive:!1}),S.onmousemove=V=>l(V.clientX,!0),J.onmousemove=V=>l(V.clientX,!1),m.onmouseleave=()=>b(),_.onclick=V=>{let ae=V.target.closest(".gantt-row");ae&&ae.dataset.taskId&&a.onSelectTask(Number(ae.dataset.taskId))},J.onscroll=()=>{Ls=J.scrollTop,t.tasks.length>Cs&&E()},w(),J.scrollTop=Ls,t.tasks.length>Cs&&Ls>0&&E(),typeof ResizeObserver<"u"){let V=Math.floor(F.clientWidth);An=new ResizeObserver(()=>{let ae=Math.floor(F.clientWidth);ae>0&&Math.abs(ae-V)>=6&&(V=ae,w())}),An.observe(F)}}function Xa(e){Na();let t=null,n=null,a=null,i=null,o="board",r=!1,d=new Set,c=new Set,g=null,u=!0,y="24h",$=new Map,m=0,B=!1,R,S="",F="",O="",q=null,J=!1,_=!1,f="",k="normal",x="",p={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},I=document.getElementById("mainContent"),M=document.getElementById("systemAlertBar"),W=document.getElementById("batchActionBar"),N=document.getElementById("repoPopover"),z=document.getElementById("queuePopover"),D=document.getElementById("resourcePopover"),A=document.getElementById("toolsMenuPopover"),E=document.getElementById("filterPopover"),w=document.getElementById("repoBadge"),l=document.querySelector(".view-switch"),b=document.getElementById("queuePillBtn"),T=document.getElementById("resourcePillBtn"),P=document.getElementById("toolsMenuBtn"),Q=document.getElementById("moreFilterBtn"),U=document.getElementById("refreshBtn"),Y=document.getElementById("createBtn"),re=document.querySelector(".filterbar"),fe=document.getElementById("filterTimePreset"),V=document.getElementById("customTimeWrap"),ae=document.getElementById("filterCustomFrom"),me=document.getElementById("filterCustomTo"),$e=document.getElementById("filterTerminalOnly"),ie=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),oe=document.getElementById("filterSearch"),he=document.getElementById("filterCountBadge"),H=document.getElementById("clearFilterBtn"),G=document.getElementById("activeFilterCount"),C=document.getElementById("archiveBoxBtn"),K=document.getElementById("sessionLocalBtn"),j=document.getElementById("sessionLocalBadge"),X=()=>{U.innerHTML=`${le("refresh",13)}<span>\u5237\u65B0</span>`,Y.innerHTML=`${le("plus",13)}<span>\u65B0\u5EFA</span>`,A.querySelectorAll("[data-menu-icon]").forEach(L=>{let ne=L.dataset.menuIcon;if(ne){let de=L.textContent||"";L.innerHTML=`${le(ne,14)}<span>${s(de)}</span>`}});let h={system:"monitor",light:"sun",dark:"moon"};A.querySelectorAll("[data-theme-pref]").forEach(L=>{let ne=L.dataset.themePref,de=L.textContent||"";L.innerHTML=`${le(h[ne],12)}<span>${s(de)}</span>`})},te=()=>{let h=Fa(),L=Ms();A.querySelectorAll("[data-theme-pref]").forEach(ne=>{ne.classList.toggle("active",ne.dataset.themePref===h)}),P.title=`\u5916\u89C2\u4E3B\u9898\uFF08${xs(h,L)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};X(),te(),Ua(()=>{te(),o==="timeline"&&t&&n&&Le(t)&&ut()}),A.querySelectorAll("[data-theme-pref]").forEach(h=>{h.onclick=()=>{let L=h.dataset.themePref,ne=Oa(L);v(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${xs(L,ne)}`)}}),ma();let ue=h=>{for(let L of[N,z,D,A,E])L!==h&&L.classList.add("hidden")},ve=()=>{Be(),r=!1,d.clear(),c.clear(),g=null,$.clear(),p.selectedTagId=null,p.search="",ie.value="",oe.value="",n=null,a=null,S="",F="",O=""},Re=Ta(e,{onRepositoryChanged:async()=>{ve(),await be(!1,!0)},onUserConfigUpdated:async()=>{await be(!1,!0)}}),Be=()=>{i=null,na(),Ie("detailDrawer")};Ae({id:"detailDrawer",onClose:Be,hasUnsavedChanges:sa,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"attachModal",onClose:()=>Ie("attachModal"),hasUnsavedChanges:()=>{let h=document.getElementById("attachModal");if(!h||h.classList.contains("hidden"))return!1;let L=document.getElementById("inAttachSessionId").value.trim(),ne=document.getElementById("inAttachTitle").value.trim(),de=document.getElementById("inAttachDesc").value.trim();return!!(L||ne||de)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"perfPlanModal",onClose:()=>Ie("perfPlanModal")}),Ae({id:"fastForwardModal",onClose:()=>Ie("fastForwardModal")});let qe=()=>{Re.open(t,"user")},Ke=La(e,async()=>{await be(!1,!0)},qe),vt=qs(e,async h=>{h&&(c.clear(),g=null),await be(!1,!0)},qe),wt=Ca(e,async()=>{await be(!1,!0)}),ge=ga(e,async()=>{await be(!1,!0)},qe),He=ua(e),Je=fa(e),Ge=Aa(e,(h,L)=>{Le(t)&&Ke.openCreate(t,null,{title:h,description:L})}),je=xa(e,{onOpenUpdateFeedSettings:()=>{Re.open(t,"user")},onReconnectingChange:(h,L)=>{_=h,f=L||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let ne=(t?.snapshot?.scheduledTasks||[]).filter(de=>de.hasOverlapWarning);yt(ne)},onStatusLoaded:h=>{let L=document.getElementById("menuUpdateMeta");if(L){let ne=at(h.currentVersion);L.textContent=h.lastCheck?.hasUpdate?`${ne} \xB7 \u6709\u65B0\u7248`:ne}},onUpdateCompleted:async()=>{await be(!1,!0)}}),Ye=Pa(e,{onLifecycleModeChange:(h,L)=>{k=h,x=L||"";let ne=(t?.snapshot?.scheduledTasks||[]).filter(de=>de.hasOverlapWarning);yt(ne)},onRestartCompleted:async()=>{await be(!1,!0)}}),it=Sa(e,async()=>{await be(!1,!0)},h=>{ze(h,!1)},qe),pe=Ma(e,{onCountsChanged:(h,L)=>{let ne=document.getElementById("menuSessionLocalMeta");ne&&(ne.textContent=L>0?`\u26A0 ${L} \u5F85\u5BA1`:h>0?`${h} \u8FD0\u884C`:""),L>0?(j.textContent=String(L),j.classList.remove("hidden"),K.classList.add("btn-warn")):h>0?(j.textContent=String(h),j.classList.remove("hidden"),K.classList.remove("btn-warn")):(j.classList.add("hidden"),K.classList.remove("btn-warn"))},onOpenLibrary:h=>{ee.open(h)}}),ee=Ra(e,{onLibraryChanged:async()=>{await be(!1,!0)},onStartSessionLocal:h=>{pe.open(h)}}),ke={onSelectTask:h=>{ze(h,!1)},onUpdateRuntime:async(h,L,ne,de,Pe)=>{try{await e.updateRuntime(h,L,ne,de,Pe),Pe&&v("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await be(!1,!0)}catch(Ee){v(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Ee.message}`)}},onProbeAntigravity:async()=>{try{let h=await e.probeAntigravity();return v(h.message||(h.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await be(!1,!0),h}catch(h){return v(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${h.message}`),null}},onConnectAntigravity:async h=>{try{let L=await e.connectAntigravity(h);return v(L.message||(L.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),L.connected&&await be(!1,!0),L}catch(L){return v(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${L.message}`),null}},onProbeAdapter:async h=>{try{let L=await e.probeAdapter(h),ne=L.connected?`${h} \u8FDE\u63A5\u6B63\u5E38`:`${h} \u672A\u8FDE\u63A5`,de=typeof L.syncedModelCount=="number"&&L.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${L.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return v(`${L.message||ne}${de}`),await be(!1,!0),L}catch(L){return v(`\u68C0\u6D4B ${h} \u8FDE\u63A5\u5931\u8D25\uFF1A${L.message}`),null}},onRefreshAdapterModels:async h=>{try{let L=await e.refreshAdapterModels(h),ne=L.models?.length??0;return v(`\u5DF2\u5237\u65B0 ${L.adapterName||h} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${ne} \u4E2A\u6A21\u578B\uFF09`),await be(!1,!0),L}catch(L){return v(`\u5237\u65B0 ${h} \u6A21\u578B\u5931\u8D25\uFF1A${L.message}`),null}},onApplyPerformancePreset:async h=>{try{let L=await e.applyPerformancePreset(h,!1);v(L.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${L.record.presetName}\u300D\uFF1A${L.record.summary}`:`\u9884\u8BBE\u300C${L.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${L.record.errorMessage||L.record.summary}`),await be(!1,!0)}catch(L){v(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${L.message}`)}},onOpenPerformancePlanModal:()=>{ue(),Fe()},onOpenTestProfilerModal:()=>{ue(),Le(t)&&Ge.open(t)},onShowToast:h=>{v(h)}},xe={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async h=>{let L=await e.setPerformancePlanEnabled(h);return await be(!0,!0),L},onSavePreset:async h=>{let L=await e.savePerformancePreset(h);return await be(!0,!0),L.snapshot},onDeletePreset:async h=>{let L=await e.deletePerformancePreset(h);return await be(!0,!0),L},onApplyPreset:async(h,L)=>{let ne=await e.applyPerformancePreset(h,L);return await be(!0,!0),ne},onSaveRule:async h=>{let L=await e.savePerformanceRule(h);return await be(!0,!0),L.snapshot},onDeleteRule:async h=>{let L=await e.deletePerformanceRule(h);return await be(!0,!0),L},onToggleRule:async(h,L)=>{let ne=await e.togglePerformanceRule(h,L);return await be(!0,!0),ne.snapshot},onApplyTemplate:async h=>{let L=await e.applyPerformanceTemplate(h);return await be(!0,!0),L},onConfirm:(h,L,ne="\u786E\u5B9A",de=!1)=>_e(L,h,ne,de),onShowToast:h=>v(h)};async function Fe(){Ce("perfPlanModal"),t?.performancePlan&&dt(t.performancePlan,xe);try{let h=await e.getPerformancePlans();dt(h,xe)}catch(h){v(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${h.message}`)}}function Ue(){if(!t||!t.snapshot){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let h=document.getElementById("fastForwardTargetHint");h&&(h.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ce("fastForwardModal")}async function We(){if(!Le(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}o!=="board"&&(o="board"),r?ut():(r=!0,await be(!1,!0)),window.requestAnimationFrame(()=>{Ka(I,"archived")})}function ye(h){let L=h.snapshot?(()=>{let{generatedAtUtc:ne,...de}=h.snapshot;return de})():null;return JSON.stringify({hasActiveRepository:h.hasActiveRepository!==!1&&!!h.snapshot,activeRepositoryId:h.activeRepositoryId??null,repositories:h.repositories??[],userConfig:h.userConfig??null,snapshot:L,adapters:h.adapters,modelsByAdapter:h.modelsByAdapter,connectedWaiterTaskIds:h.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:h.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:h.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:h.pendingMergeRetryTaskIds,testQueue:h.testQueue,mergeQueue:h.mergeQueue,performancePlan:h.performancePlan})}function we(h,L){if(t){v(`${h}\uFF1A${L}`);return}Ln(I),I.className="tree-page",I.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(h)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(L)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let ne=document.getElementById("retryBootBtn");ne&&(ne.onclick=()=>{be(!1,!0)})}function Le(h){return!!(h&&h.hasActiveRepository!==!1&&h.snapshot)}function Se(){if(!t)return;let h=t.repositories||[],L=document.getElementById("menuRepoMgrMeta");L&&(L.textContent=h.length>0?`${h.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let ne=document.getElementById("menuPerfPlanMeta");if(ne){let Ne=t.performancePlan;Ne?Ne.enabled?Ne.nextTrigger?ne.textContent=`\u4E0B\u6B21 ${Ne.nextTrigger.displayText}`:ne.textContent=Ne.presets.length>0?`${Ne.presets.length} \u9884\u8BBE`:"":ne.textContent="\u5DF2\u505C\u7528":ne.textContent=""}if(!Le(t)){w.textContent=h.length>0?`\u9009\u62E9\u4ED3\u5E93 (${h.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",l.classList.add("hidden"),re.classList.add("hidden"),_||k!=="normal"?yt([]):M.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Ne=(t.adapters||[]).filter(os=>os.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${Ne}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",b.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),C.textContent="\u5DF2\u5F52\u6863 (0)",C.classList.add("hidden"),D.classList.contains("hidden")||Jn(D,t,ke),N.classList.contains("hidden")||Zn(N,t,Ot);return}l.classList.remove("hidden"),re.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:de,testQueue:Pe,mergeQueue:Ee}=t;w.textContent=`${de.repositoryName} \xB7 ${de.baseBranch} \u25BE`;let et=Math.max(1,de.totalLogicalProcessors??16),mt=de.testMaxCpuCores??0,lt=mt>0&&mt<et?`${mt}\u6838`:"\u6EE1\u6838",Bt=document.getElementById("slotLiveDot");Bt.className=de.dispatchPaused?"live-dot is-warn":de.activeSlotCount>0?"live-dot is-run":"live-dot";let $t=t.performancePlan?.currentMaxCpuPerformancePercent,Mt=$t!=null&&$t<100?` \xB7 CPU ${$t}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${de.activeSlotCount}/${de.maxConcurrency} \xB7 ${lt}${Mt}`;let ft=t.performancePlan?.recentEvents?.[0];J?ft&&ft.eventId!==q&&(q=ft.eventId,ft.triggerSource==="schedule"&&v(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${ft.presetName}\u300D\uFF1A${ft.summary}`)):(J=!0,q=ft?.eventId||null);let Ut=Ee?.active,De=Ee?.queued?.length??0,tn=Pe?.running||[],Qt=Pe?.queued?.length??0,Te=document.getElementById("queueLiveDot"),Ze=document.getElementById("queuePillText");if(b.classList.remove("is-active","is-test-running","is-warn"),Ut){b.classList.add("is-active"),Te.className="live-dot is-merge";let Ne=De+Qt;Ze.textContent=`\u5408\u5165 #${Ut.taskId} ${Ut.stageLabel}${Ne>0?` (+${Ne})`:""}`}else if(tn.length>0){b.classList.add("is-test-running"),Te.className="live-dot is-test";let Ne=tn[0],os=(Ne.totalStepCount||0)>0?` ${Math.min(Ne.currentStepIndex||(Ne.completedStepCount||0)+1,Ne.totalStepCount)}/${Ne.totalStepCount}`:"",ao=Ne.estimatedRemainingMs?` ~${Ve(Ne.estimatedRemainingMs)}`:"",Hs=Math.max(0,tn.length-1)+Qt+De;Ze.textContent=`\u6D4B\u8BD5 #${Ne.taskId}${os}${ao}${Hs>0?` (+${Hs})`:""}`}else De>0||Qt>0?(b.classList.add("is-warn"),Te.className="live-dot is-warn",Ze.textContent=`\u961F\u5217\u7B49\u5F85 ${De+Qt}`):(Te.className="live-dot",Ze.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let Tt=document.getElementById("pauseDispatchBtn");Tt.innerHTML=de.dispatchPaused?`${le("play",12)}<span>\u6062\u590D</span>`:`${le("pause",12)}<span>\u6682\u505C</span>`,Tt.className=de.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let nn=de.scheduledTasks||[],hn=nn.filter(Ne=>Ne.hasOverlapWarning),As=nn.filter(Ne=>Ne.enabled).length;document.getElementById("menuScheduleMeta").textContent=hn.length>0?`\u26A0 ${hn.length} \u544A\u8B66`:As>0?`${As} \u542F\u7528`:"";let ss=document.getElementById("toolsAlertBadge");hn.length>0?(ss.textContent=String(hn.length),ss.classList.remove("hidden")):ss.classList.add("hidden");let eo=de.archivedTaskCount??0;C.textContent=`\u5DF2\u5F52\u6863 (${eo})`,C.classList.toggle("hidden",o!=="board");let to=It(de.tags||[]),no=p.selectedTagId!==null?String(p.selectedTagId):"";ie.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...to.map(Ne=>`<option value="${Ne.tag.id}">${"\u3000".repeat(Ne.depth)}${s(Ne.tag.name)}</option>`)].join(""),ie.value=no;let sn=0;p.timePreset!=="all"&&sn++,p.filterTerminalOnly||sn++,p.includeChildTags||sn++,G.textContent=String(sn),G.classList.toggle("hidden",sn===0);let so=sn>0||!!p.search.trim()||p.selectedTagId!==null;H.classList.toggle("hidden",!so);let as=de.activeTotalTaskCount??de.tasks.filter(Ne=>!Ne.isArchived).length,Rs=de.tasks.filter(Ne=>!Ne.isArchived).length;he.textContent=Rs===as?`\u6D3B\u8DC3 ${as} \u6761`:`\u663E\u793A ${Rs} / ${as} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),yt(hn),Gt(),z.classList.contains("hidden")||ks(z,t,ke),D.classList.contains("hidden")||Jn(D,t,ke),N.classList.contains("hidden")||Zn(N,t,Ot)}function yt(h){if(_){M.classList.add("is-reconnecting"),M.classList.remove("hidden"),M.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(f||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let Ee=M.querySelector("#alertOpenUpdateModalBtn");Ee&&(Ee.onclick=()=>je.open());return}if(k==="restarting"){M.classList.add("is-reconnecting"),M.classList.remove("hidden"),M.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(x||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let Ee=M.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Ye.open());return}if(k==="stopped"){M.classList.remove("is-reconnecting"),M.classList.remove("hidden"),M.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${le("power",12)}<span>${s(x||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let Ee=M.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Ye.open());let et=M.querySelector("#alertReconnectSystemBtn");et&&(et.onclick=()=>{Ye.reconnect()});return}if(M.classList.remove("is-reconnecting"),!t||!Le(t)){M.classList.add("hidden"),M.innerHTML="";return}let{snapshot:L}=t,ne=[];L.mergeLockTaskId&&ne.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${L.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${le("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${L.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Ee of h)ne.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Ee.lastTaskId||0}" title="${s(Ee.overlapWarningMessage||"")}">
          ${le("alert",12)}<span>\u5B9A\u65F6\u300C${s(Ee.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Ee.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let de=L.staleSessionTaskIds||[];if(de.length>0&&ne.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${de[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${le("alert",12)}<span>${de.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${de.slice(0,3).join(", #")}${de.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),ne.length===0){M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML=`
      <div class="alert-strip-items">${ne.join("")}</div>
      ${h.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,M.querySelectorAll("[data-alert-unlock-lock]").forEach(Ee=>{Ee.onclick=()=>{let et=Number(Ee.dataset.alertUnlockLock);(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${et} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&ke.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),M.querySelectorAll("[data-alert-schedule-task]").forEach(Ee=>{Ee.onclick=()=>{let et=Number(Ee.dataset.alertScheduleTask);et>0?ze(et,!1):t&&it.open(t)}}),M.querySelectorAll("[data-alert-jump-task]").forEach(Ee=>{Ee.onclick=()=>{ze(Number(Ee.dataset.alertJumpTask),!1)}});let Pe=M.querySelector("#alertOpenScheduleBtn");Pe&&(Pe.onclick=()=>{t&&it.open(t)})}function Gt(){if(!t||!Le(t)||o!=="board"){W.classList.add("hidden"),W.innerHTML="";return}let h=t.snapshot.tasks||[],L=new Map(h.map(Te=>[Te.id,Te]));for(let Te of[...c])L.has(Te)||c.delete(Te);if(c.size===0){W.classList.add("hidden"),W.innerHTML="";return}let ne=[...c].map(Te=>L.get(Te)).filter(Te=>!!Te),de=ne.filter(Te=>Te.status!=="Done"&&Te.status!=="Cancelled"),Pe=ne.filter(Te=>!Te.isArchived&&Te.status==="Draft"),Ee=ne.filter(Te=>!Te.isArchived&&(Te.status==="Failed"||Te.status==="Cancelled")),et=ne.filter(Te=>!Te.isArchived),mt=ne.filter(Te=>!!Te.isArchived),lt=ne.filter(Te=>!Te.isArchived&&Te.status!=="Done"&&Te.status!=="Cancelled"),Bt=h.filter(Te=>!Te.isArchived&&["Draft","Blocked","Queued"].includes(Te.status));W.classList.remove("hidden"),W.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${ne.length}</strong> \u6761\u5DE5\u5355</span>
        ${Bt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${Bt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${h.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${de.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${le("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${de.length>0?` (${de.length})`:""}</span></button>
        ${Pe.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${le("play",12)}<span>\u53D1\u5E03 (${Pe.length})</span></button>`:""}
        ${Ee.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${le("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${Ee.length})</span></button>`:""}
        ${et.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863 (${et.length})</span></button>`:""}
        ${mt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive-restore",12)}<span>\u6062\u590D (${mt.length})</span></button>`:""}
        ${lt.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${le("x",12)}<span>\u64A4\u9500 (${lt.length})</span></button>`:""}
      </div>
    `;let $t=W.querySelector("#batchSelectNotStartedBtn");$t&&($t.onclick=()=>{c.clear();for(let Te of Bt)c.add(Te.id);ut()}),W.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Te of h)c.add(Te.id);ut()},W.querySelector("#batchClearSelectionBtn").onclick=()=>{c.clear(),g=null,ut()};let Mt=W.querySelector("#batchOpenEditBtn");Mt&&(Mt.onclick=()=>{t&&ne.length>0&&vt.open(t,ne)});let ft=W.querySelector("#batchPublishBtn");ft&&(ft.onclick=()=>{(async()=>{try{let Te=await e.batchUpdateTasks({taskIds:Pe.map(Ze=>Ze.id),publishDrafts:!0});v(Te.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${Te.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(Te){v(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${Te.message}`)}})()});let Ut=W.querySelector("#batchRetryBtn");Ut&&(Ut.onclick=()=>{(async()=>{let Te=0,Ze=0;for(let Tt of Ee)try{await e.retryTask(Tt.id),Te++}catch{Ze++}v(Ze===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${Te} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${Te} \u6761\u5DE5\u5355\uFF0C${Ze} \u6761\u5931\u8D25`),c.clear(),await be(!1,!0)})()});let De=W.querySelector("#batchArchiveBtn");De&&(De.onclick=()=>{(async()=>{if(await _e(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${et.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ze=et.map(nn=>nn.id),Tt=await e.archiveTasksBatch(Ze,!0);i!==null&&Ze.includes(i)&&Be(),v(Tt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ze.length} \u6761\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(Ze){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ze.message}`)}})()});let tn=W.querySelector("#batchUnarchiveBtn");tn&&(tn.onclick=()=>{(async()=>{try{let Te=mt.map(Tt=>Tt.id),Ze=await e.archiveTasksBatch(Te,!1);v(Ze.message||`\u5DF2\u6279\u91CF\u6062\u590D ${Te.length} \u6761\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(Te){v(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${Te.message}`)}})()});let Qt=W.querySelector("#batchCancelBtn");Qt&&(Qt.onclick=()=>{(async()=>{if(!await _e(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${lt.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ze=0,Tt=0;for(let nn of lt)try{await e.cancelTask(nn.id,"KeepDependentsBlocked",!1),Ze++}catch{Tt++}v(Tt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355\uFF0C${Tt} \u6761\u5931\u8D25`),c.clear(),await be(!1,!0)})()})}function ut(){if(t){if(Se(),!Le(t)){W.classList.add("hidden"),Ln(I),$a(I,t,e,{onRepositoryChanged:async()=>{ve(),await be(!1,!0)},onUserConfigUpdated:async()=>{await be(!1,!0)},onOpenWorkflowLibrary:()=>{ee.open()},onOpenSessionLocal:()=>{pe.open()}});return}o==="board"?Ga(I,t,{archivedSectionExpanded:r,collapsedTaskIds:d,selectedTaskIds:c},{onSelectTask:h=>{ze(h,!1)},onToggleTaskSelection:(h,L,ne,de)=>{if(ne&&g!==null&&de.length>0){let Pe=de.indexOf(g),Ee=de.indexOf(h);if(Pe>=0&&Ee>=0){let et=Math.min(Pe,Ee),mt=Math.max(Pe,Ee);for(let lt=et;lt<=mt;lt++)L?c.add(de[lt]):c.delete(de[lt])}else L?c.add(h):c.delete(h)}else L?c.add(h):c.delete(h);g=h,ut()},onToggleSectionSelection:(h,L)=>{for(let ne of h)L?c.add(ne):c.delete(ne);ut()},onOpenTaskFolder:h=>{(async()=>{try{let L=await e.openTaskStorageFolder(h);v(L.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${h} \u6587\u4EF6\u7A7A\u95F4`)}catch(L){v(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${L.message}`)}})()},onForceWake:h=>{(async()=>{try{await e.forceWake(h,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${h} \u5DF2\u5F3A\u5236\u5524\u9192`),await be(!1,!0)}catch(L){v(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${L.message}`)}})()},onApprovePlan:h=>{(async()=>{try{await e.approvePlan(h,!0),v(`\u5DE5\u5355 #${h} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await be(!1,!0)}catch(L){v(`\u6279\u51C6\u5931\u8D25\uFF1A${L.message}`)}})()},onRetryTask:h=>{(async()=>{try{await e.retryTask(h),v(`\u5DE5\u5355 #${h} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await be(!1,!0)}catch(L){v(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${L.message}`)}})()},onStartTaskNow:h=>{(async()=>{try{await e.startTaskNow(h),v(`\u5DE5\u5355 #${h} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await be(!1,!0)}catch(L){v(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${L.message}`)}})()},onArchiveTask:(h,L)=>{(async()=>{try{let ne=await e.archiveTask(h,L);v(ne.message||(L?`\u5DE5\u5355 #${h} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${h} \u5DF2\u53D6\u6D88\u5F52\u6863`)),L&&i===h&&Be(),await be(!1,!0)}catch(ne){v(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ne.message}`)}})()},onBulkArchiveDone:h=>{h.length&&(async()=>{v(`\u6B63\u5728\u5F52\u6863 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let L=await e.archiveTasksBatch(h,!0);i!==null&&h.includes(i)&&Be(),v(L.message||`\u5DF2\u5F52\u6863 ${L.archivedTaskCount??h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await be(!1,!0)}catch(L){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${L.message}`)}})()},onToggleTreeNode:h=>{d.has(h)?d.delete(h):d.add(h),ut()},onSetTreeCollapsedAll:(h,L)=>{for(let ne of h)L?d.add(ne):d.delete(ne);ut()},onToggleArchivedSection:()=>{r=!r,be(!1,!0)}}):(Ln(I),n?Za(I,n,t.snapshot.tags||[],{onSelectTask:h=>{ze(h,!1)},includeArchived:u,onToggleIncludeArchived:()=>{u=!u,be(!1,!0)},rangePreset:p.timePreset!=="all"?p.timePreset==="custom"?"custom":p.timePreset:y,onChangeRangePreset:h=>{y=h,p.timePreset!=="all"&&(p.timePreset="all",fe.value="all",V.classList.add("hidden")),be(!1,!0)},ledgerReport:a}):(I.className="tree-page",I.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),pn(),Ke.refresh(t),vt.refresh(t),wt.refresh(t),ge.refresh(t),it.refresh(t)}}function gn(h,L){if($.delete(h),$.set(h,L),$.size>40){let ne=$.keys().next().value;ne!==void 0&&$.delete(ne)}}function ns(h){let L=t?.snapshot;if(!L)return null;let ne=L.tasks||[],de=ne.find(De=>De.id===h);if(!de)return null;let Pe=new Map(ne.map(De=>[De.id,De])),Ee=new Map((L.tags||[]).map(De=>[De.id,De])),et=de.parentTaskId?Pe.get(de.parentTaskId)??null:null,mt=ne.filter(De=>De.parentTaskId===h),lt=ne.filter(De=>(De.dependencyIds||[]).includes(h)),Bt=(de.dependencyIds||[]).map(De=>Pe.get(De)).filter(De=>!!De).map(De=>({taskId:De.id,title:De.title,status:De.status,mergedCommitHash:De.mergedCommitHash??null})),$t=(de.tagIds||[]).map(De=>Ee.get(De)).filter(De=>!!De),Mt=t?.testQueue,Ut=[...Mt?.running||[],...Mt?.queued||[],...Mt?.recentCompleted||[]].find(De=>De.taskId===h)??null;return{detail:{task:de,parentTask:et,subtasks:mt,subtaskProgress:L.subtaskProgressByTaskId?.[String(h)]??null,tags:$t,prerequisites:Bt,dependents:lt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:L.unreadMessageCounts?.[String(h)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(h),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(h),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(h),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(h),isStaleSession:(L.staleSessionTaskIds||[]).includes(h),sessionActivity:L.sessionActivities?.[String(h)]??null,latestTestRun:Ut}}function Z(h){let L=new Map((t?.snapshot.tasks||[]).map(Pe=>[Pe.id,Pe])),ne=t?.mergeQueue?.active??null,de=t?.mergeQueue?.queued?.find(Pe=>Pe.taskId===h.detail.task.id);aa(h,e,{onRefresh:()=>be(!0,!0),onSelectTask:Pe=>{ze(Pe,!1)},onEditTask:(Pe,Ee)=>{t&&Ke.openEdit(t,Pe,Ee)},onCreateSubtask:Pe=>{t&&Ke.openCreate(t,Pe)},onOpenDocument:Pe=>{He.openDocument(Pe)},onOpenTaskLogs:Pe=>{Je.openLiveLogs(Pe)},onOpenTestLogFile:Pe=>{let Ee=Pe.startsWith("run-")?`${Pe}.log`:`run-${Pe}.log`;Je.openLogFile("test",Ee)},onCloseDrawer:Be},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:L,activeMerge:ne,mergeQueueEntry:de}),pn()}async function ze(h,L){if(L){let de=document.getElementById("detailDrawer");if(!de||de.classList.contains("hidden"))return}let ne=++m;if(i=h,!L){let de=$.get(h),Pe=de??ns(h);if(Pe&&(Z(Pe),!de)){let Ee=document.getElementById("detailSlotEvents");Ee&&(Ee.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let de=await e.getTask(h);if(ne!==m||i!==h)return;gn(h,de),Z(de)}catch(de){if(_||k!=="normal")return;!L&&ne===m&&i===h&&v(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${de.message}`)}}async function be(h=!1,L=!1){if(!B&&!(h&&k==="stopped")){B=!0;try{let ne=ds(p,r),de=await e.getSnapshot(ne),Pe=ye(de),Ee=L||!t||Pe!==S;t=de,S=Pe;let et=!1;if(o==="timeline"&&Le(t)){let mt=p.timePreset==="all"?{...p,timePreset:y}:p,lt=ds(mt,u),[Bt,$t]=await Promise.all([e.getTimeline(lt),e.getLedgerAnalytics({fromUtc:lt.fromUtc,toUtc:lt.toUtc}).catch(()=>null)]),Mt=JSON.stringify(Bt),ft=JSON.stringify($t);et=L||!n||Mt!==F||ft!==O,n=Bt,a=$t,F=Mt,O=ft}Ee||et?ut():Se(),i!==null&&Le(t)&&await ze(i,!0),ee.refreshIfOpen(),pe.refreshIfOpen()}catch(ne){if(_||k!=="normal")return;let de=ne.message||String(ne);t?h||v(`\u5237\u65B0\u5931\u8D25\uFF1A${de}`):we("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",de)}finally{B=!1}}}let tt=(h,L,ne,de="auto")=>{let Pe=h.classList.contains("hidden");if(ue(h),!Pe){h.classList.add("hidden");return}ne&&ne(),h.classList.remove("hidden"),ya(h,L,de)},Ot={onSwitchRepo:async h=>{try{let L=await e.switchRepository(h);v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${L.repository.name}`),ve(),await be(!1,!0)}catch(L){v(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${L.message}`)}},onOpenManager:h=>{Re.open(t,h)}};w.onclick=h=>{h.stopPropagation(),tt(N,w,()=>{t&&Zn(N,t,Ot)},"left")},b.onclick=h=>{if(h.stopPropagation(),!Le(t)){Re.open(t,"repos");return}tt(z,b,()=>{t&&ks(z,t,ke)},"right")},T.onclick=h=>{h.stopPropagation(),tt(D,T,()=>{t&&Jn(D,t,ke)},"right")},P.onclick=h=>{h.stopPropagation(),tt(A,P,void 0,"right")},Q.onclick=h=>{h.stopPropagation(),tt(E,Q,void 0,"left")},window.addEventListener("resize",()=>ue()),document.addEventListener("click",h=>{let L=h.target;!N.contains(L)&&!z.contains(L)&&!D.contains(L)&&!A.contains(L)&&!E.contains(L)&&ue()}),U.onclick=()=>{be(!1,!0)},Y.onclick=()=>{ue(),Le(t)&&Ke.openCreate(t,null)},K.onclick=()=>{ue(),pe.open()},C.onclick=()=>{ue(),We()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{ue(),ee.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{ue(),pe.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ue(),Re.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ue(),Fe()},document.getElementById("menuTestProfilerBtn").onclick=()=>{ue(),Le(t)?Ge.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ue(),Ue()},document.getElementById("menuScheduleBtn").onclick=()=>{ue(),Le(t)?it.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{ue(),Le(t)?wt.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{ue(),Le(t)?ge.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{ue(),Je.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{ue(),je.open()},document.getElementById("menuSystemBtn").onclick=()=>{ue(),Ye.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(ue(),!Le(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Ce("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Ie("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Ie("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Ie("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Ie("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Ie("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let h=document.getElementById("confirmFastForwardBtn"),L=document.getElementById("fastForwardCleanUntracked").checked;h.disabled=!0,h.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(L).then(ne=>(Ie("fastForwardModal"),v(ne.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),be(!1,!0))).catch(ne=>{v(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${ne.message}`)}).finally(()=>{h.disabled=!1,h.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Wn("detailDrawer","button")};let St=h=>{o!==h&&(o=h,ut(),h==="timeline"&&be(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>St("board"),document.getElementById("viewTimelineBtn").onclick=()=>St("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let h=!t.snapshot.dispatchPaused;ke.onUpdateRuntime(h).then(()=>{v(h?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},fe.onchange=()=>{p.timePreset=fe.value,V.classList.toggle("hidden",p.timePreset!=="custom"),be(!1,!0)},ae.onchange=()=>{p.customFrom=ae.value,be(!1,!0)},me.onchange=()=>{p.customTo=me.value,be(!1,!0)},$e.onchange=()=>{p.filterTerminalOnly=$e.checked,be(!1,!0)},ie.onchange=()=>{p.selectedTagId=ie.value?Number(ie.value):null,be(!1,!0)},ce.onchange=()=>{p.includeChildTags=ce.checked,be(!1,!0)},oe.oninput=()=>{p.search=oe.value,window.clearTimeout(R),R=window.setTimeout(()=>{be(!0,!0)},250)},H.onclick=()=>{p.timePreset="all",p.customFrom="",p.customTo="",p.filterTerminalOnly=!0,p.search="",p.selectedTagId=null,p.includeChildTags=!0,fe.value="all",V.classList.add("hidden"),ae.value="",me.value="",$e.checked=!0,ie.value="",ce.checked=!0,oe.value="",be(!1,!0)},document.getElementById("attachForm").addEventListener("submit",h=>{h.preventDefault(),(async()=>{try{let L=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Ie("attachModal"),v(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${L.id}`),await be(!1,!0)}catch(L){v(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${L.message}`)}})()}),window.addEventListener("keydown",h=>{if(h.key==="Escape"){ue(),is()===null&&c.size>0&&(c.clear(),g=null,ut());return}if(is()!==null)return;let L=h.target?.tagName;L==="INPUT"||L==="TEXTAREA"||L==="SELECT"||h.ctrlKey||h.metaKey||h.altKey||(h.key==="/"?(h.preventDefault(),oe.focus(),oe.select()):h.key==="1"?St("board"):h.key==="2"&&St("timeline"))}),window.addEventListener("error",h=>{we("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",h.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",h=>{if(_||k!=="normal")return;let L=h.reason instanceof Error?h.reason.message:String(h.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");we("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",L)}),(async()=>{try{await e.connect(h=>{t=h,S=ye(h),ut()},()=>{be(!0,!1)},h=>{let L=document.getElementById("bootSubText");L&&!t&&(L.textContent=h)}),t||await be(!1,!0),je.loadInitialStatus()}catch(h){we("\u8FDE\u63A5 AgentBoard \u5931\u8D25",h.message||String(h))}})()}function ht(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function se(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var ts=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return se(`/api/board${ht(t)}`)}listArchivedTasks(t){return se(`/api/tasks/archived${ht(t)}`)}getTask(t){return se(`/api/tasks/${t}`)}createTask(t){return se("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return se(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return se("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return se("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return se(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return se(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return se(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return se(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return se(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return se(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return se(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return se(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return se(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return se(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return se("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return se(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return se(`/api/workflows${ht(t)}`)}getWorkflow(t){return se(`/api/workflows/item${ht({ref:t})}`)}validateWorkflow(t){return se("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return se("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return se("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return se(`/api/workflows/item${ht({ref:t,layer:n})}`,{method:"DELETE"})}listWorkflowRuns(t={}){return se(`/api/workflows/runs${ht({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return se("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return se(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return se(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return se(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return se(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return se(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return se(`/api/analytics/timeline${ht(t)}`)}getLedgerAnalytics(t={}){return se(`/api/analytics/ledger${ht(t)}`)}inspectCommits(t){return se(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return se(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return se(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return se(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return se(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return se(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return se(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return se(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return se(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return se(`/api/logs${ht(t)}`)}listLogFiles(t="all"){return se(`/api/logs/files${ht({kind:t})}`)}readLogFileTail(t,n,a=400){return se(`/api/logs/files/content${ht({kind:t,file:n,tailLines:a})}`)}createTag(t){return se("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return se(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return se(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return se("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return se("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return se(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return se("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return se("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return se("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return se("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return se("/api/performance-plans")}setPerformancePlanEnabled(t){return se("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return se("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return se(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return se(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return se("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return se(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return se(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return se("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return se("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return se(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return se(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return se(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return se(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return se(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return se("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return se("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return se(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return se(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return se("/api/repos")}addOrCreateRepository(t){return se("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return se(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return se(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return se(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return se("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return se(`/api/fs/browse${ht({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return se("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return se("/api/update/status")}checkForUpdates(){return se("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return se("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return se("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return se("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return se("/api/system/status")}restartSystem(){return se("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return se("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return se(`/api/tests/profiler${ht({top:t,recentRuns:n})}`)}previewSmartTest(t){return se(`/api/tests/smart-config/preview${ht({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return se("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Xa(new ts);})();
