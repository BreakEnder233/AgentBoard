(()=>{var no={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function le(e,t=14,n=""){let a=no[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var so=1e3,ao=10,An=new Map,at=[],gn=new Map,As=!1;function ss(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Rs(){at.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(so+t*ao))})}function oo(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Hs(){As||(As=!0,window.addEventListener("keydown",e=>{if(at.length===0)return;let t=at[at.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){at.pop();return}if(e.key==="Escape"){if(An.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Rn(t.id,"escape");return}if(e.key==="Tab"){let a=ss(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ae(e){Hs(),An.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;gn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{gn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=gn.get(e.id)===!0;gn.set(e.id,!1),a&&n.target===t&&Rn(e.id,"backdrop")}))}function Ee(e,t){Hs(),An.has(e)||Ae({id:e});let n=document.getElementById(e);if(!n)return;let a=at.findIndex(r=>r.id===e),i=null;if(a>=0)i=at[a].openerEl,at.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(at.push({id:e,openerEl:i}),Rs(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||ss(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function xe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),gn.delete(e);let n=at.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=at[n].openerEl,at.splice(n,1)),Rs(),a&&a.isConnected&&at.length===0)a.focus();else if(at.length>0){let i=document.getElementById(at[at.length-1].id);i&&!i.contains(document.activeElement)&&ss(i)[0]?.focus()}}function Rn(e,t="button"){let n=An.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(oo(a),y(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||xe(e)):xe(e),!0)}function Tt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function as(){for(let e=at.length-1;e>=0;e--){let t=at[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Xe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var tt={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},sn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Fs={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function Hn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"\u5F85\u5BA1\u6279":tt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function Et(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Wn(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function os(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function nt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function qe(e){return e==null||!Number.isFinite(e)?"":nt(Math.max(0,e)/1e3)}function Dn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${nt(t)}`}var Ws=4500,ro=1e4;function io(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function y(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??io(e),i=t?.durationMs??(a?ro:Ws);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ws)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let l=a?`<span class="toast-icon toast-icon-err">${le("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${le("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${le("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function ut(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){y(e);return}navigator.clipboard.writeText(e).then(()=>y(`${t}\uFF1A${e}`)).catch(()=>y(e))}function St(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,c=t.get(l)||[];c.push(r),t.set(l,c)}for(let r of t.values())r.sort((l,c)=>l.sortOrder-c.sortOrder||l.id-c.id);let a=[],i=new Set,o=(r,l,c)=>{let v=t.get(r)||[];for(let u of v){if(i.has(u.id))continue;i.add(u.id);let b=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:l,fullPath:b}),o(u.id,l+1,b)}};return o(null,0,""),a}function rs(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var hn=null,Ds=!1;function _e(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),v=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!l||!c||!v?Promise.resolve(!1):(hn&&hn(!1),Ds||(Ds=!0,Ae({id:"confirmModal",onClose:()=>{hn?.(!1)}})),o.textContent=t,r.textContent=e,l.textContent=n,l.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let b=!1,$=f=>{b||(b=!0,hn=null,l.onclick=null,c.onclick=null,v.onclick=null,xe("confirmModal"),u(f))};hn=$,l.onclick=()=>$(!0),c.onclick=()=>$(!1),v.onclick=()=>$(!1),Ee("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function vn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function yn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function lo(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function co(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let l of t){let c=l.trim();if(!c||c.startsWith("#"))continue;let v=l.length-l.trimStart().length;if(!a){v===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,i=v);continue}if(v<=i)break;let u=lo(c),b=u.indexOf(":");if(b<=0)continue;let $=u.slice(0,b).trim(),f=u.slice(b+1).trim();r===null||v<=o?(r&&n.push(r),o=v,r={name:yn($),type:"string",required:!1,defaultValue:f?yn(f):void 0}):r&&($==="type"&&f?r.type=yn(f):$==="required"?r.required=f.toLowerCase()==="true":$==="default"&&f!=="null"&&f!=="~"?r.defaultValue=yn(f):$==="description"&&f&&(r.description=yn(f)))}return r&&n.push(r),n}function uo(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Bt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Ct(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(l=>!l.kind||l.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(l=>l.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let l of i)o.push(`<option value="${s(l.canonicalRef)}">${s(uo(l))}</option>`);return o.join("")}function Ot(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",l=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",v=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${l} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(v)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>`}function mt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function Ut(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var is=new Map,ls=new Map;function ds(){is.clear(),ls.clear()}function cs(e){switch(e){case"Completed":return{cls:"tag-hash",label:"\u5DF2\u5B8C\u6210"};case"WaitingApproval":return{cls:"tag-warn",label:"\u5F85\u4EBA\u5DE5\u5BA1\u6279"};case"Running":return{cls:"tag-wf",label:"\u8FD0\u884C\u4E2D"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"\u5DF2\u5347\u7EA7":"\u5931\u8D25"};case"Cancelled":return{cls:"",label:"\u5DF2\u53D6\u6D88"};default:return{cls:"",label:e||"\u672A\u77E5"}}}function us(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"\u2713",label:"\u5DF2\u5B8C\u6210"};case"Running":return{cls:"is-running",icon:"\u25CF",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{cls:"is-approval",icon:"\u23F3",label:"\u5F85\u5BA1\u6279"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"\u2715",label:e==="Escalated"?"\u5347\u7EA7\u4E2D\u65AD":"\u5931\u8D25"};case"Cancelled":return{cls:"is-cancelled",icon:"\u2298",label:"\u5DF2\u4E2D\u6B62"};default:return{cls:"is-pending",icon:"\u25CB",label:"\u5F85\u6267\u884C"}}}async function Lt(e,t,n=!1){let a=t??"__global__";if(!n){let r=is.get(a);if(r)return r}let o=(await e.listWorkflows({kind:"workflow"})).workflows||[];return is.set(a,o),o}async function At(e,t,n=!1){if(!t)return[];let a=n?void 0:ls.get(t);if(a)return a;let i=await e.getWorkflow(t),o=co(i.yamlContent);return ls.set(t,o),o}var on=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function kn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function bn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=Xe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),l=a?.model?.trim()||t,v=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:l,modelDisplayName:v?.displayName||l}}function rn(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=kn(o),l=on.map(v=>{let u=bn(t,v.key),b=u.isConfigured&&u.adapterName.toLowerCase()===i&&u.model.toLowerCase()===o,$=r===v.key&&(i==="auto"||i===""||!u.isConfigured),f=b||$,A=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",H=u.isConfigured?`${v.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${v.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${v.badgeClass}${f?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${v.key}" title="${s(H)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(v.label)}</span>
          ${f?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(A)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${le("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(v=>{v.onclick=()=>{let u=v.dataset.tierKey,b=bn(t,u);a.onSelectTier(u,b)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var po={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function mo(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function fo(e){return po[e]||e||"\u6A21\u578B"}var an=null;function gt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",l=!!t.includeTierOptions,c=t.allowCustom!==!1,v=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",b=!1,$=!1,f=!1,A=!1,H="",x=-1,F=null;e.classList.add("ms-host");let q=()=>a&&a!=="auto"&&a!=="tier"?a:Xe(n),j=()=>{let d=q();return n?.adapters?.find(I=>I.name.toLowerCase()===d.toLowerCase())||null},J=()=>{let d=q();if(!n?.modelsByAdapter)return[];let I=n.modelsByAdapter[d];if(I)return I;let M=Object.keys(n.modelsByAdapter).find(P=>P.toLowerCase()===d.toLowerCase());return M?n.modelsByAdapter[M]:[]},_=()=>{let d=[],I=new Set;if(l)for(let P of on){let X=bn(n,P.key),V=X.isConfigured?`\u2192 ${X.adapterDisplayName} / ${X.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${X.adapterDisplayName})`;d.push({group:"tier",value:P.key,displayName:`${P.label} \u6863\u4F4D`,subtitle:P.key,description:`${P.shortDesc} ${V}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:P.key}),I.add(P.key.toLowerCase())}let M=J();for(let P of M){let X=P.modelId.toLowerCase();l&&I.has(X)||(I.add(X),d.push({group:mo(P),value:P.modelId,displayName:P.displayName||P.modelId,subtitle:P.displayName&&P.displayName!==P.modelId?P.modelId:"",description:P.description||"",sourceLabel:fo(P.source)}))}return d},g=d=>{if(!d)return null;let I=_(),M=I.find(P=>P.value.toLowerCase()===d.toLowerCase());if(M)return M;if(l){let P=kn(d);if(P)return I.find(X=>X.group==="tier"&&X.value===P)||null}return null},h=d=>d?g(d)!==null:o,T=()=>{t.onChange?.(i,{isCustom:b||!!i&&!h(i),saveCustom:$})},p=()=>{A&&(A=!1,H="",x=-1,F&&(F.remove(),F=null),document.removeEventListener("mousedown",S,!0),document.removeEventListener("keydown",E,!0),window.removeEventListener("resize",U),an===p&&(an=null),k())},S=d=>{let I=d.target;I&&(e.contains(I)||F?.contains(I)||p())},E=d=>{A&&d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),p())},U=()=>{if(!F)return;let d=e.querySelector(".ms-trigger");if(!d)return;let I=d.getBoundingClientRect(),M=Math.max(I.width,280),P=Math.min(M,window.innerWidth-20),X=Math.max(10,Math.min(I.left,window.innerWidth-P-10)),V=window.innerHeight-I.bottom-12,Z=I.top-12,oe=V<220&&Z>V,ge=Math.max(160,Math.min(340,oe?Z:V));F.style.width=`${P}px`,F.style.left=`${X}px`,oe?(F.style.top="auto",F.style.bottom=`${window.innerHeight-I.top+4}px`):(F.style.bottom="auto",F.style.top=`${I.bottom+4}px`);let z=F.querySelector(".ms-list");z&&(z.style.maxHeight=`${Math.max(120,ge-92)}px`)},N=(d,I=!1)=>{i=d,b=I,I||($=!1),p(),k(),T(),I&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},K=async()=>{let d=q();if(!(!d||f)){f=!0,k(),A&&B();try{let I=await t.transport.refreshAdapterModels(d);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[I.adapterName||d]:I.models||[]}),t.onModelsRefreshed?.(I.adapterName||d,I.models||[]),y(`\u5DF2\u5237\u65B0 ${d} \u6A21\u578B\u5217\u8868\uFF08${(I.models||[]).length} \u4E2A\uFF09`)}catch(I){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${I.message}`)}finally{f=!1,k(),A&&B()}}},O=()=>{let d=H.trim().toLowerCase(),I=[];o&&(!d||r.toLowerCase().includes(d)||"\u9ED8\u8BA4".includes(d)||"\u7559\u7A7A".includes(d))&&I.push({type:"empty"});for(let M of _())(!d||M.displayName.toLowerCase().includes(d)||M.value.toLowerCase().includes(d)||M.description.toLowerCase().includes(d)||M.sourceLabel.toLowerCase().includes(d))&&I.push({type:"entry",entry:M});return I},B=()=>{if(!F)return;let d=F.querySelector(".ms-list");if(!d)return;let I=O();if(I.length===0){d.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(H)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let M={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},P=[],X=0,V=null;for(let Z of I){if(Z.type==="empty"){let ne=!b&&i==="",we=X===x;P.push(`
          <button type="button" class="ms-option${ne?" is-selected":""}${we?" is-highlighted":""}" data-ms-idx="${X}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${ne?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),X++;continue}let{entry:oe}=Z;oe.group!==V&&(V=oe.group,P.push(`<div class="ms-group-label">${s(M[oe.group])}</div>`));let ge=!b&&i.toLowerCase()===oe.value.toLowerCase(),z=X===x,se=oe.tierKey?`<span class="ms-tier-tag tier-badge-${oe.tierKey}">${s(oe.tierKey.toUpperCase())}</span>`:"";P.push(`
        <button type="button" class="ms-option${ge?" is-selected":""}${z?" is-highlighted":""}" data-ms-idx="${X}" data-ms-val="${s(oe.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${s(oe.displayName)}</span>
              ${oe.subtitle?`<span class="ms-option-id mono">${s(oe.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(oe.sourceLabel)}</span>
            </div>
            ${oe.description?`<div class="ms-option-desc">${s(oe.description)}</div>`:""}
          </div>
          ${ge?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),X++}d.innerHTML=P.join(""),d.querySelectorAll("[data-ms-val]").forEach(Z=>{Z.onclick=()=>{N(Z.dataset.msVal??"",!1)}})},m=()=>{if(A){p();return}an&&an!==p&&an(),an=p,A=!0,H="",x=-1;let d=j(),I=!!d?.capabilities?.supportsDynamicModelSync,M=q();F=document.createElement("div"),F.className="ms-dropdown",F.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(d?.displayName||M||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${I?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(d?.displayName||M)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${le("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(F),B(),U(),k();let P=F.querySelector(".ms-search-input");P.oninput=()=>{H=P.value,x=0,B()},P.onkeydown=Z=>{let oe=O();if(Z.key==="ArrowDown")Z.preventDefault(),oe.length>0&&(x=(x+1)%oe.length,B(),F?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(Z.key==="ArrowUp")Z.preventDefault(),oe.length>0&&(x=x<=0?oe.length-1:x-1,B(),F?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(Z.key==="Enter"){Z.preventDefault();let ge=oe[x>=0?x:0];ge?N(ge.type==="empty"?"":ge.entry.value,!1):c&&H.trim()&&N(H.trim(),!0)}};let X=F.querySelector(".ms-dropdown-refresh");X&&(X.onclick=()=>{K()});let V=F.querySelector(".ms-custom-trigger");V&&(V.onclick=()=>{let Z=H.trim()||i;N(Z,!0)}),window.setTimeout(()=>P.focus(),0),document.addEventListener("mousedown",S,!0),document.addEventListener("keydown",E,!0),window.addEventListener("resize",U)},k=()=>{let I=!!j()?.capabilities?.supportsDynamicModelSync,M=g(i),P="";b?P=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(i||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:i?M?P=`
        <span class="ms-trigger-text">
          ${M.tierKey?`<span class="ms-tier-tag tier-badge-${M.tierKey}">${s(M.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(M.displayName)}</span>
          ${M.subtitle?`<span class="ms-trigger-id mono">${s(M.subtitle)}</span>`:""}
        </span>
      `:P=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:P=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${A?" is-open":""}" aria-expanded="${A?"true":"false"}">
          ${P}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${I?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${f?"disabled":""}>${le("refresh",13)}</button>`:""}
      </div>
      ${c&&b?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${v?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${$?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let X=e.querySelector(".ms-trigger");X.onclick=()=>m();let V=e.querySelector(".ms-refresh-btn");V&&(V.onclick=()=>{K()});let Z=e.querySelector(".ms-custom-input");Z&&(Z.oninput=()=>{i=Z.value.trim(),T()});let oe=e.querySelector(".ms-save-custom-cb");oe&&(oe.onchange=()=>{$=oe.checked,T()});let ge=e.querySelector(".ms-back-picker-btn");ge&&(ge.onclick=()=>{b=!1,$=!1,k(),m()})};return k(),{getValue:()=>i.trim(),isCustomValue:()=>b||!!i.trim()&&!h(i.trim()),shouldSaveCustom:()=>b&&$,setState(d){d.boardState!==void 0&&(n=d.boardState),d.adapterName!==void 0&&(a=d.adapterName),d.includeTierOptions!==void 0&&(l=d.includeTierOptions),d.allowEmpty!==void 0&&(o=d.allowEmpty),d.value!==void 0&&(i=d.value,b=!1,$=!1),k(),A&&B()},destroy(){p(),e.innerHTML=""}}}function Ns(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),v=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),b=document.getElementById("beWorkflowWrap"),$=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),A=document.getElementById("beClearWorkflow"),H=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),F=document.getElementById("beRequireWalkthrough"),q=document.getElementById("bePreset"),j=document.getElementById("beParentTask"),J=document.getElementById("beModelMode"),_=document.getElementById("beTierShortcutHost"),g=document.getElementById("beModelCustomWrap"),h=document.getElementById("beAdapter"),T=document.getElementById("beModelSelectorHost"),p=document.getElementById("beModelHint"),S=document.getElementById("beTagMode"),E=document.getElementById("beTagPickerWrap"),U=document.getElementById("beTagPicker"),N=document.getElementById("bePublishDraftsWrap"),K=document.getElementById("bePublishDrafts"),O=document.getElementById("bePublishDraftsLabel"),B=document.getElementById("beChangeSummary"),m=document.getElementById("submitBatchEditBtn"),k=null,d=[],I="keep",M=null,P=new Set,X=null,V=[],Z=[],oe=0,ge=()=>{let Y=se();return Y.length>0&&Y.every(D=>!!D.workflowRunId)},z=async Y=>{let G=se().some(Ue=>Ue.executionMode==="Workflow"||!!Ue.workflowId),ce=u.value==="Workflow"||u.value===""&&G;b.classList.toggle("hidden",!ce);let ve=ge();if(u.disabled=ve,$.disabled=ve||A.checked,A.disabled=ve||u.value==="Workflow",u.value==="Workflow"&&(A.checked=!1),!ce){f.textContent="",H.classList.add("hidden"),H.innerHTML="";return}let he=++oe,Oe=Y!==void 0?Y||"":$.value;try{V=await Lt(e,k?.activeRepositoryId)}catch{V=[]}if(he!==oe)return;$.innerHTML=Ct(V,Oe,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),$.value=Oe;let Be=V.find(Ue=>Ue.canonicalRef===Oe);if(f.textContent=Be?[Be.description,Be.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!Oe||A.checked){Z=[],H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{Z=await At(e,Oe)}catch{Z=[]}he===oe&&(H.innerHTML=Ot(Z,{},ve,"be"),fe())},se=()=>d.filter(Y=>Y.status!=="Done"&&Y.status!=="Cancelled"),ne=(Y,D)=>{let G=Y?.closest(".field");G&&G.classList.toggle("is-batch-modified",D)},we=()=>{if(J.value=I,g.classList.toggle("hidden",I!=="custom"),ne(J,I!=="keep"),k){let D=Xe(k),G=k.config?.defaultModel||"pro";I==="keep"?p.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":I==="default"?p.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${D} / ${G}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:I==="tier"&&M?p.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${M.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:p.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}rn(_,k,{adapterName:I==="custom"?h.value:"auto",model:I==="tier"?M||"":I==="custom"&&X?.getValue()||""},{onSelectTier:(D,G)=>{I="tier",M=D,G.isConfigured||y(`${D.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),we(),fe()},onOpenTierConfig:n?()=>n():void 0});let Y=_.querySelector(".tier-shortcut-bar");if(Y){let D=document.createElement("button");D.type="button",D.className=`btn btn-xs${I==="keep"?" btn-primary":""}`,D.textContent=I==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",D.onclick=()=>{I="keep",M=null,we(),fe()},Y.prepend(D);let G=document.createElement("button");G.type="button",G.className=`btn btn-xs${I==="default"?" btn-primary":""}`,G.textContent=I==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",G.onclick=()=>{I="default",M=null,we(),fe()},Y.appendChild(G)}},ye=(Y,D)=>{if(!k)return;let G=k.modelsByAdapter?.[Y]||[],ce=D||G[0]?.modelId||"";X?X.setState({boardState:k,adapterName:Y,value:ce}):X=gt(T,{transport:e,boardState:k,adapterName:Y,value:ce,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{fe()}})},pe=()=>{let Y=S.value;if(E.classList.toggle("hidden",!Y),ne(S,!!Y),!Y||!k)return;let D=St(k.snapshot.tags||[]);if(D.length===0){U.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}U.innerHTML=D.map(({tag:G,depth:ce})=>{let ve=P.has(G.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ce*14+4}px;">
          <input type="checkbox" value="${G.id}" ${ve} />
          <span class="color-dot" style="background:${s(G.color)};"></span>
          <span>${s(G.name)}</span>
        </label>
      `}).join(""),U.querySelectorAll('input[type="checkbox"]').forEach(G=>{G.onchange=()=>{let ce=Number(G.value);G.checked?P.add(ce):P.delete(ce),fe()}})},ie=()=>{let D={taskIds:se().map(he=>he.id)},G=[],ce=c.value.trim();if(ce!==""&&(D.priority=Number(ce),G.push(`\u4F18\u5148\u7EA7 \u2192 P${ce}`)),ne(c,ce!==""),u.value){D.executionMode=u.value;let he=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";G.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${he}`)}if(ne(u,!!u.value),A.checked&&!A.disabled)D.clearWorkflowId=!0,D.clearWorkflowInputs=!0,G.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A");else if($.value&&!b.classList.contains("hidden")&&(D.workflowId=$.value,G.push(`\u5DE5\u4F5C\u6D41 \u2192 ${$.value}`),!ge())){let he=Ut(mt(H));he&&(D.workflowInputs=he,G.push(`\u5DE5\u4F5C\u6D41\u53C2\u6570 (${Object.keys(he).length} \u9879)`))}if(ne($,!!($.value||A.checked)),x.value&&(D.autoMerge=x.value==="true",G.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${D.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),ne(x,!!x.value),F.value&&(D.requireWalkthrough=F.value==="true",G.push(`Walkthrough \u2192 ${D.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),ne(F,!!F.value),I==="default")D.useDefaultModel=!0,G.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(I==="tier"&&M)D.adapterName="auto",D.model=M,G.push(`\u6A21\u578B \u2192 ${M.toUpperCase()} \u6863\u4F4D`);else if(I==="custom"){let he=X?.getValue()?.trim()||"";h.value&&he&&(D.adapterName=h.value,D.model=he,G.push(`\u6A21\u578B \u2192 ${h.value} / ${he}`))}q.value&&(D.verifyPreset=q.value,G.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${q.value}`)),ne(q,!!q.value),j.value==="__clear__"?(D.clearParentTaskId=!0,G.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):j.value&&(D.parentTaskId=Number(j.value),G.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${j.value}`)),ne(j,!!j.value);let ve=S.value;return ve==="replace"?(D.tagIds=[...P],G.push(`\u6807\u7B7E\u8986\u76D6 (${P.size} \u9879)`)):ve==="add"&&P.size>0?(D.addTagIds=[...P],G.push(`\u8FFD\u52A0\u6807\u7B7E (+${P.size})`)):ve==="remove"&&P.size>0&&(D.removeTagIds=[...P],G.push(`\u79FB\u9664\u6807\u7B7E (-${P.size})`)),K.checked&&!N.classList.contains("hidden")&&(D.publishDrafts=!0,G.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:D,labels:G}},fe=()=>{let Y=se(),{labels:D}=ie();if(Y.length===0){B.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",m.disabled=!0;return}if(D.length===0){B.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${Y.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,m.disabled=!0;return}B.textContent=`\u5C06\u66F4\u65B0 ${Y.length} \u6761\u5DE5\u5355\u7684 ${D.length} \u9879\u6539\u52A8\uFF1A${D.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,m.disabled=!1};c.oninput=fe,u.onchange=()=>{z(),fe()},$.onchange=()=>{z($.value),fe()},A.onchange=()=>{z(),fe()},H.oninput=fe,x.onchange=fe,F.onchange=fe,q.onchange=fe,j.onchange=fe,K.onchange=fe,J.onchange=()=>{let Y=J.value;if(I=Y,Y==="tier"&&!M?M="pro":Y!=="tier"&&(M=null),Y==="custom"&&k){let D=h.value||Xe(k),G=k.modelsByAdapter?.[D]||[];ye(D,X?.getValue()||G[0]?.modelId||k.config?.defaultModel||"pro")}we(),fe()},h.onchange=()=>{let Y=h.value,D=X?.getValue()||"",G=k?.modelsByAdapter?.[Y]||[],ce=G.some(ve=>ve.modelId.toLowerCase()===D.toLowerCase());ye(Y,ce?D:G[0]?.modelId||D),fe()},S.onchange=()=>{pe(),fe()};let W=(Y,D)=>{k=Y,d=[...D],I="keep",M=null,P=new Set;let G=se(),ce=d.length-G.length,ve=G.filter(me=>me.status==="Draft").length,he=G.filter(me=>!!me.workflowRunId).length;i.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${d.length} \u6761\uFF09`;let Oe=d.slice(0,12).map(me=>`#${me.id}`).join("\u3001");o.textContent=`${Oe}${d.length>12?` \u7B49\u5171 ${d.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Be=[];ce>0&&Be.push(`\u5305\u542B ${ce} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${G.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),he>0&&Be.push(`\u5176\u4E2D ${he} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Be.length>0?(r.textContent=`\u63D0\u793A\uFF1A${Be.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),l.reset(),c.value="";let Ue=[...new Set(G.map(me=>me.priority))];Ue.length===1?v.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${Ue[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:Ue.length>1?v.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...Ue)} ~ P${Math.max(...Ue)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:v.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",$.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',$.value="",A.checked=!1,Z=[],x.value="",F.value="",h.innerHTML=Y.adapters.map(me=>`<option value="${s(me.name)}">${s(me.displayName||me.name)} (${me.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),h.value=Xe(Y);let et=[...new Set(["default",...Y.config.verifyPresets||[],"skip"])];q.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...et.map(me=>`<option value="${s(me)}">${me==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":me==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(me)}</option>`)].join(""),q.value="";let ft=new Set(d.map(me=>me.id)),kt=Y.snapshot.tasks.filter(me=>!me.isArchived&&!ft.has(me.id)&&me.status!=="Cancelled");j.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...kt.map(me=>`<option value="${me.id}">#${me.id} [${s(tt[me.status]||me.status)}] ${s(me.title)}</option>`)].join(""),j.value="",S.value="",E.classList.add("hidden"),ve>0?(N.classList.remove("hidden"),K.checked=!1,O.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${ve} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(N.classList.add("hidden"),K.checked=!1),we(),z(""),fe(),Ee("batchEditModal")},Q=()=>{X?.destroy(),X=null,d=[],xe("batchEditModal")};return Ae({id:"batchEditModal",onClose:Q}),document.getElementById("closeBatchEditModalBtn").onclick=Q,document.getElementById("cancelBatchEditBtn").onclick=Q,l.addEventListener("submit",Y=>{Y.preventDefault(),(async()=>{try{let{payload:D,labels:G}=ie();if(D.taskIds.length===0){y("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(G.length===0){y("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(I==="custom"){let ve=!!X?.isCustomValue(),he=!!X?.shouldSaveCustom();ve&&he&&D.adapterName&&D.model&&await e.saveModel(D.adapterName,D.model,D.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}m.disabled=!0,m.textContent="\u6B63\u5728\u5E94\u7528...";let ce=await e.batchUpdateTasks(D);if(ce.failedTasks&&ce.failedTasks.length>0){let ve=ce.failedTasks[0];y(`${ce.message}\uFF08\u4F8B\u5982 #${ve.taskId}\uFF1A${ve.error}\uFF09`)}else y(ce.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${ce.updatedCount} \u6761\u5DE5\u5355`);Q(),await t(ce.updatedCount>0)}catch(D){y(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${D.message}`)}finally{m.disabled=!1,m.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:W,refresh:Y=>{k=Y,a.classList.contains("hidden")||(X?.setState({boardState:Y}),we())},close:Q}}function Os(e,t){return t.priority-e.priority||e.id-t.id}function Us(e,t){if(e.length<=1)return{nodes:e.map(h=>({task:h,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(h.dependencyIds||[]).filter(T=>T!==h.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(h=>h.id)),a=new Map(e.map(h=>[h.id,h])),i=new Map,o=new Map,r=new Map,l=new Map,c=new Map;for(let h of e)i.set(h.id,[]),o.set(h.id,[]),r.set(h.id,[]),l.set(h.id,0),c.set(h.id,[]);let v=new Map,u=(h,T)=>{let p=v.get(h);if(p)return p;if(T.has(h))return new Set;T.add(h);let S=new Set,E=t?.get(h);if(E)for(let U of E.dependencyIds||[])if(n.has(U))S.add(U);else for(let N of u(U,T))S.add(N);return T.delete(h),v.set(h,S),S},b=!1;for(let h of e){let T=new Set,p=i.get(h.id),S=o.get(h.id),E=r.get(h.id);for(let U of h.dependencyIds||[])if(U!==h.id){if(n.has(U))p.includes(U)||p.push(U),T.add(U);else if(E.includes(U)||E.push(U),t){let N=u(U,new Set);for(let K of N)K!==h.id&&!p.includes(K)&&!S.includes(K)&&(S.push(K),T.add(K))}}for(let U of T)b=!0,c.get(U).push(h.id),l.set(h.id,(l.get(h.id)||0)+1)}let $=new Map,f=[];for(let h of e)$.set(h.id,0),(l.get(h.id)||0)===0&&f.push(h);let A=()=>{f.sort((h,T)=>($.get(h.id)||0)-($.get(T.id)||0)||Os(h,T))};A();let H=[];for(;f.length>0;){let h=f.shift();H.push(h.id);let T=$.get(h.id)||0,p=!1;for(let S of c.get(h.id)||[]){let E=Math.max($.get(S)||0,T+1);$.set(S,E);let U=(l.get(S)||0)-1;l.set(S,U),U===0&&(f.push(a.get(S)),p=!0)}p&&A()}let x=new Set(H),F=H.reduce((h,T)=>Math.max(h,$.get(T)||0),0),q=e.filter(h=>!x.has(h.id)),j=q.length>0;j&&q.sort((h,T)=>(l.get(h.id)||0)-(l.get(T.id)||0)||Os(h,T));let J=[];for(let h of H)J.push({task:a.get(h),waveIndex:$.get(h)||0,inSiblingDeps:i.get(h)||[],indirectSiblingDeps:o.get(h)||[],externalDeps:r.get(h)||[],inCycle:!1});let _=H.length>0?F+1:0;for(let h of q)J.push({task:h,waveIndex:_,inSiblingDeps:i.get(h.id)||[],indirectSiblingDeps:o.get(h.id)||[],externalDeps:r.get(h.id)||[],inCycle:!0});let g=J.length>0?Math.max(...J.map(h=>h.waveIndex))+1:0;return{nodes:J,waveCount:g,hasInternalDeps:b,hasCycle:j}}var go=25*1024*1024;function wn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Vs(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function qs(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ho(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function ho(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function ln(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(qs(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(qs(a))}return t}function vo(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function $n(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){y(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){y(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>go){y(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(l),o++}return a}function ps(e,t,n){if(!e||e.length===0)return"";let a=e.filter(v=>v.isImage),i=e.filter(v=>!v.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(v=>{let u=t.getCachedAttachmentPreviewUrl(v),b=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(v.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(v.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(v.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(v.id)}" ${b} alt="${s(v.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(v.fileName)} (${wn(v.sizeBytes)})">${s(v.fileName)}</span>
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
            <span class="att-file-icon">${Vs(v)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(v.fileName)}">${s(v.fileName)}</span>
              <span class="att-size">${wn(v.sizeBytes)} \xB7 ${s(v.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(v.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(v.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(v.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${c}</div>`}function Fn(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Vs(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${wn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${wn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function yo(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(c=>{i.src=c,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=i.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function dn(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));yo(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attPreview||"");l&&(l.isImage?Tn(l,n):n.downloadAttachment(l).catch(c=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attCopyPath||"");l&&ut(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(c=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attDelete||"");l&&Promise.resolve(a.onDelete(l)).catch(c=>y(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let l=i.get(o.dataset.attRemovePending||"");l&&Promise.resolve(a.onRemovePending(l)).catch(c=>y(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var js=!1;function Tn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),v=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${wn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?i.src=u:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then($=>{i.src=$}).catch($=>{y(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${$.message}`)}));let b=()=>{xe("imageLightbox")};js||(js=!0,Ae({id:"imageLightbox",onClose:b})),v&&(v.onclick=b),l&&(l.onclick=()=>ut(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch($=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${$.message}`))}),Ee("imageLightbox")}function qt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=vo(a.dataTransfer);i.length>0&&t(i)}}function Nn(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function On(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),c=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",v=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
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
  `}function _s(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function zs(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ks(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Gs(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,l=t.find(v=>v.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let v=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,v/l));return{pct:Math.min(97,Math.max(5,Math.round(i+o*u))),basePct:i,spanPct:o,currentStepEstMs:l}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:i,spanPct:o,currentStepEstMs:l}}function Sn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return nt(Math.max(0,(a-n)/1e3))}function bo(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${qe(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${qe(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function Un(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,b)=>`<span class="merge-stage-seg ${b+1<i?"is-done":b+1===i?"is-active":""}"></span>`).join(""),r=Sn(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",v=n&&n.status==="Running"?Mn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(l)}">${s(r)}${s(l)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${v}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${qe(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Mn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Ks(e);if(e.status==="Running"){let o=Gs(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),c=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,b=e.startedAtUtc||"",$=e.estimatedTotalMs||0,f=Sn(b),A=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"",H=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(i)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(b)}"
            data-live-est-ms="${$>0?$:""}">${s(f)}${s(A)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${H}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||b)}"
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
    `:""}function Qs(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=Sn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${qe(e.estimatedRemainingMs)}`:"";return`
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
  `}function Js(e){if(!e)return"";let t=Ks(e),n=Gs(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=Sn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,v=c?`
      <div class="test-step-list">
        ${c.map(b=>{let $=b.status==="Succeeded"?"is-pass":b.status==="Running"?"is-run":b.status==="Failed"?"is-fail":"is-pending",f=b.status==="Succeeded"?"\u2713":b.status==="Running"?"\u27F3":b.status==="Failed"?"\u2715":"\u25CB",A="";if(b.actualDurationMs)A=`${(b.actualDurationMs/1e3).toFixed(1)}s${b.exitCode!==null&&b.exitCode!==void 0&&b.exitCode!==0?` \xB7 exit=${b.exitCode}`:""}`;else if(b.status==="Running"){let H=b.estimatedDurationMs?` / \u9884\u8BA1 ~${qe(b.estimatedDurationMs)}`:"";A=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(H)}">\u8FDB\u884C\u4E2D${s(H)}</span>`}else b.estimatedDurationMs?A=`\u9884\u8BA1 ~${qe(b.estimatedDurationMs)}`:A=b.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${$}" title="${s(b.command)}">
              <span>${f} [${b.index}] <strong>${s(b.shortLabel)}</strong> <span class="text-faint mono">${s(b.command)}</span></span>
              <span class="test-progress-meta">${A}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((b,$)=>`
            <div class="test-step-item ${b.succeeded?"is-pass":"is-fail"}">
              <span>${b.succeeded?"\u2713":"\u2715"} [${$+1}] ${s(b.command)}</span>
              <span class="test-progress-meta">exit=${b.exitCode} \xB7 ${(b.durationMs/1e3).toFixed(1)}s</span>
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
  `}var cn=null,Zs=new Map,jn=new Set,xn=new Map,Ht=0,Mt=new Map,Vn=new Map,ms=new Map,jt=new Map,Vt=new Map,Rt=new Set,qn=new Map,fs=new Map;function Gt(e,t){return`${e}:${t?.run.currentExecutionId||t?.run.currentStepId||""}`}function In(e){let t=`${e}:`;for(let a of[...jt.keys()])(a===e||a.startsWith(t))&&jt.delete(a);for(let a of[...Vt.keys()])(a===e||a.startsWith(t))&&Vt.delete(a);let n=Mt.get(e);n&&n.pendingApproval&&Mt.set(e,{...n,pendingApproval:null})}function Xs(){cn=null,Ht=0}function ea(){if(cn===null)return!1;if(Ht>0)return!0;let e=xn.get(cn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ta(e,t,n,a){let{detail:i,sessionOpenHint:o}=e,r=i.task,l=document.getElementById("detailBody"),c=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",v=document.getElementById("detailId");v.textContent=`#${r.id}`,v.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||c?"task-key-warn":""}`,v.onclick=()=>ut(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let u=document.getElementById("detailStatus");if(u.textContent=Hn(r.status,r.waitKind),u.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(cn===r.id&&!!l.querySelector("#detailSlotTop"))){cn=r.id,l.innerHTML=`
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
    `;let x=Zs.get(r.id);if(x){let F=document.getElementById("commitInspectArea");F&&(F.innerHTML=na(x))}$o(r.id,t,n)}let $=l.scrollTop,f=document.getElementById("detailMsgList"),A=f.scrollTop;gs(e,t,n,a,o),l.scrollTop=$,f.scrollTop=A,document.getElementById("detailDrawer").classList.contains("hidden")&&Ee("detailDrawer")}function gs(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:l,collabWaiterConnected:c,mergeWaiterConnected:v,pendingMergeRetry:u,isStaleSession:b,sessionActivity:$}=e,f=o.task,A=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),H=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",x=f.workflowRunId?Mt.get(f.workflowRunId):void 0,q=(x?.executions?.find(R=>R.stepId===x.run.currentStepId)||x?.executions?.[x.executions.length-1])?.stepKind,j=A&&(x?.run.status==="WaitingVerify"||$?.kind==="WaitingTest"||q==="Verify"),J=A&&(H||j||x?.run.status==="WaitingApproval"||q==="Deliver"||q==="Approval"||f.status==="Running"&&!f.sessionId),_=J?void 0:r,g=J?!1:b,h=J&&$&&($.kind==="SuspectedStale"||$.kind==="SessionNotFound")?void 0:$,T=[];if(["Done","Cancelled"].includes(f.status)||T.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),f.status==="Draft"&&T.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),f.status==="Queued"){let R=(o.prerequisites||[]).filter(st=>st.status!=="Done"&&st.status!=="Cancelled"),Ye=R.length>0,wt=Ye?`\u524D\u7F6E\u4F9D\u8D56 ${R.map(st=>`#${st.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";T.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Ye?"disabled":""} title="${s(wt)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}f.status==="Waiting"&&!H&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!A&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&T.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!A&&f.status==="PlanReady"&&T.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!A&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&T.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!A&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&T.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let p=!J&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,S=_==="NotFound";if(!J&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(g||p||S)&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),f.status==="Failed"||f.status==="Cancelled")if(A&&f.workflowRunId){let R=fs.get(f.id)||"ResumeFailedStep";T.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${R==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${R==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else T.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');A&&!["Done","Cancelled"].includes(f.status)&&T.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),T.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),T.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let U=(o.subtasks?.length||0)>0;f.isArchived?(T.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),U&&T.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${o.subtasks.length})</button>`)):(T.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),U&&T.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${o.subtasks.length})</button>`));let N=[];f.isArchived&&N.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${De(f.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&N.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let K=a.schedules.filter(R=>R.hasOverlapWarning&&R.lastTaskId===f.id);for(let R of K)N.push(`<div class="banner banner-err">\u26A0 ${s(R.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${R.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);p?N.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):S?N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):g&&N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&N.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let O=a.activeMerge&&a.activeMerge.taskId===f.id?a.activeMerge:null,B=f.status==="MergeQueued"||O?Qs(O,a.mergeQueueEntry):"",m=Js(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${T.join("")}</div>
    ${N.join("")}
    ${B}
    ${m}
  `,_n(e,t,n,a,i),Po(e,t,n,a,i);let k=o.tags?.length?o.tags.map(R=>`<span class="tag tag-custom" style="border-color:${s(R.color)};color:${s(R.color)};">${s(R.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',d=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(tt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',I=f.status==="Waiting"?H?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(f.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(R=>`#${R}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(f.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(Dn(f.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${f.waitReason?`<br/>\u539F\u56E0\uFF1A${s(f.waitReason)}`:""}
          </div>
        `:"",M=f.scheduledTaskId?a.schedules.find(R=>R.id===f.scheduledTaskId):null,P=f.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(M?`${M.name} (#${M.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(f.scheduledIssueKey)}</span>`:""}
        ${Mo(M)}
      </div>
    `:"",X=f.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${v?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",V=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),Z=V.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${V.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${V.map(R=>`<code>${s(R)}</code>`).join("\u3001")}</div>`:"",oe=wo(o.stageSpans||[]),ge=o.attachments||[],z=o.workspaceFiles||[],se=o.storageDirPath||"",ne=["Done","Cancelled"].includes(f.status),we=!ne&&!f.isArchived,ye=f.walkthroughDocPath?z.find(R=>R.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):z.find(R=>R.role==="walkthrough"),pe=f.planDocPath?z.find(R=>R.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):z.find(R=>R.role==="plan"),ie=o.governance,fe=(o.subtasks||[]).some(R=>R.status!=="Cancelled"),W=ie?.parentAuditRoundCount??0,Q=ie?.latestParentAuditVerdict==="Passed"&&!ie?.parentAuditStale,C=ie?.latestParentAuditReportPath||null,D=fe&&!!(ie?.requireParentAuditRound||W>0)?`
      <div class="section">
        <div class="wt-banner-card ${Q?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Q?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${W} \u8F6E\uFF09`:W>0?ie?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${W} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${W} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(ie?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ie?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(ie.latestParentAuditorId)}${C?` \xB7 ${s(C)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${C?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!ne&&!f.isArchived&&!Q?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",G=f.requireWalkthrough||ye?`
      <div class="section">
        <div class="wt-banner-card ${ye?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ye?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ye?`${s(ye.relativePath)} \xB7 ${(ye.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(De(ye.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${ye?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${we?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${ye?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",ce=z.filter(R=>!R.isImage),ve=ce.length>0?`
      <div class="ws-file-list">
        ${ce.map(R=>{let Ye=R.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':R.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':R.isMarkdown?'<span class="tag">MD</span>':R.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',wt=R.sizeBytes<1024?`${R.sizeBytes} B`:`${(R.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(R.relativePath)}" data-ws-istext="${R.isText?"1":"0"}" title="${s(R.storagePath)}">
                ${Ye}
                <span class="ws-file-path">${s(R.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${wt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${R.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(R.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${R.isText&&we?`<button type="button" class="btn btn-xs" data-ws-edit="${s(R.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(R.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${we?`<button type="button" class="btn btn-xs" data-ws-delete="${s(R.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",he=ge.filter(R=>R.isImage),Oe=z.filter(R=>R.isImage&&!he.some(Ye=>Ye.id===R.attachmentId)),Be=ge.filter(R=>!R.isImage&&!z.some(Ye=>Ye.attachmentId===R.id)),Ue=[...he,...Be],et=Ue.length>0?ps(Ue,t,{canDelete:we}):"",ft=Oe.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Oe.map(R=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(R.relativePath)}" title="${s(R.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(R.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(R.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(R.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(R.relativePath)}">\u2B07</button>
              ${we?`<button type="button" class="btn btn-xs" data-ws-delete="${s(R.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",kt=Math.max(z.length,ge.length),me=kt===0?`<div class="text-muted" style="font-size:12px;">${we?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",Ce=f.contextRefs||[],Qe=f.excludedScopes||[],je=f.changedFiles||[],Fe=o.parentContext,it=!!Fe?.sharedContextDocRelativePath||Ce.length>0||Qe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Fe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Fe.parentTaskId}/${s(Fe.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Fe?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Fe.parentTaskId} / ${s(Fe.sharedContextDocRelativePath)}${Fe.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Fe.sharedContextTotalBytes/1024).toFixed(1)} KB${Fe.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${Ce.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${Ce.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ce.map(R=>s(R)).join(`
`)}</div>`:""}
          ${Qe.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${Qe.map(R=>`<span class="tag">${s(R)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",ue=je.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${je.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${je.map(R=>s(R)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${G}
    ${D}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(f.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${it}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${kt}\uFF09</h3>
        <div class="action-bar">
          ${pe?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${we?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${se?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(se)}">\u{1F4C1} ${s(se)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${ve}
      <div id="detailTaskAttGallery">${et}</div>
      ${ft}
      ${me}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${k}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${d}</div>
        ${P}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${f.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":f.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":f.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(Bt(f.workflowId)||f.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${f.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${f.priority} \xB7 ${f.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(f.adapterName)} / <strong>${s(f.model)}</strong>${ko(f.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(f.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${f.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${X}
        ${I}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(f.sessionTitle||"-")}${_?` [${s(_)}]`:""}${So(h)}<br/>
          ${h?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(De(h.lastUpdateTimeUtc))}</span><br/>`:""}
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
        ${ue}
        ${f.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(f.lastError)}</div>`:""}
      </div>
    </div>
    ${oe}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${o.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(o.messages||[]).some(R=>!R.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let te=document.getElementById("detailMsgList"),ke=[];te.innerHTML=(o.messages||[]).length>0?o.messages.map(R=>{let Ye=R.senderRole==="User"?"\u7528\u6237":R.fromTaskId?`\u5DE5\u5355 #${R.fromTaskId}`:R.senderRole,wt=R.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':R.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',st=R.attachments||[];st.length>0&&ke.push(...st);let w=st.length>0?`<div class="msg-attachments">${ps(st,t,{canDelete:!1,compact:!0})}</div>`:"",L=R.content?`<div class="msg-body">${s(R.content)}</div>`:st.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${R.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(Ye)}</strong> \xB7 <span class="tag">${s(Fs[R.kind]||R.kind)}</span> ${wt}</span>
              <span class="text-muted">${De(R.createdAtUtc)}</span>
            </div>
            ${L}
            ${w}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ke.length>0&&dn(te,ke,t);let Ie=new Map(a.allTasksById);for(let R of o.subtasks||[])Ie.set(R.id,R);let Ne=(o.subtasks||[]).filter(R=>!R.isArchived),He=(o.subtasks||[]).filter(R=>R.isArchived),Le=o.subtaskProgress||Nn(o.subtasks||[]),de=On(Le,"detail"),be=R=>{if(R.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let Ye=Us(R,Ie),wt=Ye.hasInternalDeps&&Ye.waveCount>1,st=new Map;for(let ee of Ye.nodes)st.set(ee.waveIndex,(st.get(ee.waveIndex)||0)+1);let w=-1,L=[];Ye.hasCycle&&L.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let ee of Ye.nodes){if(wt&&ee.waveIndex!==w){w=ee.waveIndex;let Te=st.get(ee.waveIndex)||1,Ke=ee.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${ee.waveIndex+1} \u6279${Te>1?` \xB7 \u53EF\u5E76\u884C \xD7${Te}`:""}`;L.push(`<div class="wave-group-head"><span class="wave-pill">${s(Ke)}</span></div>`)}let re=ee.task,Pe=[...ee.inSiblingDeps.map(Te=>Ys(Te,Ie,!1)),...ee.externalDeps.map(Te=>Ys(Te,Ie,!0))].join("");L.push(`
        <div class="subtask-row" data-jump-task="${re.id}">
          <span class="task-key task-key-sm">#${re.id}</span>
          <span class="status-badge st-${s(re.status)}">${s(tt[re.status]||re.status)}</span>
          <span style="flex:1;min-width:120px;">${s(re.title)}</span>
          ${Pe}
          ${re.mergedCommitHash?`<span class="tag tag-hash">${s(Et(re.mergedCommitHash))}</span>`:""}
          ${!re.mergedCommitHash&&re.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Et(re.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return L.join("")},Ve=jn.has(f.id),Se=He.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${He.length})</span>
        <span>${Ve?"\u25BE":"\u25B8"}</span>
      </button>
      ${Ve?`<div class="stack-sm">${be(He)}</div>`:""}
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
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Ne.length}${He.length>0?` \xB7 \u5DF2\u5F52\u6863 ${He.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${de}
      <div class="stack-sm">${be(Ne)}</div>
      ${Se}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${Je}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${zt}</div>
    </div>
  `;let Ln=f.status!=="Done"&&f.status!=="Cancelled",Xt=document.getElementById("detailSlotCancel");Ln&&!Xt.querySelector("#actCancel")?Xt.innerHTML=`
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
      <div class="event-time">${De(R.createdAtUtc)} \xB7 ${s(R.kind)}</div>
      <div>${s(R.message)}</div>
      ${R.detail?`<pre class="event-detail">${s(R.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${o.events.length} \u6761\uFF09</h3>
      <div>${It}</div>
    </div>
  `,To(f,i,t,n,e,a)}function ko(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function Ys(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${tt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function wo(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),c=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(c-l)/1e3)}}),a=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let c=l/a*100,v=sn[r.status]||"#64748b",u=`${tt[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${nt(l)}`;return`<div style="width:${c.toFixed(2)}%;background:${v};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${sn[r.status]||"#64748b"};margin-right:5px;"></i>${s(tt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${De(r.startedAtUtc)} \u2192 ${r.endedAtUtc?De(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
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
  `}function na(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${s(e.dirtyFiles.join(`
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
  `}function $o(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let H=document.getElementById("commitInspectArea");H.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let x=await t.inspectCommits(e);Zs.set(e,x),H.innerHTML=na(x)}catch(x){H.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),v=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),b=document.getElementById("msgAttFileInput"),$=()=>xn.get(e)||[],f=()=>{if(!r)return;let H=$();r.classList.toggle("hidden",H.length===0&&Ht===0);let x=Ht>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Ht} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Fn(H,t)+x,dn(r,H,t,{onRemovePending:async F=>{let q=$().filter(j=>j.id!==F.id);xn.set(e,q),f(),await t.deleteAttachment(F.id).catch(()=>{})}})},A=async H=>{if(H.length!==0){Ht+=H.length,f();try{let x=$(),F=await $n(H,t,{maxCount:10,currentCount:x.length});F.length>0&&(xn.set(e,[...x,...F]),y(`\u5DF2\u9644\u52A0 ${F.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(x){y(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${x.message}`)}finally{Ht=Math.max(0,Ht-H.length),f()}}};f(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let H=u.files?Array.from(u.files):[];H.length>0&&A(H)}),v&&b&&(v.onclick=()=>{b.value="",b.click()},b.onchange=()=>{let H=b.files?Array.from(b.files):[];H.length>0&&A(H)}),o&&qt(o,H=>{A(H)}),l&&l.addEventListener("paste",H=>{let x=ln(H.clipboardData);x.length>0&&(H.preventDefault(),A(x))}),i&&(i.onsubmit=H=>{H.preventDefault(),(async()=>{try{if(Ht>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let x=document.getElementById("msgKind").value,F=document.getElementById("msgContent"),q=F.value.trim(),j=$();if(!q&&j.length===0){y("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,q,x,j.map(J=>J.id)),F.value="",xn.delete(e),f(),y(j.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${j.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(x){y(`\u53D1\u9001\u5931\u8D25\uFF1A${x.message}`)}})()})}function To(e,t,n,a,i,o){let r=(B,m)=>{let k=document.getElementById(B);k&&(k.onclick=()=>{m().catch(d=>y(d.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),v=document.getElementById("detailTaskAttGallery"),u=i.detail.attachments||[];v&&u.length>0&&dn(v,u,n,{onDelete:async B=>{await n.deleteAttachment(B.id),y(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${B.fileName}`),await a.onRefresh()}});let $=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=i.detail.workspaceFiles||[],A=e.walkthroughDocPath?f.find(B=>B.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(B=>B.role==="walkthrough"),H=e.planDocPath?f.find(B=>B.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(B=>B.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(B=>{B.onclick=()=>{let m=B.dataset.openTestLog;m&&a.onOpenTestLogFile(m)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let F=async()=>{let B=await n.openTaskStorageFolder(e.id);y(B.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};r("actOpenStorageDir",F),r("detailOpenStorageDirBtn",F);let q=document.getElementById("detailCopyStorageDirBtn");q&&i.detail.storageDirPath&&(q.onclick=()=>ut(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let j=document.getElementById("detailReadWalkthroughBtn");j&&A&&(j.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let J=document.getElementById("detailEditWalkthroughBtn");J&&(J.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let _=i.detail.governance?.latestParentAuditReportPath||null,g=document.getElementById("detailReadParentAuditBtn");g&&_&&(g.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:_,mode:"preview",readOnly:!0}));let h=document.getElementById("detailApproveParentAuditBtn");h&&(h.onclick=()=>{(async()=>{if(await _e(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7","\u786E\u8BA4\u901A\u8FC7")){h.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),y(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(m){y(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${m.message}`),h.disabled=!1}}})()});let T=document.getElementById("detailReadPlanBtn");T&&H&&(T.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:H.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let p=document.getElementById("detailReadParentContextBtn"),S=i.detail.parentContext;p&&S?.sharedContextDocRelativePath&&(p.onclick=()=>a.onOpenDocument({taskId:S.parentTaskId,taskTitle:S.parentTitle,relativePath:S.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let E=document.getElementById("detailNewDocBtn");if(E&&(E.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsOpen||"",k=B.dataset.wsIstext==="1";m&&(k?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:m,mode:"preview",readOnly:!$,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,m).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsPreview||"";m&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:m,mode:"preview",readOnly:!$,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsEdit||"";m&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:m,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsOpenImg||"",k=f.find(d=>d.relativePath===m);!m||!k||n.getTaskFileUrl(e.id,m,k.mimeType).then(d=>{let I={id:k.attachmentId||`file:${e.id}:${m}`,taskId:e.id,ownerKind:"Task",fileName:k.fileName,mimeType:k.mimeType,sizeBytes:k.sizeBytes,isImage:!0,storagePath:k.storagePath,relativePath:k.relativePath,createdAtUtc:k.updatedAtUtc,downloadUrl:d};Tn(I,n,d)}).catch(d=>y(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${d.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsDownload||"";m&&n.downloadTaskFile(e.id,m).catch(k=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${k.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(B=>{B.onclick=()=>{let m=B.dataset.wsDelete||"";m&&n.deleteTaskFile(e.id,m).then(()=>(y(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${m}`),a.onRefresh())).catch(k=>y(`\u5220\u9664\u5931\u8D25\uFF1A${k.message}`))}})),$&&c){let B=async M=>{if(M.length!==0)try{let P=await $n(M,n,{taskId:e.id,maxCount:50,currentCount:u.length});P.length>0&&(y(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${P.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(P){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${P.message}`)}};qt(c,M=>{B(M)});let m=document.getElementById("detailAddImgBtn"),k=document.getElementById("detailAddFileBtn"),d=document.getElementById("detailAttImgInput"),I=document.getElementById("detailAttFileInput");m&&d&&(m.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let M=d.files?Array.from(d.files):[];M.length>0&&B(M)}),k&&I&&(k.onclick=()=>{I.value="",I.click()},I.onchange=()=>{let M=I.files?Array.from(I.files):[];M.length>0&&B(M)})}let U=document.getElementById("actCreateSub");U&&(U.onclick=()=>a.onCreateSubtask(e.id));let N=document.getElementById("copySessionBtn");N&&(N.onclick=()=>ut(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let K=document.getElementById("toggleArchivedSubsBtn");K&&(K.onclick=()=>{jn.has(e.id)?jn.delete(e.id):jn.add(e.id),gs(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(B=>{B.onclick=()=>a.onSelectTask(Number(B.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(B=>{B.onclick=m=>{m.stopPropagation(),a.onSelectTask(Number(B.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let O=document.getElementById("wfRetryMode");O&&(O.onchange=()=>{fs.set(e.id,O.value)}),r("actRetry",async()=>{let B=O?.value||fs.get(e.id);await n.retryTask(e.id,B),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${B?` (${B})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await _e(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5F53\u524D\u5DE5\u5355\u5417\uFF1F\u4EC5\u4E2D\u6B62\u5F53\u524D\u5DE5\u5355\u53CA\u5176\u8FD0\u884C\u5B9E\u4F8B\uFF0C\u4E0B\u6E38\u4F9D\u8D56\u5DE5\u5355\u5C06\u4FDD\u6301\u963B\u585E\uFF08\u4E0D\u4F1A\u8FDE\u5E26\u53D6\u6D88\uFF09\uFF0C\u5E76\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\u3002`,"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u4E2D\u6B62",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),y(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500\uFF08\u4E0B\u6E38\u4F9D\u8D56\u4FDD\u6301\u963B\u585E\uFF09`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),r("actArchive",async()=>{let B=await n.archiveTask(e.id,!0,!1);y(B.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let B=await n.archiveTask(e.id,!0,!0);y(B.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let B=await n.archiveTask(e.id,!1,!1);y(B.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let B=await n.archiveTask(e.id,!1,!0);y(B.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),r("actCancel",async()=>{let B=document.getElementById("cancelPolicy").value,m=document.getElementById("cancelCleanWt").checked,k=await n.cancelTask(e.id,B,m),d=Array.isArray(k?.cancelled)?k.cancelled.length:Array.isArray(k?.cancelledIds)?k.cancelledIds.length:1;y(d>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${d-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function So(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Mo(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=vn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${De(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function sa(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function xo(e,t,n){let a=n?.preview,i=t?.executions||[],o=new Map;for(let u of i)o.set(u.stepId,u);let r=[];if(a?.nodes?.length)for(let u of a.nodes)r.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let b of i)u.has(b.stepId)||(u.add(b.stepId),r.push({id:b.stepId,label:b.stepId,kind:b.stepKind}));t?.run.currentStepId&&!u.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let l=t?.run.currentStepId||"",c=t?.run.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((u,b)=>{let $=o.get(u.id),f=l===u.id,A=$?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?A="WaitingApproval":f&&(c==="Running"||c==="WaitingVerify"||e.status==="Running")&&(!$||$.status==="Pending"||$.status==="Running")&&(A="Running");let H=sa(A),x=$&&($.globalAttempt>1||$.loopIteration>0)?`<span class="wf-step-iter">#${$.globalAttempt}${$.loopIteration>0?`/L${$.loopIteration}`:""}</span>`:"";return`
      ${b>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${H.cls}${f?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${H.label}`)}">
        <span class="wf-step-icon">${H.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${x}
      </div>
    `}).join("")}</div>`}function Io(e,t){if(!e)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=t?.preview?.loopBoundaries||[],i=e.executions||[],o=n.map(([l,c])=>{let v=a.find(b=>b.subflowDomainId===l||b.stepId===l),u=v?` / ${v.maxIterations} (\u8D85\u9650\u2192${v.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(l)}">\u{1F501} ${s(l)}: ${c}${s(u)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(l=>{let c=sa(l.status),v=l.transitionEdgeKind?`\u8FB9:${l.transitionEdgeKind}`:"",u=l.verdict?`\u7ED3\u8BBA:${l.verdict}`:"",b=l.nextStepId?`\u2192 ${l.nextStepId}`:"",$=l.loopIteration>0?`\u5FAA\u73AF#${l.loopIteration}`:`\u7B2C${l.globalAttempt}\u6B21`,f=l.error||l.summary||"",A=l.endedAtUtc?nt(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(l.stepId)}</span>
        <span class="tag">${s(l.stepKind)}</span>
        <span class="tag">${s($)}</span>
        ${v?`<span class="tag tag-plan">${s(v)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        ${b?`<span class="tag">${s(b)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(A)}</span>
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
  `}function _n(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=r.workflowRunId||"",v=c?Mt.get(c):void 0,u=r.workflowId?ms.get(r.workflowId):void 0,b=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",$=c?Gt(c,v):"",A=($?jt.get($):void 0)||v?.pendingApproval||null,H=$?Vt.get($):void 0,x=v?.maxTotalSteps||u?.preview?.maxTotalSteps||50,F=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:c,runStatus:v?.run.status,currentStepId:v?.run.currentStepId,currentExecutionId:v?.run.currentExecutionId,totalSteps:v?.run.totalStepsExecuted,maxSteps:x,execLen:v?.executions?.length||0,lastExec:v?.executions?.[v.executions.length-1]?.status,lastExecUpdated:v?.executions?.[v.executions.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:A?.stepId,approvalNonce:A?.approvalNonce||"",requireNoteOnReject:!!A?.requireNoteOnReject,approvalErr:H});if(o.dataset.wfSig===F)return;let q=document.getElementById("wfApprovalNote");q&&c&&qn.set(c,q.value),o.dataset.wfSig=F;let j="";if(b&&c){let g=A?.approvalNonce||"",h=A?.prompt||r.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",T=qn.get(c)||"";j=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(A?.stepId||v?.run.currentStepId||"approval")}</span>
            ${A?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(h)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${A?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u610F\u89C1\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E\uFF09...":"\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09..."}">${s(T)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${g?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":H?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(H)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${g?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${g?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${g?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let J=v?.run.totalStepsExecuted??0,_=v?.run.status||(r.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${j}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(r.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(_)}</strong>
          \xB7 \u6B65\u6570 ${J}/${x}
          ${v?.run.currentStepId?` \xB7 \u5F53\u524D <code>${s(v.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${xo(r,v,u)}
      ${Io(v,u)}
    </div>
  `,b&&c){let g=document.getElementById("wfApprovalNote");g&&(g.oninput=()=>{qn.set(c,g.value)});let h=()=>{In(c);let U=Gt(c,Mt.get(c));t.getWorkflowApproval(c).then(N=>{jt.set(U,N),Vt.delete(U),_n(e,t,n,a,i)}).catch(N=>{Vt.set(U,N.message),_n(e,t,n,a,i)})},T=document.getElementById("actWfRefreshApproval");T&&(T.onclick=h);let p=async U=>{let N=Mt.get(c),K=Gt(c,N),O=jt.get(K)||N?.pendingApproval,B=O?.approvalNonce;if(!B){y("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let m=document.getElementById("wfApprovalNote"),k=m?.value.trim()||void 0;if(!U&&O?.requireNoteOnReject&&!k){y("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),m?.focus();return}let d=document.getElementById("actWfApprove"),I=document.getElementById("actWfReject");d&&(d.disabled=!0),I&&(I.disabled=!0);try{await t.resolveWorkflowApproval(c,{approved:U,approvalNonce:B,note:k}),qn.delete(c),In(c),Vn.delete(c),y(U?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(M){y(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${M.message}`),In(c),Vn.delete(c),h(),d&&(d.disabled=!1),I&&(I.disabled=!1)}},S=document.getElementById("actWfApprove");S&&(S.onclick=()=>{p(!0)});let E=document.getElementById("actWfReject");E&&(E.onclick=()=>{p(!1)})}}async function Po(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let l=[];if(o.workflowId&&!ms.has(o.workflowId)){let u=`preview:${o.workflowId}`;Rt.has(u)||(Rt.add(u),l.push(t.validateWorkflow(o.workflowId).then(b=>(ms.set(o.workflowId,b),!0)).catch(()=>!1).finally(()=>{Rt.delete(u)})))}let c=!1;if(o.workflowRunId){let u=o.workflowRunId,b=Mt.get(u),$=Vn.get(u)||0,f=["Done","Cancelled"].includes(o.status);if(!b||!f&&Date.now()-$>3e3){let x=`run:${u}`;Rt.has(x)||(Rt.add(x),Vn.set(u,Date.now()),l.push(t.getWorkflowRun(u).then(F=>{if(Mt.set(u,F),F.run.status!=="WaitingApproval"&&!F.run.waitingApproval)In(u);else if(F.pendingApproval?.approvalNonce){let q=Gt(u,F);jt.set(q,F.pendingApproval),Vt.delete(q)}return c=!0,!0}).catch(()=>!1).finally(()=>{Rt.delete(x)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let x=Mt.get(u),F=Gt(u,x),q=!!(x?.pendingApproval?.approvalNonce||jt.get(F)?.approvalNonce),j=`approval:${F}`;!q&&!Rt.has(j)&&(Rt.add(j),l.push(t.getWorkflowApproval(u).then(J=>{let _=Gt(u,Mt.get(u));return jt.set(_,J),Vt.delete(_),!0}).catch(J=>{let _=Gt(u,Mt.get(u));return Vt.set(_,J.message),!0}).finally(()=>{Rt.delete(j)})))}else In(u)}if(l.length===0)return;let v=await Promise.all(l);cn===o.id&&v.some(Boolean)&&(c?gs(e,t,n,a,i):_n(e,t,n,a,i))}function aa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let l of o)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function oa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Qt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let l=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${l}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let v=i.length,u=aa(t,l),b=s(r||""),$=c?` title="${s(c)}"`:"";return u?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${b}"${$} loading="lazy" />${b?`<span class="md-img-caption">${b}</span>`:""}</span>`):oa(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(l)}" alt="${b}"${$} loading="lazy" />${b?`<span class="md-img-caption">${b}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${b||s(l)}]</span>`),`\0MEDIA${v}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,l,c)=>{let v=i.length,u=s(r),b=c?` title="${s(c)}"`:"",$=aa(t,l);return $?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s($)}"${b}>${u}</a>`):oa(l)?i.push(`<a href="${s(l)}" target="_blank" rel="noopener noreferrer"${b}>${u}</a>`):l.startsWith("#")?i.push(`<a href="${s(l)}"${b}>${u}</a>`):i.push(`<span class="md-file-ref"${b}>${u} <span class="text-faint mono">(${s(l)})</span></span>`),`\0MEDIA${v}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function hs(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ra(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=hs(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function zn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let u=l[1],b=l[2]||"",$=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)$.push(a[o]),o++;o<a.length&&o++;let f=b?`<div class="md-code-head"><span>${s(b)}</span></div>`:"";i.push(`<div class="md-code-block">${f}<pre><code>${s($.join(`
`))}</code></pre></div>`);continue}let c=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;i.push(`<h${u}>${Qt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let b=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(b){let $=b[1].toUpperCase(),f={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},A=[b[2],...u.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${$.toLowerCase()}"><div class="md-alert-title">${f[$]||$}</div><div class="md-alert-body">${zn(A,t)}</div></div>`)}else i.push(`<blockquote>${zn(u.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&ra(a[o+1])){let u=hs(r);o+=2;let b=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)b.push(hs(a[o])),o++;let $=u.map(A=>`<th>${Qt(A,n)}</th>`).join(""),f=b.map(A=>`<tr>${u.map((H,x)=>`<td>${Qt(A[x]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${$}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let b=a[o].replace(/^\s*[-*+]\s+/,""),$=b.match(/^\[( |x|X)\]\s+(.*)$/);if($){let f=$[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${Qt($[2],n)}</span></li>`)}else u.push(`<li>${Qt(b,n)}</li>`);o++}i.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let b=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${Qt(b,n)}</li>`),o++}i.push(`<ol>${u.join("")}</ol>`);continue}let v=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&ra(a[o+1]));)v.push(a[o]),o++;i.push(`<p>${v.map(u=>Qt(u,n)).join("<br/>")}</p>`)}return i.join(`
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
`;function la(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),v=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),b=document.getElementById("docMarkPlanCb"),$=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),A=document.getElementById("docPreviewPane"),H=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),F=document.getElementById("docSaveBtn"),q=document.getElementById("docCopyPathBtn"),j=document.getElementById("docDownloadBtn"),J=document.getElementById("closeDocViewerBtn"),_=0,g="",h=null,T="preview",p=!1,S=!1,E="",U="",N,K=()=>t.classList.contains("hidden")||p||T!=="edit"?!1:x.value!==U||i.value.trim()!==E,O=async(V,Z)=>{if(o)try{let ge=((await e.listTaskFiles(V)).files||[]).filter(z=>z.isText||z.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...ge.map(z=>`<option value="${s(z.relativePath)}">${s(z.relativePath)}</option>`)].join(""),Z&&ge.some(z=>z.relativePath.toLowerCase()===Z.toLowerCase())){let z=ge.find(se=>se.relativePath.toLowerCase()===Z.toLowerCase());o.value=z?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},B=(V,Z)=>{V.querySelectorAll("img[data-md-rel-img]").forEach(oe=>{let ge=oe.dataset.mdRelImg||"";ge&&e.getTaskFileUrl(Z,ge).then(z=>{oe.src=z,oe.style.cursor="zoom-in",oe.onclick=()=>{let se={id:`file:${Z}:${ge}`,ownerKind:"Task",fileName:ge.split("/").pop()||ge,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:ge,createdAtUtc:"",downloadUrl:z};Tn(se,e,z)}}).catch(()=>{oe.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${ge}]`})}),V.querySelectorAll("a[data-md-rel-link]").forEach(oe=>{oe.onclick=ge=>{ge.preventDefault();let z=oe.dataset.mdRelLink||"";if(!z)return;let se=z.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?P({taskId:Z,taskTitle:g,relativePath:z,mode:"preview",readOnly:p,onSaved:N}):e.downloadTaskFile(Z,z).catch(we=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${we.message}`))}})},m=()=>{let V=(i.value||h?.relativePath||"").trim(),Z=x.value;!V||/\.(md|markdown)$/i.test(V)?(A.innerHTML=Z.trim()?`<article class="md-body">${zn(Z,{currentRelativePath:V})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',B(A,_)):A.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(V)}</span></div><pre><code>${s(Z)}</code></pre></div>`},k=()=>{let V=!p;l.classList.toggle("hidden",!V),F.classList.toggle("hidden",!V||T!=="edit"),c.classList.toggle("hidden",!V||T!=="edit"),v.classList.toggle("hidden",!V||T!=="edit"),f.classList.toggle("hidden",!V||T!=="edit"),r.classList.toggle("active",T==="preview"),l.classList.toggle("active",T==="edit"),i.readOnly=!V||!S&&T==="preview",T==="preview"?(A.classList.remove("hidden"),H.classList.add("hidden"),m()):(A.classList.add("hidden"),H.classList.remove("hidden"),x.focus())},d=V=>{let Z=x.selectionStart??x.value.length,oe=x.selectionEnd??x.value.length,ge=x.value.slice(0,Z),z=x.value.slice(oe);x.value=`${ge}${V}${z}`;let se=Z+V.length;x.selectionStart=se,x.selectionEnd=se,x.focus()},I=async V=>{if(!_||p||V.length===0)return;let Z=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let oe of V)try{let ge=(oe.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),z=Z?`${Z}/assets/${ge}`:`assets/${ge}`,se=await e.uploadAttachment(oe,{taskId:_,relativePath:z,overwrite:!0}),ne=se.relativePath||z,we=Z&&ne.startsWith(`${Z}/`)?`./${ne.slice(Z.length+1)}`:`./${ne}`,ye=se.isImage?`
![${se.fileName}](${we})
`:`
[${se.fileName}](${we})
`;d(ye),y(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${ne}`)}catch(ge){y(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${ge.message}`)}},M=async()=>{let V=i.value.trim();if(!V){y("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}F.disabled=!0;try{let Z=await e.writeTaskTextFile(_,V,{content:x.value,markAsPlan:b.checked,markAsWalkthrough:$.checked});h=Z.file,S=!1,i.value=Z.file.relativePath,E=Z.file.relativePath,U=x.value,a.textContent=Z.file.storagePath,y(`\u5DF2\u4FDD\u5B58 ${Z.file.relativePath}`),O(_,Z.file.relativePath),N&&await N(),T="preview",k()}catch(Z){y(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${Z.message}`)}finally{F.disabled=!1}},P=async V=>{if(_=V.taskId,g=V.taskTitle,p=!!V.readOnly,N=V.onSaved,h=null,n.textContent=`\u5DE5\u5355 #${V.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${V.taskTitle}`,b.checked=!!V.defaultMarkAsPlan,$.checked=!!V.defaultMarkAsWalkthrough,O(V.taskId,V.relativePath),V.relativePath){i.value=V.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",A.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Ee("docViewerModal");try{let Z=await e.readTaskTextFile(V.taskId,V.relativePath);h=Z.file,S=!1,i.value=Z.file.relativePath,a.textContent=Z.file.storagePath,x.value=Z.content,E=Z.file.relativePath,U=Z.content,b.checked=V.defaultMarkAsPlan||Z.file.role==="plan",$.checked=V.defaultMarkAsWalkthrough||Z.file.role==="walkthrough",T=p?"preview":V.mode||"preview"}catch(Z){!p&&V.mode==="edit"?(S=!0,x.value=V.initialTemplate==="walkthrough"?Kn:V.initialTemplate==="plan"?ia:"",E=i.value.trim(),U=x.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",T="edit"):(A.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(Z.message)}</div>`,T="preview")}}else S=!0,i.value=V.initialTemplate==="walkthrough"?"walkthrough.md":V.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=V.initialTemplate==="walkthrough"?Kn:V.initialTemplate==="plan"?ia:`# \u6587\u6863\u6807\u9898

`,E=i.value.trim(),U=x.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",T=p?"preview":"edit",Ee("docViewerModal");k()},X=()=>{xe("docViewerModal")};return Ae({id:"docViewerModal",onClose:X,hasUnsavedChanges:K,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let V=o.value;if(!(!V||!_)){if(K()){y("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=h?.relativePath||"";return}P({taskId:_,taskTitle:g,relativePath:V,mode:"preview",readOnly:p,onSaved:N})}}),r.onclick=()=>{T="preview",k()},l.onclick=()=>{p||(T="edit",k())},c.onclick=()=>{x.value.trim()&&!x.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?d(`

${Kn}`):x.value.trim()||(x.value=Kn),$.checked=!0,i.value.trim()||(i.value="walkthrough.md")},v.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let V=u.files?Array.from(u.files):[];V.length>0&&I(V)},qt(x,V=>{I(V)}),x.addEventListener("paste",V=>{let Z=ln(V.clipboardData);Z.length>0&&(V.preventDefault(),I(Z))}),x.addEventListener("keydown",V=>{(V.ctrlKey||V.metaKey)&&V.key.toLowerCase()==="s"&&(V.preventDefault(),!p&&T==="edit"&&M())}),F.onclick=()=>{M()},q.onclick=()=>{let V=h?.storagePath||i.value.trim();V&&ut(V,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},j.onclick=()=>{let V=h?.relativePath||i.value.trim();!V||!_||e.downloadTaskFile(_,V).catch(Z=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${Z.message}`))},J.onclick=X,{openDocument:P,close:X}}var da=null;function ca(){da===null&&(da=window.setInterval(un,1e3))}function un(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let c=l/1e3,v=Math.max(0,c-i);i>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${nt(c)})${r}`):v>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u7EA6\u5269 ${nt(v)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${nt(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${o}${nt(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/a)),c=Math.min(97,Math.max(4,Math.round(i+o*l)));t.style.width=`${c}%`})}function ua(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),v=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),b=document.getElementById("logLiveMeta"),$=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),A=document.getElementById("logFileSelect"),H=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),F=document.getElementById("logCopyPathBtn"),q=document.getElementById("logFileMeta"),j=document.getElementById("logFileContent"),J=document.getElementById("closeLogViewerBtn"),_="live",g=null,h=[],T="",p=()=>{g!==null&&(window.clearInterval(g),g=null)},S=()=>{p(),!t.classList.contains("hidden")&&_==="live"&&v.checked&&(g=window.setInterval(()=>{N()},3e3))},E=d=>{_=d,n.classList.toggle("active",d==="live"),a.classList.toggle("active",d==="files"),i.classList.toggle("hidden",d!=="live"),o.classList.toggle("hidden",d!=="files"),S()},U=d=>{if(d.length===0){$.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let I=[...d].reverse();$.innerHTML=I.map(M=>{let P=(M.level||"Information").toLowerCase(),X=P==="error"||P==="critical"?"log-lvl-err":P==="warning"?"log-lvl-warn":P==="debug"||P==="trace"?"log-lvl-dbg":"log-lvl-inf",V=(M.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${X}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(De(M.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(M.level)}</span>
            <span class="mono text-muted" title="${s(M.category)}">${s(V)}</span>
            ${M.taskId?`<span class="tag tag-parent">#${M.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(M.message)}</div>
          ${M.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(M.exception)}</pre></details>`:""}
        </div>
      `}).join("")},N=async()=>{try{let d=l.value.trim().replace(/^#/,""),I=d&&/^\d+$/.test(d)?Number(d):void 0,M=await e.queryLogs({level:r.value||void 0,search:c.value.trim()||void 0,taskId:I,limit:300});b.textContent=`\u5171 ${M.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${M.logsDirectory}`,U(M.entries||[])}catch(d){b.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${d.message}`}},K=async(d,I)=>{try{let M=f.value||"all",P=await e.listLogFiles(M);if(h=P.files||[],h.length===0){A.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',q.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${P.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${P.testLogsDirectory}`,j.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(A.innerHTML=h.map(X=>{let V=(X.sizeBytes/1024).toFixed(1),Z=X.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",oe=`${X.kind}::${X.fileName}`;return`<option value="${s(oe)}">${s(Z)} ${s(X.fileName)} (${V} KB)</option>`}).join(""),d&&I){let X=`${d}::${I}`,V=h.find(Z=>`${Z.kind}::${Z.fileName}`.toLowerCase()===X.toLowerCase());V&&(A.value=`${V.kind}::${V.fileName}`)}await O()}catch(M){q.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${M.message}`}},O=async()=>{let d=A.value;if(!d||!d.includes("::"))return;let[I,M]=d.split("::"),P=Number(H.value)||400;j.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let X=await e.readLogFileTail(I==="test"?"test":"server",M,P);T=X.file.fullPath,q.textContent=`${X.file.fullPath} \xB7 \u5171 ${X.totalLines} \u884C${X.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${P} \u884C\uFF09`:""}`,j.textContent=X.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",j.scrollTop=j.scrollHeight}catch(X){j.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${X.message}`}},B=async d=>{l.value=d?String(d):"",Ee("logViewerModal"),E("live"),await N()},m=async(d,I)=>{f.value=d,Ee("logViewerModal"),E("files"),await K(d,I)},k=()=>{p(),xe("logViewerModal")};return Ae({id:"logViewerModal",onClose:k}),n.onclick=()=>{E("live"),N()},a.onclick=()=>{E("files"),K()},r.onchange=()=>{N()},u.onclick=()=>{N()},v.onchange=S,c.addEventListener("keydown",d=>{d.key==="Enter"&&N()}),l.addEventListener("keydown",d=>{d.key==="Enter"&&N()}),f.onchange=()=>{K()},A.onchange=()=>{O()},H.onchange=()=>{O()},x.onclick=()=>{O()},F.onclick=()=>{T?ut(T,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):y("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},J.onclick=k,{openLiveLogs:B,openLogFile:m,close:k}}function pa(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),v=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),b=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),A=document.getElementById("cleanAllWorktreesBtn"),H=document.getElementById("cleanDeleteBranches"),x=null,F=[],q=()=>{if(!x)return;let _=i.value||Xe(x),g=x.adapters?.find(T=>T.name===_);if(o){let T=!!g?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!T)}let h=x.modelsByAdapter?.[_]||[];l.innerHTML=h.length>0?h.map(T=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(T.displayName)}</strong>
              <span class="tag mono">${s(T.modelId)}</span>
              <span class="tag">${s(T.source)}</span>
              ${T.description?`<span class="task-id">${s(T.description)}</span>`:""}
            </div>
            ${T.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(T.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',l.querySelectorAll("[data-del-model]").forEach(T=>{T.onclick=()=>{let p=T.dataset.delModel;(async()=>{try{await e.deleteModel(_,p),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${p}`),await t()}catch(S){y(`\u5220\u9664\u5931\u8D25\uFF1A${S.message}`)}})()}})},j=()=>{if(F.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=F.map((_,g)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(_.worktreePath)}</div>
          <div class="task-id">${s(_.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(_.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${g}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(_=>{_.onclick=()=>{let g=F[Number(_.dataset.cleanIdx)];g&&(async()=>{try{let h=await e.cleanupOrphanWorktrees([g.worktreePath],H.checked);y(`\u5DF2\u6E05\u7406 ${h.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await J()}catch(h){y(`\u6E05\u7406\u5931\u8D25\uFF1A${h.message}`)}})()}})},J=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{F=await e.listOrphanWorktrees(),j()}catch(_){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(_.message)}</div>`}};return Ae({id:"maintModal",onClose:()=>xe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>xe("maintModal"),i.onchange=q,o&&(o.onclick=()=>{let _=i.value||Xe(x);_&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let g=await e.refreshAdapterModels(_);y(`\u5DF2\u5237\u65B0 ${_} \u6A21\u578B\u5217\u8868\uFF08${(g.models||[]).length} \u4E2A\uFF09`),await t()}catch(g){y(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${g.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),r&&n&&(r.onclick=()=>{xe("maintModal"),n()}),f.onclick=()=>{J()},A.onclick=()=>{(async()=>{try{let _=await e.cleanupOrphanWorktrees([],H.checked);y(`\u5171\u6E05\u7406 ${_.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await J()}catch(_){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${_.message}`)}})()},c.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let g=i.value||Xe(x);await e.saveModel(g,v.value.trim(),u.value.trim(),b.value.trim()),c.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(g){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${g.message}`)}})()}),{open(_){x=_;let g=Xe(_);i.innerHTML=_.adapters.map(h=>`<option value="${s(h.name)}" ${h.name===g?"selected":""}>${s(h.displayName||h.name)}</option>`).join(""),q(),Ee("maintModal"),J()},refresh(_){x=_,a.classList.contains("hidden")||q()}}}var Eo=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Wt=null,pn=!1,Dt=null,mn=!1;function Bo(e){let t=[...new Set(e)].sort((o,r)=>o-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let a=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return a.filter(o=>t.includes(o)).map(o=>i[o]).join("\u3001")}function Co(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function lt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${o}`);let r=Wt&&e.presets.find(p=>p.id===Wt)||null,l=Dt&&e.rules.find(p=>p.id===Dt)||null,c=e.presets.length>0?e.presets.map(p=>{let S=e.activePresetId===p.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${S?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(p.name)}</strong>
                ${S?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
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
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',v=new Map(e.presets.map(p=>[p.id,p])),u=e.rules.length>0?e.rules.map(p=>{let S=v.get(p.presetId),E=p.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":p.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${p.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(E)}</span>
                <span class="tag">${s(Bo(p.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(S?S.name:p.presetId)}</strong>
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
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',b=e.recentEvents.length>0?e.recentEvents.slice(0,10).map(p=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${p.triggerSource==="schedule"?"tag-branch":""}">${p.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(p.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(p.summary)}</span>
            ${p.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${s(p.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De(p.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',$=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",f=pn?`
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
  `:"",A=l?.daysOfWeek||[1,2,3,4,5],H=mn?`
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
            ${e.presets.map(p=>`<option value="${s(p.id)}" ${l?.presetId===p.id?"selected":""}>${s(p.name)}</option>`).join("")}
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
          ${Eo.map(p=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${p.value}" ${A.includes(p.value)?"checked":""} />
              <span>${p.label}</span>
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
      ${f}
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
      ${b}
    </div>
  `;let x=n.querySelector("#perfPlanGlobalEnabled");x&&(x.onchange=()=>{t.onSetEnabled(x.checked).then(p=>{t.onShowToast(p.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),lt(p,t)}).catch(p=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${p.message}`))});let F=n.querySelector("#perfApplyTemplateBtn");F&&(F.onclick=async()=>{let p=e.presets.length>0||e.rules.length>0,S=!1;if(p){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;S=!1}try{let E=await t.onApplyTemplate(S);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),lt(E,t)}catch(E){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${E.message}`)}});let q=n.querySelector("#perfAddPresetBtn");q&&(q.onclick=()=>{Wt=null,pn=!0,lt(e,t)});let j=n.querySelector("#perfCancelPresetFormBtn");j&&(j.onclick=()=>{Wt=null,pn=!1,lt(e,t)});let J=n.querySelector("#perfPresetForm");J&&(J.onsubmit=async p=>{p.preventDefault();let S=(n.querySelector("#perfPresetName")?.value||"").trim(),E=(n.querySelector("#perfPresetDesc")?.value||"").trim(),U=n.querySelector("#perfPresetDispatch")?.value||"keep",N=(n.querySelector("#perfPresetCpu")?.value||"").trim(),K=(n.querySelector("#perfPresetCores")?.value||"").trim(),O=(n.querySelector("#perfPresetConc")?.value||"").trim(),B=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),m={id:Wt||"",name:S,description:E,dispatchPaused:U==="pause"?!0:U==="resume"?!1:null,maxCpuPerformancePercent:N!==""?Number(N):null,testMaxCpuCores:K!==""?Number(K):null,maxConcurrency:O!==""?Number(O):null,maxConcurrentTestRuns:B!==""?Number(B):null};try{let k=await t.onSavePreset(m);Wt=null,pn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${S}\u300D`),lt(k,t)}catch(k){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${k.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(p=>{p.onclick=async()=>{let S=p.dataset.presetId||"";p.disabled=!0;try{let E=await t.onApplyPreset(S,!1);t.onShowToast(E.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${E.record.presetName}\u300D\uFF1A${E.record.summary}`:`\u9884\u8BBE\u300C${E.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${E.record.errorMessage||E.record.summary}`),lt(E.snapshot,t)}catch(E){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${E.message}`)}finally{p.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(p=>{p.onclick=()=>{Wt=p.dataset.presetId||null,pn=!0,lt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(p=>{p.onclick=async()=>{let S=p.dataset.presetId||"",E=e.presets.find(N=>N.id===S);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${E?.name||S}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let N=await t.onDeletePreset(S);Wt===S&&(Wt=null,pn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),lt(N,t)}catch(N){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${N.message}`)}}});let _=n.querySelector("#perfAddRuleBtn");_&&(_.onclick=()=>{Dt=null,mn=!0,lt(e,t)});let g=n.querySelector("#perfCancelRuleFormBtn");g&&(g.onclick=()=>{Dt=null,mn=!1,lt(e,t)});let h=p=>{n.querySelectorAll(".perf-rule-day-cb").forEach(S=>{S.checked=p.includes(Number(S.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>h([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>h([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>h([0,6]));let T=n.querySelector("#perfRuleForm");T&&(T.onsubmit=async p=>{p.preventDefault();let S=(n.querySelector("#perfRuleTime")?.value||"").trim(),E=n.querySelector("#perfRulePreset")?.value||"",U=(n.querySelector("#perfRuleName")?.value||"").trim(),N=n.querySelector("#perfRuleNotify")?.checked??!0,K=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(O=>O.checked).map(O=>Number(O.value));try{let O=await t.onSaveRule({id:Dt||"",name:U,enabled:l?.enabled??!0,presetId:E,daysOfWeek:K,timeOfDay:S,notifyOnTrigger:N});Dt=null,mn=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),lt(O,t)}catch(O){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${O.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(p=>{p.onclick=async()=>{let S=p.dataset.ruleId||"",E=p.dataset.nextEnabled==="1";try{let U=await t.onToggleRule(S,E);t.onShowToast(E?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),lt(U,t)}catch(U){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${U.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(p=>{p.onclick=()=>{Dt=p.dataset.ruleId||null,mn=!0,lt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(p=>{p.onclick=async()=>{let S=p.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let U=await t.onDeleteRule(S);Dt===S&&(Dt=null,mn=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),lt(U,t)}catch(U){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${U.message}`)}}})}function ma(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let l=o.name===t?1:0,c=r.name===t?1:0;if(l!==c)return c-l;let v=o.isAvailable?1:0,u=r.isAvailable?1:0;return v!==u?u-v:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,l=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,v=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,b=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",$=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",f=c||v||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
            ${$}
            ${b}
          </div>
          ${f}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function fa(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Lo(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Ao(e){return`pwsh -File "${e}"`}function Ro(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function ga(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-l,b=Math.max(r,i-l-r),$=Math.max(r,Math.min(u,b));e.style.left=`${Math.round($)}px`,e.style.right="auto";let f=a.bottom+6,A=f;if(c>0&&f+c>o-r&&a.top-c-6>=r)A=a.top-c-6;else{let H=c>0?Math.min(c,o-r*2):Math.min(200,o-r*2),x=Math.max(r,o-H-r);A=Math.max(r,Math.min(f,x))}e.style.top=`${Math.round(A)}px`}function vs(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],l=i?.running||[],c=i?.queued||[],v=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,u=o?l.find(j=>j.taskId===o.taskId&&j.kind==="MergeVerify"):void 0,b=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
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
      `).join(""):"",f=l.length>0?l.map(j=>`
        <div class="queue-entry" data-pop-task="${j.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${j.taskId}</span> <strong>${s(j.taskTitle)}</strong></span>
          </div>
          ${Mn(j,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',A=c.length>0?c.map(j=>`
        <div class="queue-entry" data-pop-task="${j.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${j.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${j.taskId}</span> ${s(j.taskTitle)}</span>
            <span class="test-progress-meta">${j.estimatedRemainingMs?`\u7EA6\u7B49 ~${qe(j.estimatedRemainingMs)}`:s(j.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",H=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",x=(i?.diagnostics||[]).filter(j=>j.severity==="Warning"||j.severity==="Error"),F=x.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${x.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(x[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${v}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${H}
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${b}
        ${$?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${$}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${v} \xB7 \u961F ${c.length}</span>
        </div>
        ${f}
        ${A?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${A}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(j=>{j.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(j.dataset.popTask))}});let q=e.querySelector("#popUnlockMergeBtn");if(q&&a?.mergeLockTaskId){let j=a.mergeLockTaskId;q.onclick=()=>{(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${j} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let j of["popOpenProfilerBtn","popBannerProfilerBtn"]){let J=e.querySelector(`#${j}`);J&&n.onOpenTestProfilerModal&&(J.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Gn(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,c=i?.maxConcurrency??8,v=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,u=Math.max(1,i?.totalLogicalProcessors??16),b=i?.testMaxCpuCores??0,$=b>0&&b<u?`${b}/${u}`:`\u4E0D\u9650(${u})`,f=o.find(m=>m.name==="antigravity"),A=e.dataset.antigravityConnectOpen==="1",H=Lo(t),x=Ao(H),F=Ro(H),q=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",j=ma(o,q,A),J=l&&i?`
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
          <span class="stepper-val">${$}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${J}
    ${Ho(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${q?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(q)}</span>`:""}
      </div>
      ${j}
      ${f?`
      <div id="resAntigravityForm" class="${A?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(F)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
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
  `;let _=e.querySelector("#resDecConc");_&&(_.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let g=e.querySelector("#resIncConc");g&&(g.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let h=e.querySelector("#resDecTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,v-1))});let T=e.querySelector("#resIncTest");T&&(T.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,v+1))});let p=e.querySelector("#resDecCores");p&&(p.onclick=()=>{if(u<=1)return;let m=b<=0||b>=u?u-1:Math.max(1,b-1);n.onUpdateRuntime(void 0,void 0,void 0,m)});let S=e.querySelector("#resIncCores");S&&(S.onclick=()=>{if(b<=0||b>=u)return;let m=b+1>=u?0:b+1;n.onUpdateRuntime(void 0,void 0,void 0,m)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(m=>{m.onclick=()=>{let k=m.dataset.presetId||"";!k||!n.onApplyPerformancePreset||(m.disabled=!0,n.onApplyPerformancePreset(k).finally(()=>{m.disabled=!1}))}});let E=e.querySelector("#resProbeAntigravityBtn");E&&(E.onclick=()=>{n.onProbeAntigravity&&(E.disabled=!0,E.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{E.disabled=!1,E.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let U=e.querySelector("#resToggleConnectBtn"),N=e.querySelector("#resAntigravityForm");U&&N&&(U.onclick=()=>{let m=N.classList.contains("hidden");e.dataset.antigravityConnectOpen=m?"1":"0",N.classList.toggle("hidden",!m),U.textContent=m?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let K=e.querySelector("#resCopyChatPromptBtn");K&&(K.onclick=()=>{navigator.clipboard?.writeText(F).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${F}`)})});let O=e.querySelector("#resCopySyncCmdBtn");O&&(O.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${x}`)})});let B=e.querySelector("#resAgSubmitBtn");B&&(B.onclick=()=>{if(!n.onConnectAntigravity)return;let m=e.querySelector("#resAgAddress")?.value.trim()??"",k=e.querySelector("#resAgToken")?.value.trim()??"",d=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!m||!k){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}B.disabled=!0,B.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:m,csrfToken:k,projectId:d||void 0}).then(I=>{I?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{B.disabled=!1,B.textContent="\u8FDE\u63A5"})}),fa(e,n)}function Ho(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var ha=!1,Me=null;function Pn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Qn(e){if(!Me)return;let t=Me.resolve;Me=null,xe("pathPickerModal"),t(e)}async function xt(e){if(!Me)return;let t=Pn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await Me.transport.browseFileSystem({path:e,mode:Me.mode,includeHidden:Me.includeHidden});if(!Me)return;Me.lastResult=n,Me.currentPath=n.currentPath||"",Me.mode==="directory"&&(Me.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),bs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function bs(){if(!Me||!Me.lastResult)return;let e=Pn(),t=Me.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Me.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${le(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{xt(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${le("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";xt(r==="__roots__"?"__roots__":r)}});let a=Me.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Me?.selectedPath&&Me.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),l=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",v=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||Me?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",b=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${le(l,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${v}
              ${b}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",l=o.dataset.ppDir==="1";o.onclick=()=>{Me&&(l?xt(r):(Me.selectedPath=r,ys(),bs()))},o.ondblclick=()=>{Me&&(!l||Me.mode==="directory")&&Qn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Me&&(Me.selectedPath=o.dataset.ppSelect||"",ys(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let c=(l.dataset.ppRow||"").toLowerCase()===Me?.selectedPath.toLowerCase();l.classList.toggle("is-selected",c)}))}})),ys()}function ys(){if(!Me)return;let e=Pn(),t=Me.selectedPath||Me.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Wo(){if(ha)return;ha=!0;let e=Pn();Ae({id:"pathPickerModal",onClose:()=>{if(Me){let n=Me.resolve;Me=null,n(null)}}}),e.closeBtn.onclick=()=>Qn(null),e.cancelBtn.onclick=()=>Qn(null),e.confirmBtn.onclick=()=>{let n=Me?.selectedPath||Me?.currentPath||"";n&&Qn(n)},e.goBtn.onclick=()=>{xt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),xt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Me?.lastResult&&xt(Me.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{xt("__roots__")},e.refreshBtn.onclick=()=>{Me&&xt(Me.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Me&&(Me.includeHidden=e.hiddenCb.checked,xt(Me.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Me&&(Me.filterText=e.filterInput.value,bs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Me||!Me.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){y("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Me.transport.createDirectory(Me.currentPath,n);e.newFolderWrap.classList.add("hidden"),y(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await xt(a.fullPath)}catch(a){y(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Do(e,t={}){Wo(),Me&&(Me.resolve(null),Me=null);let n=Pn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Me={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ee("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),xt(t.initialPath?.trim()||void 0)})}function En(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${le("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{Do(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Fo(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function va(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function ya(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function Jn(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(r=>{let l=!!(i&&r.id===i),c=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(r.baseBranch||"main")}</span></span>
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function ba(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",l=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${s(l)}\uFF09`:""}</option>`,...i.map(x=>{let F=x.displayName||x.name,q=x.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(x.name)}"${r===x.name?" selected":""}>${s(F)} (${q})</option>`})].join(""),v=i.map(x=>`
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
  `,En(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),En(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=x=>{x.preventDefault();let F=e.querySelector("#emptyAddRepoBtn"),q=e.querySelector("#emptyAddRepoPath").value.trim(),j=e.querySelector("#emptyAddRepoName").value.trim(),J=e.querySelector("#emptyAddRepoBranch").value.trim(),_=e.querySelector("#emptyAddInitGit").checked;q&&(F.disabled=!0,F.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:q,name:j||void 0,baseBranch:J||void 0,createDirectory:!1,initializeGit:_,createInitialCommit:!0,activate:!0}).then(async g=>{y(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${g.repository.name}`),await a.onRepositoryChanged()}).catch(g=>{y(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${g.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let b=e.querySelector("#emptyCreateRepoForm");b.onsubmit=x=>{x.preventDefault();let F=e.querySelector("#emptyCreateRepoBtn"),q=e.querySelector("#emptyCreateRepoPath").value.trim(),j=e.querySelector("#emptyCreateRepoName").value.trim(),J=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",_=e.querySelector("#emptyCreateInitCommit").checked;q&&(F.disabled=!0,F.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:q,name:j||void 0,baseBranch:J,createDirectory:!0,initializeGit:!0,createInitialCommit:_,activate:!0}).then(async g=>{y(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${g.repository.name}`),await a.onRepositoryChanged()}).catch(g=>{y(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${g.message}`)}).finally(()=>{F.disabled=!1,F.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let $=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),A=e.querySelector("#emptyPrefModelHost"),H=gt(A,{transport:n,boardState:t,adapterName:f.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{H.setState({adapterName:f.value})},$.onsubmit=x=>{x.preventDefault();let F=f.value,q=H.getValue();n.updateUserConfig({defaultAdapter:F,defaultModel:q}).then(async()=>{y("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(j=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${j.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ka(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,c=[],v=null,u=null,b=[],$=()=>{for(let q of b)q.destroy();b=[]},f=()=>{$(),xe("repoManagerModal")};Ae({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos",H()},o.onclick=()=>{r="user",H()};async function A(q){l=q;try{let j=await e.listRepositories();c=j.repositories||[],v=j.activeRepositoryId||null,u=j.userConfig||q?.userConfig||null}catch{c=q?.repositories||[],v=q?.activeRepositoryId||null,u=q?.userConfig||null}H()}function H(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?x():F()}function x(){$();let q=l?.adapters||[],j=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(g=>{let h=!!(v&&g.id===v),T=g.configuredDefaultAdapter||"",p=[`<option value=""${T?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...q.map(N=>{let K=N.displayName||N.name;return`<option value="${s(N.name)}"${T.toLowerCase()===N.name.toLowerCase()?" selected":""}>${s(K)}\uFF08${N.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),S=!!(g.configuredDefaultAdapter||g.configuredDefaultModel),E=g.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",U=g.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${h?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(g.name)}</strong>
                <span class="tag">${s(g.baseBranch||"main")}</span>
                ${va(g.vcsKind)}
                ${ya(g)}
                ${S?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(E)} / ${s(U)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${h?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${g.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${g.loadError?`<span class="tag tag-warn" title="${s(g.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${g.activeTaskCount} \xB7 \u8FD0\u884C ${g.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(g.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(g.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(g.id)}">${p}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(g.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(g.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${S?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(g.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(E)}</code> / <code>${s(U)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(g.id)}" ${g.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(g.id)}" ${g.requireParentAuditRound!==!1?"checked":""} />
                <span>\u7236\u5355\u6536\u5C3E\u524D\u542F\u7528\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u987B\u6D3E\u72EC\u7ACB\u5B50\u4EE3\u7406\u5FAA\u73AF\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u3001\u6E05\u7406\u6280\u672F\u503A\u4E0E\u7A0B\u5E8F\u8FB9\u754C\u76F4\u5230\u5171\u8BC6\uFF0C\u9ED8\u8BA4\u5F00\u542F\uFF09</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\uFF08ReviewPolicy\uFF09</span>
                  <select data-mgr-review-policy="${s(g.id)}">
                    <option value="Agent"${(g.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent\uFF08\u4EC5\u9700 AI \u5BA1\u9605 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="None"${g.reviewPolicy==="None"?" selected":""}>None\uFF08\u65E0\u9700\u5BA1\u9605\uFF09</option>
                    <option value="RequiredHuman"${g.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman\uFF08\u5FC5\u987B\u4EBA\u5DE5\u5BA1\u9605\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F</span>
                  <select data-mgr-scope-mode="${s(g.id)}">
                    <option value="EnforceWhenDeclared"${(g.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared\uFF08\u58F0\u660E\u5373\u5F3A\u5236 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="RequireScope"${g.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope\uFF08\u5168\u5458\u5FC5\u987B\u58F0\u660E\u8303\u56F4\uFF09</option>
                    <option value="WarnOnly"${g.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly\uFF08\u4EC5\u8B66\u544A\u4E0D\u963B\u65AD\uFF09</option>
                    <option value="Off"${g.scopeEnforcement==="Off"?" selected":""}>Off\uFF08\u5173\u95ED\u8303\u56F4\u6821\u9A8C\uFF09</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>\u5DE5\u4F5C\u533A\u9694\u79BB\u7B56\u7565</span>
                  <select data-mgr-isolation-mode="${s(g.id)}">
                    <option value="Auto"${(g.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto\uFF08\u6309\u4F53\u79EF\u81EA\u52A8\u9009\u62E9 \xB7 \u9ED8\u8BA4\uFF09</option>
                    <option value="Isolated"${g.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated\uFF08\u5F3A\u5236\u5B8C\u6574\u9694\u79BB\uFF09</option>
                    <option value="InPlaceBackup"${g.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup\uFF08\u539F\u5730\u5907\u4EFD \xB7 \u4E32\u884C\uFF09</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(g.id)}" ${g.allowAgentSelfExpandScope?"checked":""} />
                <span>\u5141\u8BB8\u5B50\u4EE3\u7406/MCP \u81EA\u6279\u6269\u8303\u56F4\uFF08AllowAgentSelfExpandScope\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>\u9ED8\u8BA4\u5141\u8BB8\u4FEE\u6539\u8303\u56F4\uFF08defaultAllowedScopes\uFF0C\u7559\u7A7A\u5373\u4E0D\u9650\u5236\uFF1B\u76EE\u5F55\u8BF7\u5E26 /** \u6216\u672B\u5C3E /\uFF09</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(g.id)}" value="${s((g.defaultAllowedScopes||[]).join(", "))}" placeholder="\u7559\u7A7A\u4E0D\u8BBE\u9650\u5236\uFF1B\u4F8B\u5982 Src/**, Docs/, docs/*.md\uFF08\u9017\u53F7\u5206\u9694\uFF09" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(g.id)}">\u4FDD\u5B58\u8303\u56F4</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${h?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(g.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(g.id)}" data-mgr-name="${s(g.name)}">\u79FB\u9664</button>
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
    `;for(let g of c){let h=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(g.id)}"]`),T=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(g.id)}"]`),p=a.querySelector(`[data-mgr-save-model="${CSS.escape(g.id)}"]`),S=a.querySelector(`[data-mgr-reset-model="${CSS.escape(g.id)}"]`);if(!h||!T||!p)continue;let E=gt(T,{transport:e,boardState:l,adapterName:h.value||"auto",value:g.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});b.push(E),h.onchange=()=>{E.setState({adapterName:h.value||"auto"})},p.onclick=()=>{p.disabled=!0,p.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(g.id,{defaultAdapter:h.value,defaultModel:E.getValue()}).then(async U=>{c=U.repositories||c;let N=U.syncedTaskCount??0,K=N>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${N} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u5DF2\u4FDD\u5B58\u300C${U.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${K}`),await t.onUserConfigUpdated(),x()}).catch(U=>{y(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${U.message}`)}).finally(()=>{p.disabled=!1,p.textContent="\u4FDD\u5B58\u6A21\u578B"})},S&&(S.onclick=()=>{S.disabled=!0,e.updateRepositorySettings(g.id,{defaultAdapter:"",defaultModel:""}).then(async U=>{c=U.repositories||c;let N=U.syncedTaskCount??0,K=N>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${N} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u5DF2\u6062\u590D\u300C${U.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${K}`),await t.onUserConfigUpdated(),x()}).catch(U=>{y(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${U.message}`)}).finally(()=>{S.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(g=>{g.onchange=()=>{let h=g.dataset.mgrWtToggle||"";if(!h)return;let T=g.checked;g.disabled=!0,e.updateRepositorySettings(h,{requireWalkthrough:T}).then(async p=>{c=p.repositories||c,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${T?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(p=>{g.checked=!T,y(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(g=>{g.onchange=()=>{let h=g.dataset.mgrAuditToggle||"";if(!h)return;let T=g.checked;g.disabled=!0,e.updateRepositorySettings(h,{requireParentAuditRound:T}).then(async p=>{c=p.repositories||c,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${p.repository.name}\u300D${T?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(p=>{g.checked=!T,y(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(g=>{let h=g.dataset.mgrReviewPolicy||"",T=g.value;g.dataset.prev=T,g.onchange=()=>{if(!h)return;let p=g.value,S=g.dataset.prev||"Agent";g.disabled=!0,e.updateRepositorySettings(h,{reviewPolicy:p}).then(async E=>{c=E.repositories||c,g.dataset.prev=p,y(`\u5DF2\u5C06\u300C${E.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(E=>{g.value=S,y(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(g=>{let h=g.dataset.mgrScopeMode||"",T=g.value;g.dataset.prev=T,g.onchange=()=>{if(!h)return;let p=g.value,S=g.dataset.prev||"EnforceWhenDeclared";g.disabled=!0,e.updateRepositorySettings(h,{scopeEnforcement:p}).then(async E=>{c=E.repositories||c,g.dataset.prev=p,y(`\u5DF2\u5C06\u300C${E.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated()}).catch(E=>{g.value=S,y(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(g=>{let h=g.dataset.mgrIsolationMode||"",T=g.value;g.dataset.prev=T,g.onchange=()=>{if(!h)return;let p=g.value,S=g.dataset.prev||"Auto";g.disabled=!0,e.updateRepositorySettings(h,{workspaceIsolationMode:p}).then(async E=>{c=E.repositories||c,g.dataset.prev=p,y(`\u5DF2\u5C06\u300C${E.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${p}`),await t.onUserConfigUpdated(),await A(l)}).catch(E=>{g.value=S,y(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(g=>{g.onchange=()=>{let h=g.dataset.mgrSelfExpand||"";if(!h)return;let T=g.checked;g.disabled=!0,e.updateRepositorySettings(h,{allowAgentSelfExpandScope:T}).then(async p=>{c=p.repositories||c,y(`\u5DF2\u4E3A\u300C${p.repository.name}\u300D${T?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(p=>{g.checked=!T,y(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${p.message}`)}).finally(()=>{g.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(g=>{let h=g.dataset.mgrSaveScopes||"",T=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(h)}"]`),p=()=>{if(!h||!T)return;let S=Fo(T.value);g.disabled=!0,g.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(h,{defaultAllowedScopes:S}).then(async E=>{c=E.repositories||c;let U=E.repository.defaultAllowedScopes||[];T.value=U.join(", "),y(U.length>0?`\u5DF2\u4FDD\u5B58\u300C${E.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${U.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${E.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(E=>{y(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${E.message}`)}).finally(()=>{g.disabled=!1,g.textContent="\u4FDD\u5B58\u8303\u56F4"})};g.onclick=p,T&&(T.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),p())})}),a.querySelectorAll("[data-mgr-switch]").forEach(g=>{g.onclick=()=>{let h=g.dataset.mgrSwitch||"";h&&(g.disabled=!0,e.switchRepository(h).then(async T=>{y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${T.repository.name}`),f(),await t.onRepositoryChanged()}).catch(T=>{y(`\u5207\u6362\u5931\u8D25\uFF1A${T.message}`),g.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(g=>{g.onclick=()=>{let h=g.dataset.mgrRemove||"",T=g.dataset.mgrName||h;h&&(async()=>{if(await _e(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${T}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(h,!1),y(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${T}`),await t.onRepositoryChanged(),await A(l)}catch(S){let E=S.message;if(E.includes("force=true")){if(!await _e(`${E}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(h,!0),y(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${T}`),await t.onRepositoryChanged(),await A(l)}else y(`\u79FB\u9664\u5931\u8D25\uFF1A${E}`)}})()}});let J=a.querySelector("#mgrRepoPath");En(J,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#mgrAddRepoForm");_.onsubmit=g=>{g.preventDefault();let h=a.querySelector("#mgrAddRepoSubmitBtn"),T=a.querySelector("#mgrRepoPath").value.trim(),p=a.querySelector("#mgrRepoName").value.trim(),S=a.querySelector("#mgrRepoBranch").value.trim(),E=a.querySelector("#mgrVcsKind")?.value||"Auto",U=a.querySelector("#mgrIsolationMode")?.value||"Auto",N=a.querySelector("#mgrCreateDir").checked,K=a.querySelector("#mgrInitGit").checked||N&&(E==="Auto"||E==="Git"),O=a.querySelector("#mgrInitCommit").checked;T&&(h.disabled=!0,h.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:T,name:p||void 0,baseBranch:S||void 0,vcsKind:E,workspaceIsolationMode:U,createDirectory:N,initializeGit:K,createInitialCommit:O,activate:!0}).then(async B=>{y(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${B.repository.name}`),f(),await t.onRepositoryChanged()}).catch(B=>{y(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${B.message}`)}).finally(()=>{h.disabled=!1,h.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function F(){$();let q=u,j=l?.adapters||[],J=q?.defaultAdapter||"auto",_=q?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",g=[`<option value="auto"${J==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${_?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(_)}\uFF09`:""}</option>`,...j.map(K=>{let O=K.displayName||K.name;return`<option value="${s(K.name)}"${J===K.name?" selected":""}>${s(O)}\uFF08${K.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),h=K=>[`<option value=""${!K||K==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${_?`\uFF08${s(_)}\uFF09`:""}</option>`,...j.map(O=>{let B=O.displayName||O.name;return`<option value="${s(O.name)}"${K.toLowerCase()===O.name.toLowerCase()?" selected":""}>${s(B)}\uFF08${O.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),T=on.map(K=>{let B=q?.modelTiers?.[K.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${K.key}">${h(B)}</select>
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
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${s(q?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${s(q?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${le("bot",14)}<span>\u7528\u6237\u7EA7\u6A21\u578B\u6863\u4F4D\u6620\u5C04\uFF08Pro / Flash / Lite\uFF09</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            \u4E3A Pro / Flash / Lite \u5206\u522B\u7ED1\u5B9A\u5B9E\u9645\u7684\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09\u4E0E\u6A21\u578B\u3002\u5DE5\u5355\u3001\u6807\u7B7E\u3001\u5B9A\u65F6\u4EFB\u52A1\u6216 Agent \u62C6\u5355\u4F7F\u7528\u5BF9\u5E94\u6863\u4F4D\u65F6\u4F1A\u81EA\u52A8\u8DEF\u7531\u81F3\u6B64\u914D\u7F6E\u3002
          </div>
          <div class="stack-sm">${T}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
            <select id="ucDefaultAdapter">${g}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301\u9009 Pro / Flash / Lite\uFF09</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\u3002</span>

        <label class="field">
          <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(q?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${s(q?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${q?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>\u81EA\u5B9A\u4E49\u66F4\u65B0\u6E90 URL\uFF08\u53EF\u9009\uFF0C\u9884\u7F16\u8BD1\u5305\u6A21\u5F0F\u751F\u6548\uFF09</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(q?.updateFeedUrl||"")}" placeholder="\u7559\u7A7A\u9ED8\u8BA4\u4F7F\u7528 GitHub Releases\uFF0C\u53EF\u586B\u81EA\u5B9A\u4E49 manifest.json \u6216\u955C\u50CF\u524D\u7F00" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">\u5F53\u524D\u5B9E\u9645\u751F\u6548\u5730\u5740\uFF1A${s(q?.effectiveUpdateFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let p=a.querySelector("#ucDefaultAdapter"),S=gt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:l,adapterName:p.value,value:q?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});b.push(S);let E={};for(let K of on){let O=a.querySelector(`#ucTierAdapter_${K.key}`),B=a.querySelector(`#ucTierModelHost_${K.key}`),m=q?.modelTiers?.[K.key],k=O.value||p.value||"auto",d=gt(B,{transport:e,boardState:l,adapterName:k,value:m?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${K.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});b.push(d),E[K.key]={adapterSelect:O,modelSelector:d},O.onchange=()=>{let M=O.value||p.value||"auto",P=M==="auto"?q?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"":M,X=l?.modelsByAdapter?.[P]||[],V=d.getValue(),Z=!V||X.some(oe=>oe.modelId.toLowerCase()===V.toLowerCase());d.setState({adapterName:M,value:Z?V:X[0]?.modelId||""})};let I=a.querySelector(`[data-clear-tier="${K.key}"]`);I&&(I.onclick=()=>{O.value="",d.setState({adapterName:p.value||"auto",value:""})})}p.onchange=()=>{S.setState({adapterName:p.value});for(let K of on){let O=E[K.key];O.adapterSelect.value||O.modelSelector.setState({adapterName:p.value||"auto"})}};let U=a.querySelector("#ucDefaultWorktreeRoot");En(U,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let N=a.querySelector("#userConfigForm");N.onsubmit=K=>{K.preventDefault();let O=a.querySelector("#ucSaveBtn"),B=p.value,m=S.getValue(),k=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),d=a.querySelector("#ucServerHost").value.trim(),I=Number(a.querySelector("#ucServerPort").value)||18490,M=a.querySelector("#ucUpdateFeedUrl").value,P={pro:{adapterName:E.pro.adapterSelect.value,model:E.pro.modelSelector.getValue()},flash:{adapterName:E.flash.adapterSelect.value,model:E.flash.modelSelector.getValue()},lite:{adapterName:E.lite.adapterSelect.value,model:E.lite.modelSelector.getValue()}};O.disabled=!0,e.updateUserConfig({defaultAdapter:B,defaultModel:m,modelTiers:P,defaultWorktreeRoot:k,serverHost:d,serverPort:I,updateFeedUrl:M.trim()}).then(async X=>{u=X,l&&(l.userConfig=X);let V=X.syncedTaskCount??0,Z=V>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${V} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";y(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${Z}`),await t.onUserConfigUpdated(),F()}).catch(X=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${X.message}`)}).finally(()=>{O.disabled=!1})}}return{open(q,j="repos"){r=j,Ee("repoManagerModal"),A(q)},close:f}}function wa(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),v=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),b=document.getElementById("schCronWrap"),$=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),A=document.getElementById("schCronPreset"),H=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),F=document.getElementById("schTitleTemplate"),q=document.getElementById("schDesc"),j=document.getElementById("schPriority"),J=document.getElementById("schMode"),_=document.getElementById("schWorkflowWrap"),g=document.getElementById("schWorkflowId"),h=document.getElementById("schWorkflowMeta"),T=document.getElementById("schWorkflowInputsHost"),p=document.getElementById("schAutoMerge"),S=document.getElementById("schTierShortcutHost"),E=document.getElementById("schAdapter"),U=document.getElementById("schModelSelectorHost"),N=document.getElementById("schPreset"),K=document.getElementById("schTagPicker"),O=document.getElementById("schEnabled"),B=document.getElementById("schPublish"),m=null,k=null,d=new Set,I=null,M=[],P=[],X={},V=0,Z=()=>{let W=v.value==="Cron";u.classList.toggle("hidden",W),b.classList.toggle("hidden",!W)},oe=async(W,Q=!0)=>{let C=J.value==="Workflow";if(_.classList.toggle("hidden",!C),!C){h.textContent="",T.classList.add("hidden"),T.innerHTML="";return}let Y=++V;X=Q?{...X,...mt(T)}:{};let D=W!==void 0?W||"":g.value;D&&!Array.from(g.options).some(ce=>ce.value===D)&&(g.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(D)}">${s(D)}</option>`,g.value=D);try{M=await Lt(e,m?.activeRepositoryId)}catch{M=[]}if(Y!==V)return;g.innerHTML=Ct(M,D),g.value=D;let G=M.find(ce=>ce.canonicalRef===D);if(h.textContent=G?[G.description,G.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!D){P=[],T.classList.add("hidden"),T.innerHTML="";return}T.classList.remove("hidden"),T.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{P=await At(e,D)}catch{P=[]}Y===V&&(T.innerHTML=Ot(P,X,!1,"sch"))},ge=()=>{rn(S,m,{adapterName:E.value,model:I?.getValue()||""},{onSelectTier:(W,Q)=>{if(E.value==="auto")z("auto",W);else if(Q.isConfigured){let C=m?.adapters.find(Y=>Y.name.toLowerCase()===Q.adapterName.toLowerCase());C&&(E.value=C.name),z(E.value,Q.model)}else z(E.value,W),y(`${W.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);ge()},onOpenTierConfig:a})},z=(W,Q)=>{if(!m)return;let C=W==="auto",Y=C?Xe(m):W,D=m.modelsByAdapter?.[Y]||[],G=Q??(C?"flash":m.config.defaultModel||D[0]?.modelId||"pro");I?I.setState({boardState:m,adapterName:W,value:G,includeTierOptions:C}):I=gt(U,{transport:e,boardState:m,adapterName:W,value:G,allowEmpty:!1,includeTierOptions:C,allowCustom:!0,onChange:()=>ge()}),ge()},se=(W,Q,C)=>{if(!m)return;let Y=Xe(m),D=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(Y)}\uFF09</option>`,...m.adapters.map(he=>`<option value="${s(he.name)}">${s(he.displayName||he.name)} (${he.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];W&&W!=="auto"&&!m.adapters.some(he=>he.name===W)&&D.push(`<option value="${s(W)}">${s(W)}</option>`),E.innerHTML=D.join("");let G=W||Y;E.value=G,z(G,Q);let ce=[...new Set(["default",...m.config.verifyPresets||[],"skip"])];N.innerHTML=ce.map(he=>`<option value="${s(he)}">${he==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":he==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(he)}</option>`).join(""),N.value=C||"default";let ve=St(m.snapshot.tags||[]);if(ve.length===0){K.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}K.innerHTML=ve.map(({tag:he,depth:Oe})=>`
      <label class="picker-row" style="padding-left:${Oe*14+4}px;">
        <input type="checkbox" data-sch-tag="${he.id}" ${d.has(he.id)?"checked":""} />
        <span class="color-dot" style="background:${s(he.color)};"></span>
        <span class="picker-text">${s(he.name)}</span>
      </label>
    `).join(""),K.querySelectorAll("[data-sch-tag]").forEach(he=>{he.onchange=()=>{let Oe=Number(he.dataset.schTag);he.checked?d.add(Oe):d.delete(Oe)}})},ne=()=>{k=null,d=new Set,l.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",r.reset(),v.value="Interval",$.value="60",f.value="0 9 * * *",A.value="",H.value="",x.value="0",j.value="50",J.value="AutoImplement",g.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',g.value="",P=[],X={},p.value=m?.config.autoMergeByDefault===!1?"false":"true",O.checked=!0,B.checked=!0,Z(),oe("",!1),se()},we=W=>{if(k=W.id,d=new Set(W.tagIds||[]),l.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${W.id}\uFF1A${W.name}`,c.value=W.name,v.value=W.scheduleKind,$.value=String(W.intervalMinutes||60),f.value=W.cronExpression||"0 9 * * *",A.value="",H.value=W.precheckCommand||"",x.value=String(typeof W.precheckTimeoutSeconds=="number"&&W.precheckTimeoutSeconds>=0?W.precheckTimeoutSeconds:0),F.value=W.taskTitleTemplate,q.value=W.taskDescription||"",j.value=String(W.priority),!Array.from(J.options).some(C=>C.value===W.executionMode)&&W.executionMode){let C=document.createElement("option");C.value=W.executionMode,C.textContent=W.executionMode,C.hidden=!0,J.appendChild(C)}J.value=W.executionMode||"AutoImplement";let Q=W.workflowId||"";g.innerHTML=Q?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Q)}">${s(Q)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',g.value=Q,p.value=W.autoMerge?"true":"false",O.checked=W.enabled,B.checked=W.publishImmediately,X=W.workflowInputs?{...W.workflowInputs}:{},Z(),oe(Q,!0),se(W.adapterName,W.model,W.verifyPreset)},ye=W=>{if(W.scheduleKind==="Cron")return`Cron: ${W.cronExpression||"-"}`;let Q=W.intervalMinutes;return Q%1440===0?`\u6BCF ${Q/1440} \u5929`:Q%60===0?`\u6BCF ${Q/60} \u5C0F\u65F6`:`\u6BCF ${Q} \u5206\u949F`},pe=W=>{let Q=!!(W.precheckCommand&&W.precheckCommand.trim()),C=W.lastPrecheckOutcome&&W.lastPrecheckOutcome!=="None";if(!Q&&!C&&(W.healthySkipCount||0)<=0)return"";let Y=vn(W.lastPrecheckOutcome),D=W.precheckTimeoutSeconds>0?`${W.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",G=W.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(De(W.lastPrecheckAtUtc))}</span>`:"",ce=Q?`<div class="schedule-precheck-cmd" title="${s(W.precheckCommand)}">\u547D\u4EE4 (${D})\uFF1A${s(W.precheckCommand)}</div>`:"",ve=W.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(W.lastPrecheckSummary)}">${s(W.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${Y.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${Y.tagClass}">${s(Y.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${W.healthySkipCount||0} \u6B21</span>
          </span>
          ${G}
        </div>
        ${ce}
        ${ve}
      </div>
    `},ie=()=>{if(!m)return;let W=m.snapshot.scheduledTasks||[];if(W.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=W.map(C=>{let Y=C.lastTaskStatus?tt[C.lastTaskStatus]||C.lastTaskStatus:"\u5DF2\u79FB\u9664",D=!!(C.lastTaskId&&C.lastTaskStatus&&!["Done","Cancelled"].includes(C.lastTaskStatus)),G=!!(C.precheckCommand&&C.precheckCommand.trim()),ce=vn(C.lastPrecheckOutcome),ve=C.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${C.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${C.lastTaskId} [${s(Y)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',he=pe(C),Oe=C.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(C.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${C.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${C.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${C.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${C.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Be=G||C.lastPrecheckOutcome&&C.lastPrecheckOutcome!=="None"?`<span class="tag ${ce.tagClass}">${s(ce.label)}</span>`:"",Ue=G||(C.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${C.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${C.hasOverlapWarning||C.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(C.name)}</strong>
              <span class="tag ${C.enabled?"tag-hash":""}">${C.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(ye(C))}</span>
              ${C.executionMode==="Workflow"||C.workflowId?`<span class="tag tag-wf">WF:${s(Bt(C.workflowId)||"Workflow")}</span>`:""}
              ${Be}
              ${!G&&D?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${C.id} \xB7 \u5EFA\u5355 ${C.triggerCount} \u6B21${Ue}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(C.taskTitleTemplate)} \xB7 ${s(C.model)} \xB7 P${C.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${C.enabled?s(De(C.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${C.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(De(C.lastTriggeredAtUtc))}`:""}
          </div>
          ${he}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ve}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${C.id}" data-next-enabled="${C.enabled?"false":"true"}">${C.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${C.id}">${G?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${C.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${C.id}">\u5220\u9664</button>
            </div>
          </div>
          ${Oe}
        </div>
      `}).join("");let Q=new Map(W.map(C=>[C.id,C]));o.querySelectorAll("[data-jump-sch-task]").forEach(C=>{C.onclick=()=>{xe("scheduleModal"),n(Number(C.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(C=>{C.onclick=()=>{let Y=Number(C.dataset.toggleSch),D=C.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(Y,D),y(D?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(G){y(`\u5207\u6362\u5931\u8D25\uFF1A${G.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(C=>{C.onclick=()=>{let Y=Number(C.dataset.triggerSch),D=C.textContent||"\u7ACB\u5373\u89E6\u53D1";C.disabled=!0,C.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let G=await e.triggerScheduleNow(Y);y(G.message||(G.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(G){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${G.message}`)}finally{C.disabled=!1,C.textContent=D}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(C=>{C.onclick=()=>{let Y=Number(C.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(Y),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(D){y(`\u6D88\u9664\u5931\u8D25\uFF1A${D.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(C=>{C.onclick=()=>{let Y=Q.get(Number(C.dataset.editSch));Y&&we(Y)}}),o.querySelectorAll("[data-del-sch]").forEach(C=>{C.onclick=()=>{let Y=Number(C.dataset.delSch);(async()=>{try{await e.deleteSchedule(Y),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),k===Y&&ne(),await t()}catch(D){y(`\u5220\u9664\u5931\u8D25\uFF1A${D.message}`)}})()}})};v.onchange=Z,J.onchange=()=>{oe(void 0,!0)},g.onchange=()=>{X={},oe(g.value,!1)},E.onchange=()=>{let W=E.value,Q=I?.getValue()||"",C=W==="auto"?Xe(m):W,Y=m?.modelsByAdapter?.[C]||[],D=W==="auto"||Y.some(G=>G.modelId.toLowerCase()===Q.toLowerCase());z(W,D?Q:Y[0]?.modelId||Q)},A.onchange=()=>{A.value&&(f.value=A.value)};let fe=()=>{I?.destroy(),I=null,xe("scheduleModal")};return Ae({id:"scheduleModal",onClose:fe}),document.getElementById("closeScheduleModalBtn").onclick=fe,document.getElementById("resetScheduleFormBtn").onclick=()=>ne(),r.addEventListener("submit",W=>{W.preventDefault(),(async()=>{try{if(J.value==="Workflow"&&!g.value){y("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Q;if(J.value==="Workflow"&&g.value){let ce={...X,...mt(T)};for(let ve of P)if(ve.required&&!(ce[ve.name]??"").trim()){y(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${ve.name}`);return}Q=Ut(ce)}let C=H.value.trim(),Y=Number(x.value),D=Number.isFinite(Y)&&x.value.trim()!==""?Math.max(0,Math.round(Y)):0,G={name:c.value.trim(),enabled:O.checked,scheduleKind:v.value,intervalMinutes:Number($.value)||60,cronExpression:v.value==="Cron"?f.value.trim():null,taskTitleTemplate:F.value.trim(),taskDescription:q.value.trim(),priority:Number(j.value)||50,executionMode:J.value,workflowId:J.value==="Workflow"?g.value:null,clearWorkflowId:k!==null&&J.value!=="Workflow",...J.value==="Workflow"&&Q?{workflowInputs:Q}:{},clearWorkflowInputs:k!==null&&(J.value!=="Workflow"||!Q),autoMerge:p.value==="true",adapterName:E.value,model:I?.getValue()||"pro",verifyPreset:N.value,tagIds:[...d],publishImmediately:B.checked,precheckCommand:C||null,clearPrecheckCommand:k!==null&&!C,precheckTimeoutSeconds:D};k!==null?(await e.updateSchedule(k,G),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(G),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),ne(),await t()}catch(Q){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${Q.message}`)}})()}),{open(W){m=W,ne(),ie(),Ee("scheduleModal",{focusSelector:"#schName"})},refresh(W){m=W,i.classList.contains("hidden")||(I?.setState({boardState:W}),ge(),ie())}}}function No(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u53EF\u76F4\u63A5\u542F\u52A8\u3002</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`\u8F93\u5165 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function $a(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),l=document.getElementById("wfLocalLaunchWrap"),c=document.getElementById("wfLocalLaunchForm"),v=document.getElementById("wfLocalLaunchWfId"),u=document.getElementById("wfLocalLaunchMeta"),b=document.getElementById("wfLocalLaunchInputsHost"),$=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),A=document.getElementById("wfLocalDetailHost"),H=[],x=null,F=null,q=new Map,j=new Map,J=new Map,_=new Map,g=[],h=[],T=0,p=(k,d)=>`${k}:${d?.run.currentExecutionId||d?.run.currentStepId||""}`,S=k=>{let d=`${k}:`;for(let I of[...q.keys()])(I===k||I.startsWith(d))&&q.delete(I);for(let I of[...j.keys()])(I===k||I.startsWith(d))&&j.delete(I)},E=k=>{let d=k.filter(M=>!M.isTerminal).length,I=k.filter(M=>M.waitingApproval||M.status==="WaitingApproval").length;t.onCountsChanged?.(d,I)},U=async k=>{let d=++T,I=k!==void 0?k:v.value;try{g=await Lt(e,null)}catch{g=[]}if(d!==T)return;let M=g.filter(X=>(!X.kind||X.kind==="Workflow")&&!X.hasCommandVerify);v.innerHTML=Ct(M,I,"\u2014 \u9009\u62E9\u53EF\u8F7B\u91CF\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41 \u2014"),v.value=I;let P=M.find(X=>X.canonicalRef===I);if(u.textContent=P?.description||"",!I){h=[],b.innerHTML="",b.classList.add("hidden");return}b.classList.remove("hidden"),b.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{h=await At(e,I)}catch{h=[]}d===T&&(b.innerHTML=No(h))},N=()=>{let k=o.checked?H.filter(d=>!d.isTerminal):H;if(k.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"\u6682\u65E0\u8FDB\u884C\u4E2D\u7684\u8F7B\u91CF\u6D41\u7A0B\uFF08\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u4EC5\u770B\u6D3B\u8DC3\u201D\u67E5\u770B\u5386\u53F2\u8BB0\u5F55\uFF0C\u6216\u70B9\u51FB\u201C+ \u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B\u201D\uFF09\u3002":"\u6682\u65E0 session_local \u8F7B\u91CF\u6D41\u7A0B\u8BB0\u5F55\u3002\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u968F\u65F6\u542F\u52A8\u3002"}</div>`;return}f.innerHTML=k.map(d=>{let I=cs(d.status),M=x===d.runId,P=d.waitingApproval||d.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${M?"is-selected":""}${P?" is-approval-item":""}" data-local-run="${s(d.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(d.workflowName||Bt(d.workflowId))}</strong>
            <span class="tag ${I.cls}">${s(I.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(d.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">\u6B65\u6570 ${d.totalStepsExecuted}</span>
            ${d.currentStepId?`<span class="tag tag-plan">\u5F53\u524D: ${s(d.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(De(d.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(d=>{d.onclick=()=>{let I=d.dataset.localRun;I&&O(I)}})},K=()=>{let k=document.getElementById("wfLocalApprovalNote");if(k&&x&&J.set(x,k.value),!F){A.dataset.wfLocalSig!=="__empty__"&&(A.dataset.wfLocalSig="__empty__",A.innerHTML='<div class="empty-col" style="padding:20px;">\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u8F7B\u91CF\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4EE5\u67E5\u770B\u6B65\u9AA4\u8FDB\u5EA6\u3001\u63D0\u793A\u8BCD\u6216\u6267\u884C\u4EBA\u5DE5\u5BA1\u6279\u3002</div>');return}let{run:d,executions:I,currentPrompt:M}=F,P=d.waitingApproval||d.status==="WaitingApproval",X=p(d.runId,F),V=F.pendingApproval||q.get(X)||null,Z=j.get(X),oe=_.get(d.workflowId),ge=cs(d.status),z=F.maxTotalSteps||oe?.preview?.maxTotalSteps||50,se=JSON.stringify({runId:d.runId,status:d.status,isTerminal:d.isTerminal,waitingApproval:P,currentStepId:d.currentStepId,currentExecutionId:d.currentExecutionId,totalStepsExecuted:d.totalStepsExecuted,maxSteps:z,lastError:d.lastError,outcomeSummary:d.outcomeSummary,execLen:I.length,lastExecStatus:I[I.length-1]?.status,lastExecEnded:I[I.length-1]?.endedAtUtc,loopDomains:d.loopDomainIterations,hasPreview:!!oe?.preview?.nodes?.length,approvalStep:V?.stepId,approvalNonce:V?.approvalNonce||"",requireNoteOnReject:!!V?.requireNoteOnReject,approvalErr:Z,promptStep:M?.stepId,promptText:M?.fullPrompt||M?.prompt||""});if(A.dataset.wfLocalSig===se)return;A.dataset.wfLocalSig=se;let ne="";if(P){let Q=V?.approvalNonce||"",C=V?.prompt||M?.prompt||"\u5DE5\u4F5C\u6D41\u6682\u505C\u5728\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u9636\u6BB5\u8F93\u51FA\u540E\u6279\u51C6\u6216\u9A73\u56DE\u3002",Y=J.get(d.runId)||"";ne=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">\u26A0 \u4EBA\u5DE5\u5BA1\u6279\u5173\u5361 (${s(V?.stepId||d.currentStepId||"approval")})</span>
            ${V?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(C)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${V?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\uFF09...":"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\u6216\u9A73\u56DE\u539F\u56E0..."}">${s(Y)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${Q?"\u5BA1\u6279\u51ED\u8BC1 (approvalNonce) \u5DF2\u5C31\u7EEA":Z?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(Z)}`:"\u6B63\u5728\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u2026"}
            </span>
            <div class="action-bar">
              ${Q?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${Q?"":"disabled"}>\u2715 \u9A73\u56DE</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${Q?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
            </div>
          </div>
        </div>
      `}let we=new Map(I.map(Q=>[Q.stepId,Q])),ye=oe?.preview?.nodes?.length?oe.preview.nodes.map(Q=>({id:Q.id,label:Q.label||Q.id,kind:Q.kind})):I.reduce((Q,C)=>(Q.some(Y=>Y.id===C.stepId)||Q.push({id:C.stepId,label:C.stepId,kind:C.stepKind}),Q),[]),pe=ye.length>0?`<div class="wf-progress-strip">${ye.map((Q,C)=>{let Y=we.get(Q.id),D=d.currentStepId===Q.id,G=Y?.status||"Pending";D&&P?G="WaitingApproval":D&&d.status==="Running"&&(!Y||Y.status==="Pending")&&(G="Running");let ce=us(G),ve=Y&&(Y.globalAttempt>1||Y.loopIteration>0)?`<span class="wf-step-iter">#${Y.globalAttempt}${Y.loopIteration>0?`/L${Y.loopIteration}`:""}</span>`:"";return`
            ${C>0?'<span class="wf-step-arrow">\u2192</span>':""}
            <div class="wf-step-pill ${ce.cls}${D?" is-current":""}">
              <span>${ce.icon}</span>
              <span class="wf-step-name">${s(Q.label)}</span>
              <span class="wf-step-kind">${s(Q.kind)}</span>
              ${ve}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6B65\u9AA4\u8282\u70B9\u6570\u636E</div>',fe=Object.entries(d.loopDomainIterations||{}).map(([Q,C])=>`<span class="tag tag-wf">\u{1F501} ${s(Q)}: ${C}</span>`).join(" "),W=I.slice(-15).reverse().map(Q=>{let C=us(Q.status),Y=Q.error||Q.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${C.cls}">${C.icon} ${s(Q.stepId)}</span>
          <span class="tag">${s(Q.stepKind)}</span>
          <span class="tag">${Q.loopIteration>0?`\u5FAA\u73AF#${Q.loopIteration}`:`\u7B2C${Q.globalAttempt}\u6B21`}</span>
          ${Q.verdict?`<span class="tag">\u7ED3\u8BBA:${s(Q.verdict)}</span>`:""}
          ${Q.nextStepId?`<span class="tag">\u2192 ${s(Q.nextStepId)}</span>`:""}
          ${Y?`<div class="wf-exec-note">${s(Y)}</div>`:""}
        </div>
      `}).join("");if(A.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(d.workflowName||d.workflowId)}</strong>
            <span class="tag ${ge.cls}">${s(ge.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="\u590D\u5236 Run ID">${s(d.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            \u6A21\u677F: <code>${s(d.workflowId)}</code> \xB7 \u6B65\u6570 ${d.totalStepsExecuted}/${z}
            ${d.storageDirPath?` \xB7 \u5B58\u50A8: <code class="mono">${s(d.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">\u67E5\u770B\u6A21\u677F\u56FE</button>':""}
          ${d.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">\u53D6\u6D88\u8FD0\u884C</button>'}
        </div>
      </div>

      ${d.lastError?`<div class="banner banner-err">${s(d.lastError)}</div>`:""}
      ${d.outcomeSummary?`<div class="banner banner-info">${s(d.outcomeSummary)}</div>`:""}
      ${ne}

      <div class="section">
        <div class="section-head">
          <h3>\u6B65\u9AA4\u8FDB\u5EA6</h3>
          <div class="wf-loop-domains">${fe||'<span class="text-faint">\u65E0\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
        </div>
        ${pe}
      </div>

      ${M&&!d.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>\u5F53\u524D\u6B65\u9AA4\u63D0\u793A\u8BCD (${s(M.stepId||"")})</h3>
            ${M.effectiveSessionMode?`<span class="tag">${s(M.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(M.fullPrompt||M.prompt||"\uFF08\u5F53\u524D\u6B65\u9AA4\u4E3A\u670D\u52A1\u7AEF\u81EA\u52A8\u6267\u884C\u6216\u7B49\u5F85\u4E2D\uFF09")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>\u6267\u884C\u5386\u53F2 (${I.length})</h3>
        </div>
        <div class="wf-exec-list">${W||'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55</div>'}</div>
      </div>
    `,document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{ut(d.runId,"\u5DF2\u590D\u5236 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{m(),t.onOpenLibrary?.(d.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await _e(`\u786E\u5B9A\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B ${d.runId} \u5417\uFF1F`,"\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B","\u786E\u8BA4\u53D6\u6D88",!0))try{await e.cancelSessionLocalWorkflow(d.runId,"\u7528\u6237\u5728\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u53D6\u6D88\u8FD0\u884C"),y(`\u5DF2\u53D6\u6D88 ${d.runId}`),await B(d.runId)}catch(C){y(`\u53D6\u6D88\u5931\u8D25\uFF1A${C.message}`)}})()}),P){let Q=document.getElementById("wfLocalApprovalNote");Q&&(Q.oninput=()=>J.set(d.runId,Q.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{S(d.runId),delete A.dataset.wfLocalSig,O(d.runId)});let C=async Y=>{let D=F?.pendingApproval||q.get(p(d.runId,F)),G=D?.approvalNonce;if(!G){y("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)");return}let ce=document.getElementById("wfLocalApprovalNote"),ve=ce?.value.trim()||void 0;if(!Y&&D?.requireNoteOnReject&&!ve){y("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),ce?.focus();return}try{await e.resolveWorkflowApproval(d.runId,{approved:Y,approvalNonce:G,note:ve}),J.delete(d.runId),S(d.runId),delete A.dataset.wfLocalSig,y(Y?"\u5DF2\u6279\u51C6\u8F7B\u91CF\u6D41\u7A0B\u7EE7\u7EED\u6267\u884C":"\u5DF2\u9A73\u56DE\u8F7B\u91CF\u6D41\u7A0B\u5F53\u524D\u6B65\u9AA4"),await B(d.runId)}catch(he){y(`\u5BA1\u6279\u5931\u8D25\uFF1A${he.message}`),S(d.runId),delete A.dataset.wfLocalSig,await O(d.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{C(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{C(!1)})}},O=async k=>{x=k,N();try{let d=await e.getWorkflowRun(k);if(x!==k)return;F=d;let I=d.run.waitingApproval||d.run.status==="WaitingApproval",M=p(k,d);if(!I)S(k);else if(d.pendingApproval?.approvalNonce)q.set(M,d.pendingApproval),j.delete(M);else if(!q.get(M)?.approvalNonce)try{let P=await e.getWorkflowApproval(k);x===k&&(q.set(M,P),j.delete(M))}catch(P){j.set(M,P.message)}if(d.run.workflowId&&!_.has(d.run.workflowId))try{let P=await e.validateWorkflow(d.run.workflowId);_.set(d.run.workflowId,P)}catch{}x===k&&K()}catch(d){delete A.dataset.wfLocalSig,A.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u8FD0\u884C\u8BE6\u60C5\u5931\u8D25\uFF1A${s(d.message)}</div>`}},B=async k=>{try{H=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],E(H),N();let I=k||(x&&H.some(M=>M.runId===x)?x:null)||H.find(M=>!M.isTerminal)?.runId||H[0]?.runId||null;I?await O(I):(x=null,F=null,K())}catch(d){f.innerHTML=`<div class="banner banner-err">${s(d.message)}</div>`}},m=()=>{xe("sessionLocalModal")};return Ae({id:"sessionLocalModal",onClose:m}),a.onclick=m,i.onclick=()=>{B()},o.onchange=N,r.onclick=()=>{let k=l.classList.contains("hidden");l.classList.toggle("hidden",!k),k&&U()},v.onchange=()=>{U(v.value)},c.addEventListener("submit",k=>{k.preventDefault(),(async()=>{let d=v.value;if(!d){y("\u8BF7\u9009\u62E9\u8981\u542F\u52A8\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let I=mt(b);for(let M of h)if(M.required&&!(I[M.name]??"").trim()){y(`\u8BF7\u586B\u5199\u5FC5\u586B\u53C2\u6570\uFF1A${M.name}`);return}$.disabled=!0,$.textContent="\u542F\u52A8\u4E2D\u2026";try{let P=(await e.startSessionLocalWorkflow({workflowId:d,inputs:Object.keys(I).length>0?I:void 0})).run?.runId;l.classList.add("hidden"),y(P?`\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B ${P}`:"\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B"),await B(P)}catch(M){y(`\u542F\u52A8\u5931\u8D25\uFF1A${M.message}`)}finally{$.disabled=!1,$.textContent="\u542F\u52A8 wfl_* \u8FD0\u884C"}})()}),{async open(k){Ee("sessionLocalModal"),k?(l.classList.remove("hidden"),await U(k)):l.classList.add("hidden"),await B()},async refreshBadge(){try{let k=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});E(k.runs||[])}catch{}},async refreshIfOpen(){n.classList.contains("hidden")?await this.refreshBadge():await B()},close:m}}var Oo=600,Uo=18e4,Jt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),qo=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function ot(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Yn(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function jo(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Yn(e)}/s`}function Vo(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Yn(e.downloadedBytes),i=e.totalBytes?` / ${Yn(e.totalBytes)}`:"",o=jo(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${i}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Ta(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,l=!1,c=!1,v=!1,u=null,b=!1,$=null,f=!1,A=null,H=null,x,F=!1,q=!1,j=()=>{xe("updateModal")};Ae({id:"updateModal",onClose:j}),a.onclick=j;let J=(m,k)=>{f===m&&!k||(f=m,m&&A===null?A=Date.now():m||(A=null),t.onReconnectingChange(m,k))},_=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},g=()=>{_(),x=window.setTimeout(()=>{p()},Oo)},h=m=>{i=m,u=null,t.onStatusLoaded?.(m)},T=m=>{if(_(),b=!1,$=null,H=null,J(!1),h(m),B(),m.lastResult?.rolledBack){let d=m.lastResult.message||`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(m.lastResult.fromVersion)}`;y(d,{isError:!0,durationMs:12e3});return}let k=ot(m.lastResult?.toVersion||m.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),y(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${k}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(m),y(`\u5DF2\u66F4\u65B0\u81F3 ${k}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function p(){if(!F){F=!0;try{let m=await e.getUpdateStatus();if(b&&$&&m.bootId&&m.bootId!==$){T(m);return}if(h(m),m.state==="Switching"){b=!0,$||($=m.bootId),J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),B(),g();return}if(Jt.has(m.state)){B(),g();return}_();let k=b;b=!1,$=null,J(!1),B(),k&&m.state==="Failed"&&m.errorMessage&&y(`\u66F4\u65B0\u5931\u8D25\uFF1A${m.errorMessage}`,{isError:!0})}catch{if(b||f||i?.state==="Switching"){if(f||J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(A?Date.now()-A:0)>=Uo){_(),b=!1,J(!1),H="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",B(),y(H,{isError:!0});return}B(),g()}else _()}finally{F=!1}}}function S(){_(),g()}async function E(){o=!0,u=null,Tt("updateModal")&&B();try{let m=await e.getUpdateStatus();return h(m),Jt.has(m.state)&&(m.state!=="Checking"&&(b=!0,$||($=m.bootId)),m.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),S()),m}catch(m){return u=m.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,Tt("updateModal")&&B()}}async function U(){if(!(r||b||f)){r=!0,H=null,u=null,B();try{let m=await e.checkForUpdates();h(m),m.state==="Failed"&&m.errorMessage?y(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${m.errorMessage}`,{isError:!0}):m.lastCheck&&(m.lastCheck.hasUpdate?y(`\u53D1\u73B0\u65B0\u7248\u672C ${ot(m.lastCheck.latestVersion)}`):y("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(m){let k=m.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=k,y(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${k}`,{isError:!0})}finally{r=!1,B()}}}async function N(){if(!i||!i.lastCheck?.canApply||b||f)return;let m=i.activeMergeCount>0||i.activeTestCount>0;if(!(v&&m&&!await _e(`\u5F53\u524D\u4ECD\u6709 ${i.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${i.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){$=i.bootId,b=!0,H=null,u=null,B();try{let k=await e.applyUpdate(v);if(h(k),k.bootId&&$&&k.bootId!==$){T(k);return}k.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Jt.has(k.state)?(B(),S()):(b=!1,$=null,B(),k.state==="Failed"&&k.errorMessage&&y(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${k.errorMessage}`,{isError:!0}))}catch(k){let d=k.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";b=!1,$=null,u=d,B(),y(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${d}`,{isError:!0})}}}async function K(){if(!l){l=!0,B();try{let m=await e.cancelUpdate();h(m),Jt.has(m.state)||(_(),b=!1,$=null,J(!1)),y("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(m){y(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${m.message}`,{isError:!0})}finally{l=!1,B()}}}async function O(){if(!c){c=!0,B();try{let m=await e.dismissUpdateResult();h(m)}catch(m){y(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${m.message}`,{isError:!0})}finally{c=!1,B()}}}function B(){if(!Tt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let D=n.querySelector("#updateRetryLoadBtn");D&&(D.onclick=()=>{E()});return}let m=i,k=m.installMode==="ReleaseBundle",d=k?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',I=Et(m.currentCommit),M=r||f||Jt.has(m.state),P=f||Jt.has(m.state),X=!f&&qo.has(m.state),V=k?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(m.effectiveFeedUrl||m.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${M?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(m.gitBranch||"\u672A\u77E5\u5206\u652F")}${m.gitUpstream?` \u2192 ${s(m.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,Z="";if(m.lastResult){let D=m.lastResult,ce=D.rolledBack||!D.succeeded?"banner-err":"banner-ok",ve=D.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(D.fromVersion)}`:D.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${ot(D.fromVersion)} \u2192 ${ot(D.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${ot(D.fromVersion)} \u2192 ${ot(D.toVersion)}\uFF09`;Z=`
        <div class="banner ${ce} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(ve)}</strong></div>
            ${D.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(D.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(De(D.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let oe=H||u||(m.state==="Failed"?m.errorMessage:null),ge=oe?`<div class="banner banner-err">${s(oe)}</div>`:"",z="";if(P){let D=Vo(m,f),G=D.percent!==null?`${Math.max(2,Math.min(100,D.percent))}%`:"100%",ce=f||m.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",ve=f||m.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=f||m.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${m.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";z=`
        <div class="${ve}">
          <div class="test-progress-head">
            <span><strong>${s(D.title)}</strong></span>
            <span class="test-progress-meta">${s(D.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ce}" style="width:${G};"></span>
          </div>
          ${he}
          ${X?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let se="",ne=m.lastCheck;if(ne&&!f&&m.state!=="Switching")if(!ne.hasUpdate)se=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(ot(ne.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(De(ne.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let D=[];ne.assetSizeBytes&&D.push(`<span class="tag">\u5305\u4F53\u79EF ${s(Yn(ne.assetSizeBytes))}</span>`),ne.latestCommit&&D.push(`<span class="tag mono">${s(Et(ne.latestCommit))}</span>`),!k&&ne.behindCount>0&&D.push(`<span class="tag tag-hash">\u843D\u540E ${ne.behindCount} \u63D0\u4EA4</span>`),!k&&ne.aheadCount>0&&D.push(`<span class="tag tag-warn">\u9886\u5148 ${ne.aheadCount} \u63D0\u4EA4</span>`),!k&&ne.dirtyFileCount>0&&D.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${ne.dirtyFileCount} \u9879</span>`),ne.publishedAtUtc&&D.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(De(ne.publishedAtUtc))}</span>`);let G=m.activeMergeCount>0||m.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${m.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${m.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",ce=ne.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(ne.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,ve=ne.canApply&&!P?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${v?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";se=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(De(ne.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(ot(ne.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(ot(ne.latestVersion))}</strong>
              ${D.join("")}
            </div>
            ${ne.releaseNotes?`<pre class="update-notes-pre">${s(ne.releaseNotes)}</pre>`:""}
            ${G}
            ${ce}
            ${ve}
          </div>
        `}else!ne&&!P&&(se=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let we=!!(ne?.hasUpdate&&ne?.canApply&&!M),ye=!!ne?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(ot(m.currentVersion))}</span>
            ${I?`<span class="tag mono" title="${s(m.currentCommit)}">${s(I)}</span>`:""}
            ${d}
          </div>
          ${m.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(De(m.builtAtUtc))}</span>`:""}
        </div>
        ${m.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(m.installDirectory)}</div>`:""}
        ${V}
      </div>

      ${Z}
      ${ge}
      ${z}
      ${se}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${M?"disabled":""}>
          ${le("refresh",13)}<span>${r?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
        </button>
        <div class="action-bar">
          ${ye?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${we?"":"disabled"}>
              ${le("download",13)}<span>\u4E00\u952E\u4E0B\u8F7D\u5E76\u70ED\u66F4\u65B0</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">\u5173\u95ED</button>
        </div>
      </div>
    `;let pe=n.querySelector("#updateEditFeedBtn");pe&&(pe.onclick=()=>{j(),t.onOpenUpdateFeedSettings()});let ie=n.querySelector("#updateDismissResultBtn");ie&&(ie.onclick=()=>{O()});let fe=n.querySelector("#updateCancelBtn");fe&&(fe.onclick=()=>{K()});let W=n.querySelector("#updateForceDuringMergeCb");W&&(W.onchange=()=>{v=W.checked});let Q=n.querySelector("#updateCheckBtn");Q&&(Q.onclick=()=>{U()});let C=n.querySelector("#updateApplyBtn");C&&(C.onclick=()=>{N()});let Y=n.querySelector("#updateCloseFootBtn");Y&&(Y.onclick=j)}return{open(){Ee("updateModal"),B(),E()},close:j,async loadInitialStatus(){try{let m=await e.getUpdateStatus();if(h(m),Jt.has(m.state)&&(m.state!=="Checking"&&(b=!0,$=m.bootId),m.state==="Switching"&&J(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),S()),!q&&m.lastResult){q=!0;let k=m.lastResult;k.rolledBack?y(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(k.fromVersion)}${k.message?`\uFF1A${k.message}`:""}`,{isError:!0,durationMs:12e3}):k.succeeded?y(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${ot(k.toVersion)}`,{durationMs:6e3}):y(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${k.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return m}catch{return null}}}}var _o=600,Sa=6e4;function zo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} \u5C0F\u65F6 ${o} \u5206\u949F`:`${i} \u5C0F\u65F6`;let r=Math.floor(i/24),l=i%24;return l>0?`${r} \u5929 ${l} \u5C0F\u65F6`:`${r} \u5929`}function Ma(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,l=null,c="normal",v=null,u=null,b=null,$,f=!1,A=()=>{xe("systemModal")};Ae({id:"systemModal",onClose:A}),a.onclick=A;let H=()=>{$!==void 0&&(window.clearTimeout($),$=void 0)},x=(p,S)=>{c=p,t.onLifecycleModeChange(p,S)},F=()=>{H(),$=window.setTimeout(()=>{q()},_o)};async function q(){if(!(f||c!=="restarting")){f=!0;try{let p=await e.getSystemStatus();if(v&&p.bootId&&p.bootId!==v){H(),i=p,r=null,b=null,v=null,u=null,l=null,x("normal"),e.resumeAutoSync(),Tt("systemModal")&&T(),y(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=Sa){H(),b="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",x("normal"),Tt("systemModal")&&T(),y(b,{isError:!0});return}F()}catch{if((u?Date.now()-u:0)>=Sa){H(),b="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",x("normal"),Tt("systemModal")&&T(),y(b,{isError:!0});return}F()}finally{f=!1}}}async function j(){if(c!=="restarting"){o=!0,r=null,Tt("systemModal")&&T();try{i=await e.getSystemStatus(),r=null,b=null,c==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(p){r=p.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,Tt("systemModal")&&T()}}}function J(p){if(!p)return"";let S=[];return p.runningTaskCount>0&&S.push(`${p.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),p.activeMergeCount>0&&S.push(`${p.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),p.activeTestCount>0&&S.push(`${p.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),S.join("\u3001")}async function _(){if(l||c==="restarting")return;let p=J(i),S=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await _e(S,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){l="restart",r=null,b=null,v=i?.bootId||null,T();try{let U=await e.restartSystem();!v&&U.bootId&&(v=U.bootId),l=null,u=Date.now(),x("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),T(),F()}catch(U){l=null;let N=U.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";r=N,T(),y(`\u91CD\u542F\u5931\u8D25\uFF1A${N}`,{isError:!0})}}}async function g(){if(l||c==="restarting")return;let p=J(i),S=p?`\u5F53\u524D\u4ECD\u6709 ${p}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await _e(S,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){l="shutdown",r=null,b=null,T();try{await e.shutdownSystem(),l=null,H(),e.stopAutoSync(),x("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),T(),y("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(U){l=null;let N=U.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";r=N,T(),y(`\u5173\u95ED\u5931\u8D25\uFF1A${N}`,{isError:!0})}}}async function h(){if(!o){o=!0,r=null,T();try{let p=await e.getSystemStatus();i=p,x("normal"),e.resumeAutoSync(),y(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${p.pid}\uFF09`),await t.onRestartCompleted()}catch(p){r=p.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",y("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,Tt("systemModal")&&T()}}}function T(){let p=i,S=c==="restarting",E=c==="stopped",U=!!p?.isUpdating,N=S||E||U||l!==null,K=p?`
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
              <span title="\u542F\u52A8\u4E8E ${s(De(p.startedAtUtc))}">${s(zo(p.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",O="";if(S)O=`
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
      `;else if(E)O=`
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
      `;else if(U)O=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let P=J(p);P&&(O=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(P)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let B=b||r,m=B?`<div class="banner banner-err">${s(B)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${K}
        ${O}
        ${m}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${le("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${N?"disabled":""}>
              ${le("refresh",13)}<span>${l==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${le("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${N?"disabled":""}>
              ${le("power",13)}<span>${l==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${E?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||S?"disabled":""}>
              ${le("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let k=n.querySelector("#systemRestartBtn");k&&(k.onclick=()=>{_()});let d=n.querySelector("#systemShutdownBtn");d&&(d.onclick=()=>{g()});let I=n.querySelector("#systemRefreshBtn");I&&(I.onclick=()=>{j()});let M=n.querySelector("#systemReconnectBtn");M&&(M.onclick=()=>{h()})}return{open(){Ee("systemModal"),T(),c!=="restarting"&&c!=="stopped"&&j()},reconnect(){return h()},getMode(){return c}}}var Yt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function xa(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Ia(e,t={}){let n=xa(t.initialColor||Yt[0]);e.innerHTML=`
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
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(c,v)=>{n=xa(c,n),a.value=n,o.value=n,i.style.background=n;for(let u of r)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);v&&t.onChange?.(n)};a.addEventListener("input",()=>{l(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&l(c,!0)}),o.addEventListener("blur",()=>{l(o.value,!0)});for(let c of r)c.onclick=()=>{l(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>l(c,!1)}}function Pa(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),v=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),b=document.getElementById("tagDefaultPreset"),$=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),A=document.getElementById("tagWorkflowMeta"),H=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),F=document.getElementById("tagSortOrder"),q=document.getElementById("tagDeletePolicy"),j=Ia(c,{initialColor:Yt[0]}),J=null,_=null,g=null,h=[],T=[],p={},S=0,E=async(m=!0,k)=>{let d=++S;p=m?{...p,...mt(H)}:{};let I=k!==void 0?k||"":f.value;I&&!Array.from(f.options).some(P=>P.value===I)&&(f.innerHTML=`<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option><option value="${s(I)}">${s(I)}</option>`,f.value=I);try{h=await Lt(e,J?.activeRepositoryId)}catch{h=[]}if(d!==S)return;f.innerHTML=Ct(h,I,"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09"),f.value=I;let M=h.find(P=>P.canonicalRef===I);if(A.textContent=M?[M.description,M.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!I){T=[],H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{T=await At(e,I)}catch{T=[]}d===S&&(H.innerHTML=Ot(T,p,!1,"tag"))},U=(m,k="")=>{if(!J)return;let d=St(J.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...d.filter(P=>P.tag.id!==m).map(P=>`<option value="${P.tag.id}">${"\u3000".repeat(P.depth)}${s(P.tag.name)}</option>`)].join("");let I=Xe(J);g?g.setState({boardState:J,adapterName:I,value:k,includeTierOptions:!0}):g=gt(u,{transport:e,boardState:J,adapterName:I,value:k,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let M=[...new Set(["default",...J.config.verifyPresets||[],"skip"])];b.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...M.map(P=>`<option value="${s(P)}">${P==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":P==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(P)}</option>`)].join("")},N=(m=null)=>{_=null,o.textContent=m?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${m}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),j.setValue(Yt[0]),F.value="0",$.value="",p={},f.innerHTML='<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',f.value="",U(null,""),l.value=m?String(m):"",E(!1,"")},K=m=>{_=m.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${m.id}\uFF1A${m.name}`,U(m.id,m.defaultModel||""),r.value=m.name,l.value=m.parentId?String(m.parentId):"",j.setValue(m.color||Yt[0]),v.value=m.description||"",b.value=m.defaultVerifyPreset||"",$.value=m.defaultRequireWalkthrough===!0?"true":m.defaultRequireWalkthrough===!1?"false":"",p=m.defaultWorkflowInputs?{...m.defaultWorkflowInputs}:{},x.value=m.promptHint||"",F.value=String(m.sortOrder||0),E(!0,m.defaultWorkflowId||"")},O=()=>{if(!J)return;let m=St(J.snapshot.tags||[]);if(m.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=m.map(({tag:d,depth:I})=>`
      <div class="tag-tree-row" style="padding-left:${I*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(d.color)};"></span>
          <strong>${s(d.name)}</strong>
          ${d.defaultModel?`<span class="tag">${s(d.defaultModel)}</span>`:""}
          ${d.defaultVerifyPreset?`<span class="tag">${s(d.defaultVerifyPreset)}</span>`:""}
          ${d.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Bt(d.defaultWorkflowId))}</span>`:""}
          ${d.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':d.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${d.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${d.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${d.id}">\u5220</button>
        </div>
      </div>
    `).join("");let k=new Map((J.snapshot.tags||[]).map(d=>[d.id,d]));a.querySelectorAll("[data-add-child]").forEach(d=>{d.onclick=()=>N(Number(d.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(d=>{d.onclick=()=>{let I=k.get(Number(d.dataset.editTag));I&&K(I)}}),a.querySelectorAll("[data-del-tag]").forEach(d=>{d.onclick=()=>{let I=Number(d.dataset.delTag);(async()=>{try{await e.deleteTag(I,q.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),_===I&&N(),await t()}catch(M){y(`\u5220\u9664\u5931\u8D25\uFF1A${M.message}`)}})()}})},B=()=>{g?.destroy(),g=null,xe("tagModal")};return Ae({id:"tagModal",onClose:B}),document.getElementById("closeTagModalBtn").onclick=B,document.getElementById("resetTagFormBtn").onclick=()=>N(),f.onchange=()=>{p={},E(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let m=await e.seedDefaultTags();y(m.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${m.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(m){y(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${m.message}`)}})()},i.addEventListener("submit",m=>{m.preventDefault(),(async()=>{try{let k=l.value?Number(l.value):null,d={name:r.value.trim(),color:j.getValue()||Yt[0],description:v.value.trim(),sortOrder:Number(F.value)||0},I=g?.getValue()||"",M=f.value?Ut({...p,...mt(H)}):void 0;_!==null?(k!==null?d.parentId=k:d.clearParentId=!0,I?d.defaultModel=I:d.clearDefaultModel=!0,b.value?d.defaultVerifyPreset=b.value:d.clearDefaultVerifyPreset=!0,$.value==="true"?d.defaultRequireWalkthrough=!0:$.value==="false"?d.defaultRequireWalkthrough=!1:d.clearDefaultRequireWalkthrough=!0,f.value?(d.defaultWorkflowId=f.value,M?d.defaultWorkflowInputs=M:d.clearDefaultWorkflowInputs=!0):(d.clearDefaultWorkflowId=!0,d.clearDefaultWorkflowInputs=!0),x.value.trim()?d.promptHint=x.value.trim():d.clearPromptHint=!0,await e.updateTag(_,d),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(k!==null&&(d.parentId=k),I&&(d.defaultModel=I),b.value&&(d.defaultVerifyPreset=b.value),$.value==="true"?d.defaultRequireWalkthrough=!0:$.value==="false"&&(d.defaultRequireWalkthrough=!1),f.value&&(d.defaultWorkflowId=f.value,M&&(d.defaultWorkflowInputs=M)),x.value.trim()&&(d.promptHint=x.value.trim()),await e.createTag(d),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),N(),await t()}catch(k){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${k.message}`)}})()}),{open(m){J=m,N(),O(),Ee("tagModal",{focusSelector:"#tagName"})},refresh(m){J=m,n.classList.contains("hidden")||(g?.setState({boardState:m}),O())}}}function Ea(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),l=document.getElementById("inDesc"),c=document.getElementById("inPriority"),v=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),b=document.getElementById("taskWorkflowWrap"),$=document.getElementById("inWorkflowId"),f=document.getElementById("inWorkflowMeta"),A=document.getElementById("inWorkflowInputsHost"),H=document.getElementById("inAutoMerge"),x=document.getElementById("inParentTask"),F=document.getElementById("taskTierShortcutHost"),q=document.getElementById("inAdapter"),j=document.getElementById("inModelSelectorHost"),J=document.getElementById("inPreset"),_=document.getElementById("inRequireWalkthrough"),g=document.getElementById("publishFieldWrap"),h=document.getElementById("inPublish"),T=document.getElementById("tagPicker"),p=document.getElementById("depSearchInput"),S=document.getElementById("depShowDone"),E=document.getElementById("depSelectedChips"),U=document.getElementById("depPicker"),N=document.getElementById("submitTaskBtn"),K=document.getElementById("taskAddImgBtn"),O=document.getElementById("taskAddFileBtn"),B=document.getElementById("taskAttImageInput"),m=document.getElementById("taskAttFileInput"),k=document.getElementById("taskAttDropZone"),d=document.getElementById("taskAttEmptyHint"),I=document.getElementById("taskAttList"),M=null,P=null,X=new Set,V=new Set,Z=[],oe=new Set,ge=0,z=!1,se=!1,ne=!1,we=!1,ye=!1,pe=null,ie=!0,fe="",W=null,Q=[],C=[],Y={},D=0;_.onchange=()=>{ne=!0};let G=()=>!!P?.workflowRunId,ce=async(ue=!0,te)=>{let ke=v.value==="Workflow",Ie=G();if(u.classList.toggle("hidden",!Ie),v.disabled=Ie,$.disabled=Ie,b.classList.toggle("hidden",!ke),!ke){f.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let Ne=++D;Y=ue?{...Y,...mt(A)}:{};let Le=te!==void 0?te||"":$.value||P?.workflowId||"";Le&&!Array.from($.options).some(be=>be.value===Le)&&($.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Le)}">${s(Le)}</option>`,$.value=Le);try{Q=await Lt(e,M?.activeRepositoryId)}catch{Q=[]}if(Ne!==D)return;$.innerHTML=Ct(Q,Le),$.value=Le;let de=Q.find(be=>be.canonicalRef===Le);if(f.textContent=de?[de.description,de.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):Le?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!Le){C=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{C=await At(e,Le)}catch{C=[]}Ne===D&&(A.innerHTML=Ot(C,Y,Ie,"task"))},ve=()=>{rn(F,M,{adapterName:q.value,model:pe||W?.getValue()||""},{onSelectTier:(te,ke)=>{if(z=!0,ie=!1,pe=te,ke.isConfigured){if(M?.adapters?.some(Ie=>Ie.name.toLowerCase()===ke.adapterName.toLowerCase())){let Ie=M.adapters.find(Ne=>Ne.name.toLowerCase()===ke.adapterName.toLowerCase()).name;q.value=Ie}et(q.value,ke.model)}else et(q.value,te),y(`${te.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);ve()},onOpenTierConfig:n?()=>{n()}:void 0});let ue=F.querySelector(".tier-shortcut-bar");if(ue&&M){let te=Xe(M),ke=M.config?.defaultModel||"pro",Ie=document.createElement("button");Ie.type="button",Ie.className=`btn btn-xs${ie?" btn-primary":""}`,Ie.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${te} / ${ke}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,Ie.textContent=ie?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Ie.onclick=()=>{z=!0,ie=!0,pe=null,q.value=te,et(te,ke)},ue.appendChild(Ie)}},he=()=>JSON.stringify({title:r.value,desc:l.value,priority:c.value,mode:v.value,workflowId:$.value,workflowInputs:v.value==="Workflow"?{...Y,...mt(A)}:{},autoMerge:H.value,parent:x.value,adapter:q.value,model:W?.getValue()||"",preset:J.value,walkthrough:_.checked,publish:h.checked,deps:[...X].sort((ue,te)=>ue-te),tags:[...V].sort((ue,te)=>ue-te),attIds:Z.map(ue=>ue.id)}),Oe=()=>a.classList.contains("hidden")?!1:ge>0||oe.size>0?!0:he()!==fe,Be=()=>{d.classList.toggle("hidden",Z.length>0||ge>0);let ue=ge>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${ge} \u4E2A\u9644\u4EF6...</span>`:"";I.innerHTML=Fn(Z,e)+ue,dn(I,Z,e,{onRemovePending:async te=>{Z=Z.filter(ke=>ke.id!==te.id),Be(),oe.has(te.id)&&(oe.delete(te.id),await e.deleteAttachment(te.id).catch(()=>{}))}})},Ue=async ue=>{if(ue.length!==0){ge+=ue.length,Be();try{let te=await $n(ue,e,{maxCount:50,currentCount:Z.length});for(let ke of te)Z.push(ke),oe.add(ke.id);te.length>0&&y(`\u5DF2\u6DFB\u52A0 ${te.length} \u4E2A\u9644\u4EF6`)}catch(te){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${te.message}`)}finally{ge=Math.max(0,ge-ue.length),Be()}}};K.onclick=()=>{B.value="",B.click()},O.onclick=()=>{m.value="",m.click()},B.onchange=()=>{let ue=B.files?Array.from(B.files):[];ue.length>0&&Ue(ue)},m.onchange=()=>{let ue=m.files?Array.from(m.files):[];ue.length>0&&Ue(ue)},qt(k,ue=>{Ue(ue)}),qt(l,ue=>{Ue(ue)}),l.addEventListener("paste",ue=>{let te=ln(ue.clipboardData);te.length>0&&(ue.preventDefault(),Ue(te))});let et=(ue,te)=>{if(!M)return;let ke=M.modelsByAdapter?.[ue]||[],Ie=te||ke[0]?.modelId||"";W?W.setState({boardState:M,adapterName:ue,value:Ie}):W=gt(j,{transport:e,boardState:M,adapterName:ue,value:Ie,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{z=!0,ie=!1,pe=null,ve()}}),ve()},ft=()=>{if(!M)return;let ue=St(M.snapshot.tags||[]);if(ue.length===0){T.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}T.innerHTML=ue.map(({tag:te,depth:ke})=>{let Ie=V.has(te.id)?"checked":"",Ne=[te.defaultModel?`\u6A21\u578B:${te.defaultModel}`:"",te.defaultVerifyPreset?`\u9A8C\u8BC1:${te.defaultVerifyPreset}`:"",te.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${te.defaultWorkflowId}`:"",te.defaultRequireWalkthrough===!0?"\u9700WT":te.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ke*14+4}px;">
          <input type="checkbox" value="${te.id}" ${Ie} />
          <span class="color-dot" style="background:${s(te.color)};"></span>
          <span>${s(te.name)}</span>
          ${Ne?`<span class="task-id">(${s(Ne)})</span>`:""}
        </label>
      `}).join(""),T.querySelectorAll('input[type="checkbox"]').forEach(te=>{te.onchange=()=>{let ke=Number(te.value);te.checked?V.add(ke):V.delete(ke),!P&&M&&kt(M.snapshot.tags)}})},kt=ue=>{let te=new Map(ue.map(de=>[de.id,de])),ke=null,Ie=null,Ne=null,He=null,Le=null;for(let de of V){let be=de,Ve=new Set;for(;be&&!Ve.has(be);){Ve.add(be);let Se=te.get(be);if(!Se)break;!ke&&Se.defaultModel&&(ke=Se.defaultModel),!Ie&&Se.defaultVerifyPreset&&(Ie=Se.defaultVerifyPreset),!He&&Se.defaultWorkflowId?(He=Se.defaultWorkflowId,Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(Le={...Se.defaultWorkflowInputs})):!Le&&Se.defaultWorkflowInputs&&Object.keys(Se.defaultWorkflowInputs).length>0&&(Le={...Se.defaultWorkflowInputs}),Ne===null&&typeof Se.defaultRequireWalkthrough=="boolean"&&(Ne=Se.defaultRequireWalkthrough),be=Se.parentId}}if(!z&&ke){let de=kn(ke);if(de&&M){ie=!1,pe=de;let be=bn(M,de);if(be.isConfigured){let Ve=M.adapters.find(Se=>Se.name.toLowerCase()===be.adapterName.toLowerCase());Ve&&(q.value=Ve.name),et(q.value,be.model)}else et(q.value,ke)}else ie=!1,pe=null,et(q.value,ke)}else if(!z&&!ke&&M){ie=!0,pe=null;let de=Xe(M);q.value=de,et(de,M.config?.defaultModel||"pro")}if(!se&&Ie&&(J.value=Ie),!ne){let de=!!x.value;_.checked=de?!1:Ne!==null?Ne:!!M?.config?.requireWalkthroughByDefault}!we&&!ye&&(He?(v.value="Workflow",Y=Le?{...Le}:{},ce(!0,He)):v.value==="Workflow"&&(v.value="AutoImplement",$.value="",Y={},ce(!1,"")))},me=()=>{if(!M)return;let ue=M.snapshot.tasks,te=new Map((M.snapshot.tags||[]).map(de=>[de.id,de])),ke=new Map(ue.map(de=>[de.id,de])),Ie=p.value.trim().toLowerCase(),Ne=S.checked,He=P?.id??-1;X.size===0?E.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(E.innerHTML=[...X].map(de=>{let be=ke.get(de),Ve=be?`#${be.id} ${be.title}`:`#${de}`;return`<span class="chip">#${de} ${s(be?be.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${de}" title="${s(Ve)}">\xD7</button></span>`}).join(""),E.querySelectorAll("[data-remove-dep]").forEach(de=>{de.onclick=()=>{X.delete(Number(de.dataset.removeDep)),me()}}));let Le=ue.filter(de=>!de.isArchived&&de.id!==He&&de.status!=="Cancelled").filter(de=>Ne||de.status!=="Done"||X.has(de.id)).filter(de=>{if(!Ie)return!0;let be=Ie.startsWith("#")?Ie.slice(1):Ie,Ve=(de.tagIds||[]).map(Se=>te.get(Se)?.name||"").join(" ").toLowerCase();return String(de.id).includes(be)||de.title.toLowerCase().includes(Ie)||(tt[de.status]||de.status).toLowerCase().includes(Ie)||Ve.includes(Ie)}).sort((de,be)=>{let Ve=de.status==="Done"?1:0,Se=be.status==="Done"?1:0;return Ve!==Se?Ve-Se:be.id-de.id});U.innerHTML=Le.length>0?Le.slice(0,80).map(de=>{let be=X.has(de.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${de.id}" ${be} />
              <span class="status-badge st-${s(de.status)}">${s(tt[de.status]||de.status)}</span>
              <span class="task-key task-key-sm">#${de.id}</span>
              <span class="picker-text">${s(de.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',U.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let be=Number(de.value);de.checked?X.add(be):X.delete(be),me()}})};q.onchange=()=>{z=!0,ie=!1,pe=null;let ue=q.value,te=W?.getValue()||"",ke=M?.modelsByAdapter?.[ue]||[],Ie=ke.some(Ne=>Ne.modelId.toLowerCase()===te.toLowerCase());et(ue,Ie?te:ke[0]?.modelId||te)},J.onchange=()=>{se=!0},v.onchange=()=>{we=!0,ce(!0)},$.onchange=()=>{ye=!0,Y={},ce(!1,$.value)},x.onchange=()=>{!P&&M&&kt(M.snapshot.tags)},p.oninput=me,S.onchange=me;let Ce=(ue,te,ke,Ie,Ne,He)=>{M=ue,q.innerHTML=ue.adapters.map(be=>`<option value="${s(be.name)}">${s(be.displayName||be.name)} (${be.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),q.value=Ie;let Le=[...new Set(["default",...ue.config.verifyPresets||[],"skip"])];J.innerHTML=Le.map(be=>`<option value="${s(be)}">${be==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":be==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(be)}</option>`).join(""),J.value=Le.includes(He)?He:"default";let de=ue.snapshot.tasks.filter(be=>!be.isArchived&&be.id!==te&&be.status!=="Cancelled");x.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...de.map(be=>`<option value="${be.id}">#${be.id} [${s(tt[be.status]||be.status)}] ${s(be.title)}</option>`)].join(""),x.value=ke?String(ke):"",et(Ie,Ne),p.value="",S.checked=!1,ft(),me()},Qe=(ue,te=null,ke)=>{P=null,z=!1,se=!1,ne=!1,we=!1,ye=!1,ie=!0,pe=null,X=new Set,V=new Set,Z=[],oe=new Set,ge=0,C=[],Y={},i.textContent=te?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${te}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",N.textContent="\u521B\u5EFA\u5DE5\u5355",g.classList.remove("hidden"),o.reset(),c.value="50",v.value="AutoImplement",v.disabled=!1,$.disabled=!1,$.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value="",H.value=ue.config.autoMergeByDefault?"true":"false",_.checked=te?!1:!!ue.config.requireWalkthroughByDefault,h.checked=!0,Ce(ue,null,te,Xe(ue),ue.config.defaultModel||"pro","default"),ce(!1,""),Be(),ke?.title&&(r.value=ke.title),ke?.description&&(l.value=ke.description),fe=he(),Ee("taskModal",{focusSelector:"#inTitle"})},je=(ue,te,ke)=>{if(P=te,z=!1,se=!0,ne=!0,we=!0,ye=!!te.workflowId,C=[],Y=te.workflowInputs?{...te.workflowInputs}:{},ie=te.modelSource==="default",pe=te.modelSource?.startsWith("tier:")?kn(te.modelSource.slice(5)):null,X=new Set(te.dependencyIds||[]),V=new Set(te.tagIds||[]),Z=ke?[...ke]:[],oe=new Set,ge=0,i.textContent=`\u7F16\u8F91\u5DE5\u5355 #${te.id}`,N.textContent="\u4FDD\u5B58\u4FEE\u6539",g.classList.add("hidden"),r.value=te.title,l.value=te.description,c.value=String(te.priority),!Array.from(v.options).some(He=>He.value===te.executionMode)&&te.executionMode){let He=document.createElement("option");He.value=te.executionMode,He.textContent=te.executionMode,He.hidden=!0,v.appendChild(He)}v.value=te.executionMode||"AutoImplement";let Ne=te.workflowId||"";if($.innerHTML=Ne?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Ne)}">${s(Ne)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value=Ne,H.value=te.autoMerge?"true":"false",_.checked=!!te.requireWalkthrough,Ce(ue,te.id,te.parentTaskId??null,te.adapterName,te.model,te.verifyPreset),ce(!0,Ne),Be(),fe=he(),Ee("taskModal",{focusSelector:"#inTitle"}),!ke){let He=te.id;e.getTask(He).then(Le=>{if(P?.id===He&&Le.detail.attachments){let de=Z.filter(be=>oe.has(be.id));Z=[...Le.detail.attachments,...de],Be(),fe=he()}}).catch(()=>{})}},Fe=()=>{let ue=[...oe];oe.clear();for(let te of ue)e.deleteAttachment(te).catch(()=>{})},ze=()=>{Fe(),W?.destroy(),W=null,xe("taskModal"),P=null,Z=[]};return Ae({id:"taskModal",onClose:ze,hasUnsavedChanges:Oe,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ze,document.getElementById("cancelTaskModalBtn").onclick=ze,o.addEventListener("submit",ue=>{ue.preventDefault(),(async()=>{try{let te=q.value,ke=W?.getValue()||"",Ie=!!W?.isCustomValue(),Ne=!!W?.shouldSaveCustom();if(!ke){y("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(Ie&&Ne&&await e.saveModel(te,ke,ke,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),ge>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let He=x.value,Le=He?Number(He):void 0,de=Z.map(Je=>Je.id),be=G();if(v.value==="Workflow"&&!$.value&&!be){y("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Ve;if(!be&&v.value==="Workflow"&&$.value){let Je={...Y,...mt(A)};for(let zt of C)if(zt.required&&!(Je[zt.name]??"").trim()){y(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${zt.name}`);return}Ve=Ut(Je)}let Se={title:r.value.trim(),description:l.value.trim(),priority:Number(c.value),executionMode:v.value,autoMerge:H.value==="true",requireWalkthrough:_.checked,verifyPreset:J.value,dependencyIds:[...X],tagIds:[...V],attachmentIds:de};if(P)be?delete Se.executionMode:v.value==="Workflow"&&$.value?(Se.workflowId=$.value,Ve?Se.workflowInputs=Ve:P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)):(P.workflowId&&(Se.clearWorkflowId=!0),P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Se.clearWorkflowInputs=!0)),z&&(ie?Se.useDefaultModel=!0:pe?(Se.adapterName="auto",Se.model=pe):(Se.adapterName=te,Se.model=ke)),Le?Se.parentTaskId=Le:Se.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(P.status)||delete Se.dependencyIds,await e.updateTask(P.id,Se),oe.clear(),y(`\u5DE5\u5355 #${P.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{ie||(pe?(Se.adapterName="auto",Se.model=pe):z&&(Se.adapterName=te,Se.model=ke)),Le&&(Se.parentTaskId=Le),v.value==="Workflow"&&$.value&&(Se.workflowId=$.value,Ve&&(Se.workflowInputs=Ve)),Se.publishImmediately=h.checked;let Je=await e.createTask(Se);oe.clear(),y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${Je.id}`)}ze(),await t()}catch(te){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${te.message}`)}})()}),{openCreate:Qe,openEdit:je,refresh:ue=>{M=ue,a.classList.contains("hidden")||(W?.setState({boardState:ue}),ve())},close:ze}}function Ba(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),c="radar",v=null,u=null,b=null,$="",f="",A=!1,H="Tools/Testing/SmartTest.json",x=!1,F=()=>{a.classList.toggle("active",c==="radar"),i.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},q=()=>{if(F(),x&&!v&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?j():c==="slow"?J():_()},j=()=>{if(!v){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let S=v.latestProfile,E=v.activeDiagnostics||[],U=v.recentRuns||[],N=(v.flakyTests||[]).filter(P=>P.flakyTransitions>0).length,K=S?`${S.effectiveParallelism.toFixed(2)}x (${Math.round(S.parallelismEfficiencyRatio*100)}%)`:"-",O=S?qe(S.wallDurationMs):"-",B=S?`${S.totalCases} \u9879\uFF08${S.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",m=E.length>0?E.map(P=>`
            <div class="prof-diag-card ${P.severity==="Error"?"prof-diag-err":P.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(P.code)}</span>
                <strong>${s(P.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(P.message)}</div>
              ${P.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(P.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',k=S&&S.stepProfiles.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${S.taskId} \xB7 ${s(S.runId)}\uFF09</span></div>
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
              ${S.stepProfiles.map(P=>`
                <tr class="${P.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(P.stepCommand)}">${P.isSerialBottleneck?"\u26A0 ":""}${s(P.shortLabel)}</td>
                  <td>${s(qe(P.wallDurationMs))}</td>
                  <td>${P.cumulativeCaseDurationMs>0?s(qe(P.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${P.allocatedCores} \u6838</td>
                  <td>${P.effectiveParallelism>0?`${P.effectiveParallelism.toFixed(2)}x`:"-"}</td>
                  <td>${P.totalCases>0?`${P.totalCases}${P.failedCases>0?` (${P.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",d=Math.max(1,...U.map(P=>P.wallDurationMs)),I=U.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${U.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${U.slice().reverse().map(P=>{let X=Math.max(4,Math.round(P.wallDurationMs/d*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${P.taskId} \xB7 ${s(P.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${P.failedCases>0?"is-fail":""}" style="width:${X}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(qe(P.wallDurationMs))} \xB7 ${P.effectiveParallelism.toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(O)}</div>
          <div class="prof-kpi-sub">${s(B)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(K)}</div>
          <div class="prof-kpi-sub">${S?`\u914D\u989D ${S.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${E.length}</div>
          <div class="prof-kpi-sub">${v.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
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
      <div class="stack-sm">${m}</div>
      ${k}
      ${I}
    `;let M=document.getElementById("profCreateOptTaskBtn");M&&(M.onclick=()=>{let P=[];if(E.length>0){P.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let X of E)P.push(`- [${X.code}] ${X.title}: ${X.message}${X.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${X.suggestion}\uFF09`:""}`);P.push("")}if((v?.slowestSuites||[]).length>0){P.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let X of(v?.slowestSuites||[]).slice(0,8))P.push(`- ${X.suiteKey}: \u4E2D\u4F4D ${(X.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${X.sharePercent}% / ${X.caseCount} \u7528\u4F8B\uFF09`)}p(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",P.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},J=()=>{let S=v?.slowestSuites||[],E=v?.latestProfile?.topSlowCases||[],U=v?.flakyTests||[],N=S.length>0?`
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
              ${S.map(B=>{let m=B.deltaVsBaselineMs?`${B.deltaVsBaselineMs>0?"+":""}${qe(B.deltaVsBaselineMs)}`:"-",k=(B.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(B.suiteKey)}</td>
                    <td>${s(qe(B.medianDurationMs))}</td>
                    <td>${s(qe(B.latestDurationMs))}</td>
                    <td ${k}>${s(m)}</td>
                    <td>${B.caseCount}</td>
                    <td>${B.sharePercent.toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',K=E.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${E.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${E.map(B=>`
                <tr>
                  <td class="mono">${s(B.suiteKey)}</td>
                  <td class="mono">${s(B.caseName)}</td>
                  <td>${s(qe(B.durationMs))}</td>
                  <td>${s(B.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",O=U.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${U.map(B=>`
                <tr>
                  <td class="mono">${s(`${B.suiteKey}.${B.caseName}`)}</td>
                  <td><strong style="color:${B.flakyTransitions>0?"var(--warn)":"inherit"};">${B.flakyTransitions}</strong></td>
                  <td>${B.passCount} / ${B.failCount}</td>
                  <td class="text-muted">${s(B.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">\u6682\u672A\u53D1\u73B0\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u7684\u4E0D\u7A33\u5B9A\u7528\u4F8B\u3002</div>';n.innerHTML=`
      <div class="prof-section-head"><span>\u5386\u53F2\u6700\u6162\u6D4B\u8BD5\u7C7B / \u5957\u4EF6\u6392\u884C</span></div>
      ${N}
      ${K}
      ${O}
    `},_=()=>{let S=u?.configHealth||v?.configHealth,E=S?`${S.status}${S.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",U=u?.previewSteps||[],N=(b?.projectGraph?.length?b.projectGraph:u?.projectGraph)||[],K=b?JSON.stringify(b.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(E)}</strong>
          ${S?.preset?`<span class="tag">preset: ${s(S.preset)}</span>`:""}
          ${S?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${s(S?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${s(S?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${S?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${S.warnings.map(s).join("\uFF1B")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${A?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${U.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${U.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${U.map(M=>`
                <tr>
                  <td>${M.index}</td>
                  <td>${s(M.shortLabel)}</td>
                  <td class="mono">${M.parallelBatchId?s(M.parallelBatchId):"\u4E32\u884C"}${M.overrideMaxCpuCores?` \xB7 ${M.overrideMaxCpuCores}\u6838(off=${M.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(M.command)}</td>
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
              ${N.slice(0,20).map(M=>`
                <tr>
                  <td><strong>${s(M.name)}</strong></td>
                  <td>${M.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                  <td class="mono">${s(M.directoryPrefix||M.relativePath)}</td>
                  <td class="mono">${M.coveredTestIds.length>0?s(M.coveredTestIds.join(", ")):"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${b?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${s(b.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(H)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${b.notes.length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${b.notes.map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(K)}</pre>
      `:""}
    `;let O=document.getElementById("profPresetSelect");O.value=$,O.onchange=()=>{$=O.value};let B=document.getElementById("profChangedPathsInput");B.onchange=()=>{f=B.value};let m=document.getElementById("profForceFullCb");m.onchange=()=>{A=m.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{h()},document.getElementById("profGenerateDraftBtn").onclick=()=>{T(!1)};let k=document.getElementById("profWritePathInput");k&&(k.onchange=()=>{H=k.value.trim()||"Tools/Testing/SmartTest.json"});let d=document.getElementById("profCopyDraftBtn");d&&K&&(d.onclick=()=>{navigator.clipboard.writeText(K).then(()=>y("\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON"))});let I=document.getElementById("profWriteDraftBtn");I&&(I.onclick=()=>{(async()=>{let M=(k?.value||H).trim()||"Tools/Testing/SmartTest.json";await _e(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${M} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await T(!0,M)})()})},g=async()=>{x=!0,q();try{v=await e.getTestProfiler(15,15)}catch(S){y(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${S.message}`)}finally{x=!1,q()}},h=async()=>{try{let S=f.split(/[,;\n]/).map(E=>E.trim()).filter(Boolean);u=await e.previewSmartTest({preset:$||void 0,changedPaths:S.length>0?S:void 0,forceFull:A}),q()}catch(S){y(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${S.message}`)}},T=async(S,E)=>{try{b=await e.generateSmartTest({preset:$||void 0,writeFile:S,outputPath:E||H}),S?(y(b.writtenFilePath?`\u5DF2\u5199\u5165 ${b.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await h()):q()}catch(U){y(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${U.message}`)}},p=()=>{xe("testProfilerModal")};return Ae({id:"testProfilerModal",onClose:p}),l.onclick=p,r.onclick=()=>{c==="smart"?h():g()},a.onclick=()=>{c="radar",q()},i.onclick=()=>{c="slow",q()},o.onclick=()=>{c="smart",q(),u||h()},{open:async()=>{c="radar",Ee("testProfilerModal"),await g()},close:p}}var Ko=`schemaVersion: 1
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
    `:"",i=(e.nodes||[]).map((o,r)=>{let l=t.get(o.id)||[],c=[];(o.isEntry||o.id===e.entryStepId)&&c.push('<span class="tag tag-hash">\u5165\u53E3</span>'),o.isTerminal&&c.push('<span class="tag tag-plan">\u7EC8\u7ED3</span>'),o.subflowDomainId&&c.push(`<span class="tag tag-wf" title="\u6240\u5C5E\u5B50\u6D41\u7A0B\u57DF">${s(o.subflowDomainId)}</span>`),o.workspace&&o.workspace!=="Inherit"&&c.push(`<span class="tag">ws:${s(o.workspace)}</span>`),o.session&&o.session!=="Reuse"&&c.push(`<span class="tag">sess:${s(o.session)}</span>`),o.verifyMode&&c.push(`<span class="tag ${o.verifyMode==="Command"?"tag-err":"tag-plan"}">verify:${s(o.verifyMode)}</span>`),o.deliverMode&&c.push(`<span class="tag tag-hash">deliver:${s(o.deliverMode)}</span>`),o.maxIterations&&c.push(`<span class="tag tag-warn">max:${o.maxIterations}</span>`);let v=l.length>0?l.map(u=>{let b=[u.kind,u.branchName?`[${u.branchName}]`:"",u.decisionRole?`(${u.decisionRole})`:""].filter(Boolean).join(" ");return`
            <span class="wf-lib-edge-pill ${u.isLoopEdge?"is-loop":""}${u.isTerminalTarget?" is-term":""}">
              ${u.isLoopEdge?"\u21BA ":"\u2192 "}
              <span class="text-muted">${s(b)}</span>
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
        <div class="wf-lib-node-edges">${v}</div>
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
  `}function Ca(e,t={}){let n=document.getElementById("workflowLibraryModal"),a=document.getElementById("wfLibList"),i=document.getElementById("wfLibRootHint"),o=document.getElementById("wfLibLayerFilter"),r=document.getElementById("wfLibKindFilter"),l=document.getElementById("wfLibSearch"),c=document.getElementById("wfLibIncludeShadowed"),v=document.getElementById("wfLibRefreshBtn"),u=document.getElementById("wfLibNewBtn"),b=document.getElementById("closeWorkflowLibraryBtn"),$=document.getElementById("wfLibDetailTitle"),f=document.getElementById("wfLibDetailMeta"),A=document.getElementById("wfLibDetailActions"),H=document.getElementById("wfLibDetailDiag"),x=document.getElementById("wfLibPaneGraph"),F=document.getElementById("wfLibPaneMermaid"),q=document.getElementById("wfLibPaneYaml"),j=document.getElementById("wfLibMermaidCode"),J=document.getElementById("wfLibCopyMermaidBtn"),_=document.getElementById("wfLibYamlEditor"),g=document.getElementById("wfLibSaveId"),h=document.getElementById("wfLibSaveScope"),T=document.getElementById("wfLibTrustWrap"),p=document.getElementById("wfLibTrustCommandVerify"),S=document.getElementById("wfLibTrustHint"),E=document.getElementById("wfLibValidateBtn"),U=document.getElementById("wfLibSaveBtn"),N=null,K=null,O=null,B=null,m=null,k="graph",d=!1,I=!1,M=!1,P=pe=>pe.trim().replace(/^(global|repo):/i,""),X=()=>{n.querySelectorAll("[data-wflib-tab]").forEach(pe=>{pe.classList.toggle("active",pe.dataset.wflibTab===k)}),x.classList.toggle("hidden",k!=="graph"),F.classList.toggle("hidden",k!=="mermaid"),q.classList.toggle("hidden",k!=="yaml")};n.querySelectorAll("[data-wflib-tab]").forEach(pe=>{pe.onclick=()=>{k=pe.dataset.wflibTab||"graph",X()}});let V=()=>{let pe=!!N?.hasRepoLibrary,ie=h.querySelector('option[value="repo"]');ie&&(ie.disabled=!pe,ie.textContent=pe?"\u4ED3\u5E93\u5E93 (repo:.agentboard/workflows)":"\u4ED3\u5E93\u5E93 (\u5F53\u524D\u65E0\u6D3B\u8DC3\u4ED3\u5E93)"),!pe&&h.value==="repo"&&(h.value="global");let fe=!!(m?.hasCommandVerify??O?.hasCommandVerify),W=e.mode==="mcp";T.classList.toggle("hidden",!fe),fe?(p.disabled=W,W?(p.checked=!1,S.textContent="\u5F53\u524D\u5904\u4E8E MCP App \u901A\u9053\uFF1A\u6309\u5B89\u5168\u7B56\u7565 MCP \u4E25\u7981\u4FDD\u5B58\u542B verify(mode: command) \u7684\u6D41\u7A0B\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668 Web \u770B\u677F\u4E2D\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58\u3002"):S.textContent="\u68C0\u6D4B\u5230 verify(mode: command)\uFF1A\u6267\u884C\u9759\u6001\u547D\u4EE4\u9700\u4EBA\u5DE5\u663E\u5F0F\u6388\u4FE1\uFF1B\u4EC5\u5728\u786E\u8BA4\u547D\u4EE4\u65E0\u6CE8\u5165\u4E14\u5DE5\u4F5C\u533A\u53EF\u4FE1\u65F6\u52FE\u9009\u4FDD\u5B58\u3002"):p.checked=!1;let Q=fe&&W;U.disabled=M||Q,U.title=Q?"MCP \u901A\u9053\u7981\u6B62\u4FDD\u5B58\u542B verify(mode: command) \u7684\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u524D\u5F80\u6D4F\u89C8\u5668 Web \u770B\u677F\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58":""},Z=()=>{if(!N){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6B63\u5728\u52A0\u8F7D\u6D41\u7A0B\u5E93\u2026</div>';return}let pe=[];N.globalWorkflowsRoot&&pe.push(`\u5168\u5C40: ${N.globalWorkflowsRoot}`),N.repoWorkflowsRoot&&pe.push(`\u4ED3\u5E93: ${N.repoWorkflowsRoot}`),i.textContent=pe.join(" \xB7 ")||"\u4E09\u5C42\u6D41\u7A0B\u5E93\uFF08repo > global > builtin\uFF09";let ie=l.value.trim().toLowerCase(),fe=o.value,W=r.value,Q=(N.workflows||[]).filter(C=>fe&&C.layer.toLowerCase()!==fe.toLowerCase()||W&&C.kind.toLowerCase()!==W.toLowerCase()?!1:ie?C.canonicalRef.toLowerCase().includes(ie)||C.bareId.toLowerCase().includes(ie)||C.name.toLowerCase().includes(ie)||(C.description||"").toLowerCase().includes(ie):!0);if(Q.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F\u3002</div>';return}a.innerHTML=Q.map(C=>{let Y=Go(C.layer);return`
        <button type="button" class="wf-lib-item ${!d&&K===C.canonicalRef?"is-selected":""}" data-wf-ref="${s(C.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(C.name||C.bareId)}</strong>
            <span class="tag ${Y.cls}">${s(Y.text)}</span>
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
      `}).join(""),a.querySelectorAll("[data-wf-ref]").forEach(C=>{C.onclick=()=>{let Y=C.dataset.wfRef;Y&&z(Y)}})},oe=()=>{if(X(),V(),!d&&!O){$.textContent="\u8BF7\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u6D41\u6A21\u677F",f.textContent="\u652F\u6301\u67E5\u770B\u5C55\u5E73\u6B65\u9AA4\u56FE\u3001Mermaid \u6E90\u7801\u3001YAML \u5B9A\u4E49\uFF0C\u4EE5\u53CA\u590D\u5236/\u7F16\u8F91/\u5220\u9664\u6D41\u7A0B\u3002",A.innerHTML="",H.innerHTML="",x.innerHTML='<div class="empty-col" style="padding:20px;">\u672A\u9009\u4E2D\u5DE5\u4F5C\u6D41</div>',j.textContent="";return}let pe=m?.preview??null;if(d)$.textContent="\u65B0\u5EFA\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41",f.textContent="\u7F16\u8F91\u53F3\u4FA7 YAML\uFF0C\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\u68C0\u67E5 DAG \u4E0E\u9A8C\u8BC1\u89C4\u5219\uFF0C\u518D\u4FDD\u5B58\u5230\u5168\u5C40\u6216\u5F53\u524D\u4ED3\u5E93\u3002";else if(O){$.textContent=`${B?.name||O.bareId} (${O.canonicalRef})`;let ce=[`\u5C42\u7EA7: ${O.layer}`,O.isReadOnly?"\u53EA\u8BFB\u5185\u7F6E":"\u53EF\u7F16\u8F91",O.sourceSha256?`SHA: ${O.sourceSha256.slice(0,10)}`:"",O.filePath||""].filter(Boolean);f.textContent=ce.join(" \xB7 ")}let ie=[];!d&&O&&(ie.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">\u590D\u5236\u5230\u5168\u5C40</button>'),N?.hasRepoLibrary&&ie.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">\u590D\u5236\u5230\u4ED3\u5E93</button>'),B?.kind!=="Subflow"&&m?.valid!==!1&&m?.sessionLocalCompatible!==!1&&!O.hasCommandVerify&&t.onStartSessionLocal&&ie.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">\u25B6 \u8F7B\u91CF\u8FD0\u884C (session_local)</button>'),!O.isReadOnly&&O.layer!=="Builtin"&&ie.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">\u5220\u9664\u6D41\u7A0B</button>')),A.innerHTML=ie.join("");let fe=m?.diagnostics||O?.diagnostics||[],W=m?.sessionLocalDiagnostics||[];H.innerHTML=Qo(fe,W),x.innerHTML=Jo(pe),j.textContent=pe?.mermaid||"// \u5F53\u524D\u5DE5\u4F5C\u6D41\u6682\u65E0 Mermaid \u56FE\u6E90\u7801";let Q=ce=>{O&&(h.value=ce,g.value=O.layer==="Builtin"?`${O.bareId}-custom`:O.bareId,k="yaml",X(),V(),y(`\u5DF2\u5207\u6362\u81F3 YAML \u7F16\u8F91\u533A\uFF0C\u76EE\u6807\uFF1A${ce}:${g.value}\uFF08\u53EF\u4FEE\u6539 ID \u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93\u201D\uFF09`))},C=document.getElementById("wfLibCopyGlobalBtn");C&&(C.onclick=()=>Q("global"));let Y=document.getElementById("wfLibCopyRepoBtn");Y&&(Y.onclick=()=>Q("repo"));let D=document.getElementById("wfLibStartLocalBtn");D&&O&&(D.onclick=()=>{ye(),t.onStartSessionLocal?.(O.canonicalRef)});let G=document.getElementById("wfLibDeleteBtn");G&&O&&(G.onclick=()=>{we()})},ge=async(pe=!1)=>{let ie=_.value,fe=P(g.value)||O?.bareId||"inline",W=h.value==="repo"&&N?.hasRepoLibrary?"repo":"global";try{let Q=pe&&O&&!d?{workflowId:O.canonicalRef}:{workflowId:fe,yamlContent:ie,scope:W},C=await e.validateWorkflow(Q);if(m=C,!C.preview)try{let Y=await e.previewWorkflowGraph(Q);Y.graph&&(m={...C,preview:Y.graph})}catch{}oe()}catch(Q){y(`\u6821\u9A8C\u5931\u8D25\uFF1A${Q.message}`)}},z=async pe=>{d=!1,K=pe,B=N?.workflows.find(ie=>ie.canonicalRef===pe)||null,Z(),x.innerHTML='<div class="empty-col" style="padding:18px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u4E0E\u5C55\u5E73\u6B65\u9AA4\u56FE\u2026</div>';try{let ie=await e.getWorkflow(pe);O=ie,_.value=ie.yamlContent||"",g.value=ie.layer==="Builtin"?`${ie.bareId}-custom`:ie.bareId,h.value=ie.layer==="Repo"&&N?.hasRepoLibrary?"repo":"global",p.checked=!1,await ge(!0)}catch(ie){O=null,m=null,y(`\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u5931\u8D25\uFF1A${ie.message}`),oe()}},se=async pe=>{if(!I){I=!0;try{N=await e.listWorkflows({includeShadowed:c.checked}),Z();let ie=pe||(K&&N.workflows.some(fe=>fe.canonicalRef===K)?K:null)||N.workflows[0]?.canonicalRef||null;ie&&!d?await z(ie):oe()}catch(ie){a.innerHTML=`<div class="banner banner-err">${s(ie.message)}</div>`}finally{I=!1}}},ne=async()=>{let pe=P(g.value);if(!pe){y("\u8BF7\u8F93\u5165\u5408\u6CD5\u7684\u5DE5\u4F5C\u6D41 ID\uFF08\u5C0F\u5199\u5B57\u6BCD/\u6570\u5B57/\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF/\u659C\u6760\uFF09");return}let ie=h.value==="repo"&&N?.hasRepoLibrary?"repo":"global",fe=_.value;if(!fe.trim()){y("YAML \u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");return}let W=e.mode==="web"&&p.checked;M=!0,U.disabled=!0,U.textContent="\u4FDD\u5B58\u4E2D\u2026";try{let Q=await e.saveWorkflow({workflowId:pe,yamlContent:fe,scope:ie,trustCommandVerify:W});ds(),d=!1,y(`\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A${Q.canonicalRef}`),await se(Q.canonicalRef),await t.onLibraryChanged?.()}catch(Q){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Q.message}`)}finally{M=!1,U.textContent="\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93",V()}},we=async()=>{if(!O||O.isReadOnly||O.layer==="Builtin"){y("\u5185\u7F6E\u53EA\u8BFB\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u5220\u9664");return}let pe=O.layer==="Repo"?"repo":"global";if(await _e(`\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41 ${O.canonicalRef} \u5417\uFF1F\uFF08\u5C06\u4ECE\u78C1\u76D8\u79FB\u9664\u5BF9\u5E94 YAML \u6587\u4EF6\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u5728\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\uFF09`,"\u5220\u9664\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u5220\u9664",!0))try{await e.deleteWorkflow(O.canonicalRef,pe),ds(),K=null,O=null,B=null,m=null,y("\u5DE5\u4F5C\u6D41\u5DF2\u5220\u9664"),await se(),await t.onLibraryChanged?.()}catch(fe){y(`\u5220\u9664\u5931\u8D25\uFF1A${fe.message}`)}},ye=()=>{xe("workflowLibraryModal")};return Ae({id:"workflowLibraryModal",onClose:ye}),b.onclick=ye,v.onclick=()=>{se()},o.onchange=Z,r.onchange=Z,l.oninput=Z,c.onchange=()=>{se()},h.onchange=V,u.onclick=()=>{d=!0,K=null,O=null,B=null,m=null,_.value=Ko,g.value="custom-flow",h.value=N?.hasRepoLibrary?"repo":"global",p.checked=!1,k="yaml",Z(),oe(),ge(!1)},E.onclick=()=>{ge(!1)},U.onclick=()=>{ne()},J.onclick=()=>{let pe=j.textContent||"";pe.trim()&&ut(pe,"\u5DF2\u590D\u5236 Mermaid \u6D41\u7A0B\u56FE\u6E90\u7801")},{async open(pe){k="graph",X(),Ee("workflowLibraryModal"),await se(pe)},async refreshIfOpen(){n.classList.contains("hidden")||await se()},close:ye}}var Ra="agentboard.theme",ks=new Set,_t=Yo(),La=null,Aa=!1;function Yo(){try{let e=window.localStorage.getItem(Ra);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Zo(e){try{window.localStorage.setItem(Ra,e)}catch{}}function Ha(){return _t}function $s(){return _t==="light"||_t==="dark"?_t:La||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ws(){let e=$s(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=_t,t.style.colorScheme=e;for(let n of ks)n(e,_t);return e}function Wa(){if(!Aa&&(Aa=!0,ws(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{_t==="system"&&ws()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Da(e){return _t=e,Zo(e),ws()}function Fa(e){return ks.add(e),()=>ks.delete(e)}function Ts(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Xo=new Set(["Draft","Blocked","Queued"]),er=new Set(["Planning","Running","Waiting","MergeQueued"]),tr=new Set(["Done","Cancelled"]),Na=8,dt=null;function Bn(e){dt&&dt.container===e&&(e.removeEventListener("scroll",dt.onScroll),e.removeEventListener("click",dt.onClick),e.removeEventListener("keydown",dt.onKeyDown),dt.resizeObserver&&dt.resizeObserver.disconnect(),dt.scrollRafId!==null&&window.cancelAnimationFrame(dt.scrollRafId),dt.measureRafId!==null&&window.cancelAnimationFrame(dt.measureRafId),dt=null),delete e.dataset.vboardMounted}function Va(e,t){let n=dt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function _a(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=new Map(i.tags.map(k=>[k.id,k])),l=new Map;for(let k of i.scheduledTasks||[])if(k.hasOverlapWarning&&k.lastTaskId){let d=l.get(k.lastTaskId)||[];d.push(k),l.set(k.lastTaskId,d)}let c=new Set(i.staleSessionTaskIds||[]),v=i.sessionActivities||{},u=i.unreadMessageCounts||{},b=cr(i.tasks,i.subtaskProgressByTaskId),$=_s(t.testQueue),f=zs(o),A=o?.active??null,H=new Map(i.tasks.map(k=>[k.id,k])),x=i.statusEnteredAtUtcByTaskId||{},F={boardState:t,taskById:H,tagById:r,blockingSchedulesByTaskId:l,staleSet:c,sessionActivities:v,unreadCounts:u,subtaskProgressMap:b,testRunByTaskMap:$,mergeEntryByTaskMap:f,activeMerge:A,statusEnteredAtByTask:x,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},q=k=>!k.isArchived&&(k.status==="Failed"||k.status==="PlanReady"||k.status==="Waiting"&&k.waitKind==="WorkflowApproval"),j=i.tasks.filter(q).sort((k,d)=>{let I=Ua(k,x),M=Ua(d,x);return I-M||k.id-d.id}),J=i.tasks.filter(k=>!k.isArchived&&!q(k)),_=qa(J),g=ja(_),h=J.filter(k=>Xo.has(k.status)).length,T=J.filter(k=>er.has(k.status)).length,p=J.filter(k=>tr.has(k.status)).length,S=J.filter(k=>k.status==="Done").map(k=>k.id),E=i.tasks.filter(k=>!!k.isArchived),U=n.archivedSectionExpanded?E.length:i.archivedTaskCount??E.length,N=n.archivedSectionExpanded?qa(E,"desc"):[],K=ja(N),O=nr(e,F,a),B=e.clientWidth||window.innerWidth||1024;O.lastContainerWidth>0&&Math.abs(B-O.lastContainerWidth)>12&&O.measuredHeights.clear(),O.lastContainerWidth=B,O.ctx=F,O.callbacks=a,O.mainParentIds=g,O.archivedParentIds=K,O.doneIds=S,O.sectionTaskIds={attention:j.map(k=>k.id),main:J.map(k=>k.id),archived:n.archivedSectionExpanded?E.map(k=>k.id):[]};let m=sr({attentionTasks:j,mainTasksCount:J.length,mainForest:_,mainParentIds:g,notStartedCount:h,inProgressCount:T,completedCount:p,doneIds:S,archivedCountDisplay:U,archivedForest:N,archivedParentIds:K,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:O.sectionTaskIds,containerWidth:B});O.orderedVisibleTaskIds=m.filter(k=>k.kind==="task-row").map(k=>k.task.id),O.items=m,Ms(O),Zn(O,!0)}function nr(e,t,n){if(dt&&dt.container===e&&e.dataset.vboardMounted==="1")return dt;Bn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Zn(o,!1)}))},onClick:r=>ir(r,o),onKeyDown:r=>lr(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Ms(o),Zn(o,!0)):Zn(o,!1)}),o.resizeObserver.observe(e)),dt=o,o}function sr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:l,completedCount:c,doneIds:v,archivedCountDisplay:u,archivedForest:b,archivedParentIds:$,archivedExpanded:f,collapsedTaskIds:A,selectedTaskIds:H,sectionTaskIds:x,containerWidth:F}=e,q=g=>{let h=x[g]||[];if(h.length===0)return"";let T=h.filter(E=>H.has(E)).length,p=T>0&&T===h.length,S=T>0&&T<h.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${g}" title="${p?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${h.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${S?" is-partial":""}" data-section-select="${g}" ${p?"checked":""} />
      </label>
    `},j=n.filter(g=>g.status==="Failed").length,J=n.filter(g=>g.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${q("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${j>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${j}</span>`:""}
          ${J>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${J}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${le("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((g,h)=>{t.push({kind:"task-row",key:`task:att:${g.id}`,section:"attention",task:g,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:h===n.length-1,estimatedHeight:Ss(g,F)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${q("main")}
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${le("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${le("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${v.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${le("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${v.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let _=Oa(i,A);if(_.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):_.forEach((g,h)=>{t.push({kind:"task-row",key:`task:main:${g.node.task.id}`,section:"main",task:g.node.task,depth:g.depth,hasChildren:g.hasChildren,isExpanded:g.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:g.node.parentInSameSection,isLastInSection:h===_.length-1,estimatedHeight:Ss(g.node.task,F)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&b.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?q("archived"):""}
          <span class="section-collapse-caret">${le(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${u}</span>
          <span class="text-faint">${f?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&$.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${le("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${le("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),f){let g=Oa(b,A);g.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):g.forEach((h,T)=>{t.push({kind:"task-row",key:`task:arch:${h.node.task.id}`,section:"archived",task:h.node.task,depth:h.depth,hasChildren:h.hasChildren,isExpanded:h.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:h.node.parentInSameSection,isLastInSection:T===g.length-1,estimatedHeight:Ss(h.node.task,F)})})}return t}function Ss(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Ms(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function ar(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Zn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=ar(e.offsets,a,n),l=r;for(;l<n-1&&e.offsets[l+1]<o;)l++;let c=Math.max(0,r-Na),v=Math.min(n-1,l+Na);if(!t&&c===e.lastRenderStart&&v===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=v;let u=[];for(let $=c;$<=v;$++)u.push(rr(e.items[$],e.ctx));let b=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(b)}px, 0)`,e.windowEl.innerHTML=u.join(""),un(),or(e,c)}function or(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let c=n[l],v=c.dataset.vkey;if(!v)continue;let u=c.offsetHeight;if(u>0){let b=e.measuredHeights.get(v);(b===void 0||Math.abs(b-u)>=1)&&(e.measuredHeights.set(v,u),i=!0)}}if(!i)return;Ms(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function rr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",v=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${v} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let l=0;l<n;l++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=dr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function ir(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let H=a.dataset.sectionSelect,x=t.sectionTaskIds[H]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let v=n.closest(".card-force-wake");if(v){e.stopPropagation(),t.callbacks.onForceWake(Number(v.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let b=n.closest(".card-approve-btn");if(b){e.stopPropagation(),t.callbacks.onApprovePlan(Number(b.dataset.taskId));return}let $=n.closest(".card-retry-btn");if($){e.stopPropagation(),t.callbacks.onRetryTask(Number($.dataset.taskId));return}let f=n.closest(".card-start-now-btn");if(f){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(f.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let H=[...t.doneIds];if(H.length===0)return;(async()=>await _e(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${H.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(H))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let A=n.closest(".task-row-card");if(A&&A.dataset.taskId){let H=Number(A.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(H,!t.ctx.selectedTaskIds.has(H),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(H)}}function lr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Oa(e,t){let n=[],a=(i,o)=>{for(let r of i){let l=r.children.length>0,c=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:l,isExpanded:c}),l&&c&&a(r.children,o+1)}};return a(e,0),n}function Ua(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function qa(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,i=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let b=a.get(u.parentTaskId)||[];b.push(u),a.set(u.parentTaskId,b)}else i.push(u);let o=t==="desc"?(u,b)=>b.id-u.id:(u,b)=>u.id-b.id;i.sort(o);for(let u of a.values())u.sort((b,$)=>b.id-$.id);let r=new Set,l=(u,b)=>{r.add(u.id);let $=a.get(u.id)||[],f=[];for(let A of $)r.has(A.id)||f.push(l(A,!0));return{task:u,children:f,parentInSameSection:b}},c=i.map(u=>l(u,!1)),v=e.filter(u=>!r.has(u.id)).sort(o);for(let u of v)r.has(u.id)||c.push(l(u,!1));return c}function ja(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function dr(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],l=t.sessionActivities[String(e.id)],c=i&&(r==="WaitingVerify"||l?.kind==="WaitingTest"),v=i&&(o||c||r==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=v?!1:t.staleSet.has(e.id),b=v&&l&&(l.kind==="SuspectedStale"||l.kind==="SessionNotFound")?void 0:l,$=t.unreadCounts[String(e.id)]||0,f=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,A=t.boardState.snapshot.mergeLockTaskId===e.id,H=t.testRunByTaskMap.get(e.id),x=`card-st-${e.status}`,F=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",q=a.length>0?"card-schedule-warn":"",j=e.isArchived?"card-is-archived":"",J=t.selectedTaskIds.has(e.id),_=J?"card-is-selected":"",g="";n.isTreeSection&&(n.hasChildren?g=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${le(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:g='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let h="";e.status==="Failed"&&e.lastError?h=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(h=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let T=[];if(n.showEnteredWait){let K=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,O=Math.max(0,(Date.now()-new Date(K).getTime())/1e3);T.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${le("clock",12)}
        <span data-live-since="${s(K)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(nt(O))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)T.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${le("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let K=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(O=>`#${O}`).join(","):"\u4FE1\u7BB1";T.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${le("clock",12)}
          <span>\u7B49 ${s(K)} \xB7 ${s(Dn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let p=On(t.subtaskProgressMap.get(e.id),"row");if(p&&T.push(p),e.status==="MergeQueued"){let K=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,O=t.mergeEntryByTaskMap.get(e.id),B=Un(K,O,H);B&&T.push(`<div class="row-progress-slot">${B}</div>`)}else{let K=Mn(H,e.status,!0);K&&T.push(`<div class="row-progress-slot">${K}</div>`)}let S=pr(b,u);S&&T.push(S);let E=[];e.parentTaskId&&!n.parentInSameSection&&E.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${le("arrow-up",10)}#${e.parentTaskId}</span>`),$>0&&E.push(`<span class="tag tag-msg">${le("mail",11)}<span>${$}</span></span>`),f>0&&E.push(`<span class="tag" title="\u542B ${f} \u4E2A\u9644\u4EF6">${le("paperclip",11)}<span>${f}</span></span>`),e.requireWalkthrough?E.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${le("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&E.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("file-text",11)}<span>WT</span></span>`),A&&E.push(`<span class="tag tag-warn">${le("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let K of a)E.push(`<span class="tag tag-err" title="${s(K.overlapWarningMessage||"")}">${le("alert",11)}<span>\u963B\u585E:${s(K.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&E.push('<span class="tag tag-plan">\u4EC5Plan</span>'),i){let K=Bt(e.workflowId)||"Workflow";E.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(K)}</span>`),c?E.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&E.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&E.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(K=>`#${K}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?E.push(`<span class="tag tag-hash">${s(Et(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&E.push(`<span class="tag tag-branch">\u5206\u652F@${s(Et(e.deliveredBranchHash))}</span>`);let U=(e.tagIds||[]).map(K=>t.tagById.get(K)).filter(K=>!!K);for(let K of U.slice(0,2))E.push(`<span class="tag tag-custom" style="border-color:${s(K.color)};color:${s(K.color)};">${s(K.name)}</span>`);U.length>2&&E.push(`<span class="tag">+${U.length-2}</span>`);let N=[];return N.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${le("folder",12)}</button>`),!e.isArchived&&ur(e,t)&&N.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${le("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&N.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${le("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&N.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${le("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&N.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${le("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&N.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&N.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${le("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${x} ${q} ${j} ${_}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${J?"checked":""} />
        </label>
        ${g}
        <span class="task-key ${F}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Hn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${h}
        </div>
      </div>
      <div class="row-center">
        ${T.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${E.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${N.length>0?`<div class="row-actions">${N.join("")}</div>`:""}
      </div>
    </article>
  `}function cr(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Nn(o);r&&n.set(i,r)}return n}function ur(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function pr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${le("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${le("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${le("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var xs=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Is=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ps=80,Zt=new Set,ht="full",za="",Ka=0,Ga=0,Ge=0,rt=0,Es=0,Cn=null,mr=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function fr(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Is[Is.length-1];for(let u of Is)if(u>=o){r=u;break}let l=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/r)*r,v=[];for(let u=c;u<=t;u+=r){let b=(u-e)/a*100;b>=0&&b<=100&&v.push({ms:u,pct:b,label:Wn(u,l)})}return(v.length===0||v[0].pct>14)&&v.unshift({ms:e,pct:0,label:Wn(e,l)}),v[v.length-1].pct<86&&v.push({ms:t,pct:100,label:Wn(t,l)}),v}function Qa(e,t,n,a){Cn&&(Cn.disconnect(),Cn=null),e.className="timeline-page";let i=new Map(n.map(z=>[z.id,z])),o=new Date(t.windowStartUtc).getTime(),r=Math.max(o+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;za!==l||rt<=Ge||Ge<o-12e4||rt>r+3e5?(za=l,Ge=o,rt=r):Math.abs(rt-Ga)<9e4&&Math.abs(Ge-Ka)<9e4?(Ge=o,rt=r):(Ge=Math.max(o,Math.min(Ge,r-6e4)),rt=Math.min(r,Math.max(Ge+6e4,rt))),Ka=o,Ga=r;let c=t.excludedArchivedTaskCount??0,v=mr.map(z=>`
    <button type="button" class="view-btn ${a.rangePreset===z.key?"active":""}" data-tl-range="${z.key}">${z.label}</button>
  `).join(""),u=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${c>0?` (${c})`:""}</button>`,b=xs.map(z=>`
      <button type="button" class="legend-item legend-toggle ${Zt.has(z.key)?"is-hidden":""}" data-series-toggle="${z.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${z.swatchClass}" style="border-top-color:${z.color};"></i>
        <span>${s(z.label)}</span>
      </button>
    `).join(""),$=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(z=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${sn[z]};"></i>
      ${s(tt[z])}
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
          ${b}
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
  `;let f=e.querySelector("#tlWorkspace"),A=e.querySelector("#tlChartBand"),H=e.querySelector("#tlYAxisCol"),x=e.querySelector("#tlChartWrap"),F=e.querySelector("#tlTopAxisTrack"),q=e.querySelector("#tlTopTicks"),j=e.querySelector("#tlBottomTicks"),J=e.querySelector("#tlScroll"),_=e.querySelector("#tlRowsHost"),g=e.querySelector("#tlCrosshairLine"),h=e.querySelector("#tlCrosshairPill"),T=e.querySelector("#tlChartTooltip"),p=Date.now(),S=t.concurrencySeries||[],E=S.map(z=>new Date(z.atUtc).getTime()),U=[],N=()=>F.getBoundingClientRect(),K=()=>window.innerWidth<=640?60:44,O=()=>{let z=Math.max(240,F.clientWidth||640);U=fr(Ge,rt,z);let se=U.map((ne,we)=>`<span class="tl-tick-label ${we===0&&ne.pct<4?"is-first":we===U.length-1&&ne.pct>96?"is-last":""}" style="left:${ne.pct.toFixed(3)}%;">${s(ne.label)}</span>`).join("");q.innerHTML=se,j.innerHTML=se},B=()=>{if(ht==="collapsed")return;let z=Math.max(240,Math.floor(x.clientWidth||F.clientWidth||640)),se=ht==="mini"?64:154,ne=10,ye=Math.max(24,se-ne-8),pe=Math.max(1,rt-Ge),ie=xs.filter(me=>!Zt.has(me.key)),fe=S.reduce((me,Ce)=>Math.max(me,Ce.activeExecutionCount,Ce.activeTestCount??0,Ce.queuedTestCount??0,Ce.waitingCount,Ce.mergeQueuedCount,Ce.planReadyCount),0),W=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,fe+1,2),Q=me=>(me-Ge)/pe*z,C=me=>ne+ye-me/W*ye;H.innerHTML=`<span>${W}</span>${ht==="full"?`<span>${Math.round(W/2)}</span>`:""}<span>0</span>`;let Y=ye/W,D=Math.min(3.2,Math.max(1.8,Y*.22)),G=ne+2,ce=ne+ye-1.5,ve=new Map;for(let me of ie)ve.set(me.key,new Array(S.length));for(let me=0;me<S.length;me++){let Ce=S[me],Qe=new Map;for(let je of ie){let Fe=je.pick(Ce),ze=Qe.get(Fe)||[];ze.push(je),Qe.set(Fe,ze)}for(let[je,Fe]of Qe.entries()){let ze=C(je),it=Fe.length;for(let ue=0;ue<it;ue++){let te=ze;it>1?te=je===0?ce-(it-1-ue)*D:ze+(ue-(it-1)/2)*D:je===0&&(te=ce),ve.get(Fe[ue].key)[me]=Math.max(G,Math.min(ce,te))}}}let he=me=>{if(S.length===0)return"";let Ce=ve.get(me.key);if(!Ce||Ce.length===0)return"";let Qe=`M ${Q(E[0]).toFixed(1)} ${Ce[0].toFixed(1)}`;for(let je=1;je<S.length;je++){let Fe=Ce[je-1].toFixed(1),ze=Q(E[je]).toFixed(1),it=Ce[je].toFixed(1);Qe+=` L ${ze} ${Fe} L ${ze} ${it}`}return Qe},Oe=()=>{if(S.length===0||Zt.has("active"))return"";let me=`M ${Q(E[0]).toFixed(1)} ${C(S[0].activeExecutionCount).toFixed(1)}`;for(let Fe=1;Fe<S.length;Fe++){let ze=C(S[Fe-1].activeExecutionCount).toFixed(1),it=Q(E[Fe]).toFixed(1),ue=C(S[Fe].activeExecutionCount).toFixed(1);me+=` L ${it} ${ze} L ${it} ${ue}`}let Ce=Q(E[S.length-1]).toFixed(1),Qe=Q(E[0]).toFixed(1),je=(ne+ye).toFixed(1);return`${me} L ${Ce} ${je} L ${Qe} ${je} Z`},Be=U.map(me=>{let Ce=me.pct/100*z;return`<line x1="${Ce.toFixed(1)}" y1="${ne}" x2="${Ce.toFixed(1)}" y2="${(ne+ye).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ue=[0,Math.round(W/2),W].filter((me,Ce,Qe)=>Qe.indexOf(me)===Ce).map(me=>{let Ce=C(me);return`<line x1="0" y1="${Ce.toFixed(1)}" x2="${z}" y2="${Ce.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),et=C(t.maxConcurrency),ft=Oe(),kt=ie.map(me=>{let Ce=he(me);if(!Ce)return"";let Qe=me.dashArray?` stroke-dasharray="${me.dashArray}"`:"";return`<path d="${Ce}" fill="none" stroke="${me.color}" stroke-width="${me.strokeWidth}"${Qe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");x.innerHTML=`
      <svg width="${z}" height="${se}" viewBox="0 0 ${z} ${se}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ue}
        ${Be}
        <line x1="0" y1="${et.toFixed(1)}" x2="${z}" y2="${et.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${ft?`<path d="${ft}" fill="rgba(94,139,255,0.14)" />`:""}
        ${kt}
      </svg>
    `},m=()=>{let z=t.tasks.length;if(z===0){_.style.paddingTop="0px",_.style.paddingBottom="0px",_.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let se=K(),ne=Math.max(1,rt-Ge),we=z>Ps,ye=0,pe=z;if(we){let W=J.clientHeight||480,Q=Math.ceil(W/se);ye=Math.max(0,Math.floor(J.scrollTop/se)-8),pe=Math.min(z,ye+Q+16),_.style.paddingTop=`${ye*se}px`,_.style.paddingBottom=`${Math.max(0,z-pe)*se}px`}else _.style.paddingTop="0px",_.style.paddingBottom="0px";let ie=U.map(W=>`<span class="gantt-gridline" style="left:${W.pct.toFixed(3)}%;"></span>`).join(""),fe=t.tasks.slice(ye,pe);_.innerHTML=fe.map(W=>{let Q=W.tagIds.slice(0,1).map(D=>{let G=i.get(D);return G?`<span class="tag tag-custom" style="border-color:${s(G.color)};color:${s(G.color)};">${s(G.name)}</span>`:""}).join(""),C=W.spans.map(D=>{let G=new Date(D.startedAtUtc).getTime(),ce=D.endedAtUtc?new Date(D.endedAtUtc).getTime():p;if(ce<=Ge||G>=rt)return"";let ve=Math.max(Ge,G),he=Math.min(rt,ce);if(he<=ve)return"";let Oe=(ve-Ge)/ne*100,Be=Math.max(.45,(he-ve)/ne*100),Ue=sn[D.status]||"#64748b",et=Math.max(0,(ce-G)/1e3),ft=`${tt[D.status]||D.status}\uFF08\u7B2C ${D.attempt} \u6B21\uFF09
${De(D.startedAtUtc)} ~ ${D.endedAtUtc?De(D.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${nt(et)}${D.note?`
\u8BF4\u660E\uFF1A${D.note}`:""}`;return`<div class="gantt-seg" style="left:${Oe.toFixed(3)}%;width:${Be.toFixed(3)}%;background:${Ue};" title="${s(ft)}"></div>`}).join(""),Y=W.currentStatus==="Failed"?"task-key-err":W.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${W.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Y}">#${W.taskId}</span>
              <span class="gantt-title" title="${s(W.title)}">${s(W.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(W.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(tt[W.currentStatus]||W.currentStatus)}</span>
              ${Q}
            </div>
          </div>
          <div class="gantt-track">
            ${ie}
            <div class="gantt-bar-wrap">${C}</div>
          </div>
        </div>
      `}).join("")},k=()=>{O(),B(),m()},d=(z,se)=>{let ne=N(),we=f.getBoundingClientRect();if(ne.width<=0)return;let ye=z-ne.left;if(ye<0||ye>ne.width){I();return}let pe=ne.left-we.left+ye,ie=(ht==="collapsed"?F:A).getBoundingClientRect().top-we.top,fe=J.getBoundingClientRect().bottom-we.top;g.style.top=`${Math.max(0,Math.round(ie))}px`,g.style.height=`${Math.max(0,Math.round(fe-ie))}px`,g.style.transform=`translateX(${pe.toFixed(1)}px)`,g.classList.remove("hidden");let W=ye/ne.width,Q=Ge+W*(rt-Ge);h.textContent=os(Q);let C=Math.max(58,Math.min(ne.width-58,ye));if(h.style.left=`${C.toFixed(0)}px`,h.classList.remove("hidden"),se&&S.length>0&&ht!=="collapsed"){let Y=0;for(let Be=0;Be<E.length&&E[Be]<=Q;Be++)Y=Be;let D=S[Y],G=xs.map(Be=>`
        <div class="chart-tooltip-row" ${Zt.has(Be.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Be.color};"></i>${s(Be.label)}</span>
          <span class="chart-tooltip-val">${Be.pick(D)}</span>
        </div>
      `).join("");T.innerHTML=`
        <div class="chart-tooltip-time">${s(os(Q))}</div>
        ${G}
      `,T.classList.remove("hidden");let ce=T.offsetWidth||180,ve=A.getBoundingClientRect().top-we.top+8,he=pe+12,Oe=he+ce>we.width-8?Math.max(8,pe-ce-12):he;T.style.top=`${Math.round(ve)}px`,T.style.left=`${Math.round(Oe)}px`}else T.classList.add("hidden")},I=()=>{g.classList.add("hidden"),h.classList.add("hidden"),T.classList.add("hidden")},M=(z,se=.5)=>{let ne=Math.max(6e4,r-o),we=rt-Ge,ye=Math.min(ne,6e4),pe=Math.max(ye,Math.min(ne,we*z)),fe=Ge+we*se-pe*se,W=fe+pe;fe<o&&(fe=o,W=Math.min(r,fe+pe)),W>r&&(W=r,fe=Math.max(o,W-pe)),Ge=fe,rt=W,k()},P=()=>{Ge=o,rt=r,k()},X=e.querySelector("#tlToggleArchivedBtn");X&&(X.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(z=>{z.onclick=()=>{let se=z.dataset.tlRange;se&&se!==a.rangePreset&&a.onChangeRangePreset(se)}}),e.querySelectorAll("[data-series-toggle]").forEach(z=>{z.onclick=()=>{let se=z.dataset.seriesToggle;Zt.has(se)?(Zt.delete(se),z.classList.remove("is-hidden")):(Zt.add(se),z.classList.add("is-hidden")),B()}}),e.querySelectorAll("[data-chart-mode]").forEach(z=>{z.onclick=()=>{ht=z.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(se=>se.classList.toggle("active",se===z)),A.classList.toggle("is-mini",ht==="mini"),A.classList.toggle("is-collapsed",ht==="collapsed"),k()}}),e.querySelector("#tlZoomInBtn").onclick=()=>M(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>M(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),F.ondblclick=()=>P();let V=null,Z=0,oe=0;F.onmousedown=z=>{V=z.clientX,Z=Ge,oe=rt;let se=we=>{if(V===null)return;let ye=Math.max(1,F.clientWidth),pe=we.clientX-V,ie=oe-Z,fe=-(pe/ye)*ie,W=Z+fe,Q=oe+fe;W<o&&(W=o,Q=o+ie),Q>r&&(Q=r,W=Math.max(o,r-ie)),Ge=W,rt=Q,k()},ne=()=>{V=null,window.removeEventListener("mousemove",se),window.removeEventListener("mouseup",ne)};window.addEventListener("mousemove",se),window.addEventListener("mouseup",ne)};let ge=(z,se)=>{if(se&&!z.ctrlKey&&!z.metaKey)return;z.preventDefault();let ne=N(),we=ne.width>0?Math.max(0,Math.min(1,(z.clientX-ne.left)/ne.width)):.5;M(z.deltaY>0?1.35:.74,we)};if(F.addEventListener("wheel",z=>ge(z,!1),{passive:!1}),f.addEventListener("wheel",z=>ge(z,!0),{passive:!1}),x.onmousemove=z=>d(z.clientX,!0),J.onmousemove=z=>d(z.clientX,!1),f.onmouseleave=()=>I(),_.onclick=z=>{let se=z.target.closest(".gantt-row");se&&se.dataset.taskId&&a.onSelectTask(Number(se.dataset.taskId))},J.onscroll=()=>{Es=J.scrollTop,t.tasks.length>Ps&&m()},k(),J.scrollTop=Es,t.tasks.length>Ps&&Es>0&&m(),typeof ResizeObserver<"u"){let z=Math.floor(F.clientWidth);Cn=new ResizeObserver(()=>{let se=Math.floor(F.clientWidth);se>0&&Math.abs(se-z)>=6&&(z=se,k())}),Cn.observe(F)}}function Ja(e){Wa();let t=null,n=null,a=null,i="board",o=!1,r=new Set,l=new Set,c=null,v=!0,u="24h",b=new Map,$=0,f=!1,A,H="",x="",F=null,q=!1,j=!1,J="",_="normal",g="",h={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},T=document.getElementById("mainContent"),p=document.getElementById("systemAlertBar"),S=document.getElementById("batchActionBar"),E=document.getElementById("repoPopover"),U=document.getElementById("queuePopover"),N=document.getElementById("resourcePopover"),K=document.getElementById("toolsMenuPopover"),O=document.getElementById("filterPopover"),B=document.getElementById("repoBadge"),m=document.querySelector(".view-switch"),k=document.getElementById("queuePillBtn"),d=document.getElementById("resourcePillBtn"),I=document.getElementById("toolsMenuBtn"),M=document.getElementById("moreFilterBtn"),P=document.getElementById("refreshBtn"),X=document.getElementById("createBtn"),V=document.querySelector(".filterbar"),Z=document.getElementById("filterTimePreset"),oe=document.getElementById("customTimeWrap"),ge=document.getElementById("filterCustomFrom"),z=document.getElementById("filterCustomTo"),se=document.getElementById("filterTerminalOnly"),ne=document.getElementById("filterTagSelect"),we=document.getElementById("filterIncludeChildTags"),ye=document.getElementById("filterSearch"),pe=document.getElementById("filterCountBadge"),ie=document.getElementById("clearFilterBtn"),fe=document.getElementById("activeFilterCount"),W=document.getElementById("archiveBoxBtn"),Q=document.getElementById("sessionLocalBtn"),C=document.getElementById("sessionLocalBadge"),Y=()=>{P.innerHTML=`${le("refresh",13)}<span>\u5237\u65B0</span>`,X.innerHTML=`${le("plus",13)}<span>\u65B0\u5EFA</span>`,K.querySelectorAll("[data-menu-icon]").forEach(L=>{let ee=L.dataset.menuIcon;if(ee){let re=L.textContent||"";L.innerHTML=`${le(ee,14)}<span>${s(re)}</span>`}});let w={system:"monitor",light:"sun",dark:"moon"};K.querySelectorAll("[data-theme-pref]").forEach(L=>{let ee=L.dataset.themePref,re=L.textContent||"";L.innerHTML=`${le(w[ee],12)}<span>${s(re)}</span>`})},D=()=>{let w=Ha(),L=$s();K.querySelectorAll("[data-theme-pref]").forEach(ee=>{ee.classList.toggle("active",ee.dataset.themePref===w)}),I.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Ts(w,L)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};Y(),D(),Fa(()=>{D(),i==="timeline"&&t&&n&&de(t)&&Je()}),K.querySelectorAll("[data-theme-pref]").forEach(w=>{w.onclick=()=>{let L=w.dataset.themePref,ee=Da(L);y(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Ts(L,ee)}`)}}),ca();let G=w=>{for(let L of[E,U,N,K,O])L!==w&&L.classList.add("hidden")},ce=()=>{he(),o=!1,r.clear(),l.clear(),c=null,b.clear(),h.selectedTagId=null,h.search="",ne.value="",ye.value="",n=null,H="",x=""},ve=ka(e,{onRepositoryChanged:async()=>{ce(),await R(!1,!0)},onUserConfigUpdated:async()=>{await R(!1,!0)}}),he=()=>{a=null,Xs(),xe("detailDrawer")};Ae({id:"detailDrawer",onClose:he,hasUnsavedChanges:ea,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"attachModal",onClose:()=>xe("attachModal"),hasUnsavedChanges:()=>{let w=document.getElementById("attachModal");if(!w||w.classList.contains("hidden"))return!1;let L=document.getElementById("inAttachSessionId").value.trim(),ee=document.getElementById("inAttachTitle").value.trim(),re=document.getElementById("inAttachDesc").value.trim();return!!(L||ee||re)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ae({id:"perfPlanModal",onClose:()=>xe("perfPlanModal")}),Ae({id:"fastForwardModal",onClose:()=>xe("fastForwardModal")});let Oe=()=>{ve.open(t,"user")},Be=Ea(e,async()=>{await R(!1,!0)},Oe),Ue=Ns(e,async w=>{w&&(l.clear(),c=null),await R(!1,!0)},Oe),et=Pa(e,async()=>{await R(!1,!0)}),ft=pa(e,async()=>{await R(!1,!0)},Oe),kt=la(e),me=ua(e),Ce=Ba(e,(w,L)=>{de(t)&&Be.openCreate(t,null,{title:w,description:L})}),Qe=Ta(e,{onOpenUpdateFeedSettings:()=>{ve.open(t,"user")},onReconnectingChange:(w,L)=>{j=w,J=L||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let ee=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);Ve(ee)},onStatusLoaded:w=>{let L=document.getElementById("menuUpdateMeta");if(L){let ee=ot(w.currentVersion);L.textContent=w.lastCheck?.hasUpdate?`${ee} \xB7 \u6709\u65B0\u7248`:ee}},onUpdateCompleted:async()=>{await R(!1,!0)}}),je=Ma(e,{onLifecycleModeChange:(w,L)=>{_=w,g=L||"";let ee=(t?.snapshot?.scheduledTasks||[]).filter(re=>re.hasOverlapWarning);Ve(ee)},onRestartCompleted:async()=>{await R(!1,!0)}}),Fe=wa(e,async()=>{await R(!1,!0)},w=>{It(w,!1)},Oe),ze=$a(e,{onCountsChanged:(w,L)=>{let ee=document.getElementById("menuSessionLocalMeta");ee&&(ee.textContent=L>0?`\u26A0 ${L} \u5F85\u5BA1`:w>0?`${w} \u8FD0\u884C`:""),L>0?(C.textContent=String(L),C.classList.remove("hidden"),Q.classList.add("btn-warn")):w>0?(C.textContent=String(w),C.classList.remove("hidden"),Q.classList.remove("btn-warn")):(C.classList.add("hidden"),Q.classList.remove("btn-warn"))},onOpenLibrary:w=>{it.open(w)}}),it=Ca(e,{onLibraryChanged:async()=>{await R(!1,!0)},onStartSessionLocal:w=>{ze.open(w)}}),ue={onSelectTask:w=>{It(w,!1)},onUpdateRuntime:async(w,L,ee,re,Pe)=>{try{await e.updateRuntime(w,L,ee,re,Pe),Pe&&y("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await R(!1,!0)}catch(Te){y(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Te.message}`)}},onProbeAntigravity:async()=>{try{let w=await e.probeAntigravity();return y(w.message||(w.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await R(!1,!0),w}catch(w){return y(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${w.message}`),null}},onConnectAntigravity:async w=>{try{let L=await e.connectAntigravity(w);return y(L.message||(L.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),L.connected&&await R(!1,!0),L}catch(L){return y(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${L.message}`),null}},onProbeAdapter:async w=>{try{let L=await e.probeAdapter(w),ee=L.connected?`${w} \u8FDE\u63A5\u6B63\u5E38`:`${w} \u672A\u8FDE\u63A5`,re=typeof L.syncedModelCount=="number"&&L.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${L.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return y(`${L.message||ee}${re}`),await R(!1,!0),L}catch(L){return y(`\u68C0\u6D4B ${w} \u8FDE\u63A5\u5931\u8D25\uFF1A${L.message}`),null}},onRefreshAdapterModels:async w=>{try{let L=await e.refreshAdapterModels(w),ee=L.models?.length??0;return y(`\u5DF2\u5237\u65B0 ${L.adapterName||w} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${ee} \u4E2A\u6A21\u578B\uFF09`),await R(!1,!0),L}catch(L){return y(`\u5237\u65B0 ${w} \u6A21\u578B\u5931\u8D25\uFF1A${L.message}`),null}},onApplyPerformancePreset:async w=>{try{let L=await e.applyPerformancePreset(w,!1);y(L.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${L.record.presetName}\u300D\uFF1A${L.record.summary}`:`\u9884\u8BBE\u300C${L.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${L.record.errorMessage||L.record.summary}`),await R(!1,!0)}catch(L){y(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${L.message}`)}},onOpenPerformancePlanModal:()=>{G(),ke()},onOpenTestProfilerModal:()=>{G(),de(t)&&Ce.open(t)},onShowToast:w=>{y(w)}},te={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async w=>{let L=await e.setPerformancePlanEnabled(w);return await R(!0,!0),L},onSavePreset:async w=>{let L=await e.savePerformancePreset(w);return await R(!0,!0),L.snapshot},onDeletePreset:async w=>{let L=await e.deletePerformancePreset(w);return await R(!0,!0),L},onApplyPreset:async(w,L)=>{let ee=await e.applyPerformancePreset(w,L);return await R(!0,!0),ee},onSaveRule:async w=>{let L=await e.savePerformanceRule(w);return await R(!0,!0),L.snapshot},onDeleteRule:async w=>{let L=await e.deletePerformanceRule(w);return await R(!0,!0),L},onToggleRule:async(w,L)=>{let ee=await e.togglePerformanceRule(w,L);return await R(!0,!0),ee.snapshot},onApplyTemplate:async w=>{let L=await e.applyPerformanceTemplate(w);return await R(!0,!0),L},onConfirm:(w,L,ee="\u786E\u5B9A",re=!1)=>_e(L,w,ee,re),onShowToast:w=>y(w)};async function ke(){Ee("perfPlanModal"),t?.performancePlan&&lt(t.performancePlan,te);try{let w=await e.getPerformancePlans();lt(w,te)}catch(w){y(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${w.message}`)}}function Ie(){if(!t||!t.snapshot){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let w=document.getElementById("fastForwardTargetHint");w&&(w.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ee("fastForwardModal")}async function Ne(){if(!de(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),o?Je():(o=!0,await R(!1,!0)),window.requestAnimationFrame(()=>{Va(T,"archived")})}function He(w){let L=w.snapshot?(()=>{let{generatedAtUtc:ee,...re}=w.snapshot;return re})():null;return JSON.stringify({hasActiveRepository:w.hasActiveRepository!==!1&&!!w.snapshot,activeRepositoryId:w.activeRepositoryId??null,repositories:w.repositories??[],userConfig:w.userConfig??null,snapshot:L,adapters:w.adapters,modelsByAdapter:w.modelsByAdapter,connectedWaiterTaskIds:w.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:w.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:w.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:w.pendingMergeRetryTaskIds,testQueue:w.testQueue,mergeQueue:w.mergeQueue,performancePlan:w.performancePlan})}function Le(w,L){if(t){y(`${w}\uFF1A${L}`);return}Bn(T),T.className="tree-page",T.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(w)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(L)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let ee=document.getElementById("retryBootBtn");ee&&(ee.onclick=()=>{R(!1,!0)})}function de(w){return!!(w&&w.hasActiveRepository!==!1&&w.snapshot)}function be(){if(!t)return;let w=t.repositories||[],L=document.getElementById("menuRepoMgrMeta");L&&(L.textContent=w.length>0?`${w.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let ee=document.getElementById("menuPerfPlanMeta");if(ee){let We=t.performancePlan;We?We.enabled?We.nextTrigger?ee.textContent=`\u4E0B\u6B21 ${We.nextTrigger.displayText}`:ee.textContent=We.presets.length>0?`${We.presets.length} \u9884\u8BBE`:"":ee.textContent="\u5DF2\u505C\u7528":ee.textContent=""}if(!de(t)){B.textContent=w.length>0?`\u9009\u62E9\u4ED3\u5E93 (${w.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",m.classList.add("hidden"),V.classList.add("hidden"),j||_!=="normal"?Ve([]):p.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let We=(t.adapters||[]).filter(ns=>ns.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${We}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",k.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),W.textContent="\u5DF2\u5F52\u6863 (0)",W.classList.add("hidden"),N.classList.contains("hidden")||Gn(N,t,ue),E.classList.contains("hidden")||Jn(E,t,wt);return}m.classList.remove("hidden"),V.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:re,testQueue:Pe,mergeQueue:Te}=t;B.textContent=`${re.repositoryName} \xB7 ${re.baseBranch} \u25BE`;let Ke=Math.max(1,re.totalLogicalProcessors??16),pt=re.testMaxCpuCores??0,ct=pt>0&&pt<Ke?`${pt}\u6838`:"\u6EE1\u6838",Pt=document.getElementById("slotLiveDot");Pt.className=re.dispatchPaused?"live-dot is-warn":re.activeSlotCount>0?"live-dot is-run":"live-dot";let yt=t.performancePlan?.currentMaxCpuPerformancePercent,Ft=yt!=null&&yt<100?` \xB7 CPU ${yt}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${re.activeSlotCount}/${re.maxConcurrency} \xB7 ${ct}${Ft}`;let $t=t.performancePlan?.recentEvents?.[0];q?$t&&$t.eventId!==F&&(F=$t.eventId,$t.triggerSource==="schedule"&&y(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${$t.presetName}\u300D\uFF1A${$t.summary}`)):(q=!0,F=$t?.eventId||null);let Nt=Te?.active,Re=Te?.queued?.length??0,en=Pe?.running||[],Kt=Pe?.queued?.length??0,$e=document.getElementById("queueLiveDot"),Ze=document.getElementById("queuePillText");if(k.classList.remove("is-active","is-test-running","is-warn"),Nt){k.classList.add("is-active"),$e.className="live-dot is-merge";let We=Re+Kt;Ze.textContent=`\u5408\u5165 #${Nt.taskId} ${Nt.stageLabel}${We>0?` (+${We})`:""}`}else if(en.length>0){k.classList.add("is-test-running"),$e.className="live-dot is-test";let We=en[0],ns=(We.totalStepCount||0)>0?` ${Math.min(We.currentStepIndex||(We.completedStepCount||0)+1,We.totalStepCount)}/${We.totalStepCount}`:"",to=We.estimatedRemainingMs?` ~${qe(We.estimatedRemainingMs)}`:"",Ls=Math.max(0,en.length-1)+Kt+Re;Ze.textContent=`\u6D4B\u8BD5 #${We.taskId}${ns}${to}${Ls>0?` (+${Ls})`:""}`}else Re>0||Kt>0?(k.classList.add("is-warn"),$e.className="live-dot is-warn",Ze.textContent=`\u961F\u5217\u7B49\u5F85 ${Re+Kt}`):($e.className="live-dot",Ze.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let bt=document.getElementById("pauseDispatchBtn");bt.innerHTML=re.dispatchPaused?`${le("play",12)}<span>\u6062\u590D</span>`:`${le("pause",12)}<span>\u6682\u505C</span>`,bt.className=re.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let tn=re.scheduledTasks||[],fn=tn.filter(We=>We.hasOverlapWarning),Bs=tn.filter(We=>We.enabled).length;document.getElementById("menuScheduleMeta").textContent=fn.length>0?`\u26A0 ${fn.length} \u544A\u8B66`:Bs>0?`${Bs} \u542F\u7528`:"";let es=document.getElementById("toolsAlertBadge");fn.length>0?(es.textContent=String(fn.length),es.classList.remove("hidden")):es.classList.add("hidden");let Ya=re.archivedTaskCount??0;W.textContent=`\u5DF2\u5F52\u6863 (${Ya})`,W.classList.toggle("hidden",i!=="board");let Za=St(re.tags||[]),Xa=h.selectedTagId!==null?String(h.selectedTagId):"";ne.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...Za.map(We=>`<option value="${We.tag.id}">${"\u3000".repeat(We.depth)}${s(We.tag.name)}</option>`)].join(""),ne.value=Xa;let nn=0;h.timePreset!=="all"&&nn++,h.filterTerminalOnly||nn++,h.includeChildTags||nn++,fe.textContent=String(nn),fe.classList.toggle("hidden",nn===0);let eo=nn>0||!!h.search.trim()||h.selectedTagId!==null;ie.classList.toggle("hidden",!eo);let ts=re.activeTotalTaskCount??re.tasks.filter(We=>!We.isArchived).length,Cs=re.tasks.filter(We=>!We.isArchived).length;pe.textContent=Cs===ts?`\u6D3B\u8DC3 ${ts} \u6761`:`\u663E\u793A ${Cs} / ${ts} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),Ve(fn),Se(),U.classList.contains("hidden")||vs(U,t,ue),N.classList.contains("hidden")||Gn(N,t,ue),E.classList.contains("hidden")||Jn(E,t,wt)}function Ve(w){if(j){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(J||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let Te=p.querySelector("#alertOpenUpdateModalBtn");Te&&(Te.onclick=()=>Qe.open());return}if(_==="restarting"){p.classList.add("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(g||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let Te=p.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>je.open());return}if(_==="stopped"){p.classList.remove("is-reconnecting"),p.classList.remove("hidden"),p.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${le("power",12)}<span>${s(g||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let Te=p.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>je.open());let Ke=p.querySelector("#alertReconnectSystemBtn");Ke&&(Ke.onclick=()=>{je.reconnect()});return}if(p.classList.remove("is-reconnecting"),!t||!de(t)){p.classList.add("hidden"),p.innerHTML="";return}let{snapshot:L}=t,ee=[];L.mergeLockTaskId&&ee.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${L.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${le("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${L.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Te of w)ee.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Te.lastTaskId||0}" title="${s(Te.overlapWarningMessage||"")}">
          ${le("alert",12)}<span>\u5B9A\u65F6\u300C${s(Te.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Te.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let re=L.staleSessionTaskIds||[];if(re.length>0&&ee.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${re[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${le("alert",12)}<span>${re.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${re.slice(0,3).join(", #")}${re.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),ee.length===0){p.classList.add("hidden"),p.innerHTML="";return}p.classList.remove("hidden"),p.innerHTML=`
      <div class="alert-strip-items">${ee.join("")}</div>
      ${w.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,p.querySelectorAll("[data-alert-unlock-lock]").forEach(Te=>{Te.onclick=()=>{let Ke=Number(Te.dataset.alertUnlockLock);(async()=>await _e(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Ke} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&ue.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),p.querySelectorAll("[data-alert-schedule-task]").forEach(Te=>{Te.onclick=()=>{let Ke=Number(Te.dataset.alertScheduleTask);Ke>0?It(Ke,!1):t&&Fe.open(t)}}),p.querySelectorAll("[data-alert-jump-task]").forEach(Te=>{Te.onclick=()=>{It(Number(Te.dataset.alertJumpTask),!1)}});let Pe=p.querySelector("#alertOpenScheduleBtn");Pe&&(Pe.onclick=()=>{t&&Fe.open(t)})}function Se(){if(!t||!de(t)||i!=="board"){S.classList.add("hidden"),S.innerHTML="";return}let w=t.snapshot.tasks||[],L=new Map(w.map($e=>[$e.id,$e]));for(let $e of[...l])L.has($e)||l.delete($e);if(l.size===0){S.classList.add("hidden"),S.innerHTML="";return}let ee=[...l].map($e=>L.get($e)).filter($e=>!!$e),re=ee.filter($e=>$e.status!=="Done"&&$e.status!=="Cancelled"),Pe=ee.filter($e=>!$e.isArchived&&$e.status==="Draft"),Te=ee.filter($e=>!$e.isArchived&&($e.status==="Failed"||$e.status==="Cancelled")),Ke=ee.filter($e=>!$e.isArchived),pt=ee.filter($e=>!!$e.isArchived),ct=ee.filter($e=>!$e.isArchived&&$e.status!=="Done"&&$e.status!=="Cancelled"),Pt=w.filter($e=>!$e.isArchived&&["Draft","Blocked","Queued"].includes($e.status));S.classList.remove("hidden"),S.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${ee.length}</strong> \u6761\u5DE5\u5355</span>
        ${Pt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${Pt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${w.length})</button>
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
    `;let yt=S.querySelector("#batchSelectNotStartedBtn");yt&&(yt.onclick=()=>{l.clear();for(let $e of Pt)l.add($e.id);Je()}),S.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let $e of w)l.add($e.id);Je()},S.querySelector("#batchClearSelectionBtn").onclick=()=>{l.clear(),c=null,Je()};let Ft=S.querySelector("#batchOpenEditBtn");Ft&&(Ft.onclick=()=>{t&&ee.length>0&&Ue.open(t,ee)});let $t=S.querySelector("#batchPublishBtn");$t&&($t.onclick=()=>{(async()=>{try{let $e=await e.batchUpdateTasks({taskIds:Pe.map(Ze=>Ze.id),publishDrafts:!0});y($e.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${$e.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),l.clear(),await R(!1,!0)}catch($e){y(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${$e.message}`)}})()});let Nt=S.querySelector("#batchRetryBtn");Nt&&(Nt.onclick=()=>{(async()=>{let $e=0,Ze=0;for(let bt of Te)try{await e.retryTask(bt.id),$e++}catch{Ze++}y(Ze===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${$e} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${$e} \u6761\u5DE5\u5355\uFF0C${Ze} \u6761\u5931\u8D25`),l.clear(),await R(!1,!0)})()});let Re=S.querySelector("#batchArchiveBtn");Re&&(Re.onclick=()=>{(async()=>{if(await _e(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${Ke.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ze=Ke.map(tn=>tn.id),bt=await e.archiveTasksBatch(Ze,!0);a!==null&&Ze.includes(a)&&he(),y(bt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ze.length} \u6761\u5DE5\u5355`),l.clear(),await R(!1,!0)}catch(Ze){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ze.message}`)}})()});let en=S.querySelector("#batchUnarchiveBtn");en&&(en.onclick=()=>{(async()=>{try{let $e=pt.map(bt=>bt.id),Ze=await e.archiveTasksBatch($e,!1);y(Ze.message||`\u5DF2\u6279\u91CF\u6062\u590D ${$e.length} \u6761\u5DE5\u5355`),l.clear(),await R(!1,!0)}catch($e){y(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${$e.message}`)}})()});let Kt=S.querySelector("#batchCancelBtn");Kt&&(Kt.onclick=()=>{(async()=>{if(!await _e(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${ct.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ze=0,bt=0;for(let tn of ct)try{await e.cancelTask(tn.id,"KeepDependentsBlocked",!1),Ze++}catch{bt++}y(bt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355\uFF0C${bt} \u6761\u5931\u8D25`),l.clear(),await R(!1,!0)})()})}function Je(){if(t){if(be(),!de(t)){S.classList.add("hidden"),Bn(T),ba(T,t,e,{onRepositoryChanged:async()=>{ce(),await R(!1,!0)},onUserConfigUpdated:async()=>{await R(!1,!0)},onOpenWorkflowLibrary:()=>{it.open()},onOpenSessionLocal:()=>{ze.open()}});return}i==="board"?_a(T,t,{archivedSectionExpanded:o,collapsedTaskIds:r,selectedTaskIds:l},{onSelectTask:w=>{It(w,!1)},onToggleTaskSelection:(w,L,ee,re)=>{if(ee&&c!==null&&re.length>0){let Pe=re.indexOf(c),Te=re.indexOf(w);if(Pe>=0&&Te>=0){let Ke=Math.min(Pe,Te),pt=Math.max(Pe,Te);for(let ct=Ke;ct<=pt;ct++)L?l.add(re[ct]):l.delete(re[ct])}else L?l.add(w):l.delete(w)}else L?l.add(w):l.delete(w);c=w,Je()},onToggleSectionSelection:(w,L)=>{for(let ee of w)L?l.add(ee):l.delete(ee);Je()},onOpenTaskFolder:w=>{(async()=>{try{let L=await e.openTaskStorageFolder(w);y(L.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${w} \u6587\u4EF6\u7A7A\u95F4`)}catch(L){y(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${L.message}`)}})()},onForceWake:w=>{(async()=>{try{await e.forceWake(w,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${w} \u5DF2\u5F3A\u5236\u5524\u9192`),await R(!1,!0)}catch(L){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${L.message}`)}})()},onApprovePlan:w=>{(async()=>{try{await e.approvePlan(w,!0),y(`\u5DE5\u5355 #${w} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await R(!1,!0)}catch(L){y(`\u6279\u51C6\u5931\u8D25\uFF1A${L.message}`)}})()},onRetryTask:w=>{(async()=>{try{await e.retryTask(w),y(`\u5DE5\u5355 #${w} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await R(!1,!0)}catch(L){y(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${L.message}`)}})()},onStartTaskNow:w=>{(async()=>{try{await e.startTaskNow(w),y(`\u5DE5\u5355 #${w} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await R(!1,!0)}catch(L){y(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${L.message}`)}})()},onArchiveTask:(w,L)=>{(async()=>{try{let ee=await e.archiveTask(w,L);y(ee.message||(L?`\u5DE5\u5355 #${w} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${w} \u5DF2\u53D6\u6D88\u5F52\u6863`)),L&&a===w&&he(),await R(!1,!0)}catch(ee){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ee.message}`)}})()},onBulkArchiveDone:w=>{w.length&&(async()=>{y(`\u6B63\u5728\u5F52\u6863 ${w.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let L=await e.archiveTasksBatch(w,!0);a!==null&&w.includes(a)&&he(),y(L.message||`\u5DF2\u5F52\u6863 ${L.archivedTaskCount??w.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await R(!1,!0)}catch(L){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${L.message}`)}})()},onToggleTreeNode:w=>{r.has(w)?r.delete(w):r.add(w),Je()},onSetTreeCollapsedAll:(w,L)=>{for(let ee of w)L?r.add(ee):r.delete(ee);Je()},onToggleArchivedSection:()=>{o=!o,R(!1,!0)}}):(Bn(T),n?Qa(T,n,t.snapshot.tags||[],{onSelectTask:w=>{It(w,!1)},includeArchived:v,onToggleIncludeArchived:()=>{v=!v,R(!1,!0)},rangePreset:h.timePreset!=="all"?h.timePreset==="custom"?"custom":h.timePreset:u,onChangeRangePreset:w=>{u=w,h.timePreset!=="all"&&(h.timePreset="all",Z.value="all",oe.classList.add("hidden")),R(!1,!0)}}):(T.className="tree-page",T.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),un(),Be.refresh(t),Ue.refresh(t),et.refresh(t),ft.refresh(t),Fe.refresh(t)}}function zt(w,L){if(b.delete(w),b.set(w,L),b.size>40){let ee=b.keys().next().value;ee!==void 0&&b.delete(ee)}}function Ln(w){let L=t?.snapshot;if(!L)return null;let ee=L.tasks||[],re=ee.find(Re=>Re.id===w);if(!re)return null;let Pe=new Map(ee.map(Re=>[Re.id,Re])),Te=new Map((L.tags||[]).map(Re=>[Re.id,Re])),Ke=re.parentTaskId?Pe.get(re.parentTaskId)??null:null,pt=ee.filter(Re=>Re.parentTaskId===w),ct=ee.filter(Re=>(Re.dependencyIds||[]).includes(w)),Pt=(re.dependencyIds||[]).map(Re=>Pe.get(Re)).filter(Re=>!!Re).map(Re=>({taskId:Re.id,title:Re.title,status:Re.status,mergedCommitHash:Re.mergedCommitHash??null})),yt=(re.tagIds||[]).map(Re=>Te.get(Re)).filter(Re=>!!Re),Ft=t?.testQueue,Nt=[...Ft?.running||[],...Ft?.queued||[],...Ft?.recentCompleted||[]].find(Re=>Re.taskId===w)??null;return{detail:{task:re,parentTask:Ke,subtasks:pt,subtaskProgress:L.subtaskProgressByTaskId?.[String(w)]??null,tags:yt,prerequisites:Pt,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:L.unreadMessageCounts?.[String(w)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(w),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(w),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(w),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(w),isStaleSession:(L.staleSessionTaskIds||[]).includes(w),sessionActivity:L.sessionActivities?.[String(w)]??null,latestTestRun:Nt}}function Xt(w){let L=new Map((t?.snapshot.tasks||[]).map(Pe=>[Pe.id,Pe])),ee=t?.mergeQueue?.active??null,re=t?.mergeQueue?.queued?.find(Pe=>Pe.taskId===w.detail.task.id);ta(w,e,{onRefresh:()=>R(!0,!0),onSelectTask:Pe=>{It(Pe,!1)},onEditTask:(Pe,Te)=>{t&&Be.openEdit(t,Pe,Te)},onCreateSubtask:Pe=>{t&&Be.openCreate(t,Pe)},onOpenDocument:Pe=>{kt.openDocument(Pe)},onOpenTaskLogs:Pe=>{me.openLiveLogs(Pe)},onOpenTestLogFile:Pe=>{let Te=Pe.startsWith("run-")?`${Pe}.log`:`run-${Pe}.log`;me.openLogFile("test",Te)},onCloseDrawer:he},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:L,activeMerge:ee,mergeQueueEntry:re}),un()}async function It(w,L){if(L){let re=document.getElementById("detailDrawer");if(!re||re.classList.contains("hidden"))return}let ee=++$;if(a=w,!L){let re=b.get(w),Pe=re??Ln(w);if(Pe&&(Xt(Pe),!re)){let Te=document.getElementById("detailSlotEvents");Te&&(Te.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let re=await e.getTask(w);if(ee!==$||a!==w)return;zt(w,re),Xt(re)}catch(re){if(j||_!=="normal")return;!L&&ee===$&&a===w&&y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${re.message}`)}}async function R(w=!1,L=!1){if(!f&&!(w&&_==="stopped")){f=!0;try{let ee=rs(h,o),re=await e.getSnapshot(ee),Pe=He(re),Te=L||!t||Pe!==H;t=re,H=Pe;let Ke=!1;if(i==="timeline"&&de(t)){let pt=h.timePreset==="all"?{...h,timePreset:u}:h,ct=rs(pt,v),Pt=await e.getTimeline(ct),yt=JSON.stringify(Pt);Ke=L||!n||yt!==x,n=Pt,x=yt}Te||Ke?Je():be(),a!==null&&de(t)&&await It(a,!0),it.refreshIfOpen(),ze.refreshIfOpen()}catch(ee){if(j||_!=="normal")return;let re=ee.message||String(ee);t?w||y(`\u5237\u65B0\u5931\u8D25\uFF1A${re}`):Le("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",re)}finally{f=!1}}}let Ye=(w,L,ee,re="auto")=>{let Pe=w.classList.contains("hidden");if(G(w),!Pe){w.classList.add("hidden");return}ee&&ee(),w.classList.remove("hidden"),ga(w,L,re)},wt={onSwitchRepo:async w=>{try{let L=await e.switchRepository(w);y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${L.repository.name}`),ce(),await R(!1,!0)}catch(L){y(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${L.message}`)}},onOpenManager:w=>{ve.open(t,w)}};B.onclick=w=>{w.stopPropagation(),Ye(E,B,()=>{t&&Jn(E,t,wt)},"left")},k.onclick=w=>{if(w.stopPropagation(),!de(t)){ve.open(t,"repos");return}Ye(U,k,()=>{t&&vs(U,t,ue)},"right")},d.onclick=w=>{w.stopPropagation(),Ye(N,d,()=>{t&&Gn(N,t,ue)},"right")},I.onclick=w=>{w.stopPropagation(),Ye(K,I,void 0,"right")},M.onclick=w=>{w.stopPropagation(),Ye(O,M,void 0,"left")},window.addEventListener("resize",()=>G()),document.addEventListener("click",w=>{let L=w.target;!E.contains(L)&&!U.contains(L)&&!N.contains(L)&&!K.contains(L)&&!O.contains(L)&&G()}),P.onclick=()=>{R(!1,!0)},X.onclick=()=>{G(),de(t)&&Be.openCreate(t,null)},Q.onclick=()=>{G(),ze.open()},W.onclick=()=>{G(),Ne()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{G(),it.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{G(),ze.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{G(),ve.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{G(),ke()},document.getElementById("menuTestProfilerBtn").onclick=()=>{G(),de(t)?Ce.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{G(),Ie()},document.getElementById("menuScheduleBtn").onclick=()=>{G(),de(t)?Fe.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{G(),de(t)?et.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{G(),de(t)?ft.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{G(),me.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{G(),Qe.open()},document.getElementById("menuSystemBtn").onclick=()=>{G(),je.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(G(),!de(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Ee("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>xe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let w=document.getElementById("confirmFastForwardBtn"),L=document.getElementById("fastForwardCleanUntracked").checked;w.disabled=!0,w.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(L).then(ee=>(xe("fastForwardModal"),y(ee.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),R(!1,!0))).catch(ee=>{y(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${ee.message}`)}).finally(()=>{w.disabled=!1,w.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Rn("detailDrawer","button")};let st=w=>{i!==w&&(i=w,Je(),w==="timeline"&&R(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>st("board"),document.getElementById("viewTimelineBtn").onclick=()=>st("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let w=!t.snapshot.dispatchPaused;ue.onUpdateRuntime(w).then(()=>{y(w?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},Z.onchange=()=>{h.timePreset=Z.value,oe.classList.toggle("hidden",h.timePreset!=="custom"),R(!1,!0)},ge.onchange=()=>{h.customFrom=ge.value,R(!1,!0)},z.onchange=()=>{h.customTo=z.value,R(!1,!0)},se.onchange=()=>{h.filterTerminalOnly=se.checked,R(!1,!0)},ne.onchange=()=>{h.selectedTagId=ne.value?Number(ne.value):null,R(!1,!0)},we.onchange=()=>{h.includeChildTags=we.checked,R(!1,!0)},ye.oninput=()=>{h.search=ye.value,window.clearTimeout(A),A=window.setTimeout(()=>{R(!0,!0)},250)},ie.onclick=()=>{h.timePreset="all",h.customFrom="",h.customTo="",h.filterTerminalOnly=!0,h.search="",h.selectedTagId=null,h.includeChildTags=!0,Z.value="all",oe.classList.add("hidden"),ge.value="",z.value="",se.checked=!0,ne.value="",we.checked=!0,ye.value="",R(!1,!0)},document.getElementById("attachForm").addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let L=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,xe("attachModal"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${L.id}`),await R(!1,!0)}catch(L){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${L.message}`)}})()}),window.addEventListener("keydown",w=>{if(w.key==="Escape"){G(),as()===null&&l.size>0&&(l.clear(),c=null,Je());return}if(as()!==null)return;let L=w.target?.tagName;L==="INPUT"||L==="TEXTAREA"||L==="SELECT"||w.ctrlKey||w.metaKey||w.altKey||(w.key==="/"?(w.preventDefault(),ye.focus(),ye.select()):w.key==="1"?st("board"):w.key==="2"&&st("timeline"))}),window.addEventListener("error",w=>{Le("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",w.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",w=>{if(j||_!=="normal")return;let L=w.reason instanceof Error?w.reason.message:String(w.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Le("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",L)}),(async()=>{try{await e.connect(w=>{t=w,H=He(w),Je()},()=>{R(!0,!1)},w=>{let L=document.getElementById("bootSubText");L&&!t&&(L.textContent=w)}),t||await R(!1,!0),Qe.loadInitialStatus()}catch(w){Le("\u8FDE\u63A5 AgentBoard \u5931\u8D25",w.message||String(w))}})()}function vt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function ae(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i=a?JSON.parse(a):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var Xn=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ae(`/api/board${vt(t)}`)}listArchivedTasks(t){return ae(`/api/tasks/archived${vt(t)}`)}getTask(t){return ae(`/api/tasks/${t}`)}createTask(t){return ae("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ae(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ae("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ae("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ae(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ae(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ae(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ae(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ae(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return ae(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ae(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ae(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ae(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ae(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ae("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return ae(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return ae(`/api/workflows${vt(t)}`)}getWorkflow(t){return ae(`/api/workflows/item${vt({ref:t})}`)}validateWorkflow(t){return ae("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ae("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ae("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ae(`/api/workflows/item${vt({ref:t,layer:n})}`,{method:"DELETE"})}listWorkflowRuns(t={}){return ae(`/api/workflows/runs${vt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ae("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ae(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ae(`/api/analytics/timeline${vt(t)}`)}inspectCommits(t){return ae(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return ae(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return ae(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r=o?JSON.parse(o):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return ae(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ae(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ae(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ae(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ae(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ae(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return ae(`/api/logs${vt(t)}`)}listLogFiles(t="all"){return ae(`/api/logs/files${vt({kind:t})}`)}readLogFileTail(t,n,a=400){return ae(`/api/logs/files/content${vt({kind:t,file:n,tailLines:a})}`)}createTag(t){return ae("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ae(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ae(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ae("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return ae("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return ae(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return ae("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}listOrphanWorktrees(){return ae("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return ae("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ae("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ae("/api/performance-plans")}setPerformancePlanEnabled(t){return ae("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ae("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ae("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ae("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ae("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ae(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ae(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ae(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ae(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ae(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ae("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ae("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ae(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ae(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ae("/api/repos")}addOrCreateRepository(t){return ae("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ae(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ae(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ae(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ae("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ae(`/api/fs/browse${vt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ae("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ae("/api/update/status")}checkForUpdates(){return ae("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ae("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ae("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ae("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ae("/api/system/status")}restartSystem(){return ae("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ae("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return ae(`/api/tests/profiler${vt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ae(`/api/tests/smart-config/preview${vt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ae("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Ja(new Xn);})();
