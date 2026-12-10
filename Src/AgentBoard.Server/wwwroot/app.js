(()=>{var Js={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'};function Y(e,t=14,n=""){let s=Js[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Zs=1e3,Ys=10,jt=new Map,Oe=[],Mt=new Map,An=!1;function cn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Rn(){Oe.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Zs+t*Ys))})}function Xs(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Hn(){An||(An=!0,window.addEventListener("keydown",e=>{if(Oe.length===0)return;let t=Oe[Oe.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Oe.pop();return}if(e.key==="Escape"){if(jt.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),_t(t.id,"escape");return}if(e.key==="Tab"){let s=cn(n);if(s.length===0)return;let i=s[0],a=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?a:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),a.focus()):!e.shiftKey&&r===a&&(e.preventDefault(),i.focus())}},!0))}function Ee(e){Hn(),jt.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Mt.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Mt.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Mt.get(e.id)===!0;Mt.set(e.id,!1),s&&n.target===t&&_t(e.id,"backdrop")}))}function xe(e,t){Hn(),jt.has(e)||Ee({id:e});let n=document.getElementById(e);if(!n)return;let s=Oe.findIndex(r=>r.id===e),i=null;if(s>=0)i=Oe[s].openerEl,Oe.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Oe.push({id:e,openerEl:i}),Rn(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let a=document.activeElement;if(!a||!n.contains(a)){let r=n.querySelector("[autofocus]")||cn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ge(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Mt.delete(e);let n=Oe.findIndex(i=>i.id===e),s=null;if(n>=0&&(s=Oe[n].openerEl,Oe.splice(n,1)),Rn(),s&&s.isConnected&&Oe.length===0)s.focus();else if(Oe.length>0){let i=document.getElementById(Oe[Oe.length-1].id);i&&!i.contains(document.activeElement)&&cn(i)[0]?.focus()}}function _t(e,t="button"){let n=jt.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Xs(s),v(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||ge(e)):ge(e),!0)}function Dn(){for(let e=Oe.length-1;e>=0;e--){let t=Oe[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Ye(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(a=>a.isAvailable)?.name?.trim();if(s)return s;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var De={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ft={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},On={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function dt(e){return e?e.slice(0,10):""}function Le(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Vt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let a=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${r} ${s}:${i}`}function un(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${a}:${r}`}function Ne(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),a=n%60;return a>0?`${i}h ${a}m`:`${i}h`}function We(e){return e==null||!Number.isFinite(e)?"":Ne(Math.max(0,e)/1e3)}function zt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Ne(t)}`}var Fn=4500,ea=1e4;function ta(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function v(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??ta(e),i=t?.durationMs??(s?ea:Fn);n._duration=i;let a=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{a(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Fn)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,a()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${Y("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${Y("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${o(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${Y("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{a(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Je(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){v(e);return}navigator.clipboard.writeText(e).then(()=>v(`${t}\uFF1A${e}`)).catch(()=>v(e))}function tt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(l)||[];d.push(r),t.set(l,d)}for(let r of t.values())r.sort((l,d)=>l.sortOrder-d.sortOrder||l.id-d.id);let s=[],i=new Set,a=(r,l,d)=>{let g=t.get(r)||[];for(let h of g){if(i.has(h.id))continue;i.add(h.id);let y=d?`${d} / ${h.name}`:h.name;s.push({tag:h,depth:l,fullPath:y}),a(h.id,l+1,y)}};return a(null,0,""),s}function mn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,i=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let a=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(a-24*36e5).toISOString(),n.toUtc=new Date(a).toISOString()}else if(e.timePreset==="today"){let a=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=a.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let a=new Date(e.customTo);a.setHours(23,59,59,999),n.toUtc=a.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var St=null,Nn=!1;function Xe(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let i=document.getElementById("confirmModal"),a=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),g=document.getElementById("confirmModalCloseBtn");return!i||!a||!r||!l||!d||!g?Promise.resolve(!1):(St&&St(!1),Nn||(Nn=!0,Ee({id:"confirmModal",onClose:()=>{St?.(!1)}})),a.textContent=t,r.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(h=>{let y=!1,S=m=>{y||(y=!0,St=null,l.onclick=null,d.onclick=null,g.onclick=null,ge("confirmModal"),h(m))};St=S,l.onclick=()=>S(!0),d.onclick=()=>S(!1),g.onclick=()=>S(!1),xe("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function It(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function Wn(e,t){return t.priority-e.priority||e.id-t.id}function qn(e,t){if(e.length<=1)return{nodes:e.map(x=>({task:x,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(x.dependencyIds||[]).filter(w=>w!==x.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(x=>x.id)),s=new Map(e.map(x=>[x.id,x])),i=new Map,a=new Map,r=new Map,l=new Map,d=new Map;for(let x of e)i.set(x.id,[]),a.set(x.id,[]),r.set(x.id,[]),l.set(x.id,0),d.set(x.id,[]);let g=new Map,h=(x,w)=>{let $=g.get(x);if($)return $;if(w.has(x))return new Set;w.add(x);let M=new Set,b=t?.get(x);if(b)for(let B of b.dependencyIds||[])if(n.has(B))M.add(B);else for(let D of h(B,w))M.add(D);return w.delete(x),g.set(x,M),M},y=!1;for(let x of e){let w=new Set,$=i.get(x.id),M=a.get(x.id),b=r.get(x.id);for(let B of x.dependencyIds||[])if(B!==x.id){if(n.has(B))$.includes(B)||$.push(B),w.add(B);else if(b.includes(B)||b.push(B),t){let D=h(B,new Set);for(let z of D)z!==x.id&&!$.includes(z)&&!M.includes(z)&&(M.push(z),w.add(z))}}for(let B of w)y=!0,d.get(B).push(x.id),l.set(x.id,(l.get(x.id)||0)+1)}let S=new Map,m=[];for(let x of e)S.set(x.id,0),(l.get(x.id)||0)===0&&m.push(x);let E=()=>{m.sort((x,w)=>(S.get(x.id)||0)-(S.get(w.id)||0)||Wn(x,w))};E();let R=[];for(;m.length>0;){let x=m.shift();R.push(x.id);let w=S.get(x.id)||0,$=!1;for(let M of d.get(x.id)||[]){let b=Math.max(S.get(M)||0,w+1);S.set(M,b);let B=(l.get(M)||0)-1;l.set(M,B),B===0&&(m.push(s.get(M)),$=!0)}$&&E()}let P=new Set(R),k=R.reduce((x,w)=>Math.max(x,S.get(w)||0),0),F=e.filter(x=>!P.has(x.id)),u=F.length>0;u&&F.sort((x,w)=>(l.get(x.id)||0)-(l.get(w.id)||0)||Wn(x,w));let I=[];for(let x of R)I.push({task:s.get(x),waveIndex:S.get(x)||0,inSiblingDeps:i.get(x)||[],indirectSiblingDeps:a.get(x)||[],externalDeps:r.get(x)||[],inCycle:!1});let A=R.length>0?k+1:0;for(let x of F)I.push({task:x,waveIndex:A,inSiblingDeps:i.get(x.id)||[],indirectSiblingDeps:a.get(x.id)||[],externalDeps:r.get(x.id)||[],inCycle:!0});let L=I.length>0?Math.max(...I.map(x=>x.waveIndex))+1:0;return{nodes:I,waveCount:L,hasInternalDeps:y,hasCycle:u}}var na=25*1024*1024;function Et(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function _n(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Un(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=sa(e.type,t),a=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${a}_${s}${i}`,{type:e.type||"application/octet-stream"})}function sa(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function vt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(Un(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Un(s))}return t}function aa(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Bt(e,t,n){let s=[],i=n?.maxCount??50,a=n?.currentCount??0;for(let r of e){if(a>=i){v(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){v(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>na){v(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),a++}return s}function pn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(g=>g.isImage),i=e.filter(g=>!g.isImage),a=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(g=>{let h=t.getCachedAttachmentPreviewUrl(g),y=h?`src="${o(h)}"`:"";return`
            <div class="att-img-card" data-att-id="${o(g.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${o(g.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${o(g.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${o(g.id)}" ${y} alt="${o(g.fileName)}" loading="lazy" />
                ${h?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${o(g.fileName)} (${Et(g.sizeBytes)})">${o(g.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${o(g.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${o(g.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${a?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${o(g.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",d=i.length>0?`
      <div class="att-file-list">
        ${i.map(g=>`
          <div class="att-file-row" data-att-id="${o(g.id)}">
            <span class="att-file-icon">${_n(g)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${o(g.fileName)}">${o(g.fileName)}</span>
              <span class="att-size">${Et(g.sizeBytes)} \xB7 ${o(g.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${o(g.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${o(g.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${a?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${o(g.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${d}</div>`}function Qt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${o(n.id)}" ${s?`src="${o(s)}"`:""} alt="${o(n.fileName)}" />`:`<span class="att-pending-icon">${_n(n)}</span>`;return`
      <div class="att-pending-chip" title="${o(n.fileName)} (${Et(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${o(n.id)}">
          ${i}
          <span class="att-pending-name">${o(n.fileName)}</span>
          <span class="att-pending-size">${Et(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${o(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function oa(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let a=i.dataset.attImgId;if(!a)return;let r=s.get(a);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="\u9884\u89C8\u5931\u8D25")}))})}function yt(e,t,n,s){let i=new Map(t.map(a=>[a.id,a]));oa(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attPreview||"");l&&(l.isImage?Ct(l,n):n.downloadAttachment(l).catch(d=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attCopyPath||"");l&&Je(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(d=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(d=>v(`\u5220\u9664\u5931\u8D25\uFF1A${d.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(d=>v(`\u79FB\u9664\u5931\u8D25\uFF1A${d.message}`))}})}var jn=!1;function Ct(e,t,n){let s=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),a=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),g=document.getElementById("closeLightboxBtn");if(!s||!i||!a||!r)return;a.textContent=`${e.fileName} (${Et(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let h=n||t.getCachedAttachmentPreviewUrl(e);h?i.src=h:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(S=>{i.src=S}).catch(S=>{v(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${S.message}`)}));let y=()=>{ge("imageLightbox")};jn||(jn=!0,Ee({id:"imageLightbox",onClose:y})),g&&(g.onclick=y),l&&(l.onclick=()=>Je(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(S=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${S.message}`))}),xe("imageLightbox")}function it(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=aa(s.dataTransfer);i.length>0&&t(i)}}function Kt(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let a=e.length-n,r=a>0?Math.round(t*1e3/a)/10:0;return{totalCount:e.length,effectiveTotalCount:a,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function Gt(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,a=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),d=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",g=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${o(l)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${a}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${o(g)} (${n}%)</span>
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
        <span>\u5B50\u5355 ${o(g)} ${d}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${a}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Vn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function zn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Qn(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Kn(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,a=1/n*100,l=t.find(g=>g.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let g=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),h=Math.min(.95,Math.max(.08,g/l));return{pct:Math.min(97,Math.max(5,Math.round(i+a*h))),basePct:i,spanPct:a,currentStepEstMs:l}}let d=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:a,currentStepEstMs:l}}function Lt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ne(Math.max(0,(s-n)/1e3))}function ra(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${We(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${We(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${o(t.command)}">${s} ${o(t.shortLabel)}${o(i)}</span>`}).join("")}
    </div>
  `}function Jt(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),a=Array.from({length:s},(h,y)=>`<span class="merge-stage-seg ${y+1<i?"is-done":y+1===i?"is-active":""}"></span>`).join(""),r=Lt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${o(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${o(e.detailNote)}</div>`:"",g=n&&n.status==="Running"?At(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${o(e.stageLabel)}</strong> (${i}/${s})</span>
          <span class="test-progress-meta" data-live-since="${o(e.startedAtUtc)}" data-live-suffix="${o(l)}">${o(r)}${o(l)}</span>
        </div>
        <div class="merge-stage-segs">${a}</div>
        ${d}
      </div>
      ${g}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${We(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function At(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Qn(e);if(e.status==="Running"){let a=Kn(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",h=e.plannedSteps?.find(P=>P.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,y=e.startedAtUtc||"",S=e.estimatedTotalMs||0,m=Lt(y),E=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",R=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${o(`${i} ${d}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||h}`)}">
        <div class="test-progress-head">
          <span>${o(i)} \xB7 <strong>${o(h)}</strong> (${o(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${o(y)}"
            data-live-est-ms="${S>0?S:""}">${o(m)}${o(E)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${R}"
            style="width:${a.pct}%;"
            data-live-bar-since="${o(e.currentStepStartedAtUtc||y)}"
            data-live-bar-est-ms="${a.currentStepEstMs}"
            data-live-bar-base-pct="${a.basePct.toFixed(1)}"
            data-live-bar-span-pct="${a.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?ra(e.plannedSteps):""}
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
    `:""}function Gn(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(l,d)=>`<span class="merge-stage-seg ${d+1<s?"is-done":d+1===s?"is-active":""}"></span>`).join(""),a=Lt(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"";return`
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
  `}function Jn(e){if(!e)return"";let t=Qn(e),n=Kn(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,a=Lt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,g=d?`
      <div class="test-step-list">
        ${d.map(y=>{let S=y.status==="Succeeded"?"is-pass":y.status==="Running"?"is-run":y.status==="Failed"?"is-fail":"is-pending",m=y.status==="Succeeded"?"\u2713":y.status==="Running"?"\u27F3":y.status==="Failed"?"\u2715":"\u25CB",E="";if(y.actualDurationMs)E=`${(y.actualDurationMs/1e3).toFixed(1)}s${y.exitCode!==null&&y.exitCode!==void 0&&y.exitCode!==0?` \xB7 exit=${y.exitCode}`:""}`;else if(y.status==="Running"){let R=y.estimatedDurationMs?` / \u9884\u8BA1 ~${We(y.estimatedDurationMs)}`:"";E=`<span data-live-since="${o(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${o(R)}">\u8FDB\u884C\u4E2D${o(R)}</span>`}else y.estimatedDurationMs?E=`\u9884\u8BA1 ~${We(y.estimatedDurationMs)}`:E=y.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${S}" title="${o(y.command)}">
              <span>${m} [${y.index}] <strong>${o(y.shortLabel)}</strong> <span class="text-faint mono">${o(y.command)}</span></span>
              <span class="test-progress-meta">${E}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((y,S)=>`
            <div class="test-step-item ${y.succeeded?"is-pass":"is-fail"}">
              <span>${y.succeeded?"\u2713":"\u2715"} [${S+1}] ${o(y.command)}</span>
              <span class="test-progress-meta">exit=${y.exitCode} \xB7 ${(y.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",h=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${We(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${o(t)}\u8FDB\u5EA6\uFF08${o(r)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${o(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${o(e.runId)}${a?` \xB7 ${o(a)}`:""}${o(h)}</span>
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
        ${g}
      </div>
    </div>
  `}var Ht=null,Yn=new Map,Zt=new Set,Rt=new Map,nt=0;function Xn(){Ht=null,nt=0}function es(){if(Ht===null)return!1;if(nt>0)return!0;let e=Rt.get(Ht);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ts(e,t,n,s){let{detail:i,sessionOpenHint:a}=e,r=i.task,l=document.getElementById("detailBody"),d=document.getElementById("detailId");d.textContent=`#${r.id}`,d.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,d.onclick=()=>Je(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let g=document.getElementById("detailStatus");if(g.textContent=De[r.status]||r.status,g.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(Ht===r.id&&!!l.querySelector("#detailSlotTop"))){Ht=r.id,l.innerHTML=`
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
    `;let R=Yn.get(r.id);if(R){let P=document.getElementById("commitInspectArea");P&&(P.innerHTML=ss(R))}la(r.id,t,n)}let y=l.scrollTop,S=document.getElementById("detailMsgList"),m=S.scrollTop;ns(e,t,n,s,a),l.scrollTop=y,S.scrollTop=m,document.getElementById("detailDrawer").classList.contains("hidden")&&xe("detailDrawer")}function ns(e,t,n,s,i){let{detail:a,liveSessionState:r,waiterConnected:l,collabWaiterConnected:d,mergeWaiterConnected:g,pendingMergeRetry:h,isStaleSession:y,sessionActivity:S}=e,m=a.task,E=[];if(["Done","Cancelled"].includes(m.status)||E.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),m.status==="Draft"&&E.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),m.status==="Queued"){let f=(a.prerequisites||[]).filter(Fe=>Fe.status!=="Done"&&Fe.status!=="Cancelled"),we=f.length>0,Ve=we?`\u524D\u7F6E\u4F9D\u8D56 ${f.map(Fe=>`#${Fe.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";E.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${we?"disabled":""} title="${o(Ve)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}m.status==="Waiting"&&E.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&E.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),m.status==="PlanReady"&&E.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&E.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&E.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let R=m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,P=r==="NotFound";m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(y||R||P)&&E.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(m.status==="Failed"||m.status==="Cancelled")&&E.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),E.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let F=(a.subtasks?.length||0)>0;m.isArchived?(E.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),F&&E.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):(E.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),F&&E.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let u=[];m.isArchived&&u.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Le(m.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),h&&u.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let I=s.schedules.filter(f=>f.hasOverlapWarning&&f.lastTaskId===m.id);for(let f of I)u.push(`<div class="banner banner-err">\u26A0 ${o(f.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${f.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);R?u.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):P?u.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):y&&u.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),a.unreadMessageCount>0&&!d&&u.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let A=s.activeMerge&&s.activeMerge.taskId===m.id?s.activeMerge:null,L=m.status==="MergeQueued"||A?Gn(A,s.mergeQueueEntry):"",x=Jn(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${E.join("")}</div>
    ${u.join("")}
    ${L}
    ${x}
  `;let w=a.tags?.length?a.tags.map(f=>`<span class="tag tag-custom" style="border-color:${o(f.color)};color:${o(f.color)};">${o(f.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',$=a.parentTask?`<button type="button" class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${o(De[a.parentTask.status]||a.parentTask.status)}] ${o(a.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',M=m.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(f=>`#${f}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${o(m.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${o(zt(m.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${m.waitReason?`<br/>\u539F\u56E0\uFF1A${o(m.waitReason)}`:""}
      </div>
    `:"",b=m.scheduledTaskId?s.schedules.find(f=>f.id===m.scheduledTaskId):null,B=m.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${o(b?`${b.name} (#${b.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${o(m.scheduledIssueKey)}</span>`:""}
        ${ua(b)}
      </div>
    `:"",D=m.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${g?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",z=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),ie=z.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${z.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${z.map(f=>`<code>${o(f)}</code>`).join("\u3001")}</div>`:"",ue=ia(a.stageSpans||[]),W=a.attachments||[],X=a.workspaceFiles||[],Z=a.storageDirPath||"",ee=!["Done","Cancelled"].includes(m.status)&&!m.isArchived,H=m.walkthroughDocPath?X.find(f=>f.relativePath.toLowerCase()===m.walkthroughDocPath.toLowerCase()):X.find(f=>f.role==="walkthrough"),Q=m.planDocPath?X.find(f=>f.relativePath.toLowerCase()===m.planDocPath.toLowerCase()):X.find(f=>f.role==="plan"),p=m.requireWalkthrough||H?`
      <div class="section">
        <div class="wt-banner-card ${H?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${H?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${H?`${o(H.relativePath)} \xB7 ${(H.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${o(Le(H.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${H?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${ee?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${H?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",N=X.filter(f=>!f.isImage),te=N.length>0?`
      <div class="ws-file-list">
        ${N.map(f=>{let we=f.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':f.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':f.isMarkdown?'<span class="tag">MD</span>':f.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',Ve=f.sizeBytes<1024?`${f.sizeBytes} B`:`${(f.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${o(f.relativePath)}" data-ws-istext="${f.isText?"1":"0"}" title="${o(f.storagePath)}">
                ${we}
                <span class="ws-file-path">${o(f.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ve}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${f.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${o(f.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${f.isText&&ee?`<button type="button" class="btn btn-xs" data-ws-edit="${o(f.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${o(f.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${ee?`<button type="button" class="btn btn-xs" data-ws-delete="${o(f.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",se=W.filter(f=>f.isImage),C=X.filter(f=>f.isImage&&!se.some(we=>we.id===f.attachmentId)),_=W.filter(f=>!f.isImage&&!X.some(we=>we.attachmentId===f.id)),V=[...se,..._],ce=V.length>0?pn(V,t,{canDelete:ee}):"",oe=C.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${C.map(f=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${o(f.relativePath)}" title="${o(f.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${o(f.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(f.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${o(f.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${o(f.relativePath)}">\u2B07</button>
              ${ee?`<button type="button" class="btn btn-xs" data-ws-delete="${o(f.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Me=Math.max(X.length,W.length),Ce=Me===0?`<div class="text-muted" style="font-size:12px;">${ee?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",ye=m.contextRefs||[],le=m.excludedScopes||[],Pe=m.changedFiles||[],Se=a.parentContext,ke=!!Se?.sharedContextDocRelativePath||ye.length>0||le.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Se?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Se.parentTaskId}/${o(Se.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Se?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Se.parentTaskId} / ${o(Se.sharedContextDocRelativePath)}${Se.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Se.sharedContextTotalBytes/1024).toFixed(1)} KB${Se.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${ye.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${ye.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(f=>o(f)).join(`
`)}</div>`:""}
          ${le.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${le.map(f=>`<span class="tag">${o(f)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",j=Pe.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${Pe.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Pe.map(f=>o(f)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${p}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${o(m.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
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
      ${Ce}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${w}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${$}</div>
        ${B}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${m.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":m.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${m.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${m.priority} \xB7 ${m.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${o(m.adapterName)} / <strong>${o(m.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${o(m.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${m.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${D}
        ${M}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${o(m.sessionTitle||"-")}${r?` [${o(r)}]`:""}${ca(S)}<br/>
          ${S?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${o(Le(S.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${o(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${ie}
        </div>
        <div class="kv-k">\u5206\u652F / \u76EE\u5F55</div><div class="mono">${o(m.branchName||"-")}<br/>${o(m.worktreePath||"-")}</div>
        <div class="kv-k">\u5408\u5165 / \u4EA4\u4ED8</div>
        <div class="mono">
          ${m.mergedCommitHash?`\u4E3B\u5E72\uFF1A${o(m.mergedCommitHash)}`:m.deliveredBranchHash?`\u5206\u652F\uFF1A${o(m.deliveredBranchHash)}`:"-"}
        </div>
        ${m.planSummary?`<div class="kv-k">\u65B9\u6848\u6458\u8981</div><div class="desc-box">${o(m.planSummary)}${m.planDocPath?`
${o(m.planDocPath)}`:""}</div>`:""}
        ${m.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${o(m.walkthroughDocPath)}</div>`:""}
        ${m.completionSummary?`<div class="kv-k">\u4EA4\u4ED8\u6458\u8981</div><div class="desc-box">${o(m.completionSummary)}</div>`:""}
        ${j}
        ${m.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${o(m.lastError)}</div>`:""}
      </div>
    </div>
    ${ue}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(a.messages||[]).some(f=>!f.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let O=document.getElementById("detailMsgList"),ae=[];O.innerHTML=(a.messages||[]).length>0?a.messages.map(f=>{let we=f.senderRole==="User"?"\u7528\u6237":f.fromTaskId?`\u5DE5\u5355 #${f.fromTaskId}`:f.senderRole,Ve=f.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':f.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',Fe=f.attachments||[];Fe.length>0&&ae.push(...Fe);let c=Fe.length>0?`<div class="msg-attachments">${pn(Fe,t,{canDelete:!1,compact:!0})}</div>`:"",T=f.content?`<div class="msg-body">${o(f.content)}</div>`:Fe.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${f.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${o(we)}</strong> \xB7 <span class="tag">${o(On[f.kind]||f.kind)}</span> ${Ve}</span>
              <span class="text-muted">${Le(f.createdAtUtc)}</span>
            </div>
            ${T}
            ${c}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',ae.length>0&&yt(O,ae,t);let de=new Map(s.allTasksById);for(let f of a.subtasks||[])de.set(f.id,f);let $e=(a.subtasks||[]).filter(f=>!f.isArchived),re=(a.subtasks||[]).filter(f=>f.isArchived),Ie=a.subtaskProgress||Kt(a.subtasks||[]),J=Gt(Ie,"detail"),K=f=>{if(f.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let we=qn(f,de),Ve=we.hasInternalDeps&&we.waveCount>1,Fe=new Map;for(let q of we.nodes)Fe.set(q.waveIndex,(Fe.get(q.waveIndex)||0)+1);let c=-1,T=[];we.hasCycle&&T.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let q of we.nodes){if(Ve&&q.waveIndex!==c){c=q.waveIndex;let ve=Fe.get(q.waveIndex)||1,Qe=q.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${q.waveIndex+1} \u6279${ve>1?` \xB7 \u53EF\u5E76\u884C \xD7${ve}`:""}`;T.push(`<div class="wave-group-head"><span class="wave-pill">${o(Qe)}</span></div>`)}let U=q.task,pe=[...q.inSiblingDeps.map(ve=>Zn(ve,de,!1)),...q.externalDeps.map(ve=>Zn(ve,de,!0))].join("");T.push(`
        <div class="subtask-row" data-jump-task="${U.id}">
          <span class="task-key task-key-sm">#${U.id}</span>
          <span class="status-badge st-${o(U.status)}">${o(De[U.status]||U.status)}</span>
          <span style="flex:1;min-width:120px;">${o(U.title)}</span>
          ${pe}
          ${U.mergedCommitHash?`<span class="tag tag-hash">${o(dt(U.mergedCommitHash))}</span>`:""}
          ${!U.mergedCommitHash&&U.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${o(dt(U.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return T.join("")},ze=Zt.has(m.id),me=re.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${re.length})</span>
        <span>${ze?"\u25BE":"\u25B8"}</span>
      </button>
      ${ze?`<div class="stack-sm">${K(re)}</div>`:""}
    `:"",fe=a.prerequisites.length?a.prerequisites.map(f=>`
        <div class="subtask-row" data-jump-task="${f.taskId}">
          <span class="task-key task-key-sm">#${f.taskId}</span>
          <span class="status-badge st-${o(f.status)}">${o(De[f.status]||f.status)}</span>
          <span>${o(f.title)}</span>
          ${f.mergedCommitHash?`<span class="tag tag-hash">${o(dt(f.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',_e=a.dependents.length?a.dependents.map(f=>`<button type="button" class="link-chip" data-jump-task="${f.id}">#${f.id} ${o(f.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${$e.length}${re.length>0?` \xB7 \u5DF2\u5F52\u6863 ${re.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${J}
      <div class="stack-sm">${K($e)}</div>
      ${me}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${fe}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${_e}</div>
    </div>
  `;let Re=m.status!=="Done"&&m.status!=="Cancelled",He=document.getElementById("detailSlotCancel");Re&&!He.querySelector("#actCancel")?He.innerHTML=`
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
    `:Re||(He.innerHTML="");let Ae=a.events.slice().reverse().map(f=>`
    <div class="event-item">
      <div class="event-time">${Le(f.createdAtUtc)} \xB7 ${o(f.kind)}</div>
      <div>${o(f.message)}</div>
      ${f.detail?`<pre class="event-detail">${o(f.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${Ae}</div>
    </div>
  `,da(m,i,t,n,e,s)}function Zn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",a=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${a}" data-dep-jump="${s.id}" title="${o(`#${s.id} [${De[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function ia(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let d=l/s*100,g=ft[r.status]||"#64748b",h=`${De[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Ne(l)}`;return`<div style="width:${d.toFixed(2)}%;background:${g};height:100%;" title="${o(h)}"></div>`}).join(""),a=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ft[r.status]||"#64748b"};margin-right:5px;"></i>${o(De[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Le(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Le(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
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
          <span class="text-muted">${o(s.author)} \xB7 ${Le(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${o(e.branchName||"-")} vs ${o(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${o(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${o(e.diffStat)}</pre>`:""}
  `}function la(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let R=document.getElementById("commitInspectArea");R.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let P=await t.inspectCommits(e);Yn.set(e,P),R.innerHTML=ss(P)}catch(P){R.innerHTML=`<div class="banner banner-err">${o(P.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),a=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),g=document.getElementById("msgAddFileBtn"),h=document.getElementById("msgAttImageInput"),y=document.getElementById("msgAttFileInput"),S=()=>Rt.get(e)||[],m=()=>{if(!r)return;let R=S();r.classList.toggle("hidden",R.length===0&&nt===0);let P=nt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${nt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Qt(R,t)+P,yt(r,R,t,{onRemovePending:async k=>{let F=S().filter(u=>u.id!==k.id);Rt.set(e,F),m(),await t.deleteAttachment(k.id).catch(()=>{})}})},E=async R=>{if(R.length!==0){nt+=R.length,m();try{let P=S(),k=await Bt(R,t,{maxCount:10,currentCount:P.length});k.length>0&&(Rt.set(e,[...P,...k]),v(`\u5DF2\u9644\u52A0 ${k.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(P){v(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${P.message}`)}finally{nt=Math.max(0,nt-R.length),m()}}};m(),d&&h&&(d.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let R=h.files?Array.from(h.files):[];R.length>0&&E(R)}),g&&y&&(g.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let R=y.files?Array.from(y.files):[];R.length>0&&E(R)}),a&&it(a,R=>{E(R)}),l&&l.addEventListener("paste",R=>{let P=vt(R.clipboardData);P.length>0&&(R.preventDefault(),E(P))}),i&&(i.onsubmit=R=>{R.preventDefault(),(async()=>{try{if(nt>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let P=document.getElementById("msgKind").value,k=document.getElementById("msgContent"),F=k.value.trim(),u=S();if(!F&&u.length===0){v("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,F,P,u.map(I=>I.id)),k.value="",Rt.delete(e),m(),v(u.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${u.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(P){v(`\u53D1\u9001\u5931\u8D25\uFF1A${P.message}`)}})()})}function da(e,t,n,s,i,a){let r=(b,B)=>{let D=document.getElementById(b);D&&(D.onclick=()=>{B().catch(z=>v(z.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),g=document.getElementById("detailTaskAttGallery"),h=i.detail.attachments||[];g&&h.length>0&&yt(g,h,n,{onDelete:async b=>{await n.deleteAttachment(b.id),v(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${b.fileName}`),await s.onRefresh()}});let S=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,m=i.detail.workspaceFiles||[],E=e.walkthroughDocPath?m.find(b=>b.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):m.find(b=>b.role==="walkthrough"),R=e.planDocPath?m.find(b=>b.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):m.find(b=>b.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(b=>{b.onclick=()=>{let B=b.dataset.openTestLog;B&&s.onOpenTestLogFile(B)}});let P=document.getElementById("detailOpenTaskLogsBtn");P&&(P.onclick=()=>s.onOpenTaskLogs(e.id));let k=document.getElementById("detailCopyStorageDirBtn");k&&i.detail.storageDirPath&&(k.onclick=()=>Je(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let F=document.getElementById("detailReadWalkthroughBtn");F&&E&&(F.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E.relativePath,mode:"preview",readOnly:!S,onSaved:s.onRefresh}));let u=document.getElementById("detailEditWalkthroughBtn");u&&(u.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let I=document.getElementById("detailReadPlanBtn");I&&R&&(I.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!S,onSaved:s.onRefresh}));let A=document.getElementById("detailReadParentContextBtn"),L=i.detail.parentContext;A&&L?.sharedContextDocRelativePath&&(A.onclick=()=>s.onOpenDocument({taskId:L.parentTaskId,taskTitle:L.parentTitle,relativePath:L.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let x=document.getElementById("detailNewDocBtn");if(x&&(x.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsOpen||"",D=b.dataset.wsIstext==="1";B&&(D?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B,mode:"preview",readOnly:!S,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,B).catch(z=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${z.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsPreview||"";B&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B,mode:"preview",readOnly:!S,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsEdit||"";B&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsOpenImg||"",D=m.find(z=>z.relativePath===B);!B||!D||n.getTaskFileUrl(e.id,B,D.mimeType).then(z=>{let ie={id:D.attachmentId||`file:${e.id}:${B}`,taskId:e.id,ownerKind:"Task",fileName:D.fileName,mimeType:D.mimeType,sizeBytes:D.sizeBytes,isImage:!0,storagePath:D.storagePath,relativePath:D.relativePath,createdAtUtc:D.updatedAtUtc,downloadUrl:z};Ct(ie,n,z)}).catch(z=>v(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${z.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsDownload||"";B&&n.downloadTaskFile(e.id,B).catch(D=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${D.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(b=>{b.onclick=()=>{let B=b.dataset.wsDelete||"";B&&n.deleteTaskFile(e.id,B).then(()=>(v(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${B}`),s.onRefresh())).catch(D=>v(`\u5220\u9664\u5931\u8D25\uFF1A${D.message}`))}})),S&&d){let b=async ue=>{if(ue.length!==0)try{let W=await Bt(ue,n,{taskId:e.id,maxCount:50,currentCount:h.length});W.length>0&&(v(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${W.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(W){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${W.message}`)}};it(d,ue=>{b(ue)});let B=document.getElementById("detailAddImgBtn"),D=document.getElementById("detailAddFileBtn"),z=document.getElementById("detailAttImgInput"),ie=document.getElementById("detailAttFileInput");B&&z&&(B.onclick=()=>{z.value="",z.click()},z.onchange=()=>{let ue=z.files?Array.from(z.files):[];ue.length>0&&b(ue)}),D&&ie&&(D.onclick=()=>{ie.value="",ie.click()},ie.onchange=()=>{let ue=ie.files?Array.from(ie.files):[];ue.length>0&&b(ue)})}let w=document.getElementById("actCreateSub");w&&(w.onclick=()=>s.onCreateSubtask(e.id));let $=document.getElementById("copySessionBtn");$&&($.onclick=()=>Je(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let M=document.getElementById("toggleArchivedSubsBtn");M&&(M.onclick=()=>{Zt.has(e.id)?Zt.delete(e.id):Zt.add(e.id),ns(i,n,s,a,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(b=>{b.onclick=()=>s.onSelectTask(Number(b.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(b=>{b.onclick=B=>{B.stopPropagation(),s.onSelectTask(Number(b.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),v(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),v(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let b=await n.archiveTask(e.id,!0,!1);v(b.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let b=await n.archiveTask(e.id,!0,!0);v(b.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let b=await n.archiveTask(e.id,!1,!1);v(b.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let b=await n.archiveTask(e.id,!1,!0);v(b.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let b=document.getElementById("cancelPolicy").value,B=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,b,B),v(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),v("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function ca(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${o(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function ua(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=It(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Le(e.lastPrecheckAtUtc)}`:"",a=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${o(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function as(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let a=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of a)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function os(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function ct(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(a,r)=>{let l=n.length;return n.push(`<code>${o(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let g=i.length,h=as(t,l),y=o(r||""),S=d?` title="${o(d)}"`:"";return h?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${o(h)}" alt="${y}"${S} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):os(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${o(l)}" alt="${y}"${S} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${y||o(l)}]</span>`),`\0MEDIA${g}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let g=i.length,h=o(r),y=d?` title="${o(d)}"`:"",S=as(t,l);return S?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${o(S)}"${y}>${h}</a>`):os(l)?i.push(`<a href="${o(l)}" target="_blank" rel="noopener noreferrer"${y}>${h}</a>`):l.startsWith("#")?i.push(`<a href="${o(l)}"${y}>${h}</a>`):i.push(`<span class="md-file-ref"${y}>${h} <span class="text-faint mono">(${o(l)})</span></span>`),`\0MEDIA${g}\0`}),s=o(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(a,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(a,r)=>n[Number(r)]||""),s}function gn(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function rs(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=gn(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Yt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],a=0;for(;a<s.length;){let r=s[a];if(!r.trim()){a++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let h=l[1],y=l[2]||"",S=[];for(a++;a<s.length&&!new RegExp(`^\\s*${h[0]}{${h.length},}\\s*$`).test(s[a]);)S.push(s[a]),a++;a<s.length&&a++;let m=y?`<div class="md-code-head"><span>${o(y)}</span></div>`:"";i.push(`<div class="md-code-block">${m}<pre><code>${o(S.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let h=d[1].length;i.push(`<h${h}>${ct(d[2],n)}</h${h}>`),a++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),a++;continue}if(/^\s*>\s?/.test(r)){let h=[];for(;a<s.length&&/^\s*>\s?/.test(s[a]);)h.push(s[a].replace(/^\s*>\s?/,"")),a++;let y=h[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(y){let S=y[1].toUpperCase(),m={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},E=[y[2],...h.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${S.toLowerCase()}"><div class="md-alert-title">${m[S]||S}</div><div class="md-alert-body">${Yt(E,t)}</div></div>`)}else i.push(`<blockquote>${Yt(h.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&a+1<s.length&&rs(s[a+1])){let h=gn(r);a+=2;let y=[];for(;a<s.length&&s[a].trim()&&s[a].includes("|");)y.push(gn(s[a])),a++;let S=h.map(E=>`<th>${ct(E,n)}</th>`).join(""),m=y.map(E=>`<tr>${h.map((R,P)=>`<td>${ct(E[P]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${S}</tr></thead><tbody>${m}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let h=[];for(;a<s.length&&/^\s*[-*+]\s+/.test(s[a]);){let y=s[a].replace(/^\s*[-*+]\s+/,""),S=y.match(/^\[( |x|X)\]\s+(.*)$/);if(S){let m=S[1].toLowerCase()==="x";h.push(`<li class="md-task-item"><input type="checkbox" disabled ${m?"checked":""} /> <span>${ct(S[2],n)}</span></li>`)}else h.push(`<li>${ct(y,n)}</li>`);a++}i.push(`<ul>${h.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let h=[];for(;a<s.length&&/^\s*\d+\.\s+/.test(s[a]);){let y=s[a].replace(/^\s*\d+\.\s+/,"");h.push(`<li>${ct(y,n)}</li>`),a++}i.push(`<ol>${h.join("")}</ol>`);continue}let g=[];for(;a<s.length&&s[a].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[a])&&!/^#{1,6}\s+/.test(s[a])&&!/^\s*>\s?/.test(s[a])&&!/^\s*[-*+]\s+/.test(s[a])&&!/^\s*\d+\.\s+/.test(s[a])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[a])&&!(s[a].includes("|")&&a+1<s.length&&rs(s[a+1]));)g.push(s[a]),a++;i.push(`<p>${g.map(h=>ct(h,n)).join("<br/>")}</p>`)}return i.join(`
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
`;function ls(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),a=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),g=document.getElementById("docInsertImgBtn"),h=document.getElementById("docInsertImgInput"),y=document.getElementById("docMarkPlanCb"),S=document.getElementById("docMarkWtCb"),m=document.getElementById("docRoleFlagsWrap"),E=document.getElementById("docPreviewPane"),R=document.getElementById("docEditorPane"),P=document.getElementById("docEditorTextarea"),k=document.getElementById("docSaveBtn"),F=document.getElementById("docCopyPathBtn"),u=document.getElementById("docDownloadBtn"),I=document.getElementById("closeDocViewerBtn"),A=0,L="",x=null,w="preview",$=!1,M=!1,b="",B="",D,z=()=>t.classList.contains("hidden")||$||w!=="edit"?!1:P.value!==B||i.value.trim()!==b,ie=async(p,N)=>{if(a)try{let se=((await e.listTaskFiles(p)).files||[]).filter(C=>C.isText||C.isMarkdown);if(a.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...se.map(C=>`<option value="${o(C.relativePath)}">${o(C.relativePath)}</option>`)].join(""),N&&se.some(C=>C.relativePath.toLowerCase()===N.toLowerCase())){let C=se.find(_=>_.relativePath.toLowerCase()===N.toLowerCase());a.value=C?.relativePath||""}else a.value=""}catch{a.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},ue=(p,N)=>{p.querySelectorAll("img[data-md-rel-img]").forEach(te=>{let se=te.dataset.mdRelImg||"";se&&e.getTaskFileUrl(N,se).then(C=>{te.src=C,te.style.cursor="zoom-in",te.onclick=()=>{let _={id:`file:${N}:${se}`,ownerKind:"Task",fileName:se.split("/").pop()||se,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:se,createdAtUtc:"",downloadUrl:C};Ct(_,e,C)}}).catch(()=>{te.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${se}]`})}),p.querySelectorAll("a[data-md-rel-link]").forEach(te=>{te.onclick=se=>{se.preventDefault();let C=te.dataset.mdRelLink||"";if(!C)return;let _=C.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(_)?H({taskId:N,taskTitle:L,relativePath:C,mode:"preview",readOnly:$,onSaved:D}):e.downloadTaskFile(N,C).catch(ce=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${ce.message}`))}})},W=()=>{let p=(i.value||x?.relativePath||"").trim(),N=P.value;!p||/\.(md|markdown)$/i.test(p)?(E.innerHTML=N.trim()?`<article class="md-body">${Yt(N,{currentRelativePath:p})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',ue(E,A)):E.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${o(p)}</span></div><pre><code>${o(N)}</code></pre></div>`},X=()=>{let p=!$;l.classList.toggle("hidden",!p),k.classList.toggle("hidden",!p||w!=="edit"),d.classList.toggle("hidden",!p||w!=="edit"),g.classList.toggle("hidden",!p||w!=="edit"),m.classList.toggle("hidden",!p||w!=="edit"),r.classList.toggle("active",w==="preview"),l.classList.toggle("active",w==="edit"),i.readOnly=!p||!M&&w==="preview",w==="preview"?(E.classList.remove("hidden"),R.classList.add("hidden"),W()):(E.classList.add("hidden"),R.classList.remove("hidden"),P.focus())},Z=p=>{let N=P.selectionStart??P.value.length,te=P.selectionEnd??P.value.length,se=P.value.slice(0,N),C=P.value.slice(te);P.value=`${se}${p}${C}`;let _=N+p.length;P.selectionStart=_,P.selectionEnd=_,P.focus()},he=async p=>{if(!A||$||p.length===0)return;let N=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let te of p)try{let se=(te.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),C=N?`${N}/assets/${se}`:`assets/${se}`,_=await e.uploadAttachment(te,{taskId:A,relativePath:C,overwrite:!0}),V=_.relativePath||C,ce=N&&V.startsWith(`${N}/`)?`./${V.slice(N.length+1)}`:`./${V}`,oe=_.isImage?`
![${_.fileName}](${ce})
`:`
[${_.fileName}](${ce})
`;Z(oe),v(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${V}`)}catch(se){v(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${se.message}`)}},ee=async()=>{let p=i.value.trim();if(!p){v("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}k.disabled=!0;try{let N=await e.writeTaskTextFile(A,p,{content:P.value,markAsPlan:y.checked,markAsWalkthrough:S.checked});x=N.file,M=!1,i.value=N.file.relativePath,b=N.file.relativePath,B=P.value,s.textContent=N.file.storagePath,v(`\u5DF2\u4FDD\u5B58 ${N.file.relativePath}`),ie(A,N.file.relativePath),D&&await D(),w="preview",X()}catch(N){v(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${N.message}`)}finally{k.disabled=!1}},H=async p=>{if(A=p.taskId,L=p.taskTitle,$=!!p.readOnly,D=p.onSaved,x=null,n.textContent=`\u5DE5\u5355 #${p.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${p.taskTitle}`,y.checked=!!p.defaultMarkAsPlan,S.checked=!!p.defaultMarkAsWalkthrough,ie(p.taskId,p.relativePath),p.relativePath){i.value=p.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",E.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',xe("docViewerModal");try{let N=await e.readTaskTextFile(p.taskId,p.relativePath);x=N.file,M=!1,i.value=N.file.relativePath,s.textContent=N.file.storagePath,P.value=N.content,b=N.file.relativePath,B=N.content,y.checked=p.defaultMarkAsPlan||N.file.role==="plan",S.checked=p.defaultMarkAsWalkthrough||N.file.role==="walkthrough",w=$?"preview":p.mode||"preview"}catch(N){!$&&p.mode==="edit"?(M=!0,P.value=p.initialTemplate==="walkthrough"?Xt:p.initialTemplate==="plan"?is:"",b=i.value.trim(),B=P.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",w="edit"):(E.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${o(N.message)}</div>`,w="preview")}}else M=!0,i.value=p.initialTemplate==="walkthrough"?"walkthrough.md":p.initialTemplate==="plan"?"plan.md":"docs/notes.md",P.value=p.initialTemplate==="walkthrough"?Xt:p.initialTemplate==="plan"?is:`# \u6587\u6863\u6807\u9898

`,b=i.value.trim(),B=P.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",w=$?"preview":"edit",xe("docViewerModal");X()},Q=()=>{ge("docViewerModal")};return Ee({id:"docViewerModal",onClose:Q,hasUnsavedChanges:z,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),a&&(a.onchange=()=>{let p=a.value;if(!(!p||!A)){if(z()){v("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),a.value=x?.relativePath||"";return}H({taskId:A,taskTitle:L,relativePath:p,mode:"preview",readOnly:$,onSaved:D})}}),r.onclick=()=>{w="preview",X()},l.onclick=()=>{$||(w="edit",X())},d.onclick=()=>{P.value.trim()&&!P.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?Z(`

${Xt}`):P.value.trim()||(P.value=Xt),S.checked=!0,i.value.trim()||(i.value="walkthrough.md")},g.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let p=h.files?Array.from(h.files):[];p.length>0&&he(p)},it(P,p=>{he(p)}),P.addEventListener("paste",p=>{let N=vt(p.clipboardData);N.length>0&&(p.preventDefault(),he(N))}),P.addEventListener("keydown",p=>{(p.ctrlKey||p.metaKey)&&p.key.toLowerCase()==="s"&&(p.preventDefault(),!$&&w==="edit"&&ee())}),k.onclick=()=>{ee()},F.onclick=()=>{let p=x?.storagePath||i.value.trim();p&&Je(p,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},u.onclick=()=>{let p=x?.relativePath||i.value.trim();!p||!A||e.downloadTaskFile(A,p).catch(N=>v(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${N.message}`))},I.onclick=Q,{openDocument:H,close:Q}}var ds=null;function cs(){ds===null&&(ds=window.setInterval(bt,1e3))}function bt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),a=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let d=l/1e3,g=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Ne(d)})${r}`):g>=2?(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u7EA6\u5269 ${Ne(g)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${a}${Ne(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${a}${Ne(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),a=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||a<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),d=Math.min(97,Math.max(4,Math.round(i+a*l)));t.style.width=`${d}%`})}function us(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),a=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),g=document.getElementById("logAutoRefreshCb"),h=document.getElementById("logRefreshLiveBtn"),y=document.getElementById("logLiveMeta"),S=document.getElementById("logLiveList"),m=document.getElementById("logFileKindSelect"),E=document.getElementById("logFileSelect"),R=document.getElementById("logTailLinesSelect"),P=document.getElementById("logRefreshFileBtn"),k=document.getElementById("logCopyPathBtn"),F=document.getElementById("logFileMeta"),u=document.getElementById("logFileContent"),I=document.getElementById("closeLogViewerBtn"),A="live",L=null,x=[],w="",$=()=>{L!==null&&(window.clearInterval(L),L=null)},M=()=>{$(),!t.classList.contains("hidden")&&A==="live"&&g.checked&&(L=window.setInterval(()=>{D()},3e3))},b=Z=>{A=Z,n.classList.toggle("active",Z==="live"),s.classList.toggle("active",Z==="files"),i.classList.toggle("hidden",Z!=="live"),a.classList.toggle("hidden",Z!=="files"),M()},B=Z=>{if(Z.length===0){S.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let he=[...Z].reverse();S.innerHTML=he.map(ee=>{let H=(ee.level||"Information").toLowerCase(),Q=H==="error"||H==="critical"?"log-lvl-err":H==="warning"?"log-lvl-warn":H==="debug"||H==="trace"?"log-lvl-dbg":"log-lvl-inf",p=(ee.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${Q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${o(Le(ee.timestampUtc))}</span>
            <span class="log-lvl-pill">${o(ee.level)}</span>
            <span class="mono text-muted" title="${o(ee.category)}">${o(p)}</span>
            ${ee.taskId?`<span class="tag tag-parent">#${ee.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${o(ee.message)}</div>
          ${ee.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${o(ee.exception)}</pre></details>`:""}
        </div>
      `}).join("")},D=async()=>{try{let Z=l.value.trim().replace(/^#/,""),he=Z&&/^\d+$/.test(Z)?Number(Z):void 0,ee=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:he,limit:300});y.textContent=`\u5171 ${ee.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${ee.logsDirectory}`,B(ee.entries||[])}catch(Z){y.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${Z.message}`}},z=async(Z,he)=>{try{let ee=m.value||"all",H=await e.listLogFiles(ee);if(x=H.files||[],x.length===0){E.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',F.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${H.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${H.testLogsDirectory}`,u.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(E.innerHTML=x.map(Q=>{let p=(Q.sizeBytes/1024).toFixed(1),N=Q.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",te=`${Q.kind}::${Q.fileName}`;return`<option value="${o(te)}">${o(N)} ${o(Q.fileName)} (${p} KB)</option>`}).join(""),Z&&he){let Q=`${Z}::${he}`,p=x.find(N=>`${N.kind}::${N.fileName}`.toLowerCase()===Q.toLowerCase());p&&(E.value=`${p.kind}::${p.fileName}`)}await ie()}catch(ee){F.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${ee.message}`}},ie=async()=>{let Z=E.value;if(!Z||!Z.includes("::"))return;let[he,ee]=Z.split("::"),H=Number(R.value)||400;u.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let Q=await e.readLogFileTail(he==="test"?"test":"server",ee,H);w=Q.file.fullPath,F.textContent=`${Q.file.fullPath} \xB7 \u5171 ${Q.totalLines} \u884C${Q.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${H} \u884C\uFF09`:""}`,u.textContent=Q.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",u.scrollTop=u.scrollHeight}catch(Q){u.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${Q.message}`}},ue=async Z=>{l.value=Z?String(Z):"",xe("logViewerModal"),b("live"),await D()},W=async(Z,he)=>{m.value=Z,xe("logViewerModal"),b("files"),await z(Z,he)},X=()=>{$(),ge("logViewerModal")};return Ee({id:"logViewerModal",onClose:X}),n.onclick=()=>{b("live"),D()},s.onclick=()=>{b("files"),z()},r.onchange=()=>{D()},h.onclick=()=>{D()},g.onchange=M,d.addEventListener("keydown",Z=>{Z.key==="Enter"&&D()}),l.addEventListener("keydown",Z=>{Z.key==="Enter"&&D()}),m.onchange=()=>{z()},E.onchange=()=>{ie()},R.onchange=()=>{ie()},P.onclick=()=>{ie()},k.onclick=()=>{w?Je(w,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):v("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},I.onclick=X,{openLiveLogs:ue,openLogFile:W,close:X}}function ms(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),a=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),d=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),y=document.getElementById("cleanAllWorktreesBtn"),S=document.getElementById("cleanDeleteBranches"),m=null,E=[],R=()=>{if(!m)return;let F=s.value||Ye(m),u=m.modelsByAdapter?.[F]||[];i.innerHTML=u.length>0?u.map(I=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${o(I.displayName)}</strong>
              <span class="tag mono">${o(I.modelId)}</span>
              <span class="tag">${o(I.source)}</span>
              ${I.description?`<span class="task-id">${o(I.description)}</span>`:""}
            </div>
            ${I.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${o(I.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(I=>{I.onclick=()=>{let A=I.dataset.delModel;(async()=>{try{await e.deleteModel(F,A),v(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${A}`),await t()}catch(L){v(`\u5220\u9664\u5931\u8D25\uFF1A${L.message}`)}})()}})},P=()=>{if(E.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}g.innerHTML=E.map((F,u)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${o(F.worktreePath)}</div>
          <div class="task-id">${o(F.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${o(F.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${u}">\u6E05\u7406</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(F=>{F.onclick=()=>{let u=E[Number(F.dataset.cleanIdx)];u&&(async()=>{try{let I=await e.cleanupOrphanWorktrees([u.worktreePath],S.checked);v(`\u5DF2\u6E05\u7406 ${I.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await k()}catch(I){v(`\u6E05\u7406\u5931\u8D25\uFF1A${I.message}`)}})()}})},k=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{E=await e.listOrphanWorktrees(),P()}catch(F){g.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${o(F.message)}</div>`}};return Ee({id:"maintModal",onClose:()=>ge("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ge("maintModal"),s.onchange=R,h.onclick=()=>{k()},y.onclick=()=>{(async()=>{try{let F=await e.cleanupOrphanWorktrees([],S.checked);v(`\u5171\u6E05\u7406 ${F.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await k()}catch(F){v(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${F.message}`)}})()},a.addEventListener("submit",F=>{F.preventDefault(),(async()=>{try{let u=s.value||Ye(m);await e.saveModel(u,r.value.trim(),l.value.trim(),d.value.trim()),a.reset(),v("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(u){v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${u.message}`)}})()}),{open(F){m=F;let u=Ye(F);s.innerHTML=F.adapters.map(I=>`<option value="${o(I.name)}" ${I.name===u?"selected":""}>${o(I.displayName||I.name)}</option>`).join(""),R(),xe("maintModal"),k()},refresh(F){m=F,n.classList.contains("hidden")||R()}}}var ma=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],st=null,kt=!1,at=null,Tt=!1;function pa(e){let t=[...new Set(e)].sort((a,r)=>a-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(a=>t.includes(a)).map(a=>i[a]).join("\u3001")}function ga(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ue(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",a=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${a}`);let r=st&&e.presets.find($=>$.id===st)||null,l=at&&e.rules.find($=>$.id===at)||null,d=e.presets.length>0?e.presets.map($=>{let M=e.activePresetId===$.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${M?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${o($.name)}</strong>
                ${M?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${$.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${o($.description)}</div>`:""}
              <div class="card-meta">${ga($)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${o($.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${o($.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${o($.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',g=new Map(e.presets.map($=>[$.id,$])),h=e.rules.length>0?e.rules.map($=>{let M=g.get($.presetId),b=$.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":$.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${$.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${o(b)}</span>
                <span class="tag">${o(pa($.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${o(M?M.name:$.presetId)}</strong>
                ${$.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${o($.name||"")}${$.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Le($.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${o($.id)}" data-next-enabled="${$.enabled?"0":"1"}">${$.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${o($.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${o($.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',y=e.recentEvents.length>0?e.recentEvents.slice(0,10).map($=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${$.triggerSource==="schedule"?"tag-branch":""}">${$.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${o($.presetName)}</strong>
            <span class="text-muted"> \xB7 ${o($.summary)}</span>
            ${$.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${o($.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Le($.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',S=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",m=kt?`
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
            <option value="keep" ${S==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${S==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${S==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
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
  `:"",E=l?.daysOfWeek||[1,2,3,4,5],R=Tt?`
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
          ${ma.map($=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${$.value}" ${E.includes($.value)?"checked":""} />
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
      ${m}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${e.presets.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${h}
      ${R}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${y}
    </div>
  `;let P=n.querySelector("#perfPlanGlobalEnabled");P&&(P.onchange=()=>{t.onSetEnabled(P.checked).then($=>{t.onShowToast($.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ue($,t)}).catch($=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${$.message}`))});let k=n.querySelector("#perfApplyTemplateBtn");k&&(k.onclick=async()=>{let $=e.presets.length>0||e.rules.length>0,M=!1;if($){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;M=!1}try{let b=await t.onApplyTemplate(M);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ue(b,t)}catch(b){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${b.message}`)}});let F=n.querySelector("#perfAddPresetBtn");F&&(F.onclick=()=>{st=null,kt=!0,Ue(e,t)});let u=n.querySelector("#perfCancelPresetFormBtn");u&&(u.onclick=()=>{st=null,kt=!1,Ue(e,t)});let I=n.querySelector("#perfPresetForm");I&&(I.onsubmit=async $=>{$.preventDefault();let M=(n.querySelector("#perfPresetName")?.value||"").trim(),b=(n.querySelector("#perfPresetDesc")?.value||"").trim(),B=n.querySelector("#perfPresetDispatch")?.value||"keep",D=(n.querySelector("#perfPresetCpu")?.value||"").trim(),z=(n.querySelector("#perfPresetCores")?.value||"").trim(),ie=(n.querySelector("#perfPresetConc")?.value||"").trim(),ue=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),W={id:st||"",name:M,description:b,dispatchPaused:B==="pause"?!0:B==="resume"?!1:null,maxCpuPerformancePercent:D!==""?Number(D):null,testMaxCpuCores:z!==""?Number(z):null,maxConcurrency:ie!==""?Number(ie):null,maxConcurrentTestRuns:ue!==""?Number(ue):null};try{let X=await t.onSavePreset(W);st=null,kt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${M}\u300D`),Ue(X,t)}catch(X){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${X.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach($=>{$.onclick=async()=>{let M=$.dataset.presetId||"";$.disabled=!0;try{let b=await t.onApplyPreset(M,!1);t.onShowToast(b.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${b.record.presetName}\u300D\uFF1A${b.record.summary}`:`\u9884\u8BBE\u300C${b.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${b.record.errorMessage||b.record.summary}`),Ue(b.snapshot,t)}catch(b){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${b.message}`)}finally{$.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach($=>{$.onclick=()=>{st=$.dataset.presetId||null,kt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach($=>{$.onclick=async()=>{let M=$.dataset.presetId||"",b=e.presets.find(D=>D.id===M);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${b?.name||M}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let D=await t.onDeletePreset(M);st===M&&(st=null,kt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ue(D,t)}catch(D){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${D.message}`)}}});let A=n.querySelector("#perfAddRuleBtn");A&&(A.onclick=()=>{at=null,Tt=!0,Ue(e,t)});let L=n.querySelector("#perfCancelRuleFormBtn");L&&(L.onclick=()=>{at=null,Tt=!1,Ue(e,t)});let x=$=>{n.querySelectorAll(".perf-rule-day-cb").forEach(M=>{M.checked=$.includes(Number(M.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>x([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>x([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>x([0,6]));let w=n.querySelector("#perfRuleForm");w&&(w.onsubmit=async $=>{$.preventDefault();let M=(n.querySelector("#perfRuleTime")?.value||"").trim(),b=n.querySelector("#perfRulePreset")?.value||"",B=(n.querySelector("#perfRuleName")?.value||"").trim(),D=n.querySelector("#perfRuleNotify")?.checked??!0,z=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(ie=>ie.checked).map(ie=>Number(ie.value));try{let ie=await t.onSaveRule({id:at||"",name:B,enabled:l?.enabled??!0,presetId:b,daysOfWeek:z,timeOfDay:M,notifyOnTrigger:D});at=null,Tt=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ue(ie,t)}catch(ie){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${ie.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach($=>{$.onclick=async()=>{let M=$.dataset.ruleId||"",b=$.dataset.nextEnabled==="1";try{let B=await t.onToggleRule(M,b);t.onShowToast(b?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ue(B,t)}catch(B){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${B.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach($=>{$.onclick=()=>{at=$.dataset.ruleId||null,Tt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach($=>{$.onclick=async()=>{let M=$.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let B=await t.onDeleteRule(M);at===M&&(at=null,Tt=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ue(B,t)}catch(B){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${B.message}`)}}})}function ps(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((a,r)=>{let l=a.name===t?1:0,d=r.name===t?1:0;if(l!==d)return d-l;let g=a.isAvailable?1:0,h=r.isAvailable?1:0;return g!==h?h-g:a.name.localeCompare(r.name)}).map(a=>{let r=a.displayName?.trim()||a.name,l=!!(t&&a.name===t),d=!!a.capabilities?.supportsLiveProbe,g=!!a.capabilities?.supportsDynamicModelSync,h=!!a.capabilities?.supportsConnectionConfig,y=a.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${o(a.transportKind)}</span>`:"",S=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",m=d||g||h?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${o(a.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${o(r)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${g?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${o(a.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${o(r)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${h?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${o(r)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${a.isAvailable?"tag-hash":"tag-warn"}" title="${o(a.statusSummary)}">
              ${o(r)}: ${a.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${S}
            ${y}
          </div>
          ${m}
        </div>
        ${a.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${o(a.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function gs(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function ha(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function fa(e){return`pwsh -File "${e}"`}function va(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function hs(e,t,n="auto"){let s=t.getBoundingClientRect(),i=window.innerWidth,a=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,d=e.offsetHeight||0,h=n==="left"||n==="auto"&&s.left+s.width/2<i/2?s.left:s.right-l,y=Math.max(r,i-l-r),S=Math.max(r,Math.min(h,y));e.style.left=`${Math.round(S)}px`,e.style.right="auto";let m=s.bottom+6,E=m;if(d>0&&m+d>a-r&&s.top-d-6>=r)E=s.top-d-6;else{let R=d>0?Math.min(d,a-r*2):Math.min(200,a-r*2),P=Math.max(r,a-R-r);E=Math.max(r,Math.min(m,P))}e.style.top=`${Math.round(E)}px`}function hn(e,t,n){let s=t.mergeQueue,i=t.testQueue,a=s?.active,r=s?.queued||[],l=i?.running||[],d=i?.queued||[],g=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,h=a?l.find(k=>k.taskId===a.taskId&&k.kind==="MergeVerify"):void 0,y=a?`<div class="queue-entry" data-pop-task="${a.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${a.taskId}</span> <strong>${o(a.taskTitle)}</strong></span>
         </div>
         ${Jt(a,void 0,h)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',S=r.length>0?r.map(k=>`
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
      `).join(""):"",m=l.length>0?l.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${k.taskId}</span> <strong>${o(k.taskTitle)}</strong></span>
          </div>
          ${At(k,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',E=d.length>0?d.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${k.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${o(k.taskTitle)}</span>
            <span class="test-progress-meta">${k.estimatedRemainingMs?`\u7EA6\u7B49 ~${We(k.estimatedRemainingMs)}`:o(k.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",R=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${g}</span>
    </div>
    ${R}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(a?1:0)+r.length}</span>
        </div>
        ${y}
        ${S?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${S}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${g} \xB7 \u961F ${d.length}</span>
        </div>
        ${m}
        ${E?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${d.length}\uFF09</div>${E}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(k=>{k.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(k.dataset.popTask))}});let P=e.querySelector("#popUnlockMergeBtn");if(P&&s?.mergeLockTaskId){let k=s.mergeLockTaskId;P.onclick=()=>{(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${k} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function en(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:a,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,g=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,h=Math.max(1,i?.totalLogicalProcessors??16),y=i?.testMaxCpuCores??0,S=y>0&&y<h?`${y}/${h}`:`\u4E0D\u9650(${h})`,m=a.find(W=>W.name==="antigravity"),E=e.dataset.antigravityConnectOpen==="1",R=ha(t),P=fa(R),k=va(R),F=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",u=ps(a,F,E),I=l&&i?`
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
          <span class="stepper-val">${S}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">\u5F53\u524D\u672A\u9009\u62E9 Git \u4ED3\u5E93\uFF0C\u6DFB\u52A0\u6216\u65B0\u5EFA\u4ED3\u5E93\u540E\u53EF\u8C03\u8282\u8BE5\u4ED3\u5E93\u7684\u8FD0\u884C\u69FD\u4E0E\u9A8C\u8BC1\u5E76\u53D1\u3002</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u2699 \u5E76\u53D1\u4E0E\u8FD0\u884C\u73AF\u5883</h3>
      <span class="text-muted">${l&&i?`${o(i.repositoryName)} (${o(i.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${I}
    ${ya(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${F?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${o(F)}</span>`:""}
      </div>
      ${u}
      ${m?`
      <div id="resAntigravityForm" class="${E?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${o(k)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${o(P)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${o(R)}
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
  `;let A=e.querySelector("#resDecConc");A&&(A.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let L=e.querySelector("#resIncConc");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let x=e.querySelector("#resDecTest");x&&(x.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,g-1))});let w=e.querySelector("#resIncTest");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,g+1))});let $=e.querySelector("#resDecCores");$&&($.onclick=()=>{if(h<=1)return;let W=y<=0||y>=h?h-1:Math.max(1,y-1);n.onUpdateRuntime(void 0,void 0,void 0,W)});let M=e.querySelector("#resIncCores");M&&(M.onclick=()=>{if(y<=0||y>=h)return;let W=y+1>=h?0:y+1;n.onUpdateRuntime(void 0,void 0,void 0,W)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(W=>{W.onclick=()=>{let X=W.dataset.presetId||"";!X||!n.onApplyPerformancePreset||(W.disabled=!0,n.onApplyPerformancePreset(X).finally(()=>{W.disabled=!1}))}});let b=e.querySelector("#resProbeAntigravityBtn");b&&(b.onclick=()=>{n.onProbeAntigravity&&(b.disabled=!0,b.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{b.disabled=!1,b.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let B=e.querySelector("#resToggleConnectBtn"),D=e.querySelector("#resAntigravityForm");B&&D&&(B.onclick=()=>{let W=D.classList.contains("hidden");e.dataset.antigravityConnectOpen=W?"1":"0",D.classList.toggle("hidden",!W),B.textContent=W?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let z=e.querySelector("#resCopyChatPromptBtn");z&&(z.onclick=()=>{navigator.clipboard?.writeText(k).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${k}`)})});let ie=e.querySelector("#resCopySyncCmdBtn");ie&&(ie.onclick=()=>{navigator.clipboard?.writeText(P).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${P}`)})});let ue=e.querySelector("#resAgSubmitBtn");ue&&(ue.onclick=()=>{if(!n.onConnectAntigravity)return;let W=e.querySelector("#resAgAddress")?.value.trim()??"",X=e.querySelector("#resAgToken")?.value.trim()??"",Z=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!W||!X){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}ue.disabled=!0,ue.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:W,csrfToken:X,projectId:Z||void 0}).then(he=>{he?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{ue.disabled=!1,ue.textContent="\u8FDE\u63A5"})}),gs(e,n)}function ya(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(a=>`<button type="button" class="btn btn-xs ${t.activePresetId===a.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${o(a.id)}" title="${o(a.description||a.name)}">${o(a.name)}</button>`).join("");return`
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
  `}var fs=!1,ne=null;function Dt(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function tn(e){if(!ne)return;let t=ne.resolve;ne=null,ge("pathPickerModal"),t(e)}async function Ze(e){if(!ne)return;let t=Dt();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ne.transport.browseFileSystem({path:e,mode:ne.mode,includeHidden:ne.includeHidden});if(!ne)return;ne.lastResult=n,ne.currentPath=n.currentPath||"",ne.mode==="directory"&&(ne.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),vn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${o(n.message)}</div>`}}function vn(){if(!ne||!ne.lastResult)return;let e=Dt(),t=ne.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ne.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(a=>{let r=a.kind==="home"?"home":a.kind==="drive"?"hard-drive":a.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===a.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${o(a.fullPath)}" title="${o(a.fullPath)}">${Y(r,12)}<span>${o(a.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(a=>{a.onclick=()=>{Ze(a.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${Y("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((a,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${o(a.fullPath)}" title="${o(a.fullPath)}">${o(a.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(a=>{a.onclick=()=>{let r=a.dataset.ppCrumb||"";Ze(r==="__roots__"?"__roots__":r)}});let s=ne.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(a=>!s||a.name.toLowerCase().includes(s));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(a=>{let r=!!(ne?.selectedPath&&ne.selectedPath.toLowerCase()===a.fullPath.toLowerCase()),l=a.isDirectory?a.isGitRepository?"git-branch":"folder":"file-text",d=a.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",g=!a.isDirectory&&typeof a.sizeBytes=="number"?`<span class="text-faint mono">${a.sizeBytes<1024?`${a.sizeBytes} B`:`${(a.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",h=a.isDirectory||ne?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${o(a.fullPath)}">\u9009\u4E2D</button>`:"",y=a.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${o(a.fullPath)}" data-pp-dir="${a.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${a.isGitRepository?"is-git":""}">${Y(l,15)}</span>
              <span class="path-entry-name" title="${o(a.fullPath)}">${o(a.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${g}
              ${y}
              ${h}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(a=>{let r=a.dataset.ppRow||"",l=a.dataset.ppDir==="1";a.onclick=()=>{ne&&(l?Ze(r):(ne.selectedPath=r,fn(),vn()))},a.ondblclick=()=>{ne&&(!l||ne.mode==="directory")&&tn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(a=>{a.onclick=r=>{r.stopPropagation(),ne&&(ne.selectedPath=a.dataset.ppSelect||"",fn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let d=(l.dataset.ppRow||"").toLowerCase()===ne?.selectedPath.toLowerCase();l.classList.toggle("is-selected",d)}))}})),fn()}function fn(){if(!ne)return;let e=Dt(),t=ne.selectedPath||ne.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function ba(){if(fs)return;fs=!0;let e=Dt();Ee({id:"pathPickerModal",onClose:()=>{if(ne){let n=ne.resolve;ne=null,n(null)}}}),e.closeBtn.onclick=()=>tn(null),e.cancelBtn.onclick=()=>tn(null),e.confirmBtn.onclick=()=>{let n=ne?.selectedPath||ne?.currentPath||"";n&&tn(n)},e.goBtn.onclick=()=>{Ze(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Ze(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ne?.lastResult&&Ze(ne.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Ze("__roots__")},e.refreshBtn.onclick=()=>{ne&&Ze(ne.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ne&&(ne.includeHidden=e.hiddenCb.checked,Ze(ne.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ne&&(ne.filterText=e.filterInput.value,vn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ne||!ne.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){v("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ne.transport.createDirectory(ne.currentPath,n);e.newFolderWrap.classList.add("hidden"),v(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await Ze(s.fullPath)}catch(s){v(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function ka(e,t={}){ba(),ne&&(ne.resolve(null),ne=null);let n=Dt();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ne={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},xe("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Ze(t.initialPath?.trim()||void 0)})}function Ft(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(s,e),s.appendChild(e));let a=document.createElement("button");a.type="button",a.className="btn btn-sm path-browse-btn",a.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",a.innerHTML=`${Y("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,a.onclick=()=>{ka(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(a)}function Ta(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function vs(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function ys(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${o(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function nn(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,a=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${o(r.id)}" title="${o(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"\u2713 ":""}${o(r.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${o(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${vs(r.vcsKind)}
              ${ys(r)}
              ${(r.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${o(r.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function bs(e,t,n,s){let i=t.adapters||[],a=t.userConfig,r=a?.defaultAdapter||"auto",l=a?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${o(l)}\uFF09`:""}</option>`,...i.map(m=>{let E=m.displayName||m.name,R=m.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${o(m.name)}"${r===m.name?" selected":""}>${o(E)} (${R})</option>`})].join(""),g=i.map(m=>`
    <span class="tag ${m.isAvailable?"tag-hash":""}" title="${o(m.statusSummary)}">
      ${o(m.displayName||m.name)}: ${m.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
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
          <div class="card-meta">${g||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
  `,Ft(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Ft(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let h=e.querySelector("#emptyAddRepoForm");h.onsubmit=m=>{m.preventDefault();let E=e.querySelector("#emptyAddRepoBtn"),R=e.querySelector("#emptyAddRepoPath").value.trim(),P=e.querySelector("#emptyAddRepoName").value.trim(),k=e.querySelector("#emptyAddRepoBranch").value.trim(),F=e.querySelector("#emptyAddInitGit").checked;R&&(E.disabled=!0,E.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:R,name:P||void 0,baseBranch:k||void 0,createDirectory:!1,initializeGit:F,createInitialCommit:!0,activate:!0}).then(async u=>{v(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${u.repository.name}`),await s.onRepositoryChanged()}).catch(u=>{v(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${u.message}`)}).finally(()=>{E.disabled=!1,E.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let y=e.querySelector("#emptyCreateRepoForm");y.onsubmit=m=>{m.preventDefault();let E=e.querySelector("#emptyCreateRepoBtn"),R=e.querySelector("#emptyCreateRepoPath").value.trim(),P=e.querySelector("#emptyCreateRepoName").value.trim(),k=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",F=e.querySelector("#emptyCreateInitCommit").checked;R&&(E.disabled=!0,E.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:R,name:P||void 0,baseBranch:k,createDirectory:!0,initializeGit:!0,createInitialCommit:F,activate:!0}).then(async u=>{v(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${u.repository.name}`),await s.onRepositoryChanged()}).catch(u=>{v(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${u.message}`)}).finally(()=>{E.disabled=!1,E.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let S=e.querySelector("#emptyUserPrefForm");S.onsubmit=m=>{m.preventDefault();let E=e.querySelector("#emptyPrefAdapter").value,R=e.querySelector("#emptyPrefModel").value.trim();n.updateUserConfig({defaultAdapter:E,defaultModel:R}).then(async()=>{v("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch(P=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${P.message}`)})}}function ks(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),a=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,d=[],g=null,h=null,y=()=>ge("repoManagerModal");Ee({id:"repoManagerModal",onClose:()=>ge("repoManagerModal")}),document.getElementById("closeRepoManagerBtn").onclick=y,i.onclick=()=>{r="repos",m()},a.onclick=()=>{r="user",m()};async function S(P){l=P;try{let k=await e.listRepositories();d=k.repositories||[],g=k.activeRepositoryId||null,h=k.userConfig||P?.userConfig||null}catch{d=P?.repositories||[],g=P?.activeRepositoryId||null,h=P?.userConfig||null}m()}function m(){i.classList.toggle("active",r==="repos"),a.classList.toggle("active",r==="user"),r==="repos"?E():R()}function E(){let P=d.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':d.map(u=>{let I=!!(g&&u.id===g);return`
          <div class="repo-mgr-row ${I?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${o(u.name)}</strong>
                <span class="tag">${o(u.baseBranch||"main")}</span>
                ${vs(u.vcsKind)}
                ${ys(u)}
                ${I?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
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
              ${I?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${o(u.id)}">\u5207\u6362</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${o(u.id)}" data-mgr-name="${o(u.name)}">\u79FB\u9664</button>
            </div>
          </div>
        `}).join("");s.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">\u5DF2\u767B\u8BB0\u4ED3\u5E93\u5217\u8868\uFF08\u5404\u4ED3\u5E93\u6570\u636E\u5E93\u3001\u9644\u4EF6\u4E0E Worktree \u4E25\u683C\u9694\u79BB\uFF09</h3>
          <span class="text-muted">${d.length} \u4E2A\u4ED3\u5E93</span>
        </div>
        <div class="repo-mgr-list">${P}</div>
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
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(u=>{u.onchange=()=>{let I=u.dataset.mgrWtToggle||"";if(!I)return;let A=u.checked;u.disabled=!0,e.updateRepositorySettings(I,{requireWalkthrough:A}).then(async L=>{d=L.repositories||d,v(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${L.repository.name}\u300D${A?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(L=>{u.checked=!A,v(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-review-policy]").forEach(u=>{let I=u.dataset.mgrReviewPolicy||"",A=u.value;u.dataset.prev=A,u.onchange=()=>{if(!I)return;let L=u.value,x=u.dataset.prev||"Agent";u.disabled=!0,e.updateRepositorySettings(I,{reviewPolicy:L}).then(async w=>{d=w.repositories||d,u.dataset.prev=L,v(`\u5DF2\u5C06\u300C${w.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(w=>{u.value=x,v(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-scope-mode]").forEach(u=>{let I=u.dataset.mgrScopeMode||"",A=u.value;u.dataset.prev=A,u.onchange=()=>{if(!I)return;let L=u.value,x=u.dataset.prev||"EnforceWhenDeclared";u.disabled=!0,e.updateRepositorySettings(I,{scopeEnforcement:L}).then(async w=>{d=w.repositories||d,u.dataset.prev=L,v(`\u5DF2\u5C06\u300C${w.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated()}).catch(w=>{u.value=x,v(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-isolation-mode]").forEach(u=>{let I=u.dataset.mgrIsolationMode||"",A=u.value;u.dataset.prev=A,u.onchange=()=>{if(!I)return;let L=u.value,x=u.dataset.prev||"Auto";u.disabled=!0,e.updateRepositorySettings(I,{workspaceIsolationMode:L}).then(async w=>{d=w.repositories||d,u.dataset.prev=L,v(`\u5DF2\u5C06\u300C${w.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${L}`),await t.onUserConfigUpdated(),await S(l)}).catch(w=>{u.value=x,v(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-self-expand]").forEach(u=>{u.onchange=()=>{let I=u.dataset.mgrSelfExpand||"";if(!I)return;let A=u.checked;u.disabled=!0,e.updateRepositorySettings(I,{allowAgentSelfExpandScope:A}).then(async L=>{d=L.repositories||d,v(`\u5DF2\u4E3A\u300C${L.repository.name}\u300D${A?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(L=>{u.checked=!A,v(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${L.message}`)}).finally(()=>{u.disabled=!1})}}),s.querySelectorAll("[data-mgr-save-scopes]").forEach(u=>{let I=u.dataset.mgrSaveScopes||"",A=s.querySelector(`[data-mgr-scopes-input="${CSS.escape(I)}"]`),L=()=>{if(!I||!A)return;let x=Ta(A.value);u.disabled=!0,u.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(I,{defaultAllowedScopes:x}).then(async w=>{d=w.repositories||d;let $=w.repository.defaultAllowedScopes||[];A.value=$.join(", "),v($.length>0?`\u5DF2\u4FDD\u5B58\u300C${w.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${$.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${w.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(w=>{v(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{u.disabled=!1,u.textContent="\u4FDD\u5B58\u8303\u56F4"})};u.onclick=L,A&&(A.onkeydown=x=>{x.key==="Enter"&&(x.preventDefault(),L())})}),s.querySelectorAll("[data-mgr-switch]").forEach(u=>{u.onclick=()=>{let I=u.dataset.mgrSwitch||"";I&&(u.disabled=!0,e.switchRepository(I).then(async A=>{v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${A.repository.name}`),y(),await t.onRepositoryChanged()}).catch(A=>{v(`\u5207\u6362\u5931\u8D25\uFF1A${A.message}`),u.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(u=>{u.onclick=()=>{let I=u.dataset.mgrRemove||"",A=u.dataset.mgrName||I;I&&(async()=>{if(await Xe(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${A}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(I,!1),v(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${A}`),await t.onRepositoryChanged(),await S(l)}catch(x){let w=x.message;if(w.includes("force=true")){if(!await Xe(`${w}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(I,!0),v(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${A}`),await t.onRepositoryChanged(),await S(l)}else v(`\u79FB\u9664\u5931\u8D25\uFF1A${w}`)}})()}});let k=s.querySelector("#mgrRepoPath");Ft(k,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let F=s.querySelector("#mgrAddRepoForm");F.onsubmit=u=>{u.preventDefault();let I=s.querySelector("#mgrAddRepoSubmitBtn"),A=s.querySelector("#mgrRepoPath").value.trim(),L=s.querySelector("#mgrRepoName").value.trim(),x=s.querySelector("#mgrRepoBranch").value.trim(),w=s.querySelector("#mgrVcsKind")?.value||"Auto",$=s.querySelector("#mgrIsolationMode")?.value||"Auto",M=s.querySelector("#mgrCreateDir").checked,b=s.querySelector("#mgrInitGit").checked||M&&(w==="Auto"||w==="Git"),B=s.querySelector("#mgrInitCommit").checked;A&&(I.disabled=!0,I.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:A,name:L||void 0,baseBranch:x||void 0,vcsKind:w,workspaceIsolationMode:$,createDirectory:M,initializeGit:b,createInitialCommit:B,activate:!0}).then(async D=>{v(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${D.repository.name}`),y(),await t.onRepositoryChanged()}).catch(D=>{v(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${D.message}`)}).finally(()=>{I.disabled=!1,I.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function R(){let P=h,k=l?.adapters||[],F=P?.defaultAdapter||"auto",u=P?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",I=[`<option value="auto"${F==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${u?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${o(u)}\uFF09`:""}</option>`,...k.map(x=>{let w=x.displayName||x.name;return`<option value="${o(x.name)}"${F===x.name?" selected":""}>${o(w)}\uFF08${x.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${o(P?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${o(P?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>
        <label class="field">
          <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
          <select id="ucDefaultAdapter">${I}</select>
          <span class="text-muted" style="font-size:11px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\uFF0C\u4E0D\u518D\u7ED1\u5B9A Antigravity\u3002</span>
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultModel" type="text" value="${o(P?.defaultModel||"")}" placeholder="\u7559\u7A7A\u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultWorktreeRoot" type="text" value="${o(P?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
          </label>
        </div>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${o(P?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${P?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let A=s.querySelector("#ucDefaultWorktreeRoot");Ft(A,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let L=s.querySelector("#userConfigForm");L.onsubmit=x=>{x.preventDefault();let w=s.querySelector("#ucSaveBtn"),$=s.querySelector("#ucDefaultAdapter").value,M=s.querySelector("#ucDefaultModel").value.trim(),b=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),B=s.querySelector("#ucServerHost").value.trim(),D=Number(s.querySelector("#ucServerPort").value)||18490;w.disabled=!0,e.updateUserConfig({defaultAdapter:$,defaultModel:M,defaultWorktreeRoot:b,serverHost:B,serverPort:D}).then(async z=>{h=z,v("\u9010\u7528\u6237\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),R()}).catch(z=>{v(`\u4FDD\u5B58\u5931\u8D25\uFF1A${z.message}`)}).finally(()=>{w.disabled=!1})}}return{open(P,k="repos"){r=k,xe("repoManagerModal"),S(P)},close:y}}function Ts(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),a=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),d=document.getElementById("schKind"),g=document.getElementById("schIntervalWrap"),h=document.getElementById("schCronWrap"),y=document.getElementById("schIntervalMinutes"),S=document.getElementById("schCronExpr"),m=document.getElementById("schCronPreset"),E=document.getElementById("schPrecheckCommand"),R=document.getElementById("schPrecheckTimeout"),P=document.getElementById("schTitleTemplate"),k=document.getElementById("schDesc"),F=document.getElementById("schPriority"),u=document.getElementById("schMode"),I=document.getElementById("schAutoMerge"),A=document.getElementById("schAdapter"),L=document.getElementById("schModel"),x=document.getElementById("schPreset"),w=document.getElementById("schTagPicker"),$=document.getElementById("schEnabled"),M=document.getElementById("schPublish"),b=null,B=null,D=new Set,z=()=>{let H=d.value==="Cron";g.classList.toggle("hidden",H),h.classList.toggle("hidden",!H)},ie=(H,Q)=>{if(!b)return;let p=b.modelsByAdapter?.[H]||[],N=p.map(te=>`<option value="${o(te.modelId)}">${o(te.displayName)} (${o(te.modelId)})</option>`);Q&&!p.some(te=>te.modelId===Q)&&N.unshift(`<option value="${o(Q)}">${o(Q)}</option>`),L.innerHTML=N.join("")||'<option value="pro">pro</option>',Q?L.value=Q:b.config.defaultModel&&p.some(te=>te.modelId===b.config.defaultModel)&&(L.value=b.config.defaultModel)},ue=(H,Q,p)=>{if(!b)return;let N=Ye(b),te=[...new Set([N,...b.adapters.map(V=>V.name)].filter(Boolean))];A.innerHTML=te.map(V=>`<option value="${o(V)}">${o(V)}</option>`).join("");let se=H||N;A.value=se,ie(se,Q);let C=[...new Set(["default",...b.config.verifyPresets||[],"skip"])];x.innerHTML=C.map(V=>`<option value="${o(V)}">${V==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":V==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(V)}</option>`).join(""),x.value=p||"default";let _=tt(b.snapshot.tags||[]);if(_.length===0){w.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}w.innerHTML=_.map(({tag:V,depth:ce})=>`
      <label class="picker-row" style="padding-left:${ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${V.id}" ${D.has(V.id)?"checked":""} />
        <span class="color-dot" style="background:${o(V.color)};"></span>
        <span class="picker-text">${o(V.name)}</span>
      </label>
    `).join(""),w.querySelectorAll("[data-sch-tag]").forEach(V=>{V.onchange=()=>{let ce=Number(V.dataset.schTag);V.checked?D.add(ce):D.delete(ce)}})},W=()=>{B=null,D=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",a.reset(),d.value="Interval",y.value="60",S.value="0 9 * * *",m.value="",E.value="",R.value="120",F.value="50",u.value="AutoImplement",I.value=b?.config.autoMergeByDefault===!1?"false":"true",$.checked=!0,M.checked=!0,z(),ue()},X=H=>{B=H.id,D=new Set(H.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${H.id}\uFF1A${H.name}`,l.value=H.name,d.value=H.scheduleKind,y.value=String(H.intervalMinutes||60),S.value=H.cronExpression||"0 9 * * *",m.value="",E.value=H.precheckCommand||"",R.value=String(H.precheckTimeoutSeconds||120),P.value=H.taskTitleTemplate,k.value=H.taskDescription||"",F.value=String(H.priority),u.value=H.executionMode,I.value=H.autoMerge?"true":"false",$.checked=H.enabled,M.checked=H.publishImmediately,z(),ue(H.adapterName,H.model,H.verifyPreset)},Z=H=>{if(H.scheduleKind==="Cron")return`Cron: ${H.cronExpression||"-"}`;let Q=H.intervalMinutes;return Q%1440===0?`\u6BCF ${Q/1440} \u5929`:Q%60===0?`\u6BCF ${Q/60} \u5C0F\u65F6`:`\u6BCF ${Q} \u5206\u949F`},he=H=>{let Q=!!(H.precheckCommand&&H.precheckCommand.trim()),p=H.lastPrecheckOutcome&&H.lastPrecheckOutcome!=="None";if(!Q&&!p&&(H.healthySkipCount||0)<=0)return"";let N=It(H.lastPrecheckOutcome),te=`${H.precheckTimeoutSeconds||120}s`,se=H.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${o(Le(H.lastPrecheckAtUtc))}</span>`:"",C=Q?`<div class="schedule-precheck-cmd" title="${o(H.precheckCommand)}">\u547D\u4EE4 (${te})\uFF1A${o(H.precheckCommand)}</div>`:"",_=H.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${o(H.lastPrecheckSummary)}">${o(H.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${N.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${N.tagClass}">${o(N.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${H.healthySkipCount||0} \u6B21</span>
          </span>
          ${se}
        </div>
        ${C}
        ${_}
      </div>
    `},ee=()=>{if(!b)return;let H=b.snapshot.scheduledTasks||[];if(H.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=H.map(p=>{let N=p.lastTaskStatus?De[p.lastTaskStatus]||p.lastTaskStatus:"\u5DF2\u79FB\u9664",te=!!(p.lastTaskId&&p.lastTaskStatus&&!["Done","Cancelled"].includes(p.lastTaskStatus)),se=!!(p.precheckCommand&&p.precheckCommand.trim()),C=It(p.lastPrecheckOutcome),_=p.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${p.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${p.lastTaskId} [${o(N)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',V=he(p),ce=p.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${o(p.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${p.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${p.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${p.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${p.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",oe=se||p.lastPrecheckOutcome&&p.lastPrecheckOutcome!=="None"?`<span class="tag ${C.tagClass}">${o(C.label)}</span>`:"",Me=se||(p.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${p.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${p.hasOverlapWarning||p.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${o(p.name)}</strong>
              <span class="tag ${p.enabled?"tag-hash":""}">${p.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${o(Z(p))}</span>
              ${oe}
              ${!se&&te?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${p.id} \xB7 \u5EFA\u5355 ${p.triggerCount} \u6B21${Me}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${o(p.taskTitleTemplate)} \xB7 ${o(p.model)} \xB7 P${p.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${p.enabled?o(Le(p.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${o(Le(p.lastTriggeredAtUtc))}`:""}
          </div>
          ${V}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${_}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${p.id}" data-next-enabled="${p.enabled?"false":"true"}">${p.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${p.id}">${se?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${p.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${p.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ce}
        </div>
      `}).join("");let Q=new Map(H.map(p=>[p.id,p]));i.querySelectorAll("[data-jump-sch-task]").forEach(p=>{p.onclick=()=>{ge("scheduleModal"),n(Number(p.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(p=>{p.onclick=()=>{let N=Number(p.dataset.toggleSch),te=p.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(N,te),v(te?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(se){v(`\u5207\u6362\u5931\u8D25\uFF1A${se.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(p=>{p.onclick=()=>{let N=Number(p.dataset.triggerSch),te=p.textContent||"\u7ACB\u5373\u89E6\u53D1";p.disabled=!0,p.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let se=await e.triggerScheduleNow(N);v(se.message||(se.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(se){v(`\u89E6\u53D1\u5931\u8D25\uFF1A${se.message}`)}finally{p.disabled=!1,p.textContent=te}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(p=>{p.onclick=()=>{let N=Number(p.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(N),v("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(te){v(`\u6D88\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(p=>{p.onclick=()=>{let N=Q.get(Number(p.dataset.editSch));N&&X(N)}}),i.querySelectorAll("[data-del-sch]").forEach(p=>{p.onclick=()=>{let N=Number(p.dataset.delSch);(async()=>{try{await e.deleteSchedule(N),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),B===N&&W(),await t()}catch(te){v(`\u5220\u9664\u5931\u8D25\uFF1A${te.message}`)}})()}})};return d.onchange=z,A.onchange=()=>ie(A.value),m.onchange=()=>{m.value&&(S.value=m.value)},Ee({id:"scheduleModal",onClose:()=>ge("scheduleModal")}),document.getElementById("closeScheduleModalBtn").onclick=()=>ge("scheduleModal"),document.getElementById("resetScheduleFormBtn").onclick=()=>W(),a.addEventListener("submit",H=>{H.preventDefault(),(async()=>{try{let Q=E.value.trim(),p=Number(R.value),N=Number.isFinite(p)&&R.value.trim()!==""?Math.round(p):120,te={name:l.value.trim(),enabled:$.checked,scheduleKind:d.value,intervalMinutes:Number(y.value)||60,cronExpression:d.value==="Cron"?S.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:k.value.trim(),priority:Number(F.value)||50,executionMode:u.value,autoMerge:I.value==="true",adapterName:A.value,model:L.value,verifyPreset:x.value,tagIds:[...D],publishImmediately:M.checked,precheckCommand:Q||null,clearPrecheckCommand:B!==null&&!Q,precheckTimeoutSeconds:N};B!==null?(await e.updateSchedule(B,te),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(te),v("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),W(),await t()}catch(Q){v(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${Q.message}`)}})()}),{open(H){b=H,W(),ee(),xe("scheduleModal",{focusSelector:"#schName"})},refresh(H){b=H,s.classList.contains("hidden")||ee()}}}var ut=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function $s(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],i=n[2],a=n[3];return`#${s}${s}${i}${i}${a}${a}`.toLowerCase()}return t}function ws(e,t={}){let n=$s(t.initialColor||ut[0]);e.innerHTML=`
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
  `;let s=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),a=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(d,g)=>{n=$s(d,n),s.value=n,a.value=n,i.style.background=n;for(let h of r)h.classList.toggle("is-active",(h.dataset.presetColor||"").toLowerCase()===n);g&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),a.addEventListener("input",()=>{let d=a.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&l(d,!0)}),a.addEventListener("blur",()=>{l(a.value,!0)});for(let d of r)d.onclick=()=>{l(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>l(d,!1)}}function xs(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),a=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),g=document.getElementById("tagDesc"),h=document.getElementById("tagDefaultModel"),y=document.getElementById("tagDefaultPreset"),S=document.getElementById("tagDefaultWalkthrough"),m=document.getElementById("tagPromptHint"),E=document.getElementById("tagSortOrder"),R=document.getElementById("tagDeletePolicy"),P=ws(d,{initialColor:ut[0]}),k=null,F=null,u=w=>{if(!k)return;let $=tt(k.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...$.filter(D=>D.tag.id!==w).map(D=>`<option value="${D.tag.id}">${"\u3000".repeat(D.depth)}${o(D.tag.name)}</option>`)].join("");let M=Ye(k),b=k.modelsByAdapter?.[M]||[];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...b.map(D=>`<option value="${o(D.modelId)}">${o(D.displayName)} (${o(D.modelId)})</option>`)].join("");let B=[...new Set(["default",...k.config.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...B.map(D=>`<option value="${o(D)}">${D==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":D==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(D)}</option>`)].join("")},I=(w=null)=>{F=null,a.textContent=w?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${w}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),P.setValue(ut[0]),E.value="0",S.value="",u(null),l.value=w?String(w):""},A=w=>{F=w.id,a.textContent=`\u7F16\u8F91\u6807\u7B7E #${w.id}\uFF1A${w.name}`,u(w.id),r.value=w.name,l.value=w.parentId?String(w.parentId):"",P.setValue(w.color||ut[0]),g.value=w.description||"",h.value=w.defaultModel||"",y.value=w.defaultVerifyPreset||"",S.value=w.defaultRequireWalkthrough===!0?"true":w.defaultRequireWalkthrough===!1?"false":"",m.value=w.promptHint||"",E.value=String(w.sortOrder||0)},L=()=>{if(!k)return;let w=tt(k.snapshot.tags||[]);if(w.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=w.map(({tag:M,depth:b})=>`
      <div class="tag-tree-row" style="padding-left:${b*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${o(M.color)};"></span>
          <strong>${o(M.name)}</strong>
          ${M.defaultModel?`<span class="tag">${o(M.defaultModel)}</span>`:""}
          ${M.defaultVerifyPreset?`<span class="tag">${o(M.defaultVerifyPreset)}</span>`:""}
          ${M.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':M.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${M.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${M.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${M.id}">\u5220</button>
        </div>
      </div>
    `).join("");let $=new Map((k.snapshot.tags||[]).map(M=>[M.id,M]));s.querySelectorAll("[data-add-child]").forEach(M=>{M.onclick=()=>I(Number(M.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(M=>{M.onclick=()=>{let b=$.get(Number(M.dataset.editTag));b&&A(b)}}),s.querySelectorAll("[data-del-tag]").forEach(M=>{M.onclick=()=>{let b=Number(M.dataset.delTag);(async()=>{try{await e.deleteTag(b,R.value),v("\u6807\u7B7E\u5DF2\u79FB\u9664"),F===b&&I(),await t()}catch(B){v(`\u5220\u9664\u5931\u8D25\uFF1A${B.message}`)}})()}})},x=()=>ge("tagModal");return Ee({id:"tagModal",onClose:()=>ge("tagModal")}),document.getElementById("closeTagModalBtn").onclick=x,document.getElementById("resetTagFormBtn").onclick=()=>I(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let w=await e.seedDefaultTags();v(w.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${w.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(w){v(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${w.message}`)}})()},i.addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let $=l.value?Number(l.value):null,M={name:r.value.trim(),color:P.getValue()||ut[0],description:g.value.trim(),sortOrder:Number(E.value)||0};F!==null?($!==null?M.parentId=$:M.clearParentId=!0,h.value?M.defaultModel=h.value:M.clearDefaultModel=!0,y.value?M.defaultVerifyPreset=y.value:M.clearDefaultVerifyPreset=!0,S.value==="true"?M.defaultRequireWalkthrough=!0:S.value==="false"?M.defaultRequireWalkthrough=!1:M.clearDefaultRequireWalkthrough=!0,m.value.trim()?M.promptHint=m.value.trim():M.clearPromptHint=!0,await e.updateTag(F,M),v("\u6807\u7B7E\u5DF2\u66F4\u65B0")):($!==null&&(M.parentId=$),h.value&&(M.defaultModel=h.value),y.value&&(M.defaultVerifyPreset=y.value),S.value==="true"?M.defaultRequireWalkthrough=!0:S.value==="false"&&(M.defaultRequireWalkthrough=!1),m.value.trim()&&(M.promptHint=m.value.trim()),await e.createTag(M),v("\u6807\u7B7E\u5DF2\u521B\u5EFA")),I(),await t()}catch($){v(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${$.message}`)}})()}),{open(w){k=w,I(),L(),xe("tagModal",{focusSelector:"#tagName"})},refresh(w){k=w,n.classList.contains("hidden")||L()}}}function Ps(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),a=document.getElementById("inTitle"),r=document.getElementById("inDesc"),l=document.getElementById("inPriority"),d=document.getElementById("inMode"),g=document.getElementById("inAutoMerge"),h=document.getElementById("inParentTask"),y=document.getElementById("inAdapter"),S=document.getElementById("inModelSelect"),m=document.getElementById("customModelWrap"),E=document.getElementById("inCustomModel"),R=document.getElementById("inSaveCustomModel"),P=document.getElementById("inPreset"),k=document.getElementById("inRequireWalkthrough"),F=document.getElementById("publishFieldWrap"),u=document.getElementById("inPublish"),I=document.getElementById("tagPicker"),A=document.getElementById("depSearchInput"),L=document.getElementById("depShowDone"),x=document.getElementById("depSelectedChips"),w=document.getElementById("depPicker"),$=document.getElementById("submitTaskBtn"),M=document.getElementById("taskAddImgBtn"),b=document.getElementById("taskAddFileBtn"),B=document.getElementById("taskAttImageInput"),D=document.getElementById("taskAttFileInput"),z=document.getElementById("taskAttDropZone"),ie=document.getElementById("taskAttEmptyHint"),ue=document.getElementById("taskAttList"),W=null,X=null,Z=new Set,he=new Set,ee=[],H=new Set,Q=0,p=!1,N=!1,te=!1,se="";k.onchange=()=>{te=!0};let C=()=>JSON.stringify({title:a.value,desc:r.value,priority:l.value,mode:d.value,autoMerge:g.value,parent:h.value,adapter:y.value,model:S.value,customModel:E.value,preset:P.value,walkthrough:k.checked,publish:u.checked,deps:[...Z].sort((j,O)=>j-O),tags:[...he].sort((j,O)=>j-O),attIds:ee.map(j=>j.id)}),_=()=>n.classList.contains("hidden")?!1:Q>0||H.size>0?!0:C()!==se,V=()=>{ie.classList.toggle("hidden",ee.length>0||Q>0);let j=Q>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Q} \u4E2A\u9644\u4EF6...</span>`:"";ue.innerHTML=Qt(ee,e)+j,yt(ue,ee,e,{onRemovePending:async O=>{ee=ee.filter(ae=>ae.id!==O.id),V(),H.has(O.id)&&(H.delete(O.id),await e.deleteAttachment(O.id).catch(()=>{}))}})},ce=async j=>{if(j.length!==0){Q+=j.length,V();try{let O=await Bt(j,e,{maxCount:50,currentCount:ee.length});for(let ae of O)ee.push(ae),H.add(ae.id);O.length>0&&v(`\u5DF2\u6DFB\u52A0 ${O.length} \u4E2A\u9644\u4EF6`)}catch(O){v(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${O.message}`)}finally{Q=Math.max(0,Q-j.length),V()}}};M.onclick=()=>{B.value="",B.click()},b.onclick=()=>{D.value="",D.click()},B.onchange=()=>{let j=B.files?Array.from(B.files):[];j.length>0&&ce(j)},D.onchange=()=>{let j=D.files?Array.from(D.files):[];j.length>0&&ce(j)},it(z,j=>{ce(j)}),it(r,j=>{ce(j)}),r.addEventListener("paste",j=>{let O=vt(j.clipboardData);O.length>0&&(j.preventDefault(),ce(O))});let oe=(j,O)=>{if(!W)return;let ae=W.modelsByAdapter?.[j]||[],de=ae.some(re=>re.modelId.toLowerCase()===O.toLowerCase()),$e=ae.map(re=>`<option value="${o(re.modelId)}">${o(re.displayName)} (${o(re.modelId)})</option>`).join("");if(S.innerHTML=`${$e}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,de){let re=ae.find(Ie=>Ie.modelId.toLowerCase()===O.toLowerCase());S.value=re.modelId,m.classList.add("hidden"),E.value=""}else O?(S.value="__custom__",m.classList.remove("hidden"),E.value=O):ae.length>0&&(S.value=ae[0].modelId,m.classList.add("hidden"))},Me=()=>{if(!W)return;let j=tt(W.snapshot.tags||[]);if(j.length===0){I.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}I.innerHTML=j.map(({tag:O,depth:ae})=>{let de=he.has(O.id)?"checked":"",$e=[O.defaultModel?`\u6A21\u578B:${O.defaultModel}`:"",O.defaultVerifyPreset?`\u9A8C\u8BC1:${O.defaultVerifyPreset}`:"",O.defaultRequireWalkthrough===!0?"\u9700WT":O.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ae*14+4}px;">
          <input type="checkbox" value="${O.id}" ${de} />
          <span class="color-dot" style="background:${o(O.color)};"></span>
          <span>${o(O.name)}</span>
          ${$e?`<span class="task-id">(${o($e)})</span>`:""}
        </label>
      `}).join(""),I.querySelectorAll('input[type="checkbox"]').forEach(O=>{O.onchange=()=>{let ae=Number(O.value);O.checked?he.add(ae):he.delete(ae),!X&&W&&Ce(W.snapshot.tags)}})},Ce=j=>{let O=new Map(j.map(re=>[re.id,re])),ae=null,de=null,$e=null;for(let re of he){let Ie=re,J=new Set;for(;Ie&&!J.has(Ie);){J.add(Ie);let K=O.get(Ie);if(!K)break;!ae&&K.defaultModel&&(ae=K.defaultModel),!de&&K.defaultVerifyPreset&&(de=K.defaultVerifyPreset),$e===null&&typeof K.defaultRequireWalkthrough=="boolean"&&($e=K.defaultRequireWalkthrough),Ie=K.parentId}}if(!p&&ae&&oe(y.value,ae),!N&&de&&(P.value=de),!te){let re=!!h.value;k.checked=re?!1:$e!==null?$e:!!W?.config?.requireWalkthroughByDefault}},ye=()=>{if(!W)return;let j=W.snapshot.tasks,O=new Map((W.snapshot.tags||[]).map(J=>[J.id,J])),ae=new Map(j.map(J=>[J.id,J])),de=A.value.trim().toLowerCase(),$e=L.checked,re=X?.id??-1;Z.size===0?x.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(x.innerHTML=[...Z].map(J=>{let K=ae.get(J),ze=K?`#${K.id} ${K.title}`:`#${J}`;return`<span class="chip">#${J} ${o(K?K.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${J}" title="${o(ze)}">\xD7</button></span>`}).join(""),x.querySelectorAll("[data-remove-dep]").forEach(J=>{J.onclick=()=>{Z.delete(Number(J.dataset.removeDep)),ye()}}));let Ie=j.filter(J=>!J.isArchived&&J.id!==re&&J.status!=="Cancelled").filter(J=>$e||J.status!=="Done"||Z.has(J.id)).filter(J=>{if(!de)return!0;let K=de.startsWith("#")?de.slice(1):de,ze=(J.tagIds||[]).map(me=>O.get(me)?.name||"").join(" ").toLowerCase();return String(J.id).includes(K)||J.title.toLowerCase().includes(de)||(De[J.status]||J.status).toLowerCase().includes(de)||ze.includes(de)}).sort((J,K)=>{let ze=J.status==="Done"?1:0,me=K.status==="Done"?1:0;return ze!==me?ze-me:K.id-J.id});w.innerHTML=Ie.length>0?Ie.slice(0,80).map(J=>{let K=Z.has(J.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${J.id}" ${K} />
              <span class="status-badge st-${o(J.status)}">${o(De[J.status]||J.status)}</span>
              <span class="task-key task-key-sm">#${J.id}</span>
              <span class="picker-text">${o(J.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',w.querySelectorAll('input[type="checkbox"]').forEach(J=>{J.onchange=()=>{let K=Number(J.value);J.checked?Z.add(K):Z.delete(K),ye()}})};y.onchange=()=>{let j=S.value==="__custom__"?E.value.trim():S.value;oe(y.value,j)},S.onchange=()=>{p=!0,S.value==="__custom__"?(m.classList.remove("hidden"),E.focus()):m.classList.add("hidden")},P.onchange=()=>{N=!0},h.onchange=()=>{!X&&W&&Ce(W.snapshot.tags)},A.oninput=ye,L.onchange=ye;let le=(j,O,ae,de,$e,re)=>{W=j,y.innerHTML=j.adapters.map(K=>`<option value="${o(K.name)}">${o(K.displayName||K.name)} (${K.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),y.value=de;let Ie=[...new Set(["default",...j.config.verifyPresets||[],"skip"])];P.innerHTML=Ie.map(K=>`<option value="${o(K)}">${K==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":K==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(K)}</option>`).join(""),P.value=Ie.includes(re)?re:"default";let J=j.snapshot.tasks.filter(K=>!K.isArchived&&K.id!==O&&K.status!=="Cancelled");h.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...J.map(K=>`<option value="${K.id}">#${K.id} [${o(De[K.status]||K.status)}] ${o(K.title)}</option>`)].join(""),h.value=ae?String(ae):"",oe(de,$e),A.value="",L.checked=!1,R.checked=!1,Me(),ye()},Pe=(j,O=null)=>{X=null,p=!1,N=!1,te=!1,Z=new Set,he=new Set,ee=[],H=new Set,Q=0,s.textContent=O?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${O}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",$.textContent="\u521B\u5EFA\u5DE5\u5355",F.classList.remove("hidden"),i.reset(),l.value="50",d.value="AutoImplement",g.value=j.config.autoMergeByDefault?"true":"false",k.checked=O?!1:!!j.config.requireWalkthroughByDefault,u.checked=!0,le(j,null,O,Ye(j),j.config.defaultModel||"pro","default"),V(),se=C(),xe("taskModal",{focusSelector:"#inTitle"})},Se=(j,O,ae)=>{if(X=O,p=!0,N=!0,te=!0,Z=new Set(O.dependencyIds||[]),he=new Set(O.tagIds||[]),ee=ae?[...ae]:[],H=new Set,Q=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${O.id}`,$.textContent="\u4FDD\u5B58\u4FEE\u6539",F.classList.add("hidden"),a.value=O.title,r.value=O.description,l.value=String(O.priority),d.value=O.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",g.value=O.autoMerge?"true":"false",k.checked=!!O.requireWalkthrough,le(j,O.id,O.parentTaskId??null,O.adapterName,O.model,O.verifyPreset),V(),se=C(),xe("taskModal",{focusSelector:"#inTitle"}),!ae){let de=O.id;e.getTask(de).then($e=>{if(X?.id===de&&$e.detail.attachments){let re=ee.filter(Ie=>H.has(Ie.id));ee=[...$e.detail.attachments,...re],V(),se=C()}}).catch(()=>{})}},Ge=()=>{let j=[...H];H.clear();for(let O of j)e.deleteAttachment(O).catch(()=>{})},ke=()=>{Ge(),ge("taskModal"),X=null,ee=[]};return Ee({id:"taskModal",onClose:ke,hasUnsavedChanges:_,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ke,document.getElementById("cancelTaskModalBtn").onclick=ke,i.addEventListener("submit",j=>{j.preventDefault(),(async()=>{try{let O=y.value,ae=S.value==="__custom__",de=ae?E.value.trim():S.value;if(!de){v("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ae&&R.checked&&await e.saveModel(O,de,de,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),Q>0){v("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let $e=h.value,re=$e?Number($e):void 0,Ie=ee.map(K=>K.id),J={title:a.value.trim(),description:r.value.trim(),priority:Number(l.value),executionMode:d.value,autoMerge:g.value==="true",requireWalkthrough:k.checked,adapterName:O,model:de,verifyPreset:P.value,dependencyIds:[...Z],tagIds:[...he],attachmentIds:Ie};if(X)re?J.parentTaskId=re:J.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(X.status)||delete J.dependencyIds,await e.updateTask(X.id,J),H.clear(),v(`\u5DE5\u5355 #${X.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{re&&(J.parentTaskId=re),J.publishImmediately=u.checked;let K=await e.createTask(J);H.clear(),v(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${K.id}`)}ke(),await t()}catch(O){v(`\u64CD\u4F5C\u5931\u8D25\uFF1A${O.message}`)}})()}),{openCreate:Pe,openEdit:Se,close:ke}}var Is="agentboard.theme",yn=new Set,lt=$a(),Ms=null,Ss=!1;function $a(){try{let e=window.localStorage.getItem(Is);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function wa(e){try{window.localStorage.setItem(Is,e)}catch{}}function Es(){return lt}function kn(){return lt==="light"||lt==="dark"?lt:Ms||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function bn(){let e=kn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=lt,t.style.colorScheme=e;for(let n of yn)n(e,lt);return e}function Bs(){if(!Ss&&(Ss=!0,bn(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{lt==="system"&&bn()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Cs(e){return lt=e,wa(e),bn()}function Ls(e){return yn.add(e),()=>yn.delete(e)}function Tn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var xa=new Set(["Draft","Blocked","Queued"]),Pa=new Set(["Planning","Running","Waiting","MergeQueued"]),Ma=new Set(["Done","Cancelled"]),As=8,je=null;function Nt(e){je&&je.container===e&&(e.removeEventListener("scroll",je.onScroll),e.removeEventListener("click",je.onClick),e.removeEventListener("keydown",je.onKeyDown),je.resizeObserver&&je.resizeObserver.disconnect(),je.scrollRafId!==null&&window.cancelAnimationFrame(je.scrollRafId),je.measureRafId!==null&&window.cancelAnimationFrame(je.measureRafId),je=null),delete e.dataset.vboardMounted}function Ns(e,t){let n=je;if(!n||n.container!==e)return;let s=n.items.findIndex(a=>a.kind==="section-head"&&a.section===t);if(s<0)return;let i=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Os(e,t,n,s){let{snapshot:i,mergeQueue:a}=t,r=new Map(i.tags.map(W=>[W.id,W])),l=new Map;for(let W of i.scheduledTasks||[])if(W.hasOverlapWarning&&W.lastTaskId){let X=l.get(W.lastTaskId)||[];X.push(W),l.set(W.lastTaskId,X)}let d=new Set(i.staleSessionTaskIds||[]),g=i.sessionActivities||{},h=i.unreadMessageCounts||{},y=Ha(i.tasks,i.subtaskProgressByTaskId),S=Vn(t.testQueue),m=zn(a),E=a?.active??null,R=new Map(i.tasks.map(W=>[W.id,W])),P=i.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:R,tagById:r,blockingSchedulesByTaskId:l,staleSet:d,sessionActivities:g,unreadCounts:h,subtaskProgressMap:y,testRunByTaskMap:S,mergeEntryByTaskMap:m,activeMerge:E,statusEnteredAtByTask:P,collapsedTaskIds:n.collapsedTaskIds},F=i.tasks.filter(W=>!W.isArchived&&(W.status==="Failed"||W.status==="PlanReady")).sort((W,X)=>{let Z=Hs(W,P),he=Hs(X,P);return Z-he||W.id-X.id}),u=i.tasks.filter(W=>!W.isArchived&&W.status!=="Failed"&&W.status!=="PlanReady"),I=Ds(u),A=Fs(I),L=u.filter(W=>xa.has(W.status)).length,x=u.filter(W=>Pa.has(W.status)).length,w=u.filter(W=>Ma.has(W.status)).length,$=u.filter(W=>W.status==="Done").map(W=>W.id),M=i.tasks.filter(W=>!!W.isArchived),b=n.archivedSectionExpanded?M.length:i.archivedTaskCount??M.length,B=n.archivedSectionExpanded?Ds(M):[],D=Fs(B),z=Sa(e,k,s),ie=e.clientWidth||window.innerWidth||1024;z.lastContainerWidth>0&&Math.abs(ie-z.lastContainerWidth)>12&&z.measuredHeights.clear(),z.lastContainerWidth=ie,z.ctx=k,z.callbacks=s,z.mainParentIds=A,z.archivedParentIds=D,z.doneIds=$;let ue=Ia({attentionTasks:F,mainTasksCount:u.length,mainForest:I,mainParentIds:A,notStartedCount:L,inProgressCount:x,completedCount:w,doneIds:$,archivedCountDisplay:b,archivedForest:B,archivedParentIds:D,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,containerWidth:ie});z.items=ue,wn(z),sn(z,!0)}function Sa(e,t,n){if(je&&je.container===e&&e.dataset.vboardMounted==="1")return je;Nt(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),a={container:e,spacerEl:s,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{a.scrollRafId===null&&(a.scrollRafId=window.requestAnimationFrame(()=>{a.scrollRafId=null,sn(a,!1)}))},onClick:r=>La(r,a),onKeyDown:r=>Aa(r,a)};return e.addEventListener("scroll",a.onScroll,{passive:!0}),e.addEventListener("click",a.onClick),e.addEventListener("keydown",a.onKeyDown),typeof ResizeObserver<"u"&&(a.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-a.lastContainerWidth)>12?(a.lastContainerWidth=r,a.measuredHeights.clear(),wn(a),sn(a,!0)):sn(a,!1)}),a.resizeObserver.observe(e)),je=a,a}function Ia(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:i,mainParentIds:a,notStartedCount:r,inProgressCount:l,completedCount:d,doneIds:g,archivedCountDisplay:h,archivedForest:y,archivedParentIds:S,archivedExpanded:m,collapsedTaskIds:E,containerWidth:R}=e,P=n.filter(u=>u.status==="Failed").length,k=n.filter(u=>u.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${P>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${P}</span>`:""}
          ${k>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${k}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${Y("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((u,I)=>{t.push({kind:"task-row",key:`task:att:${u.id}`,section:"attention",task:u,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:I===n.length-1,estimatedHeight:$n(u,R)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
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
          ${g.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${Y("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${g.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let F=Rs(i,E);if(F.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):F.forEach((u,I)=>{t.push({kind:"task-row",key:`task:main:${u.node.task.id}`,section:"main",task:u.node.task,depth:u.depth,hasChildren:u.hasChildren,isExpanded:u.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:u.node.parentInSameSection,isLastInSection:I===F.length-1,estimatedHeight:$n(u.node.task,R)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:m?48:44,isSolo:!m,hasItems:m&&y.length>0,isCollapsed:!m,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${m?"true":"false"}">
        <div class="board-section-title-group">
          <span class="section-collapse-caret">${Y(m?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${h}</span>
          <span class="text-faint">${m?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${m&&S.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${Y("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${Y("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),m){let u=Rs(y,E);u.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):u.forEach((I,A)=>{t.push({kind:"task-row",key:`task:arch:${I.node.task.id}`,section:"archived",task:I.node.task,depth:I.depth,hasChildren:I.hasChildren,isExpanded:I.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:I.node.parentInSameSection,isLastInSection:A===u.length-1,estimatedHeight:$n(I.node.task,R)})})}return t}function $n(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function wn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],i=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Ea(e,t,n){if(n<=0)return 0;let s=0,i=n-1;for(;s<i;){let a=s+i+1>>1;e[a]<=t?s=a:i=a-1}return s}function sn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),a=s+i,r=Ea(e.offsets,s,n),l=r;for(;l<n-1&&e.offsets[l+1]<a;)l++;let d=Math.max(0,r-As),g=Math.min(n-1,l+As);if(!t&&d===e.lastRenderStart&&g===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=g;let h=[];for(let S=d;S<=g;S++)h.push(Ca(e.items[S],e.ctx));let y=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(y)}px, 0)`,e.windowEl.innerHTML=h.join(""),bt(),Ba(e,d)}function Ba(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let d=n[l],g=d.dataset.vkey;if(!g)continue;let h=d.offsetHeight;if(h>0){let y=e.measuredHeights.get(g);(y===void 0||Math.abs(y-h)>=1)&&(e.measuredHeights.set(g,h),i=!0)}}if(!i)return;wn(e);let a=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(a)}px, 0)`;let r=a-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function Ca(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${o(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",g=e.hasItems?"is-has-items":"is-empty",h=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${g} ${h} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let i=Ra(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),a=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${a} ${r}" data-vkey="${o(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function La(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-toggle-tree]");if(s){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(s.dataset.toggleTree));return}let i=n.closest(".card-force-wake");if(i){e.stopPropagation(),t.callbacks.onForceWake(Number(i.dataset.taskId));return}let a=n.closest(".card-archive-btn");if(a){e.stopPropagation(),t.callbacks.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true");return}let r=n.closest(".card-approve-btn");if(r){e.stopPropagation(),t.callbacks.onApprovePlan(Number(r.dataset.taskId));return}let l=n.closest(".card-retry-btn");if(l){e.stopPropagation(),t.callbacks.onRetryTask(Number(l.dataset.taskId));return}let d=n.closest(".card-start-now-btn");if(d){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(d.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let h=[...t.doneIds];if(h.length===0)return;(async()=>await Xe(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(h))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let g=n.closest(".task-row-card");g&&g.dataset.taskId&&t.callbacks.onSelectTask(Number(g.dataset.taskId))}function Aa(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Rs(e,t){let n=[],s=(i,a)=>{for(let r of i){let l=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:a,hasChildren:l,isExpanded:d}),l&&d&&s(r.children,a+1)}};return s(e,0),n}function Hs(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Ds(e){let t=new Map(e.map(d=>[d.id,d])),n=new Map,s=[];for(let d of e)if(d.parentTaskId&&t.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=n.get(d.parentTaskId)||[];g.push(d),n.set(d.parentTaskId,g)}else s.push(d);s.sort((d,g)=>d.id-g.id);for(let d of n.values())d.sort((g,h)=>g.id-h.id);let i=new Set,a=(d,g)=>{i.add(d.id);let h=n.get(d.id)||[],y=[];for(let S of h)i.has(S.id)||y.push(a(S,!0));return{task:d,children:y,parentInSameSection:g}},r=s.map(d=>a(d,!1)),l=e.filter(d=>!i.has(d.id)).sort((d,g)=>d.id-g.id);for(let d of l)i.has(d.id)||r.push(a(d,!1));return r}function Fs(e){let t=[],n=s=>{for(let i of s)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function Ra(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],i=t.staleSet.has(e.id),a=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,g=t.testRunByTaskMap.get(e.id),h=`card-st-${e.status}`,y=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",S=s.length>0?"card-schedule-warn":"",m=e.isArchived?"card-is-archived":"",E="";n.isTreeSection&&(n.hasChildren?E=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${Y(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:E='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let R="";e.status==="Failed"&&e.lastError?R=`<div class="row-excerpt row-excerpt-err" title="${o(e.lastError)}">${o(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(R=`<div class="row-excerpt row-excerpt-warn" title="${o(e.planSummary)}">${o(e.planSummary)}</div>`);let P=[];if(n.showEnteredWait){let L=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,x=Math.max(0,(Date.now()-new Date(L).getTime())/1e3);P.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${Y("clock",12)}
        <span data-live-since="${o(L)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${o(Ne(x))}</span>
      </span>
    `)}if(e.status==="Waiting"){let L=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(x=>`#${x}`).join(","):"\u4FE1\u7BB1";P.push(`
      <span class="telemetry-pill is-wait" title="${o(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${Y("clock",12)}
        <span>\u7B49 ${o(L)} \xB7 ${o(zt(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let k=Gt(t.subtaskProgressMap.get(e.id),"row");if(k&&P.push(k),e.status==="MergeQueued"){let L=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,x=t.mergeEntryByTaskMap.get(e.id),w=Jt(L,x,g);w&&P.push(`<div class="row-progress-slot">${w}</div>`)}else{let L=At(g,e.status,!0);L&&P.push(`<div class="row-progress-slot">${L}</div>`)}let F=Fa(a,i);F&&P.push(F);let u=[];e.parentTaskId&&!n.parentInSameSection&&u.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${Y("arrow-up",10)}#${e.parentTaskId}</span>`),r>0&&u.push(`<span class="tag tag-msg">${Y("mail",11)}<span>${r}</span></span>`),l>0&&u.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${Y("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?u.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${Y("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${Y("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&u.push(`<span class="tag" title="Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${Y("file-text",11)}<span>WT</span></span>`),d&&u.push(`<span class="tag tag-warn">${Y("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let L of s)u.push(`<span class="tag tag-err" title="${o(L.overlapWarningMessage||"")}">${Y("alert",11)}<span>\u963B\u585E:${o(L.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&u.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&u.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(L=>`#${L}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?u.push(`<span class="tag tag-hash">${o(dt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&u.push(`<span class="tag tag-branch">\u5206\u652F@${o(dt(e.deliveredBranchHash))}</span>`);let I=(e.tagIds||[]).map(L=>t.tagById.get(L)).filter(L=>!!L);for(let L of I.slice(0,2))u.push(`<span class="tag tag-custom" style="border-color:${o(L.color)};color:${o(L.color)};">${o(L.name)}</span>`);I.length>2&&u.push(`<span class="tag">+${I.length-2}</span>`);let A=[];return!e.isArchived&&Da(e,t)&&A.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${Y("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&A.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${Y("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&A.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${Y("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&A.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${Y("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&A.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${Y("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&A.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${Y("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${h} ${S} ${m}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        ${E}
        <span class="task-key ${y}">#${e.id}</span>
        <span class="status-badge st-${o(e.status)}">${o(De[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${o(e.title)}">${o(e.title)}</div>
          ${R}
        </div>
      </div>
      <div class="row-center">
        ${P.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${u.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${o(e.model)}">P${e.priority} \xB7 ${o(e.model)}</span>
        ${A.length>0?`<div class="row-actions">${A.join("")}</div>`:""}
      </div>
    </article>
  `}function Ha(e,t){let n=new Map;if(t){for(let[i,a]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&a&&a.totalCount>0&&n.set(r,a)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let a=s.get(i.parentTaskId)||[];a.push(i),s.set(i.parentTaskId,a)}for(let[i,a]of s.entries()){let r=Kt(a);r&&n.set(i,r)}return n}function Da(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Fa(e,t){let n=e?.detail?` title="${o(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${Y("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${Y("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${Y("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${Y("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${Y("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${Y("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${Y("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${Y("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var xn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Pn=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Mn=80,mt=new Set,Ke="full",Ws="",qs=0,Us=0,Be=0,qe=0,Sn=0,Ot=null,Na=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Oa(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),a=s/i,r=Pn[Pn.length-1];for(let h of Pn)if(h>=a){r=h;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,g=[];for(let h=d;h<=t;h+=r){let y=(h-e)/s*100;y>=0&&y<=100&&g.push({ms:h,pct:y,label:Vt(h,l)})}return(g.length===0||g[0].pct>14)&&g.unshift({ms:e,pct:0,label:Vt(e,l)}),g[g.length-1].pct<86&&g.push({ms:t,pct:100,label:Vt(t,l)}),g}function js(e,t,n,s){Ot&&(Ot.disconnect(),Ot=null),e.className="timeline-page";let i=new Map(n.map(C=>[C.id,C])),a=new Date(t.windowStartUtc).getTime(),r=Math.max(a+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;Ws!==l||qe<=Be||Be<a-12e4||qe>r+3e5?(Ws=l,Be=a,qe=r):Math.abs(qe-Us)<9e4&&Math.abs(Be-qs)<9e4?(Be=a,qe=r):(Be=Math.max(a,Math.min(Be,r-6e4)),qe=Math.min(r,Math.max(Be+6e4,qe))),qs=a,Us=r;let d=t.excludedArchivedTaskCount??0,g=Na.map(C=>`
    <button type="button" class="view-btn ${s.rangePreset===C.key?"active":""}" data-tl-range="${C.key}">${C.label}</button>
  `).join(""),h=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${d>0?` (${d})`:""}</button>`,y=xn.map(C=>`
      <button type="button" class="legend-item legend-toggle ${mt.has(C.key)?"is-hidden":""}" data-series-toggle="${C.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${C.swatchClass}" style="border-top-color:${C.color};"></i>
        <span>${o(C.label)}</span>
      </button>
    `).join(""),S=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(C=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${ft[C]};"></i>
      ${o(De[C])}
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
        ${h}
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
            <button type="button" class="view-btn ${Ke==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${Ke==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${Ke==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ke==="mini"?"is-mini":Ke==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${S}
    </div>
  `;let m=e.querySelector("#tlWorkspace"),E=e.querySelector("#tlChartBand"),R=e.querySelector("#tlYAxisCol"),P=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),F=e.querySelector("#tlTopTicks"),u=e.querySelector("#tlBottomTicks"),I=e.querySelector("#tlScroll"),A=e.querySelector("#tlRowsHost"),L=e.querySelector("#tlCrosshairLine"),x=e.querySelector("#tlCrosshairPill"),w=e.querySelector("#tlChartTooltip"),$=Date.now(),M=t.concurrencySeries||[],b=M.map(C=>new Date(C.atUtc).getTime()),B=[],D=()=>k.getBoundingClientRect(),z=()=>window.innerWidth<=640?60:44,ie=()=>{let C=Math.max(240,k.clientWidth||640);B=Oa(Be,qe,C);let _=B.map((V,ce)=>`<span class="tl-tick-label ${ce===0&&V.pct<4?"is-first":ce===B.length-1&&V.pct>96?"is-last":""}" style="left:${V.pct.toFixed(3)}%;">${o(V.label)}</span>`).join("");F.innerHTML=_,u.innerHTML=_},ue=()=>{if(Ke==="collapsed")return;let C=Math.max(240,Math.floor(P.clientWidth||k.clientWidth||640)),_=Ke==="mini"?64:154,V=10,oe=Math.max(24,_-V-8),Me=Math.max(1,qe-Be),Ce=xn.filter(me=>!mt.has(me.key)),ye=M.reduce((me,fe)=>Math.max(me,fe.activeExecutionCount,fe.activeTestCount??0,fe.queuedTestCount??0,fe.waitingCount,fe.mergeQueuedCount,fe.planReadyCount),0),le=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ye+1,2),Pe=me=>(me-Be)/Me*C,Se=me=>V+oe-me/le*oe;R.innerHTML=`<span>${le}</span>${Ke==="full"?`<span>${Math.round(le/2)}</span>`:""}<span>0</span>`;let Ge=oe/le,ke=Math.min(3.2,Math.max(1.8,Ge*.22)),j=V+2,O=V+oe-1.5,ae=new Map;for(let me of Ce)ae.set(me.key,new Array(M.length));for(let me=0;me<M.length;me++){let fe=M[me],_e=new Map;for(let Re of Ce){let He=Re.pick(fe),Ae=_e.get(He)||[];Ae.push(Re),_e.set(He,Ae)}for(let[Re,He]of _e.entries()){let Ae=Se(Re),f=He.length;for(let we=0;we<f;we++){let Ve=Ae;f>1?Ve=Re===0?O-(f-1-we)*ke:Ae+(we-(f-1)/2)*ke:Re===0&&(Ve=O),ae.get(He[we].key)[me]=Math.max(j,Math.min(O,Ve))}}}let de=me=>{if(M.length===0)return"";let fe=ae.get(me.key);if(!fe||fe.length===0)return"";let _e=`M ${Pe(b[0]).toFixed(1)} ${fe[0].toFixed(1)}`;for(let Re=1;Re<M.length;Re++){let He=fe[Re-1].toFixed(1),Ae=Pe(b[Re]).toFixed(1),f=fe[Re].toFixed(1);_e+=` L ${Ae} ${He} L ${Ae} ${f}`}return _e},$e=()=>{if(M.length===0||mt.has("active"))return"";let me=`M ${Pe(b[0]).toFixed(1)} ${Se(M[0].activeExecutionCount).toFixed(1)}`;for(let He=1;He<M.length;He++){let Ae=Se(M[He-1].activeExecutionCount).toFixed(1),f=Pe(b[He]).toFixed(1),we=Se(M[He].activeExecutionCount).toFixed(1);me+=` L ${f} ${Ae} L ${f} ${we}`}let fe=Pe(b[M.length-1]).toFixed(1),_e=Pe(b[0]).toFixed(1),Re=(V+oe).toFixed(1);return`${me} L ${fe} ${Re} L ${_e} ${Re} Z`},re=B.map(me=>{let fe=me.pct/100*C;return`<line x1="${fe.toFixed(1)}" y1="${V}" x2="${fe.toFixed(1)}" y2="${(V+oe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ie=[0,Math.round(le/2),le].filter((me,fe,_e)=>_e.indexOf(me)===fe).map(me=>{let fe=Se(me);return`<line x1="0" y1="${fe.toFixed(1)}" x2="${C}" y2="${fe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),J=Se(t.maxConcurrency),K=$e(),ze=Ce.map(me=>{let fe=de(me);if(!fe)return"";let _e=me.dashArray?` stroke-dasharray="${me.dashArray}"`:"";return`<path d="${fe}" fill="none" stroke="${me.color}" stroke-width="${me.strokeWidth}"${_e} stroke-linejoin="round" stroke-linecap="round" />`}).join("");P.innerHTML=`
      <svg width="${C}" height="${_}" viewBox="0 0 ${C} ${_}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ie}
        ${re}
        <line x1="0" y1="${J.toFixed(1)}" x2="${C}" y2="${J.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${K?`<path d="${K}" fill="rgba(94,139,255,0.14)" />`:""}
        ${ze}
      </svg>
    `},W=()=>{let C=t.tasks.length;if(C===0){A.style.paddingTop="0px",A.style.paddingBottom="0px",A.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let _=z(),V=Math.max(1,qe-Be),ce=C>Mn,oe=0,Me=C;if(ce){let le=I.clientHeight||480,Pe=Math.ceil(le/_);oe=Math.max(0,Math.floor(I.scrollTop/_)-8),Me=Math.min(C,oe+Pe+16),A.style.paddingTop=`${oe*_}px`,A.style.paddingBottom=`${Math.max(0,C-Me)*_}px`}else A.style.paddingTop="0px",A.style.paddingBottom="0px";let Ce=B.map(le=>`<span class="gantt-gridline" style="left:${le.pct.toFixed(3)}%;"></span>`).join(""),ye=t.tasks.slice(oe,Me);A.innerHTML=ye.map(le=>{let Pe=le.tagIds.slice(0,1).map(ke=>{let j=i.get(ke);return j?`<span class="tag tag-custom" style="border-color:${o(j.color)};color:${o(j.color)};">${o(j.name)}</span>`:""}).join(""),Se=le.spans.map(ke=>{let j=new Date(ke.startedAtUtc).getTime(),O=ke.endedAtUtc?new Date(ke.endedAtUtc).getTime():$;if(O<=Be||j>=qe)return"";let ae=Math.max(Be,j),de=Math.min(qe,O);if(de<=ae)return"";let $e=(ae-Be)/V*100,re=Math.max(.45,(de-ae)/V*100),Ie=ft[ke.status]||"#64748b",J=Math.max(0,(O-j)/1e3),K=`${De[ke.status]||ke.status}\uFF08\u7B2C ${ke.attempt} \u6B21\uFF09
${Le(ke.startedAtUtc)} ~ ${ke.endedAtUtc?Le(ke.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Ne(J)}${ke.note?`
\u8BF4\u660E\uFF1A${ke.note}`:""}`;return`<div class="gantt-seg" style="left:${$e.toFixed(3)}%;width:${re.toFixed(3)}%;background:${Ie};" title="${o(K)}"></div>`}).join(""),Ge=le.currentStatus==="Failed"?"task-key-err":le.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${le.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Ge}">#${le.taskId}</span>
              <span class="gantt-title" title="${o(le.title)}">${o(le.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${o(le.currentStatus)}" style="padding:1px 6px;font-size:10px;">${o(De[le.currentStatus]||le.currentStatus)}</span>
              ${Pe}
            </div>
          </div>
          <div class="gantt-track">
            ${Ce}
            <div class="gantt-bar-wrap">${Se}</div>
          </div>
        </div>
      `}).join("")},X=()=>{ie(),ue(),W()},Z=(C,_)=>{let V=D(),ce=m.getBoundingClientRect();if(V.width<=0)return;let oe=C-V.left;if(oe<0||oe>V.width){he();return}let Me=V.left-ce.left+oe,Ce=(Ke==="collapsed"?k:E).getBoundingClientRect().top-ce.top,ye=I.getBoundingClientRect().bottom-ce.top;L.style.top=`${Math.max(0,Math.round(Ce))}px`,L.style.height=`${Math.max(0,Math.round(ye-Ce))}px`,L.style.transform=`translateX(${Me.toFixed(1)}px)`,L.classList.remove("hidden");let le=oe/V.width,Pe=Be+le*(qe-Be);x.textContent=un(Pe);let Se=Math.max(58,Math.min(V.width-58,oe));if(x.style.left=`${Se.toFixed(0)}px`,x.classList.remove("hidden"),_&&M.length>0&&Ke!=="collapsed"){let Ge=0;for(let re=0;re<b.length&&b[re]<=Pe;re++)Ge=re;let ke=M[Ge],j=xn.map(re=>`
        <div class="chart-tooltip-row" ${mt.has(re.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${re.color};"></i>${o(re.label)}</span>
          <span class="chart-tooltip-val">${re.pick(ke)}</span>
        </div>
      `).join("");w.innerHTML=`
        <div class="chart-tooltip-time">${o(un(Pe))}</div>
        ${j}
      `,w.classList.remove("hidden");let O=w.offsetWidth||180,ae=E.getBoundingClientRect().top-ce.top+8,de=Me+12,$e=de+O>ce.width-8?Math.max(8,Me-O-12):de;w.style.top=`${Math.round(ae)}px`,w.style.left=`${Math.round($e)}px`}else w.classList.add("hidden")},he=()=>{L.classList.add("hidden"),x.classList.add("hidden"),w.classList.add("hidden")},ee=(C,_=.5)=>{let V=Math.max(6e4,r-a),ce=qe-Be,oe=Math.min(V,6e4),Me=Math.max(oe,Math.min(V,ce*C)),ye=Be+ce*_-Me*_,le=ye+Me;ye<a&&(ye=a,le=Math.min(r,ye+Me)),le>r&&(le=r,ye=Math.max(a,le-Me)),Be=ye,qe=le,X()},H=()=>{Be=a,qe=r,X()},Q=e.querySelector("#tlToggleArchivedBtn");Q&&(Q.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(C=>{C.onclick=()=>{let _=C.dataset.tlRange;_&&_!==s.rangePreset&&s.onChangeRangePreset(_)}}),e.querySelectorAll("[data-series-toggle]").forEach(C=>{C.onclick=()=>{let _=C.dataset.seriesToggle;mt.has(_)?(mt.delete(_),C.classList.remove("is-hidden")):(mt.add(_),C.classList.add("is-hidden")),ue()}}),e.querySelectorAll("[data-chart-mode]").forEach(C=>{C.onclick=()=>{Ke=C.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(_=>_.classList.toggle("active",_===C)),E.classList.toggle("is-mini",Ke==="mini"),E.classList.toggle("is-collapsed",Ke==="collapsed"),X()}}),e.querySelector("#tlZoomInBtn").onclick=()=>ee(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>ee(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>H(),k.ondblclick=()=>H();let p=null,N=0,te=0;k.onmousedown=C=>{p=C.clientX,N=Be,te=qe;let _=ce=>{if(p===null)return;let oe=Math.max(1,k.clientWidth),Me=ce.clientX-p,Ce=te-N,ye=-(Me/oe)*Ce,le=N+ye,Pe=te+ye;le<a&&(le=a,Pe=a+Ce),Pe>r&&(Pe=r,le=Math.max(a,r-Ce)),Be=le,qe=Pe,X()},V=()=>{p=null,window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",V)};window.addEventListener("mousemove",_),window.addEventListener("mouseup",V)};let se=(C,_)=>{if(_&&!C.ctrlKey&&!C.metaKey)return;C.preventDefault();let V=D(),ce=V.width>0?Math.max(0,Math.min(1,(C.clientX-V.left)/V.width)):.5;ee(C.deltaY>0?1.35:.74,ce)};if(k.addEventListener("wheel",C=>se(C,!1),{passive:!1}),m.addEventListener("wheel",C=>se(C,!0),{passive:!1}),P.onmousemove=C=>Z(C.clientX,!0),I.onmousemove=C=>Z(C.clientX,!1),m.onmouseleave=()=>he(),A.onclick=C=>{let _=C.target.closest(".gantt-row");_&&_.dataset.taskId&&s.onSelectTask(Number(_.dataset.taskId))},I.onscroll=()=>{Sn=I.scrollTop,t.tasks.length>Mn&&W()},X(),I.scrollTop=Sn,t.tasks.length>Mn&&Sn>0&&W(),typeof ResizeObserver<"u"){let C=Math.floor(k.clientWidth);Ot=new ResizeObserver(()=>{let _=Math.floor(k.clientWidth);_>0&&Math.abs(_-C)>=6&&(C=_,X())}),Ot.observe(k)}}function _s(e){Bs();let t=null,n=null,s=null,i="board",a=!1,r=new Set,l=!0,d="24h",g=new Map,h=0,y=!1,S,m="",E="",R=null,P=!1,k={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},F=document.getElementById("mainContent"),u=document.getElementById("systemAlertBar"),I=document.getElementById("repoPopover"),A=document.getElementById("queuePopover"),L=document.getElementById("resourcePopover"),x=document.getElementById("toolsMenuPopover"),w=document.getElementById("filterPopover"),$=document.getElementById("repoBadge"),M=document.querySelector(".view-switch"),b=document.getElementById("queuePillBtn"),B=document.getElementById("resourcePillBtn"),D=document.getElementById("toolsMenuBtn"),z=document.getElementById("moreFilterBtn"),ie=document.getElementById("refreshBtn"),ue=document.getElementById("createBtn"),W=document.querySelector(".filterbar"),X=document.getElementById("filterTimePreset"),Z=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),ee=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),Q=document.getElementById("filterTagSelect"),p=document.getElementById("filterIncludeChildTags"),N=document.getElementById("filterSearch"),te=document.getElementById("filterCountBadge"),se=document.getElementById("clearFilterBtn"),C=document.getElementById("activeFilterCount"),_=document.getElementById("archiveBoxBtn"),V=()=>{ie.innerHTML=`${Y("refresh",13)}<span>\u5237\u65B0</span>`,ue.innerHTML=`${Y("plus",13)}<span>\u65B0\u5EFA</span>`,x.querySelectorAll("[data-menu-icon]").forEach(T=>{let q=T.dataset.menuIcon;if(q){let U=T.textContent||"";T.innerHTML=`${Y(q,14)}<span>${o(U)}</span>`}});let c={system:"monitor",light:"sun",dark:"moon"};x.querySelectorAll("[data-theme-pref]").forEach(T=>{let q=T.dataset.themePref,U=T.textContent||"";T.innerHTML=`${Y(c[q],12)}<span>${o(U)}</span>`})},ce=()=>{let c=Es(),T=kn();x.querySelectorAll("[data-theme-pref]").forEach(q=>{q.classList.toggle("active",q.dataset.themePref===c)}),D.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Tn(c,T)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};V(),ce(),Ls(()=>{ce(),i==="timeline"&&t&&n&&K(t)&&fe()}),x.querySelectorAll("[data-theme-pref]").forEach(c=>{c.onclick=()=>{let T=c.dataset.themePref,q=Cs(T);v(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Tn(T,q)}`)}}),cs();let oe=c=>{for(let T of[I,A,L,x,w])T!==c&&T.classList.add("hidden")},Me=()=>{ye(),a=!1,r.clear(),g.clear(),k.selectedTagId=null,k.search="",Q.value="",N.value="",n=null,m="",E=""},Ce=ks(e,{onRepositoryChanged:async()=>{Me(),await f(!1,!0)},onUserConfigUpdated:async()=>{await f(!1,!0)}}),ye=()=>{s=null,Xn(),ge("detailDrawer")};Ee({id:"detailDrawer",onClose:ye,hasUnsavedChanges:es,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"attachModal",onClose:()=>ge("attachModal"),hasUnsavedChanges:()=>{let c=document.getElementById("attachModal");if(!c||c.classList.contains("hidden"))return!1;let T=document.getElementById("inAttachSessionId").value.trim(),q=document.getElementById("inAttachTitle").value.trim(),U=document.getElementById("inAttachDesc").value.trim();return!!(T||q||U)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Ee({id:"perfPlanModal",onClose:()=>ge("perfPlanModal")}),Ee({id:"fastForwardModal",onClose:()=>ge("fastForwardModal")});let le=Ps(e,async()=>{await f(!1,!0)}),Pe=xs(e,async()=>{await f(!1,!0)}),Se=ms(e,async()=>{await f(!1,!0)}),Ge=ls(e),ke=us(e),j=Ts(e,async()=>{await f(!1,!0)},c=>{Ae(c,!1)}),O={onSelectTask:c=>{Ae(c,!1)},onUpdateRuntime:async(c,T,q,U,pe)=>{try{await e.updateRuntime(c,T,q,U,pe),pe&&v("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await f(!1,!0)}catch(ve){v(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${ve.message}`)}},onProbeAntigravity:async()=>{try{let c=await e.probeAntigravity();return v(c.message||(c.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await f(!1,!0),c}catch(c){return v(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${c.message}`),null}},onConnectAntigravity:async c=>{try{let T=await e.connectAntigravity(c);return v(T.message||(T.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),T.connected&&await f(!1,!0),T}catch(T){return v(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${T.message}`),null}},onProbeAdapter:async c=>{try{let T=await e.probeAdapter(c),q=T.connected?`${c} \u8FDE\u63A5\u6B63\u5E38`:`${c} \u672A\u8FDE\u63A5`,U=typeof T.syncedModelCount=="number"&&T.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${T.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return v(`${T.message||q}${U}`),await f(!1,!0),T}catch(T){return v(`\u68C0\u6D4B ${c} \u8FDE\u63A5\u5931\u8D25\uFF1A${T.message}`),null}},onRefreshAdapterModels:async c=>{try{let T=await e.refreshAdapterModels(c),q=T.models?.length??0;return v(`\u5DF2\u5237\u65B0 ${T.adapterName||c} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${q} \u4E2A\u6A21\u578B\uFF09`),await f(!1,!0),T}catch(T){return v(`\u5237\u65B0 ${c} \u6A21\u578B\u5931\u8D25\uFF1A${T.message}`),null}},onApplyPerformancePreset:async c=>{try{let T=await e.applyPerformancePreset(c,!1);v(T.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${T.record.presetName}\u300D\uFF1A${T.record.summary}`:`\u9884\u8BBE\u300C${T.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${T.record.errorMessage||T.record.summary}`),await f(!1,!0)}catch(T){v(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${T.message}`)}},onOpenPerformancePlanModal:()=>{oe(),de()},onShowToast:c=>{v(c)}},ae={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async c=>{let T=await e.setPerformancePlanEnabled(c);return await f(!0,!0),T},onSavePreset:async c=>{let T=await e.savePerformancePreset(c);return await f(!0,!0),T.snapshot},onDeletePreset:async c=>{let T=await e.deletePerformancePreset(c);return await f(!0,!0),T},onApplyPreset:async(c,T)=>{let q=await e.applyPerformancePreset(c,T);return await f(!0,!0),q},onSaveRule:async c=>{let T=await e.savePerformanceRule(c);return await f(!0,!0),T.snapshot},onDeleteRule:async c=>{let T=await e.deletePerformanceRule(c);return await f(!0,!0),T},onToggleRule:async(c,T)=>{let q=await e.togglePerformanceRule(c,T);return await f(!0,!0),q.snapshot},onApplyTemplate:async c=>{let T=await e.applyPerformanceTemplate(c);return await f(!0,!0),T},onConfirm:(c,T,q="\u786E\u5B9A",U=!1)=>Xe(T,c,q,U),onShowToast:c=>v(c)};async function de(){xe("perfPlanModal"),t?.performancePlan&&Ue(t.performancePlan,ae);try{let c=await e.getPerformancePlans();Ue(c,ae)}catch(c){v(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${c.message}`)}}function $e(){if(!t||!t.snapshot){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let c=document.getElementById("fastForwardTargetHint");c&&(c.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,xe("fastForwardModal")}async function re(){if(!K(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),a?fe():(a=!0,await f(!1,!0)),window.requestAnimationFrame(()=>{Ns(F,"archived")})}function Ie(c){let T=c.snapshot?(()=>{let{generatedAtUtc:q,...U}=c.snapshot;return U})():null;return JSON.stringify({hasActiveRepository:c.hasActiveRepository!==!1&&!!c.snapshot,activeRepositoryId:c.activeRepositoryId??null,repositories:c.repositories??[],userConfig:c.userConfig??null,snapshot:T,adapters:c.adapters,modelsByAdapter:c.modelsByAdapter,connectedWaiterTaskIds:c.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:c.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:c.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:c.pendingMergeRetryTaskIds,testQueue:c.testQueue,mergeQueue:c.mergeQueue,performancePlan:c.performancePlan})}function J(c,T){if(t){v(`${c}\uFF1A${T}`);return}Nt(F),F.className="tree-page",F.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${o(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${o(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let q=document.getElementById("retryBootBtn");q&&(q.onclick=()=>{f(!1,!0)})}function K(c){return!!(c&&c.hasActiveRepository!==!1&&c.snapshot)}function ze(){if(!t)return;let c=t.repositories||[],T=document.getElementById("menuRepoMgrMeta");T&&(T.textContent=c.length>0?`${c.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let q=document.getElementById("menuPerfPlanMeta");if(q){let be=t.performancePlan;be?be.enabled?be.nextTrigger?q.textContent=`\u4E0B\u6B21 ${be.nextTrigger.displayText}`:q.textContent=be.presets.length>0?`${be.presets.length} \u9884\u8BBE`:"":q.textContent="\u5DF2\u505C\u7528":q.textContent=""}if(!K(t)){$.textContent=c.length>0?`\u9009\u62E9\u4ED3\u5E93 (${c.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",M.classList.add("hidden"),W.classList.add("hidden"),u.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let be=(t.adapters||[]).filter(dn=>dn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${be}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",b.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),_.textContent="\u5DF2\u5F52\u6863 (0)",_.classList.add("hidden"),L.classList.contains("hidden")||en(L,t,O),I.classList.contains("hidden")||nn(I,t,Ve);return}M.classList.remove("hidden"),W.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:U,testQueue:pe,mergeQueue:ve}=t;$.textContent=`${U.repositoryName} \xB7 ${U.baseBranch} \u25BE`;let Qe=Math.max(1,U.totalLogicalProcessors??16),ot=U.testMaxCpuCores??0,$t=ot>0&&ot<Qe?`${ot}\u6838`:"\u6EE1\u6838",gt=document.getElementById("slotLiveDot");gt.className=U.dispatchPaused?"live-dot is-warn":U.activeSlotCount>0?"live-dot is-run":"live-dot";let et=t.performancePlan?.currentMaxCpuPerformancePercent,wt=et!=null&&et<100?` \xB7 CPU ${et}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${U.activeSlotCount}/${U.maxConcurrency} \xB7 ${$t}${wt}`;let rt=t.performancePlan?.recentEvents?.[0];P?rt&&rt.eventId!==R&&(R=rt.eventId,rt.triggerSource==="schedule"&&v(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${rt.presetName}\u300D\uFF1A${rt.summary}`)):(P=!0,R=rt?.eventId||null);let xt=ve?.active,Te=ve?.queued?.length??0,on=pe?.running||[],Wt=pe?.queued?.length??0,qt=document.getElementById("queueLiveDot"),Ut=document.getElementById("queuePillText");if(b.classList.remove("is-active","is-test-running","is-warn"),xt){b.classList.add("is-active"),qt.className="live-dot is-merge";let be=Te+Wt;Ut.textContent=`\u5408\u5165 #${xt.taskId} ${xt.stageLabel}${be>0?` (+${be})`:""}`}else if(on.length>0){b.classList.add("is-test-running"),qt.className="live-dot is-test";let be=on[0],dn=(be.totalStepCount||0)>0?` ${Math.min(be.currentStepIndex||(be.completedStepCount||0)+1,be.totalStepCount)}/${be.totalStepCount}`:"",Gs=be.estimatedRemainingMs?` ~${We(be.estimatedRemainingMs)}`:"",Ln=Math.max(0,on.length-1)+Wt+Te;Ut.textContent=`\u6D4B\u8BD5 #${be.taskId}${dn}${Gs}${Ln>0?` (+${Ln})`:""}`}else Te>0||Wt>0?(b.classList.add("is-warn"),qt.className="live-dot is-warn",Ut.textContent=`\u961F\u5217\u7B49\u5F85 ${Te+Wt}`):(qt.className="live-dot",Ut.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let In=document.getElementById("pauseDispatchBtn");In.innerHTML=U.dispatchPaused?`${Y("play",12)}<span>\u6062\u590D</span>`:`${Y("pause",12)}<span>\u6682\u505C</span>`,In.className=U.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let En=U.scheduledTasks||[],Pt=En.filter(be=>be.hasOverlapWarning),Bn=En.filter(be=>be.enabled).length;document.getElementById("menuScheduleMeta").textContent=Pt.length>0?`\u26A0 ${Pt.length} \u544A\u8B66`:Bn>0?`${Bn} \u542F\u7528`:"";let rn=document.getElementById("toolsAlertBadge");Pt.length>0?(rn.textContent=String(Pt.length),rn.classList.remove("hidden")):rn.classList.add("hidden");let Vs=U.archivedTaskCount??0;_.textContent=`\u5DF2\u5F52\u6863 (${Vs})`,_.classList.toggle("hidden",i!=="board");let zs=tt(U.tags||[]),Qs=k.selectedTagId!==null?String(k.selectedTagId):"";Q.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...zs.map(be=>`<option value="${be.tag.id}">${"\u3000".repeat(be.depth)}${o(be.tag.name)}</option>`)].join(""),Q.value=Qs;let ht=0;k.timePreset!=="all"&&ht++,k.filterTerminalOnly||ht++,k.includeChildTags||ht++,C.textContent=String(ht),C.classList.toggle("hidden",ht===0);let Ks=ht>0||!!k.search.trim()||k.selectedTagId!==null;se.classList.toggle("hidden",!Ks);let ln=U.activeTotalTaskCount??U.tasks.filter(be=>!be.isArchived).length,Cn=U.tasks.filter(be=>!be.isArchived).length;te.textContent=Cn===ln?`\u6D3B\u8DC3 ${ln} \u6761`:`\u663E\u793A ${Cn} / ${ln} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),me(Pt),A.classList.contains("hidden")||hn(A,t,O),L.classList.contains("hidden")||en(L,t,O),I.classList.contains("hidden")||nn(I,t,Ve)}function me(c){if(!t)return;let{snapshot:T}=t,q=[];T.mergeLockTaskId&&q.push(`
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
      `),q.length===0){u.classList.add("hidden"),u.innerHTML="";return}u.classList.remove("hidden"),u.innerHTML=`
      <div class="alert-strip-items">${q.join("")}</div>
      ${c.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,u.querySelectorAll("[data-alert-unlock-lock]").forEach(ve=>{ve.onclick=()=>{let Qe=Number(ve.dataset.alertUnlockLock);(async()=>await Xe(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Qe} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&O.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),u.querySelectorAll("[data-alert-schedule-task]").forEach(ve=>{ve.onclick=()=>{let Qe=Number(ve.dataset.alertScheduleTask);Qe>0?Ae(Qe,!1):t&&j.open(t)}}),u.querySelectorAll("[data-alert-jump-task]").forEach(ve=>{ve.onclick=()=>{Ae(Number(ve.dataset.alertJumpTask),!1)}});let pe=u.querySelector("#alertOpenScheduleBtn");pe&&(pe.onclick=()=>{t&&j.open(t)})}function fe(){if(t){if(ze(),!K(t)){Nt(F),bs(F,t,e,{onRepositoryChanged:async()=>{Me(),await f(!1,!0)},onUserConfigUpdated:async()=>{await f(!1,!0)}});return}i==="board"?Os(F,t,{archivedSectionExpanded:a,collapsedTaskIds:r},{onSelectTask:c=>{Ae(c,!1)},onForceWake:c=>{(async()=>{try{await e.forceWake(c,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),v(`\u5DE5\u5355 #${c} \u5DF2\u5F3A\u5236\u5524\u9192`),await f(!1,!0)}catch(T){v(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${T.message}`)}})()},onApprovePlan:c=>{(async()=>{try{await e.approvePlan(c,!0),v(`\u5DE5\u5355 #${c} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await f(!1,!0)}catch(T){v(`\u6279\u51C6\u5931\u8D25\uFF1A${T.message}`)}})()},onRetryTask:c=>{(async()=>{try{await e.retryTask(c),v(`\u5DE5\u5355 #${c} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await f(!1,!0)}catch(T){v(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${T.message}`)}})()},onStartTaskNow:c=>{(async()=>{try{await e.startTaskNow(c),v(`\u5DE5\u5355 #${c} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await f(!1,!0)}catch(T){v(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${T.message}`)}})()},onArchiveTask:(c,T)=>{(async()=>{try{let q=await e.archiveTask(c,T);v(q.message||(T?`\u5DE5\u5355 #${c} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`)),T&&s===c&&ye(),await f(!1,!0)}catch(q){v(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${q.message}`)}})()},onBulkArchiveDone:c=>{c.length&&(async()=>{v(`\u6B63\u5728\u5F52\u6863 ${c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let T=await e.archiveTasksBatch(c,!0);s!==null&&c.includes(s)&&ye(),v(T.message||`\u5DF2\u5F52\u6863 ${T.archivedTaskCount??c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await f(!1,!0)}catch(T){v(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${T.message}`)}})()},onToggleTreeNode:c=>{r.has(c)?r.delete(c):r.add(c),fe()},onSetTreeCollapsedAll:(c,T)=>{for(let q of c)T?r.add(q):r.delete(q);fe()},onToggleArchivedSection:()=>{a=!a,f(!1,!0)}}):(Nt(F),n?js(F,n,t.snapshot.tags||[],{onSelectTask:c=>{Ae(c,!1)},includeArchived:l,onToggleIncludeArchived:()=>{l=!l,f(!1,!0)},rangePreset:k.timePreset!=="all"?k.timePreset==="custom"?"custom":k.timePreset:d,onChangeRangePreset:c=>{d=c,k.timePreset!=="all"&&(k.timePreset="all",X.value="all",Z.classList.add("hidden")),f(!1,!0)}}):(F.className="tree-page",F.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),bt(),Pe.refresh(t),Se.refresh(t),j.refresh(t)}}function _e(c,T){if(g.delete(c),g.set(c,T),g.size>40){let q=g.keys().next().value;q!==void 0&&g.delete(q)}}function Re(c){let T=t?.snapshot;if(!T)return null;let q=T.tasks||[],U=q.find(Te=>Te.id===c);if(!U)return null;let pe=new Map(q.map(Te=>[Te.id,Te])),ve=new Map((T.tags||[]).map(Te=>[Te.id,Te])),Qe=U.parentTaskId?pe.get(U.parentTaskId)??null:null,ot=q.filter(Te=>Te.parentTaskId===c),$t=q.filter(Te=>(Te.dependencyIds||[]).includes(c)),gt=(U.dependencyIds||[]).map(Te=>pe.get(Te)).filter(Te=>!!Te).map(Te=>({taskId:Te.id,title:Te.title,status:Te.status,mergedCommitHash:Te.mergedCommitHash??null})),et=(U.tagIds||[]).map(Te=>ve.get(Te)).filter(Te=>!!Te),wt=t?.testQueue,xt=[...wt?.running||[],...wt?.queued||[],...wt?.recentCompleted||[]].find(Te=>Te.taskId===c)??null;return{detail:{task:U,parentTask:Qe,subtasks:ot,subtaskProgress:T.subtaskProgressByTaskId?.[String(c)]??null,tags:et,prerequisites:gt,dependents:$t,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:T.unreadMessageCounts?.[String(c)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(c),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(c),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(c),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(c),isStaleSession:(T.staleSessionTaskIds||[]).includes(c),sessionActivity:T.sessionActivities?.[String(c)]??null,latestTestRun:xt}}function He(c){let T=new Map((t?.snapshot.tasks||[]).map(pe=>[pe.id,pe])),q=t?.mergeQueue?.active??null,U=t?.mergeQueue?.queued?.find(pe=>pe.taskId===c.detail.task.id);ts(c,e,{onRefresh:()=>f(!0,!0),onSelectTask:pe=>{Ae(pe,!1)},onEditTask:(pe,ve)=>{t&&le.openEdit(t,pe,ve)},onCreateSubtask:pe=>{t&&le.openCreate(t,pe)},onOpenDocument:pe=>{Ge.openDocument(pe)},onOpenTaskLogs:pe=>{ke.openLiveLogs(pe)},onOpenTestLogFile:pe=>{let ve=pe.startsWith("run-")?`${pe}.log`:`run-${pe}.log`;ke.openLogFile("test",ve)},onCloseDrawer:ye},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:T,activeMerge:q,mergeQueueEntry:U}),bt()}async function Ae(c,T){if(T){let U=document.getElementById("detailDrawer");if(!U||U.classList.contains("hidden"))return}let q=++h;if(s=c,!T){let U=g.get(c),pe=U??Re(c);if(pe&&(He(pe),!U)){let ve=document.getElementById("detailSlotEvents");ve&&(ve.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let U=await e.getTask(c);if(q!==h||s!==c)return;_e(c,U),He(U)}catch(U){!T&&q===h&&s===c&&v(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${U.message}`)}}async function f(c=!1,T=!1){if(!y){y=!0;try{let q=mn(k,a),U=await e.getSnapshot(q),pe=Ie(U),ve=T||!t||pe!==m;t=U,m=pe;let Qe=!1;if(i==="timeline"&&K(t)){let ot=k.timePreset==="all"?{...k,timePreset:d}:k,$t=mn(ot,l),gt=await e.getTimeline($t),et=JSON.stringify(gt);Qe=T||!n||et!==E,n=gt,E=et}ve||Qe?fe():ze(),s!==null&&K(t)&&await Ae(s,!0)}catch(q){let U=q.message||String(q);t?c||v(`\u5237\u65B0\u5931\u8D25\uFF1A${U}`):J("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",U)}finally{y=!1}}}let we=(c,T,q,U="auto")=>{let pe=c.classList.contains("hidden");if(oe(c),!pe){c.classList.add("hidden");return}q&&q(),c.classList.remove("hidden"),hs(c,T,U)},Ve={onSwitchRepo:async c=>{try{let T=await e.switchRepository(c);v(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${T.repository.name}`),Me(),await f(!1,!0)}catch(T){v(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${T.message}`)}},onOpenManager:c=>{Ce.open(t,c)}};$.onclick=c=>{c.stopPropagation(),we(I,$,()=>{t&&nn(I,t,Ve)},"left")},b.onclick=c=>{if(c.stopPropagation(),!K(t)){Ce.open(t,"repos");return}we(A,b,()=>{t&&hn(A,t,O)},"right")},B.onclick=c=>{c.stopPropagation(),we(L,B,()=>{t&&en(L,t,O)},"right")},D.onclick=c=>{c.stopPropagation(),we(x,D,void 0,"right")},z.onclick=c=>{c.stopPropagation(),we(w,z,void 0,"left")},window.addEventListener("resize",()=>oe()),document.addEventListener("click",c=>{let T=c.target;!I.contains(T)&&!A.contains(T)&&!L.contains(T)&&!x.contains(T)&&!w.contains(T)&&oe()}),ie.onclick=()=>{f(!1,!0)},ue.onclick=()=>{oe(),K(t)&&le.openCreate(t,null)},_.onclick=()=>{oe(),re()},document.getElementById("menuRepoMgrBtn").onclick=()=>{oe(),Ce.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{oe(),de()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{oe(),$e()},document.getElementById("menuScheduleBtn").onclick=()=>{oe(),K(t)?j.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{oe(),K(t)?Pe.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{oe(),K(t)?Se.open(t):v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{oe(),ke.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(oe(),!K(t)){v("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}xe("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ge("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let c=document.getElementById("confirmFastForwardBtn"),T=document.getElementById("fastForwardCleanUntracked").checked;c.disabled=!0,c.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(T).then(q=>(ge("fastForwardModal"),v(q.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),f(!1,!0))).catch(q=>{v(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${q.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{_t("detailDrawer","button")};let Fe=c=>{i!==c&&(i=c,fe(),c==="timeline"&&f(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Fe("board"),document.getElementById("viewTimelineBtn").onclick=()=>Fe("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;O.onUpdateRuntime(c).then(()=>{v(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},X.onchange=()=>{k.timePreset=X.value,Z.classList.toggle("hidden",k.timePreset!=="custom"),f(!1,!0)},he.onchange=()=>{k.customFrom=he.value,f(!1,!0)},ee.onchange=()=>{k.customTo=ee.value,f(!1,!0)},H.onchange=()=>{k.filterTerminalOnly=H.checked,f(!1,!0)},Q.onchange=()=>{k.selectedTagId=Q.value?Number(Q.value):null,f(!1,!0)},p.onchange=()=>{k.includeChildTags=p.checked,f(!1,!0)},N.oninput=()=>{k.search=N.value,window.clearTimeout(S),S=window.setTimeout(()=>{f(!0,!0)},250)},se.onclick=()=>{k.timePreset="all",k.customFrom="",k.customTo="",k.filterTerminalOnly=!0,k.search="",k.selectedTagId=null,k.includeChildTags=!0,X.value="all",Z.classList.add("hidden"),he.value="",ee.value="",H.checked=!0,Q.value="",p.checked=!0,N.value="",f(!1,!0)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ge("attachModal"),v(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await f(!1,!0)}catch(T){v(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("keydown",c=>{if(c.key==="Escape"){oe();return}if(Dn()!==null)return;let T=c.target?.tagName;T==="INPUT"||T==="TEXTAREA"||T==="SELECT"||c.ctrlKey||c.metaKey||c.altKey||(c.key==="/"?(c.preventDefault(),N.focus(),N.select()):c.key==="1"?Fe("board"):c.key==="2"&&Fe("timeline"))}),window.addEventListener("error",c=>{J("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let T=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");J("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(c=>{t=c,m=Ie(c),fe()},()=>{f(!0,!1)},c=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=c)}),t||await f(!1,!0)}catch(c){J("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function pt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function G(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var an=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return G(`/api/board${pt(t)}`)}listArchivedTasks(t){return G(`/api/tasks/archived${pt(t)}`)}getTask(t){return G(`/api/tasks/${t}`)}createTask(t){return G("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return G(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return G("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return G(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return G(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return G(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return G(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return G(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return G(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return G(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return G(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return G(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return G("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return G(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return G(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return G(`/api/analytics/timeline${pt(t)}`)}inspectCommits(t){return G(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return G(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return G(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),a=await i.text(),r=a?JSON.parse(a):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return G(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return G(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return G(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return G(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return G(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),a=document.createElement("a");a.href=`${i}?download=1`,a.download=s||n.split("/").pop()||"file",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}queryLogs(t={}){return G(`/api/logs${pt(t)}`)}listLogFiles(t="all"){return G(`/api/logs/files${pt({kind:t})}`)}readLogFileTail(t,n,s=400){return G(`/api/logs/files/content${pt({kind:t,file:n,tailLines:s})}`)}createTag(t){return G("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return G(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return G(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return G("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,i){return G("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return G(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,a){return G("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:a})})}listOrphanWorktrees(){return G("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return G("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return G("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return G("/api/performance-plans")}setPerformancePlanEnabled(t){return G("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return G("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return G(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return G(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return G("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return G(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return G(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return G("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return G("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return G(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return G(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return G(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return G(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return G(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return G("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return G("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return G(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return G(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return G("/api/repos")}addOrCreateRepository(t){return G("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return G(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return G(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return G(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return G("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return G(`/api/fs/browse${pt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return G("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}};_s(new an);})();
