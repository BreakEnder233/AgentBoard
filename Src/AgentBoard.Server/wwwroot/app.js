(()=>{var no={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function le(e,t=14,n=""){let a=no[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var so=1e3,ao=10,An=new Map,ot=[],gn=new Map,As=!1;function ss(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Rs(){ot.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(so+t*ao))})}function oo(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Hs(){As||(As=!0,window.addEventListener("keydown",e=>{if(ot.length===0)return;let t=ot[ot.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){ot.pop();return}if(e.key==="Escape"){if(An.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Rn(t.id,"escape");return}if(e.key==="Tab"){let a=ss(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ae(e){Hs(),An.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;gn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{gn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=gn.get(e.id)===!0;gn.set(e.id,!1),a&&n.target===t&&Rn(e.id,"backdrop")}))}function Be(e,t){Hs(),An.has(e)||Ae({id:e});let n=document.getElementById(e);if(!n)return;let a=ot.findIndex(r=>r.id===e),i=null;if(a>=0)i=ot[a].openerEl,ot.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(ot.push({id:e,openerEl:i}),Rs(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||ss(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function xe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),gn.delete(e);let n=ot.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=ot[n].openerEl,ot.splice(n,1)),Rs(),a&&a.isConnected&&ot.length===0)a.focus();else if(ot.length>0){let i=document.getElementById(ot[ot.length-1].id);i&&!i.contains(document.activeElement)&&ss(i)[0]?.focus()}}function Rn(e,t="button"){let n=An.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(oo(a),v(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||xe(e)):xe(e),!0)}function Tt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function as(){for(let e=ot.length-1;e>=0;e--){let t=ot[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Xe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var tt={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},sn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Fs={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function Hn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"\u5F85\u5BA1\u6279":tt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function Et(e){return e?e.slice(0,10):""}function Fe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Wn(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function os(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function nt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function qe(e){return e==null||!Number.isFinite(e)?"":nt(Math.max(0,e)/1e3)}function Dn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${nt(t)}`}var Ws=4500,ro=1e4;function io(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function v(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??io(e),i=t?.durationMs??(a?ro:Ws);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ws)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let d=a?`<span class="toast-icon toast-icon-err">${le("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${le("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${le("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function ut(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){v(e);return}navigator.clipboard.writeText(e).then(()=>v(`${t}\uFF1A${e}`)).catch(()=>v(e))}function St(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let d=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(d)||[];c.push(r),t.set(d,c)}for(let r of t.values())r.sort((d,c)=>d.sortOrder-c.sortOrder||d.id-c.id);let a=[],i=new Set,o=(r,d,c)=>{let h=t.get(r)||[];for(let u of h){if(i.has(u.id))continue;i.add(u.id);let y=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:d,fullPath:y}),o(u.id,d+1,y)}};return o(null,0,""),a}function rs(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var hn=null,Ds=!1;function _e(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),h=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!d||!c||!h?Promise.resolve(!1):(hn&&hn(!1),Ds||(Ds=!0,Ae({id:"confirmModal",onClose:()=>{hn?.(!1)}})),o.textContent=t,r.textContent=e,d.textContent=n,d.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let y=!1,$=m=>{y||(y=!0,hn=null,d.onclick=null,c.onclick=null,h.onclick=null,xe("confirmModal"),u(m))};hn=$,d.onclick=()=>$(!0),c.onclick=()=>$(!1),h.onclick=()=>$(!1),Be("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function vn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function yn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function lo(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function co(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let d of t){let c=d.trim();if(!c||c.startsWith("#"))continue;let h=d.length-d.trimStart().length;if(!a){h===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,i=h);continue}if(h<=i)break;let u=lo(c),y=u.indexOf(":");if(y<=0)continue;let $=u.slice(0,y).trim(),m=u.slice(y+1).trim();r===null||h<=o?(r&&n.push(r),o=h,r={name:yn($),type:"string",required:!1,defaultValue:m?yn(m):void 0}):r&&($==="type"&&m?r.type=yn(m):$==="required"?r.required=m.toLowerCase()==="true":$==="default"&&m!=="null"&&m!=="~"?r.defaultValue=yn(m):$==="description"&&m&&(r.description=yn(m)))}return r&&n.push(r),n}function uo(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Bt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Ct(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(d=>!d.kind||d.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(d=>d.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let d of i)o.push(`<option value="${s(d.canonicalRef)}">${s(uo(d))}</option>`);return o.join("")}function Ot(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",d=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",h=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${d} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(h)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>`}function mt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function Ut(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var is=new Map,ls=new Map;function ds(){is.clear(),ls.clear()}function cs(e){switch(e){case"Completed":return{cls:"tag-hash",label:"\u5DF2\u5B8C\u6210"};case"WaitingApproval":return{cls:"tag-warn",label:"\u5F85\u4EBA\u5DE5\u5BA1\u6279"};case"Running":return{cls:"tag-wf",label:"\u8FD0\u884C\u4E2D"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"\u5DF2\u5347\u7EA7":"\u5931\u8D25"};case"Cancelled":return{cls:"",label:"\u5DF2\u53D6\u6D88"};default:return{cls:"",label:e||"\u672A\u77E5"}}}function us(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"\u2713",label:"\u5DF2\u5B8C\u6210"};case"Running":return{cls:"is-running",icon:"\u25CF",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{cls:"is-approval",icon:"\u23F3",label:"\u5F85\u5BA1\u6279"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"\u2715",label:e==="Escalated"?"\u5347\u7EA7\u4E2D\u65AD":"\u5931\u8D25"};case"Cancelled":return{cls:"is-cancelled",icon:"\u2298",label:"\u5DF2\u4E2D\u6B62"};default:return{cls:"is-pending",icon:"\u25CB",label:"\u5F85\u6267\u884C"}}}async function Lt(e,t,n=!1){let a=t??"__global__";if(!n){let r=is.get(a);if(r)return r}let o=(await e.listWorkflows({kind:"workflow"})).workflows||[];return is.set(a,o),o}async function At(e,t,n=!1){if(!t)return[];let a=n?void 0:ls.get(t);if(a)return a;let i=await e.getWorkflow(t),o=co(i.yamlContent);return ls.set(t,o),o}var on=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function kn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function bn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=Xe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),d=a?.model?.trim()||t,h=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:d,modelDisplayName:h?.displayName||d}}function rn(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=kn(o),d=on.map(h=>{let u=bn(t,h.key),y=u.isConfigured&&u.adapterName.toLowerCase()===i&&u.model.toLowerCase()===o,$=r===h.key&&(i==="auto"||i===""||!u.isConfigured),m=y||$,B=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",H=u.isConfigured?`${h.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${h.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${h.badgeClass}${m?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${h.key}" title="${s(H)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(h.label)}</span>
          ${m?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(B)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${le("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(h=>{h.onclick=()=>{let u=h.dataset.tierKey,y=bn(t,u);a.onSelectTier(u,y)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var po={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function mo(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function fo(e){return po[e]||e||"\u6A21\u578B"}var an=null;function gt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",d=!!t.includeTierOptions,c=t.allowCustom!==!1,h=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",y=!1,$=!1,m=!1,B=!1,H="",x=-1,D=null;e.classList.add("ms-host");let U=()=>a&&a!=="auto"&&a!=="tier"?a:Xe(n),j=()=>{let l=U();return n?.adapters?.find(w=>w.name.toLowerCase()===l.toLowerCase())||null},Z=()=>{let l=U();if(!n?.modelsByAdapter)return[];let w=n.modelsByAdapter[l];if(w)return w;let T=Object.keys(n.modelsByAdapter).find(I=>I.toLowerCase()===l.toLowerCase());return T?n.modelsByAdapter[T]:[]},V=()=>{let l=[],w=new Set;if(d)for(let I of on){let Y=bn(n,I.key),q=Y.isConfigured?`\u2192 ${Y.adapterDisplayName} / ${Y.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${Y.adapterDisplayName})`;l.push({group:"tier",value:I.key,displayName:`${I.label} \u6863\u4F4D`,subtitle:I.key,description:`${I.shortDesc} ${q}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:I.key}),w.add(I.key.toLowerCase())}let T=Z();for(let I of T){let Y=I.modelId.toLowerCase();d&&w.has(Y)||(w.add(Y),l.push({group:mo(I),value:I.modelId,displayName:I.displayName||I.modelId,subtitle:I.displayName&&I.displayName!==I.modelId?I.modelId:"",description:I.description||"",sourceLabel:fo(I.source)}))}return l},f=l=>{if(!l)return null;let w=V(),T=w.find(I=>I.value.toLowerCase()===l.toLowerCase());if(T)return T;if(d){let I=kn(l);if(I)return w.find(Y=>Y.group==="tier"&&Y.value===I)||null}return null},g=l=>l?f(l)!==null:o,S=()=>{t.onChange?.(i,{isCustom:y||!!i&&!g(i),saveCustom:$})},p=()=>{B&&(B=!1,H="",x=-1,D&&(D.remove(),D=null),document.removeEventListener("mousedown",M,!0),document.removeEventListener("keydown",P,!0),window.removeEventListener("resize",N),an===p&&(an=null),k())},M=l=>{let w=l.target;w&&(e.contains(w)||D?.contains(w)||p())},P=l=>{B&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),p())},N=()=>{if(!D)return;let l=e.querySelector(".ms-trigger");if(!l)return;let w=l.getBoundingClientRect(),T=Math.max(w.width,280),I=Math.min(T,window.innerWidth-20),Y=Math.max(10,Math.min(w.left,window.innerWidth-I-10)),q=window.innerHeight-w.bottom-12,X=w.top-12,oe=q<220&&X>q,he=Math.max(160,Math.min(340,oe?X:q));D.style.width=`${I}px`,D.style.left=`${Y}px`,oe?(D.style.top="auto",D.style.bottom=`${window.innerHeight-w.top+4}px`):(D.style.bottom="auto",D.style.top=`${w.bottom+4}px`);let _=D.querySelector(".ms-list");_&&(_.style.maxHeight=`${Math.max(120,he-92)}px`)},F=(l,w=!1)=>{i=l,y=w,w||($=!1),p(),k(),S(),w&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},K=async()=>{let l=U();if(!(!l||m)){m=!0,k(),B&&A();try{let w=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[w.adapterName||l]:w.models||[]}),t.onModelsRefreshed?.(w.adapterName||l,w.models||[]),v(`\u5DF2\u5237\u65B0 ${l} \u6A21\u578B\u5217\u8868\uFF08${(w.models||[]).length} \u4E2A\uFF09`)}catch(w){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${w.message}`)}finally{m=!1,k(),B&&A()}}},O=()=>{let l=H.trim().toLowerCase(),w=[];o&&(!l||r.toLowerCase().includes(l)||"\u9ED8\u8BA4".includes(l)||"\u7559\u7A7A".includes(l))&&w.push({type:"empty"});for(let T of V())(!l||T.displayName.toLowerCase().includes(l)||T.value.toLowerCase().includes(l)||T.description.toLowerCase().includes(l)||T.sourceLabel.toLowerCase().includes(l))&&w.push({type:"entry",entry:T});return w},A=()=>{if(!D)return;let l=D.querySelector(".ms-list");if(!l)return;let w=O();if(w.length===0){l.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(H)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let T={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},I=[],Y=0,q=null;for(let X of w){if(X.type==="empty"){let pe=!y&&i==="",ke=Y===x;I.push(`
          <button type="button" class="ms-option${pe?" is-selected":""}${ke?" is-highlighted":""}" data-ms-idx="${Y}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${pe?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),Y++;continue}let{entry:oe}=X;oe.group!==q&&(q=oe.group,I.push(`<div class="ms-group-label">${s(T[oe.group])}</div>`));let he=!y&&i.toLowerCase()===oe.value.toLowerCase(),_=Y===x,ae=oe.tierKey?`<span class="ms-tier-tag tier-badge-${oe.tierKey}">${s(oe.tierKey.toUpperCase())}</span>`:"";I.push(`
        <button type="button" class="ms-option${he?" is-selected":""}${_?" is-highlighted":""}" data-ms-idx="${Y}" data-ms-val="${s(oe.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${ae}
              <span class="ms-option-name">${s(oe.displayName)}</span>
              ${oe.subtitle?`<span class="ms-option-id mono">${s(oe.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(oe.sourceLabel)}</span>
            </div>
            ${oe.description?`<div class="ms-option-desc">${s(oe.description)}</div>`:""}
          </div>
          ${he?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),Y++}l.innerHTML=I.join(""),l.querySelectorAll("[data-ms-val]").forEach(X=>{X.onclick=()=>{F(X.dataset.msVal??"",!1)}})},E=()=>{if(B){p();return}an&&an!==p&&an(),an=p,B=!0,H="",x=-1;let l=j(),w=!!l?.capabilities?.supportsDynamicModelSync,T=U();D=document.createElement("div"),D.className="ms-dropdown",D.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(l?.displayName||T||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${w?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(l?.displayName||T)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${le("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(D),A(),N(),k();let I=D.querySelector(".ms-search-input");I.oninput=()=>{H=I.value,x=0,A()},I.onkeydown=X=>{let oe=O();if(X.key==="ArrowDown")X.preventDefault(),oe.length>0&&(x=(x+1)%oe.length,A(),D?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(X.key==="ArrowUp")X.preventDefault(),oe.length>0&&(x=x<=0?oe.length-1:x-1,A(),D?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(X.key==="Enter"){X.preventDefault();let he=oe[x>=0?x:0];he?F(he.type==="empty"?"":he.entry.value,!1):c&&H.trim()&&F(H.trim(),!0)}};let Y=D.querySelector(".ms-dropdown-refresh");Y&&(Y.onclick=()=>{K()});let q=D.querySelector(".ms-custom-trigger");q&&(q.onclick=()=>{let X=H.trim()||i;F(X,!0)}),window.setTimeout(()=>I.focus(),0),document.addEventListener("mousedown",M,!0),document.addEventListener("keydown",P,!0),window.addEventListener("resize",N)},k=()=>{let w=!!j()?.capabilities?.supportsDynamicModelSync,T=f(i),I="";y?I=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?T?I=`
        <span class="ms-trigger-text">
          ${T.tierKey?`<span class="ms-tier-tag tier-badge-${T.tierKey}">${s(T.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(T.displayName)}</span>
          ${T.subtitle?`<span class="ms-trigger-id mono">${s(T.subtitle)}</span>`:""}
        </span>
      `:I=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:I=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${B?" is-open":""}" aria-expanded="${B?"true":"false"}">
          ${I}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${w?`<button type="button" class="btn btn-sm ms-refresh-btn${m?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${m?"disabled":""}>${le("refresh",13)}</button>`:""}
      </div>
      ${c&&y?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${h?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${$?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let Y=e.querySelector(".ms-trigger");Y.onclick=()=>E();let q=e.querySelector(".ms-refresh-btn");q&&(q.onclick=()=>{K()});let X=e.querySelector(".ms-custom-input");X&&(X.oninput=()=>{i=X.value.trim(),S()});let oe=e.querySelector(".ms-save-custom-cb");oe&&(oe.onchange=()=>{$=oe.checked,S()});let he=e.querySelector(".ms-back-picker-btn");he&&(he.onclick=()=>{y=!1,$=!1,k(),E()})};return k(),{getValue:()=>i.trim(),isCustomValue:()=>y||!!i.trim()&&!g(i.trim()),shouldSaveCustom:()=>y&&$,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(d=l.includeTierOptions),l.allowEmpty!==void 0&&(o=l.allowEmpty),l.value!==void 0&&(i=l.value,y=!1,$=!1),k(),B&&A()},destroy(){p(),e.innerHTML=""}}}function Ns(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),h=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),y=document.getElementById("beWorkflowWrap"),$=document.getElementById("beWorkflowId"),m=document.getElementById("beWorkflowMeta"),B=document.getElementById("beClearWorkflow"),H=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),D=document.getElementById("beRequireWalkthrough"),U=document.getElementById("bePreset"),j=document.getElementById("beParentTask"),Z=document.getElementById("beModelMode"),V=document.getElementById("beTierShortcutHost"),f=document.getElementById("beModelCustomWrap"),g=document.getElementById("beAdapter"),S=document.getElementById("beModelSelectorHost"),p=document.getElementById("beModelHint"),M=document.getElementById("beTagMode"),P=document.getElementById("beTagPickerWrap"),N=document.getElementById("beTagPicker"),F=document.getElementById("bePublishDraftsWrap"),K=document.getElementById("bePublishDrafts"),O=document.getElementById("bePublishDraftsLabel"),A=document.getElementById("beChangeSummary"),E=document.getElementById("submitBatchEditBtn"),k=null,l=[],w="keep",T=null,I=new Set,Y=null,q=[],X=[],oe=0,he=()=>{let J=ae();return J.length>0&&J.every(z=>!!z.workflowRunId)},_=async J=>{let Q=ae().some(Ue=>Ue.executionMode==="Workflow"||!!Ue.workflowId),ne=u.value==="Workflow"||u.value===""&&Q;y.classList.toggle("hidden",!ne);let ye=he();if(u.disabled=ye,$.disabled=ye||B.checked,B.disabled=ye||u.value==="Workflow",u.value==="Workflow"&&(B.checked=!1),!ne){m.textContent="",H.classList.add("hidden"),H.innerHTML="";return}let fe=++oe,Re=J!==void 0?J||"":$.value;try{q=await Lt(e,k?.activeRepositoryId)}catch{q=[]}if(fe!==oe)return;$.innerHTML=Ct(q,Re,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),$.value=Re;let Ee=q.find(Ue=>Ue.canonicalRef===Re);if(m.textContent=Ee?[Ee.description,Ee.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!Re||B.checked){X=[],H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{X=await At(e,Re)}catch{X=[]}fe===oe&&(H.innerHTML=Ot(X,{},ye,"be"),ve())},ae=()=>l.filter(J=>J.status!=="Done"&&J.status!=="Cancelled"),pe=(J,z)=>{let Q=J?.closest(".field");Q&&Q.classList.toggle("is-batch-modified",z)},ke=()=>{if(Z.value=w,f.classList.toggle("hidden",w!=="custom"),pe(Z,w!=="keep"),k){let z=Xe(k),Q=k.config?.defaultModel||"pro";w==="keep"?p.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":w==="default"?p.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${z} / ${Q}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:w==="tier"&&T?p.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${T.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:p.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}rn(V,k,{adapterName:w==="custom"?g.value:"auto",model:w==="tier"?T||"":w==="custom"&&Y?.getValue()||""},{onSelectTier:(z,Q)=>{w="tier",T=z,Q.isConfigured||v(`${z.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),ke(),ve()},onOpenTierConfig:n?()=>n():void 0});let J=V.querySelector(".tier-shortcut-bar");if(J){let z=document.createElement("button");z.type="button",z.className=`btn btn-xs${w==="keep"?" btn-primary":""}`,z.textContent=w==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",z.onclick=()=>{w="keep",T=null,ke(),ve()},J.prepend(z);let Q=document.createElement("button");Q.type="button",Q.className=`btn btn-xs${w==="default"?" btn-primary":""}`,Q.textContent=w==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Q.onclick=()=>{w="default",T=null,ke(),ve()},J.appendChild(Q)}},ie=(J,z)=>{if(!k)return;let Q=k.modelsByAdapter?.[J]||[],ne=z||Q[0]?.modelId||"";Y?Y.setState({boardState:k,adapterName:J,value:ne}):Y=gt(S,{transport:e,boardState:k,adapterName:J,value:ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ve()}})},me=()=>{let J=M.value;if(P.classList.toggle("hidden",!J),pe(M,!!J),!J||!k)return;let z=St(k.snapshot.tags||[]);if(z.length===0){N.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}N.innerHTML=z.map(({tag:Q,depth:ne})=>{let ye=I.has(Q.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ne*14+4}px;">
          <input type="checkbox" value="${Q.id}" ${ye} />
          <span class="color-dot" style="background:${s(Q.color)};"></span>
          <span>${s(Q.name)}</span>
        </label>
      `}).join(""),N.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let ne=Number(Q.value);Q.checked?I.add(ne):I.delete(ne),ve()}})},de=()=>{let z={taskIds:ae().map(fe=>fe.id)},Q=[],ne=c.value.trim();if(ne!==""&&(z.priority=Number(ne),Q.push(`\u4F18\u5148\u7EA7 \u2192 P${ne}`)),pe(c,ne!==""),u.value){z.executionMode=u.value;let fe=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";Q.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${fe}`)}if(pe(u,!!u.value),B.checked&&!B.disabled)z.clearWorkflowId=!0,z.clearWorkflowInputs=!0,Q.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A");else if($.value&&!y.classList.contains("hidden")&&(z.workflowId=$.value,Q.push(`\u5DE5\u4F5C\u6D41 \u2192 ${$.value}`),!he())){let fe=Ut(mt(H));fe&&(z.workflowInputs=fe,Q.push(`\u5DE5\u4F5C\u6D41\u53C2\u6570 (${Object.keys(fe).length} \u9879)`))}if(pe($,!!($.value||B.checked)),x.value&&(z.autoMerge=x.value==="true",Q.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${z.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),pe(x,!!x.value),D.value&&(z.requireWalkthrough=D.value==="true",Q.push(`Walkthrough \u2192 ${z.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),pe(D,!!D.value),w==="default")z.useDefaultModel=!0,Q.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(w==="tier"&&T)z.adapterName="auto",z.model=T,Q.push(`\u6A21\u578B \u2192 ${T.toUpperCase()} \u6863\u4F4D`);else if(w==="custom"){let fe=Y?.getValue()?.trim()||"";g.value&&fe&&(z.adapterName=g.value,z.model=fe,Q.push(`\u6A21\u578B \u2192 ${g.value} / ${fe}`))}U.value&&(z.verifyPreset=U.value,Q.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${U.value}`)),pe(U,!!U.value),j.value==="__clear__"?(z.clearParentTaskId=!0,Q.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):j.value&&(z.parentTaskId=Number(j.value),Q.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${j.value}`)),pe(j,!!j.value);let ye=M.value;return ye==="replace"?(z.tagIds=[...I],Q.push(`\u6807\u7B7E\u8986\u76D6 (${I.size} \u9879)`)):ye==="add"&&I.size>0?(z.addTagIds=[...I],Q.push(`\u8FFD\u52A0\u6807\u7B7E (+${I.size})`)):ye==="remove"&&I.size>0&&(z.removeTagIds=[...I],Q.push(`\u79FB\u9664\u6807\u7B7E (-${I.size})`)),K.checked&&!F.classList.contains("hidden")&&(z.publishDrafts=!0,Q.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:z,labels:Q}},ve=()=>{let J=ae(),{labels:z}=de();if(J.length===0){A.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",E.disabled=!0;return}if(z.length===0){A.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${J.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,E.disabled=!0;return}A.textContent=`\u5C06\u66F4\u65B0 ${J.length} \u6761\u5DE5\u5355\u7684 ${z.length} \u9879\u6539\u52A8\uFF1A${z.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,E.disabled=!1};c.oninput=ve,u.onchange=()=>{_(),ve()},$.onchange=()=>{_($.value),ve()},B.onchange=()=>{_(),ve()},H.oninput=ve,x.onchange=ve,D.onchange=ve,U.onchange=ve,j.onchange=ve,K.onchange=ve,Z.onchange=()=>{let J=Z.value;if(w=J,J==="tier"&&!T?T="pro":J!=="tier"&&(T=null),J==="custom"&&k){let z=g.value||Xe(k),Q=k.modelsByAdapter?.[z]||[];ie(z,Y?.getValue()||Q[0]?.modelId||k.config?.defaultModel||"pro")}ke(),ve()},g.onchange=()=>{let J=g.value,z=Y?.getValue()||"",Q=k?.modelsByAdapter?.[J]||[],ne=Q.some(ye=>ye.modelId.toLowerCase()===z.toLowerCase());ie(J,ne?z:Q[0]?.modelId||z),ve()},M.onchange=()=>{me(),ve()};let W=(J,z)=>{k=J,l=[...z],w="keep",T=null,I=new Set;let Q=ae(),ne=l.length-Q.length,ye=Q.filter(ge=>ge.status==="Draft").length,fe=Q.filter(ge=>!!ge.workflowRunId).length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${l.length} \u6761\uFF09`;let Re=l.slice(0,12).map(ge=>`#${ge.id}`).join("\u3001");o.textContent=`${Re}${l.length>12?` \u7B49\u5171 ${l.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Ee=[];ne>0&&Ee.push(`\u5305\u542B ${ne} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${Q.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),fe>0&&Ee.push(`\u5176\u4E2D ${fe} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Ee.length>0?(r.textContent=`\u63D0\u793A\uFF1A${Ee.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),d.reset(),c.value="";let Ue=[...new Set(Q.map(ge=>ge.priority))];Ue.length===1?h.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${Ue[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:Ue.length>1?h.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...Ue)} ~ P${Math.max(...Ue)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:h.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",$.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',$.value="",B.checked=!1,X=[],x.value="",D.value="",g.innerHTML=J.adapters.map(ge=>`<option value="${s(ge.name)}">${s(ge.displayName||ge.name)} (${ge.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),g.value=Xe(J);let et=[...new Set(["default",...J.config.verifyPresets||[],"skip"])];U.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...et.map(ge=>`<option value="${s(ge)}">${ge==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ge==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ge)}</option>`)].join(""),U.value="";let ft=new Set(l.map(ge=>ge.id)),kt=J.snapshot.tasks.filter(ge=>!ge.isArchived&&!ft.has(ge.id)&&ge.status!=="Cancelled");j.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...kt.map(ge=>`<option value="${ge.id}">#${ge.id} [${s(tt[ge.status]||ge.status)}] ${s(ge.title)}</option>`)].join(""),j.value="",M.value="",P.classList.add("hidden"),ye>0?(F.classList.remove("hidden"),K.checked=!1,O.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${ye} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(F.classList.add("hidden"),K.checked=!1),ke(),_(""),ve(),Be("batchEditModal")},G=()=>{Y?.destroy(),Y=null,l=[],xe("batchEditModal")};return Ae({id:"batchEditModal",onClose:G}),document.getElementById("closeBatchEditModalBtn").onclick=G,document.getElementById("cancelBatchEditBtn").onclick=G,d.addEventListener("submit",J=>{J.preventDefault(),(async()=>{try{let{payload:z,labels:Q}=de();if(z.taskIds.length===0){v("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(Q.length===0){v("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(w==="custom"){let ye=!!Y?.isCustomValue(),fe=!!Y?.shouldSaveCustom();ye&&fe&&z.adapterName&&z.model&&await e.saveModel(z.adapterName,z.model,z.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}E.disabled=!0,E.textContent="\u6B63\u5728\u5E94\u7528...";let ne=await e.batchUpdateTasks(z);if(ne.failedTasks&&ne.failedTasks.length>0){let ye=ne.failedTasks[0];v(`${ne.message}\uFF08\u4F8B\u5982 #${ye.taskId}\uFF1A${ye.error}\uFF09`)}else v(ne.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${ne.updatedCount} \u6761\u5DE5\u5355`);G(),await t(ne.updatedCount>0)}catch(z){v(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${z.message}`)}finally{E.disabled=!1,E.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:W,refresh:J=>{k=J,a.classList.contains("hidden")||(Y?.setState({boardState:J}),ke())},close:G}}function Os(e,t){return t.priority-e.priority||e.id-t.id}function Us(e,t){if(e.length<=1)return{nodes:e.map(g=>({task:g,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(g.dependencyIds||[]).filter(S=>S!==g.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(g=>g.id)),a=new Map(e.map(g=>[g.id,g])),i=new Map,o=new Map,r=new Map,d=new Map,c=new Map;for(let g of e)i.set(g.id,[]),o.set(g.id,[]),r.set(g.id,[]),d.set(g.id,0),c.set(g.id,[]);let h=new Map,u=(g,S)=>{let p=h.get(g);if(p)return p;if(S.has(g))return new Set;S.add(g);let M=new Set,P=t?.get(g);if(P)for(let N of P.dependencyIds||[])if(n.has(N))M.add(N);else for(let F of u(N,S))M.add(F);return S.delete(g),h.set(g,M),M},y=!1;for(let g of e){let S=new Set,p=i.get(g.id),M=o.get(g.id),P=r.get(g.id);for(let N of g.dependencyIds||[])if(N!==g.id){if(n.has(N))p.includes(N)||p.push(N),S.add(N);else if(P.includes(N)||P.push(N),t){let F=u(N,new Set);for(let K of F)K!==g.id&&!p.includes(K)&&!M.includes(K)&&(M.push(K),S.add(K))}}for(let N of S)y=!0,c.get(N).push(g.id),d.set(g.id,(d.get(g.id)||0)+1)}let $=new Map,m=[];for(let g of e)$.set(g.id,0),(d.get(g.id)||0)===0&&m.push(g);let B=()=>{m.sort((g,S)=>($.get(g.id)||0)-($.get(S.id)||0)||Os(g,S))};B();let H=[];for(;m.length>0;){let g=m.shift();H.push(g.id);let S=$.get(g.id)||0,p=!1;for(let M of c.get(g.id)||[]){let P=Math.max($.get(M)||0,S+1);$.set(M,P);let N=(d.get(M)||0)-1;d.set(M,N),N===0&&(m.push(a.get(M)),p=!0)}p&&B()}let x=new Set(H),D=H.reduce((g,S)=>Math.max(g,$.get(S)||0),0),U=e.filter(g=>!x.has(g.id)),j=U.length>0;j&&U.sort((g,S)=>(d.get(g.id)||0)-(d.get(S.id)||0)||Os(g,S));let Z=[];for(let g of H)Z.push({task:a.get(g),waveIndex:$.get(g)||0,inSiblingDeps:i.get(g)||[],indirectSiblingDeps:o.get(g)||[],externalDeps:r.get(g)||[],inCycle:!1});let V=H.length>0?D+1:0;for(let g of U)Z.push({task:g,waveIndex:V,inSiblingDeps:i.get(g.id)||[],indirectSiblingDeps:o.get(g.id)||[],externalDeps:r.get(g.id)||[],inCycle:!0});let f=Z.length>0?Math.max(...Z.map(g=>g.waveIndex))+1:0;return{nodes:Z,waveCount:f,hasInternalDeps:y,hasCycle:j}}var go=25*1024*1024;function wn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Vs(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function qs(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ho(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function ho(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function ln(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(qs(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(qs(a))}return t}function vo(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function $n(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){v(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){v(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>go){v(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let d=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(d),o++}return a}function ps(e,t,n){if(!e||e.length===0)return"";let a=e.filter(h=>h.isImage),i=e.filter(h=>!h.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",d=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(h=>{let u=t.getCachedAttachmentPreviewUrl(h),y=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(h.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(h.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(h.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(h.id)}" ${y} alt="${s(h.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(h.fileName)} (${wn(h.sizeBytes)})">${s(h.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(h.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(h.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(h.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=i.length>0?`
      <div class="att-file-list">
        ${i.map(h=>`
          <div class="att-file-row" data-att-id="${s(h.id)}">
            <span class="att-file-icon">${Vs(h)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(h.fileName)}">${s(h.fileName)}</span>
              <span class="att-size">${wn(h.sizeBytes)} \xB7 ${s(h.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(h.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(h.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(h.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${c}</div>`}function Fn(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Vs(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${wn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${wn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function yo(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let d=n.getCachedAttachmentPreviewUrl(r);if(d){i.getAttribute("src")!==d&&(i.src=d),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function dn(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));yo(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attPreview||"");d&&(d.isImage?Tn(d,n):n.downloadAttachment(d).catch(c=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attCopyPath||"");d&&ut(d.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(c=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attDelete||"");d&&Promise.resolve(a.onDelete(d)).catch(c=>v(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let d=i.get(o.dataset.attRemovePending||"");d&&Promise.resolve(a.onRemovePending(d)).catch(c=>v(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var js=!1;function Tn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),h=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${wn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?i.src=u:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then($=>{i.src=$}).catch($=>{v(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${$.message}`)}));let y=()=>{xe("imageLightbox")};js||(js=!0,Ae({id:"imageLightbox",onClose:y})),h&&(h.onclick=y),d&&(d.onclick=()=>ut(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch($=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${$.message}`))}),Be("imageLightbox")}function qt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=vo(a.dataTransfer);i.length>0&&t(i)}}function Nn(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function On(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let d=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",h=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(d)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(h)} (${n}%)</span>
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
        <span>\u5B50\u5355 ${s(h)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function _s(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function zs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ks(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Gs(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,d=t.find(h=>h.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let h=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,h/d));return{pct:Math.min(97,Math.max(5,Math.round(i+o*u))),basePct:i,spanPct:o,currentStepEstMs:d}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:d}}function Sn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return nt(Math.max(0,(a-n)/1e3))}function bo(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${qe(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${qe(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function Un(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,y)=>`<span class="merge-stage-seg ${y+1<i?"is-done":y+1===i?"is-active":""}"></span>`).join(""),r=Sn(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",h=n&&n.status==="Running"?Mn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(d)}">${s(r)}${s(d)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${h}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${qe(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Mn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Ks(e);if(e.status==="Running"){let o=Gs(e),r=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${d}/${r}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,y=e.startedAtUtc||"",$=e.estimatedTotalMs||0,m=Sn(y),B=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"",H=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(y)}"
            data-live-est-ms="${$>0?$:""}">${s(m)}${s(B)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${H}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||y)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?bo(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${qe(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(i)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=Sn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Qs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(d,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=Sn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${qe(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function Js(e){if(!e)return"";let t=Ks(e),n=Gs(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=Sn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Yielded"?"\u5DF2\u8BA9\u8DEF\u91CD\u6392":e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,h=c?`
      <div class="test-step-list">
        ${c.map(y=>{let $=y.status==="Succeeded"?"is-pass":y.status==="Running"?"is-run":y.status==="Failed"?"is-fail":"is-pending",m=y.status==="Succeeded"?"\u2713":y.status==="Running"?"\u27F3":y.status==="Failed"?"\u2715":"\u25CB",B="";if(y.actualDurationMs)B=`${(y.actualDurationMs/1e3).toFixed(1)}s${y.exitCode!==null&&y.exitCode!==void 0&&y.exitCode!==0?` \xB7 exit=${y.exitCode}`:""}`;else if(y.status==="Running"){let H=y.estimatedDurationMs?` / \u9884\u8BA1 ~${qe(y.estimatedDurationMs)}`:"";B=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(H)}">\u8FDB\u884C\u4E2D${s(H)}</span>`}else y.estimatedDurationMs?B=`\u9884\u8BA1 ~${qe(y.estimatedDurationMs)}`:B=y.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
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
      `:"",u=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${qe(e.estimatedRemainingMs)}`:"";return`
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
        ${h}
      </div>
    </div>
  `}var cn=null,Zs=new Map,jn=new Set,xn=new Map,Ht=0,Mt=new Map,Vn=new Map,ms=new Map,jt=new Map,Vt=new Map,Rt=new Set,qn=new Map,fs=new Map;function Gt(e,t){return`${e}:${t?.run.currentExecutionId||t?.run.currentStepId||""}`}function In(e){let t=`${e}:`;for(let a of[...jt.keys()])(a===e||a.startsWith(t))&&jt.delete(a);for(let a of[...Vt.keys()])(a===e||a.startsWith(t))&&Vt.delete(a);let n=Mt.get(e);n&&n.pendingApproval&&Mt.set(e,{...n,pendingApproval:null})}function Xs(){cn=null,Ht=0}function ea(){if(cn===null)return!1;if(Ht>0)return!0;let e=xn.get(cn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ta(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,d=document.getElementById("detailBody"),c=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",h=document.getElementById("detailId");h.textContent=`#${r.id}`,h.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||c?"task-key-warn":""}`,h.onclick=()=>ut(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let u=document.getElementById("detailStatus");if(u.textContent=Hn(r.status,r.waitKind),u.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(cn===r.id&&!!d.querySelector("#detailSlotTop"))){cn=r.id,d.innerHTML=`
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
    `;let x=Zs.get(r.id);if(x){let D=document.getElementById("commitInspectArea");D&&(D.innerHTML=na(x))}$o(r.id,t,n)}let $=d.scrollTop,m=document.getElementById("detailMsgList"),B=m.scrollTop;gs(e,t,n,a,o),d.scrollTop=$,m.scrollTop=B,document.getElementById("detailDrawer").classList.contains("hidden")&&Be("detailDrawer")}function gs(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:d,collabWaiterConnected:c,mergeWaiterConnected:h,pendingMergeRetry:u,isStaleSession:y,sessionActivity:$}=e,m=o.task,B=m.executionMode==="Workflow"||!!(m.workflowId||m.workflowRunId),H=m.status==="Waiting"&&m.waitKind==="WorkflowApproval",x=m.workflowRunId?Mt.get(m.workflowRunId):void 0,U=(x?.executions?.find(R=>R.stepId===x.run.currentStepId)||x?.executions?.[x.executions.length-1])?.stepKind,j=B&&(x?.run.status==="WaitingVerify"||$?.kind==="WaitingTest"||U==="Verify"),Z=B&&(H||j||x?.run.status==="WaitingApproval"||U==="Deliver"||U==="Approval"||m.status==="Running"&&!m.sessionId),V=Z?void 0:r,f=Z?!1:y,g=Z&&$&&($.kind==="SuspectedStale"||$.kind==="SessionNotFound")?void 0:$,S=[];if(["Done","Cancelled"].includes(m.status)||S.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&S.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Queued"){let R=(o.prerequisites||[]).filter(at=>at.status!=="Done"&&at.status!=="Cancelled"),Ye=R.length>0,wt=Ye?`\u524D\u7F6E\u4F9D\u8D56 ${R.map(at=>`#${at.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";S.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Ye?"disabled":""} title="${s(wt)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}m.status==="Waiting"&&!H&&S.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!B&&m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&S.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!B&&m.status==="PlanReady"&&S.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!B&&m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&S.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!B&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&S.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let p=!Z&&m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,M=V==="NotFound";if(!Z&&m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(f||p||M)&&S.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),m.status==="Failed"||m.status==="Cancelled")if(B&&m.workflowRunId){let R=fs.get(m.id)||"ResumeFailedStep";S.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${R==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${R==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else S.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');B&&!["Done","Cancelled"].includes(m.status)&&S.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),S.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),S.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let N=(o.subtasks?.length||0)>0;m.isArchived?(S.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),N&&S.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(S.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),N&&S.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let F=[];m.isArchived&&F.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Fe(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&F.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let K=a.schedules.filter(R=>R.hasOverlapWarning&&R.lastTaskId===m.id);for(let R of K)F.push(`<div class="banner banner-err">\u26A0 ${s(R.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${R.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);p?F.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):M?F.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&F.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&F.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let O=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,A=m.status==="MergeQueued"||O?Qs(O,a.mergeQueueEntry):"",E=Js(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${S.join("")}</div>
    ${F.join("")}
    ${A}
    ${E}
  `,_n(e,t,n,a,i),Po(e,t,n,a,i);let k=o.tags?.length?o.tags.map(R=>`<span class="tag tag-custom" style="border-color:${s(R.color)};color:${s(R.color)};">${s(R.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',l=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(tt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',w=m.status==="Waiting"?H?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(m.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(R=>`#${R}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(m.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(Dn(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${s(m.waitReason)}`:""}
          </div>
        `:"",T=m.scheduledTaskId?a.schedules.find(R=>R.id===m.scheduledTaskId):null,I=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(T?`${T.name} (#${T.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(m.scheduledIssueKey)}</span>`:""}
        ${Mo(T)}
      </div>
    `:"",Y=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${h?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",q=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),X=q.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${q.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${q.map(R=>`<code>${s(R)}</code>`).join("\u3001")}</div>`:"",oe=wo(o.stageSpans||[]),he=o.attachments||[],_=o.workspaceFiles||[],ae=o.storageDirPath||"",pe=["Done","Cancelled"].includes(m.status),ke=!pe&&!m.isArchived,ie=m.walkthroughDocPath?_.find(R=>R.relativePath.toLowerCase()===m.walkthroughDocPath.toLowerCase()):_.find(R=>R.role==="walkthrough"),me=m.planDocPath?_.find(R=>R.relativePath.toLowerCase()===m.planDocPath.toLowerCase()):_.find(R=>R.role==="plan"),de=o.governance,ve=(o.subtasks||[]).some(R=>R.status!=="Cancelled"),W=de?.parentAuditRoundCount??0,G=de?.latestParentAuditVerdict==="Passed"&&!de?.parentAuditStale,C=de?.latestParentAuditReportPath||null,z=ve&&!!(de?.requireParentAuditRound||W>0)?`
      <div class="section">
        <div class="wt-banner-card ${G?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${G?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${W} \u8F6E\uFF09`:W>0?de?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${W} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${W} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(de?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${de?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(de.latestParentAuditorId)}${C?` \xB7 ${s(C)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${C?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!pe&&!m.isArchived&&!G?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",Q=m.requireWalkthrough||ie?`
      <div class="section">
        <div class="wt-banner-card ${ie?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ie?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ie?`${s(ie.relativePath)} \xB7 ${(ie.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(Fe(ie.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${ie?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${ke?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${ie?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",ne=_.filter(R=>!R.isImage),ye=ne.length>0?`
      <div class="ws-file-list">
        ${ne.map(R=>{let Ye=R.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':R.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':R.isMarkdown?'<span class="tag">MD</span>':R.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',wt=R.sizeBytes<1024?`${R.sizeBytes} B`:`${(R.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(R.relativePath)}" data-ws-istext="${R.isText?"1":"0"}" title="${s(R.storagePath)}">
                ${Ye}
                <span class="ws-file-path">${s(R.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${wt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${R.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(R.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${R.isText&&ke?`<button type="button" class="btn btn-xs" data-ws-edit="${s(R.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(R.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${s(R.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",fe=he.filter(R=>R.isImage),Re=_.filter(R=>R.isImage&&!fe.some(Ye=>Ye.id===R.attachmentId)),Ee=he.filter(R=>!R.isImage&&!_.some(Ye=>Ye.attachmentId===R.id)),Ue=[...fe,...Ee],et=Ue.length>0?ps(Ue,t,{canDelete:ke}):"",ft=Re.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Re.map(R=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(R.relativePath)}" title="${s(R.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(R.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(R.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(R.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(R.relativePath)}">\u2B07</button>
              ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${s(R.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",kt=Math.max(_.length,he.length),ge=kt===0?`<div class="text-muted" style="font-size:12px;">${ke?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",Ce=m.contextRefs||[],Qe=m.excludedScopes||[],je=m.changedFiles||[],Ne=o.parentContext,it=!!Ne?.sharedContextDocRelativePath||Ce.length>0||Qe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Ne?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Ne.parentTaskId}/${s(Ne.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Ne?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Ne.parentTaskId} / ${s(Ne.sharedContextDocRelativePath)}${Ne.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Ne.sharedContextTotalBytes/1024).toFixed(1)} KB${Ne.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${Ce.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${Ce.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ce.map(R=>s(R)).join(`
`)}</div>`:""}
          ${Qe.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${Qe.map(R=>`<span class="tag">${s(R)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",ue=je.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${je.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${je.map(R=>s(R)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Q}
    ${z}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${it}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${kt}\uFF09</h3>
        <div class="action-bar">
          ${me?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${ke?`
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
      ${ye}
      <div id="detailTaskAttGallery">${et}</div>
      ${ft}
      ${ge}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${k}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${l}</div>
        ${I}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":m.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(Bt(m.workflowId)||m.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority} \xB7 ${m.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(m.adapterName)} / <strong>${s(m.model)}</strong>${ko(m.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${Y}
        ${w}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(m.sessionTitle||"-")}${V?` [${s(V)}]`:""}${So(g)}<br/>
          ${g?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(Fe(g.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${X}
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
        ${ue}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(m.lastError)}</div>`:""}
      </div>
    </div>
    ${oe}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(R=>!R.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let te=document.getElementById("detailMsgList"),we=[];te.innerHTML=(o.messages||[]).length>0?o.messages.map(R=>{let Ye=R.senderRole==="User"?"\u7528\u6237":R.fromTaskId?`\u5DE5\u5355 #${R.fromTaskId}`:R.senderRole,wt=R.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':R.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',at=R.attachments||[];at.length>0&&we.push(...at);let b=at.length>0?`<div class="msg-attachments">${ps(at,t,{canDelete:!1,compact:!0})}</div>`:"",L=R.content?`<div class="msg-body">${s(R.content)}</div>`:at.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${R.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(Ye)}</strong> \xB7 <span class="tag">${s(Fs[R.kind]||R.kind)}</span> ${wt}</span>
              <span class="text-muted">${Fe(R.createdAtUtc)}</span>
            </div>
            ${L}
            ${b}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',we.length>0&&dn(te,we,t);let Ie=new Map(a.allTasksById);for(let R of o.subtasks||[])Ie.set(R.id,R);let Oe=(o.subtasks||[]).filter(R=>!R.isArchived),We=(o.subtasks||[]).filter(R=>R.isArchived),Le=o.subtaskProgress||Nn(o.subtasks||[]),ce=On(Le,"detail"),be=R=>{if(R.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Ye=Us(R,Ie),wt=Ye.hasInternalDeps&&Ye.waveCount>1,at=new Map;for(let ee of Ye.nodes)at.set(ee.waveIndex,(at.get(ee.waveIndex)||0)+1);let b=-1,L=[];Ye.hasCycle&&L.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let ee of Ye.nodes){if(wt&&ee.waveIndex!==b){b=ee.waveIndex;let Te=at.get(ee.waveIndex)||1,Ke=ee.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${ee.waveIndex+1} \u6279${Te>1?` \xB7 \u53EF\u5E76\u884C \xD7${Te}`:""}`;L.push(`<div class="wave-group-head"><span class="wave-pill">${s(Ke)}</span></div>`)}let re=ee.task,Pe=[...ee.inSiblingDeps.map(Te=>Ys(Te,Ie,!1)),...ee.externalDeps.map(Te=>Ys(Te,Ie,!0))].join("");L.push(`
        <div class="subtask-row" data-jump-task="${re.id}">
          <span class="task-key task-key-sm">#${re.id}</span>
          <span class="status-badge st-${s(re.status)}">${s(tt[re.status]||re.status)}</span>
          <span style="flex:1;min-width:120px;">${s(re.title)}</span>
          ${Pe}
          ${re.mergedCommitHash?`<span class="tag tag-hash">${s(Et(re.mergedCommitHash))}</span>`:""}
          ${!re.mergedCommitHash&&re.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Et(re.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return L.join("")},Ve=jn.has(m.id),Se=We.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${We.length})</span>
        <span>${Ve?"\u25BE":"\u25B8"}</span>
      </button>
      ${Ve?`<div class="stack-sm">${be(We)}</div>`:""}
    `:"",Je=o.prerequisites.length?o.prerequisites.map(R=>`
        <div class="subtask-row" data-jump-task="${R.taskId}">
          <span class="task-key task-key-sm">#${R.taskId}</span>
          <span class="status-badge st-${s(R.status)}">${s(tt[R.status]||R.status)}</span>
          <span>${s(R.title)}</span>
          ${R.mergedCommitHash?`<span class="tag tag-hash">${s(Et(R.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',zt=o.dependents.length?o.dependents.map(R=>`<button type="button" class="link-chip" data-jump-task="${R.id}">#${R.id} ${s(R.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Oe.length}${We.length>0?` \xB7 \u5DF2\u5F52\u6863 ${We.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${ce}
      <div class="stack-sm">${be(Oe)}</div>
      ${Se}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${Je}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${zt}</div>
    </div>
  `;let Ln=m.status!=="Done"&&m.status!=="Cancelled",Xt=document.getElementById("detailSlotCancel");Ln&&!Xt.querySelector("#actCancel")?Xt.innerHTML=`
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
    `:Ln||(Xt.innerHTML="");let It=o.events.slice().reverse().map(R=>`
    <div class="event-item">
      <div class="event-time">${Fe(R.createdAtUtc)} \xB7 ${s(R.kind)}</div>
      <div>${s(R.message)}</div>
      ${R.detail?`<pre class="event-detail">${s(R.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${It}</div>
    </div>
  `,To(m,i,t,n,e,a)}function ko(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function Ys(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${tt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function wo(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let d=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-d)/1e3)}}),a=n.reduce((r,d)=>r+d.sec,0)||1,i=n.map(({span:r,sec:d})=>{let c=d/a*100,h=sn[r.status]||"#64748b",u=`${tt[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${nt(d)}`;return`<div style="width:${c.toFixed(2)}%;background:${h};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:r,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${sn[r.status]||"#64748b"};margin-right:5px;"></i>${s(tt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Fe(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Fe(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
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
  `}function na(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(a=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(a.shortHash)}</span>
          <span>${s(a.subject)}</span>
          <span class="text-muted">${s(a.author)} \xB7 ${Fe(a.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function $o(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let H=document.getElementById("commitInspectArea");H.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let x=await t.inspectCommits(e);Zs.set(e,x),H.innerHTML=na(x)}catch(x){H.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),h=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),y=document.getElementById("msgAttFileInput"),$=()=>xn.get(e)||[],m=()=>{if(!r)return;let H=$();r.classList.toggle("hidden",H.length===0&&Ht===0);let x=Ht>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Ht} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Fn(H,t)+x,dn(r,H,t,{onRemovePending:async D=>{let U=$().filter(j=>j.id!==D.id);xn.set(e,U),m(),await t.deleteAttachment(D.id).catch(()=>{})}})},B=async H=>{if(H.length!==0){Ht+=H.length,m();try{let x=$(),D=await $n(H,t,{maxCount:10,currentCount:x.length});D.length>0&&(xn.set(e,[...x,...D]),v(`\u5DF2\u9644\u52A0 ${D.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(x){v(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${x.message}`)}finally{Ht=Math.max(0,Ht-H.length),m()}}};m(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let H=u.files?Array.from(u.files):[];H.length>0&&B(H)}),h&&y&&(h.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let H=y.files?Array.from(y.files):[];H.length>0&&B(H)}),o&&qt(o,H=>{B(H)}),d&&d.addEventListener("paste",H=>{let x=ln(H.clipboardData);x.length>0&&(H.preventDefault(),B(x))}),i&&(i.onsubmit=H=>{H.preventDefault(),(async()=>{try{if(Ht>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let x=document.getElementById("msgKind").value,D=document.getElementById("msgContent"),U=D.value.trim(),j=$();if(!U&&j.length===0){v("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,U,x,j.map(Z=>Z.id)),D.value="",xn.delete(e),m(),v(j.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${j.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(x){v(`\u53D1\u9001\u5931\u8D25\uFF1A${x.message}`)}})()})}function To(e,t,n,a,i,o){let r=(A,E)=>{let k=document.getElementById(A);k&&(k.onclick=()=>{E().catch(l=>v(l.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),h=document.getElementById("detailTaskAttGallery"),u=i.detail.attachments||[];h&&u.length>0&&dn(h,u,n,{onDelete:async A=>{await n.deleteAttachment(A.id),v(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${A.fileName}`),await a.onRefresh()}});let $=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,m=i.detail.workspaceFiles||[],B=e.walkthroughDocPath?m.find(A=>A.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):m.find(A=>A.role==="walkthrough"),H=e.planDocPath?m.find(A=>A.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):m.find(A=>A.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(A=>{A.onclick=()=>{let E=A.dataset.openTestLog;E&&a.onOpenTestLogFile(E)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let D=async()=>{let A=await n.openTaskStorageFolder(e.id);v(A.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",D),r("detailOpenStorageDirBtn",D);let U=document.getElementById("detailCopyStorageDirBtn");U&&i.detail.storageDirPath&&(U.onclick=()=>ut(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let j=document.getElementById("detailReadWalkthroughBtn");j&&B&&(j.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let Z=document.getElementById("detailEditWalkthroughBtn");Z&&(Z.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let V=i.detail.governance?.latestParentAuditReportPath||null,f=document.getElementById("detailReadParentAuditBtn");f&&V&&(f.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:V,mode:"preview",readOnly:!0}));let g=document.getElementById("detailApproveParentAuditBtn");g&&(g.onclick=()=>{(async()=>{if(await _e(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7","\u786E\u8BA4\u901A\u8FC7")){g.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),v(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(E){v(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${E.message}`),g.disabled=!1}}})()});let S=document.getElementById("detailReadPlanBtn");S&&H&&(S.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:H.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let p=document.getElementById("detailReadParentContextBtn"),M=i.detail.parentContext;p&&M?.sharedContextDocRelativePath&&(p.onclick=()=>a.onOpenDocument({taskId:M.parentTaskId,taskTitle:M.parentTitle,relativePath:M.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let P=document.getElementById("detailNewDocBtn");if(P&&(P.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsOpen||"",k=A.dataset.wsIstext==="1";E&&(k?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!$,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,E).catch(l=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${l.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsPreview||"";E&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"preview",readOnly:!$,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsEdit||"";E&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsOpenImg||"",k=m.find(l=>l.relativePath===E);!E||!k||n.getTaskFileUrl(e.id,E,k.mimeType).then(l=>{let w={id:k.attachmentId||`file:${e.id}:${E}`,taskId:e.id,ownerKind:"Task",fileName:k.fileName,mimeType:k.mimeType,sizeBytes:k.sizeBytes,isImage:!0,storagePath:k.storagePath,relativePath:k.relativePath,createdAtUtc:k.updatedAtUtc,downloadUrl:l};Tn(w,n,l)}).catch(l=>v(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${l.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsDownload||"";E&&n.downloadTaskFile(e.id,E).catch(k=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${k.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(A=>{A.onclick=()=>{let E=A.dataset.wsDelete||"";E&&n.deleteTaskFile(e.id,E).then(()=>(v(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${E}`),a.onRefresh())).catch(k=>v(`\u5220\u9664\u5931\u8D25\uFF1A${k.message}`))}})),$&&c){let A=async T=>{if(T.length!==0)try{let I=await $n(T,n,{taskId:e.id,maxCount:50,currentCount:u.length});I.length>0&&(v(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${I.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(I){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${I.message}`)}};qt(c,T=>{A(T)});let E=document.getElementById("detailAddImgBtn"),k=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),w=document.getElementById("detailAttFileInput");E&&l&&(E.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let T=l.files?Array.from(l.files):[];T.length>0&&A(T)}),k&&w&&(k.onclick=()=>{w.value="",w.click()},w.onchange=()=>{let T=w.files?Array.from(w.files):[];T.length>0&&A(T)})}let N=document.getElementById("actCreateSub");N&&(N.onclick=()=>a.onCreateSubtask(e.id));let F=document.getElementById("copySessionBtn");F&&(F.onclick=()=>ut(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let K=document.getElementById("toggleArchivedSubsBtn");K&&(K.onclick=()=>{jn.has(e.id)?jn.delete(e.id):jn.add(e.id),gs(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(A=>{A.onclick=()=>a.onSelectTask(Number(A.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(A=>{A.onclick=E=>{E.stopPropagation(),a.onSelectTask(Number(A.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),v(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let O=document.getElementById("wfRetryMode");O&&(O.onchange=()=>{fs.set(e.id,O.value)}),r("actRetry",async()=>{let A=O?.value||fs.get(e.id);await n.retryTask(e.id,A),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${A?` (${A})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await _e(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5F53\u524D\u5DE5\u5355\u5417\uFF1F\u4EC5\u4E2D\u6B62\u5F53\u524D\u5DE5\u5355\u53CA\u5176\u8FD0\u884C\u5B9E\u4F8B\uFF0C\u4E0B\u6E38\u4F9D\u8D56\u5DE5\u5355\u5C06\u4FDD\u6301\u963B\u585E\uFF08\u4E0D\u4F1A\u8FDE\u5E26\u53D6\u6D88\uFF09\uFF0C\u5E76\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\u3002`,"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u4E2D\u6B62",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),v(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500\uFF08\u4E0B\u6E38\u4F9D\u8D56\u4FDD\u6301\u963B\u585E\uFF09`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let A=await n.archiveTask(e.id,!0,!1);v(A.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let A=await n.archiveTask(e.id,!0,!0);v(A.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let A=await n.archiveTask(e.id,!1,!1);v(A.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let A=await n.archiveTask(e.id,!1,!0);v(A.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let A=document.getElementById("cancelPolicy").value,E=document.getElementById("cancelCleanWt").checked,k=await n.cancelTask(e.id,A,E),l=Array.isArray(k?.cancelled)?k.cancelled.length:Array.isArray(k?.cancelledIds)?k.cancelledIds.length:1;v(l>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${l-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),v("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function So(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Mo(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=vn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Fe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function sa(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function xo(e,t,n){let a=n?.preview,i=t?.executions||[],o=new Map;for(let u of i)o.set(u.stepId,u);let r=[];if(a?.nodes?.length)for(let u of a.nodes)r.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let y of i)u.has(y.stepId)||(u.add(y.stepId),r.push({id:y.stepId,label:y.stepId,kind:y.stepKind}));t?.run.currentStepId&&!u.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let d=t?.run.currentStepId||"",c=t?.run.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((u,y)=>{let $=o.get(u.id),m=d===u.id,B=$?.status||"Pending";m&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?B="WaitingApproval":m&&(c==="Running"||c==="WaitingVerify"||e.status==="Running")&&(!$||$.status==="Pending"||$.status==="Running")&&(B="Running");let H=sa(B),x=$&&($.globalAttempt>1||$.loopIteration>0)?`<span class="wf-step-iter">#${$.globalAttempt}${$.loopIteration>0?`/L${$.loopIteration}`:""}</span>`:"";return`
      ${y>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${H.cls}${m?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${H.label}`)}">
        <span class="wf-step-icon">${H.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${x}
      </div>
    `}).join("")}</div>`}function Io(e,t){if(!e)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=t?.preview?.loopBoundaries||[],i=e.executions||[],o=n.map(([d,c])=>{let h=a.find(y=>y.subflowDomainId===d||y.stepId===d),u=h?` / ${h.maxIterations} (\u8D85\u9650\u2192${h.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(d)}">\u{1F501} ${s(d)}: ${c}${s(u)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(d=>{let c=sa(d.status),h=d.transitionEdgeKind?`\u8FB9:${d.transitionEdgeKind}`:"",u=d.verdict?`\u7ED3\u8BBA:${d.verdict}`:"",y=d.nextStepId?`\u2192 ${d.nextStepId}`:"",$=d.loopIteration>0?`\u5FAA\u73AF#${d.loopIteration}`:`\u7B2C${d.globalAttempt}\u6B21`,m=d.error||d.summary||"",B=d.endedAtUtc?nt(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(d.stepId)}</span>
        <span class="tag">${s(d.stepKind)}</span>
        <span class="tag">${s($)}</span>
        ${h?`<span class="tag tag-plan">${s(h)}</span>`:""}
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
  `}function _n(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=r.workflowRunId||"",h=c?Mt.get(c):void 0,u=r.workflowId?ms.get(r.workflowId):void 0,y=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",$=c?Gt(c,h):"",B=($?jt.get($):void 0)||h?.pendingApproval||null,H=$?Vt.get($):void 0,x=h?.maxTotalSteps||u?.preview?.maxTotalSteps||50,D=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:c,runStatus:h?.run.status,currentStepId:h?.run.currentStepId,currentExecutionId:h?.run.currentExecutionId,totalSteps:h?.run.totalStepsExecuted,maxSteps:x,execLen:h?.executions?.length||0,lastExec:h?.executions?.[h.executions.length-1]?.status,lastExecUpdated:h?.executions?.[h.executions.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:H});if(o.dataset.wfSig===D)return;let U=document.getElementById("wfApprovalNote");U&&c&&qn.set(c,U.value),o.dataset.wfSig=D;let j="";if(y&&c){let f=B?.approvalNonce||"",g=B?.prompt||r.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",S=qn.get(c)||"";j=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||h?.run.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(g)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${B?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u610F\u89C1\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E\uFF09...":"\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09..."}">${s(S)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${f?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":H?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(H)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${f?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${f?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${f?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let Z=h?.run.totalStepsExecuted??0,V=h?.run.status||(r.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${j}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(r.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(V)}</strong>
          \xB7 \u6B65\u6570 ${Z}/${x}
          ${h?.run.currentStepId?` \xB7 \u5F53\u524D <code>${s(h.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${xo(r,h,u)}
      ${Io(h,u)}
    </div>
  `,y&&c){let f=document.getElementById("wfApprovalNote");f&&(f.oninput=()=>{qn.set(c,f.value)});let g=()=>{In(c);let N=Gt(c,Mt.get(c));t.getWorkflowApproval(c).then(F=>{jt.set(N,F),Vt.delete(N),_n(e,t,n,a,i)}).catch(F=>{Vt.set(N,F.message),_n(e,t,n,a,i)})},S=document.getElementById("actWfRefreshApproval");S&&(S.onclick=g);let p=async N=>{let F=Mt.get(c),K=Gt(c,F),O=jt.get(K)||F?.pendingApproval,A=O?.approvalNonce;if(!A){v("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let E=document.getElementById("wfApprovalNote"),k=E?.value.trim()||void 0;if(!N&&O?.requireNoteOnReject&&!k){v("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),E?.focus();return}let l=document.getElementById("actWfApprove"),w=document.getElementById("actWfReject");l&&(l.disabled=!0),w&&(w.disabled=!0);try{await t.resolveWorkflowApproval(c,{approved:N,approvalNonce:A,note:k}),qn.delete(c),In(c),Vn.delete(c),v(N?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(T){v(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${T.message}`),In(c),Vn.delete(c),g(),l&&(l.disabled=!1),w&&(w.disabled=!1)}},M=document.getElementById("actWfApprove");M&&(M.onclick=()=>{p(!0)});let P=document.getElementById("actWfReject");P&&(P.onclick=()=>{p(!1)})}}async function Po(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let d=[];if(o.workflowId&&!ms.has(o.workflowId)){let u=`preview:${o.workflowId}`;Rt.has(u)||(Rt.add(u),d.push(t.validateWorkflow(o.workflowId).then(y=>(ms.set(o.workflowId,y),!0)).catch(()=>!1).finally(()=>{Rt.delete(u)})))}let c=!1;if(o.workflowRunId){let u=o.workflowRunId,y=Mt.get(u),$=Vn.get(u)||0,m=["Done","Cancelled"].includes(o.status);if(!y||!m&&Date.now()-$>3e3){let x=`run:${u}`;Rt.has(x)||(Rt.add(x),Vn.set(u,Date.now()),d.push(t.getWorkflowRun(u).then(D=>{if(Mt.set(u,D),D.run.status!=="WaitingApproval"&&!D.run.waitingApproval)In(u);else if(D.pendingApproval?.approvalNonce){let U=Gt(u,D);jt.set(U,D.pendingApproval),Vt.delete(U)}return c=!0,!0}).catch(()=>!1).finally(()=>{Rt.delete(x)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let x=Mt.get(u),D=Gt(u,x),U=!!(x?.pendingApproval?.approvalNonce||jt.get(D)?.approvalNonce),j=`approval:${D}`;!U&&!Rt.has(j)&&(Rt.add(j),d.push(t.getWorkflowApproval(u).then(Z=>{let V=Gt(u,Mt.get(u));return jt.set(V,Z),Vt.delete(V),!0}).catch(Z=>{let V=Gt(u,Mt.get(u));return Vt.set(V,Z.message),!0}).finally(()=>{Rt.delete(j)})))}else In(u)}if(d.length===0)return;let h=await Promise.all(d);cn===o.id&&h.some(Boolean)&&(c?gs(e,t,n,a,i):_n(e,t,n,a,i))}function aa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let d of o)if(!(!d||d===".")){if(d===".."){if(r.length===0)return null;r.pop();continue}r.push(d)}return r.length>0?r.join("/"):null}function oa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Qt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let d=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${d}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let h=i.length,u=aa(t,d),y=s(r||""),$=c?` title="${s(c)}"`:"";return u?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):oa(d)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(d)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${y||s(d)}]</span>`),`\0MEDIA${h}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,d,c)=>{let h=i.length,u=s(r),y=c?` title="${s(c)}"`:"",$=aa(t,d);return $?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s($)}"${y}>${u}</a>`):oa(d)?i.push(`<a href="${s(d)}" target="_blank" rel="noopener noreferrer"${y}>${u}</a>`):d.startsWith("#")?i.push(`<a href="${s(d)}"${y}>${u}</a>`):i.push(`<span class="md-file-ref"${y}>${u} <span class="text-faint mono">(${s(d)})</span></span>`),`\0MEDIA${h}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function hs(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ra(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=hs(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function zn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let d=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let u=d[1],y=d[2]||"",$=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)$.push(a[o]),o++;o<a.length&&o++;let m=y?`<div class="md-code-head"><span>${s(y)}</span></div>`:"";i.push(`<div class="md-code-block">${m}<pre><code>${s($.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;i.push(`<h${u}>${Qt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let y=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(y){let $=y[1].toUpperCase(),m={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},B=[y[2],...u.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${$.toLowerCase()}"><div class="md-alert-title">${m[$]||$}</div><div class="md-alert-body">${zn(B,t)}</div></div>`)}else i.push(`<blockquote>${zn(u.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&ra(a[o+1])){let u=hs(r);o+=2;let y=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)y.push(hs(a[o])),o++;let $=u.map(B=>`<th>${Qt(B,n)}</th>`).join(""),m=y.map(B=>`<tr>${u.map((H,x)=>`<td>${Qt(B[x]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${$}</tr></thead><tbody>${m}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let y=a[o].replace(/^\s*[-*+]\s+/,""),$=y.match(/^\[( |x|X)\]\s+(.*)$/);if($){let m=$[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${m?"checked":""} /> <span>${Qt($[2],n)}</span></li>`)}else u.push(`<li>${Qt(y,n)}</li>`);o++}i.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let y=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${Qt(y,n)}</li>`),o++}i.push(`<ol>${u.join("")}</ol>`);continue}let h=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&ra(a[o+1]));)h.push(a[o]),o++;i.push(`<p>${h.map(u=>Qt(u,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Kn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,ia=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function la(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),h=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),y=document.getElementById("docMarkPlanCb"),$=document.getElementById("docMarkWtCb"),m=document.getElementById("docRoleFlagsWrap"),B=document.getElementById("docPreviewPane"),H=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),D=document.getElementById("docSaveBtn"),U=document.getElementById("docCopyPathBtn"),j=document.getElementById("docDownloadBtn"),Z=document.getElementById("closeDocViewerBtn"),V=0,f="",g=null,S="preview",p=!1,M=!1,P="",N="",F,K=()=>t.classList.contains("hidden")||p||S!=="edit"?!1:x.value!==N||i.value.trim()!==P,O=async(q,X)=>{if(o)try{let he=((await e.listTaskFiles(q)).files||[]).filter(_=>_.isText||_.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...he.map(_=>`<option value="${s(_.relativePath)}">${s(_.relativePath)}</option>`)].join(""),X&&he.some(_=>_.relativePath.toLowerCase()===X.toLowerCase())){let _=he.find(ae=>ae.relativePath.toLowerCase()===X.toLowerCase());o.value=_?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},A=(q,X)=>{q.querySelectorAll("img[data-md-rel-img]").forEach(oe=>{let he=oe.dataset.mdRelImg||"";he&&e.getTaskFileUrl(X,he).then(_=>{oe.src=_,oe.style.cursor="zoom-in",oe.onclick=()=>{let ae={id:`file:${X}:${he}`,ownerKind:"Task",fileName:he.split("/").pop()||he,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:he,createdAtUtc:"",downloadUrl:_};Tn(ae,e,_)}}).catch(()=>{oe.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${he}]`})}),q.querySelectorAll("a[data-md-rel-link]").forEach(oe=>{oe.onclick=he=>{he.preventDefault();let _=oe.dataset.mdRelLink||"";if(!_)return;let ae=_.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(ae)?I({taskId:X,taskTitle:f,relativePath:_,mode:"preview",readOnly:p,onSaved:F}):e.downloadTaskFile(X,_).catch(ke=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${ke.message}`))}})},E=()=>{let q=(i.value||g?.relativePath||"").trim(),X=x.value;!q||/\.(md|markdown)$/i.test(q)?(B.innerHTML=X.trim()?`<article class="md-body">${zn(X,{currentRelativePath:q})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',A(B,V)):B.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(q)}</span></div><pre><code>${s(X)}</code></pre></div>`},k=()=>{let q=!p;d.classList.toggle("hidden",!q),D.classList.toggle("hidden",!q||S!=="edit"),c.classList.toggle("hidden",!q||S!=="edit"),h.classList.toggle("hidden",!q||S!=="edit"),m.classList.toggle("hidden",!q||S!=="edit"),r.classList.toggle("active",S==="preview"),d.classList.toggle("active",S==="edit"),i.readOnly=!q||!M&&S==="preview",S==="preview"?(B.classList.remove("hidden"),H.classList.add("hidden"),E()):(B.classList.add("hidden"),H.classList.remove("hidden"),x.focus())},l=q=>{let X=x.selectionStart??x.value.length,oe=x.selectionEnd??x.value.length,he=x.value.slice(0,X),_=x.value.slice(oe);x.value=`${he}${q}${_}`;let ae=X+q.length;x.selectionStart=ae,x.selectionEnd=ae,x.focus()},w=async q=>{if(!V||p||q.length===0)return;let X=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let oe of q)try{let he=(oe.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),_=X?`${X}/assets/${he}`:`assets/${he}`,ae=await e.uploadAttachment(oe,{taskId:V,relativePath:_,overwrite:!0}),pe=ae.relativePath||_,ke=X&&pe.startsWith(`${X}/`)?`./${pe.slice(X.length+1)}`:`./${pe}`,ie=ae.isImage?`
![${ae.fileName}](${ke})
`:`
[${ae.fileName}](${ke})
`;l(ie),v(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${pe}`)}catch(he){v(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${he.message}`)}},T=async()=>{let q=i.value.trim();if(!q){v("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}D.disabled=!0;try{let X=await e.writeTaskTextFile(V,q,{content:x.value,markAsPlan:y.checked,markAsWalkthrough:$.checked});g=X.file,M=!1,i.value=X.file.relativePath,P=X.file.relativePath,N=x.value,a.textContent=X.file.storagePath,v(`\u5DF2\u4FDD\u5B58 ${X.file.relativePath}`),O(V,X.file.relativePath),F&&await F(),S="preview",k()}catch(X){v(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${X.message}`)}finally{D.disabled=!1}},I=async q=>{if(V=q.taskId,f=q.taskTitle,p=!!q.readOnly,F=q.onSaved,g=null,n.textContent=`\u5DE5\u5355 #${q.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${q.taskTitle}`,y.checked=!!q.defaultMarkAsPlan,$.checked=!!q.defaultMarkAsWalkthrough,O(q.taskId,q.relativePath),q.relativePath){i.value=q.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",B.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Be("docViewerModal");try{let X=await e.readTaskTextFile(q.taskId,q.relativePath);g=X.file,M=!1,i.value=X.file.relativePath,a.textContent=X.file.storagePath,x.value=X.content,P=X.file.relativePath,N=X.content,y.checked=q.defaultMarkAsPlan||X.file.role==="plan",$.checked=q.defaultMarkAsWalkthrough||X.file.role==="walkthrough",S=p?"preview":q.mode||"preview"}catch(X){!p&&q.mode==="edit"?(M=!0,x.value=q.initialTemplate==="walkthrough"?Kn:q.initialTemplate==="plan"?ia:"",P=i.value.trim(),N=x.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",S="edit"):(B.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(X.message)}</div>`,S="preview")}}else M=!0,i.value=q.initialTemplate==="walkthrough"?"walkthrough.md":q.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=q.initialTemplate==="walkthrough"?Kn:q.initialTemplate==="plan"?ia:`# \u6587\u6863\u6807\u9898

`,P=i.value.trim(),N=x.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",S=p?"preview":"edit",Be("docViewerModal");k()},Y=()=>{xe("docViewerModal")};return Ae({id:"docViewerModal",onClose:Y,hasUnsavedChanges:K,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let q=o.value;if(!(!q||!V)){if(K()){v("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=g?.relativePath||"";return}I({taskId:V,taskTitle:f,relativePath:q,mode:"preview",readOnly:p,onSaved:F})}}),r.onclick=()=>{S="preview",k()},d.onclick=()=>{p||(S="edit",k())},c.onclick=()=>{x.value.trim()&&!x.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?l(`

${Kn}`):x.value.trim()||(x.value=Kn),$.checked=!0,i.value.trim()||(i.value="walkthrough.md")},h.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let q=u.files?Array.from(u.files):[];q.length>0&&w(q)},qt(x,q=>{w(q)}),x.addEventListener("paste",q=>{let X=ln(q.clipboardData);X.length>0&&(q.preventDefault(),w(X))}),x.addEventListener("keydown",q=>{(q.ctrlKey||q.metaKey)&&q.key.toLowerCase()==="s"&&(q.preventDefault(),!p&&S==="edit"&&T())}),D.onclick=()=>{T()},U.onclick=()=>{let q=g?.storagePath||i.value.trim();q&&ut(q,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},j.onclick=()=>{let q=g?.relativePath||i.value.trim();!q||!V||e.downloadTaskFile(V,q).catch(X=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${X.message}`))},Z.onclick=Y,{openDocument:I,close:Y}}var da=null;function ca(){da===null&&(da=window.setInterval(un,1e3))}function un(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let c=d/1e3,h=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${nt(c)})${r}`):h>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u7EA6\u5269 ${nt(h)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${nt(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let d=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*d)));t.style.width=`${c}%`})}function ua(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),h=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),y=document.getElementById("logLiveMeta"),$=document.getElementById("logLiveList"),m=document.getElementById("logFileKindSelect"),B=document.getElementById("logFileSelect"),H=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),D=document.getElementById("logCopyPathBtn"),U=document.getElementById("logFileMeta"),j=document.getElementById("logFileContent"),Z=document.getElementById("closeLogViewerBtn"),V="live",f=null,g=[],S="",p=()=>{f!==null&&(window.clearInterval(f),f=null)},M=()=>{p(),!t.classList.contains("hidden")&&V==="live"&&h.checked&&(f=window.setInterval(()=>{F()},3e3))},P=l=>{V=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),i.classList.toggle("hidden",l!=="live"),o.classList.toggle("hidden",l!=="files"),M()},N=l=>{if(l.length===0){$.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let w=[...l].reverse();$.innerHTML=w.map(T=>{let I=(T.level||"Information").toLowerCase(),Y=I==="error"||I==="critical"?"log-lvl-err":I==="warning"?"log-lvl-warn":I==="debug"||I==="trace"?"log-lvl-dbg":"log-lvl-inf",q=(T.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Y}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Fe(T.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(T.level)}</span>
            <span class="mono text-muted" title="${s(T.category)}">${s(q)}</span>
            ${T.taskId?`<span class="tag tag-parent">#${T.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(T.message)}</div>
          ${T.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(T.exception)}</pre></details>`:""}
        </div>
      `}).join("")},F=async()=>{try{let l=d.value.trim().replace(/^#/,""),w=l&&/^\d+$/.test(l)?Number(l):void 0,T=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:w,limit:300});y.textContent=`\u5171 ${T.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${T.logsDirectory}`,N(T.entries||[])}catch(l){y.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${l.message}`}},K=async(l,w)=>{try{let T=m.value||"all",I=await e.listLogFiles(T);if(g=I.files||[],g.length===0){B.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',U.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${I.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${I.testLogsDirectory}`,j.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(B.innerHTML=g.map(Y=>{let q=(Y.sizeBytes/1024).toFixed(1),X=Y.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",oe=`${Y.kind}::${Y.fileName}`;return`<option value="${s(oe)}">${s(X)} ${s(Y.fileName)} (${q} KB)</option>`}).join(""),l&&w){let Y=`${l}::${w}`,q=g.find(X=>`${X.kind}::${X.fileName}`.toLowerCase()===Y.toLowerCase());q&&(B.value=`${q.kind}::${q.fileName}`)}await O()}catch(T){U.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${T.message}`}},O=async()=>{let l=B.value;if(!l||!l.includes("::"))return;let[w,T]=l.split("::"),I=Number(H.value)||400;j.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Y=await e.readLogFileTail(w==="test"?"test":"server",T,I);S=Y.file.fullPath,U.textContent=`${Y.file.fullPath} \xB7 \u5171 ${Y.totalLines} \u884C${Y.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${I} \u884C\uFF09`:""}`,j.textContent=Y.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",j.scrollTop=j.scrollHeight}catch(Y){j.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Y.message}`}},A=async l=>{d.value=l?String(l):"",Be("logViewerModal"),P("live"),await F()},E=async(l,w)=>{m.value=l,Be("logViewerModal"),P("files"),await K(l,w)},k=()=>{p(),xe("logViewerModal")};return Ae({id:"logViewerModal",onClose:k}),n.onclick=()=>{P("live"),F()},a.onclick=()=>{P("files"),K()},r.onchange=()=>{F()},u.onclick=()=>{F()},h.onchange=M,c.addEventListener("keydown",l=>{l.key==="Enter"&&F()}),d.addEventListener("keydown",l=>{l.key==="Enter"&&F()}),m.onchange=()=>{K()},B.onchange=()=>{O()},H.onchange=()=>{O()},x.onclick=()=>{O()},D.onclick=()=>{S?ut(S,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):v("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},Z.onclick=k,{openLiveLogs:A,openLogFile:E,close:k}}function pa(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),h=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),m=document.getElementById("scanWorktreesBtn"),B=document.getElementById("cleanAllWorktreesBtn"),H=document.getElementById("cleanDeleteBranches"),x=null,D=[],U=()=>{if(!x)return;let V=i.value||Xe(x),f=x.adapters?.find(S=>S.name===V);if(o){let S=!!f?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!S)}let g=x.modelsByAdapter?.[V]||[];d.innerHTML=g.length>0?g.map(S=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(S.displayName)}</strong>
              <span class="tag mono">${s(S.modelId)}</span>
              <span class="tag">${s(S.source)}</span>
              ${S.description?`<span class="task-id">${s(S.description)}</span>`:""}
            </div>
            ${S.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(S.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',d.querySelectorAll("[data-del-model]").forEach(S=>{S.onclick=()=>{let p=S.dataset.delModel;(async()=>{try{await e.deleteModel(V,p),v(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${p}`),await t()}catch(M){v(`\u5220\u9664\u5931\u8D25\uFF1A${M.message}`)}})()}})},j=()=>{if(D.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=D.map((V,f)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(V.worktreePath)}</div>
          <div class="task-id">${s(V.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(V.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${f}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(V=>{V.onclick=()=>{let f=D[Number(V.dataset.cleanIdx)];f&&(async()=>{try{let g=await e.cleanupOrphanWorktrees([f.worktreePath],H.checked);v(`\u5DF2\u6E05\u7406 ${g.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await Z()}catch(g){v(`\u6E05\u7406\u5931\u8D25\uFF1A${g.message}`)}})()}})},Z=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{D=await e.listOrphanWorktrees(),j()}catch(V){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(V.message)}</div>`}};return Ae({id:"maintModal",onClose:()=>xe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>xe("maintModal"),i.onchange=U,o&&(o.onclick=()=>{let V=i.value||Xe(x);V&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let f=await e.refreshAdapterModels(V);v(`\u5DF2\u5237\u65B0 ${V} \u6A21\u578B\u5217\u8868\uFF08${(f.models||[]).length} \u4E2A\uFF09`),await t()}catch(f){v(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${f.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{xe("maintModal"),n()}),m.onclick=()=>{Z()},B.onclick=()=>{(async()=>{try{let V=await e.cleanupOrphanWorktrees([],H.checked);v(`\u5171\u6E05\u7406 ${V.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await Z()}catch(V){v(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${V.message}`)}})()},c.addEventListener("submit",V=>{V.preventDefault(),(async()=>{try{let f=i.value||Xe(x);await e.saveModel(f,h.value.trim(),u.value.trim(),y.value.trim()),c.reset(),v("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(f){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${f.message}`)}})()}),{open(V){x=V;let f=Xe(V);i.innerHTML=V.adapters.map(g=>`<option value="${s(g.name)}" ${g.name===f?"selected":""}>${s(g.displayName||g.name)}</option>`).join(""),U(),Be("maintModal"),Z()},refresh(V){x=V,a.classList.contains("hidden")||U()}}}var Eo=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Wt=null,pn=!1,Dt=null,mn=!1;function Bo(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function Co(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function lt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Wt&&e.presets.find(p=>p.id===Wt)||null,d=Dt&&e.rules.find(p=>p.id===Dt)||null,c=e.presets.length>0?e.presets.map(p=>{let M=e.activePresetId===p.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${M?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(p.name)}</strong>
                ${M?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${p.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(p.description)}</div>`:""}
              <div class="card-meta">${Co(p)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(p.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(p.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(p.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',h=new Map(e.presets.map(p=>[p.id,p])),u=e.rules.length>0?e.rules.map(p=>{let M=h.get(p.presetId),P=p.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":p.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${p.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(P)}</span>
                <span class="tag">${s(Bo(p.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(M?M.name:p.presetId)}</strong>
                ${p.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(p.name||"")}${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Fe(p.lastTriggeredAtUtc)}`:""}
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
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Fe(p.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',$=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",m=pn?`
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
  `:"",B=d?.daysOfWeek||[1,2,3,4,5],H=mn?`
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
          ${Eo.map(p=>`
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
      ${H}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${y}
    </div>
  `;let x=n.querySelector("#perfPlanGlobalEnabled");x&&(x.onchange=()=>{t.onSetEnabled(x.checked).then(p=>{t.onShowToast(p.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),lt(p,t)}).catch(p=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${p.message}`))});let D=n.querySelector("#perfApplyTemplateBtn");D&&(D.onclick=async()=>{let p=e.presets.length>0||e.rules.length>0,M=!1;if(p){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;M=!1}try{let P=await t.onApplyTemplate(M);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),lt(P,t)}catch(P){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${P.message}`)}});let U=n.querySelector("#perfAddPresetBtn");U&&(U.onclick=()=>{Wt=null,pn=!0,lt(e,t)});let j=n.querySelector("#perfCancelPresetFormBtn");j&&(j.onclick=()=>{Wt=null,pn=!1,lt(e,t)});let Z=n.querySelector("#perfPresetForm");Z&&(Z.onsubmit=async p=>{p.preventDefault();let M=(n.querySelector("#perfPresetName")?.value||"").trim(),P=(n.querySelector("#perfPresetDesc")?.value||"").trim(),N=n.querySelector("#perfPresetDispatch")?.value||"keep",F=(n.querySelector("#perfPresetCpu")?.value||"").trim(),K=(n.querySelector("#perfPresetCores")?.value||"").trim(),O=(n.querySelector("#perfPresetConc")?.value||"").trim(),A=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),E={id:Wt||"",name:M,description:P,dispatchPaused:N==="pause"?!0:N==="resume"?!1:null,maxCpuPerformancePercent:F!==""?Number(F):null,testMaxCpuCores:K!==""?Number(K):null,maxConcurrency:O!==""?Number(O):null,maxConcurrentTestRuns:A!==""?Number(A):null};try{let k=await t.onSavePreset(E);Wt=null,pn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${M}\u300D`),lt(k,t)}catch(k){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${k.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(p=>{p.onclick=async()=>{let M=p.dataset.presetId||"";p.disabled=!0;try{let P=await t.onApplyPreset(M,!1);t.onShowToast(P.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${P.record.presetName}\u300D\uFF1A${P.record.summary}`:`\u9884\u8BBE\u300C${P.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${P.record.errorMessage||P.record.summary}`),lt(P.snapshot,t)}catch(P){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${P.message}`)}finally{p.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(p=>{p.onclick=()=>{Wt=p.dataset.presetId||null,pn=!0,lt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(p=>{p.onclick=async()=>{let M=p.dataset.presetId||"",P=e.presets.find(F=>F.id===M);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${P?.name||M}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let F=await t.onDeletePreset(M);Wt===M&&(Wt=null,pn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),lt(F,t)}catch(F){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${F.message}`)}}});let V=n.querySelector("#perfAddRuleBtn");V&&(V.onclick=()=>{Dt=null,mn=!0,lt(e,t)});let f=n.querySelector("#perfCancelRuleFormBtn");f&&(f.onclick=()=>{Dt=null,mn=!1,lt(e,t)});let g=p=>{n.querySelectorAll(".perf-rule-day-cb").forEach(M=>{M.checked=p.includes(Number(M.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>g([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>g([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>g([0,6]));let S=n.querySelector("#perfRuleForm");S&&(S.onsubmit=async p=>{p.preventDefault();let M=(n.querySelector("#perfRuleTime")?.value||"").trim(),P=n.querySelector("#perfRulePreset")?.value||"",N=(n.querySelector("#perfRuleName")?.value||"").trim(),F=n.querySelector("#perfRuleNotify")?.checked??!0,K=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(O=>O.checked).map(O=>Number(O.value));try{let O=await t.onSaveRule({id:Dt||"",name:N,enabled:d?.enabled??!0,presetId:P,daysOfWeek:K,timeOfDay:M,notifyOnTrigger:F});Dt=null,mn=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),lt(O,t)}catch(O){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${O.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(p=>{p.onclick=async()=>{let M=p.dataset.ruleId||"",P=p.dataset.nextEnabled==="1";try{let N=await t.onToggleRule(M,P);t.onShowToast(P?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),lt(N,t)}catch(N){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${N.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(p=>{p.onclick=()=>{Dt=p.dataset.ruleId||null,mn=!0,lt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(p=>{p.onclick=async()=>{let M=p.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let N=await t.onDeleteRule(M);Dt===M&&(Dt=null,mn=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),lt(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}})}function ma(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let d=o.name===t?1:0,c=r.name===t?1:0;if(d!==c)return c-d;let h=o.isAvailable?1:0,u=r.isAvailable?1:0;return h!==u?u-h:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,d=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,h=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,y=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",$=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",m=c||h||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${h?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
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
    `}).join("")}</div>`}function fa(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Lo(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Ao(e){return`pwsh -File "${e}"`}function Ro(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function ga(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-d,y=Math.max(r,i-d-r),$=Math.max(r,Math.min(u,y));e.style.left=`${Math.round($)}px`,e.style.right="auto";let m=a.bottom+6,B=m;if(c>0&&m+c>o-r&&a.top-c-6>=r)B=a.top-c-6;else{let H=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),x=Math.max(r,o-H-r);B=Math.max(r,Math.min(m,x))}e.style.top=`${Math.round(B)}px`}function vs(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],d=i?.running||[],c=i?.queued||[],h=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,u=o?d.find(j=>j.taskId===o.taskId&&j.kind==="MergeVerify"):void 0,y=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${Un(o,void 0,u)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',$=r.length>0?r.map(j=>`
        <div class="queue-entry" data-pop-task="${j.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${j.queuePosition}</strong> <span class="task-key task-key-sm">#${j.taskId}</span> ${s(j.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${j.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${j.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${j.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${qe(j.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${j.priority}</span>
          </div>
        </div>
      `).join(""):"",m=d.length>0?d.map(j=>`
        <div class="queue-entry" data-pop-task="${j.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${j.taskId}</span> <strong>${s(j.taskTitle)}</strong></span>
          </div>
          ${Mn(j,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',B=c.length>0?c.map(j=>`
        <div class="queue-entry" data-pop-task="${j.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${j.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${j.taskId}</span> ${s(j.taskTitle)}</span>
            <span class="test-progress-meta">${j.estimatedRemainingMs?`\u7EA6\u7B49 ~${qe(j.estimatedRemainingMs)}`:s(j.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",H=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",x=(i?.diagnostics||[]).filter(j=>j.severity==="Warning"||j.severity==="Error"),D=x.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${x.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(x[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${d.length}/${h}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${H}
    ${D}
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
          <span class="column-count">${d.length}/${h} \xB7 \u961F ${c.length}</span>
        </div>
        ${m}
        ${B?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${B}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(j=>{j.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(j.dataset.popTask))}});let U=e.querySelector("#popUnlockMergeBtn");if(U&&a?.mergeLockTaskId){let j=a.mergeLockTaskId;U.onclick=()=>{(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${j} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let j of["popOpenProfilerBtn","popBannerProfilerBtn"]){let Z=e.querySelector(`#${j}`);Z&&n.onOpenTestProfilerModal&&(Z.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Gn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,d=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,h=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,u=Math.max(1,i?.totalLogicalProcessors??16),y=i?.testMaxCpuCores??0,$=y>0&&y<u?`${y}/${u}`:`\u4E0D\u9650(${u})`,m=o.find(E=>E.name==="antigravity"),B=e.dataset.antigravityConnectOpen==="1",H=Lo(t),x=Ao(H),D=Ro(H),U=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",j=ma(o,U,B),Z=d&&i?`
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
          <span class="stepper-val">${$}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${d&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${Z}
    ${Ho(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${U?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(U)}</span>`:""}
      </div>
      ${j}
      ${m?`
      <div id="resAntigravityForm" class="${B?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(D)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(x)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(H)}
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
  `;let V=e.querySelector("#resDecConc");V&&(V.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let f=e.querySelector("#resIncConc");f&&(f.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let g=e.querySelector("#resDecTest");g&&(g.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,h-1))});let S=e.querySelector("#resIncTest");S&&(S.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,h+1))});let p=e.querySelector("#resDecCores");p&&(p.onclick=()=>{if(u<=1)return;let E=y<=0||y>=u?u-1:Math.max(1,y-1);n.onUpdateRuntime(void 0,void 0,void 0,E)});let M=e.querySelector("#resIncCores");M&&(M.onclick=()=>{if(y<=0||y>=u)return;let E=y+1>=u?0:y+1;n.onUpdateRuntime(void 0,void 0,void 0,E)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(E=>{E.onclick=()=>{let k=E.dataset.presetId||"";!k||!n.onApplyPerformancePreset||(E.disabled=!0,n.onApplyPerformancePreset(k).finally(()=>{E.disabled=!1}))}});let P=e.querySelector("#resProbeAntigravityBtn");P&&(P.onclick=()=>{n.onProbeAntigravity&&(P.disabled=!0,P.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{P.disabled=!1,P.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let N=e.querySelector("#resToggleConnectBtn"),F=e.querySelector("#resAntigravityForm");N&&F&&(N.onclick=()=>{let E=F.classList.contains("hidden");e.dataset.antigravityConnectOpen=E?"1":"0",F.classList.toggle("hidden",!E),N.textContent=E?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let K=e.querySelector("#resCopyChatPromptBtn");K&&(K.onclick=()=>{navigator.clipboard?.writeText(D).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${D}`)})});let O=e.querySelector("#resCopySyncCmdBtn");O&&(O.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${x}`)})});let A=e.querySelector("#resAgSubmitBtn");A&&(A.onclick=()=>{if(!n.onConnectAntigravity)return;let E=e.querySelector("#resAgAddress")?.value.trim()??"",k=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!E||!k){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}A.disabled=!0,A.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:E,csrfToken:k,projectId:l||void 0}).then(w=>{w?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{A.disabled=!1,A.textContent="\u8FDE\u63A5"})}),fa(e,n)}function Ho(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var ha=!1,Me=null;function Pn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Qn(e){if(!Me)return;let t=Me.resolve;Me=null,xe("pathPickerModal"),t(e)}async function xt(e){if(!Me)return;let t=Pn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await Me.transport.browseFileSystem({path:e,mode:Me.mode,includeHidden:Me.includeHidden});if(!Me)return;Me.lastResult=n,Me.currentPath=n.currentPath||"",Me.mode==="directory"&&(Me.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),bs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function bs(){if(!Me||!Me.lastResult)return;let e=Pn(),t=Me.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Me.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${le(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{xt(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${le("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===d.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";xt(r==="__roots__"?"__roots__":r)}});let a=Me.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Me?.selectedPath&&Me.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),d=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",h=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||Me?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",y=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${le(d,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${h}
              ${y}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",d=o.dataset.ppDir==="1";o.onclick=()=>{Me&&(d?xt(r):(Me.selectedPath=r,ys(),bs()))},o.ondblclick=()=>{Me&&(!d||Me.mode==="directory")&&Qn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Me&&(Me.selectedPath=o.dataset.ppSelect||"",ys(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let c=(d.dataset.ppRow||"").toLowerCase()===Me?.selectedPath.toLowerCase();d.classList.toggle("is-selected",c)}))}})),ys()}function ys(){if(!Me)return;let e=Pn(),t=Me.selectedPath||Me.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Wo(){if(ha)return;ha=!0;let e=Pn();Ae({id:"pathPickerModal",onClose:()=>{if(Me){let n=Me.resolve;Me=null,n(null)}}}),e.closeBtn.onclick=()=>Qn(null),e.cancelBtn.onclick=()=>Qn(null),e.confirmBtn.onclick=()=>{let n=Me?.selectedPath||Me?.currentPath||"";n&&Qn(n)},e.goBtn.onclick=()=>{xt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),xt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Me?.lastResult&&xt(Me.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{xt("__roots__")},e.refreshBtn.onclick=()=>{Me&&xt(Me.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Me&&(Me.includeHidden=e.hiddenCb.checked,xt(Me.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Me&&(Me.filterText=e.filterInput.value,bs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Me||!Me.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){v("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Me.transport.createDirectory(Me.currentPath,n);e.newFolderWrap.classList.add("hidden"),v(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await xt(a.fullPath)}catch(a){v(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Do(e,t={}){Wo(),Me&&(Me.resolve(null),Me=null);let n=Pn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Me={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Be("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),xt(t.initialPath?.trim()||void 0)})}function En(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${le("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Do(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Fo(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function va(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function ya(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function Jn(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let d=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${va(r.vcsKind)}
              ${ya(r)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let d=r.dataset.switchRepo||"";if(!d||d===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function ba(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",d=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${d?`\uFF08\u5F53\u524D\uFF1A${s(d)}\uFF09`:""}</option>`,...i.map(x=>{let D=x.displayName||x.name,U=x.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(x.name)}"${r===x.name?" selected":""}>${s(D)} (${U})</option>`})].join(""),h=i.map(x=>`
    <span class="tag ${x.isAvailable?"tag-hash":""}" title="${s(x.statusSummary)}">
      ${s(x.displayName||x.name)}: ${x.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <div class="card-meta">${h||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
  `,En(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),En(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=x=>{x.preventDefault();let D=e.querySelector("#emptyAddRepoBtn"),U=e.querySelector("#emptyAddRepoPath").value.trim(),j=e.querySelector("#emptyAddRepoName").value.trim(),Z=e.querySelector("#emptyAddRepoBranch").value.trim(),V=e.querySelector("#emptyAddInitGit").checked;U&&(D.disabled=!0,D.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:U,name:j||void 0,baseBranch:Z||void 0,createDirectory:!1,initializeGit:V,createInitialCommit:!0,activate:!0}).then(async f=>{v(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{v(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{D.disabled=!1,D.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let y=e.querySelector("#emptyCreateRepoForm");y.onsubmit=x=>{x.preventDefault();let D=e.querySelector("#emptyCreateRepoBtn"),U=e.querySelector("#emptyCreateRepoPath").value.trim(),j=e.querySelector("#emptyCreateRepoName").value.trim(),Z=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",V=e.querySelector("#emptyCreateInitCommit").checked;U&&(D.disabled=!0,D.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:U,name:j||void 0,baseBranch:Z,createDirectory:!0,initializeGit:!0,createInitialCommit:V,activate:!0}).then(async f=>{v(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{v(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{D.disabled=!1,D.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let $=e.querySelector("#emptyUserPrefForm"),m=e.querySelector("#emptyPrefAdapter"),B=e.querySelector("#emptyPrefModelHost"),H=gt(B,{transport:n,boardState:t,adapterName:m.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});m.onchange=()=>{H.setState({adapterName:m.value})},$.onsubmit=x=>{x.preventDefault();let D=m.value,U=H.getValue();n.updateUserConfig({defaultAdapter:D,defaultModel:U}).then(async()=>{v("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(j=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${j.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ka(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",d=null,c=[],h=null,u=null,y=[],$=()=>{for(let U of y)U.destroy();y=[]},m=()=>{$(),xe("repoManagerModal")};Ae({id:"repoManagerModal",onClose:m}),document.getElementById("closeRepoManagerBtn").onclick=m,i.onclick=()=>{r="repos",H()},o.onclick=()=>{r="user",H()};async function B(U){d=U;try{let j=await e.listRepositories();c=j.repositories||[],h=j.activeRepositoryId||null,u=j.userConfig||U?.userConfig||null}catch{c=U?.repositories||[],h=U?.activeRepositoryId||null,u=U?.userConfig||null}H()}function H(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?x():D()}function x(){$();let U=d?.adapters||[],j=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(f=>{let g=!!(h&&f.id===h),S=f.configuredDefaultAdapter||"",p=[`<option value=""${S?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...U.map(F=>{let K=F.displayName||F.name;return`<option value="${s(F.name)}"${S.toLowerCase()===F.name.toLowerCase()?" selected":""}>${s(K)}\uFF08${F.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),M=!!(f.configuredDefaultAdapter||f.configuredDefaultModel),P=f.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",N=f.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${g?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(f.name)}</strong>
                <span class="tag">${s(f.baseBranch||"main")}</span>
                ${va(f.vcsKind)}
                ${ya(f)}
                ${M?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(P)} / ${s(N)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${g?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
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
                  ${M?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(f.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(P)}</code> / <code>${s(N)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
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
              ${g?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(f.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(f.id)}" data-mgr-name="${s(f.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${c.length} \u4E2A\u4ED3\u5E93</span>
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
    `;for(let f of c){let g=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(f.id)}"]`),S=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(f.id)}"]`),p=a.querySelector(`[data-mgr-save-model="${CSS.escape(f.id)}"]`),M=a.querySelector(`[data-mgr-reset-model="${CSS.escape(f.id)}"]`);if(!g||!S||!p)continue;let P=gt(S,{transport:e,boardState:d,adapterName:g.value||"auto",value:f.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(P),g.onchange=()=>{P.setState({adapterName:g.value||"auto"})},p.onclick=()=>{p.disabled=!0,p.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(f.id,{defaultAdapter:g.value,defaultModel:P.getValue()}).then(async N=>{c=N.repositories||c;let F=N.syncedTaskCount??0,K=F>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${F} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u5DF2\u4FDD\u5B58\u300C${N.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${K}`),await t.onUserConfigUpdated(),x()}).catch(N=>{v(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${N.message}`)}).finally(()=>{p.disabled=!1,p.textContent="\u4FDD\u5B58\u6A21\u578B"})},M&&(M.onclick=()=>{M.disabled=!0,e.updateRepositorySettings(f.id,{defaultAdapter:"",defaultModel:""}).then(async N=>{c=N.repositories||c;let F=N.syncedTaskCount??0,K=F>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${F} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u5DF2\u6062\u590D\u300C${N.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${K}`),await t.onUserConfigUpdated(),x()}).catch(N=>{v(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${N.message}`)}).finally(()=>{M.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(f=>{f.onchange=()=>{let g=f.dataset.mgrWtToggle||"";if(!g)return;let S=f.checked;f.disabled=!0,e.updateRepositorySettings(g,{requireWalkthrough:S}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${S?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!S,v(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(f=>{f.onchange=()=>{let g=f.dataset.mgrAuditToggle||"";if(!g)return;let S=f.checked;f.disabled=!0,e.updateRepositorySettings(g,{requireParentAuditRound:S}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${S?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!S,v(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(f=>{let g=f.dataset.mgrReviewPolicy||"",S=f.value;f.dataset.prev=S,f.onchange=()=>{if(!g)return;let p=f.value,M=f.dataset.prev||"Agent";f.disabled=!0,e.updateRepositorySettings(g,{reviewPolicy:p}).then(async P=>{c=P.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(P=>{f.value=M,v(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(f=>{let g=f.dataset.mgrScopeMode||"",S=f.value;f.dataset.prev=S,f.onchange=()=>{if(!g)return;let p=f.value,M=f.dataset.prev||"EnforceWhenDeclared";f.disabled=!0,e.updateRepositorySettings(g,{scopeEnforcement:p}).then(async P=>{c=P.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(P=>{f.value=M,v(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(f=>{let g=f.dataset.mgrIsolationMode||"",S=f.value;f.dataset.prev=S,f.onchange=()=>{if(!g)return;let p=f.value,M=f.dataset.prev||"Auto";f.disabled=!0,e.updateRepositorySettings(g,{workspaceIsolationMode:p}).then(async P=>{c=P.repositories||c,f.dataset.prev=p,v(`\u5DF2\u5C06\u300C${P.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated(),await B(d)}).catch(P=>{f.value=M,v(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(f=>{f.onchange=()=>{let g=f.dataset.mgrSelfExpand||"";if(!g)return;let S=f.checked;f.disabled=!0,e.updateRepositorySettings(g,{allowAgentSelfExpandScope:S}).then(async p=>{c=p.repositories||c,v(`\u5DF2\u4E3A\u300C${p.repository.name}\u300D${S?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(p=>{f.checked=!S,v(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(f=>{let g=f.dataset.mgrSaveScopes||"",S=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(g)}"]`),p=()=>{if(!g||!S)return;let M=Fo(S.value);f.disabled=!0,f.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(g,{defaultAllowedScopes:M}).then(async P=>{c=P.repositories||c;let N=P.repository.defaultAllowedScopes||[];S.value=N.join(", "),v(N.length>0?`\u5DF2\u4FDD\u5B58\u300C${P.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${N.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${P.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(P=>{v(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{f.disabled=!1,f.textContent="\u4FDD\u5B58\u8303\u56F4"})};f.onclick=p,S&&(S.onkeydown=M=>{M.key==="Enter"&&(M.preventDefault(),p())})}),a.querySelectorAll("[data-mgr-switch]").forEach(f=>{f.onclick=()=>{let g=f.dataset.mgrSwitch||"";g&&(f.disabled=!0,e.switchRepository(g).then(async S=>{v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${S.repository.name}`),m(),await t.onRepositoryChanged()}).catch(S=>{v(`\u5207\u6362\u5931\u8D25\uFF1A${S.message}`),f.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(f=>{f.onclick=()=>{let g=f.dataset.mgrRemove||"",S=f.dataset.mgrName||g;g&&(async()=>{if(await _e(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${S}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(g,!1),v(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${S}`),await t.onRepositoryChanged(),await B(d)}catch(M){let P=M.message;if(P.includes("force=true")){if(!await _e(`${P}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(g,!0),v(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${S}`),await t.onRepositoryChanged(),await B(d)}else v(`\u79FB\u9664\u5931\u8D25\uFF1A${P}`)}})()}});let Z=a.querySelector("#mgrRepoPath");En(Z,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let V=a.querySelector("#mgrAddRepoForm");V.onsubmit=f=>{f.preventDefault();let g=a.querySelector("#mgrAddRepoSubmitBtn"),S=a.querySelector("#mgrRepoPath").value.trim(),p=a.querySelector("#mgrRepoName").value.trim(),M=a.querySelector("#mgrRepoBranch").value.trim(),P=a.querySelector("#mgrVcsKind")?.value||"Auto",N=a.querySelector("#mgrIsolationMode")?.value||"Auto",F=a.querySelector("#mgrCreateDir").checked,K=a.querySelector("#mgrInitGit").checked||F&&(P==="Auto"||P==="Git"),O=a.querySelector("#mgrInitCommit").checked;S&&(g.disabled=!0,g.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:S,name:p||void 0,baseBranch:M||void 0,vcsKind:P,workspaceIsolationMode:N,createDirectory:F,initializeGit:K,createInitialCommit:O,activate:!0}).then(async A=>{v(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${A.repository.name}`),m(),await t.onRepositoryChanged()}).catch(A=>{v(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${A.message}`)}).finally(()=>{g.disabled=!1,g.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function D(){$();let U=u,j=d?.adapters||[],Z=U?.defaultAdapter||"auto",V=U?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"",f=[`<option value="auto"${Z==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${V?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(V)}\uFF09`:""}</option>`,...j.map(K=>{let O=K.displayName||K.name;return`<option value="${s(K.name)}"${Z===K.name?" selected":""}>${s(O)}\uFF08${K.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),g=K=>[`<option value=""${!K||K==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${V?`\uFF08${s(V)}\uFF09`:""}</option>`,...j.map(O=>{let A=O.displayName||O.name;return`<option value="${s(O.name)}"${K.toLowerCase()===O.name.toLowerCase()?" selected":""}>${s(A)}\uFF08${O.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),S=on.map(K=>{let A=U?.modelTiers?.[K.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${K.badgeClass}">${s(K.label.toUpperCase())}</span>
              <strong>${s(K.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(K.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${K.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${K.key}">${g(A)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${K.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(U?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(U?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${le("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${S}</div>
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
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(U?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(U?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${U?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(U?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(U?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let p=a.querySelector("#ucDefaultAdapter"),M=gt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:d,adapterName:p.value,value:U?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(M);let P={};for(let K of on){let O=a.querySelector(`#ucTierAdapter_${K.key}`),A=a.querySelector(`#ucTierModelHost_${K.key}`),E=U?.modelTiers?.[K.key],k=O.value||p.value||"auto",l=gt(A,{transport:e,boardState:d,adapterName:k,value:E?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${K.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});y.push(l),P[K.key]={adapterSelect:O,modelSelector:l},O.onchange=()=>{let T=O.value||p.value||"auto",I=T==="auto"?U?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"":T,Y=d?.modelsByAdapter?.[I]||[],q=l.getValue(),X=!q||Y.some(oe=>oe.modelId.toLowerCase()===q.toLowerCase());l.setState({adapterName:T,value:X?q:Y[0]?.modelId||""})};let w=a.querySelector(`[data-clear-tier="${K.key}"]`);w&&(w.onclick=()=>{O.value="",l.setState({adapterName:p.value||"auto",value:""})})}p.onchange=()=>{M.setState({adapterName:p.value});for(let K of on){let O=P[K.key];O.adapterSelect.value||O.modelSelector.setState({adapterName:p.value||"auto"})}};let N=a.querySelector("#ucDefaultWorktreeRoot");En(N,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let F=a.querySelector("#userConfigForm");F.onsubmit=K=>{K.preventDefault();let O=a.querySelector("#ucSaveBtn"),A=p.value,E=M.getValue(),k=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),l=a.querySelector("#ucServerHost").value.trim(),w=Number(a.querySelector("#ucServerPort").value)||18490,T=a.querySelector("#ucUpdateFeedUrl").value,I={pro:{adapterName:P.pro.adapterSelect.value,model:P.pro.modelSelector.getValue()},flash:{adapterName:P.flash.adapterSelect.value,model:P.flash.modelSelector.getValue()},lite:{adapterName:P.lite.adapterSelect.value,model:P.lite.modelSelector.getValue()}};O.disabled=!0,e.updateUserConfig({defaultAdapter:A,defaultModel:E,modelTiers:I,defaultWorktreeRoot:k,serverHost:l,serverPort:w,updateFeedUrl:T.trim()}).then(async Y=>{u=Y,d&&(d.userConfig=Y);let q=Y.syncedTaskCount??0,X=q>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${q} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";v(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${X}`),await t.onUserConfigUpdated(),D()}).catch(Y=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Y.message}`)}).finally(()=>{O.disabled=!1})}}return{open(U,j="repos"){r=j,Be("repoManagerModal"),B(U)},close:m}}function wa(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),h=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),y=document.getElementById("schCronWrap"),$=document.getElementById("schIntervalMinutes"),m=document.getElementById("schCronExpr"),B=document.getElementById("schCronPreset"),H=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),D=document.getElementById("schTitleTemplate"),U=document.getElementById("schDesc"),j=document.getElementById("schPriority"),Z=document.getElementById("schMode"),V=document.getElementById("schWorkflowWrap"),f=document.getElementById("schWorkflowId"),g=document.getElementById("schWorkflowMeta"),S=document.getElementById("schWorkflowInputsHost"),p=document.getElementById("schAutoMerge"),M=document.getElementById("schTierShortcutHost"),P=document.getElementById("schAdapter"),N=document.getElementById("schModelSelectorHost"),F=document.getElementById("schPreset"),K=document.getElementById("schTagPicker"),O=document.getElementById("schEnabled"),A=document.getElementById("schPublish"),E=null,k=null,l=new Set,w=null,T=[],I=[],Y={},q=0,X=()=>{let W=h.value==="Cron";u.classList.toggle("hidden",W),y.classList.toggle("hidden",!W)},oe=async(W,G=!0)=>{let C=Z.value==="Workflow";if(V.classList.toggle("hidden",!C),!C){g.textContent="",S.classList.add("hidden"),S.innerHTML="";return}let J=++q;Y=G?{...Y,...mt(S)}:{};let z=W!==void 0?W||"":f.value;z&&!Array.from(f.options).some(ne=>ne.value===z)&&(f.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(z)}">${s(z)}</option>`,f.value=z);try{T=await Lt(e,E?.activeRepositoryId)}catch{T=[]}if(J!==q)return;f.innerHTML=Ct(T,z),f.value=z;let Q=T.find(ne=>ne.canonicalRef===z);if(g.textContent=Q?[Q.description,Q.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!z){I=[],S.classList.add("hidden"),S.innerHTML="";return}S.classList.remove("hidden"),S.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{I=await At(e,z)}catch{I=[]}J===q&&(S.innerHTML=Ot(I,Y,!1,"sch"))},he=()=>{rn(M,E,{adapterName:P.value,model:w?.getValue()||""},{onSelectTier:(W,G)=>{if(P.value==="auto")_("auto",W);else if(G.isConfigured){let C=E?.adapters.find(J=>J.name.toLowerCase()===G.adapterName.toLowerCase());C&&(P.value=C.name),_(P.value,G.model)}else _(P.value,W),v(`${W.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);he()},onOpenTierConfig:a})},_=(W,G)=>{if(!E)return;let C=W==="auto",J=C?Xe(E):W,z=E.modelsByAdapter?.[J]||[],Q=G??(C?"flash":E.config.defaultModel||z[0]?.modelId||"pro");w?w.setState({boardState:E,adapterName:W,value:Q,includeTierOptions:C}):w=gt(N,{transport:e,boardState:E,adapterName:W,value:Q,allowEmpty:!1,includeTierOptions:C,allowCustom:!0,onChange:()=>he()}),he()},ae=(W,G,C)=>{if(!E)return;let J=Xe(E),z=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(J)}\uFF09</option>`,...E.adapters.map(fe=>`<option value="${s(fe.name)}">${s(fe.displayName||fe.name)} (${fe.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];W&&W!=="auto"&&!E.adapters.some(fe=>fe.name===W)&&z.push(`<option value="${s(W)}">${s(W)}</option>`),P.innerHTML=z.join("");let Q=W||J;P.value=Q,_(Q,G);let ne=[...new Set(["default",...E.config.verifyPresets||[],"skip"])];F.innerHTML=ne.map(fe=>`<option value="${s(fe)}">${fe==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":fe==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(fe)}</option>`).join(""),F.value=C||"default";let ye=St(E.snapshot.tags||[]);if(ye.length===0){K.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}K.innerHTML=ye.map(({tag:fe,depth:Re})=>`
      <label class="picker-row" style="padding-left:${Re*14+4}px;">
        <input type="checkbox" data-sch-tag="${fe.id}" ${l.has(fe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(fe.color)};"></span>
        <span class="picker-text">${s(fe.name)}</span>
      </label>
    `).join(""),K.querySelectorAll("[data-sch-tag]").forEach(fe=>{fe.onchange=()=>{let Re=Number(fe.dataset.schTag);fe.checked?l.add(Re):l.delete(Re)}})},pe=()=>{k=null,l=new Set,d.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),h.value="Interval",$.value="60",m.value="0 9 * * *",B.value="",H.value="",x.value="0",j.value="50",Z.value="AutoImplement",f.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value="",I=[],Y={},p.value=E?.config.autoMergeByDefault===!1?"false":"true",O.checked=!0,A.checked=!0,X(),oe("",!1),ae()},ke=W=>{if(k=W.id,l=new Set(W.tagIds||[]),d.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${W.id}\uFF1A${W.name}`,c.value=W.name,h.value=W.scheduleKind,$.value=String(W.intervalMinutes||60),m.value=W.cronExpression||"0 9 * * *",B.value="",H.value=W.precheckCommand||"",x.value=String(typeof W.precheckTimeoutSeconds=="number"&&W.precheckTimeoutSeconds>=0?W.precheckTimeoutSeconds:0),D.value=W.taskTitleTemplate,U.value=W.taskDescription||"",j.value=String(W.priority),!Array.from(Z.options).some(C=>C.value===W.executionMode)&&W.executionMode){let C=document.createElement("option");C.value=W.executionMode,C.textContent=W.executionMode,C.hidden=!0,Z.appendChild(C)}Z.value=W.executionMode||"AutoImplement";let G=W.workflowId||"";f.innerHTML=G?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(G)}">${s(G)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value=G,p.value=W.autoMerge?"true":"false",O.checked=W.enabled,A.checked=W.publishImmediately,Y=W.workflowInputs?{...W.workflowInputs}:{},X(),oe(G,!0),ae(W.adapterName,W.model,W.verifyPreset)},ie=W=>{if(W.scheduleKind==="Cron")return`Cron: ${W.cronExpression||"-"}`;let G=W.intervalMinutes;return G%1440===0?`\u6BCF ${G/1440} \u5929`:G%60===0?`\u6BCF ${G/60} \u5C0F\u65F6`:`\u6BCF ${G} \u5206\u949F`},me=W=>{let G=!!(W.precheckCommand&&W.precheckCommand.trim()),C=W.lastPrecheckOutcome&&W.lastPrecheckOutcome!=="None";if(!G&&!C&&(W.healthySkipCount||0)<=0)return"";let J=vn(W.lastPrecheckOutcome),z=W.precheckTimeoutSeconds>0?`${W.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",Q=W.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(Fe(W.lastPrecheckAtUtc))}</span>`:"",ne=G?`<div class="schedule-precheck-cmd" title="${s(W.precheckCommand)}">\u547D\u4EE4 (${z})\uFF1A${s(W.precheckCommand)}</div>`:"",ye=W.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(W.lastPrecheckSummary)}">${s(W.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${J.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${J.tagClass}">${s(J.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${W.healthySkipCount||0} \u6B21</span>
          </span>
          ${Q}
        </div>
        ${ne}
        ${ye}
      </div>
    `},de=()=>{if(!E)return;let W=E.snapshot.scheduledTasks||[];if(W.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=W.map(C=>{let J=C.lastTaskStatus?tt[C.lastTaskStatus]||C.lastTaskStatus:"\u5DF2\u79FB\u9664",z=!!(C.lastTaskId&&C.lastTaskStatus&&!["Done","Cancelled"].includes(C.lastTaskStatus)),Q=!!(C.precheckCommand&&C.precheckCommand.trim()),ne=vn(C.lastPrecheckOutcome),ye=C.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${C.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${C.lastTaskId} [${s(J)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',fe=me(C),Re=C.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(C.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${C.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${C.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${C.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${C.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Ee=Q||C.lastPrecheckOutcome&&C.lastPrecheckOutcome!=="None"?`<span class="tag ${ne.tagClass}">${s(ne.label)}</span>`:"",Ue=Q||(C.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${C.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${C.hasOverlapWarning||C.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(C.name)}</strong>
              <span class="tag ${C.enabled?"tag-hash":""}">${C.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ie(C))}</span>
              ${C.executionMode==="Workflow"||C.workflowId?`<span class="tag tag-wf">WF:${s(Bt(C.workflowId)||"Workflow")}</span>`:""}
              ${Ee}
              ${!Q&&z?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${C.id} \xB7 \u5EFA\u5355 ${C.triggerCount} \u6B21${Ue}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(C.taskTitleTemplate)} \xB7 ${s(C.model)} \xB7 P${C.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${C.enabled?s(Fe(C.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${C.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(Fe(C.lastTriggeredAtUtc))}`:""}
          </div>
          ${fe}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ye}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${C.id}" data-next-enabled="${C.enabled?"false":"true"}">${C.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${C.id}">${Q?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${C.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${C.id}">\u5220\u9664</button>
            </div>
          </div>
          ${Re}
        </div>
      `}).join("");let G=new Map(W.map(C=>[C.id,C]));o.querySelectorAll("[data-jump-sch-task]").forEach(C=>{C.onclick=()=>{xe("scheduleModal"),n(Number(C.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(C=>{C.onclick=()=>{let J=Number(C.dataset.toggleSch),z=C.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(J,z),v(z?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(Q){v(`\u5207\u6362\u5931\u8D25\uFF1A${Q.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(C=>{C.onclick=()=>{let J=Number(C.dataset.triggerSch),z=C.textContent||"\u7ACB\u5373\u89E6\u53D1";C.disabled=!0,C.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let Q=await e.triggerScheduleNow(J);v(Q.message||(Q.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(Q){v(`\u89E6\u53D1\u5931\u8D25\uFF1A${Q.message}`)}finally{C.disabled=!1,C.textContent=z}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(C=>{C.onclick=()=>{let J=Number(C.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(J),v("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(z){v(`\u6D88\u9664\u5931\u8D25\uFF1A${z.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(C=>{C.onclick=()=>{let J=G.get(Number(C.dataset.editSch));J&&ke(J)}}),o.querySelectorAll("[data-del-sch]").forEach(C=>{C.onclick=()=>{let J=Number(C.dataset.delSch);(async()=>{try{await e.deleteSchedule(J),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),k===J&&pe(),await t()}catch(z){v(`\u5220\u9664\u5931\u8D25\uFF1A${z.message}`)}})()}})};h.onchange=X,Z.onchange=()=>{oe(void 0,!0)},f.onchange=()=>{Y={},oe(f.value,!1)},P.onchange=()=>{let W=P.value,G=w?.getValue()||"",C=W==="auto"?Xe(E):W,J=E?.modelsByAdapter?.[C]||[],z=W==="auto"||J.some(Q=>Q.modelId.toLowerCase()===G.toLowerCase());_(W,z?G:J[0]?.modelId||G)},B.onchange=()=>{B.value&&(m.value=B.value)};let ve=()=>{w?.destroy(),w=null,xe("scheduleModal")};return Ae({id:"scheduleModal",onClose:ve}),document.getElementById("closeScheduleModalBtn").onclick=ve,document.getElementById("resetScheduleFormBtn").onclick=()=>pe(),r.addEventListener("submit",W=>{W.preventDefault(),(async()=>{try{if(Z.value==="Workflow"&&!f.value){v("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let G;if(Z.value==="Workflow"&&f.value){let ne={...Y,...mt(S)};for(let ye of I)if(ye.required&&!(ne[ye.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${ye.name}`);return}G=Ut(ne)}let C=H.value.trim(),J=Number(x.value),z=Number.isFinite(J)&&x.value.trim()!==""?Math.max(0,Math.round(J)):0,Q={name:c.value.trim(),enabled:O.checked,scheduleKind:h.value,intervalMinutes:Number($.value)||60,cronExpression:h.value==="Cron"?m.value.trim():null,taskTitleTemplate:D.value.trim(),taskDescription:U.value.trim(),priority:Number(j.value)||50,executionMode:Z.value,workflowId:Z.value==="Workflow"?f.value:null,clearWorkflowId:k!==null&&Z.value!=="Workflow",...Z.value==="Workflow"&&G?{workflowInputs:G}:{},clearWorkflowInputs:k!==null&&(Z.value!=="Workflow"||!G),autoMerge:p.value==="true",adapterName:P.value,model:w?.getValue()||"pro",verifyPreset:F.value,tagIds:[...l],publishImmediately:A.checked,precheckCommand:C||null,clearPrecheckCommand:k!==null&&!C,precheckTimeoutSeconds:z};k!==null?(await e.updateSchedule(k,Q),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(Q),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),pe(),await t()}catch(G){v(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${G.message}`)}})()}),{open(W){E=W,pe(),de(),Be("scheduleModal",{focusSelector:"#schName"})},refresh(W){E=W,i.classList.contains("hidden")||(w?.setState({boardState:W}),he(),de())}}}function No(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u53EF\u76F4\u63A5\u542F\u52A8\u3002</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`\u8F93\u5165 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function $a(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),c=document.getElementById("wfLocalLaunchForm"),h=document.getElementById("wfLocalLaunchWfId"),u=document.getElementById("wfLocalLaunchMeta"),y=document.getElementById("wfLocalLaunchInputsHost"),$=document.getElementById("wfLocalLaunchSubmitBtn"),m=document.getElementById("wfLocalRunList"),B=document.getElementById("wfLocalDetailHost"),H=[],x=null,D=null,U=new Map,j=new Map,Z=new Map,V=new Map,f=[],g=[],S=0,p=(k,l)=>`${k}:${l?.run.currentExecutionId||l?.run.currentStepId||""}`,M=k=>{let l=`${k}:`;for(let w of[...U.keys()])(w===k||w.startsWith(l))&&U.delete(w);for(let w of[...j.keys()])(w===k||w.startsWith(l))&&j.delete(w)},P=k=>{let l=k.filter(T=>!T.isTerminal).length,w=k.filter(T=>T.waitingApproval||T.status==="WaitingApproval").length;t.onCountsChanged?.(l,w)},N=async k=>{let l=++S,w=k!==void 0?k:h.value;try{f=await Lt(e,null)}catch{f=[]}if(l!==S)return;let T=f.filter(Y=>(!Y.kind||Y.kind==="Workflow")&&!Y.hasCommandVerify);h.innerHTML=Ct(T,w,"\u2014 \u9009\u62E9\u53EF\u8F7B\u91CF\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41 \u2014"),h.value=w;let I=T.find(Y=>Y.canonicalRef===w);if(u.textContent=I?.description||"",!w){g=[],y.innerHTML="",y.classList.add("hidden");return}y.classList.remove("hidden"),y.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{g=await At(e,w)}catch{g=[]}l===S&&(y.innerHTML=No(g))},F=()=>{let k=o.checked?H.filter(l=>!l.isTerminal):H;if(k.length===0){m.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"\u6682\u65E0\u8FDB\u884C\u4E2D\u7684\u8F7B\u91CF\u6D41\u7A0B\uFF08\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u4EC5\u770B\u6D3B\u8DC3\u201D\u67E5\u770B\u5386\u53F2\u8BB0\u5F55\uFF0C\u6216\u70B9\u51FB\u201C+ \u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B\u201D\uFF09\u3002":"\u6682\u65E0 session_local \u8F7B\u91CF\u6D41\u7A0B\u8BB0\u5F55\u3002\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u968F\u65F6\u542F\u52A8\u3002"}</div>`;return}m.innerHTML=k.map(l=>{let w=cs(l.status),T=x===l.runId,I=l.waitingApproval||l.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${T?"is-selected":""}${I?" is-approval-item":""}" data-local-run="${s(l.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(l.workflowName||Bt(l.workflowId))}</strong>
            <span class="tag ${w.cls}">${s(w.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(l.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">\u6B65\u6570 ${l.totalStepsExecuted}</span>
            ${l.currentStepId?`<span class="tag tag-plan">\u5F53\u524D: ${s(l.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Fe(l.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),m.querySelectorAll("[data-local-run]").forEach(l=>{l.onclick=()=>{let w=l.dataset.localRun;w&&O(w)}})},K=()=>{let k=document.getElementById("wfLocalApprovalNote");if(k&&x&&Z.set(x,k.value),!D){B.dataset.wfLocalSig!=="__empty__"&&(B.dataset.wfLocalSig="__empty__",B.innerHTML='<div class="empty-col" style="padding:20px;">\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u8F7B\u91CF\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4EE5\u67E5\u770B\u6B65\u9AA4\u8FDB\u5EA6\u3001\u63D0\u793A\u8BCD\u6216\u6267\u884C\u4EBA\u5DE5\u5BA1\u6279\u3002</div>');return}let{run:l,executions:w,currentPrompt:T}=D,I=l.waitingApproval||l.status==="WaitingApproval",Y=p(l.runId,D),q=D.pendingApproval||U.get(Y)||null,X=j.get(Y),oe=V.get(l.workflowId),he=cs(l.status),_=D.maxTotalSteps||oe?.preview?.maxTotalSteps||50,ae=JSON.stringify({runId:l.runId,status:l.status,isTerminal:l.isTerminal,waitingApproval:I,currentStepId:l.currentStepId,currentExecutionId:l.currentExecutionId,totalStepsExecuted:l.totalStepsExecuted,maxSteps:_,lastError:l.lastError,outcomeSummary:l.outcomeSummary,execLen:w.length,lastExecStatus:w[w.length-1]?.status,lastExecEnded:w[w.length-1]?.endedAtUtc,loopDomains:l.loopDomainIterations,hasPreview:!!oe?.preview?.nodes?.length,approvalStep:q?.stepId,approvalNonce:q?.approvalNonce||"",requireNoteOnReject:!!q?.requireNoteOnReject,approvalErr:X,promptStep:T?.stepId,promptText:T?.fullPrompt||T?.prompt||""});if(B.dataset.wfLocalSig===ae)return;B.dataset.wfLocalSig=ae;let pe="";if(I){let G=q?.approvalNonce||"",C=q?.prompt||T?.prompt||"\u5DE5\u4F5C\u6D41\u6682\u505C\u5728\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u9636\u6BB5\u8F93\u51FA\u540E\u6279\u51C6\u6216\u9A73\u56DE\u3002",J=Z.get(l.runId)||"";pe=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">\u26A0 \u4EBA\u5DE5\u5BA1\u6279\u5173\u5361 (${s(q?.stepId||l.currentStepId||"approval")})</span>
            ${q?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(C)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${q?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\uFF09...":"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\u6216\u9A73\u56DE\u539F\u56E0..."}">${s(J)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${G?"\u5BA1\u6279\u51ED\u8BC1 (approvalNonce) \u5DF2\u5C31\u7EEA":X?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(X)}`:"\u6B63\u5728\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u2026"}
            </span>
            <div class="action-bar">
              ${G?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${G?"":"disabled"}>\u2715 \u9A73\u56DE</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${G?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
            </div>
          </div>
        </div>
      `}let ke=new Map(w.map(G=>[G.stepId,G])),ie=oe?.preview?.nodes?.length?oe.preview.nodes.map(G=>({id:G.id,label:G.label||G.id,kind:G.kind})):w.reduce((G,C)=>(G.some(J=>J.id===C.stepId)||G.push({id:C.stepId,label:C.stepId,kind:C.stepKind}),G),[]),me=ie.length>0?`<div class="wf-progress-strip">${ie.map((G,C)=>{let J=ke.get(G.id),z=l.currentStepId===G.id,Q=J?.status||"Pending";z&&I?Q="WaitingApproval":z&&l.status==="Running"&&(!J||J.status==="Pending")&&(Q="Running");let ne=us(Q),ye=J&&(J.globalAttempt>1||J.loopIteration>0)?`<span class="wf-step-iter">#${J.globalAttempt}${J.loopIteration>0?`/L${J.loopIteration}`:""}</span>`:"";return`
            ${C>0?'<span class="wf-step-arrow">\u2192</span>':""}
            <div class="wf-step-pill ${ne.cls}${z?" is-current":""}">
              <span>${ne.icon}</span>
              <span class="wf-step-name">${s(G.label)}</span>
              <span class="wf-step-kind">${s(G.kind)}</span>
              ${ye}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6B65\u9AA4\u8282\u70B9\u6570\u636E</div>',ve=Object.entries(l.loopDomainIterations||{}).map(([G,C])=>`<span class="tag tag-wf">\u{1F501} ${s(G)}: ${C}</span>`).join(" "),W=w.slice(-15).reverse().map(G=>{let C=us(G.status),J=G.error||G.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${C.cls}">${C.icon} ${s(G.stepId)}</span>
          <span class="tag">${s(G.stepKind)}</span>
          <span class="tag">${G.loopIteration>0?`\u5FAA\u73AF#${G.loopIteration}`:`\u7B2C${G.globalAttempt}\u6B21`}</span>
          ${G.verdict?`<span class="tag">\u7ED3\u8BBA:${s(G.verdict)}</span>`:""}
          ${G.nextStepId?`<span class="tag">\u2192 ${s(G.nextStepId)}</span>`:""}
          ${J?`<div class="wf-exec-note">${s(J)}</div>`:""}
        </div>
      `}).join("");if(B.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(l.workflowName||l.workflowId)}</strong>
            <span class="tag ${he.cls}">${s(he.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="\u590D\u5236 Run ID">${s(l.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            \u6A21\u677F: <code>${s(l.workflowId)}</code> \xB7 \u6B65\u6570 ${l.totalStepsExecuted}/${_}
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
      ${pe}

      <div class="section">
        <div class="section-head">
          <h3>\u6B65\u9AA4\u8FDB\u5EA6</h3>
          <div class="wf-loop-domains">${ve||'<span class="text-faint">\u65E0\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
        </div>
        ${me}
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
          <h3>\u6267\u884C\u5386\u53F2 (${w.length})</h3>
        </div>
        <div class="wf-exec-list">${W||'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55</div>'}</div>
      </div>
    `,document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{ut(l.runId,"\u5DF2\u590D\u5236 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{E(),t.onOpenLibrary?.(l.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await _e(`\u786E\u5B9A\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B ${l.runId} \u5417\uFF1F`,"\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B","\u786E\u8BA4\u53D6\u6D88",!0))try{await e.cancelSessionLocalWorkflow(l.runId,"\u7528\u6237\u5728\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u53D6\u6D88\u8FD0\u884C"),v(`\u5DF2\u53D6\u6D88 ${l.runId}`),await A(l.runId)}catch(C){v(`\u53D6\u6D88\u5931\u8D25\uFF1A${C.message}`)}})()}),I){let G=document.getElementById("wfLocalApprovalNote");G&&(G.oninput=()=>Z.set(l.runId,G.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{M(l.runId),delete B.dataset.wfLocalSig,O(l.runId)});let C=async J=>{let z=D?.pendingApproval||U.get(p(l.runId,D)),Q=z?.approvalNonce;if(!Q){v("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)");return}let ne=document.getElementById("wfLocalApprovalNote"),ye=ne?.value.trim()||void 0;if(!J&&z?.requireNoteOnReject&&!ye){v("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),ne?.focus();return}try{await e.resolveWorkflowApproval(l.runId,{approved:J,approvalNonce:Q,note:ye}),Z.delete(l.runId),M(l.runId),delete B.dataset.wfLocalSig,v(J?"\u5DF2\u6279\u51C6\u8F7B\u91CF\u6D41\u7A0B\u7EE7\u7EED\u6267\u884C":"\u5DF2\u9A73\u56DE\u8F7B\u91CF\u6D41\u7A0B\u5F53\u524D\u6B65\u9AA4"),await A(l.runId)}catch(fe){v(`\u5BA1\u6279\u5931\u8D25\uFF1A${fe.message}`),M(l.runId),delete B.dataset.wfLocalSig,await O(l.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{C(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{C(!1)})}},O=async k=>{x=k,F();try{let l=await e.getWorkflowRun(k);if(x!==k)return;D=l;let w=l.run.waitingApproval||l.run.status==="WaitingApproval",T=p(k,l);if(!w)M(k);else if(l.pendingApproval?.approvalNonce)U.set(T,l.pendingApproval),j.delete(T);else if(!U.get(T)?.approvalNonce)try{let I=await e.getWorkflowApproval(k);x===k&&(U.set(T,I),j.delete(T))}catch(I){j.set(T,I.message)}if(l.run.workflowId&&!V.has(l.run.workflowId))try{let I=await e.validateWorkflow(l.run.workflowId);V.set(l.run.workflowId,I)}catch{}x===k&&K()}catch(l){delete B.dataset.wfLocalSig,B.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u8FD0\u884C\u8BE6\u60C5\u5931\u8D25\uFF1A${s(l.message)}</div>`}},A=async k=>{try{H=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],P(H),F();let w=k||(x&&H.some(T=>T.runId===x)?x:null)||H.find(T=>!T.isTerminal)?.runId||H[0]?.runId||null;w?await O(w):(x=null,D=null,K())}catch(l){m.innerHTML=`<div class="banner banner-err">${s(l.message)}</div>`}},E=()=>{xe("sessionLocalModal")};return Ae({id:"sessionLocalModal",onClose:E}),a.onclick=E,i.onclick=()=>{A()},o.onchange=F,r.onclick=()=>{let k=d.classList.contains("hidden");d.classList.toggle("hidden",!k),k&&N()},h.onchange=()=>{N(h.value)},c.addEventListener("submit",k=>{k.preventDefault(),(async()=>{let l=h.value;if(!l){v("\u8BF7\u9009\u62E9\u8981\u542F\u52A8\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let w=mt(y);for(let T of g)if(T.required&&!(w[T.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5FC5\u586B\u53C2\u6570\uFF1A${T.name}`);return}$.disabled=!0,$.textContent="\u542F\u52A8\u4E2D\u2026";try{let I=(await e.startSessionLocalWorkflow({workflowId:l,inputs:Object.keys(w).length>0?w:void 0})).run?.runId;d.classList.add("hidden"),v(I?`\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B ${I}`:"\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B"),await A(I)}catch(T){v(`\u542F\u52A8\u5931\u8D25\uFF1A${T.message}`)}finally{$.disabled=!1,$.textContent="\u542F\u52A8 wfl_* \u8FD0\u884C"}})()}),{async open(k){Be("sessionLocalModal"),k?(d.classList.remove("hidden"),await N(k)):d.classList.add("hidden"),await A()},async refreshBadge(){try{let k=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});P(k.runs||[])}catch{}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await A()},close:E}}var Oo=600,Uo=18e4,Jt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),qo=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function st(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Yn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function jo(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Yn(e)}/s`}function Vo(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Yn(e.downloadedBytes),i=e.totalBytes?` / ${Yn(e.totalBytes)}`:"",o=jo(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Ta(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,d=!1,c=!1,h=!1,u=null,y=!1,$=null,m=null,B=!1,H=null,x=null,D,U=!1,j=!1,Z=(l,w)=>{if(!l)return!1;if(w!==null&&l.finishedAtUtc){let T=Date.parse(l.finishedAtUtc);if(Number.isFinite(T)&&T<w-5e3)return!1}return!0},V=()=>{xe("updateModal")};Ae({id:"updateModal",onClose:V}),a.onclick=V;let f=(l,w)=>{B===l&&!w||(B=l,l&&H===null?H=Date.now():l||(H=null),t.onReconnectingChange(l,w))},g=()=>{D!==void 0&&(window.clearTimeout(D),D=void 0)},S=()=>{g(),D=window.setTimeout(()=>{P()},Oo)},p=l=>{i=l,u=null,t.onStatusLoaded?.(l)},M=l=>{let w=m,T=Z(l.lastResult,w)?l.lastResult:null,I=T?l:{...l,lastResult:null};if(g(),y=!1,$=null,m=null,x=null,f(!1),p(I),k(),T&&(T.rolledBack||!T.succeeded)){let q=T.message||(T.rolledBack?`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${st(T.fromVersion)}`:`\u66F4\u65B0\u672A\u6210\u529F\uFF08${st(T.fromVersion)} \u2192 ${st(T.toVersion)}\uFF09`);v(q,{isError:!0,durationMs:12e3});return}let Y=st(T?.toVersion||I.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),v(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${Y}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(I),v(`\u5DF2\u66F4\u65B0\u81F3 ${Y}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function P(){if(!U){U=!0;try{let l=await e.getUpdateStatus();if(y&&$&&l.bootId&&l.bootId!==$){M(l);return}if(p(l),l.state==="Switching"){y=!0,$||($=l.bootId),m===null&&(m=Date.now()),f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),k(),S();return}if(Jt.has(l.state)){k(),S();return}g();let w=y;y=!1,$=null,m=null,f(!1),k(),w&&l.state==="Failed"&&l.errorMessage&&v(`\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0})}catch{if(y||B||i?.state==="Switching"){if(B||f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(H?Date.now()-H:0)>=Uo){g(),y=!1,f(!1),x="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",k(),v(x,{isError:!0});return}k(),S()}else g()}finally{U=!1}}}function N(){g(),S()}async function F(){o=!0,u=null,Tt("updateModal")&&k();try{let l=await e.getUpdateStatus();return p(l),Jt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$||($=l.bootId),m===null&&(m=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),N()),l}catch(l){return u=l.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,Tt("updateModal")&&k()}}async function K(){if(!(r||y||B)){r=!0,x=null,u=null,k();try{let l=await e.checkForUpdates();p(l),l.state==="Failed"&&l.errorMessage?v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?v(`\u53D1\u73B0\u65B0\u7248\u672C ${st(l.lastCheck.latestVersion)}`):v("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(l){let w=l.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=w,v(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${w}`,{isError:!0})}finally{r=!1,k()}}}async function O(){if(!i||!i.lastCheck?.canApply||y||B)return;let l=i.activeMergeCount>0||i.activeTestCount>0;if(!(h&&l&&!await _e(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){$=i.bootId,y=!0,m=Date.now(),x=null,u=null,k();try{let w=await e.applyUpdate(h);if(p(w),w.bootId&&$&&w.bootId!==$){M(w);return}w.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Jt.has(w.state)?(k(),N()):(y=!1,$=null,m=null,k(),w.state==="Failed"&&w.errorMessage&&v(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${w.errorMessage}`,{isError:!0}))}catch(w){let T=w.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";y=!1,$=null,m=null,u=T,k(),v(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${T}`,{isError:!0})}}}async function A(){if(!d){d=!0,k();try{let l=await e.cancelUpdate();p(l),Jt.has(l.state)||(g(),y=!1,$=null,m=null,f(!1)),v("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(l){v(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{d=!1,k()}}}async function E(){if(!c){c=!0,k();try{let l=await e.dismissUpdateResult();p(l)}catch(l){v(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{c=!1,k()}}}function k(){if(!Tt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let ne=n.querySelector("#updateRetryLoadBtn");ne&&(ne.onclick=()=>{F()});return}let l=i,w=l.installMode==="ReleaseBundle",T=w?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',I=Et(l.currentCommit),Y=r||B||Jt.has(l.state),q=B||Jt.has(l.state),X=!B&&qo.has(l.state),oe=w?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${Y?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(l.gitBranch||"\u672A\u77E5\u5206\u652F")}${l.gitUpstream?` \u2192 ${s(l.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,he="";if(l.lastResult){let ne=l.lastResult,fe=ne.rolledBack||!ne.succeeded?"banner-err":"banner-ok",Re=ne.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${st(ne.fromVersion)}`:ne.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${st(ne.fromVersion)} \u2192 ${st(ne.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${st(ne.fromVersion)} \u2192 ${st(ne.toVersion)}\uFF09`;he=`
        <div class="banner ${fe} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Re)}</strong></div>
            ${ne.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ne.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(Fe(ne.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let _=x||u||(l.state==="Failed"?l.errorMessage:null),ae=_?`<div class="banner banner-err">${s(_)}</div>`:"",pe="";if(q){let ne=Vo(l,B),ye=ne.percent!==null?`${Math.max(2,Math.min(100,ne.percent))}%`:"100%",fe=B||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Re=B||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Ee=B||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${l.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";pe=`
        <div class="${Re}">
          <div class="test-progress-head">
            <span><strong>${s(ne.title)}</strong></span>
            <span class="test-progress-meta">${s(ne.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${fe}" style="width:${ye};"></span>
          </div>
          ${Ee}
          ${X?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let ke="",ie=l.lastCheck;if(ie&&!B&&l.state!=="Switching")if(!ie.hasUpdate)ke=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(st(ie.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(Fe(ie.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ne=[];ie.assetSizeBytes&&ne.push(`<span class="tag">\u5305\u4F53\u79EF ${s(Yn(ie.assetSizeBytes))}</span>`),ie.latestCommit&&ne.push(`<span class="tag mono">${s(Et(ie.latestCommit))}</span>`),!w&&ie.behindCount>0&&ne.push(`<span class="tag tag-hash">\u843D\u540E ${ie.behindCount} \u63D0\u4EA4</span>`),!w&&ie.aheadCount>0&&ne.push(`<span class="tag tag-warn">\u9886\u5148 ${ie.aheadCount} \u63D0\u4EA4</span>`),!w&&ie.dirtyFileCount>0&&ne.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${ie.dirtyFileCount} \u9879</span>`),ie.publishedAtUtc&&ne.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(Fe(ie.publishedAtUtc))}</span>`);let ye=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${l.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${l.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",fe=ie.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(ie.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,Re=ie.canApply&&!q?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${h?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";ke=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(Fe(ie.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(st(ie.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(st(ie.latestVersion))}</strong>
              ${ne.join("")}
            </div>
            ${ie.releaseNotes?`<pre class="update-notes-pre">${s(ie.releaseNotes)}</pre>`:""}
            ${ye}
            ${fe}
            ${Re}
          </div>
        `}else!ie&&!q&&(ke=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let me=!!(ie?.hasUpdate&&ie?.canApply&&!Y),de=!!ie?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(st(l.currentVersion))}</span>
            ${I?`<span class="tag mono" title="${s(l.currentCommit)}">${s(I)}</span>`:""}
            ${T}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(Fe(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(l.installDirectory)}</div>`:""}
        ${oe}
      </div>

      ${he}
      ${ae}
      ${pe}
      ${ke}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${Y?"disabled":""}>
          ${le("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${de?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${me?"":"disabled"}>
              ${le("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let ve=n.querySelector("#updateEditFeedBtn");ve&&(ve.onclick=()=>{V(),t.onOpenUpdateFeedSettings()});let W=n.querySelector("#updateDismissResultBtn");W&&(W.onclick=()=>{E()});let G=n.querySelector("#updateCancelBtn");G&&(G.onclick=()=>{A()});let C=n.querySelector("#updateForceDuringMergeCb");C&&(C.onchange=()=>{h=C.checked});let J=n.querySelector("#updateCheckBtn");J&&(J.onclick=()=>{K()});let z=n.querySelector("#updateApplyBtn");z&&(z.onclick=()=>{O()});let Q=n.querySelector("#updateCloseFootBtn");Q&&(Q.onclick=V)}return{open(){Be("updateModal"),k(),F()},close:V,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(p(l),Jt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$=l.bootId,m===null&&(m=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),N()),!j&&l.lastResult){j=!0;let w=l.lastResult;w.rolledBack?v(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${st(w.fromVersion)}${w.message?`\uFF1A${w.message}`:""}`,{isError:!0,durationMs:12e3}):w.succeeded?v(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${st(w.toVersion)}`,{durationMs:6e3}):v(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${w.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var _o=600,Sa=6e4;function zo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),d=i%24;return d>0?`${r} \u5929 ${d} \u5C0F\u65F6`:`${r} \u5929`}function Ma(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,d=null,c="normal",h=null,u=null,y=null,$,m=!1,B=()=>{xe("systemModal")};Ae({id:"systemModal",onClose:B}),a.onclick=B;let H=()=>{$!==void 0&&(window.clearTimeout($),$=void 0)},x=(p,M)=>{c=p,t.onLifecycleModeChange(p,M)},D=()=>{H(),$=window.setTimeout(()=>{U()},_o)};async function U(){if(!(m||c!=="restarting")){m=!0;try{let p=await e.getSystemStatus();if(h&&p.bootId&&p.bootId!==h){H(),i=p,r=null,y=null,h=null,u=null,d=null,x("normal"),e.resumeAutoSync(),Tt("systemModal")&&S(),v(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=Sa){H(),y="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",x("normal"),Tt("systemModal")&&S(),v(y,{isError:!0});return}D()}catch{if((u?Date.now()-u:0)>=Sa){H(),y="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",x("normal"),Tt("systemModal")&&S(),v(y,{isError:!0});return}D()}finally{m=!1}}}async function j(){if(c!=="restarting"){o=!0,r=null,Tt("systemModal")&&S();try{i=await e.getSystemStatus(),r=null,y=null,c==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(p){r=p.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,Tt("systemModal")&&S()}}}function Z(p){if(!p)return"";let M=[];return p.runningTaskCount>0&&M.push(`${p.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),p.activeMergeCount>0&&M.push(`${p.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),p.activeTestCount>0&&M.push(`${p.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),M.join("\u3001")}async function V(){if(d||c==="restarting")return;let p=Z(i),M=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await _e(M,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){d="restart",r=null,y=null,h=i?.bootId||null,S();try{let N=await e.restartSystem();!h&&N.bootId&&(h=N.bootId),d=null,u=Date.now(),x("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),S(),D()}catch(N){d=null;let F=N.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=F,S(),v(`\u91CD\u542F\u5931\u8D25\uFF1A${F}`,{isError:!0})}}}async function f(){if(d||c==="restarting")return;let p=Z(i),M=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await _e(M,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){d="shutdown",r=null,y=null,S();try{await e.shutdownSystem(),d=null,H(),e.stopAutoSync(),x("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),S(),v("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(N){d=null;let F=N.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=F,S(),v(`\u5173\u95ED\u5931\u8D25\uFF1A${F}`,{isError:!0})}}}async function g(){if(!o){o=!0,r=null,S();try{let p=await e.getSystemStatus();i=p,x("normal"),e.resumeAutoSync(),v(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted()}catch(p){r=p.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",v("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,Tt("systemModal")&&S()}}}function S(){let p=i,M=c==="restarting",P=c==="stopped",N=!!p?.isUpdating,F=M||P||N||d!==null,K=p?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(st(p.version))}</span>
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
              <span title="\u542F\u52A8\u4E8E ${s(Fe(p.startedAtUtc))}">${s(zo(p.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",O="";if(M)O=`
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
      `;else if(P)O=`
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
      `;else if(N)O=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let I=Z(p);I&&(O=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(I)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let A=y||r,E=A?`<div class="banner banner-err">${s(A)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${K}
        ${O}
        ${E}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${le("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${F?"disabled":""}>
              ${le("refresh",13)}<span>${d==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${le("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${F?"disabled":""}>
              ${le("power",13)}<span>${d==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${P?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||M?"disabled":""}>
              ${le("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let k=n.querySelector("#systemRestartBtn");k&&(k.onclick=()=>{V()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{f()});let w=n.querySelector("#systemRefreshBtn");w&&(w.onclick=()=>{j()});let T=n.querySelector("#systemReconnectBtn");T&&(T.onclick=()=>{g()})}return{open(){Be("systemModal"),S(),c!=="restarting"&&c!=="stopped"&&j()},reconnect(){return g()},getMode(){return c}}}var Yt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function xa(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Ia(e,t={}){let n=xa(t.initialColor||Yt[0]);e.innerHTML=`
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
        ${Yt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),d=(c,h)=>{n=xa(c,n),a.value=n,o.value=n,i.style.background=n;for(let u of r)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);h&&t.onChange?.(n)};a.addEventListener("input",()=>{d(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&d(c,!0)}),o.addEventListener("blur",()=>{d(o.value,!0)});for(let c of r)c.onclick=()=>{d(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>d(c,!1)}}function Pa(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),d=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),h=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),y=document.getElementById("tagDefaultPreset"),$=document.getElementById("tagDefaultWalkthrough"),m=document.getElementById("tagDefaultWorkflowId"),B=document.getElementById("tagWorkflowMeta"),H=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),D=document.getElementById("tagSortOrder"),U=document.getElementById("tagDeletePolicy"),j=Ia(c,{initialColor:Yt[0]}),Z=null,V=null,f=null,g=[],S=[],p={},M=0,P=async(E=!0,k)=>{let l=++M;p=E?{...p,...mt(H)}:{};let w=k!==void 0?k||"":m.value;w&&!Array.from(m.options).some(I=>I.value===w)&&(m.innerHTML=`<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option><option value="${s(w)}">${s(w)}</option>`,m.value=w);try{g=await Lt(e,Z?.activeRepositoryId)}catch{g=[]}if(l!==M)return;m.innerHTML=Ct(g,w,"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09"),m.value=w;let T=g.find(I=>I.canonicalRef===w);if(B.textContent=T?[T.description,T.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!w){S=[],H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{S=await At(e,w)}catch{S=[]}l===M&&(H.innerHTML=Ot(S,p,!1,"tag"))},N=(E,k="")=>{if(!Z)return;let l=St(Z.snapshot.tags||[]);d.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...l.filter(I=>I.tag.id!==E).map(I=>`<option value="${I.tag.id}">${"\u3000".repeat(I.depth)}${s(I.tag.name)}</option>`)].join("");let w=Xe(Z);f?f.setState({boardState:Z,adapterName:w,value:k,includeTierOptions:!0}):f=gt(u,{transport:e,boardState:Z,adapterName:w,value:k,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let T=[...new Set(["default",...Z.config.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...T.map(I=>`<option value="${s(I)}">${I==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":I==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(I)}</option>`)].join("")},F=(E=null)=>{V=null,o.textContent=E?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${E}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),j.setValue(Yt[0]),D.value="0",$.value="",p={},m.innerHTML='<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',m.value="",N(null,""),d.value=E?String(E):"",P(!1,"")},K=E=>{V=E.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${E.id}\uFF1A${E.name}`,N(E.id,E.defaultModel||""),r.value=E.name,d.value=E.parentId?String(E.parentId):"",j.setValue(E.color||Yt[0]),h.value=E.description||"",y.value=E.defaultVerifyPreset||"",$.value=E.defaultRequireWalkthrough===!0?"true":E.defaultRequireWalkthrough===!1?"false":"",p=E.defaultWorkflowInputs?{...E.defaultWorkflowInputs}:{},x.value=E.promptHint||"",D.value=String(E.sortOrder||0),P(!0,E.defaultWorkflowId||"")},O=()=>{if(!Z)return;let E=St(Z.snapshot.tags||[]);if(E.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=E.map(({tag:l,depth:w})=>`
      <div class="tag-tree-row" style="padding-left:${w*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(l.color)};"></span>
          <strong>${s(l.name)}</strong>
          ${l.defaultModel?`<span class="tag">${s(l.defaultModel)}</span>`:""}
          ${l.defaultVerifyPreset?`<span class="tag">${s(l.defaultVerifyPreset)}</span>`:""}
          ${l.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Bt(l.defaultWorkflowId))}</span>`:""}
          ${l.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':l.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${l.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${l.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${l.id}">\u5220</button>
        </div>
      </div>
    `).join("");let k=new Map((Z.snapshot.tags||[]).map(l=>[l.id,l]));a.querySelectorAll("[data-add-child]").forEach(l=>{l.onclick=()=>F(Number(l.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(l=>{l.onclick=()=>{let w=k.get(Number(l.dataset.editTag));w&&K(w)}}),a.querySelectorAll("[data-del-tag]").forEach(l=>{l.onclick=()=>{let w=Number(l.dataset.delTag);(async()=>{try{await e.deleteTag(w,U.value),v("\u6807\u7B7E\u5DF2\u79FB\u9664"),V===w&&F(),await t()}catch(T){v(`\u5220\u9664\u5931\u8D25\uFF1A${T.message}`)}})()}})},A=()=>{f?.destroy(),f=null,xe("tagModal")};return Ae({id:"tagModal",onClose:A}),document.getElementById("closeTagModalBtn").onclick=A,document.getElementById("resetTagFormBtn").onclick=()=>F(),m.onchange=()=>{p={},P(!1,m.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let E=await e.seedDefaultTags();v(E.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${E.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(E){v(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${E.message}`)}})()},i.addEventListener("submit",E=>{E.preventDefault(),(async()=>{try{let k=d.value?Number(d.value):null,l={name:r.value.trim(),color:j.getValue()||Yt[0],description:h.value.trim(),sortOrder:Number(D.value)||0},w=f?.getValue()||"",T=m.value?Ut({...p,...mt(H)}):void 0;V!==null?(k!==null?l.parentId=k:l.clearParentId=!0,w?l.defaultModel=w:l.clearDefaultModel=!0,y.value?l.defaultVerifyPreset=y.value:l.clearDefaultVerifyPreset=!0,$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,m.value?(l.defaultWorkflowId=m.value,T?l.defaultWorkflowInputs=T:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),x.value.trim()?l.promptHint=x.value.trim():l.clearPromptHint=!0,await e.updateTag(V,l),v("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(k!==null&&(l.parentId=k),w&&(l.defaultModel=w),y.value&&(l.defaultVerifyPreset=y.value),$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"&&(l.defaultRequireWalkthrough=!1),m.value&&(l.defaultWorkflowId=m.value,T&&(l.defaultWorkflowInputs=T)),x.value.trim()&&(l.promptHint=x.value.trim()),await e.createTag(l),v("\u6807\u7B7E\u5DF2\u521B\u5EFA")),F(),await t()}catch(k){v(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${k.message}`)}})()}),{open(E){Z=E,F(),O(),Be("tagModal",{focusSelector:"#tagName"})},refresh(E){Z=E,n.classList.contains("hidden")||(f?.setState({boardState:E}),O())}}}function Ea(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),d=document.getElementById("inDesc"),c=document.getElementById("inPriority"),h=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),y=document.getElementById("taskWorkflowWrap"),$=document.getElementById("inWorkflowId"),m=document.getElementById("inWorkflowMeta"),B=document.getElementById("inWorkflowInputsHost"),H=document.getElementById("inAutoMerge"),x=document.getElementById("inParentTask"),D=document.getElementById("taskTierShortcutHost"),U=document.getElementById("inAdapter"),j=document.getElementById("inModelSelectorHost"),Z=document.getElementById("inPreset"),V=document.getElementById("inRequireWalkthrough"),f=document.getElementById("publishFieldWrap"),g=document.getElementById("inPublish"),S=document.getElementById("tagPicker"),p=document.getElementById("depSearchInput"),M=document.getElementById("depShowDone"),P=document.getElementById("depSelectedChips"),N=document.getElementById("depPicker"),F=document.getElementById("submitTaskBtn"),K=document.getElementById("taskAddImgBtn"),O=document.getElementById("taskAddFileBtn"),A=document.getElementById("taskAttImageInput"),E=document.getElementById("taskAttFileInput"),k=document.getElementById("taskAttDropZone"),l=document.getElementById("taskAttEmptyHint"),w=document.getElementById("taskAttList"),T=null,I=null,Y=new Set,q=new Set,X=[],oe=new Set,he=0,_=!1,ae=!1,pe=!1,ke=!1,ie=!1,me=null,de=!0,ve="",W=null,G=[],C=[],J={},z=0;V.onchange=()=>{pe=!0};let Q=()=>!!I?.workflowRunId,ne=async(ue=!0,te)=>{let we=h.value==="Workflow",Ie=Q();if(u.classList.toggle("hidden",!Ie),h.disabled=Ie,$.disabled=Ie,y.classList.toggle("hidden",!we),!we){m.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let Oe=++z;J=ue?{...J,...mt(B)}:{};let Le=te!==void 0?te||"":$.value||I?.workflowId||"";Le&&!Array.from($.options).some(be=>be.value===Le)&&($.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Le)}">${s(Le)}</option>`,$.value=Le);try{G=await Lt(e,T?.activeRepositoryId)}catch{G=[]}if(Oe!==z)return;$.innerHTML=Ct(G,Le),$.value=Le;let ce=G.find(be=>be.canonicalRef===Le);if(m.textContent=ce?[ce.description,ce.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):Le?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!Le){C=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{C=await At(e,Le)}catch{C=[]}Oe===z&&(B.innerHTML=Ot(C,J,Ie,"task"))},ye=()=>{rn(D,T,{adapterName:U.value,model:me||W?.getValue()||""},{onSelectTier:(te,we)=>{if(_=!0,de=!1,me=te,we.isConfigured){if(T?.adapters?.some(Ie=>Ie.name.toLowerCase()===we.adapterName.toLowerCase())){let Ie=T.adapters.find(Oe=>Oe.name.toLowerCase()===we.adapterName.toLowerCase()).name;U.value=Ie}et(U.value,we.model)}else et(U.value,te),v(`${te.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);ye()},onOpenTierConfig:n?()=>{n()}:void 0});let ue=D.querySelector(".tier-shortcut-bar");if(ue&&T){let te=Xe(T),we=T.config?.defaultModel||"pro",Ie=document.createElement("button");Ie.type="button",Ie.className=`btn btn-xs${de?" btn-primary":""}`,Ie.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${te} / ${we}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,Ie.textContent=de?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Ie.onclick=()=>{_=!0,de=!0,me=null,U.value=te,et(te,we)},ue.appendChild(Ie)}},fe=()=>JSON.stringify({title:r.value,desc:d.value,priority:c.value,mode:h.value,workflowId:$.value,workflowInputs:h.value==="Workflow"?{...J,...mt(B)}:{},autoMerge:H.value,parent:x.value,adapter:U.value,model:W?.getValue()||"",preset:Z.value,walkthrough:V.checked,publish:g.checked,deps:[...Y].sort((ue,te)=>ue-te),tags:[...q].sort((ue,te)=>ue-te),attIds:X.map(ue=>ue.id)}),Re=()=>a.classList.contains("hidden")?!1:he>0||oe.size>0?!0:fe()!==ve,Ee=()=>{l.classList.toggle("hidden",X.length>0||he>0);let ue=he>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${he} \u4E2A\u9644\u4EF6...</span>`:"";w.innerHTML=Fn(X,e)+ue,dn(w,X,e,{onRemovePending:async te=>{X=X.filter(we=>we.id!==te.id),Ee(),oe.has(te.id)&&(oe.delete(te.id),await e.deleteAttachment(te.id).catch(()=>{}))}})},Ue=async ue=>{if(ue.length!==0){he+=ue.length,Ee();try{let te=await $n(ue,e,{maxCount:50,currentCount:X.length});for(let we of te)X.push(we),oe.add(we.id);te.length>0&&v(`\u5DF2\u6DFB\u52A0 ${te.length} \u4E2A\u9644\u4EF6`)}catch(te){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${te.message}`)}finally{he=Math.max(0,he-ue.length),Ee()}}};K.onclick=()=>{A.value="",A.click()},O.onclick=()=>{E.value="",E.click()},A.onchange=()=>{let ue=A.files?Array.from(A.files):[];ue.length>0&&Ue(ue)},E.onchange=()=>{let ue=E.files?Array.from(E.files):[];ue.length>0&&Ue(ue)},qt(k,ue=>{Ue(ue)}),qt(d,ue=>{Ue(ue)}),d.addEventListener("paste",ue=>{let te=ln(ue.clipboardData);te.length>0&&(ue.preventDefault(),Ue(te))});let et=(ue,te)=>{if(!T)return;let we=T.modelsByAdapter?.[ue]||[],Ie=te||we[0]?.modelId||"";W?W.setState({boardState:T,adapterName:ue,value:Ie}):W=gt(j,{transport:e,boardState:T,adapterName:ue,value:Ie,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{_=!0,de=!1,me=null,ye()}}),ye()},ft=()=>{if(!T)return;let ue=St(T.snapshot.tags||[]);if(ue.length===0){S.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}S.innerHTML=ue.map(({tag:te,depth:we})=>{let Ie=q.has(te.id)?"checked":"",Oe=[te.defaultModel?`\u6A21\u578B:${te.defaultModel}`:"",te.defaultVerifyPreset?`\u9A8C\u8BC1:${te.defaultVerifyPreset}`:"",te.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${te.defaultWorkflowId}`:"",te.defaultRequireWalkthrough===!0?"\u9700WT":te.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${we*14+4}px;">
          <input type="checkbox" value="${te.id}" ${Ie} />
          <span class="color-dot" style="background:${s(te.color)};"></span>
          <span>${s(te.name)}</span>
          ${Oe?`<span class="task-id">(${s(Oe)})</span>`:""}
        </label>
      `}).join(""),S.querySelectorAll('input[type="checkbox"]').forEach(te=>{te.onchange=()=>{let we=Number(te.value);te.checked?q.add(we):q.delete(we),!I&&T&&kt(T.snapshot.tags)}})},kt=ue=>{let te=new Map(ue.map(ce=>[ce.id,ce])),we=null,Ie=null,Oe=null,We=null,Le=null;for(let ce of q){let be=ce,Ve=new Set;for(;be&&!Ve.has(be);){Ve.add(be);let Se=te.get(be);if(!Se)break;!we&&Se.defaultModel&&(we=Se.defaultModel),!Ie&&Se.defaultVerifyPreset&&(Ie=Se.defaultVerifyPreset),!We&&Se.defaultWorkflowId?(We=Se.defaultWorkflowId,Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(Le={...Se.defaultWorkflowInputs})):!Le&&Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(Le={...Se.defaultWorkflowInputs}),Oe===null&&typeof Se.defaultRequireWalkthrough=="boolean"&&(Oe=Se.defaultRequireWalkthrough),be=Se.parentId}}if(!_&&we){let ce=kn(we);if(ce&&T){de=!1,me=ce;let be=bn(T,ce);if(be.isConfigured){let Ve=T.adapters.find(Se=>Se.name.toLowerCase()===be.adapterName.toLowerCase());Ve&&(U.value=Ve.name),et(U.value,be.model)}else et(U.value,we)}else de=!1,me=null,et(U.value,we)}else if(!_&&!we&&T){de=!0,me=null;let ce=Xe(T);U.value=ce,et(ce,T.config?.defaultModel||"pro")}if(!ae&&Ie&&(Z.value=Ie),!pe){let ce=!!x.value;V.checked=ce?!1:Oe!==null?Oe:!!T?.config?.requireWalkthroughByDefault}!ke&&!ie&&(We?(h.value="Workflow",J=Le?{...Le}:{},ne(!0,We)):h.value==="Workflow"&&(h.value="AutoImplement",$.value="",J={},ne(!1,"")))},ge=()=>{if(!T)return;let ue=T.snapshot.tasks,te=new Map((T.snapshot.tags||[]).map(ce=>[ce.id,ce])),we=new Map(ue.map(ce=>[ce.id,ce])),Ie=p.value.trim().toLowerCase(),Oe=M.checked,We=I?.id??-1;Y.size===0?P.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(P.innerHTML=[...Y].map(ce=>{let be=we.get(ce),Ve=be?`#${be.id} ${be.title}`:`#${ce}`;return`<span class="chip">#${ce} ${s(be?be.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${ce}" title="${s(Ve)}">\xD7</button></span>`}).join(""),P.querySelectorAll("[data-remove-dep]").forEach(ce=>{ce.onclick=()=>{Y.delete(Number(ce.dataset.removeDep)),ge()}}));let Le=ue.filter(ce=>!ce.isArchived&&ce.id!==We&&ce.status!=="Cancelled").filter(ce=>Oe||ce.status!=="Done"||Y.has(ce.id)).filter(ce=>{if(!Ie)return!0;let be=Ie.startsWith("#")?Ie.slice(1):Ie,Ve=(ce.tagIds||[]).map(Se=>te.get(Se)?.name||"").join(" ").toLowerCase();return String(ce.id).includes(be)||ce.title.toLowerCase().includes(Ie)||(tt[ce.status]||ce.status).toLowerCase().includes(Ie)||Ve.includes(Ie)}).sort((ce,be)=>{let Ve=ce.status==="Done"?1:0,Se=be.status==="Done"?1:0;return Ve!==Se?Ve-Se:be.id-ce.id});N.innerHTML=Le.length>0?Le.slice(0,80).map(ce=>{let be=Y.has(ce.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${ce.id}" ${be} />
              <span class="status-badge st-${s(ce.status)}">${s(tt[ce.status]||ce.status)}</span>
              <span class="task-key task-key-sm">#${ce.id}</span>
              <span class="picker-text">${s(ce.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',N.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let be=Number(ce.value);ce.checked?Y.add(be):Y.delete(be),ge()}})};U.onchange=()=>{_=!0,de=!1,me=null;let ue=U.value,te=W?.getValue()||"",we=T?.modelsByAdapter?.[ue]||[],Ie=we.some(Oe=>Oe.modelId.toLowerCase()===te.toLowerCase());et(ue,Ie?te:we[0]?.modelId||te)},Z.onchange=()=>{ae=!0},h.onchange=()=>{ke=!0,ne(!0)},$.onchange=()=>{ie=!0,J={},ne(!1,$.value)},x.onchange=()=>{!I&&T&&kt(T.snapshot.tags)},p.oninput=ge,M.onchange=ge;let Ce=(ue,te,we,Ie,Oe,We)=>{T=ue,U.innerHTML=ue.adapters.map(be=>`<option value="${s(be.name)}">${s(be.displayName||be.name)} (${be.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),U.value=Ie;let Le=[...new Set(["default",...ue.config.verifyPresets||[],"skip"])];Z.innerHTML=Le.map(be=>`<option value="${s(be)}">${be==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":be==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(be)}</option>`).join(""),Z.value=Le.includes(We)?We:"default";let ce=ue.snapshot.tasks.filter(be=>!be.isArchived&&be.id!==te&&be.status!=="Cancelled");x.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...ce.map(be=>`<option value="${be.id}">#${be.id} [${s(tt[be.status]||be.status)}] ${s(be.title)}</option>`)].join(""),x.value=we?String(we):"",et(Ie,Oe),p.value="",M.checked=!1,ft(),ge()},Qe=(ue,te=null,we)=>{I=null,_=!1,ae=!1,pe=!1,ke=!1,ie=!1,de=!0,me=null,Y=new Set,q=new Set,X=[],oe=new Set,he=0,C=[],J={},i.textContent=te?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${te}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",F.textContent="\u521B\u5EFA\u5DE5\u5355",f.classList.remove("hidden"),o.reset(),c.value="50",h.value="AutoImplement",h.disabled=!1,$.disabled=!1,$.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value="",H.value=ue.config.autoMergeByDefault?"true":"false",V.checked=te?!1:!!ue.config.requireWalkthroughByDefault,g.checked=!0,Ce(ue,null,te,Xe(ue),ue.config.defaultModel||"pro","default"),ne(!1,""),Ee(),we?.title&&(r.value=we.title),we?.description&&(d.value=we.description),ve=fe(),Be("taskModal",{focusSelector:"#inTitle"})},je=(ue,te,we)=>{if(I=te,_=!1,ae=!0,pe=!0,ke=!0,ie=!!te.workflowId,C=[],J=te.workflowInputs?{...te.workflowInputs}:{},de=te.modelSource==="default",me=te.modelSource?.startsWith("tier:")?kn(te.modelSource.slice(5)):null,Y=new Set(te.dependencyIds||[]),q=new Set(te.tagIds||[]),X=we?[...we]:[],oe=new Set,he=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${te.id}`,F.textContent="\u4FDD\u5B58\u4FEE\u6539",f.classList.add("hidden"),r.value=te.title,d.value=te.description,c.value=String(te.priority),!Array.from(h.options).some(We=>We.value===te.executionMode)&&te.executionMode){let We=document.createElement("option");We.value=te.executionMode,We.textContent=te.executionMode,We.hidden=!0,h.appendChild(We)}h.value=te.executionMode||"AutoImplement";let Oe=te.workflowId||"";if($.innerHTML=Oe?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Oe)}">${s(Oe)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value=Oe,H.value=te.autoMerge?"true":"false",V.checked=!!te.requireWalkthrough,Ce(ue,te.id,te.parentTaskId??null,te.adapterName,te.model,te.verifyPreset),ne(!0,Oe),Ee(),ve=fe(),Be("taskModal",{focusSelector:"#inTitle"}),!we){let We=te.id;e.getTask(We).then(Le=>{if(I?.id===We&&Le.detail.attachments){let ce=X.filter(be=>oe.has(be.id));X=[...Le.detail.attachments,...ce],Ee(),ve=fe()}}).catch(()=>{})}},Ne=()=>{let ue=[...oe];oe.clear();for(let te of ue)e.deleteAttachment(te).catch(()=>{})},ze=()=>{Ne(),W?.destroy(),W=null,xe("taskModal"),I=null,X=[]};return Ae({id:"taskModal",onClose:ze,hasUnsavedChanges:Re,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ze,document.getElementById("cancelTaskModalBtn").onclick=ze,o.addEventListener("submit",ue=>{ue.preventDefault(),(async()=>{try{let te=U.value,we=W?.getValue()||"",Ie=!!W?.isCustomValue(),Oe=!!W?.shouldSaveCustom();if(!we){v("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(Ie&&Oe&&await e.saveModel(te,we,we,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),he>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let We=x.value,Le=We?Number(We):void 0,ce=X.map(Je=>Je.id),be=Q();if(h.value==="Workflow"&&!$.value&&!be){v("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Ve;if(!be&&h.value==="Workflow"&&$.value){let Je={...J,...mt(B)};for(let zt of C)if(zt.required&&!(Je[zt.name]??"").trim()){v(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${zt.name}`);return}Ve=Ut(Je)}let Se={title:r.value.trim(),description:d.value.trim(),priority:Number(c.value),executionMode:h.value,autoMerge:H.value==="true",requireWalkthrough:V.checked,verifyPreset:Z.value,dependencyIds:[...Y],tagIds:[...q],attachmentIds:ce};if(I)be?delete Se.executionMode:h.value==="Workflow"&&$.value?(Se.workflowId=$.value,Ve?Se.workflowInputs=Ve:I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)):(I.workflowId&&(Se.clearWorkflowId=!0),I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)),_&&(de?Se.useDefaultModel=!0:me?(Se.adapterName="auto",Se.model=me):(Se.adapterName=te,Se.model=we)),Le?Se.parentTaskId=Le:Se.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(I.status)||delete Se.dependencyIds,await e.updateTask(I.id,Se),oe.clear(),v(`\u5DE5\u5355 #${I.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{de||(me?(Se.adapterName="auto",Se.model=me):_&&(Se.adapterName=te,Se.model=we)),Le&&(Se.parentTaskId=Le),h.value==="Workflow"&&$.value&&(Se.workflowId=$.value,Ve&&(Se.workflowInputs=Ve)),Se.publishImmediately=g.checked;let Je=await e.createTask(Se);oe.clear(),v(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${Je.id}`)}ze(),await t()}catch(te){v(`\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()}),{openCreate:Qe,openEdit:je,refresh:ue=>{T=ue,a.classList.contains("hidden")||(W?.setState({boardState:ue}),ye())},close:ze}}function Ba(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),c="radar",h=null,u=null,y=null,$="",m="",B=!1,H="Tools/Testing/SmartTest.json",x=!1,D=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},U=()=>{if(D(),x&&!h&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?j():c==="slow"?Z():V()},j=()=>{if(!h){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let M=h.latestProfile,P=h.activeDiagnostics||[],N=h.recentRuns||[],F=(h.flakyTests||[]).filter(I=>I.flakyTransitions>0).length,K=M?`${M.effectiveParallelism.toFixed(2)}x (${Math.round(M.parallelismEfficiencyRatio*100)}%)`:"-",O=M?qe(M.wallDurationMs):"-",A=M?`${M.totalCases} \u9879\uFF08${M.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",E=P.length>0?P.map(I=>`
            <div class="prof-diag-card ${I.severity==="Error"?"prof-diag-err":I.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(I.code)}</span>
                <strong>${s(I.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(I.message)}</div>
              ${I.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(I.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',k=M&&M.stepProfiles.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${M.taskId} \xB7 ${s(M.runId)}\uFF09</span></div>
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
              ${M.stepProfiles.map(I=>`
                <tr class="${I.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(I.stepCommand)}">${I.isSerialBottleneck?"\u26A0 ":""}${s(I.shortLabel)}</td>
                  <td>${s(qe(I.wallDurationMs))}</td>
                  <td>${I.cumulativeCaseDurationMs>0?s(qe(I.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${I.allocatedCores} \u6838</td>
                  <td>${I.effectiveParallelism>0?`${I.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${I.totalCases>0?`${I.totalCases}${I.failedCases>0?` (${I.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",l=Math.max(1,...N.map(I=>I.wallDurationMs)),w=N.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${N.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${N.slice().reverse().map(I=>{let Y=Math.max(4,Math.round(I.wallDurationMs/l*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${I.taskId} \xB7 ${s(I.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${I.failedCases>0?"is-fail":""}" style="width:${Y}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(qe(I.wallDurationMs))} \xB7 ${I.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(O)}</div>
          <div class="prof-kpi-sub">${s(A)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(K)}</div>
          <div class="prof-kpi-sub">${M?`\u914D\u989D ${M.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${P.length}</div>
          <div class="prof-kpi-sub">${h.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${F}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${E}</div>
      ${k}
      ${w}
    `;let T=document.getElementById("profCreateOptTaskBtn");T&&(T.onclick=()=>{let I=[];if(P.length>0){I.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let Y of P)I.push(`- [${Y.code}] ${Y.title}: ${Y.message}${Y.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${Y.suggestion}\uFF09`:""}`);I.push("")}if((h?.slowestSuites||[]).length>0){I.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let Y of(h?.slowestSuites||[]).slice(0,8))I.push(`- ${Y.suiteKey}: \u4E2D\u4F4D ${(Y.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${Y.sharePercent}% / ${Y.caseCount} \u7528\u4F8B\uFF09`)}p(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",I.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},Z=()=>{let M=h?.slowestSuites||[],P=h?.latestProfile?.topSlowCases||[],N=h?.flakyTests||[],F=M.length>0?`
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
              ${M.map(A=>{let E=A.deltaVsBaselineMs?`${A.deltaVsBaselineMs>0?"+":""}${qe(A.deltaVsBaselineMs)}`:"-",k=(A.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(A.suiteKey)}</td>
                    <td>${s(qe(A.medianDurationMs))}</td>
                    <td>${s(qe(A.latestDurationMs))}</td>
                    <td ${k}>${s(E)}</td>
                    <td>${A.caseCount}</td>
                    <td>${A.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',K=P.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${P.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${P.map(A=>`
                <tr>
                  <td class="mono">${s(A.suiteKey)}</td>
                  <td class="mono">${s(A.caseName)}</td>
                  <td>${s(qe(A.durationMs))}</td>
                  <td>${s(A.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",O=N.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${N.map(A=>`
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
      ${F}
      ${K}
      ${O}
    `},V=()=>{let M=u?.configHealth||h?.configHealth,P=M?`${M.status}${M.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",N=u?.previewSteps||[],F=(y?.projectGraph?.length?y.projectGraph:u?.projectGraph)||[],K=y?JSON.stringify(y.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(P)}</strong>
          ${M?.preset?`<span class="tag">preset: ${s(M.preset)}</span>`:""}
          ${M?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${s(M?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${s(M?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${M?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${M.warnings.map(s).join("\uFF1B")}</div>`:""}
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

      ${N.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${N.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${N.map(T=>`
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

      ${F.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${F.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${F.slice(0,20).map(T=>`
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
            <input id="profWritePathInput" type="text" class="mono" value="${s(H)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${y.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${y.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(K)}</pre>
      `:""}
    `;let O=document.getElementById("profPresetSelect");O.value=$,O.onchange=()=>{$=O.value};let A=document.getElementById("profChangedPathsInput");A.onchange=()=>{m=A.value};let E=document.getElementById("profForceFullCb");E.onchange=()=>{B=E.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{g()},document.getElementById("profGenerateDraftBtn").onclick=()=>{S(!1)};let k=document.getElementById("profWritePathInput");k&&(k.onchange=()=>{H=k.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&K&&(l.onclick=()=>{navigator.clipboard.writeText(K).then(()=>v("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let w=document.getElementById("profWriteDraftBtn");w&&(w.onclick=()=>{(async()=>{let T=(k?.value||H).trim()||"Tools/Testing/SmartTest.json";await _e(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${T} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await S(!0,T)})()})},f=async()=>{x=!0,U();try{h=await e.getTestProfiler(15,15)}catch(M){v(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${M.message}`)}finally{x=!1,U()}},g=async()=>{try{let M=m.split(/[,;\n]/).map(P=>P.trim()).filter(Boolean);u=await e.previewSmartTest({preset:$||void 0,changedPaths:M.length>0?M:void 0,forceFull:B}),U()}catch(M){v(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${M.message}`)}},S=async(M,P)=>{try{y=await e.generateSmartTest({preset:$||void 0,writeFile:M,outputPath:P||H}),M?(v(y.writtenFilePath?`\u5DF2\u5199\u5165 ${y.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await g()):U()}catch(N){v(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${N.message}`)}},p=()=>{xe("testProfilerModal")};return Ae({id:"testProfilerModal",onClose:p}),d.onclick=p,r.onclick=()=>{c==="smart"?g():f()},a.onclick=()=>{c="radar",U()},i.onclick=()=>{c="slow",U()},o.onclick=()=>{c="smart",U(),u||g()},{open:async()=>{c="radar",Be("testProfilerModal"),await f()},close:p}}var Ko=`schemaVersion: 1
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
`;function Go(e){switch(e){case"Repo":return{cls:"tag-wf",text:"\u4ED3\u5E93"};case"Global":return{cls:"tag-hash",text:"\u5168\u5C40"};case"Builtin":return{cls:"tag-plan",text:"\u5185\u7F6E"};default:return{cls:"",text:e}}}function Qo(e,t){let n=[];return e.length>0&&n.push(`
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
    `),n.join("")}function Jo(e){if(!e)return'<div class="empty-col" style="padding:18px;">\u6682\u65E0\u5C55\u5E73\u6B65\u9AA4\u56FE\uFF08\u8BF7\u5148\u4FEE\u590D YAML \u6821\u9A8C\u9519\u8BEF\u540E\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\uFF09\u3002</div>';let t=new Map;for(let o of e.edges||[]){let r=t.get(o.fromStepId)||[];r.push(o),t.set(o.fromStepId,r)}let n=(e.subflowDomains||[]).length>0?`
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
    `:"",i=(e.nodes||[]).map((o,r)=>{let d=t.get(o.id)||[],c=[];(o.isEntry||o.id===e.entryStepId)&&c.push('<span class="tag tag-hash">\u5165\u53E3</span>'),o.isTerminal&&c.push('<span class="tag tag-plan">\u7EC8\u7ED3</span>'),o.subflowDomainId&&c.push(`<span class="tag tag-wf" title="\u6240\u5C5E\u5B50\u6D41\u7A0B\u57DF">${s(o.subflowDomainId)}</span>`),o.workspace&&o.workspace!=="Inherit"&&c.push(`<span class="tag">ws:${s(o.workspace)}</span>`),o.session&&o.session!=="Reuse"&&c.push(`<span class="tag">sess:${s(o.session)}</span>`),o.verifyMode&&c.push(`<span class="tag ${o.verifyMode==="Command"?"tag-err":"tag-plan"}">verify:${s(o.verifyMode)}</span>`),o.deliverMode&&c.push(`<span class="tag tag-hash">deliver:${s(o.deliverMode)}</span>`),o.maxIterations&&c.push(`<span class="tag tag-warn">max:${o.maxIterations}</span>`);let h=d.length>0?d.map(u=>{let y=[u.kind,u.branchName?`[${u.branchName}]`:"",u.decisionRole?`(${u.decisionRole})`:""].filter(Boolean).join(" ");return`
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
        <div class="wf-lib-node-edges">${h}</div>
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
  `}function Ca(e,t={}){let n=document.getElementById("workflowLibraryModal"),a=document.getElementById("wfLibList"),i=document.getElementById("wfLibRootHint"),o=document.getElementById("wfLibLayerFilter"),r=document.getElementById("wfLibKindFilter"),d=document.getElementById("wfLibSearch"),c=document.getElementById("wfLibIncludeShadowed"),h=document.getElementById("wfLibRefreshBtn"),u=document.getElementById("wfLibNewBtn"),y=document.getElementById("closeWorkflowLibraryBtn"),$=document.getElementById("wfLibDetailTitle"),m=document.getElementById("wfLibDetailMeta"),B=document.getElementById("wfLibDetailActions"),H=document.getElementById("wfLibDetailDiag"),x=document.getElementById("wfLibPaneGraph"),D=document.getElementById("wfLibPaneMermaid"),U=document.getElementById("wfLibPaneYaml"),j=document.getElementById("wfLibMermaidCode"),Z=document.getElementById("wfLibCopyMermaidBtn"),V=document.getElementById("wfLibYamlEditor"),f=document.getElementById("wfLibSaveId"),g=document.getElementById("wfLibSaveScope"),S=document.getElementById("wfLibTrustWrap"),p=document.getElementById("wfLibTrustCommandVerify"),M=document.getElementById("wfLibTrustHint"),P=document.getElementById("wfLibValidateBtn"),N=document.getElementById("wfLibSaveBtn"),F=null,K=null,O=null,A=null,E=null,k="graph",l=!1,w=!1,T=!1,I=me=>me.trim().replace(/^(global|repo):/i,""),Y=()=>{n.querySelectorAll("[data-wflib-tab]").forEach(me=>{me.classList.toggle("active",me.dataset.wflibTab===k)}),x.classList.toggle("hidden",k!=="graph"),D.classList.toggle("hidden",k!=="mermaid"),U.classList.toggle("hidden",k!=="yaml")};n.querySelectorAll("[data-wflib-tab]").forEach(me=>{me.onclick=()=>{k=me.dataset.wflibTab||"graph",Y()}});let q=()=>{let me=!!F?.hasRepoLibrary,de=g.querySelector('option[value="repo"]');de&&(de.disabled=!me,de.textContent=me?"\u4ED3\u5E93\u5E93 (repo:.agentboard/workflows)":"\u4ED3\u5E93\u5E93 (\u5F53\u524D\u65E0\u6D3B\u8DC3\u4ED3\u5E93)"),!me&&g.value==="repo"&&(g.value="global");let ve=!!(E?.hasCommandVerify??O?.hasCommandVerify),W=e.mode==="mcp";S.classList.toggle("hidden",!ve),ve?(p.disabled=W,W?(p.checked=!1,M.textContent="\u5F53\u524D\u5904\u4E8E MCP App \u901A\u9053\uFF1A\u6309\u5B89\u5168\u7B56\u7565 MCP \u4E25\u7981\u4FDD\u5B58\u542B verify(mode: command) \u7684\u6D41\u7A0B\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668 Web \u770B\u677F\u4E2D\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58\u3002"):M.textContent="\u68C0\u6D4B\u5230 verify(mode: command)\uFF1A\u6267\u884C\u9759\u6001\u547D\u4EE4\u9700\u4EBA\u5DE5\u663E\u5F0F\u6388\u4FE1\uFF1B\u4EC5\u5728\u786E\u8BA4\u547D\u4EE4\u65E0\u6CE8\u5165\u4E14\u5DE5\u4F5C\u533A\u53EF\u4FE1\u65F6\u52FE\u9009\u4FDD\u5B58\u3002"):p.checked=!1;let G=ve&&W;N.disabled=T||G,N.title=G?"MCP \u901A\u9053\u7981\u6B62\u4FDD\u5B58\u542B verify(mode: command) \u7684\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u524D\u5F80\u6D4F\u89C8\u5668 Web \u770B\u677F\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58":""},X=()=>{if(!F){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6B63\u5728\u52A0\u8F7D\u6D41\u7A0B\u5E93\u2026</div>';return}let me=[];F.globalWorkflowsRoot&&me.push(`\u5168\u5C40: ${F.globalWorkflowsRoot}`),F.repoWorkflowsRoot&&me.push(`\u4ED3\u5E93: ${F.repoWorkflowsRoot}`),i.textContent=me.join(" \xB7 ")||"\u4E09\u5C42\u6D41\u7A0B\u5E93\uFF08repo > global > builtin\uFF09";let de=d.value.trim().toLowerCase(),ve=o.value,W=r.value,G=(F.workflows||[]).filter(C=>ve&&C.layer.toLowerCase()!==ve.toLowerCase()||W&&C.kind.toLowerCase()!==W.toLowerCase()?!1:de?C.canonicalRef.toLowerCase().includes(de)||C.bareId.toLowerCase().includes(de)||C.name.toLowerCase().includes(de)||(C.description||"").toLowerCase().includes(de):!0);if(G.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F\u3002</div>';return}a.innerHTML=G.map(C=>{let J=Go(C.layer);return`
        <button type="button" class="wf-lib-item ${!l&&K===C.canonicalRef?"is-selected":""}" data-wf-ref="${s(C.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(C.name||C.bareId)}</strong>
            <span class="tag ${J.cls}">${s(J.text)}</span>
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
      `}).join(""),a.querySelectorAll("[data-wf-ref]").forEach(C=>{C.onclick=()=>{let J=C.dataset.wfRef;J&&_(J)}})},oe=()=>{if(Y(),q(),!l&&!O){$.textContent="\u8BF7\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u6D41\u6A21\u677F",m.textContent="\u652F\u6301\u67E5\u770B\u5C55\u5E73\u6B65\u9AA4\u56FE\u3001Mermaid \u6E90\u7801\u3001YAML \u5B9A\u4E49\uFF0C\u4EE5\u53CA\u590D\u5236/\u7F16\u8F91/\u5220\u9664\u6D41\u7A0B\u3002",B.innerHTML="",H.innerHTML="",x.innerHTML='<div class="empty-col" style="padding:20px;">\u672A\u9009\u4E2D\u5DE5\u4F5C\u6D41</div>',j.textContent="";return}let me=E?.preview??null;if(l)$.textContent="\u65B0\u5EFA\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41",m.textContent="\u7F16\u8F91\u53F3\u4FA7 YAML\uFF0C\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\u68C0\u67E5 DAG \u4E0E\u9A8C\u8BC1\u89C4\u5219\uFF0C\u518D\u4FDD\u5B58\u5230\u5168\u5C40\u6216\u5F53\u524D\u4ED3\u5E93\u3002";else if(O){$.textContent=`${A?.name||O.bareId} (${O.canonicalRef})`;let ne=[`\u5C42\u7EA7: ${O.layer}`,O.isReadOnly?"\u53EA\u8BFB\u5185\u7F6E":"\u53EF\u7F16\u8F91",O.sourceSha256?`SHA: ${O.sourceSha256.slice(0,10)}`:"",O.filePath||""].filter(Boolean);m.textContent=ne.join(" \xB7 ")}let de=[];!l&&O&&(de.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">\u590D\u5236\u5230\u5168\u5C40</button>'),F?.hasRepoLibrary&&de.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">\u590D\u5236\u5230\u4ED3\u5E93</button>'),A?.kind!=="Subflow"&&E?.valid!==!1&&E?.sessionLocalCompatible!==!1&&!O.hasCommandVerify&&t.onStartSessionLocal&&de.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">\u25B6 \u8F7B\u91CF\u8FD0\u884C (session_local)</button>'),!O.isReadOnly&&O.layer!=="Builtin"&&de.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">\u5220\u9664\u6D41\u7A0B</button>')),B.innerHTML=de.join("");let ve=E?.diagnostics||O?.diagnostics||[],W=E?.sessionLocalDiagnostics||[];H.innerHTML=Qo(ve,W),x.innerHTML=Jo(me),j.textContent=me?.mermaid||"// \u5F53\u524D\u5DE5\u4F5C\u6D41\u6682\u65E0 Mermaid \u56FE\u6E90\u7801";let G=ne=>{O&&(g.value=ne,f.value=O.layer==="Builtin"?`${O.bareId}-custom`:O.bareId,k="yaml",Y(),q(),v(`\u5DF2\u5207\u6362\u81F3 YAML \u7F16\u8F91\u533A\uFF0C\u76EE\u6807\uFF1A${ne}:${f.value}\uFF08\u53EF\u4FEE\u6539 ID \u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93\u201D\uFF09`))},C=document.getElementById("wfLibCopyGlobalBtn");C&&(C.onclick=()=>G("global"));let J=document.getElementById("wfLibCopyRepoBtn");J&&(J.onclick=()=>G("repo"));let z=document.getElementById("wfLibStartLocalBtn");z&&O&&(z.onclick=()=>{ie(),t.onStartSessionLocal?.(O.canonicalRef)});let Q=document.getElementById("wfLibDeleteBtn");Q&&O&&(Q.onclick=()=>{ke()})},he=async(me=!1)=>{let de=V.value,ve=I(f.value)||O?.bareId||"inline",W=g.value==="repo"&&F?.hasRepoLibrary?"repo":"global";try{let G=me&&O&&!l?{workflowId:O.canonicalRef}:{workflowId:ve,yamlContent:de,scope:W},C=await e.validateWorkflow(G);if(E=C,!C.preview)try{let J=await e.previewWorkflowGraph(G);J.graph&&(E={...C,preview:J.graph})}catch{}oe()}catch(G){v(`\u6821\u9A8C\u5931\u8D25\uFF1A${G.message}`)}},_=async me=>{l=!1,K=me,A=F?.workflows.find(de=>de.canonicalRef===me)||null,X(),x.innerHTML='<div class="empty-col" style="padding:18px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u4E0E\u5C55\u5E73\u6B65\u9AA4\u56FE\u2026</div>';try{let de=await e.getWorkflow(me);O=de,V.value=de.yamlContent||"",f.value=de.layer==="Builtin"?`${de.bareId}-custom`:de.bareId,g.value=de.layer==="Repo"&&F?.hasRepoLibrary?"repo":"global",p.checked=!1,await he(!0)}catch(de){O=null,E=null,v(`\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u5931\u8D25\uFF1A${de.message}`),oe()}},ae=async me=>{if(!w){w=!0;try{F=await e.listWorkflows({includeShadowed:c.checked}),X();let de=me||(K&&F.workflows.some(ve=>ve.canonicalRef===K)?K:null)||F.workflows[0]?.canonicalRef||null;de&&!l?await _(de):oe()}catch(de){a.innerHTML=`<div class="banner banner-err">${s(de.message)}</div>`}finally{w=!1}}},pe=async()=>{let me=I(f.value);if(!me){v("\u8BF7\u8F93\u5165\u5408\u6CD5\u7684\u5DE5\u4F5C\u6D41 ID\uFF08\u5C0F\u5199\u5B57\u6BCD/\u6570\u5B57/\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF/\u659C\u6760\uFF09");return}let de=g.value==="repo"&&F?.hasRepoLibrary?"repo":"global",ve=V.value;if(!ve.trim()){v("YAML \u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");return}let W=e.mode==="web"&&p.checked;T=!0,N.disabled=!0,N.textContent="\u4FDD\u5B58\u4E2D\u2026";try{let G=await e.saveWorkflow({workflowId:me,yamlContent:ve,scope:de,trustCommandVerify:W});ds(),l=!1,v(`\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A${G.canonicalRef}`),await ae(G.canonicalRef),await t.onLibraryChanged?.()}catch(G){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${G.message}`)}finally{T=!1,N.textContent="\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93",q()}},ke=async()=>{if(!O||O.isReadOnly||O.layer==="Builtin"){v("\u5185\u7F6E\u53EA\u8BFB\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u5220\u9664");return}let me=O.layer==="Repo"?"repo":"global";if(await _e(`\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41 ${O.canonicalRef} \u5417\uFF1F\uFF08\u5C06\u4ECE\u78C1\u76D8\u79FB\u9664\u5BF9\u5E94 YAML \u6587\u4EF6\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u5728\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\uFF09`,"\u5220\u9664\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u5220\u9664",!0))try{await e.deleteWorkflow(O.canonicalRef,me),ds(),K=null,O=null,A=null,E=null,v("\u5DE5\u4F5C\u6D41\u5DF2\u5220\u9664"),await ae(),await t.onLibraryChanged?.()}catch(ve){v(`\u5220\u9664\u5931\u8D25\uFF1A${ve.message}`)}},ie=()=>{xe("workflowLibraryModal")};return Ae({id:"workflowLibraryModal",onClose:ie}),y.onclick=ie,h.onclick=()=>{ae()},o.onchange=X,r.onchange=X,d.oninput=X,c.onchange=()=>{ae()},g.onchange=q,u.onclick=()=>{l=!0,K=null,O=null,A=null,E=null,V.value=Ko,f.value="custom-flow",g.value=F?.hasRepoLibrary?"repo":"global",p.checked=!1,k="yaml",X(),oe(),he(!1)},P.onclick=()=>{he(!1)},N.onclick=()=>{pe()},Z.onclick=()=>{let me=j.textContent||"";me.trim()&&ut(me,"\u5DF2\u590D\u5236 Mermaid \u6D41\u7A0B\u56FE\u6E90\u7801")},{async open(me){k="graph",Y(),Be("workflowLibraryModal"),await ae(me)},async refreshIfOpen(){n.classList.contains("hidden")||await ae()},close:ie}}var Ra="agentboard.theme",ks=new Set,_t=Yo(),La=null,Aa=!1;function Yo(){try{let e=window.localStorage.getItem(Ra);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Zo(e){try{window.localStorage.setItem(Ra,e)}catch{}}function Ha(){return _t}function $s(){return _t==="light"||_t==="dark"?_t:La||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ws(){let e=$s(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=_t,t.style.colorScheme=e;for(let n of ks)n(e,_t);return e}function Wa(){if(!Aa&&(Aa=!0,ws(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{_t==="system"&&ws()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Da(e){return _t=e,Zo(e),ws()}function Fa(e){return ks.add(e),()=>ks.delete(e)}function Ts(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Xo=new Set(["Draft","Blocked","Queued"]),er=new Set(["Planning","Running","Waiting","MergeQueued"]),tr=new Set(["Done","Cancelled"]),Na=8,dt=null;function Bn(e){dt&&dt.container===e&&(e.removeEventListener("scroll",dt.onScroll),e.removeEventListener("click",dt.onClick),e.removeEventListener("keydown",dt.onKeyDown),dt.resizeObserver&&dt.resizeObserver.disconnect(),dt.scrollRafId!==null&&window.cancelAnimationFrame(dt.scrollRafId),dt.measureRafId!==null&&window.cancelAnimationFrame(dt.measureRafId),dt=null),delete e.dataset.vboardMounted}function Va(e,t){let n=dt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function _a(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(k=>[k.id,k])),d=new Map;for(let k of i.scheduledTasks||[])if(k.hasOverlapWarning&&k.lastTaskId){let l=d.get(k.lastTaskId)||[];l.push(k),d.set(k.lastTaskId,l)}let c=new Set(i.staleSessionTaskIds||[]),h=i.sessionActivities||{},u=i.unreadMessageCounts||{},y=cr(i.tasks,i.subtaskProgressByTaskId),$=_s(t.testQueue),m=zs(o),B=o?.active??null,H=new Map(i.tasks.map(k=>[k.id,k])),x=i.statusEnteredAtUtcByTaskId||{},D={boardState:t,taskById:H,tagById:r,blockingSchedulesByTaskId:d,staleSet:c,sessionActivities:h,unreadCounts:u,subtaskProgressMap:y,testRunByTaskMap:$,mergeEntryByTaskMap:m,activeMerge:B,statusEnteredAtByTask:x,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},U=k=>!k.isArchived&&(k.status==="Failed"||k.status==="PlanReady"||k.status==="Waiting"&&k.waitKind==="WorkflowApproval"),j=i.tasks.filter(U).sort((k,l)=>{let w=Ua(k,x),T=Ua(l,x);return w-T||k.id-l.id}),Z=i.tasks.filter(k=>!k.isArchived&&!U(k)),V=qa(Z),f=ja(V),g=Z.filter(k=>Xo.has(k.status)).length,S=Z.filter(k=>er.has(k.status)).length,p=Z.filter(k=>tr.has(k.status)).length,M=Z.filter(k=>k.status==="Done").map(k=>k.id),P=i.tasks.filter(k=>!!k.isArchived),N=n.archivedSectionExpanded?P.length:i.archivedTaskCount??P.length,F=n.archivedSectionExpanded?qa(P,"desc"):[],K=ja(F),O=nr(e,D,a),A=e.clientWidth||window.innerWidth||1024;O.lastContainerWidth>0&&Math.abs(A-O.lastContainerWidth)>12&&O.measuredHeights.clear(),O.lastContainerWidth=A,O.ctx=D,O.callbacks=a,O.mainParentIds=f,O.archivedParentIds=K,O.doneIds=M,O.sectionTaskIds={attention:j.map(k=>k.id),main:Z.map(k=>k.id),archived:n.archivedSectionExpanded?P.map(k=>k.id):[]};let E=sr({attentionTasks:j,mainTasksCount:Z.length,mainForest:V,mainParentIds:f,notStartedCount:g,inProgressCount:S,completedCount:p,doneIds:M,archivedCountDisplay:N,archivedForest:F,archivedParentIds:K,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:O.sectionTaskIds,containerWidth:A});O.orderedVisibleTaskIds=E.filter(k=>k.kind==="task-row").map(k=>k.task.id),O.items=E,Ms(O),Zn(O,!0)}function nr(e,t,n){if(dt&&dt.container===e&&e.dataset.vboardMounted==="1")return dt;Bn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Zn(o,!1)}))},onClick:r=>ir(r,o),onKeyDown:r=>lr(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Ms(o),Zn(o,!0)):Zn(o,!1)}),o.resizeObserver.observe(e)),dt=o,o}function sr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:d,completedCount:c,doneIds:h,archivedCountDisplay:u,archivedForest:y,archivedParentIds:$,archivedExpanded:m,collapsedTaskIds:B,selectedTaskIds:H,sectionTaskIds:x,containerWidth:D}=e,U=f=>{let g=x[f]||[];if(g.length===0)return"";let S=g.filter(P=>H.has(P)).length,p=S>0&&S===g.length,M=S>0&&S<g.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${f}" title="${p?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${g.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${M?" is-partial":""}" data-section-select="${f}" ${p?"checked":""} />
      </label>
    `},j=n.filter(f=>f.status==="Failed").length,Z=n.filter(f=>f.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${U("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${j>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${j}</span>`:""}
          ${Z>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${Z}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${le("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((f,g)=>{t.push({kind:"task-row",key:`task:att:${f.id}`,section:"attention",task:f,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:g===n.length-1,estimatedHeight:Ss(f,D)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${U("main")}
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
          ${h.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${le("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${h.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let V=Oa(i,B);if(V.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):V.forEach((f,g)=>{t.push({kind:"task-row",key:`task:main:${f.node.task.id}`,section:"main",task:f.node.task,depth:f.depth,hasChildren:f.hasChildren,isExpanded:f.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:f.node.parentInSameSection,isLastInSection:g===V.length-1,estimatedHeight:Ss(f.node.task,D)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:m?48:44,isSolo:!m,hasItems:m&&y.length>0,isCollapsed:!m,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${m?"true":"false"}">
        <div class="board-section-title-group">
          ${m?U("archived"):""}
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
    `}),m){let f=Oa(y,B);f.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):f.forEach((g,S)=>{t.push({kind:"task-row",key:`task:arch:${g.node.task.id}`,section:"archived",task:g.node.task,depth:g.depth,hasChildren:g.hasChildren,isExpanded:g.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:g.node.parentInSameSection,isLastInSection:S===f.length-1,estimatedHeight:Ss(g.node.task,D)})})}return t}function Ss(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Ms(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function ar(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Zn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=ar(e.offsets,a,n),d=r;for(;d<n-1&&e.offsets[d+1]<o;)d++;let c=Math.max(0,r-Na),h=Math.min(n-1,d+Na);if(!t&&c===e.lastRenderStart&&h===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=h;let u=[];for(let $=c;$<=h;$++)u.push(rr(e.items[$],e.ctx));let y=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(y)}px, 0)`,e.windowEl.innerHTML=u.join(""),un(),or(e,c)}function or(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let d=0;d<n.length;d++){let c=n[d],h=c.dataset.vkey;if(!h)continue;let u=c.offsetHeight;if(u>0){let y=e.measuredHeights.get(h);(y===void 0||Math.abs(y-u)>=1)&&(e.measuredHeights.set(h,u),i=!0)}}if(!i)return;Ms(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function rr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",h=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${h} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let d=0;d<n;d++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=dr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function ir(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let H=a.dataset.sectionSelect,x=t.sectionTaskIds[H]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let h=n.closest(".card-force-wake");if(h){e.stopPropagation(),t.callbacks.onForceWake(Number(h.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let y=n.closest(".card-approve-btn");if(y){e.stopPropagation(),t.callbacks.onApprovePlan(Number(y.dataset.taskId));return}let $=n.closest(".card-retry-btn");if($){e.stopPropagation(),t.callbacks.onRetryTask(Number($.dataset.taskId));return}let m=n.closest(".card-start-now-btn");if(m){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(m.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let H=[...t.doneIds];if(H.length===0)return;(async()=>await _e(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${H.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(H))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let B=n.closest(".task-row-card");if(B&&B.dataset.taskId){let H=Number(B.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(H,!t.ctx.selectedTaskIds.has(H),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(H)}}function lr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Oa(e,t){let n=[],a=(i,o)=>{for(let r of i){let d=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:d,isExpanded:c}),d&&c&&a(r.children,o+1)}};return a(e,0),n}function Ua(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function qa(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,i=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let y=a.get(u.parentTaskId)||[];y.push(u),a.set(u.parentTaskId,y)}else i.push(u);let o=t==="desc"?(u,y)=>y.id-u.id:(u,y)=>u.id-y.id;i.sort(o);for(let u of a.values())u.sort((y,$)=>y.id-$.id);let r=new Set,d=(u,y)=>{r.add(u.id);let $=a.get(u.id)||[],m=[];for(let B of $)r.has(B.id)||m.push(d(B,!0));return{task:u,children:m,parentInSameSection:y}},c=i.map(u=>d(u,!1)),h=e.filter(u=>!r.has(u.id)).sort(o);for(let u of h)r.has(u.id)||c.push(d(u,!1));return c}function ja(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function dr(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],c=i&&(r==="WaitingVerify"||d?.kind==="WaitingTest"),h=i&&(o||c||r==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=h?!1:t.staleSet.has(e.id),y=h&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,$=t.unreadCounts[String(e.id)]||0,m=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,B=t.boardState.snapshot.mergeLockTaskId===e.id,H=t.testRunByTaskMap.get(e.id),x=`card-st-${e.status}`,D=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",U=a.length>0?"card-schedule-warn":"",j=e.isArchived?"card-is-archived":"",Z=t.selectedTaskIds.has(e.id),V=Z?"card-is-selected":"",f="";n.isTreeSection&&(n.hasChildren?f=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${le(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:f='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let g="";e.status==="Failed"&&e.lastError?g=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(g=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let S=[];if(n.showEnteredWait){let K=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,O=Math.max(0,(Date.now()-new Date(K).getTime())/1e3);S.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${le("clock",12)}
        <span data-live-since="${s(K)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(nt(O))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)S.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${le("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let K=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(O=>`#${O}`).join(","):"\u4FE1\u7BB1";S.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${le("clock",12)}
          <span>\u7B49 ${s(K)} \xB7 ${s(Dn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let p=On(t.subtaskProgressMap.get(e.id),"row");if(p&&S.push(p),e.status==="MergeQueued"){let K=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,O=t.mergeEntryByTaskMap.get(e.id),A=Un(K,O,H);A&&S.push(`<div class="row-progress-slot">${A}</div>`)}else{let K=Mn(H,e.status,!0);K&&S.push(`<div class="row-progress-slot">${K}</div>`)}let M=pr(y,u);M&&S.push(M);let P=[];e.parentTaskId&&!n.parentInSameSection&&P.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${le("arrow-up",10)}#${e.parentTaskId}</span>`),$>0&&P.push(`<span class="tag tag-msg">${le("mail",11)}<span>${$}</span></span>`),m>0&&P.push(`<span class="tag" title="\u542B ${m} \u4E2A\u9644\u4EF6">${le("paperclip",11)}<span>${m}</span></span>`),e.requireWalkthrough?P.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${le("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&P.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("file-text",11)}<span>WT</span></span>`),B&&P.push(`<span class="tag tag-warn">${le("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let K of a)P.push(`<span class="tag tag-err" title="${s(K.overlapWarningMessage||"")}">${le("alert",11)}<span>\u963B\u585E:${s(K.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&P.push('<span class="tag tag-plan">\u4EC5Plan</span>'),i){let K=Bt(e.workflowId)||"Workflow";P.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(K)}</span>`),c?P.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&P.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&P.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(K=>`#${K}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?P.push(`<span class="tag tag-hash">${s(Et(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&P.push(`<span class="tag tag-branch">\u5206\u652F@${s(Et(e.deliveredBranchHash))}</span>`);let N=(e.tagIds||[]).map(K=>t.tagById.get(K)).filter(K=>!!K);for(let K of N.slice(0,2))P.push(`<span class="tag tag-custom" style="border-color:${s(K.color)};color:${s(K.color)};">${s(K.name)}</span>`);N.length>2&&P.push(`<span class="tag">+${N.length-2}</span>`);let F=[];return F.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${le("folder",12)}</button>`),!e.isArchived&&ur(e,t)&&F.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${le("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&F.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${le("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&F.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${le("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&F.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${le("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&F.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&F.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${le("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${x} ${U} ${j} ${V}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${Z?"checked":""} />
        </label>
        ${f}
        <span class="task-key ${D}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Hn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${g}
        </div>
      </div>
      <div class="row-center">
        ${S.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${P.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${F.length>0?`<div class="row-actions">${F.join("")}</div>`:""}
      </div>
    </article>
  `}function cr(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Nn(o);r&&n.set(i,r)}return n}function ur(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function pr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${le("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${le("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${le("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var xs=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Is=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ps=80,Zt=new Set,ht="full",za="",Ka=0,Ga=0,Ge=0,rt=0,Es=0,Cn=null,mr=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function fr(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Is[Is.length-1];for(let u of Is)if(u>=o){r=u;break}let d=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,h=[];for(let u=c;u<=t;u+=r){let y=(u-e)/a*100;y>=0&&y<=100&&h.push({ms:u,pct:y,label:Wn(u,d)})}return(h.length===0||h[0].pct>14)&&h.unshift({ms:e,pct:0,label:Wn(e,d)}),h[h.length-1].pct<86&&h.push({ms:t,pct:100,label:Wn(t,d)}),h}function Qa(e,t,n,a){Cn&&(Cn.disconnect(),Cn=null),e.className="timeline-page";let i=new Map(n.map(_=>[_.id,_])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),d=`${a.rangePreset}|${a.includeArchived}`;za!==d||rt<=Ge||Ge<o-12e4||rt>r+3e5?(za=d,Ge=o,rt=r):Math.abs(rt-Ga)<9e4&&Math.abs(Ge-Ka)<9e4?(Ge=o,rt=r):(Ge=Math.max(o,Math.min(Ge,r-6e4)),rt=Math.min(r,Math.max(Ge+6e4,rt))),Ka=o,Ga=r;let c=t.excludedArchivedTaskCount??0,h=mr.map(_=>`
    <button type="button" class="view-btn ${a.rangePreset===_.key?"active":""}" data-tl-range="${_.key}">${_.label}</button>
  `).join(""),u=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,y=xs.map(_=>`
      <button type="button" class="legend-item legend-toggle ${Zt.has(_.key)?"is-hidden":""}" data-series-toggle="${_.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${_.swatchClass}" style="border-top-color:${_.color};"></i>
        <span>${s(_.label)}</span>
      </button>
    `).join(""),$=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(_=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${sn[_]};"></i>
      ${s(tt[_])}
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
      ${$}
    </div>
  `;let m=e.querySelector("#tlWorkspace"),B=e.querySelector("#tlChartBand"),H=e.querySelector("#tlYAxisCol"),x=e.querySelector("#tlChartWrap"),D=e.querySelector("#tlTopAxisTrack"),U=e.querySelector("#tlTopTicks"),j=e.querySelector("#tlBottomTicks"),Z=e.querySelector("#tlScroll"),V=e.querySelector("#tlRowsHost"),f=e.querySelector("#tlCrosshairLine"),g=e.querySelector("#tlCrosshairPill"),S=e.querySelector("#tlChartTooltip"),p=Date.now(),M=t.concurrencySeries||[],P=M.map(_=>new Date(_.atUtc).getTime()),N=[],F=()=>D.getBoundingClientRect(),K=()=>window.innerWidth<=640?60:44,O=()=>{let _=Math.max(240,D.clientWidth||640);N=fr(Ge,rt,_);let ae=N.map((pe,ke)=>`<span class="tl-tick-label ${ke===0&&pe.pct<4?"is-first":ke===N.length-1&&pe.pct>96?"is-last":""}" style="left:${pe.pct.toFixed(3)}%;">${s(pe.label)}</span>`).join("");U.innerHTML=ae,j.innerHTML=ae},A=()=>{if(ht==="collapsed")return;let _=Math.max(240,Math.floor(x.clientWidth||D.clientWidth||640)),ae=ht==="mini"?64:154,pe=10,ie=Math.max(24,ae-pe-8),me=Math.max(1,rt-Ge),de=xs.filter(ge=>!Zt.has(ge.key)),ve=M.reduce((ge,Ce)=>Math.max(ge,Ce.activeExecutionCount,Ce.activeTestCount??0,Ce.queuedTestCount??0,Ce.waitingCount,Ce.mergeQueuedCount,Ce.planReadyCount),0),W=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ve+1,2),G=ge=>(ge-Ge)/me*_,C=ge=>pe+ie-ge/W*ie;H.innerHTML=`<span>${W}</span>${ht==="full"?`<span>${Math.round(W/2)}</span>`:""}<span>0</span>`;let J=ie/W,z=Math.min(3.2,Math.max(1.8,J*.22)),Q=pe+2,ne=pe+ie-1.5,ye=new Map;for(let ge of de)ye.set(ge.key,new Array(M.length));for(let ge=0;ge<M.length;ge++){let Ce=M[ge],Qe=new Map;for(let je of de){let Ne=je.pick(Ce),ze=Qe.get(Ne)||[];ze.push(je),Qe.set(Ne,ze)}for(let[je,Ne]of Qe.entries()){let ze=C(je),it=Ne.length;for(let ue=0;ue<it;ue++){let te=ze;it>1?te=je===0?ne-(it-1-ue)*z:ze+(ue-(it-1)/2)*z:je===0&&(te=ne),ye.get(Ne[ue].key)[ge]=Math.max(Q,Math.min(ne,te))}}}let fe=ge=>{if(M.length===0)return"";let Ce=ye.get(ge.key);if(!Ce||Ce.length===0)return"";let Qe=`M ${G(P[0]).toFixed(1)} ${Ce[0].toFixed(1)}`;for(let je=1;je<M.length;je++){let Ne=Ce[je-1].toFixed(1),ze=G(P[je]).toFixed(1),it=Ce[je].toFixed(1);Qe+=` L ${ze} ${Ne} L ${ze} ${it}`}return Qe},Re=()=>{if(M.length===0||Zt.has("active"))return"";let ge=`M ${G(P[0]).toFixed(1)} ${C(M[0].activeExecutionCount).toFixed(1)}`;for(let Ne=1;Ne<M.length;Ne++){let ze=C(M[Ne-1].activeExecutionCount).toFixed(1),it=G(P[Ne]).toFixed(1),ue=C(M[Ne].activeExecutionCount).toFixed(1);ge+=` L ${it} ${ze} L ${it} ${ue}`}let Ce=G(P[M.length-1]).toFixed(1),Qe=G(P[0]).toFixed(1),je=(pe+ie).toFixed(1);return`${ge} L ${Ce} ${je} L ${Qe} ${je} Z`},Ee=N.map(ge=>{let Ce=ge.pct/100*_;return`<line x1="${Ce.toFixed(1)}" y1="${pe}" x2="${Ce.toFixed(1)}" y2="${(pe+ie).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ue=[0,Math.round(W/2),W].filter((ge,Ce,Qe)=>Qe.indexOf(ge)===Ce).map(ge=>{let Ce=C(ge);return`<line x1="0" y1="${Ce.toFixed(1)}" x2="${_}" y2="${Ce.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),et=C(t.maxConcurrency),ft=Re(),kt=de.map(ge=>{let Ce=fe(ge);if(!Ce)return"";let Qe=ge.dashArray?` stroke-dasharray="${ge.dashArray}"`:"";return`<path d="${Ce}" fill="none" stroke="${ge.color}" stroke-width="${ge.strokeWidth}"${Qe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");x.innerHTML=`
      <svg width="${_}" height="${ae}" viewBox="0 0 ${_} ${ae}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ue}
        ${Ee}
        <line x1="0" y1="${et.toFixed(1)}" x2="${_}" y2="${et.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${ft?`<path d="${ft}" fill="rgba(94,139,255,0.14)" />`:""}
        ${kt}
      </svg>
    `},E=()=>{let _=t.tasks.length;if(_===0){V.style.paddingTop="0px",V.style.paddingBottom="0px",V.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let ae=K(),pe=Math.max(1,rt-Ge),ke=_>Ps,ie=0,me=_;if(ke){let W=Z.clientHeight||480,G=Math.ceil(W/ae);ie=Math.max(0,Math.floor(Z.scrollTop/ae)-8),me=Math.min(_,ie+G+16),V.style.paddingTop=`${ie*ae}px`,V.style.paddingBottom=`${Math.max(0,_-me)*ae}px`}else V.style.paddingTop="0px",V.style.paddingBottom="0px";let de=N.map(W=>`<span class="gantt-gridline" style="left:${W.pct.toFixed(3)}%;"></span>`).join(""),ve=t.tasks.slice(ie,me);V.innerHTML=ve.map(W=>{let G=W.tagIds.slice(0,1).map(z=>{let Q=i.get(z);return Q?`<span class="tag tag-custom" style="border-color:${s(Q.color)};color:${s(Q.color)};">${s(Q.name)}</span>`:""}).join(""),C=W.spans.map(z=>{let Q=new Date(z.startedAtUtc).getTime(),ne=z.endedAtUtc?new Date(z.endedAtUtc).getTime():p;if(ne<=Ge||Q>=rt)return"";let ye=Math.max(Ge,Q),fe=Math.min(rt,ne);if(fe<=ye)return"";let Re=(ye-Ge)/pe*100,Ee=Math.max(.45,(fe-ye)/pe*100),Ue=sn[z.status]||"#64748b",et=Math.max(0,(ne-Q)/1e3),ft=`${tt[z.status]||z.status}\uFF08\u7B2C ${z.attempt} \u6B21\uFF09
${Fe(z.startedAtUtc)} ~ ${z.endedAtUtc?Fe(z.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${nt(et)}${z.note?`
\u8BF4\u660E\uFF1A${z.note}`:""}`;return`<div class="gantt-seg" style="left:${Re.toFixed(3)}%;width:${Ee.toFixed(3)}%;background:${Ue};" title="${s(ft)}"></div>`}).join(""),J=W.currentStatus==="Failed"?"task-key-err":W.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${W.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${J}">#${W.taskId}</span>
              <span class="gantt-title" title="${s(W.title)}">${s(W.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(W.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(tt[W.currentStatus]||W.currentStatus)}</span>
              ${G}
            </div>
          </div>
          <div class="gantt-track">
            ${de}
            <div class="gantt-bar-wrap">${C}</div>
          </div>
        </div>
      `}).join("")},k=()=>{O(),A(),E()},l=(_,ae)=>{let pe=F(),ke=m.getBoundingClientRect();if(pe.width<=0)return;let ie=_-pe.left;if(ie<0||ie>pe.width){w();return}let me=pe.left-ke.left+ie,de=(ht==="collapsed"?D:B).getBoundingClientRect().top-ke.top,ve=Z.getBoundingClientRect().bottom-ke.top;f.style.top=`${Math.max(0,Math.round(de))}px`,f.style.height=`${Math.max(0,Math.round(ve-de))}px`,f.style.transform=`translateX(${me.toFixed(1)}px)`,f.classList.remove("hidden");let W=ie/pe.width,G=Ge+W*(rt-Ge);g.textContent=os(G);let C=Math.max(58,Math.min(pe.width-58,ie));if(g.style.left=`${C.toFixed(0)}px`,g.classList.remove("hidden"),ae&&M.length>0&&ht!=="collapsed"){let J=0;for(let Ee=0;Ee<P.length&&P[Ee]<=G;Ee++)J=Ee;let z=M[J],Q=xs.map(Ee=>`
        <div class="chart-tooltip-row" ${Zt.has(Ee.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ee.color};"></i>${s(Ee.label)}</span>
          <span class="chart-tooltip-val">${Ee.pick(z)}</span>
        </div>
      `).join("");S.innerHTML=`
        <div class="chart-tooltip-time">${s(os(G))}</div>
        ${Q}
      `,S.classList.remove("hidden");let ne=S.offsetWidth||180,ye=B.getBoundingClientRect().top-ke.top+8,fe=me+12,Re=fe+ne>ke.width-8?Math.max(8,me-ne-12):fe;S.style.top=`${Math.round(ye)}px`,S.style.left=`${Math.round(Re)}px`}else S.classList.add("hidden")},w=()=>{f.classList.add("hidden"),g.classList.add("hidden"),S.classList.add("hidden")},T=(_,ae=.5)=>{let pe=Math.max(6e4,r-o),ke=rt-Ge,ie=Math.min(pe,6e4),me=Math.max(ie,Math.min(pe,ke*_)),ve=Ge+ke*ae-me*ae,W=ve+me;ve<o&&(ve=o,W=Math.min(r,ve+me)),W>r&&(W=r,ve=Math.max(o,W-me)),Ge=ve,rt=W,k()},I=()=>{Ge=o,rt=r,k()},Y=e.querySelector("#tlToggleArchivedBtn");Y&&(Y.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(_=>{_.onclick=()=>{let ae=_.dataset.tlRange;ae&&ae!==a.rangePreset&&a.onChangeRangePreset(ae)}}),e.querySelectorAll("[data-series-toggle]").forEach(_=>{_.onclick=()=>{let ae=_.dataset.seriesToggle;Zt.has(ae)?(Zt.delete(ae),_.classList.remove("is-hidden")):(Zt.add(ae),_.classList.add("is-hidden")),A()}}),e.querySelectorAll("[data-chart-mode]").forEach(_=>{_.onclick=()=>{ht=_.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ae=>ae.classList.toggle("active",ae===_)),B.classList.toggle("is-mini",ht==="mini"),B.classList.toggle("is-collapsed",ht==="collapsed"),k()}}),e.querySelector("#tlZoomInBtn").onclick=()=>T(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>T(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>I(),D.ondblclick=()=>I();let q=null,X=0,oe=0;D.onmousedown=_=>{q=_.clientX,X=Ge,oe=rt;let ae=ke=>{if(q===null)return;let ie=Math.max(1,D.clientWidth),me=ke.clientX-q,de=oe-X,ve=-(me/ie)*de,W=X+ve,G=oe+ve;W<o&&(W=o,G=o+de),G>r&&(G=r,W=Math.max(o,r-de)),Ge=W,rt=G,k()},pe=()=>{q=null,window.removeEventListener("mousemove",ae),window.removeEventListener("mouseup",pe)};window.addEventListener("mousemove",ae),window.addEventListener("mouseup",pe)};let he=(_,ae)=>{if(ae&&!_.ctrlKey&&!_.metaKey)return;_.preventDefault();let pe=F(),ke=pe.width>0?Math.max(0,Math.min(1,(_.clientX-pe.left)/pe.width)):.5;T(_.deltaY>0?1.35:.74,ke)};if(D.addEventListener("wheel",_=>he(_,!1),{passive:!1}),m.addEventListener("wheel",_=>he(_,!0),{passive:!1}),x.onmousemove=_=>l(_.clientX,!0),Z.onmousemove=_=>l(_.clientX,!1),m.onmouseleave=()=>w(),V.onclick=_=>{let ae=_.target.closest(".gantt-row");ae&&ae.dataset.taskId&&a.onSelectTask(Number(ae.dataset.taskId))},Z.onscroll=()=>{Es=Z.scrollTop,t.tasks.length>Ps&&E()},k(),Z.scrollTop=Es,t.tasks.length>Ps&&Es>0&&E(),typeof ResizeObserver<"u"){let _=Math.floor(D.clientWidth);Cn=new ResizeObserver(()=>{let ae=Math.floor(D.clientWidth);ae>0&&Math.abs(ae-_)>=6&&(_=ae,k())}),Cn.observe(D)}}function Ja(e){Wa();let t=null,n=null,a=null,i="board",o=!1,r=new Set,d=new Set,c=null,h=!0,u="24h",y=new Map,$=0,m=!1,B,H="",x="",D=null,U=!1,j=!1,Z="",V="normal",f="",g={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),p=document.getElementById("systemAlertBar"),M=document.getElementById("batchActionBar"),P=document.getElementById("repoPopover"),N=document.getElementById("queuePopover"),F=document.getElementById("resourcePopover"),K=document.getElementById("toolsMenuPopover"),O=document.getElementById("filterPopover"),A=document.getElementById("repoBadge"),E=document.querySelector(".view-switch"),k=document.getElementById("queuePillBtn"),l=document.getElementById("resourcePillBtn"),w=document.getElementById("toolsMenuBtn"),T=document.getElementById("moreFilterBtn"),I=document.getElementById("refreshBtn"),Y=document.getElementById("createBtn"),q=document.querySelector(".filterbar"),X=document.getElementById("filterTimePreset"),oe=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),_=document.getElementById("filterCustomTo"),ae=document.getElementById("filterTerminalOnly"),pe=document.getElementById("filterTagSelect"),ke=document.getElementById("filterIncludeChildTags"),ie=document.getElementById("filterSearch"),me=document.getElementById("filterCountBadge"),de=document.getElementById("clearFilterBtn"),ve=document.getElementById("activeFilterCount"),W=document.getElementById("archiveBoxBtn"),G=document.getElementById("sessionLocalBtn"),C=document.getElementById("sessionLocalBadge"),J=()=>{I.innerHTML=`${le("refresh",13)}<span>\u5237\u65B0</span>`,Y.innerHTML=`${le("plus",13)}<span>\u65B0\u5EFA</span>`,K.querySelectorAll("[data-menu-icon]").forEach(L=>{let ee=L.dataset.menuIcon;if(ee){let re=L.textContent||"";L.innerHTML=`${le(ee,14)}<span>${s(re)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};K.querySelectorAll("[data-theme-pref]").forEach(L=>{let ee=L.dataset.themePref,re=L.textContent||"";L.innerHTML=`${le(b[ee],12)}<span>${s(re)}</span>`})},z=()=>{let b=Ha(),L=$s();K.querySelectorAll("[data-theme-pref]").forEach(ee=>{ee.classList.toggle("active",ee.dataset.themePref===b)}),w.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Ts(b,L)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};J(),z(),Fa(()=>{z(),i==="timeline"&&t&&n&&ce(t)&&Je()}),K.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let L=b.dataset.themePref,ee=Da(L);v(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Ts(L,ee)}`)}}),ca();let Q=b=>{for(let L of[P,N,F,K,O])L!==b&&L.classList.add("hidden")},ne=()=>{fe(),o=!1,r.clear(),d.clear(),c=null,y.clear(),g.selectedTagId=null,g.search="",pe.value="",ie.value="",n=null,H="",x=""},ye=ka(e,{onRepositoryChanged:async()=>{ne(),await R(!1,!0)},onUserConfigUpdated:async()=>{await R(!1,!0)}}),fe=()=>{a=null,Xs(),xe("detailDrawer")};Ae({id:"detailDrawer",onClose:fe,hasUnsavedChanges:ea,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"attachModal",onClose:()=>xe("attachModal"),hasUnsavedChanges:()=>{let b=document.getElementById("attachModal");if(!b||b.classList.contains("hidden"))return!1;let L=document.getElementById("inAttachSessionId").value.trim(),ee=document.getElementById("inAttachTitle").value.trim(),re=document.getElementById("inAttachDesc").value.trim();return!!(L||ee||re)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"perfPlanModal",onClose:()=>xe("perfPlanModal")}),Ae({id:"fastForwardModal",onClose:()=>xe("fastForwardModal")});let Re=()=>{ye.open(t,"user")},Ee=Ea(e,async()=>{await R(!1,!0)},Re),Ue=Ns(e,async b=>{b&&(d.clear(),c=null),await R(!1,!0)},Re),et=Pa(e,async()=>{await R(!1,!0)}),ft=pa(e,async()=>{await R(!1,!0)},Re),kt=la(e),ge=ua(e),Ce=Ba(e,(b,L)=>{ce(t)&&Ee.openCreate(t,null,{title:b,description:L})}),Qe=Ta(e,{onOpenUpdateFeedSettings:()=>{ye.open(t,"user")},onReconnectingChange:(b,L)=>{j=b,Z=L||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let ee=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);Ve(ee)},onStatusLoaded:b=>{let L=document.getElementById("menuUpdateMeta");if(L){let ee=st(b.currentVersion);L.textContent=b.lastCheck?.hasUpdate?`${ee} \xB7 \u6709\u65B0\u7248`:ee}},onUpdateCompleted:async()=>{await R(!1,!0)}}),je=Ma(e,{onLifecycleModeChange:(b,L)=>{V=b,f=L||"";let ee=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);Ve(ee)},onRestartCompleted:async()=>{await R(!1,!0)}}),Ne=wa(e,async()=>{await R(!1,!0)},b=>{It(b,!1)},Re),ze=$a(e,{onCountsChanged:(b,L)=>{let ee=document.getElementById("menuSessionLocalMeta");ee&&(ee.textContent=L>0?`\u26A0 ${L} \u5F85\u5BA1`:b>0?`${b} \u8FD0\u884C`:""),L>0?(C.textContent=String(L),C.classList.remove("hidden"),G.classList.add("btn-warn")):b>0?(C.textContent=String(b),C.classList.remove("hidden"),G.classList.remove("btn-warn")):(C.classList.add("hidden"),G.classList.remove("btn-warn"))},onOpenLibrary:b=>{it.open(b)}}),it=Ca(e,{onLibraryChanged:async()=>{await R(!1,!0)},onStartSessionLocal:b=>{ze.open(b)}}),ue={onSelectTask:b=>{It(b,!1)},onUpdateRuntime:async(b,L,ee,re,Pe)=>{try{await e.updateRuntime(b,L,ee,re,Pe),Pe&&v("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await R(!1,!0)}catch(Te){v(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Te.message}`)}},onProbeAntigravity:async()=>{try{let b=await e.probeAntigravity();return v(b.message||(b.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await R(!1,!0),b}catch(b){return v(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${b.message}`),null}},onConnectAntigravity:async b=>{try{let L=await e.connectAntigravity(b);return v(L.message||(L.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),L.connected&&await R(!1,!0),L}catch(L){return v(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${L.message}`),null}},onProbeAdapter:async b=>{try{let L=await e.probeAdapter(b),ee=L.connected?`${b} \u8FDE\u63A5\u6B63\u5E38`:`${b} \u672A\u8FDE\u63A5`,re=typeof L.syncedModelCount=="number"&&L.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${L.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return v(`${L.message||ee}${re}`),await R(!1,!0),L}catch(L){return v(`\u68C0\u6D4B ${b} \u8FDE\u63A5\u5931\u8D25\uFF1A${L.message}`),null}},onRefreshAdapterModels:async b=>{try{let L=await e.refreshAdapterModels(b),ee=L.models?.length??0;return v(`\u5DF2\u5237\u65B0 ${L.adapterName||b} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${ee} \u4E2A\u6A21\u578B\uFF09`),await R(!1,!0),L}catch(L){return v(`\u5237\u65B0 ${b} \u6A21\u578B\u5931\u8D25\uFF1A${L.message}`),null}},onApplyPerformancePreset:async b=>{try{let L=await e.applyPerformancePreset(b,!1);v(L.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${L.record.presetName}\u300D\uFF1A${L.record.summary}`:`\u9884\u8BBE\u300C${L.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${L.record.errorMessage||L.record.summary}`),await R(!1,!0)}catch(L){v(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${L.message}`)}},onOpenPerformancePlanModal:()=>{Q(),we()},onOpenTestProfilerModal:()=>{Q(),ce(t)&&Ce.open(t)},onShowToast:b=>{v(b)}},te={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async b=>{let L=await e.setPerformancePlanEnabled(b);return await R(!0,!0),L},onSavePreset:async b=>{let L=await e.savePerformancePreset(b);return await R(!0,!0),L.snapshot},onDeletePreset:async b=>{let L=await e.deletePerformancePreset(b);return await R(!0,!0),L},onApplyPreset:async(b,L)=>{let ee=await e.applyPerformancePreset(b,L);return await R(!0,!0),ee},onSaveRule:async b=>{let L=await e.savePerformanceRule(b);return await R(!0,!0),L.snapshot},onDeleteRule:async b=>{let L=await e.deletePerformanceRule(b);return await R(!0,!0),L},onToggleRule:async(b,L)=>{let ee=await e.togglePerformanceRule(b,L);return await R(!0,!0),ee.snapshot},onApplyTemplate:async b=>{let L=await e.applyPerformanceTemplate(b);return await R(!0,!0),L},onConfirm:(b,L,ee="\u786E\u5B9A",re=!1)=>_e(L,b,ee,re),onShowToast:b=>v(b)};async function we(){Be("perfPlanModal"),t?.performancePlan&&lt(t.performancePlan,te);try{let b=await e.getPerformancePlans();lt(b,te)}catch(b){v(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${b.message}`)}}function Ie(){if(!t||!t.snapshot){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let b=document.getElementById("fastForwardTargetHint");b&&(b.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Be("fastForwardModal")}async function Oe(){if(!ce(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?Je():(o=!0,await R(!1,!0)),window.requestAnimationFrame(()=>{Va(S,"archived")})}function We(b){let L=b.snapshot?(()=>{let{generatedAtUtc:ee,...re}=b.snapshot;return re})():null;return JSON.stringify({hasActiveRepository:b.hasActiveRepository!==!1&&!!b.snapshot,activeRepositoryId:b.activeRepositoryId??null,repositories:b.repositories??[],userConfig:b.userConfig??null,snapshot:L,adapters:b.adapters,modelsByAdapter:b.modelsByAdapter,connectedWaiterTaskIds:b.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:b.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:b.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:b.pendingMergeRetryTaskIds,testQueue:b.testQueue,mergeQueue:b.mergeQueue,performancePlan:b.performancePlan})}function Le(b,L){if(t){v(`${b}\uFF1A${L}`);return}Bn(S),S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(b)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(L)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let ee=document.getElementById("retryBootBtn");ee&&(ee.onclick=()=>{R(!1,!0)})}function ce(b){return!!(b&&b.hasActiveRepository!==!1&&b.snapshot)}function be(){if(!t)return;let b=t.repositories||[],L=document.getElementById("menuRepoMgrMeta");L&&(L.textContent=b.length>0?`${b.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let ee=document.getElementById("menuPerfPlanMeta");if(ee){let De=t.performancePlan;De?De.enabled?De.nextTrigger?ee.textContent=`\u4E0B\u6B21 ${De.nextTrigger.displayText}`:ee.textContent=De.presets.length>0?`${De.presets.length} \u9884\u8BBE`:"":ee.textContent="\u5DF2\u505C\u7528":ee.textContent=""}if(!ce(t)){A.textContent=b.length>0?`\u9009\u62E9\u4ED3\u5E93 (${b.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",E.classList.add("hidden"),q.classList.add("hidden"),j||V!=="normal"?Ve([]):p.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let De=(t.adapters||[]).filter(ns=>ns.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${De}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",k.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),W.textContent="\u5DF2\u5F52\u6863 (0)",W.classList.add("hidden"),F.classList.contains("hidden")||Gn(F,t,ue),P.classList.contains("hidden")||Jn(P,t,wt);return}E.classList.remove("hidden"),q.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:re,testQueue:Pe,mergeQueue:Te}=t;A.textContent=`${re.repositoryName} \xB7 ${re.baseBranch} \u25BE`;let Ke=Math.max(1,re.totalLogicalProcessors??16),pt=re.testMaxCpuCores??0,ct=pt>0&&pt<Ke?`${pt}\u6838`:"\u6EE1\u6838",Pt=document.getElementById("slotLiveDot");Pt.className=re.dispatchPaused?"live-dot is-warn":re.activeSlotCount>0?"live-dot is-run":"live-dot";let yt=t.performancePlan?.currentMaxCpuPerformancePercent,Ft=yt!=null&&yt<100?` \xB7 CPU ${yt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${re.activeSlotCount}/${re.maxConcurrency} \xB7 ${ct}${Ft}`;let $t=t.performancePlan?.recentEvents?.[0];U?$t&&$t.eventId!==D&&(D=$t.eventId,$t.triggerSource==="schedule"&&v(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${$t.presetName}\u300D\uFF1A${$t.summary}`)):(U=!0,D=$t?.eventId||null);let Nt=Te?.active,He=Te?.queued?.length??0,en=Pe?.running||[],Kt=Pe?.queued?.length??0,$e=document.getElementById("queueLiveDot"),Ze=document.getElementById("queuePillText");if(k.classList.remove("is-active","is-test-running","is-warn"),Nt){k.classList.add("is-active"),$e.className="live-dot is-merge";let De=He+Kt;Ze.textContent=`\u5408\u5165 #${Nt.taskId} ${Nt.stageLabel}${De>0?` (+${De})`:""}`}else if(en.length>0){k.classList.add("is-test-running"),$e.className="live-dot is-test";let De=en[0],ns=(De.totalStepCount||0)>0?` ${Math.min(De.currentStepIndex||(De.completedStepCount||0)+1,De.totalStepCount)}/${De.totalStepCount}`:"",to=De.estimatedRemainingMs?` ~${qe(De.estimatedRemainingMs)}`:"",Ls=Math.max(0,en.length-1)+Kt+He;Ze.textContent=`\u6D4B\u8BD5 #${De.taskId}${ns}${to}${Ls>0?` (+${Ls})`:""}`}else He>0||Kt>0?(k.classList.add("is-warn"),$e.className="live-dot is-warn",Ze.textContent=`\u961F\u5217\u7B49\u5F85 ${He+Kt}`):($e.className="live-dot",Ze.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let bt=document.getElementById("pauseDispatchBtn");bt.innerHTML=re.dispatchPaused?`${le("play",12)}<span>\u6062\u590D</span>`:`${le("pause",12)}<span>\u6682\u505C</span>`,bt.className=re.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let tn=re.scheduledTasks||[],fn=tn.filter(De=>De.hasOverlapWarning),Bs=tn.filter(De=>De.enabled).length;document.getElementById("menuScheduleMeta").textContent=fn.length>0?`\u26A0 ${fn.length} \u544A\u8B66`:Bs>0?`${Bs} \u542F\u7528`:"";let es=document.getElementById("toolsAlertBadge");fn.length>0?(es.textContent=String(fn.length),es.classList.remove("hidden")):es.classList.add("hidden");let Ya=re.archivedTaskCount??0;W.textContent=`\u5DF2\u5F52\u6863 (${Ya})`,W.classList.toggle("hidden",i!=="board");let Za=St(re.tags||[]),Xa=g.selectedTagId!==null?String(g.selectedTagId):"";pe.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Za.map(De=>`<option value="${De.tag.id}">${"\u3000".repeat(De.depth)}${s(De.tag.name)}</option>`)].join(""),pe.value=Xa;let nn=0;g.timePreset!=="all"&&nn++,g.filterTerminalOnly||nn++,g.includeChildTags||nn++,ve.textContent=String(nn),ve.classList.toggle("hidden",nn===0);let eo=nn>0||!!g.search.trim()||g.selectedTagId!==null;de.classList.toggle("hidden",!eo);let ts=re.activeTotalTaskCount??re.tasks.filter(De=>!De.isArchived).length,Cs=re.tasks.filter(De=>!De.isArchived).length;me.textContent=Cs===ts?`\u6D3B\u8DC3 ${ts} \u6761`:`\u663E\u793A ${Cs} / ${ts} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Ve(fn),Se(),N.classList.contains("hidden")||vs(N,t,ue),F.classList.contains("hidden")||Gn(F,t,ue),P.classList.contains("hidden")||Jn(P,t,wt)}function Ve(b){if(j){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(Z||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let Te=p.querySelector("#alertOpenUpdateModalBtn");Te&&(Te.onclick=()=>Qe.open());return}if(V==="restarting"){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(f||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let Te=p.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>je.open());return}if(V==="stopped"){p.classList.remove("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${le("power",12)}<span>${s(f||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let Te=p.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>je.open());let Ke=p.querySelector("#alertReconnectSystemBtn");Ke&&(Ke.onclick=()=>{je.reconnect()});return}if(p.classList.remove("is-reconnecting"),!t||!ce(t)){p.classList.add("hidden"),p.innerHTML="";return}let{snapshot:L}=t,ee=[];L.mergeLockTaskId&&ee.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${L.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${le("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${L.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Te of b)ee.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Te.lastTaskId||0}" title="${s(Te.overlapWarningMessage||"")}">
          ${le("alert",12)}<span>\u5B9A\u65F6\u300C${s(Te.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Te.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let re=L.staleSessionTaskIds||[];if(re.length>0&&ee.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${re[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${le("alert",12)}<span>${re.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${re.slice(0,3).join(", #")}${re.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),ee.length===0){p.classList.add("hidden"),p.innerHTML="";return}p.classList.remove("hidden"),p.innerHTML=`
      <div class="alert-strip-items">${ee.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,p.querySelectorAll("[data-alert-unlock-lock]").forEach(Te=>{Te.onclick=()=>{let Ke=Number(Te.dataset.alertUnlockLock);(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Ke} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&ue.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),p.querySelectorAll("[data-alert-schedule-task]").forEach(Te=>{Te.onclick=()=>{let Ke=Number(Te.dataset.alertScheduleTask);Ke>0?It(Ke,!1):t&&Ne.open(t)}}),p.querySelectorAll("[data-alert-jump-task]").forEach(Te=>{Te.onclick=()=>{It(Number(Te.dataset.alertJumpTask),!1)}});let Pe=p.querySelector("#alertOpenScheduleBtn");Pe&&(Pe.onclick=()=>{t&&Ne.open(t)})}function Se(){if(!t||!ce(t)||i!=="board"){M.classList.add("hidden"),M.innerHTML="";return}let b=t.snapshot.tasks||[],L=new Map(b.map($e=>[$e.id,$e]));for(let $e of[...d])L.has($e)||d.delete($e);if(d.size===0){M.classList.add("hidden"),M.innerHTML="";return}let ee=[...d].map($e=>L.get($e)).filter($e=>!!$e),re=ee.filter($e=>$e.status!=="Done"&&$e.status!=="Cancelled"),Pe=ee.filter($e=>!$e.isArchived&&$e.status==="Draft"),Te=ee.filter($e=>!$e.isArchived&&($e.status==="Failed"||$e.status==="Cancelled")),Ke=ee.filter($e=>!$e.isArchived),pt=ee.filter($e=>!!$e.isArchived),ct=ee.filter($e=>!$e.isArchived&&$e.status!=="Done"&&$e.status!=="Cancelled"),Pt=b.filter($e=>!$e.isArchived&&["Draft","Blocked","Queued"].includes($e.status));M.classList.remove("hidden"),M.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${ee.length}</strong> \u6761\u5DE5\u5355</span>
        ${Pt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${Pt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${b.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${re.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${le("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${re.length>0?` (${re.length})`:""}</span></button>
        ${Pe.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${le("play",12)}<span>\u53D1\u5E03 (${Pe.length})</span></button>`:""}
        ${Te.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${le("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${Te.length})</span></button>`:""}
        ${Ke.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863 (${Ke.length})</span></button>`:""}
        ${pt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive-restore",12)}<span>\u6062\u590D (${pt.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${le("x",12)}<span>\u64A4\u9500 (${ct.length})</span></button>`:""}
      </div>
    `;let yt=M.querySelector("#batchSelectNotStartedBtn");yt&&(yt.onclick=()=>{d.clear();for(let $e of Pt)d.add($e.id);Je()}),M.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let $e of b)d.add($e.id);Je()},M.querySelector("#batchClearSelectionBtn").onclick=()=>{d.clear(),c=null,Je()};let Ft=M.querySelector("#batchOpenEditBtn");Ft&&(Ft.onclick=()=>{t&&ee.length>0&&Ue.open(t,ee)});let $t=M.querySelector("#batchPublishBtn");$t&&($t.onclick=()=>{(async()=>{try{let $e=await e.batchUpdateTasks({taskIds:Pe.map(Ze=>Ze.id),publishDrafts:!0});v($e.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${$e.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),d.clear(),await R(!1,!0)}catch($e){v(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${$e.message}`)}})()});let Nt=M.querySelector("#batchRetryBtn");Nt&&(Nt.onclick=()=>{(async()=>{let $e=0,Ze=0;for(let bt of Te)try{await e.retryTask(bt.id),$e++}catch{Ze++}v(Ze===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${$e} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${$e} \u6761\u5DE5\u5355\uFF0C${Ze} \u6761\u5931\u8D25`),d.clear(),await R(!1,!0)})()});let He=M.querySelector("#batchArchiveBtn");He&&(He.onclick=()=>{(async()=>{if(await _e(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${Ke.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ze=Ke.map(tn=>tn.id),bt=await e.archiveTasksBatch(Ze,!0);a!==null&&Ze.includes(a)&&fe(),v(bt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ze.length} \u6761\u5DE5\u5355`),d.clear(),await R(!1,!0)}catch(Ze){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ze.message}`)}})()});let en=M.querySelector("#batchUnarchiveBtn");en&&(en.onclick=()=>{(async()=>{try{let $e=pt.map(bt=>bt.id),Ze=await e.archiveTasksBatch($e,!1);v(Ze.message||`\u5DF2\u6279\u91CF\u6062\u590D ${$e.length} \u6761\u5DE5\u5355`),d.clear(),await R(!1,!0)}catch($e){v(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${$e.message}`)}})()});let Kt=M.querySelector("#batchCancelBtn");Kt&&(Kt.onclick=()=>{(async()=>{if(!await _e(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${ct.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ze=0,bt=0;for(let tn of ct)try{await e.cancelTask(tn.id,"KeepDependentsBlocked",!1),Ze++}catch{bt++}v(bt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355\uFF0C${bt} \u6761\u5931\u8D25`),d.clear(),await R(!1,!0)})()})}function Je(){if(t){if(be(),!ce(t)){M.classList.add("hidden"),Bn(S),ba(S,t,e,{onRepositoryChanged:async()=>{ne(),await R(!1,!0)},onUserConfigUpdated:async()=>{await R(!1,!0)},onOpenWorkflowLibrary:()=>{it.open()},onOpenSessionLocal:()=>{ze.open()}});return}i==="board"?_a(S,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:d},{onSelectTask:b=>{It(b,!1)},onToggleTaskSelection:(b,L,ee,re)=>{if(ee&&c!==null&&re.length>0){let Pe=re.indexOf(c),Te=re.indexOf(b);if(Pe>=0&&Te>=0){let Ke=Math.min(Pe,Te),pt=Math.max(Pe,Te);for(let ct=Ke;ct<=pt;ct++)L?d.add(re[ct]):d.delete(re[ct])}else L?d.add(b):d.delete(b)}else L?d.add(b):d.delete(b);c=b,Je()},onToggleSectionSelection:(b,L)=>{for(let ee of b)L?d.add(ee):d.delete(ee);Je()},onOpenTaskFolder:b=>{(async()=>{try{let L=await e.openTaskStorageFolder(b);v(L.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${b} \u6587\u4EF6\u7A7A\u95F4`)}catch(L){v(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${L.message}`)}})()},onForceWake:b=>{(async()=>{try{await e.forceWake(b,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${b} \u5DF2\u5F3A\u5236\u5524\u9192`),await R(!1,!0)}catch(L){v(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${L.message}`)}})()},onApprovePlan:b=>{(async()=>{try{await e.approvePlan(b,!0),v(`\u5DE5\u5355 #${b} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await R(!1,!0)}catch(L){v(`\u6279\u51C6\u5931\u8D25\uFF1A${L.message}`)}})()},onRetryTask:b=>{(async()=>{try{await e.retryTask(b),v(`\u5DE5\u5355 #${b} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await R(!1,!0)}catch(L){v(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${L.message}`)}})()},onStartTaskNow:b=>{(async()=>{try{await e.startTaskNow(b),v(`\u5DE5\u5355 #${b} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await R(!1,!0)}catch(L){v(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${L.message}`)}})()},onArchiveTask:(b,L)=>{(async()=>{try{let ee=await e.archiveTask(b,L);v(ee.message||(L?`\u5DE5\u5355 #${b} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${b} \u5DF2\u53D6\u6D88\u5F52\u6863`)),L&&a===b&&fe(),await R(!1,!0)}catch(ee){v(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ee.message}`)}})()},onBulkArchiveDone:b=>{b.length&&(async()=>{v(`\u6B63\u5728\u5F52\u6863 ${b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let L=await e.archiveTasksBatch(b,!0);a!==null&&b.includes(a)&&fe(),v(L.message||`\u5DF2\u5F52\u6863 ${L.archivedTaskCount??b.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await R(!1,!0)}catch(L){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${L.message}`)}})()},onToggleTreeNode:b=>{r.has(b)?r.delete(b):r.add(b),Je()},onSetTreeCollapsedAll:(b,L)=>{for(let ee of b)L?r.add(ee):r.delete(ee);Je()},onToggleArchivedSection:()=>{o=!o,R(!1,!0)}}):(Bn(S),n?Qa(S,n,t.snapshot.tags||[],{onSelectTask:b=>{It(b,!1)},includeArchived:h,onToggleIncludeArchived:()=>{h=!h,R(!1,!0)},rangePreset:g.timePreset!=="all"?g.timePreset==="custom"?"custom":g.timePreset:u,onChangeRangePreset:b=>{u=b,g.timePreset!=="all"&&(g.timePreset="all",X.value="all",oe.classList.add("hidden")),R(!1,!0)}}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),un(),Ee.refresh(t),Ue.refresh(t),et.refresh(t),ft.refresh(t),Ne.refresh(t)}}function zt(b,L){if(y.delete(b),y.set(b,L),y.size>40){let ee=y.keys().next().value;ee!==void 0&&y.delete(ee)}}function Ln(b){let L=t?.snapshot;if(!L)return null;let ee=L.tasks||[],re=ee.find(He=>He.id===b);if(!re)return null;let Pe=new Map(ee.map(He=>[He.id,He])),Te=new Map((L.tags||[]).map(He=>[He.id,He])),Ke=re.parentTaskId?Pe.get(re.parentTaskId)??null:null,pt=ee.filter(He=>He.parentTaskId===b),ct=ee.filter(He=>(He.dependencyIds||[]).includes(b)),Pt=(re.dependencyIds||[]).map(He=>Pe.get(He)).filter(He=>!!He).map(He=>({taskId:He.id,title:He.title,status:He.status,mergedCommitHash:He.mergedCommitHash??null})),yt=(re.tagIds||[]).map(He=>Te.get(He)).filter(He=>!!He),Ft=t?.testQueue,Nt=[...Ft?.running||[],...Ft?.queued||[],...Ft?.recentCompleted||[]].find(He=>He.taskId===b)??null;return{detail:{task:re,parentTask:Ke,subtasks:pt,subtaskProgress:L.subtaskProgressByTaskId?.[String(b)]??null,tags:yt,prerequisites:Pt,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:L.unreadMessageCounts?.[String(b)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(b),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(b),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(b),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(b),isStaleSession:(L.staleSessionTaskIds||[]).includes(b),sessionActivity:L.sessionActivities?.[String(b)]??null,latestTestRun:Nt}}function Xt(b){let L=new Map((t?.snapshot.tasks||[]).map(Pe=>[Pe.id,Pe])),ee=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(Pe=>Pe.taskId===b.detail.task.id);ta(b,e,{onRefresh:()=>R(!0,!0),onSelectTask:Pe=>{It(Pe,!1)},onEditTask:(Pe,Te)=>{t&&Ee.openEdit(t,Pe,Te)},onCreateSubtask:Pe=>{t&&Ee.openCreate(t,Pe)},onOpenDocument:Pe=>{kt.openDocument(Pe)},onOpenTaskLogs:Pe=>{ge.openLiveLogs(Pe)},onOpenTestLogFile:Pe=>{let Te=Pe.startsWith("run-")?`${Pe}.log`:`run-${Pe}.log`;ge.openLogFile("test",Te)},onCloseDrawer:fe},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:L,activeMerge:ee,mergeQueueEntry:re}),un()}async function It(b,L){if(L){let re=document.getElementById("detailDrawer");if(!re||re.classList.contains("hidden"))return}let ee=++$;if(a=b,!L){let re=y.get(b),Pe=re??Ln(b);if(Pe&&(Xt(Pe),!re)){let Te=document.getElementById("detailSlotEvents");Te&&(Te.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let re=await e.getTask(b);if(ee!==$||a!==b)return;zt(b,re),Xt(re)}catch(re){if(j||V!=="normal")return;!L&&ee===$&&a===b&&v(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${re.message}`)}}async function R(b=!1,L=!1){if(!m&&!(b&&V==="stopped")){m=!0;try{let ee=rs(g,o),re=await e.getSnapshot(ee),Pe=We(re),Te=L||!t||Pe!==H;t=re,H=Pe;let Ke=!1;if(i==="timeline"&&ce(t)){let pt=g.timePreset==="all"?{...g,timePreset:u}:g,ct=rs(pt,h),Pt=await e.getTimeline(ct),yt=JSON.stringify(Pt);Ke=L||!n||yt!==x,n=Pt,x=yt}Te||Ke?Je():be(),a!==null&&ce(t)&&await It(a,!0),it.refreshIfOpen(),ze.refreshIfOpen()}catch(ee){if(j||V!=="normal")return;let re=ee.message||String(ee);t?b||v(`\u5237\u65B0\u5931\u8D25\uFF1A${re}`):Le("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",re)}finally{m=!1}}}let Ye=(b,L,ee,re="auto")=>{let Pe=b.classList.contains("hidden");if(Q(b),!Pe){b.classList.add("hidden");return}ee&&ee(),b.classList.remove("hidden"),ga(b,L,re)},wt={onSwitchRepo:async b=>{try{let L=await e.switchRepository(b);v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${L.repository.name}`),ne(),await R(!1,!0)}catch(L){v(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${L.message}`)}},onOpenManager:b=>{ye.open(t,b)}};A.onclick=b=>{b.stopPropagation(),Ye(P,A,()=>{t&&Jn(P,t,wt)},"left")},k.onclick=b=>{if(b.stopPropagation(),!ce(t)){ye.open(t,"repos");return}Ye(N,k,()=>{t&&vs(N,t,ue)},"right")},l.onclick=b=>{b.stopPropagation(),Ye(F,l,()=>{t&&Gn(F,t,ue)},"right")},w.onclick=b=>{b.stopPropagation(),Ye(K,w,void 0,"right")},T.onclick=b=>{b.stopPropagation(),Ye(O,T,void 0,"left")},window.addEventListener("resize",()=>Q()),document.addEventListener("click",b=>{let L=b.target;!P.contains(L)&&!N.contains(L)&&!F.contains(L)&&!K.contains(L)&&!O.contains(L)&&Q()}),I.onclick=()=>{R(!1,!0)},Y.onclick=()=>{Q(),ce(t)&&Ee.openCreate(t,null)},G.onclick=()=>{Q(),ze.open()},W.onclick=()=>{Q(),Oe()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Q(),it.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Q(),ze.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Q(),ye.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Q(),we()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Q(),ce(t)?Ce.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Q(),Ie()},document.getElementById("menuScheduleBtn").onclick=()=>{Q(),ce(t)?Ne.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{Q(),ce(t)?et.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{Q(),ce(t)?ft.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{Q(),ge.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Q(),Qe.open()},document.getElementById("menuSystemBtn").onclick=()=>{Q(),je.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Q(),!ce(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Be("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>xe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let b=document.getElementById("confirmFastForwardBtn"),L=document.getElementById("fastForwardCleanUntracked").checked;b.disabled=!0,b.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(L).then(ee=>(xe("fastForwardModal"),v(ee.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),R(!1,!0))).catch(ee=>{v(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${ee.message}`)}).finally(()=>{b.disabled=!1,b.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Rn("detailDrawer","button")};let at=b=>{i!==b&&(i=b,Je(),b==="timeline"&&R(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>at("board"),document.getElementById("viewTimelineBtn").onclick=()=>at("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let b=!t.snapshot.dispatchPaused;ue.onUpdateRuntime(b).then(()=>{v(b?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},X.onchange=()=>{g.timePreset=X.value,oe.classList.toggle("hidden",g.timePreset!=="custom"),R(!1,!0)},he.onchange=()=>{g.customFrom=he.value,R(!1,!0)},_.onchange=()=>{g.customTo=_.value,R(!1,!0)},ae.onchange=()=>{g.filterTerminalOnly=ae.checked,R(!1,!0)},pe.onchange=()=>{g.selectedTagId=pe.value?Number(pe.value):null,R(!1,!0)},ke.onchange=()=>{g.includeChildTags=ke.checked,R(!1,!0)},ie.oninput=()=>{g.search=ie.value,window.clearTimeout(B),B=window.setTimeout(()=>{R(!0,!0)},250)},de.onclick=()=>{g.timePreset="all",g.customFrom="",g.customTo="",g.filterTerminalOnly=!0,g.search="",g.selectedTagId=null,g.includeChildTags=!0,X.value="all",oe.classList.add("hidden"),he.value="",_.value="",ae.checked=!0,pe.value="",ke.checked=!0,ie.value="",R(!1,!0)},document.getElementById("attachForm").addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let L=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,xe("attachModal"),v(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${L.id}`),await R(!1,!0)}catch(L){v(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${L.message}`)}})()}),window.addEventListener("keydown",b=>{if(b.key==="Escape"){Q(),as()===null&&d.size>0&&(d.clear(),c=null,Je());return}if(as()!==null)return;let L=b.target?.tagName;L==="INPUT"||L==="TEXTAREA"||L==="SELECT"||b.ctrlKey||b.metaKey||b.altKey||(b.key==="/"?(b.preventDefault(),ie.focus(),ie.select()):b.key==="1"?at("board"):b.key==="2"&&at("timeline"))}),window.addEventListener("error",b=>{Le("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",b.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",b=>{if(j||V!=="normal")return;let L=b.reason instanceof Error?b.reason.message:String(b.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Le("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",L)}),(async()=>{try{await e.connect(b=>{t=b,H=We(b),Je()},()=>{R(!0,!1)},b=>{let L=document.getElementById("bootSubText");L&&!t&&(L.textContent=b)}),t||await R(!1,!0),Qe.loadInitialStatus()}catch(b){Le("\u8FDE\u63A5 AgentBoard \u5931\u8D25",b.message||String(b))}})()}function vt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function se(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Xn=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return se(`/api/board${vt(t)}`)}listArchivedTasks(t){return se(`/api/tasks/archived${vt(t)}`)}getTask(t){return se(`/api/tasks/${t}`)}createTask(t){return se("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return se(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return se("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return se("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return se(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return se(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return se(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return se(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return se(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return se(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return se(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return se(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return se(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return se(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return se("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return se(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return se(`/api/workflows${vt(t)}`)}getWorkflow(t){return se(`/api/workflows/item${vt({ref:t})}`)}validateWorkflow(t){return se("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return se("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return se("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return se(`/api/workflows/item${vt({ref:t,layer:n})}`,{method:"DELETE"})}listWorkflowRuns(t={}){return se(`/api/workflows/runs${vt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return se("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return se(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return se(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return se(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return se(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return se(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return se(`/api/analytics/timeline${vt(t)}`)}inspectCommits(t){return se(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return se(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return se(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return se(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return se(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return se(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return se(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return se(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return se(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return se(`/api/logs${vt(t)}`)}listLogFiles(t="all"){return se(`/api/logs/files${vt({kind:t})}`)}readLogFileTail(t,n,a=400){return se(`/api/logs/files/content${vt({kind:t,file:n,tailLines:a})}`)}createTag(t){return se("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return se(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return se(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return se("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return se("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return se(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return se("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return se("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return se("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return se("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return se("/api/performance-plans")}setPerformancePlanEnabled(t){return se("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return se("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return se(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return se(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return se("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return se(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return se(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return se("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return se("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return se(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return se(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return se(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return se(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return se(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return se("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return se("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return se(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return se(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return se("/api/repos")}addOrCreateRepository(t){return se("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return se(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return se(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return se(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return se("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return se(`/api/fs/browse${vt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return se("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return se("/api/update/status")}checkForUpdates(){return se("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return se("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return se("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return se("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return se("/api/system/status")}restartSystem(){return se("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return se("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return se(`/api/tests/profiler${vt({top:t,recentRuns:n})}`)}previewSmartTest(t){return se(`/api/tests/smart-config/preview${vt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return se("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Ja(new Xn);})();
