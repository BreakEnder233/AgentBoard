(()=>{var Gs={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'};function Y(e,t=14,n=""){let s=Gs[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Ks=1e3,Js=10,_t=new Map,Oe=[],Mt=new Map,An=!1;function cn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Rn(){Oe.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ks+t*Js))})}function Zs(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Hn(){An||(An=!0,window.addEventListener("keydown",e=>{if(Oe.length===0)return;let t=Oe[Oe.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Oe.pop();return}if(e.key==="Escape"){if(_t.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),jt(t.id,"escape");return}if(e.key==="Tab"){let s=cn(n);if(s.length===0)return;let i=s[0],a=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?a:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),a.focus()):!e.shiftKey&&r===a&&(e.preventDefault(),i.focus())}},!0))}function Ee(e){Hn(),_t.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Mt.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Mt.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Mt.get(e.id)===!0;Mt.set(e.id,!1),s&&n.target===t&&jt(e.id,"backdrop")}))}function Pe(e,t){Hn(),_t.has(e)||Ee({id:e});let n=document.getElementById(e);if(!n)return;let s=Oe.findIndex(r=>r.id===e),i=null;if(s>=0)i=Oe[s].openerEl,Oe.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Oe.push({id:e,openerEl:i}),Rn(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let a=document.activeElement;if(!a||!n.contains(a)){let r=n.querySelector("[autofocus]")||cn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ge(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Mt.delete(e);let n=Oe.findIndex(i=>i.id===e),s=null;if(n>=0&&(s=Oe[n].openerEl,Oe.splice(n,1)),Rn(),s&&s.isConnected&&Oe.length===0)s.focus();else if(Oe.length>0){let i=document.getElementById(Oe[Oe.length-1].id);i&&!i.contains(document.activeElement)&&cn(i)[0]?.focus()}}function jt(e,t="button"){let n=_t.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Zs(s),y(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||ge(e)):ge(e),!0)}function Dn(){for(let e=Oe.length-1;e>=0;e--){let t=Oe[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Ye(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(a=>a.isAvailable)?.name?.trim();if(s)return s;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var De={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ft={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},On={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function dt(e){return e?e.slice(0,10):""}function Ce(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function zt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let a=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${r} ${s}:${i}`}function un(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${a}:${r}`}function Ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),a=n%60;return a>0?`${i}h ${a}m`:`${i}h`}function We(e){return e==null||!Number.isFinite(e)?"":Ne(Math.max(0,e)/1e3)}function Vt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ne(t)}`}var Fn=4500,Ys=1e4;function Xs(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function y(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Xs(e),i=t?.durationMs??(s?Ys:Fn);n._duration=i;let a=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{a(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Fn)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,a()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${Y("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${Y("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${o(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${Y("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{a(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Je(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){y(e);return}navigator.clipboard.writeText(e).then(()=>y(`${t}\uFF1A${e}`)).catch(()=>y(e))}function tt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(l)||[];d.push(r),t.set(l,d)}for(let r of t.values())r.sort((l,d)=>l.sortOrder-d.sortOrder||l.id-d.id);let s=[],i=new Set,a=(r,l,d)=>{let p=t.get(r)||[];for(let g of p){if(i.has(g.id))continue;i.add(g.id);let f=d?`${d} / ${g.name}`:g.name;s.push({tag:g,depth:l,fullPath:f}),a(g.id,l+1,f)}};return a(null,0,""),s}function mn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,i=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let a=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(a-24*36e5).toISOString(),n.toUtc=new Date(a).toISOString()}else if(e.timePreset==="today"){let a=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=a.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let a=new Date(e.customTo);a.setHours(23,59,59,999),n.toUtc=a.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var St=null,Nn=!1;function Xe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let i=document.getElementById("confirmModal"),a=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),p=document.getElementById("confirmModalCloseBtn");return!i||!a||!r||!l||!d||!p?Promise.resolve(!1):(St&&St(!1),Nn||(Nn=!0,Ee({id:"confirmModal",onClose:()=>{St?.(!1)}})),a.textContent=t,r.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(g=>{let f=!1,x=u=>{f||(f=!0,St=null,l.onclick=null,d.onclick=null,p.onclick=null,ge("confirmModal"),g(u))};St=x,l.onclick=()=>x(!0),d.onclick=()=>x(!1),p.onclick=()=>x(!1),Pe("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function It(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function Wn(e,t){return t.priority-e.priority||e.id-t.id}function qn(e,t){if(e.length<=1)return{nodes:e.map(M=>({task:M,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(M.dependencyIds||[]).filter(S=>S!==M.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(M=>M.id)),s=new Map(e.map(M=>[M.id,M])),i=new Map,a=new Map,r=new Map,l=new Map,d=new Map;for(let M of e)i.set(M.id,[]),a.set(M.id,[]),r.set(M.id,[]),l.set(M.id,0),d.set(M.id,[]);let p=new Map,g=(M,S)=>{let $=p.get(M);if($)return $;if(S.has(M))return new Set;S.add(M);let P=new Set,v=t?.get(M);if(v)for(let C of v.dependencyIds||[])if(n.has(C))P.add(C);else for(let H of g(C,S))P.add(H);return S.delete(M),p.set(M,P),P},f=!1;for(let M of e){let S=new Set,$=i.get(M.id),P=a.get(M.id),v=r.get(M.id);for(let C of M.dependencyIds||[])if(C!==M.id){if(n.has(C))$.includes(C)||$.push(C),S.add(C);else if(v.includes(C)||v.push(C),t){let H=g(C,new Set);for(let V of H)V!==M.id&&!$.includes(V)&&!P.includes(V)&&(P.push(V),S.add(V))}}for(let C of S)f=!0,d.get(C).push(M.id),l.set(M.id,(l.get(M.id)||0)+1)}let x=new Map,u=[];for(let M of e)x.set(M.id,0),(l.get(M.id)||0)===0&&u.push(M);let I=()=>{u.sort((M,S)=>(x.get(M.id)||0)-(x.get(S.id)||0)||Wn(M,S))};I();let L=[];for(;u.length>0;){let M=u.shift();L.push(M.id);let S=x.get(M.id)||0,$=!1;for(let P of d.get(M.id)||[]){let v=Math.max(x.get(P)||0,S+1);x.set(P,v);let C=(l.get(P)||0)-1;l.set(P,C),C===0&&(u.push(s.get(P)),$=!0)}$&&I()}let w=new Set(L),k=L.reduce((M,S)=>Math.max(M,x.get(S)||0),0),R=e.filter(M=>!w.has(M.id)),b=R.length>0;b&&R.sort((M,S)=>(l.get(M.id)||0)-(l.get(S.id)||0)||Wn(M,S));let E=[];for(let M of L)E.push({task:s.get(M),waveIndex:x.get(M)||0,inSiblingDeps:i.get(M)||[],indirectSiblingDeps:a.get(M)||[],externalDeps:r.get(M)||[],inCycle:!1});let O=L.length>0?k+1:0;for(let M of R)E.push({task:M,waveIndex:O,inSiblingDeps:i.get(M.id)||[],indirectSiblingDeps:a.get(M.id)||[],externalDeps:r.get(M.id)||[],inCycle:!0});let W=E.length>0?Math.max(...E.map(M=>M.waveIndex))+1:0;return{nodes:E,waveCount:W,hasInternalDeps:f,hasCycle:b}}var ea=25*1024*1024;function Et(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function jn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Un(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ta(e.type,t),a=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${a}_${s}${i}`,{type:e.type||"application/octet-stream"})}function ta(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function vt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(Un(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Un(s))}return t}function na(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Bt(e,t,n){let s=[],i=n?.maxCount??50,a=n?.currentCount??0;for(let r of e){if(a>=i){y(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){y(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>ea){y(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),a++}return s}function pn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(p=>p.isImage),i=e.filter(p=>!p.isImage),a=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(p=>{let g=t.getCachedAttachmentPreviewUrl(p),f=g?`src="${o(g)}"`:"";return`
            <div class="att-img-card" data-att-id="${o(p.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${o(p.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${o(p.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${o(p.id)}" ${f} alt="${o(p.fileName)}" loading="lazy" />
                ${g?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${o(p.fileName)} (${Et(p.sizeBytes)})">${o(p.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${o(p.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${o(p.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${a?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${o(p.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",d=i.length>0?`
      <div class="att-file-list">
        ${i.map(p=>`
          <div class="att-file-row" data-att-id="${o(p.id)}">
            <span class="att-file-icon">${jn(p)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${o(p.fileName)}">${o(p.fileName)}</span>
              <span class="att-size">${Et(p.sizeBytes)} \xB7 ${o(p.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${o(p.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${o(p.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${a?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${o(p.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${d}</div>`}function Qt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${o(n.id)}" ${s?`src="${o(s)}"`:""} alt="${o(n.fileName)}" />`:`<span class="att-pending-icon">${jn(n)}</span>`;return`
      <div class="att-pending-chip" title="${o(n.fileName)} (${Et(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${o(n.id)}">
          ${i}
          <span class="att-pending-name">${o(n.fileName)}</span>
          <span class="att-pending-size">${Et(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${o(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function sa(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let a=i.dataset.attImgId;if(!a)return;let r=s.get(a);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="\u9884\u89C8\u5931\u8D25")}))})}function yt(e,t,n,s){let i=new Map(t.map(a=>[a.id,a]));sa(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attPreview||"");l&&(l.isImage?Ct(l,n):n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attCopyPath||"");l&&Je(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(d=>y(`\u5220\u9664\u5931\u8D25\uFF1A${d.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(d=>y(`\u79FB\u9664\u5931\u8D25\uFF1A${d.message}`))}})}var _n=!1;function Ct(e,t,n){let s=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),a=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),p=document.getElementById("closeLightboxBtn");if(!s||!i||!a||!r)return;a.textContent=`${e.fileName} (${Et(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let g=n||t.getCachedAttachmentPreviewUrl(e);g?i.src=g:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(x=>{i.src=x}).catch(x=>{y(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${x.message}`)}));let f=()=>{ge("imageLightbox")};_n||(_n=!0,Ee({id:"imageLightbox",onClose:f})),p&&(p.onclick=f),l&&(l.onclick=()=>Je(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(x=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${x.message}`))}),Pe("imageLightbox")}function it(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=na(s.dataTransfer);i.length>0&&t(i)}}function Gt(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let a=e.length-n,r=a>0?Math.round(t*1e3/a)/10:0;return{totalCount:e.length,effectiveTotalCount:a,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function Kt(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,a=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),d=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",p=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${o(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${a}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${o(p)} (${n}%)</span>
        ${d}
      </span>
    `;if(t==="detail"){let g=[`\u5DF2\u5B8C\u6210 <strong>${e.completedCount}</strong> / \u6709\u6548 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&g.push(`\u8FDB\u884C\u4E2D/\u5F85\u529E ${e.activeCount}`),e.failedCount>0&&g.push(`<span class="subtask-progress-fail">\u9700\u4ECB\u5165 ${e.failedCount}</span>`),e.cancelledCount>0&&g.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${o(l)}">
        <div class="subtask-progress-head">
          <span>${g.join(" \xB7 ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${a}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${o(l)}">
      <div class="subtask-progress-head">
        <span>\u5B50\u5355 ${o(p)} ${d}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${a}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function zn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Vn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Qn(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Gn(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,a=1/n*100,l=t.find(p=>p.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let p=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),g=Math.min(.95,Math.max(.08,p/l));return{pct:Math.min(97,Math.max(5,Math.round(i+a*g))),basePct:i,spanPct:a,currentStepEstMs:l}}let d=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:a,currentStepEstMs:l}}function Lt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ne(Math.max(0,(s-n)/1e3))}function aa(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${We(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${We(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${o(t.command)}">${s} ${o(t.shortLabel)}${o(i)}</span>`}).join("")}
    </div>
  `}function Jt(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),a=Array.from({length:s},(g,f)=>`<span class="merge-stage-seg ${f+1<i?"is-done":f+1===i?"is-active":""}"></span>`).join(""),r=Lt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${o(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${o(e.detailNote)}</div>`:"",p=n&&n.status==="Running"?At(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${o(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(l)}">${o(r)}${o(l)}</span>
        </div>
        <div class="merge-stage-segs">${a}</div>
        ${d}
      </div>
      ${p}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${We(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function At(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Qn(e);if(e.status==="Running"){let a=Gn(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",g=e.plannedSteps?.find(w=>w.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,f=e.startedAtUtc||"",x=e.estimatedTotalMs||0,u=Lt(f),I=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",L=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${o(`${i} ${d}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||g}`)}">
        <div class="test-progress-head">
          <span>${o(i)} \xB7 <strong>${o(g)}</strong> (${o(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${o(f)}"
            data-live-est-ms="${x>0?x:""}">${o(u)}${o(I)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${L}"
            style="width:${a.pct}%;"
            data-live-bar-since="${o(e.currentStepStartedAtUtc||f)}"
            data-live-bar-est-ms="${a.currentStepEstMs}"
            data-live-bar-base-pct="${a.basePct.toFixed(1)}"
            data-live-bar-span-pct="${a.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?aa(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let a=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${We(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${o(`${i}\u6392\u961F ${a}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${o(i)}\u6392\u961F <strong>${o(a)}</strong></span>
          <span class="test-progress-meta">${o(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let a=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",r=Lt(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${o(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${o(i)}\u901A\u8FC7${o(a)}</span>
          <span class="test-progress-meta">${r?o(r):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${o(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${o(i)}\u5931\u8D25</span>
          <span class="test-progress-meta">${o(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${o(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Kn(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,d)=>`<span class="merge-stage-seg ${d+1<s?"is-done":d+1===s?"is-active":""}"></span>`).join(""),a=Lt(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${s}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(r)}">${o(a)}${o(r)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${o(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${o(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${i}</div>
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
  `}function Jn(e){if(!e)return"";let t=Qn(e),n=Gn(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,a=Lt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,p=d?`
      <div class="test-step-list">
        ${d.map(f=>{let x=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",u=f.status==="Succeeded"?"\u2713":f.status==="Running"?"\u27F3":f.status==="Failed"?"\u2715":"\u25CB",I="";if(f.actualDurationMs)I=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` \xB7 exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let L=f.estimatedDurationMs?` / \u9884\u8BA1 ~${We(f.estimatedDurationMs)}`:"";I=`<span data-live-since="${o(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${o(L)}">\u8FDB\u884C\u4E2D${o(L)}</span>`}else f.estimatedDurationMs?I=`\u9884\u8BA1 ~${We(f.estimatedDurationMs)}`:I=f.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${x}" title="${o(f.command)}">
              <span>${u} [${f.index}] <strong>${o(f.shortLabel)}</strong> <span class="text-faint mono">${o(f.command)}</span></span>
              <span class="test-progress-meta">${I}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,x)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"\u2713":"\u2715"} [${x+1}] ${o(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} \xB7 ${(f.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",g=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${We(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${o(t)}\u8FDB\u5EA6\uFF08${o(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${o(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${o(e.runId)}${a?` \xB7 ${o(a)}`:""}${o(g)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${o(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${o(e.filter)}</code>`:""}${s>0?` \xB7 \u6B65\u9AA4 ${i}/${s}`:""}</span>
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
        ${p}
      </div>
    </div>
  `}var Ht=null,Yn=new Map,Zt=new Set,Rt=new Map,nt=0;function Xn(){Ht=null,nt=0}function es(){if(Ht===null)return!1;if(nt>0)return!0;let e=Rt.get(Ht);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ts(e,t,n,s){let{detail:i,sessionOpenHint:a}=e,r=i.task,l=document.getElementById("detailBody"),d=document.getElementById("detailId");d.textContent=`#${r.id}`,d.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,d.onclick=()=>Je(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let p=document.getElementById("detailStatus");if(p.textContent=De[r.status]||r.status,p.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(Ht===r.id&&!!l.querySelector("#detailSlotTop"))){Ht=r.id,l.innerHTML=`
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
    `;let L=Yn.get(r.id);if(L){let w=document.getElementById("commitInspectArea");w&&(w.innerHTML=ss(L))}ra(r.id,t,n)}let f=l.scrollTop,x=document.getElementById("detailMsgList"),u=x.scrollTop;ns(e,t,n,s,a),l.scrollTop=f,x.scrollTop=u,document.getElementById("detailDrawer").classList.contains("hidden")&&Pe("detailDrawer")}function ns(e,t,n,s,i){let{detail:a,liveSessionState:r,waiterConnected:l,collabWaiterConnected:d,mergeWaiterConnected:p,pendingMergeRetry:g,isStaleSession:f,sessionActivity:x}=e,u=a.task,I=[];if(["Done","Cancelled"].includes(u.status)||I.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),u.status==="Draft"&&I.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),u.status==="Queued"){let h=(a.prerequisites||[]).filter(Fe=>Fe.status!=="Done"&&Fe.status!=="Cancelled"),we=h.length>0,ze=we?`\u524D\u7F6E\u4F9D\u8D56 ${h.map(Fe=>`#${Fe.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";I.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${we?"disabled":""} title="${o(ze)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}u.status==="Waiting"&&I.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),u.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(u.status)&&I.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),u.status==="PlanReady"&&I.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),u.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(u.status)&&I.push(`<button type="button" class="btn btn-sm" id="actMerge">${u.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(u.status)&&I.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let L=u.executionMode!=="ExternalSession"&&["Running","Planning"].includes(u.status)&&!u.sessionId,w=r==="NotFound";u.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(u.status)&&(f||L||w)&&I.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(u.status==="Failed"||u.status==="Cancelled")&&I.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),I.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let R=(a.subtasks?.length||0)>0;u.isArchived?(I.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),R&&I.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):(I.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),R&&I.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let b=[];u.isArchived&&b.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Ce(u.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),g&&b.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let E=s.schedules.filter(h=>h.hasOverlapWarning&&h.lastTaskId===u.id);for(let h of E)b.push(`<div class="banner banner-err">\u26A0 ${o(h.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${h.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);L?b.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):w?b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),a.unreadMessageCount>0&&!d&&b.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let O=s.activeMerge&&s.activeMerge.taskId===u.id?s.activeMerge:null,W=u.status==="MergeQueued"||O?Kn(O,s.mergeQueueEntry):"",M=Jn(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${I.join("")}</div>
    ${b.join("")}
    ${W}
    ${M}
  `;let S=a.tags?.length?a.tags.map(h=>`<span class="tag tag-custom" style="border-color:${o(h.color)};color:${o(h.color)};">${o(h.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',$=a.parentTask?`<button type="button" class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${o(De[a.parentTask.status]||a.parentTask.status)}] ${o(a.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',P=u.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${u.waitingForTaskIds?.length?u.waitingForTaskIds.map(h=>`#${h}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${o(u.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${o(Vt(u.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${u.waitReason?`<br/>\u539F\u56E0\uFF1A${o(u.waitReason)}`:""}
      </div>
    `:"",v=u.scheduledTaskId?s.schedules.find(h=>h.id===u.scheduledTaskId):null,C=u.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${o(v?`${v.name} (#${v.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${u.scheduledTaskId}`)}</span>
        ${u.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${o(u.scheduledIssueKey)}</span>`:""}
        ${da(v)}
      </div>
    `:"",H=u.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${p?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",V=Array.from(new Set([...u.sessionIds||[],...u.sessionId?[u.sessionId]:[]].filter(Boolean))),re=V.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${V.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${V.map(h=>`<code>${o(h)}</code>`).join("\u3001")}</div>`:"",ue=oa(a.stageSpans||[]),N=a.attachments||[],X=a.workspaceFiles||[],Z=a.storageDirPath||"",ee=!["Done","Cancelled"].includes(u.status)&&!u.isArchived,A=u.walkthroughDocPath?X.find(h=>h.relativePath.toLowerCase()===u.walkthroughDocPath.toLowerCase()):X.find(h=>h.role==="walkthrough"),Q=u.planDocPath?X.find(h=>h.relativePath.toLowerCase()===u.planDocPath.toLowerCase()):X.find(h=>h.role==="plan"),m=u.requireWalkthrough||A?`
      <div class="section">
        <div class="wt-banner-card ${A?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${A?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${A?`${o(A.relativePath)} \xB7 ${(A.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${o(Ce(A.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${A?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${ee?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${A?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",D=X.filter(h=>!h.isImage),te=D.length>0?`
      <div class="ws-file-list">
        ${D.map(h=>{let we=h.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':h.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':h.isMarkdown?'<span class="tag">MD</span>':h.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',ze=h.sizeBytes<1024?`${h.sizeBytes} B`:`${(h.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${o(h.relativePath)}" data-ws-istext="${h.isText?"1":"0"}" title="${o(h.storagePath)}">
                ${we}
                <span class="ws-file-path">${o(h.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${ze}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${h.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${o(h.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${h.isText&&ee?`<button type="button" class="btn btn-xs" data-ws-edit="${o(h.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${o(h.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${ee?`<button type="button" class="btn btn-xs" data-ws-delete="${o(h.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",se=N.filter(h=>h.isImage),B=X.filter(h=>h.isImage&&!se.some(we=>we.id===h.attachmentId)),j=N.filter(h=>!h.isImage&&!X.some(we=>we.attachmentId===h.id)),z=[...se,...j],ce=z.length>0?pn(z,t,{canDelete:ee}):"",oe=B.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${B.map(h=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${o(h.relativePath)}" title="${o(h.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${o(h.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(h.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${o(h.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${o(h.relativePath)}">\u2B07</button>
              ${ee?`<button type="button" class="btn btn-xs" data-ws-delete="${o(h.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Me=Math.max(X.length,N.length),Le=Me===0?`<div class="text-muted" style="font-size:12px;">${ee?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",ye=u.contextRefs||[],ie=u.excludedScopes||[],xe=u.changedFiles||[],Se=a.parentContext,ke=!!Se?.sharedContextDocRelativePath||ye.length>0||ie.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Se?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Se.parentTaskId}/${o(Se.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Se?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Se.parentTaskId} / ${o(Se.sharedContextDocRelativePath)}${Se.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Se.sharedContextTotalBytes/1024).toFixed(1)} KB${Se.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${ye.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${ye.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(h=>o(h)).join(`
`)}</div>`:""}
          ${ie.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${ie.map(h=>`<span class="tag">${o(h)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",_=xe.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${xe.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${xe.map(h=>o(h)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${m}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${o(u.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${ke}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${Me}\uFF09</h3>
        <div class="action-bar">
          ${Q?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${ee?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${Z?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(Z)}">\u{1F4C1} ${o(Z)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${te}
      <div id="detailTaskAttGallery">${ce}</div>
      ${oe}
      ${Le}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${S}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${$}</div>
        ${C}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${u.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${u.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${u.priority} \xB7 ${u.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${o(u.adapterName)} / <strong>${o(u.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${o(u.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${u.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${H}
        ${P}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${o(u.sessionTitle||"-")}${r?` [${o(r)}]`:""}${la(x)}<br/>
          ${x?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${o(Ce(x.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${o(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${re}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${o(u.branchName||"-")}<br/>${o(u.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${u.mergedCommitHash?`\u4E3B\u5E72\uFF1A${o(u.mergedCommitHash)}`:u.deliveredBranchHash?`\u5206\u652F\uFF1A${o(u.deliveredBranchHash)}`:"-"}
        </div>
        ${u.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${o(u.planSummary)}${u.planDocPath?`
${o(u.planDocPath)}`:""}</div>`:""}
        ${u.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${o(u.walkthroughDocPath)}</div>`:""}
        ${u.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${o(u.completionSummary)}</div>`:""}
        ${_}
        ${u.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${o(u.lastError)}</div>`:""}
      </div>
    </div>
    ${ue}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(a.messages||[]).some(h=>!h.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let F=document.getElementById("detailMsgList"),ae=[];F.innerHTML=(a.messages||[]).length>0?a.messages.map(h=>{let we=h.senderRole==="User"?"\u7528\u6237":h.fromTaskId?`\u5DE5\u5355 #${h.fromTaskId}`:h.senderRole,ze=h.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':h.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',Fe=h.attachments||[];Fe.length>0&&ae.push(...Fe);let c=Fe.length>0?`<div class="msg-attachments">${pn(Fe,t,{canDelete:!1,compact:!0})}</div>`:"",T=h.content?`<div class="msg-body">${o(h.content)}</div>`:Fe.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${h.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${o(we)}</strong> \xB7 <span class="tag">${o(On[h.kind]||h.kind)}</span> ${ze}</span>
              <span class="text-muted">${Ce(h.createdAtUtc)}</span>
            </div>
            ${T}
            ${c}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ae.length>0&&yt(F,ae,t);let de=new Map(s.allTasksById);for(let h of a.subtasks||[])de.set(h.id,h);let $e=(a.subtasks||[]).filter(h=>!h.isArchived),le=(a.subtasks||[]).filter(h=>h.isArchived),Ie=a.subtaskProgress||Gt(a.subtasks||[]),J=Kt(Ie,"detail"),G=h=>{if(h.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let we=qn(h,de),ze=we.hasInternalDeps&&we.waveCount>1,Fe=new Map;for(let q of we.nodes)Fe.set(q.waveIndex,(Fe.get(q.waveIndex)||0)+1);let c=-1,T=[];we.hasCycle&&T.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let q of we.nodes){if(ze&&q.waveIndex!==c){c=q.waveIndex;let ve=Fe.get(q.waveIndex)||1,Qe=q.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${q.waveIndex+1} \u6279${ve>1?` \xB7 \u53EF\u5E76\u884C \xD7${ve}`:""}`;T.push(`<div class="wave-group-head"><span class="wave-pill">${o(Qe)}</span></div>`)}let U=q.task,pe=[...q.inSiblingDeps.map(ve=>Zn(ve,de,!1)),...q.externalDeps.map(ve=>Zn(ve,de,!0))].join("");T.push(`
        <div class="subtask-row" data-jump-task="${U.id}">
          <span class="task-key task-key-sm">#${U.id}</span>
          <span class="status-badge st-${o(U.status)}">${o(De[U.status]||U.status)}</span>
          <span style="flex:1;min-width:120px;">${o(U.title)}</span>
          ${pe}
          ${U.mergedCommitHash?`<span class="tag tag-hash">${o(dt(U.mergedCommitHash))}</span>`:""}
          ${!U.mergedCommitHash&&U.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${o(dt(U.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return T.join("")},Ve=Zt.has(u.id),me=le.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${le.length})</span>
        <span>${Ve?"\u25BE":"\u25B8"}</span>
      </button>
      ${Ve?`<div class="stack-sm">${G(le)}</div>`:""}
    `:"",fe=a.prerequisites.length?a.prerequisites.map(h=>`
        <div class="subtask-row" data-jump-task="${h.taskId}">
          <span class="task-key task-key-sm">#${h.taskId}</span>
          <span class="status-badge st-${o(h.status)}">${o(De[h.status]||h.status)}</span>
          <span>${o(h.title)}</span>
          ${h.mergedCommitHash?`<span class="tag tag-hash">${o(dt(h.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',je=a.dependents.length?a.dependents.map(h=>`<button type="button" class="link-chip" data-jump-task="${h.id}">#${h.id} ${o(h.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${$e.length}${le.length>0?` \xB7 \u5DF2\u5F52\u6863 ${le.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${J}
      <div class="stack-sm">${G($e)}</div>
      ${me}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${fe}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${je}</div>
    </div>
  `;let Re=u.status!=="Done"&&u.status!=="Cancelled",He=document.getElementById("detailSlotCancel");Re&&!He.querySelector("#actCancel")?He.innerHTML=`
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
    `:Re||(He.innerHTML="");let Ae=a.events.slice().reverse().map(h=>`
    <div class="event-item">
      <div class="event-time">${Ce(h.createdAtUtc)} \xB7 ${o(h.kind)}</div>
      <div>${o(h.message)}</div>
      ${h.detail?`<pre class="event-detail">${o(h.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${Ae}</div>
    </div>
  `,ia(u,i,t,n,e,s)}function Zn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",a=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${a}" data-dep-jump="${s.id}" title="${o(`#${s.id} [${De[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function oa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let d=l/s*100,p=ft[r.status]||"#64748b",g=`${De[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Ne(l)}`;return`<div style="width:${d.toFixed(2)}%;background:${p};height:100%;" title="${o(g)}"></div>`}).join(""),a=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ft[r.status]||"#64748b"};margin-right:5px;"></i>${o(De[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Ce(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Ce(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Ne(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Ne(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${a}</div>
    </div>
  `}function ss(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${o(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${o(s.shortHash)}</span>
          <span>${o(s.subject)}</span>
          <span class="text-muted">${o(s.author)} \xB7 ${Ce(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${o(e.branchName||"-")} vs ${o(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${o(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${o(e.diffStat)}</pre>`:""}
  `}function ra(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let L=document.getElementById("commitInspectArea");L.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let w=await t.inspectCommits(e);Yn.set(e,w),L.innerHTML=ss(w)}catch(w){L.innerHTML=`<div class="banner banner-err">${o(w.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),a=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),p=document.getElementById("msgAddFileBtn"),g=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),x=()=>Rt.get(e)||[],u=()=>{if(!r)return;let L=x();r.classList.toggle("hidden",L.length===0&&nt===0);let w=nt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${nt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Qt(L,t)+w,yt(r,L,t,{onRemovePending:async k=>{let R=x().filter(b=>b.id!==k.id);Rt.set(e,R),u(),await t.deleteAttachment(k.id).catch(()=>{})}})},I=async L=>{if(L.length!==0){nt+=L.length,u();try{let w=x(),k=await Bt(L,t,{maxCount:10,currentCount:w.length});k.length>0&&(Rt.set(e,[...w,...k]),y(`\u5DF2\u9644\u52A0 ${k.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(w){y(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${w.message}`)}finally{nt=Math.max(0,nt-L.length),u()}}};u(),d&&g&&(d.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let L=g.files?Array.from(g.files):[];L.length>0&&I(L)}),p&&f&&(p.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let L=f.files?Array.from(f.files):[];L.length>0&&I(L)}),a&&it(a,L=>{I(L)}),l&&l.addEventListener("paste",L=>{let w=vt(L.clipboardData);w.length>0&&(L.preventDefault(),I(w))}),i&&(i.onsubmit=L=>{L.preventDefault(),(async()=>{try{if(nt>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let w=document.getElementById("msgKind").value,k=document.getElementById("msgContent"),R=k.value.trim(),b=x();if(!R&&b.length===0){y("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,R,w,b.map(E=>E.id)),k.value="",Rt.delete(e),u(),y(b.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${b.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(w){y(`\u53D1\u9001\u5931\u8D25\uFF1A${w.message}`)}})()})}function ia(e,t,n,s,i,a){let r=(v,C)=>{let H=document.getElementById(v);H&&(H.onclick=()=>{C().catch(V=>y(V.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),p=document.getElementById("detailTaskAttGallery"),g=i.detail.attachments||[];p&&g.length>0&&yt(p,g,n,{onDelete:async v=>{await n.deleteAttachment(v.id),y(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${v.fileName}`),await s.onRefresh()}});let x=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,u=i.detail.workspaceFiles||[],I=e.walkthroughDocPath?u.find(v=>v.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):u.find(v=>v.role==="walkthrough"),L=e.planDocPath?u.find(v=>v.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):u.find(v=>v.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(v=>{v.onclick=()=>{let C=v.dataset.openTestLog;C&&s.onOpenTestLogFile(C)}});let w=document.getElementById("detailOpenTaskLogsBtn");w&&(w.onclick=()=>s.onOpenTaskLogs(e.id));let k=document.getElementById("detailCopyStorageDirBtn");k&&i.detail.storageDirPath&&(k.onclick=()=>Je(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let R=document.getElementById("detailReadWalkthroughBtn");R&&I&&(R.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I.relativePath,mode:"preview",readOnly:!x,onSaved:s.onRefresh}));let b=document.getElementById("detailEditWalkthroughBtn");b&&(b.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let E=document.getElementById("detailReadPlanBtn");E&&L&&(E.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!x,onSaved:s.onRefresh}));let O=document.getElementById("detailReadParentContextBtn"),W=i.detail.parentContext;O&&W?.sharedContextDocRelativePath&&(O.onclick=()=>s.onOpenDocument({taskId:W.parentTaskId,taskTitle:W.parentTitle,relativePath:W.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let M=document.getElementById("detailNewDocBtn");if(M&&(M.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsOpen||"",H=v.dataset.wsIstext==="1";C&&(H?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"preview",readOnly:!x,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,C).catch(V=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${V.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsPreview||"";C&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"preview",readOnly:!x,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsEdit||"";C&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsOpenImg||"",H=u.find(V=>V.relativePath===C);!C||!H||n.getTaskFileUrl(e.id,C,H.mimeType).then(V=>{let re={id:H.attachmentId||`file:${e.id}:${C}`,taskId:e.id,ownerKind:"Task",fileName:H.fileName,mimeType:H.mimeType,sizeBytes:H.sizeBytes,isImage:!0,storagePath:H.storagePath,relativePath:H.relativePath,createdAtUtc:H.updatedAtUtc,downloadUrl:V};Ct(re,n,V)}).catch(V=>y(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${V.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsDownload||"";C&&n.downloadTaskFile(e.id,C).catch(H=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${H.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(v=>{v.onclick=()=>{let C=v.dataset.wsDelete||"";C&&n.deleteTaskFile(e.id,C).then(()=>(y(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${C}`),s.onRefresh())).catch(H=>y(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`))}})),x&&d){let v=async ue=>{if(ue.length!==0)try{let N=await Bt(ue,n,{taskId:e.id,maxCount:50,currentCount:g.length});N.length>0&&(y(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${N.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(N){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${N.message}`)}};it(d,ue=>{v(ue)});let C=document.getElementById("detailAddImgBtn"),H=document.getElementById("detailAddFileBtn"),V=document.getElementById("detailAttImgInput"),re=document.getElementById("detailAttFileInput");C&&V&&(C.onclick=()=>{V.value="",V.click()},V.onchange=()=>{let ue=V.files?Array.from(V.files):[];ue.length>0&&v(ue)}),H&&re&&(H.onclick=()=>{re.value="",re.click()},re.onchange=()=>{let ue=re.files?Array.from(re.files):[];ue.length>0&&v(ue)})}let S=document.getElementById("actCreateSub");S&&(S.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>Je(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let P=document.getElementById("toggleArchivedSubsBtn");P&&(P.onclick=()=>{Zt.has(e.id)?Zt.delete(e.id):Zt.add(e.id),ns(i,n,s,a,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(v=>{v.onclick=()=>s.onSelectTask(Number(v.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(v=>{v.onclick=C=>{C.stopPropagation(),s.onSelectTask(Number(v.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let v=await n.archiveTask(e.id,!0,!1);y(v.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let v=await n.archiveTask(e.id,!0,!0);y(v.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let v=await n.archiveTask(e.id,!1,!1);y(v.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let v=await n.archiveTask(e.id,!1,!0);y(v.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let v=document.getElementById("cancelPolicy").value,C=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,v,C),y(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function la(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${o(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function da(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=It(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Ce(e.lastPrecheckAtUtc)}`:"",a=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${o(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${o(s.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${o(i||"\uFF1A-")}</span>
      </div>
      ${a}
    </div>
  `}function as(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let a=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of a)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function os(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function ct(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(a,r)=>{let l=n.length;return n.push(`<code>${o(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let p=i.length,g=as(t,l),f=o(r||""),x=d?` title="${o(d)}"`:"";return g?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${o(g)}" alt="${f}"${x} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):os(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${o(l)}" alt="${f}"${x} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${f||o(l)}]</span>`),`\0MEDIA${p}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let p=i.length,g=o(r),f=d?` title="${o(d)}"`:"",x=as(t,l);return x?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${o(x)}"${f}>${g}</a>`):os(l)?i.push(`<a href="${o(l)}" target="_blank" rel="noopener noreferrer"${f}>${g}</a>`):l.startsWith("#")?i.push(`<a href="${o(l)}"${f}>${g}</a>`):i.push(`<span class="md-file-ref"${f}>${g} <span class="text-faint mono">(${o(l)})</span></span>`),`\0MEDIA${p}\0`}),s=o(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(a,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(a,r)=>n[Number(r)]||""),s}function gn(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function rs(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=gn(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Yt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],a=0;for(;a<s.length;){let r=s[a];if(!r.trim()){a++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let g=l[1],f=l[2]||"",x=[];for(a++;a<s.length&&!new RegExp(`^\\s*${g[0]}{${g.length},}\\s*$`).test(s[a]);)x.push(s[a]),a++;a<s.length&&a++;let u=f?`<div class="md-code-head"><span>${o(f)}</span></div>`:"";i.push(`<div class="md-code-block">${u}<pre><code>${o(x.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let g=d[1].length;i.push(`<h${g}>${ct(d[2],n)}</h${g}>`),a++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),a++;continue}if(/^\s*>\s?/.test(r)){let g=[];for(;a<s.length&&/^\s*>\s?/.test(s[a]);)g.push(s[a].replace(/^\s*>\s?/,"")),a++;let f=g[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(f){let x=f[1].toUpperCase(),u={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},I=[f[2],...g.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${x.toLowerCase()}"><div class="md-alert-title">${u[x]||x}</div><div class="md-alert-body">${Yt(I,t)}</div></div>`)}else i.push(`<blockquote>${Yt(g.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&a+1<s.length&&rs(s[a+1])){let g=gn(r);a+=2;let f=[];for(;a<s.length&&s[a].trim()&&s[a].includes("|");)f.push(gn(s[a])),a++;let x=g.map(I=>`<th>${ct(I,n)}</th>`).join(""),u=f.map(I=>`<tr>${g.map((L,w)=>`<td>${ct(I[w]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${x}</tr></thead><tbody>${u}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let g=[];for(;a<s.length&&/^\s*[-*+]\s+/.test(s[a]);){let f=s[a].replace(/^\s*[-*+]\s+/,""),x=f.match(/^\[( |x|X)\]\s+(.*)$/);if(x){let u=x[1].toLowerCase()==="x";g.push(`<li class="md-task-item"><input type="checkbox" disabled ${u?"checked":""} /> <span>${ct(x[2],n)}</span></li>`)}else g.push(`<li>${ct(f,n)}</li>`);a++}i.push(`<ul>${g.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let g=[];for(;a<s.length&&/^\s*\d+\.\s+/.test(s[a]);){let f=s[a].replace(/^\s*\d+\.\s+/,"");g.push(`<li>${ct(f,n)}</li>`),a++}i.push(`<ol>${g.join("")}</ol>`);continue}let p=[];for(;a<s.length&&s[a].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[a])&&!/^#{1,6}\s+/.test(s[a])&&!/^\s*>\s?/.test(s[a])&&!/^\s*[-*+]\s+/.test(s[a])&&!/^\s*\d+\.\s+/.test(s[a])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[a])&&!(s[a].includes("|")&&a+1<s.length&&rs(s[a+1]));)p.push(s[a]),a++;i.push(`<p>${p.map(g=>ct(g,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Xt=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,is=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function ls(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),a=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),p=document.getElementById("docInsertImgBtn"),g=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),x=document.getElementById("docMarkWtCb"),u=document.getElementById("docRoleFlagsWrap"),I=document.getElementById("docPreviewPane"),L=document.getElementById("docEditorPane"),w=document.getElementById("docEditorTextarea"),k=document.getElementById("docSaveBtn"),R=document.getElementById("docCopyPathBtn"),b=document.getElementById("docDownloadBtn"),E=document.getElementById("closeDocViewerBtn"),O=0,W="",M=null,S="preview",$=!1,P=!1,v="",C="",H,V=()=>t.classList.contains("hidden")||$||S!=="edit"?!1:w.value!==C||i.value.trim()!==v,re=async(m,D)=>{if(a)try{let se=((await e.listTaskFiles(m)).files||[]).filter(B=>B.isText||B.isMarkdown);if(a.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...se.map(B=>`<option value="${o(B.relativePath)}">${o(B.relativePath)}</option>`)].join(""),D&&se.some(B=>B.relativePath.toLowerCase()===D.toLowerCase())){let B=se.find(j=>j.relativePath.toLowerCase()===D.toLowerCase());a.value=B?.relativePath||""}else a.value=""}catch{a.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},ue=(m,D)=>{m.querySelectorAll("img[data-md-rel-img]").forEach(te=>{let se=te.dataset.mdRelImg||"";se&&e.getTaskFileUrl(D,se).then(B=>{te.src=B,te.style.cursor="zoom-in",te.onclick=()=>{let j={id:`file:${D}:${se}`,ownerKind:"Task",fileName:se.split("/").pop()||se,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:se,createdAtUtc:"",downloadUrl:B};Ct(j,e,B)}}).catch(()=>{te.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${se}]`})}),m.querySelectorAll("a[data-md-rel-link]").forEach(te=>{te.onclick=se=>{se.preventDefault();let B=te.dataset.mdRelLink||"";if(!B)return;let j=B.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(j)?A({taskId:D,taskTitle:W,relativePath:B,mode:"preview",readOnly:$,onSaved:H}):e.downloadTaskFile(D,B).catch(ce=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${ce.message}`))}})},N=()=>{let m=(i.value||M?.relativePath||"").trim(),D=w.value;!m||/\.(md|markdown)$/i.test(m)?(I.innerHTML=D.trim()?`<article class="md-body">${Yt(D,{currentRelativePath:m})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',ue(I,O)):I.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${o(m)}</span></div><pre><code>${o(D)}</code></pre></div>`},X=()=>{let m=!$;l.classList.toggle("hidden",!m),k.classList.toggle("hidden",!m||S!=="edit"),d.classList.toggle("hidden",!m||S!=="edit"),p.classList.toggle("hidden",!m||S!=="edit"),u.classList.toggle("hidden",!m||S!=="edit"),r.classList.toggle("active",S==="preview"),l.classList.toggle("active",S==="edit"),i.readOnly=!m||!P&&S==="preview",S==="preview"?(I.classList.remove("hidden"),L.classList.add("hidden"),N()):(I.classList.add("hidden"),L.classList.remove("hidden"),w.focus())},Z=m=>{let D=w.selectionStart??w.value.length,te=w.selectionEnd??w.value.length,se=w.value.slice(0,D),B=w.value.slice(te);w.value=`${se}${m}${B}`;let j=D+m.length;w.selectionStart=j,w.selectionEnd=j,w.focus()},he=async m=>{if(!O||$||m.length===0)return;let D=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let te of m)try{let se=(te.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),B=D?`${D}/assets/${se}`:`assets/${se}`,j=await e.uploadAttachment(te,{taskId:O,relativePath:B,overwrite:!0}),z=j.relativePath||B,ce=D&&z.startsWith(`${D}/`)?`./${z.slice(D.length+1)}`:`./${z}`,oe=j.isImage?`
![${j.fileName}](${ce})
`:`
[${j.fileName}](${ce})
`;Z(oe),y(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${z}`)}catch(se){y(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${se.message}`)}},ee=async()=>{let m=i.value.trim();if(!m){y("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}k.disabled=!0;try{let D=await e.writeTaskTextFile(O,m,{content:w.value,markAsPlan:f.checked,markAsWalkthrough:x.checked});M=D.file,P=!1,i.value=D.file.relativePath,v=D.file.relativePath,C=w.value,s.textContent=D.file.storagePath,y(`\u5DF2\u4FDD\u5B58 ${D.file.relativePath}`),re(O,D.file.relativePath),H&&await H(),S="preview",X()}catch(D){y(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${D.message}`)}finally{k.disabled=!1}},A=async m=>{if(O=m.taskId,W=m.taskTitle,$=!!m.readOnly,H=m.onSaved,M=null,n.textContent=`\u5DE5\u5355 #${m.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${m.taskTitle}`,f.checked=!!m.defaultMarkAsPlan,x.checked=!!m.defaultMarkAsWalkthrough,re(m.taskId,m.relativePath),m.relativePath){i.value=m.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",I.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Pe("docViewerModal");try{let D=await e.readTaskTextFile(m.taskId,m.relativePath);M=D.file,P=!1,i.value=D.file.relativePath,s.textContent=D.file.storagePath,w.value=D.content,v=D.file.relativePath,C=D.content,f.checked=m.defaultMarkAsPlan||D.file.role==="plan",x.checked=m.defaultMarkAsWalkthrough||D.file.role==="walkthrough",S=$?"preview":m.mode||"preview"}catch(D){!$&&m.mode==="edit"?(P=!0,w.value=m.initialTemplate==="walkthrough"?Xt:m.initialTemplate==="plan"?is:"",v=i.value.trim(),C=w.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",S="edit"):(I.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${o(D.message)}</div>`,S="preview")}}else P=!0,i.value=m.initialTemplate==="walkthrough"?"walkthrough.md":m.initialTemplate==="plan"?"plan.md":"docs/notes.md",w.value=m.initialTemplate==="walkthrough"?Xt:m.initialTemplate==="plan"?is:`# \u6587\u6863\u6807\u9898

`,v=i.value.trim(),C=w.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",S=$?"preview":"edit",Pe("docViewerModal");X()},Q=()=>{ge("docViewerModal")};return Ee({id:"docViewerModal",onClose:Q,hasUnsavedChanges:V,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),a&&(a.onchange=()=>{let m=a.value;if(!(!m||!O)){if(V()){y("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),a.value=M?.relativePath||"";return}A({taskId:O,taskTitle:W,relativePath:m,mode:"preview",readOnly:$,onSaved:H})}}),r.onclick=()=>{S="preview",X()},l.onclick=()=>{$||(S="edit",X())},d.onclick=()=>{w.value.trim()&&!w.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?Z(`

${Xt}`):w.value.trim()||(w.value=Xt),x.checked=!0,i.value.trim()||(i.value="walkthrough.md")},p.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let m=g.files?Array.from(g.files):[];m.length>0&&he(m)},it(w,m=>{he(m)}),w.addEventListener("paste",m=>{let D=vt(m.clipboardData);D.length>0&&(m.preventDefault(),he(D))}),w.addEventListener("keydown",m=>{(m.ctrlKey||m.metaKey)&&m.key.toLowerCase()==="s"&&(m.preventDefault(),!$&&S==="edit"&&ee())}),k.onclick=()=>{ee()},R.onclick=()=>{let m=M?.storagePath||i.value.trim();m&&Je(m,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},b.onclick=()=>{let m=M?.relativePath||i.value.trim();!m||!O||e.downloadTaskFile(O,m).catch(D=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${D.message}`))},E.onclick=Q,{openDocument:A,close:Q}}var ds=null;function cs(){ds===null&&(ds=window.setInterval(bt,1e3))}function bt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),a=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let d=l/1e3,p=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ne(d)})${r}`):p>=2?(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u7EA6\u5269 ${Ne(p)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${a}${Ne(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),a=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||a<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),d=Math.min(97,Math.max(4,Math.round(i+a*l)));t.style.width=`${d}%`})}function us(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),a=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),p=document.getElementById("logAutoRefreshCb"),g=document.getElementById("logRefreshLiveBtn"),f=document.getElementById("logLiveMeta"),x=document.getElementById("logLiveList"),u=document.getElementById("logFileKindSelect"),I=document.getElementById("logFileSelect"),L=document.getElementById("logTailLinesSelect"),w=document.getElementById("logRefreshFileBtn"),k=document.getElementById("logCopyPathBtn"),R=document.getElementById("logFileMeta"),b=document.getElementById("logFileContent"),E=document.getElementById("closeLogViewerBtn"),O="live",W=null,M=[],S="",$=()=>{W!==null&&(window.clearInterval(W),W=null)},P=()=>{$(),!t.classList.contains("hidden")&&O==="live"&&p.checked&&(W=window.setInterval(()=>{H()},3e3))},v=Z=>{O=Z,n.classList.toggle("active",Z==="live"),s.classList.toggle("active",Z==="files"),i.classList.toggle("hidden",Z!=="live"),a.classList.toggle("hidden",Z!=="files"),P()},C=Z=>{if(Z.length===0){x.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let he=[...Z].reverse();x.innerHTML=he.map(ee=>{let A=(ee.level||"Information").toLowerCase(),Q=A==="error"||A==="critical"?"log-lvl-err":A==="warning"?"log-lvl-warn":A==="debug"||A==="trace"?"log-lvl-dbg":"log-lvl-inf",m=(ee.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${o(Ce(ee.timestampUtc))}</span>
            <span class="log-lvl-pill">${o(ee.level)}</span>
            <span class="mono text-muted" title="${o(ee.category)}">${o(m)}</span>
            ${ee.taskId?`<span class="tag tag-parent">#${ee.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${o(ee.message)}</div>
          ${ee.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${o(ee.exception)}</pre></details>`:""}
        </div>
      `}).join("")},H=async()=>{try{let Z=l.value.trim().replace(/^#/,""),he=Z&&/^\d+$/.test(Z)?Number(Z):void 0,ee=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:he,limit:300});f.textContent=`\u5171 ${ee.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${ee.logsDirectory}`,C(ee.entries||[])}catch(Z){f.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${Z.message}`}},V=async(Z,he)=>{try{let ee=u.value||"all",A=await e.listLogFiles(ee);if(M=A.files||[],M.length===0){I.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',R.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${A.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${A.testLogsDirectory}`,b.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(I.innerHTML=M.map(Q=>{let m=(Q.sizeBytes/1024).toFixed(1),D=Q.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",te=`${Q.kind}::${Q.fileName}`;return`<option value="${o(te)}">${o(D)} ${o(Q.fileName)} (${m} KB)</option>`}).join(""),Z&&he){let Q=`${Z}::${he}`,m=M.find(D=>`${D.kind}::${D.fileName}`.toLowerCase()===Q.toLowerCase());m&&(I.value=`${m.kind}::${m.fileName}`)}await re()}catch(ee){R.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${ee.message}`}},re=async()=>{let Z=I.value;if(!Z||!Z.includes("::"))return;let[he,ee]=Z.split("::"),A=Number(L.value)||400;b.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Q=await e.readLogFileTail(he==="test"?"test":"server",ee,A);S=Q.file.fullPath,R.textContent=`${Q.file.fullPath} \xB7 \u5171 ${Q.totalLines} \u884C${Q.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${A} \u884C\uFF09`:""}`,b.textContent=Q.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",b.scrollTop=b.scrollHeight}catch(Q){b.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Q.message}`}},ue=async Z=>{l.value=Z?String(Z):"",Pe("logViewerModal"),v("live"),await H()},N=async(Z,he)=>{u.value=Z,Pe("logViewerModal"),v("files"),await V(Z,he)},X=()=>{$(),ge("logViewerModal")};return Ee({id:"logViewerModal",onClose:X}),n.onclick=()=>{v("live"),H()},s.onclick=()=>{v("files"),V()},r.onchange=()=>{H()},g.onclick=()=>{H()},p.onchange=P,d.addEventListener("keydown",Z=>{Z.key==="Enter"&&H()}),l.addEventListener("keydown",Z=>{Z.key==="Enter"&&H()}),u.onchange=()=>{V()},I.onchange=()=>{re()},L.onchange=()=>{re()},w.onclick=()=>{re()},k.onclick=()=>{S?Je(S,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):y("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},E.onclick=X,{openLiveLogs:ue,openLogFile:N,close:X}}function ms(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),a=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),d=document.getElementById("maintModelDesc"),p=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),f=document.getElementById("cleanAllWorktreesBtn"),x=document.getElementById("cleanDeleteBranches"),u=null,I=[],L=()=>{if(!u)return;let R=s.value||Ye(u),b=u.modelsByAdapter?.[R]||[];i.innerHTML=b.length>0?b.map(E=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${o(E.displayName)}</strong>
              <span class="tag mono">${o(E.modelId)}</span>
              <span class="tag">${o(E.source)}</span>
              ${E.description?`<span class="task-id">${o(E.description)}</span>`:""}
            </div>
            ${E.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${o(E.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(E=>{E.onclick=()=>{let O=E.dataset.delModel;(async()=>{try{await e.deleteModel(R,O),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${O}`),await t()}catch(W){y(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}})()}})},w=()=>{if(I.length===0){p.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}p.innerHTML=I.map((R,b)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${o(R.worktreePath)}</div>
          <div class="task-id">${o(R.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${o(R.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${b}">\u6E05\u7406</button>
      </div>
    `).join(""),p.querySelectorAll("[data-clean-idx]").forEach(R=>{R.onclick=()=>{let b=I[Number(R.dataset.cleanIdx)];b&&(async()=>{try{let E=await e.cleanupOrphanWorktrees([b.worktreePath],x.checked);y(`\u5DF2\u6E05\u7406 ${E.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await k()}catch(E){y(`\u6E05\u7406\u5931\u8D25\uFF1A${E.message}`)}})()}})},k=async()=>{p.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{I=await e.listOrphanWorktrees(),w()}catch(R){p.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${o(R.message)}</div>`}};return Ee({id:"maintModal",onClose:()=>ge("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ge("maintModal"),s.onchange=L,g.onclick=()=>{k()},f.onclick=()=>{(async()=>{try{let R=await e.cleanupOrphanWorktrees([],x.checked);y(`\u5171\u6E05\u7406 ${R.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await k()}catch(R){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${R.message}`)}})()},a.addEventListener("submit",R=>{R.preventDefault(),(async()=>{try{let b=s.value||Ye(u);await e.saveModel(b,r.value.trim(),l.value.trim(),d.value.trim()),a.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(b){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${b.message}`)}})()}),{open(R){u=R;let b=Ye(R);s.innerHTML=R.adapters.map(E=>`<option value="${o(E.name)}" ${E.name===b?"selected":""}>${o(E.displayName||E.name)}</option>`).join(""),L(),Pe("maintModal"),k()},refresh(R){u=R,n.classList.contains("hidden")||L()}}}var ca=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],st=null,kt=!1,at=null,Tt=!1;function ua(e){let t=[...new Set(e)].sort((a,r)=>a-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(a=>t.includes(a)).map(a=>i[a]).join("\u3001")}function ma(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ue(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",a=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${a}`);let r=st&&e.presets.find($=>$.id===st)||null,l=at&&e.rules.find($=>$.id===at)||null,d=e.presets.length>0?e.presets.map($=>{let P=e.activePresetId===$.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${P?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${o($.name)}</strong>
                ${P?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${$.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${o($.description)}</div>`:""}
              <div class="card-meta">${ma($)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${o($.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${o($.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${o($.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',p=new Map(e.presets.map($=>[$.id,$])),g=e.rules.length>0?e.rules.map($=>{let P=p.get($.presetId),v=$.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":$.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${$.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${o(v)}</span>
                <span class="tag">${o(ua($.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${o(P?P.name:$.presetId)}</strong>
                ${$.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${o($.name||"")}${$.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Ce($.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${o($.id)}" data-next-enabled="${$.enabled?"0":"1"}">${$.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${o($.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${o($.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',f=e.recentEvents.length>0?e.recentEvents.slice(0,10).map($=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${$.triggerSource==="schedule"?"tag-branch":""}">${$.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${o($.presetName)}</strong>
            <span class="text-muted"> \xB7 ${o($.summary)}</span>
            ${$.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${o($.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ce($.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',x=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",u=kt?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${r?`\u7F16\u8F91\u9884\u8BBE\uFF1A${o(r.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${o(r?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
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
        <input id="perfPresetDesc" type="text" value="${o(r?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",I=l?.daysOfWeek||[1,2,3,4,5],L=Tt?`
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
            ${e.presets.map($=>`<option value="${o($.id)}" ${l?.presetId===$.id?"selected":""}>${o($.name)}</option>`).join("")}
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
          ${ca.map($=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${$.value}" ${I.includes($.value)?"checked":""} />
              <span>${$.label}</span>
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
        <span class="tag">\u5F53\u524D\u6700\u5927 CPU\uFF1A${o(i)}</span>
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
      ${u}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${g}
      ${L}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${f}
    </div>
  `;let w=n.querySelector("#perfPlanGlobalEnabled");w&&(w.onchange=()=>{t.onSetEnabled(w.checked).then($=>{t.onShowToast($.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ue($,t)}).catch($=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${$.message}`))});let k=n.querySelector("#perfApplyTemplateBtn");k&&(k.onclick=async()=>{let $=e.presets.length>0||e.rules.length>0,P=!1;if($){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;P=!1}try{let v=await t.onApplyTemplate(P);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ue(v,t)}catch(v){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${v.message}`)}});let R=n.querySelector("#perfAddPresetBtn");R&&(R.onclick=()=>{st=null,kt=!0,Ue(e,t)});let b=n.querySelector("#perfCancelPresetFormBtn");b&&(b.onclick=()=>{st=null,kt=!1,Ue(e,t)});let E=n.querySelector("#perfPresetForm");E&&(E.onsubmit=async $=>{$.preventDefault();let P=(n.querySelector("#perfPresetName")?.value||"").trim(),v=(n.querySelector("#perfPresetDesc")?.value||"").trim(),C=n.querySelector("#perfPresetDispatch")?.value||"keep",H=(n.querySelector("#perfPresetCpu")?.value||"").trim(),V=(n.querySelector("#perfPresetCores")?.value||"").trim(),re=(n.querySelector("#perfPresetConc")?.value||"").trim(),ue=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),N={id:st||"",name:P,description:v,dispatchPaused:C==="pause"?!0:C==="resume"?!1:null,maxCpuPerformancePercent:H!==""?Number(H):null,testMaxCpuCores:V!==""?Number(V):null,maxConcurrency:re!==""?Number(re):null,maxConcurrentTestRuns:ue!==""?Number(ue):null};try{let X=await t.onSavePreset(N);st=null,kt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${P}\u300D`),Ue(X,t)}catch(X){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${X.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.presetId||"";$.disabled=!0;try{let v=await t.onApplyPreset(P,!1);t.onShowToast(v.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${v.record.presetName}\u300D\uFF1A${v.record.summary}`:`\u9884\u8BBE\u300C${v.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${v.record.errorMessage||v.record.summary}`),Ue(v.snapshot,t)}catch(v){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${v.message}`)}finally{$.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach($=>{$.onclick=()=>{st=$.dataset.presetId||null,kt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.presetId||"",v=e.presets.find(H=>H.id===P);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${v?.name||P}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let H=await t.onDeletePreset(P);st===P&&(st=null,kt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ue(H,t)}catch(H){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}}});let O=n.querySelector("#perfAddRuleBtn");O&&(O.onclick=()=>{at=null,Tt=!0,Ue(e,t)});let W=n.querySelector("#perfCancelRuleFormBtn");W&&(W.onclick=()=>{at=null,Tt=!1,Ue(e,t)});let M=$=>{n.querySelectorAll(".perf-rule-day-cb").forEach(P=>{P.checked=$.includes(Number(P.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>M([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>M([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>M([0,6]));let S=n.querySelector("#perfRuleForm");S&&(S.onsubmit=async $=>{$.preventDefault();let P=(n.querySelector("#perfRuleTime")?.value||"").trim(),v=n.querySelector("#perfRulePreset")?.value||"",C=(n.querySelector("#perfRuleName")?.value||"").trim(),H=n.querySelector("#perfRuleNotify")?.checked??!0,V=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(re=>re.checked).map(re=>Number(re.value));try{let re=await t.onSaveRule({id:at||"",name:C,enabled:l?.enabled??!0,presetId:v,daysOfWeek:V,timeOfDay:P,notifyOnTrigger:H});at=null,Tt=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ue(re,t)}catch(re){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${re.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.ruleId||"",v=$.dataset.nextEnabled==="1";try{let C=await t.onToggleRule(P,v);t.onShowToast(v?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ue(C,t)}catch(C){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${C.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach($=>{$.onclick=()=>{at=$.dataset.ruleId||null,Tt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach($=>{$.onclick=async()=>{let P=$.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let C=await t.onDeleteRule(P);at===P&&(at=null,Tt=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ue(C,t)}catch(C){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${C.message}`)}}})}function ps(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((a,r)=>{let l=a.name===t?1:0,d=r.name===t?1:0;if(l!==d)return d-l;let p=a.isAvailable?1:0,g=r.isAvailable?1:0;return p!==g?g-p:a.name.localeCompare(r.name)}).map(a=>{let r=a.displayName?.trim()||a.name,l=!!(t&&a.name===t),d=!!a.capabilities?.supportsLiveProbe,p=!!a.capabilities?.supportsDynamicModelSync,g=!!a.capabilities?.supportsConnectionConfig,f=a.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${o(a.transportKind)}</span>`:"",x=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",u=d||p||g?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${o(a.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${o(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${p?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${o(a.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${o(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${g?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${o(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${a.isAvailable?"tag-hash":"tag-warn"}" title="${o(a.statusSummary)}">
              ${o(r)}: ${a.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${x}
            ${f}
          </div>
          ${u}
        </div>
        ${a.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${o(a.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function gs(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function pa(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function ga(e){return`pwsh -File "${e}"`}function ha(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function hs(e,t,n="auto"){let s=t.getBoundingClientRect(),i=window.innerWidth,a=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,d=e.offsetHeight||0,g=n==="left"||n==="auto"&&s.left+s.width/2<i/2?s.left:s.right-l,f=Math.max(r,i-l-r),x=Math.max(r,Math.min(g,f));e.style.left=`${Math.round(x)}px`,e.style.right="auto";let u=s.bottom+6,I=u;if(d>0&&u+d>a-r&&s.top-d-6>=r)I=s.top-d-6;else{let L=d>0?Math.min(d,a-r*2):Math.min(200,a-r*2),w=Math.max(r,a-L-r);I=Math.max(r,Math.min(u,w))}e.style.top=`${Math.round(I)}px`}function hn(e,t,n){let s=t.mergeQueue,i=t.testQueue,a=s?.active,r=s?.queued||[],l=i?.running||[],d=i?.queued||[],p=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,g=a?l.find(k=>k.taskId===a.taskId&&k.kind==="MergeVerify"):void 0,f=a?`<div class="queue-entry" data-pop-task="${a.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${a.taskId}</span> <strong>${o(a.taskTitle)}</strong></span>
         </div>
         ${Jt(a,void 0,g)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',x=r.length>0?r.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${k.queuePosition}</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${o(k.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${k.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${k.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${k.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${We(k.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${k.priority}</span>
          </div>
        </div>
      `).join(""):"",u=l.length>0?l.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${k.taskId}</span> <strong>${o(k.taskTitle)}</strong></span>
          </div>
          ${At(k,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',I=d.length>0?d.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${k.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${o(k.taskTitle)}</span>
            <span class="test-progress-meta">${k.estimatedRemainingMs?`\u7EA6\u7B49 ~${We(k.estimatedRemainingMs)}`:o(k.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",L=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${p}</span>
    </div>
    ${L}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(a?1:0)+r.length}</span>
        </div>
        ${f}
        ${x?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${x}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${p} \xB7 \u961F ${d.length}</span>
        </div>
        ${u}
        ${I?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${d.length}\uFF09</div>${I}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(k=>{k.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(k.dataset.popTask))}});let w=e.querySelector("#popUnlockMergeBtn");if(w&&s?.mergeLockTaskId){let k=s.mergeLockTaskId;w.onclick=()=>{(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${k} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function en(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:a,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,p=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,g=Math.max(1,i?.totalLogicalProcessors??16),f=i?.testMaxCpuCores??0,x=f>0&&f<g?`${f}/${g}`:`\u4E0D\u9650(${g})`,u=a.find(N=>N.name==="antigravity"),I=e.dataset.antigravityConnectOpen==="1",L=pa(t),w=ga(L),k=ha(L),R=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",b=ps(a,R,I),E=l&&i?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
          <div class="text-muted">\u5F53\u524D\u5360\u69FD ${i.activeSlotCount} \u4E2A</div>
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
          <div class="text-muted">\u8FD0\u884C\u4E2D ${r?.activeCount??0} \xB7 \u6392\u961F ${r?.queuedCount??0}</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecTest">-</button>
          <span class="stepper-val">${p}</span>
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
      <span class="text-muted">${l&&i?`${o(i.repositoryName)} (${o(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${E}
    ${fa(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${R?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${o(R)}</span>`:""}
      </div>
      ${b}
      ${u?`
      <div id="resAntigravityForm" class="${I?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${o(k)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${o(w)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${o(L)}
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
  `;let O=e.querySelector("#resDecConc");O&&(O.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let W=e.querySelector("#resIncConc");W&&(W.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let M=e.querySelector("#resDecTest");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,p-1))});let S=e.querySelector("#resIncTest");S&&(S.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,p+1))});let $=e.querySelector("#resDecCores");$&&($.onclick=()=>{if(g<=1)return;let N=f<=0||f>=g?g-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,N)});let P=e.querySelector("#resIncCores");P&&(P.onclick=()=>{if(f<=0||f>=g)return;let N=f+1>=g?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,N)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(N=>{N.onclick=()=>{let X=N.dataset.presetId||"";!X||!n.onApplyPerformancePreset||(N.disabled=!0,n.onApplyPerformancePreset(X).finally(()=>{N.disabled=!1}))}});let v=e.querySelector("#resProbeAntigravityBtn");v&&(v.onclick=()=>{n.onProbeAntigravity&&(v.disabled=!0,v.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{v.disabled=!1,v.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let C=e.querySelector("#resToggleConnectBtn"),H=e.querySelector("#resAntigravityForm");C&&H&&(C.onclick=()=>{let N=H.classList.contains("hidden");e.dataset.antigravityConnectOpen=N?"1":"0",H.classList.toggle("hidden",!N),C.textContent=N?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let V=e.querySelector("#resCopyChatPromptBtn");V&&(V.onclick=()=>{navigator.clipboard?.writeText(k).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${k}`)})});let re=e.querySelector("#resCopySyncCmdBtn");re&&(re.onclick=()=>{navigator.clipboard?.writeText(w).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${w}`)})});let ue=e.querySelector("#resAgSubmitBtn");ue&&(ue.onclick=()=>{if(!n.onConnectAntigravity)return;let N=e.querySelector("#resAgAddress")?.value.trim()??"",X=e.querySelector("#resAgToken")?.value.trim()??"",Z=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!N||!X){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}ue.disabled=!0,ue.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:N,csrfToken:X,projectId:Z||void 0}).then(he=>{he?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{ue.disabled=!1,ue.textContent="\u8FDE\u63A5"})}),gs(e,n)}function fa(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(a=>`<button type="button" class="btn btn-xs ${t.activePresetId===a.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${o(a.id)}" title="${o(a.description||a.name)}">${o(a.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">\u6027\u80FD\u8BA1\u5212 \xB7 \u6700\u5927 CPU ${o(n)}</div>
          <div class="text-muted" style="font-size:11px;">${o(s)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">\u2699 \u7BA1\u7406\u8BA1\u5212</button>
      </div>
      ${i?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${i}</div>`:""}
    </div>
  `}var fs=!1,ne=null;function Dt(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function tn(e){if(!ne)return;let t=ne.resolve;ne=null,ge("pathPickerModal"),t(e)}async function Ze(e){if(!ne)return;let t=Dt();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ne.transport.browseFileSystem({path:e,mode:ne.mode,includeHidden:ne.includeHidden});if(!ne)return;ne.lastResult=n,ne.currentPath=n.currentPath||"",ne.mode==="directory"&&(ne.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),vn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${o(n.message)}</div>`}}function vn(){if(!ne||!ne.lastResult)return;let e=Dt(),t=ne.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ne.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(a=>{let r=a.kind==="home"?"home":a.kind==="drive"?"hard-drive":a.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===a.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${o(a.fullPath)}" title="${o(a.fullPath)}">${Y(r,12)}<span>${o(a.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(a=>{a.onclick=()=>{Ze(a.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${Y("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((a,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${o(a.fullPath)}" title="${o(a.fullPath)}">${o(a.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(a=>{a.onclick=()=>{let r=a.dataset.ppCrumb||"";Ze(r==="__roots__"?"__roots__":r)}});let s=ne.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(a=>!s||a.name.toLowerCase().includes(s));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(a=>{let r=!!(ne?.selectedPath&&ne.selectedPath.toLowerCase()===a.fullPath.toLowerCase()),l=a.isDirectory?a.isGitRepository?"git-branch":"folder":"file-text",d=a.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",p=!a.isDirectory&&typeof a.sizeBytes=="number"?`<span class="text-faint mono">${a.sizeBytes<1024?`${a.sizeBytes} B`:`${(a.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",g=a.isDirectory||ne?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${o(a.fullPath)}">\u9009\u4E2D</button>`:"",f=a.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${o(a.fullPath)}" data-pp-dir="${a.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${a.isGitRepository?"is-git":""}">${Y(l,15)}</span>
              <span class="path-entry-name" title="${o(a.fullPath)}">${o(a.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${p}
              ${f}
              ${g}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(a=>{let r=a.dataset.ppRow||"",l=a.dataset.ppDir==="1";a.onclick=()=>{ne&&(l?Ze(r):(ne.selectedPath=r,fn(),vn()))},a.ondblclick=()=>{ne&&(!l||ne.mode==="directory")&&tn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(a=>{a.onclick=r=>{r.stopPropagation(),ne&&(ne.selectedPath=a.dataset.ppSelect||"",fn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let d=(l.dataset.ppRow||"").toLowerCase()===ne?.selectedPath.toLowerCase();l.classList.toggle("is-selected",d)}))}})),fn()}function fn(){if(!ne)return;let e=Dt(),t=ne.selectedPath||ne.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function va(){if(fs)return;fs=!0;let e=Dt();Ee({id:"pathPickerModal",onClose:()=>{if(ne){let n=ne.resolve;ne=null,n(null)}}}),e.closeBtn.onclick=()=>tn(null),e.cancelBtn.onclick=()=>tn(null),e.confirmBtn.onclick=()=>{let n=ne?.selectedPath||ne?.currentPath||"";n&&tn(n)},e.goBtn.onclick=()=>{Ze(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Ze(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ne?.lastResult&&Ze(ne.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Ze("__roots__")},e.refreshBtn.onclick=()=>{ne&&Ze(ne.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ne&&(ne.includeHidden=e.hiddenCb.checked,Ze(ne.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ne&&(ne.filterText=e.filterInput.value,vn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ne||!ne.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){y("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ne.transport.createDirectory(ne.currentPath,n);e.newFolderWrap.classList.add("hidden"),y(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await Ze(s.fullPath)}catch(s){y(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function ya(e,t={}){va(),ne&&(ne.resolve(null),ne=null);let n=Dt();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ne={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Pe("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Ze(t.initialPath?.trim()||void 0)})}function Ft(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(s,e),s.appendChild(e));let a=document.createElement("button");a.type="button",a.className="btn btn-sm path-browse-btn",a.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",a.innerHTML=`${Y("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,a.onclick=()=>{ya(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(a)}function nn(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,a=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${o(r.id)}" title="${o(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${o(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${o(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${d}
            </div>
          </div>
          <div class="repo-switcher-path mono">${o(r.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${Y("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${a}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${Y("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${Y("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function vs(e,t,n,s){let i=t.adapters||[],a=t.userConfig,r=a?.defaultAdapter||"auto",l=a?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${o(l)}\uFF09`:""}</option>`,...i.map(u=>{let I=u.displayName||u.name,L=u.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${o(u.name)}"${r===u.name?" selected":""}>${o(I)} (${L})</option>`})].join(""),p=i.map(u=>`
    <span class="tag ${u.isAvailable?"tag-hash":""}" title="${o(u.statusSummary)}">
      ${o(u.displayName||u.name)}: ${u.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <h3>${Y("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${Y("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${Y("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span></h3>
          <div class="card-meta">${p||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.4;">
            <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
            <select id="emptyPrefAdapter">${d}</select>
          </label>
          <label class="field" style="flex:1;">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="emptyPrefModel" type="text" value="${o(a?.defaultModel||"")}" placeholder="\u7559\u7A7A\u6309\u73AF\u5883\u9ED8\u8BA4" />
          </label>
          <button type="submit" class="btn btn-sm">\u4FDD\u5B58\u4E2A\u4EBA\u504F\u597D</button>
        </form>
      </div>
    </div>
  `,Ft(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Ft(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let g=e.querySelector("#emptyAddRepoForm");g.onsubmit=u=>{u.preventDefault();let I=e.querySelector("#emptyAddRepoBtn"),L=e.querySelector("#emptyAddRepoPath").value.trim(),w=e.querySelector("#emptyAddRepoName").value.trim(),k=e.querySelector("#emptyAddRepoBranch").value.trim(),R=e.querySelector("#emptyAddInitGit").checked;L&&(I.disabled=!0,I.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:L,name:w||void 0,baseBranch:k||void 0,createDirectory:!1,initializeGit:R,createInitialCommit:!0,activate:!0}).then(async b=>{y(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${b.repository.name}`),await s.onRepositoryChanged()}).catch(b=>{y(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{I.disabled=!1,I.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let f=e.querySelector("#emptyCreateRepoForm");f.onsubmit=u=>{u.preventDefault();let I=e.querySelector("#emptyCreateRepoBtn"),L=e.querySelector("#emptyCreateRepoPath").value.trim(),w=e.querySelector("#emptyCreateRepoName").value.trim(),k=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",R=e.querySelector("#emptyCreateInitCommit").checked;L&&(I.disabled=!0,I.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:L,name:w||void 0,baseBranch:k,createDirectory:!0,initializeGit:!0,createInitialCommit:R,activate:!0}).then(async b=>{y(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${b.repository.name}`),await s.onRepositoryChanged()}).catch(b=>{y(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{I.disabled=!1,I.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let x=e.querySelector("#emptyUserPrefForm");x.onsubmit=u=>{u.preventDefault();let I=e.querySelector("#emptyPrefAdapter").value,L=e.querySelector("#emptyPrefModel").value.trim();n.updateUserConfig({defaultAdapter:I,defaultModel:L}).then(async()=>{y("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(w=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${w.message}`)})}}function ys(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),a=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,d=[],p=null,g=null,f=()=>ge("repoManagerModal");Ee({id:"repoManagerModal",onClose:()=>ge("repoManagerModal")}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos",u()},a.onclick=()=>{r="user",u()};async function x(w){l=w;try{let k=await e.listRepositories();d=k.repositories||[],p=k.activeRepositoryId||null,g=k.userConfig||w?.userConfig||null}catch{d=w?.repositories||[],p=w?.activeRepositoryId||null,g=w?.userConfig||null}u()}function u(){i.classList.toggle("active",r==="repos"),a.classList.toggle("active",r==="user"),r==="repos"?I():L()}function I(){let w=d.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':d.map(b=>{let E=!!(p&&b.id===p);return`
          <div class="repo-mgr-row ${E?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${o(b.name)}</strong>
                <span class="tag">${o(b.baseBranch||"main")}</span>
                ${E?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${b.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${b.loadError?`<span class="tag tag-warn" title="${o(b.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${b.activeTaskCount} \xB7 \u8FD0\u884C ${b.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${o(b.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${o(b.dataDirectory)}</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${o(b.id)}" ${b.requireWalkthroughByDefault?"checked":""} />
                <span>\u5F3A\u5236\u8981\u6C42 Walkthrough\uFF08\u5173\u95ED\u5DE5\u5355\u524D\u5FC5\u4EA4\u603B\u7ED3\u6587\u6863\uFF0C\u9ED8\u8BA4\u5173\u95ED\uFF09</span>
              </label>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${E?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${o(b.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${o(b.id)}" data-mgr-name="${o(b.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${d.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${w}</div>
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
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(b=>{b.onchange=()=>{let E=b.dataset.mgrWtToggle||"";if(!E)return;let O=b.checked;b.disabled=!0,e.updateRepositorySettings(E,{requireWalkthrough:O}).then(async W=>{d=W.repositories||d,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${W.repository.name}\u300D${O?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(W=>{b.checked=!O,y(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${W.message}`)}).finally(()=>{b.disabled=!1})}}),s.querySelectorAll("[data-mgr-switch]").forEach(b=>{b.onclick=()=>{let E=b.dataset.mgrSwitch||"";E&&(b.disabled=!0,e.switchRepository(E).then(async O=>{y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${O.repository.name}`),f(),await t.onRepositoryChanged()}).catch(O=>{y(`\u5207\u6362\u5931\u8D25\uFF1A${O.message}`),b.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(b=>{b.onclick=()=>{let E=b.dataset.mgrRemove||"",O=b.dataset.mgrName||E;E&&(async()=>{if(await Xe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${O}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(E,!1),y(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${O}`),await t.onRepositoryChanged(),await x(l)}catch(M){let S=M.message;if(S.includes("force=true")){if(!await Xe(`${S}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(E,!0),y(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${O}`),await t.onRepositoryChanged(),await x(l)}else y(`\u79FB\u9664\u5931\u8D25\uFF1A${S}`)}})()}});let k=s.querySelector("#mgrRepoPath");Ft(k,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let R=s.querySelector("#mgrAddRepoForm");R.onsubmit=b=>{b.preventDefault();let E=s.querySelector("#mgrAddRepoSubmitBtn"),O=s.querySelector("#mgrRepoPath").value.trim(),W=s.querySelector("#mgrRepoName").value.trim(),M=s.querySelector("#mgrRepoBranch").value.trim(),S=s.querySelector("#mgrCreateDir").checked,$=s.querySelector("#mgrInitGit").checked||S,P=s.querySelector("#mgrInitCommit").checked;O&&(E.disabled=!0,E.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:O,name:W||void 0,baseBranch:M||void 0,createDirectory:S,initializeGit:$,createInitialCommit:P,activate:!0}).then(async v=>{y(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${v.repository.name}`),f(),await t.onRepositoryChanged()}).catch(v=>{y(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${v.message}`)}).finally(()=>{E.disabled=!1,E.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function L(){let w=g,k=l?.adapters||[],R=w?.defaultAdapter||"auto",b=w?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",E=[`<option value="auto"${R==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${b?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${o(b)}\uFF09`:""}</option>`,...k.map(M=>{let S=M.displayName||M.name;return`<option value="${o(M.name)}"${R===M.name?" selected":""}>${o(S)}\uFF08${M.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${o(w?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${o(w?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>
        <label class="field">
          <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
          <select id="ucDefaultAdapter">${E}</select>
          <span class="text-muted" style="font-size:11px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\uFF0C\u4E0D\u518D\u7ED1\u5B9A Antigravity\u3002</span>
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultModel" type="text" value="${o(w?.defaultModel||"")}" placeholder="\u7559\u7A7A\u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultWorktreeRoot" type="text" value="${o(w?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
          </label>
        </div>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${o(w?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${w?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let O=s.querySelector("#ucDefaultWorktreeRoot");Ft(O,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let W=s.querySelector("#userConfigForm");W.onsubmit=M=>{M.preventDefault();let S=s.querySelector("#ucSaveBtn"),$=s.querySelector("#ucDefaultAdapter").value,P=s.querySelector("#ucDefaultModel").value.trim(),v=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),C=s.querySelector("#ucServerHost").value.trim(),H=Number(s.querySelector("#ucServerPort").value)||18490;S.disabled=!0,e.updateUserConfig({defaultAdapter:$,defaultModel:P,defaultWorktreeRoot:v,serverHost:C,serverPort:H}).then(async V=>{g=V,y("\u9010\u7528\u6237\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),L()}).catch(V=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${V.message}`)}).finally(()=>{S.disabled=!1})}}return{open(w,k="repos"){r=k,Pe("repoManagerModal"),x(w)},close:f}}function bs(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),a=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),d=document.getElementById("schKind"),p=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),x=document.getElementById("schCronExpr"),u=document.getElementById("schCronPreset"),I=document.getElementById("schPrecheckCommand"),L=document.getElementById("schPrecheckTimeout"),w=document.getElementById("schTitleTemplate"),k=document.getElementById("schDesc"),R=document.getElementById("schPriority"),b=document.getElementById("schMode"),E=document.getElementById("schAutoMerge"),O=document.getElementById("schAdapter"),W=document.getElementById("schModel"),M=document.getElementById("schPreset"),S=document.getElementById("schTagPicker"),$=document.getElementById("schEnabled"),P=document.getElementById("schPublish"),v=null,C=null,H=new Set,V=()=>{let A=d.value==="Cron";p.classList.toggle("hidden",A),g.classList.toggle("hidden",!A)},re=(A,Q)=>{if(!v)return;let m=v.modelsByAdapter?.[A]||[],D=m.map(te=>`<option value="${o(te.modelId)}">${o(te.displayName)} (${o(te.modelId)})</option>`);Q&&!m.some(te=>te.modelId===Q)&&D.unshift(`<option value="${o(Q)}">${o(Q)}</option>`),W.innerHTML=D.join("")||'<option value="pro">pro</option>',Q?W.value=Q:v.config.defaultModel&&m.some(te=>te.modelId===v.config.defaultModel)&&(W.value=v.config.defaultModel)},ue=(A,Q,m)=>{if(!v)return;let D=Ye(v),te=[...new Set([D,...v.adapters.map(z=>z.name)].filter(Boolean))];O.innerHTML=te.map(z=>`<option value="${o(z)}">${o(z)}</option>`).join("");let se=A||D;O.value=se,re(se,Q);let B=[...new Set(["default",...v.config.verifyPresets||[],"skip"])];M.innerHTML=B.map(z=>`<option value="${o(z)}">${z==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":z==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(z)}</option>`).join(""),M.value=m||"default";let j=tt(v.snapshot.tags||[]);if(j.length===0){S.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}S.innerHTML=j.map(({tag:z,depth:ce})=>`
      <label class="picker-row" style="padding-left:${ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${z.id}" ${H.has(z.id)?"checked":""} />
        <span class="color-dot" style="background:${o(z.color)};"></span>
        <span class="picker-text">${o(z.name)}</span>
      </label>
    `).join(""),S.querySelectorAll("[data-sch-tag]").forEach(z=>{z.onchange=()=>{let ce=Number(z.dataset.schTag);z.checked?H.add(ce):H.delete(ce)}})},N=()=>{C=null,H=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",a.reset(),d.value="Interval",f.value="60",x.value="0 9 * * *",u.value="",I.value="",L.value="120",R.value="50",b.value="AutoImplement",E.value=v?.config.autoMergeByDefault===!1?"false":"true",$.checked=!0,P.checked=!0,V(),ue()},X=A=>{C=A.id,H=new Set(A.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${A.id}\uFF1A${A.name}`,l.value=A.name,d.value=A.scheduleKind,f.value=String(A.intervalMinutes||60),x.value=A.cronExpression||"0 9 * * *",u.value="",I.value=A.precheckCommand||"",L.value=String(A.precheckTimeoutSeconds||120),w.value=A.taskTitleTemplate,k.value=A.taskDescription||"",R.value=String(A.priority),b.value=A.executionMode,E.value=A.autoMerge?"true":"false",$.checked=A.enabled,P.checked=A.publishImmediately,V(),ue(A.adapterName,A.model,A.verifyPreset)},Z=A=>{if(A.scheduleKind==="Cron")return`Cron: ${A.cronExpression||"-"}`;let Q=A.intervalMinutes;return Q%1440===0?`\u6BCF ${Q/1440} \u5929`:Q%60===0?`\u6BCF ${Q/60} \u5C0F\u65F6`:`\u6BCF ${Q} \u5206\u949F`},he=A=>{let Q=!!(A.precheckCommand&&A.precheckCommand.trim()),m=A.lastPrecheckOutcome&&A.lastPrecheckOutcome!=="None";if(!Q&&!m&&(A.healthySkipCount||0)<=0)return"";let D=It(A.lastPrecheckOutcome),te=`${A.precheckTimeoutSeconds||120}s`,se=A.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${o(Ce(A.lastPrecheckAtUtc))}</span>`:"",B=Q?`<div class="schedule-precheck-cmd" title="${o(A.precheckCommand)}">\u547D\u4EE4 (${te})\uFF1A${o(A.precheckCommand)}</div>`:"",j=A.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${o(A.lastPrecheckSummary)}">${o(A.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${D.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${D.tagClass}">${o(D.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${A.healthySkipCount||0} \u6B21</span>
          </span>
          ${se}
        </div>
        ${B}
        ${j}
      </div>
    `},ee=()=>{if(!v)return;let A=v.snapshot.scheduledTasks||[];if(A.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=A.map(m=>{let D=m.lastTaskStatus?De[m.lastTaskStatus]||m.lastTaskStatus:"\u5DF2\u79FB\u9664",te=!!(m.lastTaskId&&m.lastTaskStatus&&!["Done","Cancelled"].includes(m.lastTaskStatus)),se=!!(m.precheckCommand&&m.precheckCommand.trim()),B=It(m.lastPrecheckOutcome),j=m.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${m.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${m.lastTaskId} [${o(D)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',z=he(m),ce=m.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${o(m.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${m.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${m.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${m.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${m.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",oe=se||m.lastPrecheckOutcome&&m.lastPrecheckOutcome!=="None"?`<span class="tag ${B.tagClass}">${o(B.label)}</span>`:"",Me=se||(m.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${m.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${m.hasOverlapWarning||m.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${o(m.name)}</strong>
              <span class="tag ${m.enabled?"tag-hash":""}">${m.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${o(Z(m))}</span>
              ${oe}
              ${!se&&te?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${m.id} \xB7 \u5EFA\u5355 ${m.triggerCount} \u6B21${Me}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${o(m.taskTitleTemplate)} \xB7 ${o(m.model)} \xB7 P${m.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${m.enabled?o(Ce(m.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${o(Ce(m.lastTriggeredAtUtc))}`:""}
          </div>
          ${z}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${j}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${m.id}" data-next-enabled="${m.enabled?"false":"true"}">${m.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${m.id}">${se?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${m.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${m.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ce}
        </div>
      `}).join("");let Q=new Map(A.map(m=>[m.id,m]));i.querySelectorAll("[data-jump-sch-task]").forEach(m=>{m.onclick=()=>{ge("scheduleModal"),n(Number(m.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(m=>{m.onclick=()=>{let D=Number(m.dataset.toggleSch),te=m.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(D,te),y(te?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(se){y(`\u5207\u6362\u5931\u8D25\uFF1A${se.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(m=>{m.onclick=()=>{let D=Number(m.dataset.triggerSch),te=m.textContent||"\u7ACB\u5373\u89E6\u53D1";m.disabled=!0,m.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let se=await e.triggerScheduleNow(D);y(se.message||(se.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(se){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${se.message}`)}finally{m.disabled=!1,m.textContent=te}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(m=>{m.onclick=()=>{let D=Number(m.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(D),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(te){y(`\u6D88\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(m=>{m.onclick=()=>{let D=Q.get(Number(m.dataset.editSch));D&&X(D)}}),i.querySelectorAll("[data-del-sch]").forEach(m=>{m.onclick=()=>{let D=Number(m.dataset.delSch);(async()=>{try{await e.deleteSchedule(D),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),C===D&&N(),await t()}catch(te){y(`\u5220\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}})};return d.onchange=V,O.onchange=()=>re(O.value),u.onchange=()=>{u.value&&(x.value=u.value)},Ee({id:"scheduleModal",onClose:()=>ge("scheduleModal")}),document.getElementById("closeScheduleModalBtn").onclick=()=>ge("scheduleModal"),document.getElementById("resetScheduleFormBtn").onclick=()=>N(),a.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let Q=I.value.trim(),m=Number(L.value),D=Number.isFinite(m)&&L.value.trim()!==""?Math.round(m):120,te={name:l.value.trim(),enabled:$.checked,scheduleKind:d.value,intervalMinutes:Number(f.value)||60,cronExpression:d.value==="Cron"?x.value.trim():null,taskTitleTemplate:w.value.trim(),taskDescription:k.value.trim(),priority:Number(R.value)||50,executionMode:b.value,autoMerge:E.value==="true",adapterName:O.value,model:W.value,verifyPreset:M.value,tagIds:[...H],publishImmediately:P.checked,precheckCommand:Q||null,clearPrecheckCommand:C!==null&&!Q,precheckTimeoutSeconds:D};C!==null?(await e.updateSchedule(C,te),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(te),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),N(),await t()}catch(Q){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${Q.message}`)}})()}),{open(A){v=A,N(),ee(),Pe("scheduleModal",{focusSelector:"#schName"})},refresh(A){v=A,s.classList.contains("hidden")||ee()}}}var ut=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ks(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],i=n[2],a=n[3];return`#${s}${s}${i}${i}${a}${a}`.toLowerCase()}return t}function Ts(e,t={}){let n=ks(t.initialColor||ut[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${o(n)};"></span>
          <input type="color" class="color-native-input" value="${o(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${Y("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${o(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${ut.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="\u9009\u62E9\u989C\u8272 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),a=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(d,p)=>{n=ks(d,n),s.value=n,a.value=n,i.style.background=n;for(let g of r)g.classList.toggle("is-active",(g.dataset.presetColor||"").toLowerCase()===n);p&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),a.addEventListener("input",()=>{let d=a.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&l(d,!0)}),a.addEventListener("blur",()=>{l(a.value,!0)});for(let d of r)d.onclick=()=>{l(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>l(d,!1)}}function $s(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),a=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),p=document.getElementById("tagDesc"),g=document.getElementById("tagDefaultModel"),f=document.getElementById("tagDefaultPreset"),x=document.getElementById("tagDefaultWalkthrough"),u=document.getElementById("tagPromptHint"),I=document.getElementById("tagSortOrder"),L=document.getElementById("tagDeletePolicy"),w=Ts(d,{initialColor:ut[0]}),k=null,R=null,b=S=>{if(!k)return;let $=tt(k.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...$.filter(H=>H.tag.id!==S).map(H=>`<option value="${H.tag.id}">${"\u3000".repeat(H.depth)}${o(H.tag.name)}</option>`)].join("");let P=Ye(k),v=k.modelsByAdapter?.[P]||[];g.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...v.map(H=>`<option value="${o(H.modelId)}">${o(H.displayName)} (${o(H.modelId)})</option>`)].join("");let C=[...new Set(["default",...k.config.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...C.map(H=>`<option value="${o(H)}">${H==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":H==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(H)}</option>`)].join("")},E=(S=null)=>{R=null,a.textContent=S?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${S}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),w.setValue(ut[0]),I.value="0",x.value="",b(null),l.value=S?String(S):""},O=S=>{R=S.id,a.textContent=`\u7F16\u8F91\u6807\u7B7E #${S.id}\uFF1A${S.name}`,b(S.id),r.value=S.name,l.value=S.parentId?String(S.parentId):"",w.setValue(S.color||ut[0]),p.value=S.description||"",g.value=S.defaultModel||"",f.value=S.defaultVerifyPreset||"",x.value=S.defaultRequireWalkthrough===!0?"true":S.defaultRequireWalkthrough===!1?"false":"",u.value=S.promptHint||"",I.value=String(S.sortOrder||0)},W=()=>{if(!k)return;let S=tt(k.snapshot.tags||[]);if(S.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=S.map(({tag:P,depth:v})=>`
      <div class="tag-tree-row" style="padding-left:${v*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${o(P.color)};"></span>
          <strong>${o(P.name)}</strong>
          ${P.defaultModel?`<span class="tag">${o(P.defaultModel)}</span>`:""}
          ${P.defaultVerifyPreset?`<span class="tag">${o(P.defaultVerifyPreset)}</span>`:""}
          ${P.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':P.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${P.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${P.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${P.id}">\u5220</button>
        </div>
      </div>
    `).join("");let $=new Map((k.snapshot.tags||[]).map(P=>[P.id,P]));s.querySelectorAll("[data-add-child]").forEach(P=>{P.onclick=()=>E(Number(P.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(P=>{P.onclick=()=>{let v=$.get(Number(P.dataset.editTag));v&&O(v)}}),s.querySelectorAll("[data-del-tag]").forEach(P=>{P.onclick=()=>{let v=Number(P.dataset.delTag);(async()=>{try{await e.deleteTag(v,L.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),R===v&&E(),await t()}catch(C){y(`\u5220\u9664\u5931\u8D25\uFF1A${C.message}`)}})()}})},M=()=>ge("tagModal");return Ee({id:"tagModal",onClose:()=>ge("tagModal")}),document.getElementById("closeTagModalBtn").onclick=M,document.getElementById("resetTagFormBtn").onclick=()=>E(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let S=await e.seedDefaultTags();y(S.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${S.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(S){y(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${S.message}`)}})()},i.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let $=l.value?Number(l.value):null,P={name:r.value.trim(),color:w.getValue()||ut[0],description:p.value.trim(),sortOrder:Number(I.value)||0};R!==null?($!==null?P.parentId=$:P.clearParentId=!0,g.value?P.defaultModel=g.value:P.clearDefaultModel=!0,f.value?P.defaultVerifyPreset=f.value:P.clearDefaultVerifyPreset=!0,x.value==="true"?P.defaultRequireWalkthrough=!0:x.value==="false"?P.defaultRequireWalkthrough=!1:P.clearDefaultRequireWalkthrough=!0,u.value.trim()?P.promptHint=u.value.trim():P.clearPromptHint=!0,await e.updateTag(R,P),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):($!==null&&(P.parentId=$),g.value&&(P.defaultModel=g.value),f.value&&(P.defaultVerifyPreset=f.value),x.value==="true"?P.defaultRequireWalkthrough=!0:x.value==="false"&&(P.defaultRequireWalkthrough=!1),u.value.trim()&&(P.promptHint=u.value.trim()),await e.createTag(P),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),E(),await t()}catch($){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${$.message}`)}})()}),{open(S){k=S,E(),W(),Pe("tagModal",{focusSelector:"#tagName"})},refresh(S){k=S,n.classList.contains("hidden")||W()}}}function ws(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),a=document.getElementById("inTitle"),r=document.getElementById("inDesc"),l=document.getElementById("inPriority"),d=document.getElementById("inMode"),p=document.getElementById("inAutoMerge"),g=document.getElementById("inParentTask"),f=document.getElementById("inAdapter"),x=document.getElementById("inModelSelect"),u=document.getElementById("customModelWrap"),I=document.getElementById("inCustomModel"),L=document.getElementById("inSaveCustomModel"),w=document.getElementById("inPreset"),k=document.getElementById("inRequireWalkthrough"),R=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),E=document.getElementById("tagPicker"),O=document.getElementById("depSearchInput"),W=document.getElementById("depShowDone"),M=document.getElementById("depSelectedChips"),S=document.getElementById("depPicker"),$=document.getElementById("submitTaskBtn"),P=document.getElementById("taskAddImgBtn"),v=document.getElementById("taskAddFileBtn"),C=document.getElementById("taskAttImageInput"),H=document.getElementById("taskAttFileInput"),V=document.getElementById("taskAttDropZone"),re=document.getElementById("taskAttEmptyHint"),ue=document.getElementById("taskAttList"),N=null,X=null,Z=new Set,he=new Set,ee=[],A=new Set,Q=0,m=!1,D=!1,te=!1,se="";k.onchange=()=>{te=!0};let B=()=>JSON.stringify({title:a.value,desc:r.value,priority:l.value,mode:d.value,autoMerge:p.value,parent:g.value,adapter:f.value,model:x.value,customModel:I.value,preset:w.value,walkthrough:k.checked,publish:b.checked,deps:[...Z].sort((_,F)=>_-F),tags:[...he].sort((_,F)=>_-F),attIds:ee.map(_=>_.id)}),j=()=>n.classList.contains("hidden")?!1:Q>0||A.size>0?!0:B()!==se,z=()=>{re.classList.toggle("hidden",ee.length>0||Q>0);let _=Q>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Q} \u4E2A\u9644\u4EF6...</span>`:"";ue.innerHTML=Qt(ee,e)+_,yt(ue,ee,e,{onRemovePending:async F=>{ee=ee.filter(ae=>ae.id!==F.id),z(),A.has(F.id)&&(A.delete(F.id),await e.deleteAttachment(F.id).catch(()=>{}))}})},ce=async _=>{if(_.length!==0){Q+=_.length,z();try{let F=await Bt(_,e,{maxCount:50,currentCount:ee.length});for(let ae of F)ee.push(ae),A.add(ae.id);F.length>0&&y(`\u5DF2\u6DFB\u52A0 ${F.length} \u4E2A\u9644\u4EF6`)}catch(F){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${F.message}`)}finally{Q=Math.max(0,Q-_.length),z()}}};P.onclick=()=>{C.value="",C.click()},v.onclick=()=>{H.value="",H.click()},C.onchange=()=>{let _=C.files?Array.from(C.files):[];_.length>0&&ce(_)},H.onchange=()=>{let _=H.files?Array.from(H.files):[];_.length>0&&ce(_)},it(V,_=>{ce(_)}),it(r,_=>{ce(_)}),r.addEventListener("paste",_=>{let F=vt(_.clipboardData);F.length>0&&(_.preventDefault(),ce(F))});let oe=(_,F)=>{if(!N)return;let ae=N.modelsByAdapter?.[_]||[],de=ae.some(le=>le.modelId.toLowerCase()===F.toLowerCase()),$e=ae.map(le=>`<option value="${o(le.modelId)}">${o(le.displayName)} (${o(le.modelId)})</option>`).join("");if(x.innerHTML=`${$e}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,de){let le=ae.find(Ie=>Ie.modelId.toLowerCase()===F.toLowerCase());x.value=le.modelId,u.classList.add("hidden"),I.value=""}else F?(x.value="__custom__",u.classList.remove("hidden"),I.value=F):ae.length>0&&(x.value=ae[0].modelId,u.classList.add("hidden"))},Me=()=>{if(!N)return;let _=tt(N.snapshot.tags||[]);if(_.length===0){E.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}E.innerHTML=_.map(({tag:F,depth:ae})=>{let de=he.has(F.id)?"checked":"",$e=[F.defaultModel?`\u6A21\u578B:${F.defaultModel}`:"",F.defaultVerifyPreset?`\u9A8C\u8BC1:${F.defaultVerifyPreset}`:"",F.defaultRequireWalkthrough===!0?"\u9700WT":F.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ae*14+4}px;">
          <input type="checkbox" value="${F.id}" ${de} />
          <span class="color-dot" style="background:${o(F.color)};"></span>
          <span>${o(F.name)}</span>
          ${$e?`<span class="task-id">(${o($e)})</span>`:""}
        </label>
      `}).join(""),E.querySelectorAll('input[type="checkbox"]').forEach(F=>{F.onchange=()=>{let ae=Number(F.value);F.checked?he.add(ae):he.delete(ae),!X&&N&&Le(N.snapshot.tags)}})},Le=_=>{let F=new Map(_.map(le=>[le.id,le])),ae=null,de=null,$e=null;for(let le of he){let Ie=le,J=new Set;for(;Ie&&!J.has(Ie);){J.add(Ie);let G=F.get(Ie);if(!G)break;!ae&&G.defaultModel&&(ae=G.defaultModel),!de&&G.defaultVerifyPreset&&(de=G.defaultVerifyPreset),$e===null&&typeof G.defaultRequireWalkthrough=="boolean"&&($e=G.defaultRequireWalkthrough),Ie=G.parentId}}!m&&ae&&oe(f.value,ae),!D&&de&&(w.value=de),te||(k.checked=$e!==null?$e:!!N?.config?.requireWalkthroughByDefault)},ye=()=>{if(!N)return;let _=N.snapshot.tasks,F=new Map((N.snapshot.tags||[]).map(J=>[J.id,J])),ae=new Map(_.map(J=>[J.id,J])),de=O.value.trim().toLowerCase(),$e=W.checked,le=X?.id??-1;Z.size===0?M.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(M.innerHTML=[...Z].map(J=>{let G=ae.get(J),Ve=G?`#${G.id} ${G.title}`:`#${J}`;return`<span class="chip">#${J} ${o(G?G.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${J}" title="${o(Ve)}">\xD7</button></span>`}).join(""),M.querySelectorAll("[data-remove-dep]").forEach(J=>{J.onclick=()=>{Z.delete(Number(J.dataset.removeDep)),ye()}}));let Ie=_.filter(J=>!J.isArchived&&J.id!==le&&J.status!=="Cancelled").filter(J=>$e||J.status!=="Done"||Z.has(J.id)).filter(J=>{if(!de)return!0;let G=de.startsWith("#")?de.slice(1):de,Ve=(J.tagIds||[]).map(me=>F.get(me)?.name||"").join(" ").toLowerCase();return String(J.id).includes(G)||J.title.toLowerCase().includes(de)||(De[J.status]||J.status).toLowerCase().includes(de)||Ve.includes(de)}).sort((J,G)=>{let Ve=J.status==="Done"?1:0,me=G.status==="Done"?1:0;return Ve!==me?Ve-me:G.id-J.id});S.innerHTML=Ie.length>0?Ie.slice(0,80).map(J=>{let G=Z.has(J.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${J.id}" ${G} />
              <span class="status-badge st-${o(J.status)}">${o(De[J.status]||J.status)}</span>
              <span class="task-key task-key-sm">#${J.id}</span>
              <span class="picker-text">${o(J.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',S.querySelectorAll('input[type="checkbox"]').forEach(J=>{J.onchange=()=>{let G=Number(J.value);J.checked?Z.add(G):Z.delete(G),ye()}})};f.onchange=()=>{let _=x.value==="__custom__"?I.value.trim():x.value;oe(f.value,_)},x.onchange=()=>{m=!0,x.value==="__custom__"?(u.classList.remove("hidden"),I.focus()):u.classList.add("hidden")},w.onchange=()=>{D=!0},O.oninput=ye,W.onchange=ye;let ie=(_,F,ae,de,$e,le)=>{N=_,f.innerHTML=_.adapters.map(G=>`<option value="${o(G.name)}">${o(G.displayName||G.name)} (${G.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),f.value=de;let Ie=[...new Set(["default",..._.config.verifyPresets||[],"skip"])];w.innerHTML=Ie.map(G=>`<option value="${o(G)}">${G==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":G==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(G)}</option>`).join(""),w.value=Ie.includes(le)?le:"default";let J=_.snapshot.tasks.filter(G=>!G.isArchived&&G.id!==F&&G.status!=="Cancelled");g.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...J.map(G=>`<option value="${G.id}">#${G.id} [${o(De[G.status]||G.status)}] ${o(G.title)}</option>`)].join(""),g.value=ae?String(ae):"",oe(de,$e),O.value="",W.checked=!1,L.checked=!1,Me(),ye()},xe=(_,F=null)=>{X=null,m=!1,D=!1,te=!1,Z=new Set,he=new Set,ee=[],A=new Set,Q=0,s.textContent=F?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${F}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",$.textContent="\u521B\u5EFA\u5DE5\u5355",R.classList.remove("hidden"),i.reset(),l.value="50",d.value="AutoImplement",p.value=_.config.autoMergeByDefault?"true":"false",k.checked=!!_.config.requireWalkthroughByDefault,b.checked=!0,ie(_,null,F,Ye(_),_.config.defaultModel||"pro","default"),z(),se=B(),Pe("taskModal",{focusSelector:"#inTitle"})},Se=(_,F,ae)=>{if(X=F,m=!0,D=!0,te=!0,Z=new Set(F.dependencyIds||[]),he=new Set(F.tagIds||[]),ee=ae?[...ae]:[],A=new Set,Q=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${F.id}`,$.textContent="\u4FDD\u5B58\u4FEE\u6539",R.classList.add("hidden"),a.value=F.title,r.value=F.description,l.value=String(F.priority),d.value=F.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",p.value=F.autoMerge?"true":"false",k.checked=!!F.requireWalkthrough,ie(_,F.id,F.parentTaskId??null,F.adapterName,F.model,F.verifyPreset),z(),se=B(),Pe("taskModal",{focusSelector:"#inTitle"}),!ae){let de=F.id;e.getTask(de).then($e=>{if(X?.id===de&&$e.detail.attachments){let le=ee.filter(Ie=>A.has(Ie.id));ee=[...$e.detail.attachments,...le],z(),se=B()}}).catch(()=>{})}},Ke=()=>{let _=[...A];A.clear();for(let F of _)e.deleteAttachment(F).catch(()=>{})},ke=()=>{Ke(),ge("taskModal"),X=null,ee=[]};return Ee({id:"taskModal",onClose:ke,hasUnsavedChanges:j,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ke,document.getElementById("cancelTaskModalBtn").onclick=ke,i.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let F=f.value,ae=x.value==="__custom__",de=ae?I.value.trim():x.value;if(!de){y("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ae&&L.checked&&await e.saveModel(F,de,de,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),Q>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let $e=g.value,le=$e?Number($e):void 0,Ie=ee.map(G=>G.id),J={title:a.value.trim(),description:r.value.trim(),priority:Number(l.value),executionMode:d.value,autoMerge:p.value==="true",requireWalkthrough:k.checked,adapterName:F,model:de,verifyPreset:w.value,dependencyIds:[...Z],tagIds:[...he],attachmentIds:Ie};if(X)le?J.parentTaskId=le:J.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(X.status)||delete J.dependencyIds,await e.updateTask(X.id,J),A.clear(),y(`\u5DE5\u5355 #${X.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{le&&(J.parentTaskId=le),J.publishImmediately=b.checked;let G=await e.createTask(J);A.clear(),y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${G.id}`)}ke(),await t()}catch(F){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${F.message}`)}})()}),{openCreate:xe,openEdit:Se,close:ke}}var Ms="agentboard.theme",yn=new Set,lt=ba(),Ps=null,xs=!1;function ba(){try{let e=window.localStorage.getItem(Ms);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function ka(e){try{window.localStorage.setItem(Ms,e)}catch{}}function Ss(){return lt}function kn(){return lt==="light"||lt==="dark"?lt:Ps||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function bn(){let e=kn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=lt,t.style.colorScheme=e;for(let n of yn)n(e,lt);return e}function Is(){if(!xs&&(xs=!0,bn(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{lt==="system"&&bn()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Es(e){return lt=e,ka(e),bn()}function Bs(e){return yn.add(e),()=>yn.delete(e)}function Tn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Ta=new Set(["Draft","Blocked","Queued"]),$a=new Set(["Planning","Running","Waiting","MergeQueued"]),wa=new Set(["Done","Cancelled"]),Cs=8,_e=null;function Nt(e){_e&&_e.container===e&&(e.removeEventListener("scroll",_e.onScroll),e.removeEventListener("click",_e.onClick),e.removeEventListener("keydown",_e.onKeyDown),_e.resizeObserver&&_e.resizeObserver.disconnect(),_e.scrollRafId!==null&&window.cancelAnimationFrame(_e.scrollRafId),_e.measureRafId!==null&&window.cancelAnimationFrame(_e.measureRafId),_e=null),delete e.dataset.vboardMounted}function Ds(e,t){let n=_e;if(!n||n.container!==e)return;let s=n.items.findIndex(a=>a.kind==="section-head"&&a.section===t);if(s<0)return;let i=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Fs(e,t,n,s){let{snapshot:i,mergeQueue:a}=t,r=new Map(i.tags.map(N=>[N.id,N])),l=new Map;for(let N of i.scheduledTasks||[])if(N.hasOverlapWarning&&N.lastTaskId){let X=l.get(N.lastTaskId)||[];X.push(N),l.set(N.lastTaskId,X)}let d=new Set(i.staleSessionTaskIds||[]),p=i.sessionActivities||{},g=i.unreadMessageCounts||{},f=La(i.tasks,i.subtaskProgressByTaskId),x=zn(t.testQueue),u=Vn(a),I=a?.active??null,L=new Map(i.tasks.map(N=>[N.id,N])),w=i.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:L,tagById:r,blockingSchedulesByTaskId:l,staleSet:d,sessionActivities:p,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:x,mergeEntryByTaskMap:u,activeMerge:I,statusEnteredAtByTask:w,collapsedTaskIds:n.collapsedTaskIds},R=i.tasks.filter(N=>!N.isArchived&&(N.status==="Failed"||N.status==="PlanReady")).sort((N,X)=>{let Z=As(N,w),he=As(X,w);return Z-he||N.id-X.id}),b=i.tasks.filter(N=>!N.isArchived&&N.status!=="Failed"&&N.status!=="PlanReady"),E=Rs(b),O=Hs(E),W=b.filter(N=>Ta.has(N.status)).length,M=b.filter(N=>$a.has(N.status)).length,S=b.filter(N=>wa.has(N.status)).length,$=b.filter(N=>N.status==="Done").map(N=>N.id),P=i.tasks.filter(N=>!!N.isArchived),v=n.archivedSectionExpanded?P.length:i.archivedTaskCount??P.length,C=n.archivedSectionExpanded?Rs(P):[],H=Hs(C),V=Pa(e,k,s),re=e.clientWidth||window.innerWidth||1024;V.lastContainerWidth>0&&Math.abs(re-V.lastContainerWidth)>12&&V.measuredHeights.clear(),V.lastContainerWidth=re,V.ctx=k,V.callbacks=s,V.mainParentIds=O,V.archivedParentIds=H,V.doneIds=$;let ue=xa({attentionTasks:R,mainTasksCount:b.length,mainForest:E,mainParentIds:O,notStartedCount:W,inProgressCount:M,completedCount:S,doneIds:$,archivedCountDisplay:v,archivedForest:C,archivedParentIds:H,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,containerWidth:re});V.items=ue,wn(V),sn(V,!0)}function Pa(e,t,n){if(_e&&_e.container===e&&e.dataset.vboardMounted==="1")return _e;Nt(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),a={container:e,spacerEl:s,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{a.scrollRafId===null&&(a.scrollRafId=window.requestAnimationFrame(()=>{a.scrollRafId=null,sn(a,!1)}))},onClick:r=>Ea(r,a),onKeyDown:r=>Ba(r,a)};return e.addEventListener("scroll",a.onScroll,{passive:!0}),e.addEventListener("click",a.onClick),e.addEventListener("keydown",a.onKeyDown),typeof ResizeObserver<"u"&&(a.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-a.lastContainerWidth)>12?(a.lastContainerWidth=r,a.measuredHeights.clear(),wn(a),sn(a,!0)):sn(a,!1)}),a.resizeObserver.observe(e)),_e=a,a}function xa(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:i,mainParentIds:a,notStartedCount:r,inProgressCount:l,completedCount:d,doneIds:p,archivedCountDisplay:g,archivedForest:f,archivedParentIds:x,archivedExpanded:u,collapsedTaskIds:I,containerWidth:L}=e,w=n.filter(b=>b.status==="Failed").length,k=n.filter(b=>b.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${w>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${w}</span>`:""}
          ${k>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${k}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${Y("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((b,E)=>{t.push({kind:"task-row",key:`task:att:${b.id}`,section:"attention",task:b,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:E===n.length-1,estimatedHeight:$n(b,L)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${r}</span>
            <span class="tag tag-plan">\u8FDB\u884C\u4E2D ${l}</span>
            <span class="tag tag-ok">\u5DF2\u5B8C\u6210 ${d}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F</span>
          ${a.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${Y("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${Y("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${p.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${Y("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${p.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let R=Ls(i,I);if(R.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):R.forEach((b,E)=>{t.push({kind:"task-row",key:`task:main:${b.node.task.id}`,section:"main",task:b.node.task,depth:b.depth,hasChildren:b.hasChildren,isExpanded:b.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:b.node.parentInSameSection,isLastInSection:E===R.length-1,estimatedHeight:$n(b.node.task,L)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:u?48:44,isSolo:!u,hasItems:u&&f.length>0,isCollapsed:!u,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${u?"true":"false"}">
        <div class="board-section-title-group">
          <span class="section-collapse-caret">${Y(u?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${g}</span>
          <span class="text-faint">${u?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${u&&x.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${Y("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${Y("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),u){let b=Ls(f,I);b.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):b.forEach((E,O)=>{t.push({kind:"task-row",key:`task:arch:${E.node.task.id}`,section:"archived",task:E.node.task,depth:E.depth,hasChildren:E.hasChildren,isExpanded:E.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:E.node.parentInSameSection,isLastInSection:O===b.length-1,estimatedHeight:$n(E.node.task,L)})})}return t}function $n(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function wn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],i=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Ma(e,t,n){if(n<=0)return 0;let s=0,i=n-1;for(;s<i;){let a=s+i+1>>1;e[a]<=t?s=a:i=a-1}return s}function sn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),a=s+i,r=Ma(e.offsets,s,n),l=r;for(;l<n-1&&e.offsets[l+1]<a;)l++;let d=Math.max(0,r-Cs),p=Math.min(n-1,l+Cs);if(!t&&d===e.lastRenderStart&&p===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=p;let g=[];for(let x=d;x<=p;x++)g.push(Ia(e.items[x],e.ctx));let f=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(f)}px, 0)`,e.windowEl.innerHTML=g.join(""),bt(),Sa(e,d)}function Sa(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let d=n[l],p=d.dataset.vkey;if(!p)continue;let g=d.offsetHeight;if(g>0){let f=e.measuredHeights.get(p);(f===void 0||Math.abs(f-g)>=1)&&(e.measuredHeights.set(p,g),i=!0)}}if(!i)return;wn(e);let a=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(a)}px, 0)`;let r=a-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function Ia(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${o(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",p=e.hasItems?"is-has-items":"is-empty",g=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${p} ${g} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let i=Ca(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),a=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${a} ${r}" data-vkey="${o(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function Ea(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-toggle-tree]");if(s){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(s.dataset.toggleTree));return}let i=n.closest(".card-force-wake");if(i){e.stopPropagation(),t.callbacks.onForceWake(Number(i.dataset.taskId));return}let a=n.closest(".card-archive-btn");if(a){e.stopPropagation(),t.callbacks.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true");return}let r=n.closest(".card-approve-btn");if(r){e.stopPropagation(),t.callbacks.onApprovePlan(Number(r.dataset.taskId));return}let l=n.closest(".card-retry-btn");if(l){e.stopPropagation(),t.callbacks.onRetryTask(Number(l.dataset.taskId));return}let d=n.closest(".card-start-now-btn");if(d){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(d.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let g=[...t.doneIds];if(g.length===0)return;(async()=>await Xe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${g.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(g))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let p=n.closest(".task-row-card");p&&p.dataset.taskId&&t.callbacks.onSelectTask(Number(p.dataset.taskId))}function Ba(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Ls(e,t){let n=[],s=(i,a)=>{for(let r of i){let l=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:a,hasChildren:l,isExpanded:d}),l&&d&&s(r.children,a+1)}};return s(e,0),n}function As(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Rs(e){let t=new Map(e.map(d=>[d.id,d])),n=new Map,s=[];for(let d of e)if(d.parentTaskId&&t.has(d.parentTaskId)&&d.parentTaskId!==d.id){let p=n.get(d.parentTaskId)||[];p.push(d),n.set(d.parentTaskId,p)}else s.push(d);s.sort((d,p)=>d.id-p.id);for(let d of n.values())d.sort((p,g)=>p.id-g.id);let i=new Set,a=(d,p)=>{i.add(d.id);let g=n.get(d.id)||[],f=[];for(let x of g)i.has(x.id)||f.push(a(x,!0));return{task:d,children:f,parentInSameSection:p}},r=s.map(d=>a(d,!1)),l=e.filter(d=>!i.has(d.id)).sort((d,p)=>d.id-p.id);for(let d of l)i.has(d.id)||r.push(a(d,!1));return r}function Hs(e){let t=[],n=s=>{for(let i of s)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function Ca(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],i=t.staleSet.has(e.id),a=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,p=t.testRunByTaskMap.get(e.id),g=`card-st-${e.status}`,f=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",x=s.length>0?"card-schedule-warn":"",u=e.isArchived?"card-is-archived":"",I="";n.isTreeSection&&(n.hasChildren?I=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${Y(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:I='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let L="";e.status==="Failed"&&e.lastError?L=`<div class="row-excerpt row-excerpt-err" title="${o(e.lastError)}">${o(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(L=`<div class="row-excerpt row-excerpt-warn" title="${o(e.planSummary)}">${o(e.planSummary)}</div>`);let w=[];if(n.showEnteredWait){let W=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,M=Math.max(0,(Date.now()-new Date(W).getTime())/1e3);w.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${Y("clock",12)}
        <span data-live-since="${o(W)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${o(Ne(M))}</span>
      </span>
    `)}if(e.status==="Waiting"){let W=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(M=>`#${M}`).join(","):"\u4FE1\u7BB1";w.push(`
      <span class="telemetry-pill is-wait" title="${o(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${Y("clock",12)}
        <span>\u7B49 ${o(W)} \xB7 ${o(Vt(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let k=Kt(t.subtaskProgressMap.get(e.id),"row");if(k&&w.push(k),e.status==="MergeQueued"){let W=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,M=t.mergeEntryByTaskMap.get(e.id),S=Jt(W,M,p);S&&w.push(`<div class="row-progress-slot">${S}</div>`)}else{let W=At(p,e.status,!0);W&&w.push(`<div class="row-progress-slot">${W}</div>`)}let R=Ra(a,i);R&&w.push(R);let b=[];e.parentTaskId&&!n.parentInSameSection&&b.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${Y("arrow-up",10)}#${e.parentTaskId}</span>`),r>0&&b.push(`<span class="tag tag-msg">${Y("mail",11)}<span>${r}</span></span>`),l>0&&b.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${Y("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?b.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${Y("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${Y("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&b.push(`<span class="tag" title="Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${Y("file-text",11)}<span>WT</span></span>`),d&&b.push(`<span class="tag tag-warn">${Y("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let W of s)b.push(`<span class="tag tag-err" title="${o(W.overlapWarningMessage||"")}">${Y("alert",11)}<span>\u963B\u585E:${o(W.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&b.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&b.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(W=>`#${W}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?b.push(`<span class="tag tag-hash">${o(dt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&b.push(`<span class="tag tag-branch">\u5206\u652F@${o(dt(e.deliveredBranchHash))}</span>`);let E=(e.tagIds||[]).map(W=>t.tagById.get(W)).filter(W=>!!W);for(let W of E.slice(0,2))b.push(`<span class="tag tag-custom" style="border-color:${o(W.color)};color:${o(W.color)};">${o(W.name)}</span>`);E.length>2&&b.push(`<span class="tag">+${E.length-2}</span>`);let O=[];return!e.isArchived&&Aa(e,t)&&O.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${Y("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&O.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${Y("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&O.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${Y("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&O.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${Y("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&O.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${Y("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&O.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${Y("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${g} ${x} ${u}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        ${I}
        <span class="task-key ${f}">#${e.id}</span>
        <span class="status-badge st-${o(e.status)}">${o(De[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${o(e.title)}">${o(e.title)}</div>
          ${L}
        </div>
      </div>
      <div class="row-center">
        ${w.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${b.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${o(e.model)}">P${e.priority} \xB7 ${o(e.model)}</span>
        ${O.length>0?`<div class="row-actions">${O.join("")}</div>`:""}
      </div>
    </article>
  `}function La(e,t){let n=new Map;if(t){for(let[i,a]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&a&&a.totalCount>0&&n.set(r,a)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let a=s.get(i.parentTaskId)||[];a.push(i),s.set(i.parentTaskId,a)}for(let[i,a]of s.entries()){let r=Gt(a);r&&n.set(i,r)}return n}function Aa(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Ra(e,t){let n=e?.detail?` title="${o(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${Y("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${Y("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${Y("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${Y("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${Y("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${Y("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${Y("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${Y("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Pn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],xn=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Mn=80,mt=new Set,Ge="full",Ns="",Os=0,Ws=0,Be=0,qe=0,Sn=0,Ot=null,Ha=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Da(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),a=s/i,r=xn[xn.length-1];for(let g of xn)if(g>=a){r=g;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,p=[];for(let g=d;g<=t;g+=r){let f=(g-e)/s*100;f>=0&&f<=100&&p.push({ms:g,pct:f,label:zt(g,l)})}return(p.length===0||p[0].pct>14)&&p.unshift({ms:e,pct:0,label:zt(e,l)}),p[p.length-1].pct<86&&p.push({ms:t,pct:100,label:zt(t,l)}),p}function qs(e,t,n,s){Ot&&(Ot.disconnect(),Ot=null),e.className="timeline-page";let i=new Map(n.map(B=>[B.id,B])),a=new Date(t.windowStartUtc).getTime(),r=Math.max(a+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;Ns!==l||qe<=Be||Be<a-12e4||qe>r+3e5?(Ns=l,Be=a,qe=r):Math.abs(qe-Ws)<9e4&&Math.abs(Be-Os)<9e4?(Be=a,qe=r):(Be=Math.max(a,Math.min(Be,r-6e4)),qe=Math.min(r,Math.max(Be+6e4,qe))),Os=a,Ws=r;let d=t.excludedArchivedTaskCount??0,p=Ha.map(B=>`
    <button type="button" class="view-btn ${s.rangePreset===B.key?"active":""}" data-tl-range="${B.key}">${B.label}</button>
  `).join(""),g=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${d>0?` (${d})`:""}</button>`,f=Pn.map(B=>`
      <button type="button" class="legend-item legend-toggle ${mt.has(B.key)?"is-hidden":""}" data-series-toggle="${B.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${B.swatchClass}" style="border-top-color:${B.color};"></i>
        <span>${o(B.label)}</span>
      </button>
    `).join(""),x=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(B=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ft[B]};"></i>
      ${o(De[B])}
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
          ${p}
        </div>
        ${g}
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
            <button type="button" class="view-btn ${Ge==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Ge==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Ge==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ge==="mini"?"is-mini":Ge==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let u=e.querySelector("#tlWorkspace"),I=e.querySelector("#tlChartBand"),L=e.querySelector("#tlYAxisCol"),w=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),R=e.querySelector("#tlTopTicks"),b=e.querySelector("#tlBottomTicks"),E=e.querySelector("#tlScroll"),O=e.querySelector("#tlRowsHost"),W=e.querySelector("#tlCrosshairLine"),M=e.querySelector("#tlCrosshairPill"),S=e.querySelector("#tlChartTooltip"),$=Date.now(),P=t.concurrencySeries||[],v=P.map(B=>new Date(B.atUtc).getTime()),C=[],H=()=>k.getBoundingClientRect(),V=()=>window.innerWidth<=640?60:44,re=()=>{let B=Math.max(240,k.clientWidth||640);C=Da(Be,qe,B);let j=C.map((z,ce)=>`<span class="tl-tick-label ${ce===0&&z.pct<4?"is-first":ce===C.length-1&&z.pct>96?"is-last":""}" style="left:${z.pct.toFixed(3)}%;">${o(z.label)}</span>`).join("");R.innerHTML=j,b.innerHTML=j},ue=()=>{if(Ge==="collapsed")return;let B=Math.max(240,Math.floor(w.clientWidth||k.clientWidth||640)),j=Ge==="mini"?64:154,z=10,oe=Math.max(24,j-z-8),Me=Math.max(1,qe-Be),Le=Pn.filter(me=>!mt.has(me.key)),ye=P.reduce((me,fe)=>Math.max(me,fe.activeExecutionCount,fe.activeTestCount??0,fe.queuedTestCount??0,fe.waitingCount,fe.mergeQueuedCount,fe.planReadyCount),0),ie=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ye+1,2),xe=me=>(me-Be)/Me*B,Se=me=>z+oe-me/ie*oe;L.innerHTML=`<span>${ie}</span>${Ge==="full"?`<span>${Math.round(ie/2)}</span>`:""}<span>0</span>`;let Ke=oe/ie,ke=Math.min(3.2,Math.max(1.8,Ke*.22)),_=z+2,F=z+oe-1.5,ae=new Map;for(let me of Le)ae.set(me.key,new Array(P.length));for(let me=0;me<P.length;me++){let fe=P[me],je=new Map;for(let Re of Le){let He=Re.pick(fe),Ae=je.get(He)||[];Ae.push(Re),je.set(He,Ae)}for(let[Re,He]of je.entries()){let Ae=Se(Re),h=He.length;for(let we=0;we<h;we++){let ze=Ae;h>1?ze=Re===0?F-(h-1-we)*ke:Ae+(we-(h-1)/2)*ke:Re===0&&(ze=F),ae.get(He[we].key)[me]=Math.max(_,Math.min(F,ze))}}}let de=me=>{if(P.length===0)return"";let fe=ae.get(me.key);if(!fe||fe.length===0)return"";let je=`M ${xe(v[0]).toFixed(1)} ${fe[0].toFixed(1)}`;for(let Re=1;Re<P.length;Re++){let He=fe[Re-1].toFixed(1),Ae=xe(v[Re]).toFixed(1),h=fe[Re].toFixed(1);je+=` L ${Ae} ${He} L ${Ae} ${h}`}return je},$e=()=>{if(P.length===0||mt.has("active"))return"";let me=`M ${xe(v[0]).toFixed(1)} ${Se(P[0].activeExecutionCount).toFixed(1)}`;for(let He=1;He<P.length;He++){let Ae=Se(P[He-1].activeExecutionCount).toFixed(1),h=xe(v[He]).toFixed(1),we=Se(P[He].activeExecutionCount).toFixed(1);me+=` L ${h} ${Ae} L ${h} ${we}`}let fe=xe(v[P.length-1]).toFixed(1),je=xe(v[0]).toFixed(1),Re=(z+oe).toFixed(1);return`${me} L ${fe} ${Re} L ${je} ${Re} Z`},le=C.map(me=>{let fe=me.pct/100*B;return`<line x1="${fe.toFixed(1)}" y1="${z}" x2="${fe.toFixed(1)}" y2="${(z+oe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ie=[0,Math.round(ie/2),ie].filter((me,fe,je)=>je.indexOf(me)===fe).map(me=>{let fe=Se(me);return`<line x1="0" y1="${fe.toFixed(1)}" x2="${B}" y2="${fe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),J=Se(t.maxConcurrency),G=$e(),Ve=Le.map(me=>{let fe=de(me);if(!fe)return"";let je=me.dashArray?` stroke-dasharray="${me.dashArray}"`:"";return`<path d="${fe}" fill="none" stroke="${me.color}" stroke-width="${me.strokeWidth}"${je} stroke-linejoin="round" stroke-linecap="round" />`}).join("");w.innerHTML=`
      <svg width="${B}" height="${j}" viewBox="0 0 ${B} ${j}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ie}
        ${le}
        <line x1="0" y1="${J.toFixed(1)}" x2="${B}" y2="${J.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${G?`<path d="${G}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ve}
      </svg>
    `},N=()=>{let B=t.tasks.length;if(B===0){O.style.paddingTop="0px",O.style.paddingBottom="0px",O.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let j=V(),z=Math.max(1,qe-Be),ce=B>Mn,oe=0,Me=B;if(ce){let ie=E.clientHeight||480,xe=Math.ceil(ie/j);oe=Math.max(0,Math.floor(E.scrollTop/j)-8),Me=Math.min(B,oe+xe+16),O.style.paddingTop=`${oe*j}px`,O.style.paddingBottom=`${Math.max(0,B-Me)*j}px`}else O.style.paddingTop="0px",O.style.paddingBottom="0px";let Le=C.map(ie=>`<span class="gantt-gridline" style="left:${ie.pct.toFixed(3)}%;"></span>`).join(""),ye=t.tasks.slice(oe,Me);O.innerHTML=ye.map(ie=>{let xe=ie.tagIds.slice(0,1).map(ke=>{let _=i.get(ke);return _?`<span class="tag tag-custom" style="border-color:${o(_.color)};color:${o(_.color)};">${o(_.name)}</span>`:""}).join(""),Se=ie.spans.map(ke=>{let _=new Date(ke.startedAtUtc).getTime(),F=ke.endedAtUtc?new Date(ke.endedAtUtc).getTime():$;if(F<=Be||_>=qe)return"";let ae=Math.max(Be,_),de=Math.min(qe,F);if(de<=ae)return"";let $e=(ae-Be)/z*100,le=Math.max(.45,(de-ae)/z*100),Ie=ft[ke.status]||"#64748b",J=Math.max(0,(F-_)/1e3),G=`${De[ke.status]||ke.status}\uFF08\u7B2C ${ke.attempt} \u6B21\uFF09
${Ce(ke.startedAtUtc)} ~ ${ke.endedAtUtc?Ce(ke.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ne(J)}${ke.note?`
\u8BF4\u660E\uFF1A${ke.note}`:""}`;return`<div class="gantt-seg" style="left:${$e.toFixed(3)}%;width:${le.toFixed(3)}%;background:${Ie};" title="${o(G)}"></div>`}).join(""),Ke=ie.currentStatus==="Failed"?"task-key-err":ie.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${ie.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Ke}">#${ie.taskId}</span>
              <span class="gantt-title" title="${o(ie.title)}">${o(ie.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${o(ie.currentStatus)}" style="padding:1px 6px;font-size:10px;">${o(De[ie.currentStatus]||ie.currentStatus)}</span>
              ${xe}
            </div>
          </div>
          <div class="gantt-track">
            ${Le}
            <div class="gantt-bar-wrap">${Se}</div>
          </div>
        </div>
      `}).join("")},X=()=>{re(),ue(),N()},Z=(B,j)=>{let z=H(),ce=u.getBoundingClientRect();if(z.width<=0)return;let oe=B-z.left;if(oe<0||oe>z.width){he();return}let Me=z.left-ce.left+oe,Le=(Ge==="collapsed"?k:I).getBoundingClientRect().top-ce.top,ye=E.getBoundingClientRect().bottom-ce.top;W.style.top=`${Math.max(0,Math.round(Le))}px`,W.style.height=`${Math.max(0,Math.round(ye-Le))}px`,W.style.transform=`translateX(${Me.toFixed(1)}px)`,W.classList.remove("hidden");let ie=oe/z.width,xe=Be+ie*(qe-Be);M.textContent=un(xe);let Se=Math.max(58,Math.min(z.width-58,oe));if(M.style.left=`${Se.toFixed(0)}px`,M.classList.remove("hidden"),j&&P.length>0&&Ge!=="collapsed"){let Ke=0;for(let le=0;le<v.length&&v[le]<=xe;le++)Ke=le;let ke=P[Ke],_=Pn.map(le=>`
        <div class="chart-tooltip-row" ${mt.has(le.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${le.color};"></i>${o(le.label)}</span>
          <span class="chart-tooltip-val">${le.pick(ke)}</span>
        </div>
      `).join("");S.innerHTML=`
        <div class="chart-tooltip-time">${o(un(xe))}</div>
        ${_}
      `,S.classList.remove("hidden");let F=S.offsetWidth||180,ae=I.getBoundingClientRect().top-ce.top+8,de=Me+12,$e=de+F>ce.width-8?Math.max(8,Me-F-12):de;S.style.top=`${Math.round(ae)}px`,S.style.left=`${Math.round($e)}px`}else S.classList.add("hidden")},he=()=>{W.classList.add("hidden"),M.classList.add("hidden"),S.classList.add("hidden")},ee=(B,j=.5)=>{let z=Math.max(6e4,r-a),ce=qe-Be,oe=Math.min(z,6e4),Me=Math.max(oe,Math.min(z,ce*B)),ye=Be+ce*j-Me*j,ie=ye+Me;ye<a&&(ye=a,ie=Math.min(r,ye+Me)),ie>r&&(ie=r,ye=Math.max(a,ie-Me)),Be=ye,qe=ie,X()},A=()=>{Be=a,qe=r,X()},Q=e.querySelector("#tlToggleArchivedBtn");Q&&(Q.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(B=>{B.onclick=()=>{let j=B.dataset.tlRange;j&&j!==s.rangePreset&&s.onChangeRangePreset(j)}}),e.querySelectorAll("[data-series-toggle]").forEach(B=>{B.onclick=()=>{let j=B.dataset.seriesToggle;mt.has(j)?(mt.delete(j),B.classList.remove("is-hidden")):(mt.add(j),B.classList.add("is-hidden")),ue()}}),e.querySelectorAll("[data-chart-mode]").forEach(B=>{B.onclick=()=>{Ge=B.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(j=>j.classList.toggle("active",j===B)),I.classList.toggle("is-mini",Ge==="mini"),I.classList.toggle("is-collapsed",Ge==="collapsed"),X()}}),e.querySelector("#tlZoomInBtn").onclick=()=>ee(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>ee(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>A(),k.ondblclick=()=>A();let m=null,D=0,te=0;k.onmousedown=B=>{m=B.clientX,D=Be,te=qe;let j=ce=>{if(m===null)return;let oe=Math.max(1,k.clientWidth),Me=ce.clientX-m,Le=te-D,ye=-(Me/oe)*Le,ie=D+ye,xe=te+ye;ie<a&&(ie=a,xe=a+Le),xe>r&&(xe=r,ie=Math.max(a,r-Le)),Be=ie,qe=xe,X()},z=()=>{m=null,window.removeEventListener("mousemove",j),window.removeEventListener("mouseup",z)};window.addEventListener("mousemove",j),window.addEventListener("mouseup",z)};let se=(B,j)=>{if(j&&!B.ctrlKey&&!B.metaKey)return;B.preventDefault();let z=H(),ce=z.width>0?Math.max(0,Math.min(1,(B.clientX-z.left)/z.width)):.5;ee(B.deltaY>0?1.35:.74,ce)};if(k.addEventListener("wheel",B=>se(B,!1),{passive:!1}),u.addEventListener("wheel",B=>se(B,!0),{passive:!1}),w.onmousemove=B=>Z(B.clientX,!0),E.onmousemove=B=>Z(B.clientX,!1),u.onmouseleave=()=>he(),O.onclick=B=>{let j=B.target.closest(".gantt-row");j&&j.dataset.taskId&&s.onSelectTask(Number(j.dataset.taskId))},E.onscroll=()=>{Sn=E.scrollTop,t.tasks.length>Mn&&N()},X(),E.scrollTop=Sn,t.tasks.length>Mn&&Sn>0&&N(),typeof ResizeObserver<"u"){let B=Math.floor(k.clientWidth);Ot=new ResizeObserver(()=>{let j=Math.floor(k.clientWidth);j>0&&Math.abs(j-B)>=6&&(B=j,X())}),Ot.observe(k)}}function Us(e){Is();let t=null,n=null,s=null,i="board",a=!1,r=new Set,l=!0,d="24h",p=new Map,g=0,f=!1,x,u="",I="",L=null,w=!1,k={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},R=document.getElementById("mainContent"),b=document.getElementById("systemAlertBar"),E=document.getElementById("repoPopover"),O=document.getElementById("queuePopover"),W=document.getElementById("resourcePopover"),M=document.getElementById("toolsMenuPopover"),S=document.getElementById("filterPopover"),$=document.getElementById("repoBadge"),P=document.querySelector(".view-switch"),v=document.getElementById("queuePillBtn"),C=document.getElementById("resourcePillBtn"),H=document.getElementById("toolsMenuBtn"),V=document.getElementById("moreFilterBtn"),re=document.getElementById("refreshBtn"),ue=document.getElementById("createBtn"),N=document.querySelector(".filterbar"),X=document.getElementById("filterTimePreset"),Z=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),ee=document.getElementById("filterCustomTo"),A=document.getElementById("filterTerminalOnly"),Q=document.getElementById("filterTagSelect"),m=document.getElementById("filterIncludeChildTags"),D=document.getElementById("filterSearch"),te=document.getElementById("filterCountBadge"),se=document.getElementById("clearFilterBtn"),B=document.getElementById("activeFilterCount"),j=document.getElementById("archiveBoxBtn"),z=()=>{re.innerHTML=`${Y("refresh",13)}<span>\u5237\u65B0</span>`,ue.innerHTML=`${Y("plus",13)}<span>\u65B0\u5EFA</span>`,M.querySelectorAll("[data-menu-icon]").forEach(T=>{let q=T.dataset.menuIcon;if(q){let U=T.textContent||"";T.innerHTML=`${Y(q,14)}<span>${o(U)}</span>`}});let c={system:"monitor",light:"sun",dark:"moon"};M.querySelectorAll("[data-theme-pref]").forEach(T=>{let q=T.dataset.themePref,U=T.textContent||"";T.innerHTML=`${Y(c[q],12)}<span>${o(U)}</span>`})},ce=()=>{let c=Ss(),T=kn();M.querySelectorAll("[data-theme-pref]").forEach(q=>{q.classList.toggle("active",q.dataset.themePref===c)}),H.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Tn(c,T)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};z(),ce(),Bs(()=>{ce(),i==="timeline"&&t&&n&&G(t)&&fe()}),M.querySelectorAll("[data-theme-pref]").forEach(c=>{c.onclick=()=>{let T=c.dataset.themePref,q=Es(T);y(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Tn(T,q)}`)}}),cs();let oe=c=>{for(let T of[E,O,W,M,S])T!==c&&T.classList.add("hidden")},Me=()=>{ye(),a=!1,r.clear(),p.clear(),k.selectedTagId=null,k.search="",Q.value="",D.value="",n=null,u="",I=""},Le=ys(e,{onRepositoryChanged:async()=>{Me(),await h(!1,!0)},onUserConfigUpdated:async()=>{await h(!1,!0)}}),ye=()=>{s=null,Xn(),ge("detailDrawer")};Ee({id:"detailDrawer",onClose:ye,hasUnsavedChanges:es,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"attachModal",onClose:()=>ge("attachModal"),hasUnsavedChanges:()=>{let c=document.getElementById("attachModal");if(!c||c.classList.contains("hidden"))return!1;let T=document.getElementById("inAttachSessionId").value.trim(),q=document.getElementById("inAttachTitle").value.trim(),U=document.getElementById("inAttachDesc").value.trim();return!!(T||q||U)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"perfPlanModal",onClose:()=>ge("perfPlanModal")}),Ee({id:"fastForwardModal",onClose:()=>ge("fastForwardModal")});let ie=ws(e,async()=>{await h(!1,!0)}),xe=$s(e,async()=>{await h(!1,!0)}),Se=ms(e,async()=>{await h(!1,!0)}),Ke=ls(e),ke=us(e),_=bs(e,async()=>{await h(!1,!0)},c=>{Ae(c,!1)}),F={onSelectTask:c=>{Ae(c,!1)},onUpdateRuntime:async(c,T,q,U,pe)=>{try{await e.updateRuntime(c,T,q,U,pe),pe&&y("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await h(!1,!0)}catch(ve){y(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${ve.message}`)}},onProbeAntigravity:async()=>{try{let c=await e.probeAntigravity();return y(c.message||(c.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await h(!1,!0),c}catch(c){return y(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${c.message}`),null}},onConnectAntigravity:async c=>{try{let T=await e.connectAntigravity(c);return y(T.message||(T.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),T.connected&&await h(!1,!0),T}catch(T){return y(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${T.message}`),null}},onProbeAdapter:async c=>{try{let T=await e.probeAdapter(c),q=T.connected?`${c} \u8FDE\u63A5\u6B63\u5E38`:`${c} \u672A\u8FDE\u63A5`,U=typeof T.syncedModelCount=="number"&&T.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${T.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return y(`${T.message||q}${U}`),await h(!1,!0),T}catch(T){return y(`\u68C0\u6D4B ${c} \u8FDE\u63A5\u5931\u8D25\uFF1A${T.message}`),null}},onRefreshAdapterModels:async c=>{try{let T=await e.refreshAdapterModels(c),q=T.models?.length??0;return y(`\u5DF2\u5237\u65B0 ${T.adapterName||c} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${q} \u4E2A\u6A21\u578B\uFF09`),await h(!1,!0),T}catch(T){return y(`\u5237\u65B0 ${c} \u6A21\u578B\u5931\u8D25\uFF1A${T.message}`),null}},onApplyPerformancePreset:async c=>{try{let T=await e.applyPerformancePreset(c,!1);y(T.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${T.record.presetName}\u300D\uFF1A${T.record.summary}`:`\u9884\u8BBE\u300C${T.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${T.record.errorMessage||T.record.summary}`),await h(!1,!0)}catch(T){y(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${T.message}`)}},onOpenPerformancePlanModal:()=>{oe(),de()},onShowToast:c=>{y(c)}},ae={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async c=>{let T=await e.setPerformancePlanEnabled(c);return await h(!0,!0),T},onSavePreset:async c=>{let T=await e.savePerformancePreset(c);return await h(!0,!0),T.snapshot},onDeletePreset:async c=>{let T=await e.deletePerformancePreset(c);return await h(!0,!0),T},onApplyPreset:async(c,T)=>{let q=await e.applyPerformancePreset(c,T);return await h(!0,!0),q},onSaveRule:async c=>{let T=await e.savePerformanceRule(c);return await h(!0,!0),T.snapshot},onDeleteRule:async c=>{let T=await e.deletePerformanceRule(c);return await h(!0,!0),T},onToggleRule:async(c,T)=>{let q=await e.togglePerformanceRule(c,T);return await h(!0,!0),q.snapshot},onApplyTemplate:async c=>{let T=await e.applyPerformanceTemplate(c);return await h(!0,!0),T},onConfirm:(c,T,q="\u786E\u5B9A",U=!1)=>Xe(T,c,q,U),onShowToast:c=>y(c)};async function de(){Pe("perfPlanModal"),t?.performancePlan&&Ue(t.performancePlan,ae);try{let c=await e.getPerformancePlans();Ue(c,ae)}catch(c){y(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${c.message}`)}}function $e(){if(!t||!t.snapshot){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let c=document.getElementById("fastForwardTargetHint");c&&(c.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Pe("fastForwardModal")}async function le(){if(!G(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),a?fe():(a=!0,await h(!1,!0)),window.requestAnimationFrame(()=>{Ds(R,"archived")})}function Ie(c){let T=c.snapshot?(()=>{let{generatedAtUtc:q,...U}=c.snapshot;return U})():null;return JSON.stringify({hasActiveRepository:c.hasActiveRepository!==!1&&!!c.snapshot,activeRepositoryId:c.activeRepositoryId??null,repositories:c.repositories??[],userConfig:c.userConfig??null,snapshot:T,adapters:c.adapters,modelsByAdapter:c.modelsByAdapter,connectedWaiterTaskIds:c.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:c.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:c.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:c.pendingMergeRetryTaskIds,testQueue:c.testQueue,mergeQueue:c.mergeQueue,performancePlan:c.performancePlan})}function J(c,T){if(t){y(`${c}\uFF1A${T}`);return}Nt(R),R.className="tree-page",R.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${o(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${o(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let q=document.getElementById("retryBootBtn");q&&(q.onclick=()=>{h(!1,!0)})}function G(c){return!!(c&&c.hasActiveRepository!==!1&&c.snapshot)}function Ve(){if(!t)return;let c=t.repositories||[],T=document.getElementById("menuRepoMgrMeta");T&&(T.textContent=c.length>0?`${c.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let q=document.getElementById("menuPerfPlanMeta");if(q){let be=t.performancePlan;be?be.enabled?be.nextTrigger?q.textContent=`\u4E0B\u6B21 ${be.nextTrigger.displayText}`:q.textContent=be.presets.length>0?`${be.presets.length} \u9884\u8BBE`:"":q.textContent="\u5DF2\u505C\u7528":q.textContent=""}if(!G(t)){$.textContent=c.length>0?`\u9009\u62E9\u4ED3\u5E93 (${c.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",P.classList.add("hidden"),N.classList.add("hidden"),b.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let be=(t.adapters||[]).filter(dn=>dn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${be}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",v.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),j.textContent="\u5DF2\u5F52\u6863 (0)",j.classList.add("hidden"),W.classList.contains("hidden")||en(W,t,F),E.classList.contains("hidden")||nn(E,t,ze);return}P.classList.remove("hidden"),N.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:U,testQueue:pe,mergeQueue:ve}=t;$.textContent=`${U.repositoryName} \xB7 ${U.baseBranch} \u25BE`;let Qe=Math.max(1,U.totalLogicalProcessors??16),ot=U.testMaxCpuCores??0,$t=ot>0&&ot<Qe?`${ot}\u6838`:"\u6EE1\u6838",gt=document.getElementById("slotLiveDot");gt.className=U.dispatchPaused?"live-dot is-warn":U.activeSlotCount>0?"live-dot is-run":"live-dot";let et=t.performancePlan?.currentMaxCpuPerformancePercent,wt=et!=null&&et<100?` \xB7 CPU ${et}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${U.activeSlotCount}/${U.maxConcurrency} \xB7 ${$t}${wt}`;let rt=t.performancePlan?.recentEvents?.[0];w?rt&&rt.eventId!==L&&(L=rt.eventId,rt.triggerSource==="schedule"&&y(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${rt.presetName}\u300D\uFF1A${rt.summary}`)):(w=!0,L=rt?.eventId||null);let Pt=ve?.active,Te=ve?.queued?.length??0,on=pe?.running||[],Wt=pe?.queued?.length??0,qt=document.getElementById("queueLiveDot"),Ut=document.getElementById("queuePillText");if(v.classList.remove("is-active","is-test-running","is-warn"),Pt){v.classList.add("is-active"),qt.className="live-dot is-merge";let be=Te+Wt;Ut.textContent=`\u5408\u5165 #${Pt.taskId} ${Pt.stageLabel}${be>0?` (+${be})`:""}`}else if(on.length>0){v.classList.add("is-test-running"),qt.className="live-dot is-test";let be=on[0],dn=(be.totalStepCount||0)>0?` ${Math.min(be.currentStepIndex||(be.completedStepCount||0)+1,be.totalStepCount)}/${be.totalStepCount}`:"",Qs=be.estimatedRemainingMs?` ~${We(be.estimatedRemainingMs)}`:"",Ln=Math.max(0,on.length-1)+Wt+Te;Ut.textContent=`\u6D4B\u8BD5 #${be.taskId}${dn}${Qs}${Ln>0?` (+${Ln})`:""}`}else Te>0||Wt>0?(v.classList.add("is-warn"),qt.className="live-dot is-warn",Ut.textContent=`\u961F\u5217\u7B49\u5F85 ${Te+Wt}`):(qt.className="live-dot",Ut.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let In=document.getElementById("pauseDispatchBtn");In.innerHTML=U.dispatchPaused?`${Y("play",12)}<span>\u6062\u590D</span>`:`${Y("pause",12)}<span>\u6682\u505C</span>`,In.className=U.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let En=U.scheduledTasks||[],xt=En.filter(be=>be.hasOverlapWarning),Bn=En.filter(be=>be.enabled).length;document.getElementById("menuScheduleMeta").textContent=xt.length>0?`\u26A0 ${xt.length} \u544A\u8B66`:Bn>0?`${Bn} \u542F\u7528`:"";let rn=document.getElementById("toolsAlertBadge");xt.length>0?(rn.textContent=String(xt.length),rn.classList.remove("hidden")):rn.classList.add("hidden");let _s=U.archivedTaskCount??0;j.textContent=`\u5DF2\u5F52\u6863 (${_s})`,j.classList.toggle("hidden",i!=="board");let js=tt(U.tags||[]),zs=k.selectedTagId!==null?String(k.selectedTagId):"";Q.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...js.map(be=>`<option value="${be.tag.id}">${"\u3000".repeat(be.depth)}${o(be.tag.name)}</option>`)].join(""),Q.value=zs;let ht=0;k.timePreset!=="all"&&ht++,k.filterTerminalOnly||ht++,k.includeChildTags||ht++,B.textContent=String(ht),B.classList.toggle("hidden",ht===0);let Vs=ht>0||!!k.search.trim()||k.selectedTagId!==null;se.classList.toggle("hidden",!Vs);let ln=U.activeTotalTaskCount??U.tasks.filter(be=>!be.isArchived).length,Cn=U.tasks.filter(be=>!be.isArchived).length;te.textContent=Cn===ln?`\u6D3B\u8DC3 ${ln} \u6761`:`\u663E\u793A ${Cn} / ${ln} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),me(xt),O.classList.contains("hidden")||hn(O,t,F),W.classList.contains("hidden")||en(W,t,F),E.classList.contains("hidden")||nn(E,t,ze)}function me(c){if(!t)return;let{snapshot:T}=t,q=[];T.mergeLockTaskId&&q.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${T.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${Y("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${T.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let ve of c)q.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${ve.lastTaskId||0}" title="${o(ve.overlapWarningMessage||"")}">
          ${Y("alert",12)}<span>\u5B9A\u65F6\u300C${o(ve.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${ve.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let U=T.staleSessionTaskIds||[];if(U.length>0&&q.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${U[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${Y("alert",12)}<span>${U.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${U.slice(0,3).join(", #")}${U.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),q.length===0){b.classList.add("hidden"),b.innerHTML="";return}b.classList.remove("hidden"),b.innerHTML=`
      <div class="alert-strip-items">${q.join("")}</div>
      ${c.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,b.querySelectorAll("[data-alert-unlock-lock]").forEach(ve=>{ve.onclick=()=>{let Qe=Number(ve.dataset.alertUnlockLock);(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Qe} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&F.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),b.querySelectorAll("[data-alert-schedule-task]").forEach(ve=>{ve.onclick=()=>{let Qe=Number(ve.dataset.alertScheduleTask);Qe>0?Ae(Qe,!1):t&&_.open(t)}}),b.querySelectorAll("[data-alert-jump-task]").forEach(ve=>{ve.onclick=()=>{Ae(Number(ve.dataset.alertJumpTask),!1)}});let pe=b.querySelector("#alertOpenScheduleBtn");pe&&(pe.onclick=()=>{t&&_.open(t)})}function fe(){if(t){if(Ve(),!G(t)){Nt(R),vs(R,t,e,{onRepositoryChanged:async()=>{Me(),await h(!1,!0)},onUserConfigUpdated:async()=>{await h(!1,!0)}});return}i==="board"?Fs(R,t,{archivedSectionExpanded:a,collapsedTaskIds:r},{onSelectTask:c=>{Ae(c,!1)},onForceWake:c=>{(async()=>{try{await e.forceWake(c,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${c} \u5DF2\u5F3A\u5236\u5524\u9192`),await h(!1,!0)}catch(T){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${T.message}`)}})()},onApprovePlan:c=>{(async()=>{try{await e.approvePlan(c,!0),y(`\u5DE5\u5355 #${c} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await h(!1,!0)}catch(T){y(`\u6279\u51C6\u5931\u8D25\uFF1A${T.message}`)}})()},onRetryTask:c=>{(async()=>{try{await e.retryTask(c),y(`\u5DE5\u5355 #${c} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await h(!1,!0)}catch(T){y(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${T.message}`)}})()},onStartTaskNow:c=>{(async()=>{try{await e.startTaskNow(c),y(`\u5DE5\u5355 #${c} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await h(!1,!0)}catch(T){y(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${T.message}`)}})()},onArchiveTask:(c,T)=>{(async()=>{try{let q=await e.archiveTask(c,T);y(q.message||(T?`\u5DE5\u5355 #${c} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`)),T&&s===c&&ye(),await h(!1,!0)}catch(q){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${q.message}`)}})()},onBulkArchiveDone:c=>{c.length&&(async()=>{y(`\u6B63\u5728\u5F52\u6863 ${c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let T=await e.archiveTasksBatch(c,!0);s!==null&&c.includes(s)&&ye(),y(T.message||`\u5DF2\u5F52\u6863 ${T.archivedTaskCount??c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await h(!1,!0)}catch(T){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${T.message}`)}})()},onToggleTreeNode:c=>{r.has(c)?r.delete(c):r.add(c),fe()},onSetTreeCollapsedAll:(c,T)=>{for(let q of c)T?r.add(q):r.delete(q);fe()},onToggleArchivedSection:()=>{a=!a,h(!1,!0)}}):(Nt(R),n?qs(R,n,t.snapshot.tags||[],{onSelectTask:c=>{Ae(c,!1)},includeArchived:l,onToggleIncludeArchived:()=>{l=!l,h(!1,!0)},rangePreset:k.timePreset!=="all"?k.timePreset==="custom"?"custom":k.timePreset:d,onChangeRangePreset:c=>{d=c,k.timePreset!=="all"&&(k.timePreset="all",X.value="all",Z.classList.add("hidden")),h(!1,!0)}}):(R.className="tree-page",R.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),bt(),xe.refresh(t),Se.refresh(t),_.refresh(t)}}function je(c,T){if(p.delete(c),p.set(c,T),p.size>40){let q=p.keys().next().value;q!==void 0&&p.delete(q)}}function Re(c){let T=t?.snapshot;if(!T)return null;let q=T.tasks||[],U=q.find(Te=>Te.id===c);if(!U)return null;let pe=new Map(q.map(Te=>[Te.id,Te])),ve=new Map((T.tags||[]).map(Te=>[Te.id,Te])),Qe=U.parentTaskId?pe.get(U.parentTaskId)??null:null,ot=q.filter(Te=>Te.parentTaskId===c),$t=q.filter(Te=>(Te.dependencyIds||[]).includes(c)),gt=(U.dependencyIds||[]).map(Te=>pe.get(Te)).filter(Te=>!!Te).map(Te=>({taskId:Te.id,title:Te.title,status:Te.status,mergedCommitHash:Te.mergedCommitHash??null})),et=(U.tagIds||[]).map(Te=>ve.get(Te)).filter(Te=>!!Te),wt=t?.testQueue,Pt=[...wt?.running||[],...wt?.queued||[],...wt?.recentCompleted||[]].find(Te=>Te.taskId===c)??null;return{detail:{task:U,parentTask:Qe,subtasks:ot,subtaskProgress:T.subtaskProgressByTaskId?.[String(c)]??null,tags:et,prerequisites:gt,dependents:$t,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:T.unreadMessageCounts?.[String(c)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(c),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(c),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(c),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(c),isStaleSession:(T.staleSessionTaskIds||[]).includes(c),sessionActivity:T.sessionActivities?.[String(c)]??null,latestTestRun:Pt}}function He(c){let T=new Map((t?.snapshot.tasks||[]).map(pe=>[pe.id,pe])),q=t?.mergeQueue?.active??null,U=t?.mergeQueue?.queued?.find(pe=>pe.taskId===c.detail.task.id);ts(c,e,{onRefresh:()=>h(!0,!0),onSelectTask:pe=>{Ae(pe,!1)},onEditTask:(pe,ve)=>{t&&ie.openEdit(t,pe,ve)},onCreateSubtask:pe=>{t&&ie.openCreate(t,pe)},onOpenDocument:pe=>{Ke.openDocument(pe)},onOpenTaskLogs:pe=>{ke.openLiveLogs(pe)},onOpenTestLogFile:pe=>{let ve=pe.startsWith("run-")?`${pe}.log`:`run-${pe}.log`;ke.openLogFile("test",ve)},onCloseDrawer:ye},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:T,activeMerge:q,mergeQueueEntry:U}),bt()}async function Ae(c,T){if(T){let U=document.getElementById("detailDrawer");if(!U||U.classList.contains("hidden"))return}let q=++g;if(s=c,!T){let U=p.get(c),pe=U??Re(c);if(pe&&(He(pe),!U)){let ve=document.getElementById("detailSlotEvents");ve&&(ve.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let U=await e.getTask(c);if(q!==g||s!==c)return;je(c,U),He(U)}catch(U){!T&&q===g&&s===c&&y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${U.message}`)}}async function h(c=!1,T=!1){if(!f){f=!0;try{let q=mn(k,a),U=await e.getSnapshot(q),pe=Ie(U),ve=T||!t||pe!==u;t=U,u=pe;let Qe=!1;if(i==="timeline"&&G(t)){let ot=k.timePreset==="all"?{...k,timePreset:d}:k,$t=mn(ot,l),gt=await e.getTimeline($t),et=JSON.stringify(gt);Qe=T||!n||et!==I,n=gt,I=et}ve||Qe?fe():Ve(),s!==null&&G(t)&&await Ae(s,!0)}catch(q){let U=q.message||String(q);t?c||y(`\u5237\u65B0\u5931\u8D25\uFF1A${U}`):J("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",U)}finally{f=!1}}}let we=(c,T,q,U="auto")=>{let pe=c.classList.contains("hidden");if(oe(c),!pe){c.classList.add("hidden");return}q&&q(),c.classList.remove("hidden"),hs(c,T,U)},ze={onSwitchRepo:async c=>{try{let T=await e.switchRepository(c);y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${T.repository.name}`),Me(),await h(!1,!0)}catch(T){y(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${T.message}`)}},onOpenManager:c=>{Le.open(t,c)}};$.onclick=c=>{c.stopPropagation(),we(E,$,()=>{t&&nn(E,t,ze)},"left")},v.onclick=c=>{if(c.stopPropagation(),!G(t)){Le.open(t,"repos");return}we(O,v,()=>{t&&hn(O,t,F)},"right")},C.onclick=c=>{c.stopPropagation(),we(W,C,()=>{t&&en(W,t,F)},"right")},H.onclick=c=>{c.stopPropagation(),we(M,H,void 0,"right")},V.onclick=c=>{c.stopPropagation(),we(S,V,void 0,"left")},window.addEventListener("resize",()=>oe()),document.addEventListener("click",c=>{let T=c.target;!E.contains(T)&&!O.contains(T)&&!W.contains(T)&&!M.contains(T)&&!S.contains(T)&&oe()}),re.onclick=()=>{h(!1,!0)},ue.onclick=()=>{oe(),G(t)&&ie.openCreate(t,null)},j.onclick=()=>{oe(),le()},document.getElementById("menuRepoMgrBtn").onclick=()=>{oe(),Le.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{oe(),de()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{oe(),$e()},document.getElementById("menuScheduleBtn").onclick=()=>{oe(),G(t)?_.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{oe(),G(t)?xe.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{oe(),G(t)?Se.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{oe(),ke.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(oe(),!G(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Pe("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ge("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let c=document.getElementById("confirmFastForwardBtn"),T=document.getElementById("fastForwardCleanUntracked").checked;c.disabled=!0,c.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(T).then(q=>(ge("fastForwardModal"),y(q.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),h(!1,!0))).catch(q=>{y(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${q.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{jt("detailDrawer","button")};let Fe=c=>{i!==c&&(i=c,fe(),c==="timeline"&&h(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Fe("board"),document.getElementById("viewTimelineBtn").onclick=()=>Fe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;F.onUpdateRuntime(c).then(()=>{y(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},X.onchange=()=>{k.timePreset=X.value,Z.classList.toggle("hidden",k.timePreset!=="custom"),h(!1,!0)},he.onchange=()=>{k.customFrom=he.value,h(!1,!0)},ee.onchange=()=>{k.customTo=ee.value,h(!1,!0)},A.onchange=()=>{k.filterTerminalOnly=A.checked,h(!1,!0)},Q.onchange=()=>{k.selectedTagId=Q.value?Number(Q.value):null,h(!1,!0)},m.onchange=()=>{k.includeChildTags=m.checked,h(!1,!0)},D.oninput=()=>{k.search=D.value,window.clearTimeout(x),x=window.setTimeout(()=>{h(!0,!0)},250)},se.onclick=()=>{k.timePreset="all",k.customFrom="",k.customTo="",k.filterTerminalOnly=!0,k.search="",k.selectedTagId=null,k.includeChildTags=!0,X.value="all",Z.classList.add("hidden"),he.value="",ee.value="",A.checked=!0,Q.value="",m.checked=!0,D.value="",h(!1,!0)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ge("attachModal"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await h(!1,!0)}catch(T){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("keydown",c=>{if(c.key==="Escape"){oe();return}if(Dn()!==null)return;let T=c.target?.tagName;T==="INPUT"||T==="TEXTAREA"||T==="SELECT"||c.ctrlKey||c.metaKey||c.altKey||(c.key==="/"?(c.preventDefault(),D.focus(),D.select()):c.key==="1"?Fe("board"):c.key==="2"&&Fe("timeline"))}),window.addEventListener("error",c=>{J("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let T=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");J("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(c=>{t=c,u=Ie(c),fe()},()=>{h(!0,!1)},c=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=c)}),t||await h(!1,!0)}catch(c){J("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function pt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function K(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var an=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return K(`/api/board${pt(t)}`)}listArchivedTasks(t){return K(`/api/tasks/archived${pt(t)}`)}getTask(t){return K(`/api/tasks/${t}`)}createTask(t){return K("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return K(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return K("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return K(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return K(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return K(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return K(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return K(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return K(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return K(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return K(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return K(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return K("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return K(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return K(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return K(`/api/analytics/timeline${pt(t)}`)}inspectCommits(t){return K(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return K(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return K(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),a=await i.text(),r=a?JSON.parse(a):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return K(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return K(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return K(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return K(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return K(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),a=document.createElement("a");a.href=`${i}?download=1`,a.download=s||n.split("/").pop()||"file",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}queryLogs(t={}){return K(`/api/logs${pt(t)}`)}listLogFiles(t="all"){return K(`/api/logs/files${pt({kind:t})}`)}readLogFileTail(t,n,s=400){return K(`/api/logs/files/content${pt({kind:t,file:n,tailLines:s})}`)}createTag(t){return K("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return K(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return K(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return K("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,i){return K("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return K(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,a){return K("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:a})})}listOrphanWorktrees(){return K("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return K("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return K("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return K("/api/performance-plans")}setPerformancePlanEnabled(t){return K("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return K("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return K("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return K("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return K("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return K(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return K(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return K(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return K(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return K(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return K("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return K("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return K(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return K(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return K("/api/repos")}addOrCreateRepository(t){return K("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return K(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return K(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return K(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return K("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return K(`/api/fs/browse${pt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return K("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}};Us(new an);})();
