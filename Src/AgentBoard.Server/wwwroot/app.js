(()=>{var Gs={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'};function X(e,t=14,n=""){let s=Gs[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Ks=1e3,Js=10,_t=new Map,Oe=[],Mt=new Map,An=!1;function cn(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Rn(){Oe.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ks+t*Js))})}function Zs(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Hn(){An||(An=!0,window.addEventListener("keydown",e=>{if(Oe.length===0)return;let t=Oe[Oe.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Oe.pop();return}if(e.key==="Escape"){if(_t.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),jt(t.id,"escape");return}if(e.key==="Tab"){let s=cn(n);if(s.length===0)return;let i=s[0],a=s[s.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?a:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),a.focus()):!e.shiftKey&&r===a&&(e.preventDefault(),i.focus())}},!0))}function Be(e){Hn(),_t.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;Mt.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{Mt.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=Mt.get(e.id)===!0;Mt.set(e.id,!1),s&&n.target===t&&jt(e.id,"backdrop")}))}function Se(e,t){Hn(),_t.has(e)||Be({id:e});let n=document.getElementById(e);if(!n)return;let s=Oe.findIndex(r=>r.id===e),i=null;if(s>=0)i=Oe[s].openerEl,Oe.splice(s,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Oe.push({id:e,openerEl:i}),Rn(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let a=document.activeElement;if(!a||!n.contains(a)){let r=n.querySelector("[autofocus]")||cn(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function ge(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Mt.delete(e);let n=Oe.findIndex(i=>i.id===e),s=null;if(n>=0&&(s=Oe[n].openerEl,Oe.splice(n,1)),Rn(),s&&s.isConnected&&Oe.length===0)s.focus();else if(Oe.length>0){let i=document.getElementById(Oe[Oe.length-1].id);i&&!i.contains(document.activeElement)&&cn(i)[0]?.focus()}}function jt(e,t="button"){let n=_t.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Zs(s),y(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||ge(e)):ge(e),!0)}function Dn(){for(let e=Oe.length-1;e>=0;e--){let t=Oe[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Ze(e){let t=e?.userConfig?.effectiveDefaultAdapter?.trim();if(t)return t;let n=e?.config?.defaultAdapter?.trim();if(n&&n!=="auto")return n;let s=e?.adapters?.find(a=>a.isAvailable)?.name?.trim();if(s)return s;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var De={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},ft={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},On={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function lt(e){return e?e.slice(0,10):""}function Re(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Vt(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${i}`;let a=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${r} ${s}:${i}`}function un(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${i}:${a}:${r}`}function Fe(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let i=Math.floor(n/60),a=n%60;return a>0?`${i}h ${a}m`:`${i}h`}function We(e){return e==null||!Number.isFinite(e)?"":Fe(Math.max(0,e)/1e3)}function zt(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${Fe(t)}`}var Fn=4500,Ys=1e4;function Xs(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function y(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??Xs(e),i=t?.durationMs??(s?Ys:Fn);n._duration=i;let a=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{a(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Fn)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,a()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${X("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${X("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${o(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${X("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{a(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function Ke(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){y(e);return}navigator.clipboard.writeText(e).then(()=>y(`${t}\uFF1A${e}`)).catch(()=>y(e))}function et(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let l=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(l)||[];d.push(r),t.set(l,d)}for(let r of t.values())r.sort((l,d)=>l.sortOrder-d.sortOrder||l.id-d.id);let s=[],i=new Set,a=(r,l,d)=>{let g=t.get(r)||[];for(let h of g){if(i.has(h.id))continue;i.add(h.id);let f=d?`${d} / ${h.name}`:h.name;s.push({tag:h,depth:l,fullPath:f}),a(h.id,l+1,f)}};return a(null,0,""),s}function mn(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,i=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let a=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(a-24*36e5).toISOString(),n.toUtc=new Date(a).toISOString()}else if(e.timePreset==="today"){let a=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=a.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let a=new Date(e.customTo);a.setHours(23,59,59,999),n.toUtc=a.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var St=null,Nn=!1;function Ye(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",s=!1){let i=document.getElementById("confirmModal"),a=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),g=document.getElementById("confirmModalCloseBtn");return!i||!a||!r||!l||!d||!g?Promise.resolve(!1):(St&&St(!1),Nn||(Nn=!0,Be({id:"confirmModal",onClose:()=>{St?.(!1)}})),a.textContent=t,r.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(h=>{let f=!1,w=u=>{f||(f=!0,St=null,l.onclick=null,d.onclick=null,g.onclick=null,ge("confirmModal"),h(u))};St=w,l.onclick=()=>w(!0),d.onclick=()=>w(!1),g.onclick=()=>w(!1),Se("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function It(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function Wn(e,t){return t.priority-e.priority||e.id-t.id}function qn(e,t){if(e.length<=1)return{nodes:e.map(x=>({task:x,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(x.dependencyIds||[]).filter(M=>M!==x.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(x=>x.id)),s=new Map(e.map(x=>[x.id,x])),i=new Map,a=new Map,r=new Map,l=new Map,d=new Map;for(let x of e)i.set(x.id,[]),a.set(x.id,[]),r.set(x.id,[]),l.set(x.id,0),d.set(x.id,[]);let g=new Map,h=(x,M)=>{let m=g.get(x);if(m)return m;if(M.has(x))return new Set;M.add(x);let v=new Set,P=t?.get(x);if(P)for(let H of P.dependencyIds||[])if(n.has(H))v.add(H);else for(let W of h(H,M))v.add(W);return M.delete(x),g.set(x,v),v},f=!1;for(let x of e){let M=new Set,m=i.get(x.id),v=a.get(x.id),P=r.get(x.id);for(let H of x.dependencyIds||[])if(H!==x.id){if(n.has(H))m.includes(H)||m.push(H),M.add(H);else if(P.includes(H)||P.push(H),t){let W=h(H,new Set);for(let Z of W)Z!==x.id&&!m.includes(Z)&&!v.includes(Z)&&(v.push(Z),M.add(Z))}}for(let H of M)f=!0,d.get(H).push(x.id),l.set(x.id,(l.get(x.id)||0)+1)}let w=new Map,u=[];for(let x of e)w.set(x.id,0),(l.get(x.id)||0)===0&&u.push(x);let S=()=>{u.sort((x,M)=>(w.get(x.id)||0)-(w.get(M.id)||0)||Wn(x,M))};S();let C=[];for(;u.length>0;){let x=u.shift();C.push(x.id);let M=w.get(x.id)||0,m=!1;for(let v of d.get(x.id)||[]){let P=Math.max(w.get(v)||0,M+1);w.set(v,P);let H=(l.get(v)||0)-1;l.set(v,H),H===0&&(u.push(s.get(v)),m=!0)}m&&S()}let $=new Set(C),k=C.reduce((x,M)=>Math.max(x,w.get(M)||0),0),A=e.filter(x=>!$.has(x.id)),b=A.length>0;b&&A.sort((x,M)=>(l.get(x.id)||0)-(l.get(M.id)||0)||Wn(x,M));let E=[];for(let x of C)E.push({task:s.get(x),waveIndex:w.get(x)||0,inSiblingDeps:i.get(x)||[],indirectSiblingDeps:a.get(x)||[],externalDeps:r.get(x)||[],inCycle:!1});let F=C.length>0?k+1:0;for(let x of A)E.push({task:x,waveIndex:F,inSiblingDeps:i.get(x.id)||[],indirectSiblingDeps:a.get(x.id)||[],externalDeps:r.get(x.id)||[],inCycle:!0});let O=E.length>0?Math.max(...E.map(x=>x.waveIndex))+1:0;return{nodes:E,waveCount:O,hasInternalDeps:f,hasCycle:b}}var ea=25*1024*1024;function Et(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function jn(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Un(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=ta(e.type,t),a=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${a}_${s}${i}`,{type:e.type||"application/octet-stream"})}function ta(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function vt(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let i=s.getAsFile();i&&i.size>0&&t.push(Un(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(Un(s))}return t}function na(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Bt(e,t,n){let s=[],i=n?.maxCount??50,a=n?.currentCount??0;for(let r of e){if(a>=i){y(`\u6700\u591A\u53EF\u9644\u5E26 ${i} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(r.size<=0){y(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${r.name}`,{isError:!0});continue}if(r.size>ea){y(`\u6587\u4EF6 ${r.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let l=await t.uploadAttachment(r,{taskId:n?.taskId});s.push(l),a++}return s}function pn(e,t,n){if(!e||e.length===0)return"";let s=e.filter(g=>g.isImage),i=e.filter(g=>!g.isImage),a=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${r}">
        ${s.map(g=>{let h=t.getCachedAttachmentPreviewUrl(g),f=h?`src="${o(h)}"`:"";return`
            <div class="att-img-card" data-att-id="${o(g.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${o(g.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${o(g.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${o(g.id)}" ${f} alt="${o(g.fileName)}" loading="lazy" />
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
            <span class="att-file-icon">${jn(g)}</span>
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
    `:"";return`<div class="att-gallery">${l}${d}</div>`}function Qt(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${o(n.id)}" ${s?`src="${o(s)}"`:""} alt="${o(n.fileName)}" />`:`<span class="att-pending-icon">${jn(n)}</span>`;return`
      <div class="att-pending-chip" title="${o(n.fileName)} (${Et(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${o(n.id)}">
          ${i}
          <span class="att-pending-name">${o(n.fileName)}</span>
          <span class="att-pending-size">${Et(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${o(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function sa(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let a=i.dataset.attImgId;if(!a)return;let r=s.get(a);if(!r||!r.isImage)return;let l=n.getCachedAttachmentPreviewUrl(r);if(l){i.getAttribute("src")!==l&&(i.src=l),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="\u9884\u89C8\u5931\u8D25")}))})}function yt(e,t,n,s){let i=new Map(t.map(a=>[a.id,a]));sa(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attPreview||"");l&&(l.isImage?Ct(l,n):n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attCopyPath||"");l&&Ke(l.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(d=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${d.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(d=>y(`\u5220\u9664\u5931\u8D25\uFF1A${d.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(a=>{a.onclick=r=>{r.stopPropagation();let l=i.get(a.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(d=>y(`\u79FB\u9664\u5931\u8D25\uFF1A${d.message}`))}})}var _n=!1;function Ct(e,t,n){let s=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),a=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),g=document.getElementById("closeLightboxBtn");if(!s||!i||!a||!r)return;a.textContent=`${e.fileName} (${Et(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let h=n||t.getCachedAttachmentPreviewUrl(e);h?i.src=h:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(w=>{i.src=w}).catch(w=>{y(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${w.message}`)}));let f=()=>{ge("imageLightbox")};_n||(_n=!0,Be({id:"imageLightbox",onClose:f})),g&&(g.onclick=f),l&&(l.onclick=()=>Ke(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(w=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${w.message}`))}),Se("imageLightbox")}function rt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let i=na(s.dataTransfer);i.length>0&&t(i)}}function Gt(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,i=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:i++;let a=e.length-n,r=a>0?Math.round(t*1e3/a)/10:0;return{totalCount:e.length,effectiveTotalCount:a,completedCount:t,cancelledCount:n,activeCount:i,failedCount:s,completionPercent:r}}function Kt(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,a=s?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&r.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&r.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&r.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let l=r.join(" \xB7 "),d=i?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",g=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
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
  `}function Vn(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function zn(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Qn(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Gn(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=s/n*100,a=1/n*100,l=t.find(g=>g.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let g=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),h=Math.min(.95,Math.max(.08,g/l));return{pct:Math.min(97,Math.max(5,Math.round(i+a*h))),basePct:i,spanPct:a,currentStepEstMs:l}}let d=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:a,currentStepEstMs:l}}function Lt(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Fe(Math.max(0,(s-n)/1e3))}function aa(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",i=t.actualDurationMs?` ${We(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${We(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${o(t.command)}">${s} ${o(t.shortLabel)}${o(i)}</span>`}).join("")}
    </div>
  `}function Jt(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),i=Math.min(s,Math.max(1,e.stageIndex||1)),a=Array.from({length:s},(h,f)=>`<span class="merge-stage-seg ${f+1<i?"is-done":f+1===i?"is-active":""}"></span>`).join(""),r=Lt(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${o(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${o(e.detailNote)}</div>`:"",g=n&&n.status==="Running"?At(n,"MergeQueued",!0):"";return`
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
    `}return""}function At(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Qn(e);if(e.status==="Running"){let a=Gn(e),r=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${l}/${r}`:"\u6267\u884C\u4E2D",h=e.plannedSteps?.find($=>$.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,f=e.startedAtUtc||"",w=e.estimatedTotalMs||0,u=Lt(f),S=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${We(e.estimatedRemainingMs)}`:"",C=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${o(`${i} ${d}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||h}`)}">
        <div class="test-progress-head">
          <span>${o(i)} \xB7 <strong>${o(h)}</strong> (${o(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${o(f)}"
            data-live-est-ms="${w>0?w:""}">${o(u)}${o(S)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${C}"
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
  `}function Jn(e){if(!e)return"";let t=Qn(e),n=Gn(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,a=Lt(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,g=d?`
      <div class="test-step-list">
        ${d.map(f=>{let w=f.status==="Succeeded"?"is-pass":f.status==="Running"?"is-run":f.status==="Failed"?"is-fail":"is-pending",u=f.status==="Succeeded"?"\u2713":f.status==="Running"?"\u27F3":f.status==="Failed"?"\u2715":"\u25CB",S="";if(f.actualDurationMs)S=`${(f.actualDurationMs/1e3).toFixed(1)}s${f.exitCode!==null&&f.exitCode!==void 0&&f.exitCode!==0?` \xB7 exit=${f.exitCode}`:""}`;else if(f.status==="Running"){let C=f.estimatedDurationMs?` / \u9884\u8BA1 ~${We(f.estimatedDurationMs)}`:"";S=`<span data-live-since="${o(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${o(C)}">\u8FDB\u884C\u4E2D${o(C)}</span>`}else f.estimatedDurationMs?S=`\u9884\u8BA1 ~${We(f.estimatedDurationMs)}`:S=f.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${w}" title="${o(f.command)}">
              <span>${u} [${f.index}] <strong>${o(f.shortLabel)}</strong> <span class="text-faint mono">${o(f.command)}</span></span>
              <span class="test-progress-meta">${S}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((f,w)=>`
            <div class="test-step-item ${f.succeeded?"is-pass":"is-fail"}">
              <span>${f.succeeded?"\u2713":"\u2715"} [${w+1}] ${o(f.command)}</span>
              <span class="test-progress-meta">exit=${f.exitCode} \xB7 ${(f.durationMs/1e3).toFixed(1)}s</span>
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
  `}var Ht=null,Yn=new Map,Zt=new Set,Rt=new Map,tt=0;function Xn(){Ht=null,tt=0}function es(){if(Ht===null)return!1;if(tt>0)return!0;let e=Rt.get(Ht);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ts(e,t,n,s){let{detail:i,sessionOpenHint:a}=e,r=i.task,l=document.getElementById("detailBody"),d=document.getElementById("detailId");d.textContent=`#${r.id}`,d.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"?"task-key-warn":""}`,d.onclick=()=>Ke(`#${r.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let g=document.getElementById("detailStatus");if(g.textContent=De[r.status]||r.status,g.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title,!(Ht===r.id&&!!l.querySelector("#detailSlotTop"))){Ht=r.id,l.innerHTML=`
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
    `;let C=Yn.get(r.id);if(C){let $=document.getElementById("commitInspectArea");$&&($.innerHTML=ss(C))}ra(r.id,t,n)}let f=l.scrollTop,w=document.getElementById("detailMsgList"),u=w.scrollTop;ns(e,t,n,s,a),l.scrollTop=f,w.scrollTop=u,document.getElementById("detailDrawer").classList.contains("hidden")&&Se("detailDrawer")}function ns(e,t,n,s,i){let{detail:a,liveSessionState:r,waiterConnected:l,collabWaiterConnected:d,mergeWaiterConnected:g,pendingMergeRetry:h,isStaleSession:f,sessionActivity:w}=e,u=a.task,S=[];if(["Done","Cancelled"].includes(u.status)||S.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),u.status==="Draft"&&S.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),u.status==="Queued"){let I=(a.prerequisites||[]).filter(xe=>xe.status!=="Done"&&xe.status!=="Cancelled"),se=I.length>0,de=se?`\u524D\u7F6E\u4F9D\u8D56 ${I.map(xe=>`#${xe.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";S.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${se?"disabled":""} title="${o(de)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}u.status==="Waiting"&&S.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),u.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(u.status)&&S.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),u.status==="PlanReady"&&S.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),u.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(u.status)&&S.push(`<button type="button" class="btn btn-sm" id="actMerge">${u.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(u.status)&&S.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let C=u.executionMode!=="ExternalSession"&&["Running","Planning"].includes(u.status)&&!u.sessionId,$=r==="NotFound";u.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(u.status)&&(f||C||$)&&S.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),(u.status==="Failed"||u.status==="Cancelled")&&S.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>'),S.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let A=(a.subtasks?.length||0)>0;u.isArchived?(S.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),A&&S.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${a.subtasks.length})</button>`)):(S.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),A&&S.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${a.subtasks.length})</button>`));let b=[];u.isArchived&&b.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${Re(u.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),h&&b.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let E=s.schedules.filter(I=>I.hasOverlapWarning&&I.lastTaskId===u.id);for(let I of E)b.push(`<div class="banner banner-err">\u26A0 ${o(I.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${I.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);C?b.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):$?b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):f&&b.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),a.unreadMessageCount>0&&!d&&b.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${a.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let F=s.activeMerge&&s.activeMerge.taskId===u.id?s.activeMerge:null,O=u.status==="MergeQueued"||F?Kn(F,s.mergeQueueEntry):"",x=Jn(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${S.join("")}</div>
    ${b.join("")}
    ${O}
    ${x}
  `;let M=a.tags?.length?a.tags.map(I=>`<span class="tag tag-custom" style="border-color:${o(I.color)};color:${o(I.color)};">${o(I.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',m=a.parentTask?`<button type="button" class="link-chip" data-jump-task="${a.parentTask.id}">\u2191 #${a.parentTask.id} [${o(De[a.parentTask.status]||a.parentTask.status)}] ${o(a.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',v=u.status==="Waiting"?`
      <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
      <div>
        \u76EE\u6807\uFF1A${u.waitingForTaskIds?.length?u.waitingForTaskIds.map(I=>`#${I}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${o(u.waitMode||"All")}\uFF09<br/>
        \u5012\u8BA1\u65F6\uFF1A<strong>${o(zt(u.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
        ${u.waitReason?`<br/>\u539F\u56E0\uFF1A${o(u.waitReason)}`:""}
      </div>
    `:"",P=u.scheduledTaskId?s.schedules.find(I=>I.id===u.scheduledTaskId):null,H=u.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${o(P?`${P.name} (#${P.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${u.scheduledTaskId}`)}</span>
        ${u.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${o(u.scheduledIssueKey)}</span>`:""}
        ${da(P)}
      </div>
    `:"",W=u.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${g?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",Z=Array.from(new Set([...u.sessionIds||[],...u.sessionId?[u.sessionId]:[]].filter(Boolean))),ce=Z.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${Z.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${Z.map(I=>`<code>${o(I)}</code>`).join("\u3001")}</div>`:"",$e=oa(a.stageSpans||[]),N=a.attachments||[],ee=a.workspaceFiles||[],Y=a.storageDirPath||"",te=!["Done","Cancelled"].includes(u.status)&&!u.isArchived,L=u.walkthroughDocPath?ee.find(I=>I.relativePath.toLowerCase()===u.walkthroughDocPath.toLowerCase()):ee.find(I=>I.role==="walkthrough"),z=u.planDocPath?ee.find(I=>I.relativePath.toLowerCase()===u.planDocPath.toLowerCase()):ee.find(I=>I.role==="plan"),p=u.requireWalkthrough||L?`
      <div class="section">
        <div class="wt-banner-card ${L?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${L?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${L?`${o(L.relativePath)} \xB7 ${(L.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${o(Re(L.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${L?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${te?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${L?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",R=ee.filter(I=>!I.isImage),ne=R.length>0?`
      <div class="ws-file-list">
        ${R.map(I=>{let se=I.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':I.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':I.isMarkdown?'<span class="tag">MD</span>':I.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',de=I.sizeBytes<1024?`${I.sizeBytes} B`:`${(I.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${o(I.relativePath)}" data-ws-istext="${I.isText?"1":"0"}" title="${o(I.storagePath)}">
                ${se}
                <span class="ws-file-path">${o(I.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${de}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${I.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${o(I.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${I.isText&&te?`<button type="button" class="btn btn-xs" data-ws-edit="${o(I.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${o(I.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${te?`<button type="button" class="btn btn-xs" data-ws-delete="${o(I.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",oe=N.filter(I=>I.isImage),B=ee.filter(I=>I.isImage&&!oe.some(se=>se.id===I.attachmentId)),U=N.filter(I=>!I.isImage&&!ee.some(se=>se.attachmentId===I.id)),j=[...oe,...U],me=j.length>0?pn(j,t,{canDelete:te}):"",re=B.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${B.map(I=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${o(I.relativePath)}" title="${o(I.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${o(I.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(I.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${o(I.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${o(I.relativePath)}">\u2B07</button>
              ${te?`<button type="button" class="btn btn-xs" data-ws-delete="${o(I.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Ie=Math.max(ee.length,N.length),He=Ie===0?`<div class="text-muted" style="font-size:12px;">${te?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${p}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${o(u.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${Ie}\uFF09</h3>
        <div class="action-bar">
          ${z?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${te?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${Y?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(Y)}">\u{1F4C1} ${o(Y)}</span>
          <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
        </div>
      `:""}
      ${ne}
      <div id="detailTaskAttGallery">${me}</div>
      ${re}
      ${He}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${M}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${m}</div>
        ${H}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${u.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${u.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${u.priority} \xB7 ${u.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${o(u.adapterName)} / <strong>${o(u.model)}</strong> \xB7 \u9A8C\u8BC1\uFF1A${o(u.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${u.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${l?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${W}
        ${v}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${o(u.sessionTitle||"-")}${r?` [${o(r)}]`:""}${la(w)}<br/>
          ${w?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${o(Re(w.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${o(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${ce}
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
        ${u.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${o(u.lastError)}</div>`:""}
      </div>
    </div>
    ${$e}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${a.messages?.length||0}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=(a.messages||[]).some(I=>!I.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let Te=document.getElementById("detailMsgList"),le=[];Te.innerHTML=(a.messages||[]).length>0?a.messages.map(I=>{let se=I.senderRole==="User"?"\u7528\u6237":I.fromTaskId?`\u5DE5\u5355 #${I.fromTaskId}`:I.senderRole,de=I.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':I.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',xe=I.attachments||[];xe.length>0&&le.push(...xe);let Ae=xe.length>0?`<div class="msg-attachments">${pn(xe,t,{canDelete:!1,compact:!0})}</div>`:"",Ce=I.content?`<div class="msg-body">${o(I.content)}</div>`:xe.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${I.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${o(se)}</strong> \xB7 <span class="tag">${o(On[I.kind]||I.kind)}</span> ${de}</span>
              <span class="text-muted">${Re(I.createdAtUtc)}</span>
            </div>
            ${Ce}
            ${Ae}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',le.length>0&&yt(Te,le,t);let we=new Map(s.allTasksById);for(let I of a.subtasks||[])we.set(I.id,I);let Ne=(a.subtasks||[]).filter(I=>!I.isArchived),je=(a.subtasks||[]).filter(I=>I.isArchived),ye=a.subtaskProgress||Gt(a.subtasks||[]),q=Kt(ye,"detail"),D=I=>{if(I.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let se=qn(I,we),de=se.hasInternalDeps&&se.waveCount>1,xe=new Map;for(let be of se.nodes)xe.set(be.waveIndex,(xe.get(be.waveIndex)||0)+1);let Ae=-1,Ce=[];se.hasCycle&&Ce.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let be of se.nodes){if(de&&be.waveIndex!==Ae){Ae=be.waveIndex;let ze=xe.get(be.waveIndex)||1,pt=be.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${be.waveIndex+1} \u6279${ze>1?` \xB7 \u53EF\u5E76\u884C \xD7${ze}`:""}`;Ce.push(`<div class="wave-group-head"><span class="wave-pill">${o(pt)}</span></div>`)}let V=be.task,Ve=[...be.inSiblingDeps.map(ze=>Zn(ze,we,!1)),...be.externalDeps.map(ze=>Zn(ze,we,!0))].join("");Ce.push(`
        <div class="subtask-row" data-jump-task="${V.id}">
          <span class="task-key task-key-sm">#${V.id}</span>
          <span class="status-badge st-${o(V.status)}">${o(De[V.status]||V.status)}</span>
          <span style="flex:1;min-width:120px;">${o(V.title)}</span>
          ${Ve}
          ${V.mergedCommitHash?`<span class="tag tag-hash">${o(lt(V.mergedCommitHash))}</span>`:""}
          ${!V.mergedCommitHash&&V.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${o(lt(V.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Ce.join("")},ie=Zt.has(u.id),pe=je.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${je.length})</span>
        <span>${ie?"\u25BE":"\u25B8"}</span>
      </button>
      ${ie?`<div class="stack-sm">${D(je)}</div>`:""}
    `:"",Pe=a.prerequisites.length?a.prerequisites.map(I=>`
        <div class="subtask-row" data-jump-task="${I.taskId}">
          <span class="task-key task-key-sm">#${I.taskId}</span>
          <span class="status-badge st-${o(I.status)}">${o(De[I.status]||I.status)}</span>
          <span>${o(I.title)}</span>
          ${I.mergedCommitHash?`<span class="tag tag-hash">${o(lt(I.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',ue=a.dependents.length?a.dependents.map(I=>`<button type="button" class="link-chip" data-jump-task="${I.id}">#${I.id} ${o(I.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${Ne.length}${je.length>0?` \xB7 \u5DF2\u5F52\u6863 ${je.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${q}
      <div class="stack-sm">${D(Ne)}</div>
      ${pe}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${Pe}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${ue}</div>
    </div>
  `;let Ee=u.status!=="Done"&&u.status!=="Cancelled",Q=document.getElementById("detailSlotCancel");Ee&&!Q.querySelector("#actCancel")?Q.innerHTML=`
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
    `:Ee||(Q.innerHTML="");let G=a.events.slice().reverse().map(I=>`
    <div class="event-item">
      <div class="event-time">${Re(I.createdAtUtc)} \xB7 ${o(I.kind)}</div>
      <div>${o(I.message)}</div>
      ${I.detail?`<pre class="event-detail">${o(I.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${a.events.length} \u6761\uFF09</h3>
      <div>${G}</div>
    </div>
  `,ia(u,i,t,n,e,s)}function Zn(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let i=s.status==="Done",a=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${a}" data-dep-jump="${s.id}" title="${o(`#${s.id} [${De[s.status]||s.status}] ${s.title}`)}">${r} #${s.id}</span>`}function oa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let l=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-l)/1e3)}}),s=n.reduce((r,l)=>r+l.sec,0)||1,i=n.map(({span:r,sec:l})=>{let d=l/s*100,g=ft[r.status]||"#64748b",h=`${De[r.status]||r.status}\uFF08\u7B2C${r.attempt}\u6B21\uFF09\uFF1A${Fe(l)}`;return`<div style="width:${d.toFixed(2)}%;background:${g};height:100%;" title="${o(h)}"></div>`}).join(""),a=n.map(({span:r,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${ft[r.status]||"#64748b"};margin-right:5px;"></i>${o(De[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Re(r.startedAtUtc)} \u2192 ${r.endedAtUtc?Re(r.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${Fe(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${Fe(s)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${a}</div>
    </div>
  `}function ss(e){let t=e.dirtyFiles.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${e.dirtyFiles.length}\uFF09\uFF1A<pre class="event-detail">${o(e.dirtyFiles.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',n=e.commits.length>0?e.commits.map(s=>`
        <div class="commit-row">
          <span class="tag tag-hash">${o(s.shortHash)}</span>
          <span>${o(s.subject)}</span>
          <span class="text-muted">${o(s.author)} \xB7 ${Re(s.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${o(e.branchName||"-")} vs ${o(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${o(e.note)}`:""}</div>
    </div>
    ${t}
    <div style="margin-top:6px;">${n}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${o(e.diffStat)}</pre>`:""}
  `}function ra(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let C=document.getElementById("commitInspectArea");C.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let $=await t.inspectCommits(e);Yn.set(e,$),C.innerHTML=ss($)}catch($){C.innerHTML=`<div class="banner banner-err">${o($.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),a=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),g=document.getElementById("msgAddFileBtn"),h=document.getElementById("msgAttImageInput"),f=document.getElementById("msgAttFileInput"),w=()=>Rt.get(e)||[],u=()=>{if(!r)return;let C=w();r.classList.toggle("hidden",C.length===0&&tt===0);let $=tt>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${tt} \u4E2A\u9644\u4EF6...</span>`:"";r.innerHTML=Qt(C,t)+$,yt(r,C,t,{onRemovePending:async k=>{let A=w().filter(b=>b.id!==k.id);Rt.set(e,A),u(),await t.deleteAttachment(k.id).catch(()=>{})}})},S=async C=>{if(C.length!==0){tt+=C.length,u();try{let $=w(),k=await Bt(C,t,{maxCount:10,currentCount:$.length});k.length>0&&(Rt.set(e,[...$,...k]),y(`\u5DF2\u9644\u52A0 ${k.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch($){y(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${$.message}`)}finally{tt=Math.max(0,tt-C.length),u()}}};u(),d&&h&&(d.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let C=h.files?Array.from(h.files):[];C.length>0&&S(C)}),g&&f&&(g.onclick=()=>{f.value="",f.click()},f.onchange=()=>{let C=f.files?Array.from(f.files):[];C.length>0&&S(C)}),a&&rt(a,C=>{S(C)}),l&&l.addEventListener("paste",C=>{let $=vt(C.clipboardData);$.length>0&&(C.preventDefault(),S($))}),i&&(i.onsubmit=C=>{C.preventDefault(),(async()=>{try{if(tt>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let $=document.getElementById("msgKind").value,k=document.getElementById("msgContent"),A=k.value.trim(),b=w();if(!A&&b.length===0){y("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,A,$,b.map(E=>E.id)),k.value="",Rt.delete(e),u(),y(b.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${b.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch($){y(`\u53D1\u9001\u5931\u8D25\uFF1A${$.message}`)}})()})}function ia(e,t,n,s,i,a){let r=(m,v)=>{let P=document.getElementById(m);P&&(P.onclick=()=>{v().catch(H=>y(H.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),g=document.getElementById("detailTaskAttGallery"),h=i.detail.attachments||[];g&&h.length>0&&yt(g,h,n,{onDelete:async m=>{await n.deleteAttachment(m.id),y(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${m.fileName}`),await s.onRefresh()}});let w=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,u=i.detail.workspaceFiles||[],S=e.walkthroughDocPath?u.find(m=>m.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):u.find(m=>m.role==="walkthrough"),C=e.planDocPath?u.find(m=>m.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):u.find(m=>m.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(m=>{m.onclick=()=>{let v=m.dataset.openTestLog;v&&s.onOpenTestLogFile(v)}});let $=document.getElementById("detailOpenTaskLogsBtn");$&&($.onclick=()=>s.onOpenTaskLogs(e.id));let k=document.getElementById("detailCopyStorageDirBtn");k&&i.detail.storageDirPath&&(k.onclick=()=>Ke(i.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let A=document.getElementById("detailReadWalkthroughBtn");A&&S&&(A.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S.relativePath,mode:"preview",readOnly:!w,onSaved:s.onRefresh}));let b=document.getElementById("detailEditWalkthroughBtn");b&&(b.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let E=document.getElementById("detailReadPlanBtn");E&&C&&(E.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C.relativePath,mode:"preview",readOnly:!w,onSaved:s.onRefresh}));let F=document.getElementById("detailNewDocBtn");if(F&&(F.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsOpen||"",P=m.dataset.wsIstext==="1";v&&(P?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:v,mode:"preview",readOnly:!w,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,v).catch(H=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${H.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsPreview||"";v&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:v,mode:"preview",readOnly:!w,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsEdit||"";v&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:v,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsOpenImg||"",P=u.find(H=>H.relativePath===v);!v||!P||n.getTaskFileUrl(e.id,v,P.mimeType).then(H=>{let W={id:P.attachmentId||`file:${e.id}:${v}`,taskId:e.id,ownerKind:"Task",fileName:P.fileName,mimeType:P.mimeType,sizeBytes:P.sizeBytes,isImage:!0,storagePath:P.storagePath,relativePath:P.relativePath,createdAtUtc:P.updatedAtUtc,downloadUrl:H};Ct(W,n,H)}).catch(H=>y(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${H.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsDownload||"";v&&n.downloadTaskFile(e.id,v).catch(P=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${P.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(m=>{m.onclick=()=>{let v=m.dataset.wsDelete||"";v&&n.deleteTaskFile(e.id,v).then(()=>(y(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${v}`),s.onRefresh())).catch(P=>y(`\u5220\u9664\u5931\u8D25\uFF1A${P.message}`))}})),w&&d){let m=async Z=>{if(Z.length!==0)try{let ce=await Bt(Z,n,{taskId:e.id,maxCount:50,currentCount:h.length});ce.length>0&&(y(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${ce.length} \u4E2A\u9644\u4EF6`),await s.onRefresh())}catch(ce){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${ce.message}`)}};rt(d,Z=>{m(Z)});let v=document.getElementById("detailAddImgBtn"),P=document.getElementById("detailAddFileBtn"),H=document.getElementById("detailAttImgInput"),W=document.getElementById("detailAttFileInput");v&&H&&(v.onclick=()=>{H.value="",H.click()},H.onchange=()=>{let Z=H.files?Array.from(H.files):[];Z.length>0&&m(Z)}),P&&W&&(P.onclick=()=>{W.value="",W.click()},W.onchange=()=>{let Z=W.files?Array.from(W.files):[];Z.length>0&&m(Z)})}let O=document.getElementById("actCreateSub");O&&(O.onclick=()=>s.onCreateSubtask(e.id));let x=document.getElementById("copySessionBtn");x&&(x.onclick=()=>Ke(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let M=document.getElementById("toggleArchivedSubsBtn");M&&(M.onclick=()=>{Zt.has(e.id)?Zt.delete(e.id):Zt.add(e.id),ns(i,n,s,a,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(m=>{m.onclick=()=>s.onSelectTask(Number(m.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(m=>{m.onclick=v=>{v.stopPropagation(),s.onSelectTask(Number(m.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await s.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await s.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await s.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await s.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await s.onRefresh()}),r("actMerge",async()=>{await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0),y(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await s.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await s.onRefresh()}),r("actRetry",async()=>{await n.retryTask(e.id),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await s.onRefresh()}),r("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),y(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await s.onRefresh()}),r("actArchive",async()=>{let m=await n.archiveTask(e.id,!0,!1);y(m.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actArchiveTree",async()=>{let m=await n.archiveTask(e.id,!0,!0);y(m.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),s.onCloseDrawer(),await s.onRefresh()}),r("actUnarchive",async()=>{let m=await n.archiveTask(e.id,!1,!1);y(m.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actUnarchiveTree",async()=>{let m=await n.archiveTask(e.id,!1,!0);y(m.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await s.onRefresh()}),r("actCancel",async()=>{let m=document.getElementById("cancelPolicy").value,v=document.getElementById("cancelCleanWt").checked;await n.cancelTask(e.id,m,v),y(`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await s.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),y("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await s.onRefresh()})}function la(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${o(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function da(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=It(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` \xB7 ${Re(e.lastPrecheckAtUtc)}`:"",a=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${o(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function as(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let a=s.startsWith("/")?s.slice(1).split("/"):[...i,...s.split("/")],r=[];for(let l of a)if(!(!l||l===".")){if(l===".."){if(r.length===0)return null;r.pop();continue}r.push(l)}return r.length>0?r.join("/"):null}function os(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function dt(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(a,r)=>{let l=n.length;return n.push(`<code>${o(r)}</code>`),`\0CODE${l}\0`}),i=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let g=i.length,h=as(t,l),f=o(r||""),w=d?` title="${o(d)}"`:"";return h?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${o(h)}" alt="${f}"${w} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):os(l)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${o(l)}" alt="${f}"${w} loading="lazy" />${f?`<span class="md-img-caption">${f}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[\u56FE\u7247: ${f||o(l)}]</span>`),`\0MEDIA${g}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(a,r,l,d)=>{let g=i.length,h=o(r),f=d?` title="${o(d)}"`:"",w=as(t,l);return w?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${o(w)}"${f}>${h}</a>`):os(l)?i.push(`<a href="${o(l)}" target="_blank" rel="noopener noreferrer"${f}>${h}</a>`):l.startsWith("#")?i.push(`<a href="${o(l)}"${f}>${h}</a>`):i.push(`<span class="md-file-ref"${f}>${h} <span class="text-faint mono">(${o(l)})</span></span>`),`\0MEDIA${g}\0`}),s=o(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(a,r)=>i[Number(r)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(a,r)=>n[Number(r)]||""),s}function gn(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function rs(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=gn(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Yt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],a=0;for(;a<s.length;){let r=s[a];if(!r.trim()){a++;continue}let l=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let h=l[1],f=l[2]||"",w=[];for(a++;a<s.length&&!new RegExp(`^\\s*${h[0]}{${h.length},}\\s*$`).test(s[a]);)w.push(s[a]),a++;a<s.length&&a++;let u=f?`<div class="md-code-head"><span>${o(f)}</span></div>`:"";i.push(`<div class="md-code-block">${u}<pre><code>${o(w.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let h=d[1].length;i.push(`<h${h}>${dt(d[2],n)}</h${h}>`),a++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),a++;continue}if(/^\s*>\s?/.test(r)){let h=[];for(;a<s.length&&/^\s*>\s?/.test(s[a]);)h.push(s[a].replace(/^\s*>\s?/,"")),a++;let f=h[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(f){let w=f[1].toUpperCase(),u={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},S=[f[2],...h.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${w.toLowerCase()}"><div class="md-alert-title">${u[w]||w}</div><div class="md-alert-body">${Yt(S,t)}</div></div>`)}else i.push(`<blockquote>${Yt(h.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&a+1<s.length&&rs(s[a+1])){let h=gn(r);a+=2;let f=[];for(;a<s.length&&s[a].trim()&&s[a].includes("|");)f.push(gn(s[a])),a++;let w=h.map(S=>`<th>${dt(S,n)}</th>`).join(""),u=f.map(S=>`<tr>${h.map((C,$)=>`<td>${dt(S[$]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${w}</tr></thead><tbody>${u}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let h=[];for(;a<s.length&&/^\s*[-*+]\s+/.test(s[a]);){let f=s[a].replace(/^\s*[-*+]\s+/,""),w=f.match(/^\[( |x|X)\]\s+(.*)$/);if(w){let u=w[1].toLowerCase()==="x";h.push(`<li class="md-task-item"><input type="checkbox" disabled ${u?"checked":""} /> <span>${dt(w[2],n)}</span></li>`)}else h.push(`<li>${dt(f,n)}</li>`);a++}i.push(`<ul>${h.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let h=[];for(;a<s.length&&/^\s*\d+\.\s+/.test(s[a]);){let f=s[a].replace(/^\s*\d+\.\s+/,"");h.push(`<li>${dt(f,n)}</li>`),a++}i.push(`<ol>${h.join("")}</ol>`);continue}let g=[];for(;a<s.length&&s[a].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[a])&&!/^#{1,6}\s+/.test(s[a])&&!/^\s*>\s?/.test(s[a])&&!/^\s*[-*+]\s+/.test(s[a])&&!/^\s*\d+\.\s+/.test(s[a])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[a])&&!(s[a].includes("|")&&a+1<s.length&&rs(s[a+1]));)g.push(s[a]),a++;i.push(`<p>${g.map(h=>dt(h,n)).join("<br/>")}</p>`)}return i.join(`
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
`;function ls(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),a=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),g=document.getElementById("docInsertImgBtn"),h=document.getElementById("docInsertImgInput"),f=document.getElementById("docMarkPlanCb"),w=document.getElementById("docMarkWtCb"),u=document.getElementById("docRoleFlagsWrap"),S=document.getElementById("docPreviewPane"),C=document.getElementById("docEditorPane"),$=document.getElementById("docEditorTextarea"),k=document.getElementById("docSaveBtn"),A=document.getElementById("docCopyPathBtn"),b=document.getElementById("docDownloadBtn"),E=document.getElementById("closeDocViewerBtn"),F=0,O="",x=null,M="preview",m=!1,v=!1,P="",H="",W,Z=()=>t.classList.contains("hidden")||m||M!=="edit"?!1:$.value!==H||i.value.trim()!==P,ce=async(p,R)=>{if(a)try{let oe=((await e.listTaskFiles(p)).files||[]).filter(B=>B.isText||B.isMarkdown);if(a.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...oe.map(B=>`<option value="${o(B.relativePath)}">${o(B.relativePath)}</option>`)].join(""),R&&oe.some(B=>B.relativePath.toLowerCase()===R.toLowerCase())){let B=oe.find(U=>U.relativePath.toLowerCase()===R.toLowerCase());a.value=B?.relativePath||""}else a.value=""}catch{a.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},$e=(p,R)=>{p.querySelectorAll("img[data-md-rel-img]").forEach(ne=>{let oe=ne.dataset.mdRelImg||"";oe&&e.getTaskFileUrl(R,oe).then(B=>{ne.src=B,ne.style.cursor="zoom-in",ne.onclick=()=>{let U={id:`file:${R}:${oe}`,ownerKind:"Task",fileName:oe.split("/").pop()||oe,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:oe,createdAtUtc:"",downloadUrl:B};Ct(U,e,B)}}).catch(()=>{ne.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${oe}]`})}),p.querySelectorAll("a[data-md-rel-link]").forEach(ne=>{ne.onclick=oe=>{oe.preventDefault();let B=ne.dataset.mdRelLink||"";if(!B)return;let U=B.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(U)?L({taskId:R,taskTitle:O,relativePath:B,mode:"preview",readOnly:m,onSaved:W}):e.downloadTaskFile(R,B).catch(me=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${me.message}`))}})},N=()=>{let p=(i.value||x?.relativePath||"").trim(),R=$.value;!p||/\.(md|markdown)$/i.test(p)?(S.innerHTML=R.trim()?`<article class="md-body">${Yt(R,{currentRelativePath:p})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',$e(S,F)):S.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${o(p)}</span></div><pre><code>${o(R)}</code></pre></div>`},ee=()=>{let p=!m;l.classList.toggle("hidden",!p),k.classList.toggle("hidden",!p||M!=="edit"),d.classList.toggle("hidden",!p||M!=="edit"),g.classList.toggle("hidden",!p||M!=="edit"),u.classList.toggle("hidden",!p||M!=="edit"),r.classList.toggle("active",M==="preview"),l.classList.toggle("active",M==="edit"),i.readOnly=!p||!v&&M==="preview",M==="preview"?(S.classList.remove("hidden"),C.classList.add("hidden"),N()):(S.classList.add("hidden"),C.classList.remove("hidden"),$.focus())},Y=p=>{let R=$.selectionStart??$.value.length,ne=$.selectionEnd??$.value.length,oe=$.value.slice(0,R),B=$.value.slice(ne);$.value=`${oe}${p}${B}`;let U=R+p.length;$.selectionStart=U,$.selectionEnd=U,$.focus()},fe=async p=>{if(!F||m||p.length===0)return;let R=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let ne of p)try{let oe=(ne.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),B=R?`${R}/assets/${oe}`:`assets/${oe}`,U=await e.uploadAttachment(ne,{taskId:F,relativePath:B,overwrite:!0}),j=U.relativePath||B,me=R&&j.startsWith(`${R}/`)?`./${j.slice(R.length+1)}`:`./${j}`,re=U.isImage?`
![${U.fileName}](${me})
`:`
[${U.fileName}](${me})
`;Y(re),y(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${j}`)}catch(oe){y(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${oe.message}`)}},te=async()=>{let p=i.value.trim();if(!p){y("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),i.focus();return}k.disabled=!0;try{let R=await e.writeTaskTextFile(F,p,{content:$.value,markAsPlan:f.checked,markAsWalkthrough:w.checked});x=R.file,v=!1,i.value=R.file.relativePath,P=R.file.relativePath,H=$.value,s.textContent=R.file.storagePath,y(`\u5DF2\u4FDD\u5B58 ${R.file.relativePath}`),ce(F,R.file.relativePath),W&&await W(),M="preview",ee()}catch(R){y(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${R.message}`)}finally{k.disabled=!1}},L=async p=>{if(F=p.taskId,O=p.taskTitle,m=!!p.readOnly,W=p.onSaved,x=null,n.textContent=`\u5DE5\u5355 #${p.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${p.taskTitle}`,f.checked=!!p.defaultMarkAsPlan,w.checked=!!p.defaultMarkAsWalkthrough,ce(p.taskId,p.relativePath),p.relativePath){i.value=p.relativePath,s.textContent="\u52A0\u8F7D\u4E2D...",S.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Se("docViewerModal");try{let R=await e.readTaskTextFile(p.taskId,p.relativePath);x=R.file,v=!1,i.value=R.file.relativePath,s.textContent=R.file.storagePath,$.value=R.content,P=R.file.relativePath,H=R.content,f.checked=p.defaultMarkAsPlan||R.file.role==="plan",w.checked=p.defaultMarkAsWalkthrough||R.file.role==="walkthrough",M=m?"preview":p.mode||"preview"}catch(R){!m&&p.mode==="edit"?(v=!0,$.value=p.initialTemplate==="walkthrough"?Xt:p.initialTemplate==="plan"?is:"",P=i.value.trim(),H=$.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",M="edit"):(S.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${o(R.message)}</div>`,M="preview")}}else v=!0,i.value=p.initialTemplate==="walkthrough"?"walkthrough.md":p.initialTemplate==="plan"?"plan.md":"docs/notes.md",$.value=p.initialTemplate==="walkthrough"?Xt:p.initialTemplate==="plan"?is:`# \u6587\u6863\u6807\u9898

`,P=i.value.trim(),H=$.value,s.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",M=m?"preview":"edit",Se("docViewerModal");ee()},z=()=>{ge("docViewerModal")};return Be({id:"docViewerModal",onClose:z,hasUnsavedChanges:Z,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),a&&(a.onchange=()=>{let p=a.value;if(!(!p||!F)){if(Z()){y("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),a.value=x?.relativePath||"";return}L({taskId:F,taskTitle:O,relativePath:p,mode:"preview",readOnly:m,onSaved:W})}}),r.onclick=()=>{M="preview",ee()},l.onclick=()=>{m||(M="edit",ee())},d.onclick=()=>{$.value.trim()&&!$.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?Y(`

${Xt}`):$.value.trim()||($.value=Xt),w.checked=!0,i.value.trim()||(i.value="walkthrough.md")},g.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let p=h.files?Array.from(h.files):[];p.length>0&&fe(p)},rt($,p=>{fe(p)}),$.addEventListener("paste",p=>{let R=vt(p.clipboardData);R.length>0&&(p.preventDefault(),fe(R))}),$.addEventListener("keydown",p=>{(p.ctrlKey||p.metaKey)&&p.key.toLowerCase()==="s"&&(p.preventDefault(),!m&&M==="edit"&&te())}),k.onclick=()=>{te()},A.onclick=()=>{let p=x?.storagePath||i.value.trim();p&&Ke(p,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},b.onclick=()=>{let p=x?.relativePath||i.value.trim();!p||!F||e.downloadTaskFile(F,p).catch(R=>y(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${R.message}`))},E.onclick=z,{openDocument:L,close:z}}var ds=null;function cs(){ds===null&&(ds=window.setInterval(bt,1e3))}function bt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let i=Math.max(0,(e-s)/1e3),a=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let d=l/1e3,g=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${a}${Fe(i)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${Fe(d)})${r}`):g>=2?(t.classList.remove("is-overtime"),t.textContent=`${a}${Fe(i)} \xB7 \u7EA6\u5269 ${Fe(g)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${a}${Fe(i)} \xB7 \u5373\u5C06\u5B8C\u6210${r}`)}else t.textContent=`${a}${Fe(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),a=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||a<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let l=Math.min(.95,Math.max(.08,(e-r)/s)),d=Math.min(97,Math.max(4,Math.round(i+a*l)));t.style.width=`${d}%`})}function us(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),a=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),g=document.getElementById("logAutoRefreshCb"),h=document.getElementById("logRefreshLiveBtn"),f=document.getElementById("logLiveMeta"),w=document.getElementById("logLiveList"),u=document.getElementById("logFileKindSelect"),S=document.getElementById("logFileSelect"),C=document.getElementById("logTailLinesSelect"),$=document.getElementById("logRefreshFileBtn"),k=document.getElementById("logCopyPathBtn"),A=document.getElementById("logFileMeta"),b=document.getElementById("logFileContent"),E=document.getElementById("closeLogViewerBtn"),F="live",O=null,x=[],M="",m=()=>{O!==null&&(window.clearInterval(O),O=null)},v=()=>{m(),!t.classList.contains("hidden")&&F==="live"&&g.checked&&(O=window.setInterval(()=>{W()},3e3))},P=Y=>{F=Y,n.classList.toggle("active",Y==="live"),s.classList.toggle("active",Y==="files"),i.classList.toggle("hidden",Y!=="live"),a.classList.toggle("hidden",Y!=="files"),v()},H=Y=>{if(Y.length===0){w.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let fe=[...Y].reverse();w.innerHTML=fe.map(te=>{let L=(te.level||"Information").toLowerCase(),z=L==="error"||L==="critical"?"log-lvl-err":L==="warning"?"log-lvl-warn":L==="debug"||L==="trace"?"log-lvl-dbg":"log-lvl-inf",p=(te.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${z}">
          <div class="log-entry-head">
            <span class="mono text-faint">${o(Re(te.timestampUtc))}</span>
            <span class="log-lvl-pill">${o(te.level)}</span>
            <span class="mono text-muted" title="${o(te.category)}">${o(p)}</span>
            ${te.taskId?`<span class="tag tag-parent">#${te.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${o(te.message)}</div>
          ${te.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${o(te.exception)}</pre></details>`:""}
        </div>
      `}).join("")},W=async()=>{try{let Y=l.value.trim().replace(/^#/,""),fe=Y&&/^\d+$/.test(Y)?Number(Y):void 0,te=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:fe,limit:300});f.textContent=`\u5171 ${te.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${te.logsDirectory}`,H(te.entries||[])}catch(Y){f.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${Y.message}`}},Z=async(Y,fe)=>{try{let te=u.value||"all",L=await e.listLogFiles(te);if(x=L.files||[],x.length===0){S.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',A.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${L.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${L.testLogsDirectory}`,b.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(S.innerHTML=x.map(z=>{let p=(z.sizeBytes/1024).toFixed(1),R=z.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",ne=`${z.kind}::${z.fileName}`;return`<option value="${o(ne)}">${o(R)} ${o(z.fileName)} (${p} KB)</option>`}).join(""),Y&&fe){let z=`${Y}::${fe}`,p=x.find(R=>`${R.kind}::${R.fileName}`.toLowerCase()===z.toLowerCase());p&&(S.value=`${p.kind}::${p.fileName}`)}await ce()}catch(te){A.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${te.message}`}},ce=async()=>{let Y=S.value;if(!Y||!Y.includes("::"))return;let[fe,te]=Y.split("::"),L=Number(C.value)||400;b.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let z=await e.readLogFileTail(fe==="test"?"test":"server",te,L);M=z.file.fullPath,A.textContent=`${z.file.fullPath} \xB7 \u5171 ${z.totalLines} \u884C${z.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${L} \u884C\uFF09`:""}`,b.textContent=z.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",b.scrollTop=b.scrollHeight}catch(z){b.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${z.message}`}},$e=async Y=>{l.value=Y?String(Y):"",Se("logViewerModal"),P("live"),await W()},N=async(Y,fe)=>{u.value=Y,Se("logViewerModal"),P("files"),await Z(Y,fe)},ee=()=>{m(),ge("logViewerModal")};return Be({id:"logViewerModal",onClose:ee}),n.onclick=()=>{P("live"),W()},s.onclick=()=>{P("files"),Z()},r.onchange=()=>{W()},h.onclick=()=>{W()},g.onchange=v,d.addEventListener("keydown",Y=>{Y.key==="Enter"&&W()}),l.addEventListener("keydown",Y=>{Y.key==="Enter"&&W()}),u.onchange=()=>{Z()},S.onchange=()=>{ce()},C.onchange=()=>{ce()},$.onclick=()=>{ce()},k.onclick=()=>{M?Ke(M,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):y("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},E.onclick=ee,{openLiveLogs:$e,openLogFile:N,close:ee}}function ms(e,t){let n=document.getElementById("maintModal"),s=document.getElementById("maintModelAdapter"),i=document.getElementById("maintModelList"),a=document.getElementById("maintModelForm"),r=document.getElementById("maintModelId"),l=document.getElementById("maintModelName"),d=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),f=document.getElementById("cleanAllWorktreesBtn"),w=document.getElementById("cleanDeleteBranches"),u=null,S=[],C=()=>{if(!u)return;let A=s.value||Ze(u),b=u.modelsByAdapter?.[A]||[];i.innerHTML=b.length>0?b.map(E=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${o(E.displayName)}</strong>
              <span class="tag mono">${o(E.modelId)}</span>
              <span class="tag">${o(E.source)}</span>
              ${E.description?`<span class="task-id">${o(E.description)}</span>`:""}
            </div>
            ${E.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${o(E.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',i.querySelectorAll("[data-del-model]").forEach(E=>{E.onclick=()=>{let F=E.dataset.delModel;(async()=>{try{await e.deleteModel(A,F),y(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${F}`),await t()}catch(O){y(`\u5220\u9664\u5931\u8D25\uFF1A${O.message}`)}})()}})},$=()=>{if(S.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}g.innerHTML=S.map((A,b)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${o(A.worktreePath)}</div>
          <div class="task-id">${o(A.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${o(A.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${b}">\u6E05\u7406</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(A=>{A.onclick=()=>{let b=S[Number(A.dataset.cleanIdx)];b&&(async()=>{try{let E=await e.cleanupOrphanWorktrees([b.worktreePath],w.checked);y(`\u5DF2\u6E05\u7406 ${E.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await k()}catch(E){y(`\u6E05\u7406\u5931\u8D25\uFF1A${E.message}`)}})()}})},k=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{S=await e.listOrphanWorktrees(),$()}catch(A){g.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${o(A.message)}</div>`}};return Be({id:"maintModal",onClose:()=>ge("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>ge("maintModal"),s.onchange=C,h.onclick=()=>{k()},f.onclick=()=>{(async()=>{try{let A=await e.cleanupOrphanWorktrees([],w.checked);y(`\u5171\u6E05\u7406 ${A.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await k()}catch(A){y(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${A.message}`)}})()},a.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let b=s.value||Ze(u);await e.saveModel(b,r.value.trim(),l.value.trim(),d.value.trim()),a.reset(),y("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(b){y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${b.message}`)}})()}),{open(A){u=A;let b=Ze(A);s.innerHTML=A.adapters.map(E=>`<option value="${o(E.name)}" ${E.name===b?"selected":""}>${o(E.displayName||E.name)}</option>`).join(""),C(),Se("maintModal"),k()},refresh(A){u=A,n.classList.contains("hidden")||C()}}}var ca=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],nt=null,kt=!1,st=null,Tt=!1;function ua(e){let t=[...new Set(e)].sort((a,r)=>a-r),n=t.join(",");if(n==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(n==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(n==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let s=[1,2,3,4,5,6,0],i={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return s.filter(a=>t.includes(a)).map(a=>i[a]).join("\u3001")}function ma(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ue(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",a=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";s&&(s.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${i} \xB7 ${a}`);let r=nt&&e.presets.find(m=>m.id===nt)||null,l=st&&e.rules.find(m=>m.id===st)||null,d=e.presets.length>0?e.presets.map(m=>{let v=e.activePresetId===m.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${v?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${o(m.name)}</strong>
                ${v?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${m.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${o(m.description)}</div>`:""}
              <div class="card-meta">${ma(m)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${o(m.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${o(m.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${o(m.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',g=new Map(e.presets.map(m=>[m.id,m])),h=e.rules.length>0?e.rules.map(m=>{let v=g.get(m.presetId),P=m.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":m.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${m.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${o(P)}</span>
                <span class="tag">${o(ua(m.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${o(v?v.name:m.presetId)}</strong>
                ${m.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${o(m.name||"")}${m.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${Re(m.lastTriggeredAtUtc)}`:""}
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
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Re(m.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',w=r?.dispatchPaused===!0?"pause":r?.dispatchPaused===!1?"resume":"keep",u=kt?`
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
        <input id="perfPresetDesc" type="text" value="${o(r?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",S=l?.daysOfWeek||[1,2,3,4,5],C=Tt?`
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
          ${ca.map(m=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${m.value}" ${S.includes(m.value)?"checked":""} />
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
      ${h}
      ${C}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${f}
    </div>
  `;let $=n.querySelector("#perfPlanGlobalEnabled");$&&($.onchange=()=>{t.onSetEnabled($.checked).then(m=>{t.onShowToast(m.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),Ue(m,t)}).catch(m=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${m.message}`))});let k=n.querySelector("#perfApplyTemplateBtn");k&&(k.onclick=async()=>{let m=e.presets.length>0||e.rules.length>0,v=!1;if(m){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;v=!1}try{let P=await t.onApplyTemplate(v);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),Ue(P,t)}catch(P){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${P.message}`)}});let A=n.querySelector("#perfAddPresetBtn");A&&(A.onclick=()=>{nt=null,kt=!0,Ue(e,t)});let b=n.querySelector("#perfCancelPresetFormBtn");b&&(b.onclick=()=>{nt=null,kt=!1,Ue(e,t)});let E=n.querySelector("#perfPresetForm");E&&(E.onsubmit=async m=>{m.preventDefault();let v=(n.querySelector("#perfPresetName")?.value||"").trim(),P=(n.querySelector("#perfPresetDesc")?.value||"").trim(),H=n.querySelector("#perfPresetDispatch")?.value||"keep",W=(n.querySelector("#perfPresetCpu")?.value||"").trim(),Z=(n.querySelector("#perfPresetCores")?.value||"").trim(),ce=(n.querySelector("#perfPresetConc")?.value||"").trim(),$e=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),N={id:nt||"",name:v,description:P,dispatchPaused:H==="pause"?!0:H==="resume"?!1:null,maxCpuPerformancePercent:W!==""?Number(W):null,testMaxCpuCores:Z!==""?Number(Z):null,maxConcurrency:ce!==""?Number(ce):null,maxConcurrentTestRuns:$e!==""?Number($e):null};try{let ee=await t.onSavePreset(N);nt=null,kt=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${v}\u300D`),Ue(ee,t)}catch(ee){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${ee.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(m=>{m.onclick=async()=>{let v=m.dataset.presetId||"";m.disabled=!0;try{let P=await t.onApplyPreset(v,!1);t.onShowToast(P.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${P.record.presetName}\u300D\uFF1A${P.record.summary}`:`\u9884\u8BBE\u300C${P.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${P.record.errorMessage||P.record.summary}`),Ue(P.snapshot,t)}catch(P){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${P.message}`)}finally{m.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(m=>{m.onclick=()=>{nt=m.dataset.presetId||null,kt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(m=>{m.onclick=async()=>{let v=m.dataset.presetId||"",P=e.presets.find(W=>W.id===v);if(await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${P?.name||v}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))try{let W=await t.onDeletePreset(v);nt===v&&(nt=null,kt=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),Ue(W,t)}catch(W){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}}});let F=n.querySelector("#perfAddRuleBtn");F&&(F.onclick=()=>{st=null,Tt=!0,Ue(e,t)});let O=n.querySelector("#perfCancelRuleFormBtn");O&&(O.onclick=()=>{st=null,Tt=!1,Ue(e,t)});let x=m=>{n.querySelectorAll(".perf-rule-day-cb").forEach(v=>{v.checked=m.includes(Number(v.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>x([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>x([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>x([0,6]));let M=n.querySelector("#perfRuleForm");M&&(M.onsubmit=async m=>{m.preventDefault();let v=(n.querySelector("#perfRuleTime")?.value||"").trim(),P=n.querySelector("#perfRulePreset")?.value||"",H=(n.querySelector("#perfRuleName")?.value||"").trim(),W=n.querySelector("#perfRuleNotify")?.checked??!0,Z=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(ce=>ce.checked).map(ce=>Number(ce.value));try{let ce=await t.onSaveRule({id:st||"",name:H,enabled:l?.enabled??!0,presetId:P,daysOfWeek:Z,timeOfDay:v,notifyOnTrigger:W});st=null,Tt=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),Ue(ce,t)}catch(ce){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${ce.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(m=>{m.onclick=async()=>{let v=m.dataset.ruleId||"",P=m.dataset.nextEnabled==="1";try{let H=await t.onToggleRule(v,P);t.onShowToast(P?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),Ue(H,t)}catch(H){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${H.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(m=>{m.onclick=()=>{st=m.dataset.ruleId||null,Tt=!0,Ue(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(m=>{m.onclick=async()=>{let v=m.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let H=await t.onDeleteRule(v);st===v&&(st=null,Tt=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),Ue(H,t)}catch(H){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}}})}function ps(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((a,r)=>{let l=a.name===t?1:0,d=r.name===t?1:0;if(l!==d)return d-l;let g=a.isAvailable?1:0,h=r.isAvailable?1:0;return g!==h?h-g:a.name.localeCompare(r.name)}).map(a=>{let r=a.displayName?.trim()||a.name,l=!!(t&&a.name===t),d=!!a.capabilities?.supportsLiveProbe,g=!!a.capabilities?.supportsDynamicModelSync,h=!!a.capabilities?.supportsConnectionConfig,f=a.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${o(a.transportKind)}</span>`:"",w=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",u=d||g||h?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
            ${w}
            ${f}
          </div>
          ${u}
        </div>
        ${a.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${o(a.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function gs(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function pa(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function ga(e){return`pwsh -File "${e}"`}function ha(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function hs(e,t,n="auto"){let s=t.getBoundingClientRect(),i=window.innerWidth,a=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,d=e.offsetHeight||0,h=n==="left"||n==="auto"&&s.left+s.width/2<i/2?s.left:s.right-l,f=Math.max(r,i-l-r),w=Math.max(r,Math.min(h,f));e.style.left=`${Math.round(w)}px`,e.style.right="auto";let u=s.bottom+6,S=u;if(d>0&&u+d>a-r&&s.top-d-6>=r)S=s.top-d-6;else{let C=d>0?Math.min(d,a-r*2):Math.min(200,a-r*2),$=Math.max(r,a-C-r);S=Math.max(r,Math.min(u,$))}e.style.top=`${Math.round(S)}px`}function hn(e,t,n){let s=t.mergeQueue,i=t.testQueue,a=s?.active,r=s?.queued||[],l=i?.running||[],d=i?.queued||[],g=i?.maxConcurrentTestRuns??t.snapshot.maxConcurrentTestRuns??1,h=a?l.find(k=>k.taskId===a.taskId&&k.kind==="MergeVerify"):void 0,f=a?`<div class="queue-entry" data-pop-task="${a.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${a.taskId}</span> <strong>${o(a.taskTitle)}</strong></span>
         </div>
         ${Jt(a,void 0,h)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',w=r.length>0?r.map(k=>`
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
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',S=d.length>0?d.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${k.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${o(k.taskTitle)}</span>
            <span class="test-progress-meta">${k.estimatedRemainingMs?`\u7EA6\u7B49 ~${We(k.estimatedRemainingMs)}`:o(k.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",C=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${s.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${l.length}/${g}</span>
    </div>
    ${C}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(a?1:0)+r.length}</span>
        </div>
        ${f}
        ${w?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${r.length}\uFF09</div>${w}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${l.length}/${g} \xB7 \u961F ${d.length}</span>
        </div>
        ${u}
        ${S?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${d.length}\uFF09</div>${S}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(k=>{k.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(k.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&s?.mergeLockTaskId){let k=s.mergeLockTaskId;$.onclick=()=>{(async()=>await Ye(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${k} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}}function en(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:a,testQueue:r}=t,l=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,g=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,h=Math.max(1,i?.totalLogicalProcessors??16),f=i?.testMaxCpuCores??0,w=f>0&&f<h?`${f}/${h}`:`\u4E0D\u9650(${h})`,u=a.find(N=>N.name==="antigravity"),S=e.dataset.antigravityConnectOpen==="1",C=pa(t),$=ga(C),k=ha(C),A=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",b=ps(a,A,S),E=l&&i?`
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
          <span class="stepper-val">${w}</span>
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
        ${A?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${o(A)}</span>`:""}
      </div>
      ${b}
      ${u?`
      <div id="resAntigravityForm" class="${S?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${o(k)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${o($)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${o(C)}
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
  `;let F=e.querySelector("#resDecConc");F&&(F.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let O=e.querySelector("#resIncConc");O&&(O.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let x=e.querySelector("#resDecTest");x&&(x.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,g-1))});let M=e.querySelector("#resIncTest");M&&(M.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,g+1))});let m=e.querySelector("#resDecCores");m&&(m.onclick=()=>{if(h<=1)return;let N=f<=0||f>=h?h-1:Math.max(1,f-1);n.onUpdateRuntime(void 0,void 0,void 0,N)});let v=e.querySelector("#resIncCores");v&&(v.onclick=()=>{if(f<=0||f>=h)return;let N=f+1>=h?0:f+1;n.onUpdateRuntime(void 0,void 0,void 0,N)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(N=>{N.onclick=()=>{let ee=N.dataset.presetId||"";!ee||!n.onApplyPerformancePreset||(N.disabled=!0,n.onApplyPerformancePreset(ee).finally(()=>{N.disabled=!1}))}});let P=e.querySelector("#resProbeAntigravityBtn");P&&(P.onclick=()=>{n.onProbeAntigravity&&(P.disabled=!0,P.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{P.disabled=!1,P.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let H=e.querySelector("#resToggleConnectBtn"),W=e.querySelector("#resAntigravityForm");H&&W&&(H.onclick=()=>{let N=W.classList.contains("hidden");e.dataset.antigravityConnectOpen=N?"1":"0",W.classList.toggle("hidden",!N),H.textContent=N?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let Z=e.querySelector("#resCopyChatPromptBtn");Z&&(Z.onclick=()=>{navigator.clipboard?.writeText(k).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${k}`)})});let ce=e.querySelector("#resCopySyncCmdBtn");ce&&(ce.onclick=()=>{navigator.clipboard?.writeText($).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${$}`)})});let $e=e.querySelector("#resAgSubmitBtn");$e&&($e.onclick=()=>{if(!n.onConnectAntigravity)return;let N=e.querySelector("#resAgAddress")?.value.trim()??"",ee=e.querySelector("#resAgToken")?.value.trim()??"",Y=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!N||!ee){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}$e.disabled=!0,$e.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:N,csrfToken:ee,projectId:Y||void 0}).then(fe=>{fe?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{$e.disabled=!1,$e.textContent="\u8FDE\u63A5"})}),gs(e,n)}function fa(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",s=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",i=(t.presets||[]).slice(0,6).map(a=>`<button type="button" class="btn btn-xs ${t.activePresetId===a.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${o(a.id)}" title="${o(a.description||a.name)}">${o(a.name)}</button>`).join("");return`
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
  `}var fs=!1,ae=null;function Dt(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function tn(e){if(!ae)return;let t=ae.resolve;ae=null,ge("pathPickerModal"),t(e)}async function Je(e){if(!ae)return;let t=Dt();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await ae.transport.browseFileSystem({path:e,mode:ae.mode,includeHidden:ae.includeHidden});if(!ae)return;ae.lastResult=n,ae.currentPath=n.currentPath||"",ae.mode==="directory"&&(ae.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),vn()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${o(n.message)}</div>`}}function vn(){if(!ae||!ae.lastResult)return;let e=Dt(),t=ae.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!ae.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(a=>{let r=a.kind==="home"?"home":a.kind==="drive"?"hard-drive":a.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===a.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${o(a.fullPath)}" title="${o(a.fullPath)}">${X(r,12)}<span>${o(a.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(a=>{a.onclick=()=>{Je(a.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${X("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((a,r,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===l.length-1?"is-active":""}" data-pp-crumb="${o(a.fullPath)}" title="${o(a.fullPath)}">${o(a.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(a=>{a.onclick=()=>{let r=a.dataset.ppCrumb||"";Je(r==="__roots__"?"__roots__":r)}});let s=ae.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(a=>!s||a.name.toLowerCase().includes(s));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=i.map(a=>{let r=!!(ae?.selectedPath&&ae.selectedPath.toLowerCase()===a.fullPath.toLowerCase()),l=a.isDirectory?a.isGitRepository?"git-branch":"folder":"file-text",d=a.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",g=!a.isDirectory&&typeof a.sizeBytes=="number"?`<span class="text-faint mono">${a.sizeBytes<1024?`${a.sizeBytes} B`:`${(a.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",h=a.isDirectory||ae?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${o(a.fullPath)}">\u9009\u4E2D</button>`:"",f=a.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${o(a.fullPath)}" data-pp-dir="${a.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${a.isGitRepository?"is-git":""}">${X(l,15)}</span>
              <span class="path-entry-name" title="${o(a.fullPath)}">${o(a.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${g}
              ${f}
              ${h}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(a=>{let r=a.dataset.ppRow||"",l=a.dataset.ppDir==="1";a.onclick=()=>{ae&&(l?Je(r):(ae.selectedPath=r,fn(),vn()))},a.ondblclick=()=>{ae&&(!l||ae.mode==="directory")&&tn(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(a=>{a.onclick=r=>{r.stopPropagation(),ae&&(ae.selectedPath=a.dataset.ppSelect||"",fn(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let d=(l.dataset.ppRow||"").toLowerCase()===ae?.selectedPath.toLowerCase();l.classList.toggle("is-selected",d)}))}})),fn()}function fn(){if(!ae)return;let e=Dt(),t=ae.selectedPath||ae.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function va(){if(fs)return;fs=!0;let e=Dt();Be({id:"pathPickerModal",onClose:()=>{if(ae){let n=ae.resolve;ae=null,n(null)}}}),e.closeBtn.onclick=()=>tn(null),e.cancelBtn.onclick=()=>tn(null),e.confirmBtn.onclick=()=>{let n=ae?.selectedPath||ae?.currentPath||"";n&&tn(n)},e.goBtn.onclick=()=>{Je(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Je(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{ae?.lastResult&&Je(ae.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Je("__roots__")},e.refreshBtn.onclick=()=>{ae&&Je(ae.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{ae&&(ae.includeHidden=e.hiddenCb.checked,Je(ae.currentPath||"__roots__"))},e.filterInput.oninput=()=>{ae&&(ae.filterText=e.filterInput.value,vn())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!ae||!ae.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){y("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await ae.transport.createDirectory(ae.currentPath,n);e.newFolderWrap.classList.add("hidden"),y(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${s.name}`),await Je(s.fullPath)}catch(s){y(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function ya(e,t={}){va(),ae&&(ae.resolve(null),ae=null);let n=Dt();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{ae={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Se("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Je(t.initialPath?.trim()||void 0)})}function Ft(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(s,e),s.appendChild(e));let a=document.createElement("button");a.type="button",a.className="btn btn-sm path-browse-btn",a.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",a.innerHTML=`${X("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,a.onclick=()=>{ya(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(a)}function nn(e,t,n){let s=t.repositories||[],i=t.activeRepositoryId||null,a=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':s.map(r=>{let l=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${r.runningTaskCount}${r.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${X("folder",14)}<span>\u5207\u6362 Git \u4ED3\u5E93</span></h3>
      <span class="text-muted">${s.length} \u4E2A\u5DF2\u767B\u8BB0</span>
    </div>
    <div class="repo-switcher-list">${a}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${X("plus",13)}<span>\u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${X("sliders",13)}<span>\u7528\u6237\u914D\u7F6E</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let l=r.dataset.switchRepo||"";if(!l||l===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function vs(e,t,n,s){let i=t.adapters||[],a=t.userConfig,r=a?.defaultAdapter||"auto",l=a?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${l?`\uFF08\u5F53\u524D\uFF1A${o(l)}\uFF09`:""}</option>`,...i.map(u=>{let S=u.displayName||u.name,C=u.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${o(u.name)}"${r===u.name?" selected":""}>${o(S)} (${C})</option>`})].join(""),g=i.map(u=>`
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
          <h3>${X("folder",15)}<span>\u6DFB\u52A0\u5DF2\u6709\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3>${X("folder-plus",15)}<span>\u65B0\u5EFA\u672C\u5730 Git \u4ED3\u5E93</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${X("bot",15)}<span>\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span></h3>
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
  `,Ft(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Ft(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let h=e.querySelector("#emptyAddRepoForm");h.onsubmit=u=>{u.preventDefault();let S=e.querySelector("#emptyAddRepoBtn"),C=e.querySelector("#emptyAddRepoPath").value.trim(),$=e.querySelector("#emptyAddRepoName").value.trim(),k=e.querySelector("#emptyAddRepoBranch").value.trim(),A=e.querySelector("#emptyAddInitGit").checked;C&&(S.disabled=!0,S.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:C,name:$||void 0,baseBranch:k||void 0,createDirectory:!1,initializeGit:A,createInitialCommit:!0,activate:!0}).then(async b=>{y(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${b.repository.name}`),await s.onRepositoryChanged()}).catch(b=>{y(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{S.disabled=!1,S.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let f=e.querySelector("#emptyCreateRepoForm");f.onsubmit=u=>{u.preventDefault();let S=e.querySelector("#emptyCreateRepoBtn"),C=e.querySelector("#emptyCreateRepoPath").value.trim(),$=e.querySelector("#emptyCreateRepoName").value.trim(),k=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",A=e.querySelector("#emptyCreateInitCommit").checked;C&&(S.disabled=!0,S.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:C,name:$||void 0,baseBranch:k,createDirectory:!0,initializeGit:!0,createInitialCommit:A,activate:!0}).then(async b=>{y(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${b.repository.name}`),await s.onRepositoryChanged()}).catch(b=>{y(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${b.message}`)}).finally(()=>{S.disabled=!1,S.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let w=e.querySelector("#emptyUserPrefForm");w.onsubmit=u=>{u.preventDefault();let S=e.querySelector("#emptyPrefAdapter").value,C=e.querySelector("#emptyPrefModel").value.trim();n.updateUserConfig({defaultAdapter:S,defaultModel:C}).then(async()=>{y("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await s.onUserConfigUpdated()}).catch($=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${$.message}`)})}}function ys(e,t){let n=document.getElementById("repoManagerModal"),s=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),a=document.getElementById("repoMgrTabUserBtn"),r="repos",l=null,d=[],g=null,h=null,f=()=>ge("repoManagerModal");Be({id:"repoManagerModal",onClose:()=>ge("repoManagerModal")}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos",u()},a.onclick=()=>{r="user",u()};async function w($){l=$;try{let k=await e.listRepositories();d=k.repositories||[],g=k.activeRepositoryId||null,h=k.userConfig||$?.userConfig||null}catch{d=$?.repositories||[],g=$?.activeRepositoryId||null,h=$?.userConfig||null}u()}function u(){i.classList.toggle("active",r==="repos"),a.classList.toggle("active",r==="user"),r==="repos"?S():C()}function S(){let $=d.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':d.map(b=>{let E=!!(g&&b.id===g);return`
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
        <div class="repo-mgr-list">${$}</div>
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
    `,s.querySelectorAll("[data-mgr-wt-toggle]").forEach(b=>{b.onchange=()=>{let E=b.dataset.mgrWtToggle||"";if(!E)return;let F=b.checked;b.disabled=!0,e.updateRepositorySettings(E,{requireWalkthrough:F}).then(async O=>{d=O.repositories||d,y(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${O.repository.name}\u300D${F?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(O=>{b.checked=!F,y(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${O.message}`)}).finally(()=>{b.disabled=!1})}}),s.querySelectorAll("[data-mgr-switch]").forEach(b=>{b.onclick=()=>{let E=b.dataset.mgrSwitch||"";E&&(b.disabled=!0,e.switchRepository(E).then(async F=>{y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${F.repository.name}`),f(),await t.onRepositoryChanged()}).catch(F=>{y(`\u5207\u6362\u5931\u8D25\uFF1A${F.message}`),b.disabled=!1}))}}),s.querySelectorAll("[data-mgr-remove]").forEach(b=>{b.onclick=()=>{let E=b.dataset.mgrRemove||"",F=b.dataset.mgrName||E;E&&(async()=>{if(await Ye(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${F}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(E,!1),y(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${F}`),await t.onRepositoryChanged(),await w(l)}catch(x){let M=x.message;if(M.includes("force=true")){if(!await Ye(`${M}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(E,!0),y(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${F}`),await t.onRepositoryChanged(),await w(l)}else y(`\u79FB\u9664\u5931\u8D25\uFF1A${M}`)}})()}});let k=s.querySelector("#mgrRepoPath");Ft(k,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let A=s.querySelector("#mgrAddRepoForm");A.onsubmit=b=>{b.preventDefault();let E=s.querySelector("#mgrAddRepoSubmitBtn"),F=s.querySelector("#mgrRepoPath").value.trim(),O=s.querySelector("#mgrRepoName").value.trim(),x=s.querySelector("#mgrRepoBranch").value.trim(),M=s.querySelector("#mgrCreateDir").checked,m=s.querySelector("#mgrInitGit").checked||M,v=s.querySelector("#mgrInitCommit").checked;F&&(E.disabled=!0,E.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:F,name:O||void 0,baseBranch:x||void 0,createDirectory:M,initializeGit:m,createInitialCommit:v,activate:!0}).then(async P=>{y(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${P.repository.name}`),f(),await t.onRepositoryChanged()}).catch(P=>{y(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${P.message}`)}).finally(()=>{E.disabled=!1,E.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function C(){let $=h,k=l?.adapters||[],A=$?.defaultAdapter||"auto",b=$?.effectiveDefaultAdapter||l?.config?.defaultAdapter||"",E=[`<option value="auto"${A==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${b?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${o(b)}\uFF09`:""}</option>`,...k.map(x=>{let M=x.displayName||x.name;return`<option value="${o(x.name)}"${A===x.name?" selected":""}>${o(M)}\uFF08${x.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join("");s.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>\u9010\u7528\u6237\u672C\u5730\u914D\u7F6E\uFF08\u4E0D\u8FDB\u5165 Git \u4ED3\u5E93\uFF09</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">\u914D\u7F6E\u76EE\u5F55\uFF1A${o($?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">\u914D\u7F6E\u6587\u4EF6\uFF1A${o($?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>
        <label class="field">
          <span>\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
          <select id="ucDefaultAdapter">${E}</select>
          <span class="text-muted" style="font-size:11px;">\u4EC5\u5BF9\u672A\u5728\u9879\u76EE .agentboard.json \u4E2D\u5199\u6B7B defaultAdapter \u7684\u4ED3\u5E93\u751F\u6548\uFF1B\u9009\u300C\u81EA\u52A8\u300D\u4F1A\u4F18\u5148\u9009\u7528\u672C\u673A\u5DF2\u8FDE\u63A5/\u53EF\u7528\u7684 Harness\uFF0C\u4E0D\u518D\u7ED1\u5B9A Antigravity\u3002</span>
        </label>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultModel" type="text" value="${o($?.defaultModel||"")}" placeholder="\u7559\u7A7A\u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55\uFF08\u53EF\u9009\uFF09</span>
            <input id="ucDefaultWorktreeRoot" type="text" value="${o($?.defaultWorktreeRoot||"")}" placeholder="\u7559\u7A7A\u6309\u9879\u76EE\u9ED8\u8BA4 ../.agentboard-worktrees" />
          </label>
        </div>
        <div class="field-row">
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u4E3B\u673A\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerHost" type="text" value="${o($?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>\u9ED8\u8BA4\u76D1\u542C\u7AEF\u53E3\uFF08\u91CD\u542F\u670D\u52A1\u751F\u6548\uFF09</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${$?.serverPort||18490}" />
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">\u4FDD\u5B58\u7528\u6237\u914D\u7F6E</button>
        </div>
      </form>
    `;let F=s.querySelector("#ucDefaultWorktreeRoot");Ft(F,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let O=s.querySelector("#userConfigForm");O.onsubmit=x=>{x.preventDefault();let M=s.querySelector("#ucSaveBtn"),m=s.querySelector("#ucDefaultAdapter").value,v=s.querySelector("#ucDefaultModel").value.trim(),P=s.querySelector("#ucDefaultWorktreeRoot").value.trim(),H=s.querySelector("#ucServerHost").value.trim(),W=Number(s.querySelector("#ucServerPort").value)||18490;M.disabled=!0,e.updateUserConfig({defaultAdapter:m,defaultModel:v,defaultWorktreeRoot:P,serverHost:H,serverPort:W}).then(async Z=>{h=Z,y("\u9010\u7528\u6237\u914D\u7F6E\u5DF2\u4FDD\u5B58"),await t.onUserConfigUpdated(),C()}).catch(Z=>{y(`\u4FDD\u5B58\u5931\u8D25\uFF1A${Z.message}`)}).finally(()=>{M.disabled=!1})}}return{open($,k="repos"){r=k,Se("repoManagerModal"),w($)},close:f}}function bs(e,t,n){let s=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),a=document.getElementById("scheduleForm"),r=document.getElementById("scheduleFormTitle"),l=document.getElementById("schName"),d=document.getElementById("schKind"),g=document.getElementById("schIntervalWrap"),h=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),w=document.getElementById("schCronExpr"),u=document.getElementById("schCronPreset"),S=document.getElementById("schPrecheckCommand"),C=document.getElementById("schPrecheckTimeout"),$=document.getElementById("schTitleTemplate"),k=document.getElementById("schDesc"),A=document.getElementById("schPriority"),b=document.getElementById("schMode"),E=document.getElementById("schAutoMerge"),F=document.getElementById("schAdapter"),O=document.getElementById("schModel"),x=document.getElementById("schPreset"),M=document.getElementById("schTagPicker"),m=document.getElementById("schEnabled"),v=document.getElementById("schPublish"),P=null,H=null,W=new Set,Z=()=>{let L=d.value==="Cron";g.classList.toggle("hidden",L),h.classList.toggle("hidden",!L)},ce=(L,z)=>{if(!P)return;let p=P.modelsByAdapter?.[L]||[],R=p.map(ne=>`<option value="${o(ne.modelId)}">${o(ne.displayName)} (${o(ne.modelId)})</option>`);z&&!p.some(ne=>ne.modelId===z)&&R.unshift(`<option value="${o(z)}">${o(z)}</option>`),O.innerHTML=R.join("")||'<option value="pro">pro</option>',z?O.value=z:P.config.defaultModel&&p.some(ne=>ne.modelId===P.config.defaultModel)&&(O.value=P.config.defaultModel)},$e=(L,z,p)=>{if(!P)return;let R=Ze(P),ne=[...new Set([R,...P.adapters.map(j=>j.name)].filter(Boolean))];F.innerHTML=ne.map(j=>`<option value="${o(j)}">${o(j)}</option>`).join("");let oe=L||R;F.value=oe,ce(oe,z);let B=[...new Set(["default",...P.config.verifyPresets||[],"skip"])];x.innerHTML=B.map(j=>`<option value="${o(j)}">${j==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":j==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(j)}</option>`).join(""),x.value=p||"default";let U=et(P.snapshot.tags||[]);if(U.length===0){M.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}M.innerHTML=U.map(({tag:j,depth:me})=>`
      <label class="picker-row" style="padding-left:${me*14+4}px;">
        <input type="checkbox" data-sch-tag="${j.id}" ${W.has(j.id)?"checked":""} />
        <span class="color-dot" style="background:${o(j.color)};"></span>
        <span class="picker-text">${o(j.name)}</span>
      </label>
    `).join(""),M.querySelectorAll("[data-sch-tag]").forEach(j=>{j.onchange=()=>{let me=Number(j.dataset.schTag);j.checked?W.add(me):W.delete(me)}})},N=()=>{H=null,W=new Set,r.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",a.reset(),d.value="Interval",f.value="60",w.value="0 9 * * *",u.value="",S.value="",C.value="120",A.value="50",b.value="AutoImplement",E.value=P?.config.autoMergeByDefault===!1?"false":"true",m.checked=!0,v.checked=!0,Z(),$e()},ee=L=>{H=L.id,W=new Set(L.tagIds||[]),r.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${L.id}\uFF1A${L.name}`,l.value=L.name,d.value=L.scheduleKind,f.value=String(L.intervalMinutes||60),w.value=L.cronExpression||"0 9 * * *",u.value="",S.value=L.precheckCommand||"",C.value=String(L.precheckTimeoutSeconds||120),$.value=L.taskTitleTemplate,k.value=L.taskDescription||"",A.value=String(L.priority),b.value=L.executionMode,E.value=L.autoMerge?"true":"false",m.checked=L.enabled,v.checked=L.publishImmediately,Z(),$e(L.adapterName,L.model,L.verifyPreset)},Y=L=>{if(L.scheduleKind==="Cron")return`Cron: ${L.cronExpression||"-"}`;let z=L.intervalMinutes;return z%1440===0?`\u6BCF ${z/1440} \u5929`:z%60===0?`\u6BCF ${z/60} \u5C0F\u65F6`:`\u6BCF ${z} \u5206\u949F`},fe=L=>{let z=!!(L.precheckCommand&&L.precheckCommand.trim()),p=L.lastPrecheckOutcome&&L.lastPrecheckOutcome!=="None";if(!z&&!p&&(L.healthySkipCount||0)<=0)return"";let R=It(L.lastPrecheckOutcome),ne=`${L.precheckTimeoutSeconds||120}s`,oe=L.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${o(Re(L.lastPrecheckAtUtc))}</span>`:"",B=z?`<div class="schedule-precheck-cmd" title="${o(L.precheckCommand)}">\u547D\u4EE4 (${ne})\uFF1A${o(L.precheckCommand)}</div>`:"",U=L.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${o(L.lastPrecheckSummary)}">${o(L.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${R.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${R.tagClass}">${o(R.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${L.healthySkipCount||0} \u6B21</span>
          </span>
          ${oe}
        </div>
        ${B}
        ${U}
      </div>
    `},te=()=>{if(!P)return;let L=P.snapshot.scheduledTasks||[];if(L.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}i.innerHTML=L.map(p=>{let R=p.lastTaskStatus?De[p.lastTaskStatus]||p.lastTaskStatus:"\u5DF2\u79FB\u9664",ne=!!(p.lastTaskId&&p.lastTaskStatus&&!["Done","Cancelled"].includes(p.lastTaskStatus)),oe=!!(p.precheckCommand&&p.precheckCommand.trim()),B=It(p.lastPrecheckOutcome),U=p.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${p.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${p.lastTaskId} [${o(R)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',j=fe(p),me=p.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${o(p.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${p.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${p.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${p.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${p.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",re=oe||p.lastPrecheckOutcome&&p.lastPrecheckOutcome!=="None"?`<span class="tag ${B.tagClass}">${o(B.label)}</span>`:"",Ie=oe||(p.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${p.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${p.hasOverlapWarning||p.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${o(p.name)}</strong>
              <span class="tag ${p.enabled?"tag-hash":""}">${p.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${o(Y(p))}</span>
              ${re}
              ${!oe&&ne?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${p.id} \xB7 \u5EFA\u5355 ${p.triggerCount} \u6B21${Ie}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${o(p.taskTitleTemplate)} \xB7 ${o(p.model)} \xB7 P${p.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${p.enabled?o(Re(p.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${p.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${o(Re(p.lastTriggeredAtUtc))}`:""}
          </div>
          ${j}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${U}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${p.id}" data-next-enabled="${p.enabled?"false":"true"}">${p.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${p.id}">${oe?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${p.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${p.id}">\u5220\u9664</button>
            </div>
          </div>
          ${me}
        </div>
      `}).join("");let z=new Map(L.map(p=>[p.id,p]));i.querySelectorAll("[data-jump-sch-task]").forEach(p=>{p.onclick=()=>{ge("scheduleModal"),n(Number(p.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(p=>{p.onclick=()=>{let R=Number(p.dataset.toggleSch),ne=p.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(R,ne),y(ne?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(oe){y(`\u5207\u6362\u5931\u8D25\uFF1A${oe.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(p=>{p.onclick=()=>{let R=Number(p.dataset.triggerSch),ne=p.textContent||"\u7ACB\u5373\u89E6\u53D1";p.disabled=!0,p.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let oe=await e.triggerScheduleNow(R);y(oe.message||(oe.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(oe){y(`\u89E6\u53D1\u5931\u8D25\uFF1A${oe.message}`)}finally{p.disabled=!1,p.textContent=ne}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(p=>{p.onclick=()=>{let R=Number(p.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(R),y("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(ne){y(`\u6D88\u9664\u5931\u8D25\uFF1A${ne.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(p=>{p.onclick=()=>{let R=z.get(Number(p.dataset.editSch));R&&ee(R)}}),i.querySelectorAll("[data-del-sch]").forEach(p=>{p.onclick=()=>{let R=Number(p.dataset.delSch);(async()=>{try{await e.deleteSchedule(R),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),H===R&&N(),await t()}catch(ne){y(`\u5220\u9664\u5931\u8D25\uFF1A${ne.message}`)}})()}})};return d.onchange=Z,F.onchange=()=>ce(F.value),u.onchange=()=>{u.value&&(w.value=u.value)},Be({id:"scheduleModal",onClose:()=>ge("scheduleModal")}),document.getElementById("closeScheduleModalBtn").onclick=()=>ge("scheduleModal"),document.getElementById("resetScheduleFormBtn").onclick=()=>N(),a.addEventListener("submit",L=>{L.preventDefault(),(async()=>{try{let z=S.value.trim(),p=Number(C.value),R=Number.isFinite(p)&&C.value.trim()!==""?Math.round(p):120,ne={name:l.value.trim(),enabled:m.checked,scheduleKind:d.value,intervalMinutes:Number(f.value)||60,cronExpression:d.value==="Cron"?w.value.trim():null,taskTitleTemplate:$.value.trim(),taskDescription:k.value.trim(),priority:Number(A.value)||50,executionMode:b.value,autoMerge:E.value==="true",adapterName:F.value,model:O.value,verifyPreset:x.value,tagIds:[...W],publishImmediately:v.checked,precheckCommand:z||null,clearPrecheckCommand:H!==null&&!z,precheckTimeoutSeconds:R};H!==null?(await e.updateSchedule(H,ne),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(ne),y("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),N(),await t()}catch(z){y(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${z.message}`)}})()}),{open(L){P=L,N(),te(),Se("scheduleModal",{focusSelector:"#schName"})},refresh(L){P=L,s.classList.contains("hidden")||te()}}}var ct=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ks(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],i=n[2],a=n[3];return`#${s}${s}${i}${i}${a}${a}`.toLowerCase()}return t}function Ts(e,t={}){let n=ks(t.initialColor||ct[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="\u6253\u5F00\u7CFB\u7EDF\u53D6\u8272\u76D8">
          <span class="color-swatch-preview" style="background:${o(n)};"></span>
          <input type="color" class="color-native-input" value="${o(n)}" aria-label="\u7CFB\u7EDF\u53D6\u8272\u5668" />
          <span class="color-trigger-icon">${X("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${o(n)}" maxlength="7" spellcheck="false" aria-label="\u5341\u516D\u8FDB\u5236\u989C\u8272\u503C" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="\u9884\u8BBE\u8272\u677F">
        ${ct.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="\u9009\u62E9\u989C\u8272 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),a=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),l=(d,g)=>{n=ks(d,n),s.value=n,a.value=n,i.style.background=n;for(let h of r)h.classList.toggle("is-active",(h.dataset.presetColor||"").toLowerCase()===n);g&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),a.addEventListener("input",()=>{let d=a.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&l(d,!0)}),a.addEventListener("blur",()=>{l(a.value,!0)});for(let d of r)d.onclick=()=>{l(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>l(d,!1)}}function $s(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),a=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),l=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),g=document.getElementById("tagDesc"),h=document.getElementById("tagDefaultModel"),f=document.getElementById("tagDefaultPreset"),w=document.getElementById("tagDefaultWalkthrough"),u=document.getElementById("tagPromptHint"),S=document.getElementById("tagSortOrder"),C=document.getElementById("tagDeletePolicy"),$=Ts(d,{initialColor:ct[0]}),k=null,A=null,b=M=>{if(!k)return;let m=et(k.snapshot.tags||[]);l.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...m.filter(W=>W.tag.id!==M).map(W=>`<option value="${W.tag.id}">${"\u3000".repeat(W.depth)}${o(W.tag.name)}</option>`)].join("");let v=Ze(k),P=k.modelsByAdapter?.[v]||[];h.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09</option>',...P.map(W=>`<option value="${o(W.modelId)}">${o(W.displayName)} (${o(W.modelId)})</option>`)].join("");let H=[...new Set(["default",...k.config.verifyPresets||[],"skip"])];f.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...H.map(W=>`<option value="${o(W)}">${W==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":W==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(W)}</option>`)].join("")},E=(M=null)=>{A=null,a.textContent=M?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${M}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",i.reset(),$.setValue(ct[0]),S.value="0",w.value="",b(null),l.value=M?String(M):""},F=M=>{A=M.id,a.textContent=`\u7F16\u8F91\u6807\u7B7E #${M.id}\uFF1A${M.name}`,b(M.id),r.value=M.name,l.value=M.parentId?String(M.parentId):"",$.setValue(M.color||ct[0]),g.value=M.description||"",h.value=M.defaultModel||"",f.value=M.defaultVerifyPreset||"",w.value=M.defaultRequireWalkthrough===!0?"true":M.defaultRequireWalkthrough===!1?"false":"",u.value=M.promptHint||"",S.value=String(M.sortOrder||0)},O=()=>{if(!k)return;let M=et(k.snapshot.tags||[]);if(M.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}s.innerHTML=M.map(({tag:v,depth:P})=>`
      <div class="tag-tree-row" style="padding-left:${P*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${o(v.color)};"></span>
          <strong>${o(v.name)}</strong>
          ${v.defaultModel?`<span class="tag">${o(v.defaultModel)}</span>`:""}
          ${v.defaultVerifyPreset?`<span class="tag">${o(v.defaultVerifyPreset)}</span>`:""}
          ${v.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':v.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${v.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${v.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${v.id}">\u5220</button>
        </div>
      </div>
    `).join("");let m=new Map((k.snapshot.tags||[]).map(v=>[v.id,v]));s.querySelectorAll("[data-add-child]").forEach(v=>{v.onclick=()=>E(Number(v.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(v=>{v.onclick=()=>{let P=m.get(Number(v.dataset.editTag));P&&F(P)}}),s.querySelectorAll("[data-del-tag]").forEach(v=>{v.onclick=()=>{let P=Number(v.dataset.delTag);(async()=>{try{await e.deleteTag(P,C.value),y("\u6807\u7B7E\u5DF2\u79FB\u9664"),A===P&&E(),await t()}catch(H){y(`\u5220\u9664\u5931\u8D25\uFF1A${H.message}`)}})()}})},x=()=>ge("tagModal");return Be({id:"tagModal",onClose:()=>ge("tagModal")}),document.getElementById("closeTagModalBtn").onclick=x,document.getElementById("resetTagFormBtn").onclick=()=>E(),document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let M=await e.seedDefaultTags();y(M.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${M.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(M){y(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${M.message}`)}})()},i.addEventListener("submit",M=>{M.preventDefault(),(async()=>{try{let m=l.value?Number(l.value):null,v={name:r.value.trim(),color:$.getValue()||ct[0],description:g.value.trim(),sortOrder:Number(S.value)||0};A!==null?(m!==null?v.parentId=m:v.clearParentId=!0,h.value?v.defaultModel=h.value:v.clearDefaultModel=!0,f.value?v.defaultVerifyPreset=f.value:v.clearDefaultVerifyPreset=!0,w.value==="true"?v.defaultRequireWalkthrough=!0:w.value==="false"?v.defaultRequireWalkthrough=!1:v.clearDefaultRequireWalkthrough=!0,u.value.trim()?v.promptHint=u.value.trim():v.clearPromptHint=!0,await e.updateTag(A,v),y("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(m!==null&&(v.parentId=m),h.value&&(v.defaultModel=h.value),f.value&&(v.defaultVerifyPreset=f.value),w.value==="true"?v.defaultRequireWalkthrough=!0:w.value==="false"&&(v.defaultRequireWalkthrough=!1),u.value.trim()&&(v.promptHint=u.value.trim()),await e.createTag(v),y("\u6807\u7B7E\u5DF2\u521B\u5EFA")),E(),await t()}catch(m){y(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${m.message}`)}})()}),{open(M){k=M,E(),O(),Se("tagModal",{focusSelector:"#tagName"})},refresh(M){k=M,n.classList.contains("hidden")||O()}}}function ws(e,t){let n=document.getElementById("taskModal"),s=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),a=document.getElementById("inTitle"),r=document.getElementById("inDesc"),l=document.getElementById("inPriority"),d=document.getElementById("inMode"),g=document.getElementById("inAutoMerge"),h=document.getElementById("inParentTask"),f=document.getElementById("inAdapter"),w=document.getElementById("inModelSelect"),u=document.getElementById("customModelWrap"),S=document.getElementById("inCustomModel"),C=document.getElementById("inSaveCustomModel"),$=document.getElementById("inPreset"),k=document.getElementById("inRequireWalkthrough"),A=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),E=document.getElementById("tagPicker"),F=document.getElementById("depSearchInput"),O=document.getElementById("depShowDone"),x=document.getElementById("depSelectedChips"),M=document.getElementById("depPicker"),m=document.getElementById("submitTaskBtn"),v=document.getElementById("taskAddImgBtn"),P=document.getElementById("taskAddFileBtn"),H=document.getElementById("taskAttImageInput"),W=document.getElementById("taskAttFileInput"),Z=document.getElementById("taskAttDropZone"),ce=document.getElementById("taskAttEmptyHint"),$e=document.getElementById("taskAttList"),N=null,ee=null,Y=new Set,fe=new Set,te=[],L=new Set,z=0,p=!1,R=!1,ne=!1,oe="";k.onchange=()=>{ne=!0};let B=()=>JSON.stringify({title:a.value,desc:r.value,priority:l.value,mode:d.value,autoMerge:g.value,parent:h.value,adapter:f.value,model:w.value,customModel:S.value,preset:$.value,walkthrough:k.checked,publish:b.checked,deps:[...Y].sort((q,D)=>q-D),tags:[...fe].sort((q,D)=>q-D),attIds:te.map(q=>q.id)}),U=()=>n.classList.contains("hidden")?!1:z>0||L.size>0?!0:B()!==oe,j=()=>{ce.classList.toggle("hidden",te.length>0||z>0);let q=z>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${z} \u4E2A\u9644\u4EF6...</span>`:"";$e.innerHTML=Qt(te,e)+q,yt($e,te,e,{onRemovePending:async D=>{te=te.filter(ie=>ie.id!==D.id),j(),L.has(D.id)&&(L.delete(D.id),await e.deleteAttachment(D.id).catch(()=>{}))}})},me=async q=>{if(q.length!==0){z+=q.length,j();try{let D=await Bt(q,e,{maxCount:50,currentCount:te.length});for(let ie of D)te.push(ie),L.add(ie.id);D.length>0&&y(`\u5DF2\u6DFB\u52A0 ${D.length} \u4E2A\u9644\u4EF6`)}catch(D){y(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${D.message}`)}finally{z=Math.max(0,z-q.length),j()}}};v.onclick=()=>{H.value="",H.click()},P.onclick=()=>{W.value="",W.click()},H.onchange=()=>{let q=H.files?Array.from(H.files):[];q.length>0&&me(q)},W.onchange=()=>{let q=W.files?Array.from(W.files):[];q.length>0&&me(q)},rt(Z,q=>{me(q)}),rt(r,q=>{me(q)}),r.addEventListener("paste",q=>{let D=vt(q.clipboardData);D.length>0&&(q.preventDefault(),me(D))});let re=(q,D)=>{if(!N)return;let ie=N.modelsByAdapter?.[q]||[],pe=ie.some(ue=>ue.modelId.toLowerCase()===D.toLowerCase()),Pe=ie.map(ue=>`<option value="${o(ue.modelId)}">${o(ue.displayName)} (${o(ue.modelId)})</option>`).join("");if(w.innerHTML=`${Pe}<option value="__custom__">-- \u81EA\u5B9A\u4E49\u6A21\u578B ID --</option>`,pe){let ue=ie.find(Ee=>Ee.modelId.toLowerCase()===D.toLowerCase());w.value=ue.modelId,u.classList.add("hidden"),S.value=""}else D?(w.value="__custom__",u.classList.remove("hidden"),S.value=D):ie.length>0&&(w.value=ie[0].modelId,u.classList.add("hidden"))},Ie=()=>{if(!N)return;let q=et(N.snapshot.tags||[]);if(q.length===0){E.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}E.innerHTML=q.map(({tag:D,depth:ie})=>{let pe=fe.has(D.id)?"checked":"",Pe=[D.defaultModel?`\u6A21\u578B:${D.defaultModel}`:"",D.defaultVerifyPreset?`\u9A8C\u8BC1:${D.defaultVerifyPreset}`:"",D.defaultRequireWalkthrough===!0?"\u9700WT":D.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${ie*14+4}px;">
          <input type="checkbox" value="${D.id}" ${pe} />
          <span class="color-dot" style="background:${o(D.color)};"></span>
          <span>${o(D.name)}</span>
          ${Pe?`<span class="task-id">(${o(Pe)})</span>`:""}
        </label>
      `}).join(""),E.querySelectorAll('input[type="checkbox"]').forEach(D=>{D.onchange=()=>{let ie=Number(D.value);D.checked?fe.add(ie):fe.delete(ie),!ee&&N&&He(N.snapshot.tags)}})},He=q=>{let D=new Map(q.map(ue=>[ue.id,ue])),ie=null,pe=null,Pe=null;for(let ue of fe){let Ee=ue,Q=new Set;for(;Ee&&!Q.has(Ee);){Q.add(Ee);let G=D.get(Ee);if(!G)break;!ie&&G.defaultModel&&(ie=G.defaultModel),!pe&&G.defaultVerifyPreset&&(pe=G.defaultVerifyPreset),Pe===null&&typeof G.defaultRequireWalkthrough=="boolean"&&(Pe=G.defaultRequireWalkthrough),Ee=G.parentId}}!p&&ie&&re(f.value,ie),!R&&pe&&($.value=pe),ne||(k.checked=Pe!==null?Pe:!!N?.config?.requireWalkthroughByDefault)},Te=()=>{if(!N)return;let q=N.snapshot.tasks,D=new Map((N.snapshot.tags||[]).map(Q=>[Q.id,Q])),ie=new Map(q.map(Q=>[Q.id,Q])),pe=F.value.trim().toLowerCase(),Pe=O.checked,ue=ee?.id??-1;Y.size===0?x.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(x.innerHTML=[...Y].map(Q=>{let G=ie.get(Q),I=G?`#${G.id} ${G.title}`:`#${Q}`;return`<span class="chip">#${Q} ${o(G?G.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Q}" title="${o(I)}">\xD7</button></span>`}).join(""),x.querySelectorAll("[data-remove-dep]").forEach(Q=>{Q.onclick=()=>{Y.delete(Number(Q.dataset.removeDep)),Te()}}));let Ee=q.filter(Q=>!Q.isArchived&&Q.id!==ue&&Q.status!=="Cancelled").filter(Q=>Pe||Q.status!=="Done"||Y.has(Q.id)).filter(Q=>{if(!pe)return!0;let G=pe.startsWith("#")?pe.slice(1):pe,I=(Q.tagIds||[]).map(se=>D.get(se)?.name||"").join(" ").toLowerCase();return String(Q.id).includes(G)||Q.title.toLowerCase().includes(pe)||(De[Q.status]||Q.status).toLowerCase().includes(pe)||I.includes(pe)}).sort((Q,G)=>{let I=Q.status==="Done"?1:0,se=G.status==="Done"?1:0;return I!==se?I-se:G.id-Q.id});M.innerHTML=Ee.length>0?Ee.slice(0,80).map(Q=>{let G=Y.has(Q.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Q.id}" ${G} />
              <span class="status-badge st-${o(Q.status)}">${o(De[Q.status]||Q.status)}</span>
              <span class="task-key task-key-sm">#${Q.id}</span>
              <span class="picker-text">${o(Q.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',M.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let G=Number(Q.value);Q.checked?Y.add(G):Y.delete(G),Te()}})};f.onchange=()=>{let q=w.value==="__custom__"?S.value.trim():w.value;re(f.value,q)},w.onchange=()=>{p=!0,w.value==="__custom__"?(u.classList.remove("hidden"),S.focus()):u.classList.add("hidden")},$.onchange=()=>{R=!0},F.oninput=Te,O.onchange=Te;let le=(q,D,ie,pe,Pe,ue)=>{N=q,f.innerHTML=q.adapters.map(G=>`<option value="${o(G.name)}">${o(G.displayName||G.name)} (${G.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),f.value=pe;let Ee=[...new Set(["default",...q.config.verifyPresets||[],"skip"])];$.innerHTML=Ee.map(G=>`<option value="${o(G)}">${G==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":G==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":o(G)}</option>`).join(""),$.value=Ee.includes(ue)?ue:"default";let Q=q.snapshot.tasks.filter(G=>!G.isArchived&&G.id!==D&&G.status!=="Cancelled");h.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...Q.map(G=>`<option value="${G.id}">#${G.id} [${o(De[G.status]||G.status)}] ${o(G.title)}</option>`)].join(""),h.value=ie?String(ie):"",re(pe,Pe),F.value="",O.checked=!1,C.checked=!1,Ie(),Te()},we=(q,D=null)=>{ee=null,p=!1,R=!1,ne=!1,Y=new Set,fe=new Set,te=[],L=new Set,z=0,s.textContent=D?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${D}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",m.textContent="\u521B\u5EFA\u5DE5\u5355",A.classList.remove("hidden"),i.reset(),l.value="50",d.value="AutoImplement",g.value=q.config.autoMergeByDefault?"true":"false",k.checked=!!q.config.requireWalkthroughByDefault,b.checked=!0,le(q,null,D,Ze(q),q.config.defaultModel||"pro","default"),j(),oe=B(),Se("taskModal",{focusSelector:"#inTitle"})},Ne=(q,D,ie)=>{if(ee=D,p=!0,R=!0,ne=!0,Y=new Set(D.dependencyIds||[]),fe=new Set(D.tagIds||[]),te=ie?[...ie]:[],L=new Set,z=0,s.textContent=`\u7F16\u8F91\u5DE5\u5355 #${D.id}`,m.textContent="\u4FDD\u5B58\u4FEE\u6539",A.classList.add("hidden"),a.value=D.title,r.value=D.description,l.value=String(D.priority),d.value=D.executionMode==="PlanOnly"?"PlanOnly":"AutoImplement",g.value=D.autoMerge?"true":"false",k.checked=!!D.requireWalkthrough,le(q,D.id,D.parentTaskId??null,D.adapterName,D.model,D.verifyPreset),j(),oe=B(),Se("taskModal",{focusSelector:"#inTitle"}),!ie){let pe=D.id;e.getTask(pe).then(Pe=>{if(ee?.id===pe&&Pe.detail.attachments){let ue=te.filter(Ee=>L.has(Ee.id));te=[...Pe.detail.attachments,...ue],j(),oe=B()}}).catch(()=>{})}},je=()=>{let q=[...L];L.clear();for(let D of q)e.deleteAttachment(D).catch(()=>{})},ye=()=>{je(),ge("taskModal"),ee=null,te=[]};return Be({id:"taskModal",onClose:ye,hasUnsavedChanges:U,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=ye,document.getElementById("cancelTaskModalBtn").onclick=ye,i.addEventListener("submit",q=>{q.preventDefault(),(async()=>{try{let D=f.value,ie=w.value==="__custom__",pe=ie?S.value.trim():w.value;if(!pe){y("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(ie&&C.checked&&await e.saveModel(D,pe,pe,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),z>0){y("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let Pe=h.value,ue=Pe?Number(Pe):void 0,Ee=te.map(G=>G.id),Q={title:a.value.trim(),description:r.value.trim(),priority:Number(l.value),executionMode:d.value,autoMerge:g.value==="true",requireWalkthrough:k.checked,adapterName:D,model:pe,verifyPreset:$.value,dependencyIds:[...Y],tagIds:[...fe],attachmentIds:Ee};if(ee)ue?Q.parentTaskId=ue:Q.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(ee.status)||delete Q.dependencyIds,await e.updateTask(ee.id,Q),L.clear(),y(`\u5DE5\u5355 #${ee.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{ue&&(Q.parentTaskId=ue),Q.publishImmediately=b.checked;let G=await e.createTask(Q);L.clear(),y(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${G.id}`)}ye(),await t()}catch(D){y(`\u64CD\u4F5C\u5931\u8D25\uFF1A${D.message}`)}})()}),{openCreate:we,openEdit:Ne,close:ye}}var Ms="agentboard.theme",yn=new Set,it=ba(),Ps=null,xs=!1;function ba(){try{let e=window.localStorage.getItem(Ms);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function ka(e){try{window.localStorage.setItem(Ms,e)}catch{}}function Ss(){return it}function kn(){return it==="light"||it==="dark"?it:Ps||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function bn(){let e=kn(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=it,t.style.colorScheme=e;for(let n of yn)n(e,it);return e}function Is(){if(!xs&&(xs=!0,bn(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{it==="system"&&bn()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Es(e){return it=e,ka(e),bn()}function Bs(e){return yn.add(e),()=>yn.delete(e)}function Tn(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var Ta=new Set(["Draft","Blocked","Queued"]),$a=new Set(["Planning","Running","Waiting","MergeQueued"]),wa=new Set(["Done","Cancelled"]),Cs=8,_e=null;function Nt(e){_e&&_e.container===e&&(e.removeEventListener("scroll",_e.onScroll),e.removeEventListener("click",_e.onClick),e.removeEventListener("keydown",_e.onKeyDown),_e.resizeObserver&&_e.resizeObserver.disconnect(),_e.scrollRafId!==null&&window.cancelAnimationFrame(_e.scrollRafId),_e.measureRafId!==null&&window.cancelAnimationFrame(_e.measureRafId),_e=null),delete e.dataset.vboardMounted}function Ds(e,t){let n=_e;if(!n||n.container!==e)return;let s=n.items.findIndex(a=>a.kind==="section-head"&&a.section===t);if(s<0)return;let i=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Fs(e,t,n,s){let{snapshot:i,mergeQueue:a}=t,r=new Map(i.tags.map(N=>[N.id,N])),l=new Map;for(let N of i.scheduledTasks||[])if(N.hasOverlapWarning&&N.lastTaskId){let ee=l.get(N.lastTaskId)||[];ee.push(N),l.set(N.lastTaskId,ee)}let d=new Set(i.staleSessionTaskIds||[]),g=i.sessionActivities||{},h=i.unreadMessageCounts||{},f=La(i.tasks,i.subtaskProgressByTaskId),w=Vn(t.testQueue),u=zn(a),S=a?.active??null,C=new Map(i.tasks.map(N=>[N.id,N])),$=i.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:C,tagById:r,blockingSchedulesByTaskId:l,staleSet:d,sessionActivities:g,unreadCounts:h,subtaskProgressMap:f,testRunByTaskMap:w,mergeEntryByTaskMap:u,activeMerge:S,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds},A=i.tasks.filter(N=>!N.isArchived&&(N.status==="Failed"||N.status==="PlanReady")).sort((N,ee)=>{let Y=As(N,$),fe=As(ee,$);return Y-fe||N.id-ee.id}),b=i.tasks.filter(N=>!N.isArchived&&N.status!=="Failed"&&N.status!=="PlanReady"),E=Rs(b),F=Hs(E),O=b.filter(N=>Ta.has(N.status)).length,x=b.filter(N=>$a.has(N.status)).length,M=b.filter(N=>wa.has(N.status)).length,m=b.filter(N=>N.status==="Done").map(N=>N.id),v=i.tasks.filter(N=>!!N.isArchived),P=n.archivedSectionExpanded?v.length:i.archivedTaskCount??v.length,H=n.archivedSectionExpanded?Rs(v):[],W=Hs(H),Z=Pa(e,k,s),ce=e.clientWidth||window.innerWidth||1024;Z.lastContainerWidth>0&&Math.abs(ce-Z.lastContainerWidth)>12&&Z.measuredHeights.clear(),Z.lastContainerWidth=ce,Z.ctx=k,Z.callbacks=s,Z.mainParentIds=F,Z.archivedParentIds=W,Z.doneIds=m;let $e=xa({attentionTasks:A,mainTasksCount:b.length,mainForest:E,mainParentIds:F,notStartedCount:O,inProgressCount:x,completedCount:M,doneIds:m,archivedCountDisplay:P,archivedForest:H,archivedParentIds:W,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,containerWidth:ce});Z.items=$e,wn(Z),sn(Z,!0)}function Pa(e,t,n){if(_e&&_e.container===e&&e.dataset.vboardMounted==="1")return _e;Nt(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),a={container:e,spacerEl:s,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{a.scrollRafId===null&&(a.scrollRafId=window.requestAnimationFrame(()=>{a.scrollRafId=null,sn(a,!1)}))},onClick:r=>Ea(r,a),onKeyDown:r=>Ba(r,a)};return e.addEventListener("scroll",a.onScroll,{passive:!0}),e.addEventListener("click",a.onClick),e.addEventListener("keydown",a.onKeyDown),typeof ResizeObserver<"u"&&(a.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-a.lastContainerWidth)>12?(a.lastContainerWidth=r,a.measuredHeights.clear(),wn(a),sn(a,!0)):sn(a,!1)}),a.resizeObserver.observe(e)),_e=a,a}function xa(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:i,mainParentIds:a,notStartedCount:r,inProgressCount:l,completedCount:d,doneIds:g,archivedCountDisplay:h,archivedForest:f,archivedParentIds:w,archivedExpanded:u,collapsedTaskIds:S,containerWidth:C}=e,$=n.filter(b=>b.status==="Failed").length,k=n.filter(b=>b.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${$>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${$}</span>`:""}
          ${k>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${k}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${X("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((b,E)=>{t.push({kind:"task-row",key:`task:att:${b.id}`,section:"attention",task:b,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:E===n.length-1,estimatedHeight:$n(b,C)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="\u5168\u90E8\u5C55\u5F00\u7236\u5355">${X("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="\u5168\u90E8\u6536\u8D77\u7236\u5355">${X("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
          ${g.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${X("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${g.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let A=Ls(i,S);if(A.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):A.forEach((b,E)=>{t.push({kind:"task-row",key:`task:main:${b.node.task.id}`,section:"main",task:b.node.task,depth:b.depth,hasChildren:b.hasChildren,isExpanded:b.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:b.node.parentInSameSection,isLastInSection:E===A.length-1,estimatedHeight:$n(b.node.task,C)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:u?48:44,isSolo:!u,hasItems:u&&f.length>0,isCollapsed:!u,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${u?"true":"false"}">
        <div class="board-section-title-group">
          <span class="section-collapse-caret">${X(u?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${h}</span>
          <span class="text-faint">${u?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u540C\u7EA7\u6309\u5355\u53F7\u6392\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${u&&w.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${X("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${X("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),u){let b=Ls(f,S);b.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):b.forEach((E,F)=>{t.push({kind:"task-row",key:`task:arch:${E.node.task.id}`,section:"archived",task:E.node.task,depth:E.depth,hasChildren:E.hasChildren,isExpanded:E.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:E.node.parentInSameSection,isLastInSection:F===b.length-1,estimatedHeight:$n(E.node.task,C)})})}return t}function $n(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function wn(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],i=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Ma(e,t,n){if(n<=0)return 0;let s=0,i=n-1;for(;s<i;){let a=s+i+1>>1;e[a]<=t?s=a:i=a-1}return s}function sn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),a=s+i,r=Ma(e.offsets,s,n),l=r;for(;l<n-1&&e.offsets[l+1]<a;)l++;let d=Math.max(0,r-Cs),g=Math.min(n-1,l+Cs);if(!t&&d===e.lastRenderStart&&g===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=g;let h=[];for(let w=d;w<=g;w++)h.push(Ia(e.items[w],e.ctx));let f=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(f)}px, 0)`,e.windowEl.innerHTML=h.join(""),bt(),Sa(e,d)}function Sa(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,i=!1;for(let l=0;l<n.length;l++){let d=n[l],g=d.dataset.vkey;if(!g)continue;let h=d.offsetHeight;if(h>0){let f=e.measuredHeights.get(g);(f===void 0||Math.abs(f-h)>=1)&&(e.measuredHeights.set(g,h),i=!0)}}if(!i)return;wn(e);let a=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(a)}px, 0)`;let r=a-s;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function Ia(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${o(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",g=e.hasItems?"is-has-items":"is-empty",h=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${g} ${h} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${d}" data-vkey="${o(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let i=Ca(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),a=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${a} ${r}" data-vkey="${o(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function Ea(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-toggle-tree]");if(s){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(s.dataset.toggleTree));return}let i=n.closest(".card-force-wake");if(i){e.stopPropagation(),t.callbacks.onForceWake(Number(i.dataset.taskId));return}let a=n.closest(".card-archive-btn");if(a){e.stopPropagation(),t.callbacks.onArchiveTask(Number(a.dataset.taskId),a.dataset.nextArchived==="true");return}let r=n.closest(".card-approve-btn");if(r){e.stopPropagation(),t.callbacks.onApprovePlan(Number(r.dataset.taskId));return}let l=n.closest(".card-retry-btn");if(l){e.stopPropagation(),t.callbacks.onRetryTask(Number(l.dataset.taskId));return}let d=n.closest(".card-start-now-btn");if(d){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(d.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let h=[...t.doneIds];if(h.length===0)return;(async()=>await Ye(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${h.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(h))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let g=n.closest(".task-row-card");g&&g.dataset.taskId&&t.callbacks.onSelectTask(Number(g.dataset.taskId))}function Ba(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Ls(e,t){let n=[],s=(i,a)=>{for(let r of i){let l=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:a,hasChildren:l,isExpanded:d}),l&&d&&s(r.children,a+1)}};return s(e,0),n}function As(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Rs(e){let t=new Map(e.map(d=>[d.id,d])),n=new Map,s=[];for(let d of e)if(d.parentTaskId&&t.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=n.get(d.parentTaskId)||[];g.push(d),n.set(d.parentTaskId,g)}else s.push(d);s.sort((d,g)=>d.id-g.id);for(let d of n.values())d.sort((g,h)=>g.id-h.id);let i=new Set,a=(d,g)=>{i.add(d.id);let h=n.get(d.id)||[],f=[];for(let w of h)i.has(w.id)||f.push(a(w,!0));return{task:d,children:f,parentInSameSection:g}},r=s.map(d=>a(d,!1)),l=e.filter(d=>!i.has(d.id)).sort((d,g)=>d.id-g.id);for(let d of l)i.has(d.id)||r.push(a(d,!1));return r}function Hs(e){let t=[],n=s=>{for(let i of s)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function Ca(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],i=t.staleSet.has(e.id),a=t.sessionActivities[String(e.id)],r=t.unreadCounts[String(e.id)]||0,l=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,d=t.boardState.snapshot.mergeLockTaskId===e.id,g=t.testRunByTaskMap.get(e.id),h=`card-st-${e.status}`,f=e.status==="Failed"?"task-key-err":e.status==="PlanReady"?"task-key-warn":"",w=s.length>0?"card-schedule-warn":"",u=e.isArchived?"card-is-archived":"",S="";n.isTreeSection&&(n.hasChildren?S=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${X(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:S='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let C="";e.status==="Failed"&&e.lastError?C=`<div class="row-excerpt row-excerpt-err" title="${o(e.lastError)}">${o(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(C=`<div class="row-excerpt row-excerpt-warn" title="${o(e.planSummary)}">${o(e.planSummary)}</div>`);let $=[];if(n.showEnteredWait){let O=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,x=Math.max(0,(Date.now()-new Date(O).getTime())/1e3);$.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${X("clock",12)}
        <span data-live-since="${o(O)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${o(Fe(x))}</span>
      </span>
    `)}if(e.status==="Waiting"){let O=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(x=>`#${x}`).join(","):"\u4FE1\u7BB1";$.push(`
      <span class="telemetry-pill is-wait" title="${o(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
        ${X("clock",12)}
        <span>\u7B49 ${o(O)} \xB7 ${o(zt(e.waitTimeoutAtUtc))}</span>
      </span>
    `)}let k=Kt(t.subtaskProgressMap.get(e.id),"row");if(k&&$.push(k),e.status==="MergeQueued"){let O=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,x=t.mergeEntryByTaskMap.get(e.id),M=Jt(O,x,g);M&&$.push(`<div class="row-progress-slot">${M}</div>`)}else{let O=At(g,e.status,!0);O&&$.push(`<div class="row-progress-slot">${O}</div>`)}let A=Ra(a,i);A&&$.push(A);let b=[];e.parentTaskId&&!n.parentInSameSection&&b.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${X("arrow-up",10)}#${e.parentTaskId}</span>`),r>0&&b.push(`<span class="tag tag-msg">${X("mail",11)}<span>${r}</span></span>`),l>0&&b.push(`<span class="tag" title="\u542B ${l} \u4E2A\u9644\u4EF6">${X("paperclip",11)}<span>${l}</span></span>`),e.requireWalkthrough?b.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${X("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${X("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&b.push(`<span class="tag" title="Walkthrough\uFF1A${o(e.walkthroughDocPath)}">${X("file-text",11)}<span>WT</span></span>`),d&&b.push(`<span class="tag tag-warn">${X("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let O of s)b.push(`<span class="tag tag-err" title="${o(O.overlapWarningMessage||"")}">${X("alert",11)}<span>\u963B\u585E:${o(O.name)}</span></span>`);e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&b.push('<span class="tag tag-plan">\u4EC5Plan</span>'),e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&b.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(O=>`#${O}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?b.push(`<span class="tag tag-hash">${o(lt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&b.push(`<span class="tag tag-branch">\u5206\u652F@${o(lt(e.deliveredBranchHash))}</span>`);let E=(e.tagIds||[]).map(O=>t.tagById.get(O)).filter(O=>!!O);for(let O of E.slice(0,2))b.push(`<span class="tag tag-custom" style="border-color:${o(O.color)};color:${o(O.color)};">${o(O.name)}</span>`);E.length>2&&b.push(`<span class="tag">+${E.length-2}</span>`);let F=[];return!e.isArchived&&Aa(e,t)&&F.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${X("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&e.status==="Failed"&&F.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${X("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&F.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${X("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&F.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${X("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&F.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${X("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&F.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${X("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${h} ${w} ${u}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        ${S}
        <span class="task-key ${f}">#${e.id}</span>
        <span class="status-badge st-${o(e.status)}">${o(De[e.status]||e.status)}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${o(e.title)}">${o(e.title)}</div>
          ${C}
        </div>
      </div>
      <div class="row-center">
        ${$.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${b.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${o(e.model)}">P${e.priority} \xB7 ${o(e.model)}</span>
        ${F.length>0?`<div class="row-actions">${F.join("")}</div>`:""}
      </div>
    </article>
  `}function La(e,t){let n=new Map;if(t){for(let[i,a]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&a&&a.totalCount>0&&n.set(r,a)}return n}let s=new Map;for(let i of e){if(!i.parentTaskId)continue;let a=s.get(i.parentTaskId)||[];a.push(i),s.set(i.parentTaskId,a)}for(let[i,a]of s.entries()){let r=Gt(a);r&&n.set(i,r)}return n}function Aa(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let i=t.taskById.get(s);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Ra(e,t){let n=e?.detail?` title="${o(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${X("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${X("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${X("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${X("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${X("bot",11)}<span>\u5B50\u4EE3\u7406${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${X("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${X("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${X("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Pn=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],xn=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Mn=80,ut=new Set,Qe="full",Ns="",Os=0,Ws=0,Le=0,qe=0,Sn=0,Ot=null,Ha=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function Da(e,t,n){let s=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),a=s/i,r=xn[xn.length-1];for(let h of xn)if(h>=a){r=h;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,g=[];for(let h=d;h<=t;h+=r){let f=(h-e)/s*100;f>=0&&f<=100&&g.push({ms:h,pct:f,label:Vt(h,l)})}return(g.length===0||g[0].pct>14)&&g.unshift({ms:e,pct:0,label:Vt(e,l)}),g[g.length-1].pct<86&&g.push({ms:t,pct:100,label:Vt(t,l)}),g}function qs(e,t,n,s){Ot&&(Ot.disconnect(),Ot=null),e.className="timeline-page";let i=new Map(n.map(B=>[B.id,B])),a=new Date(t.windowStartUtc).getTime(),r=Math.max(a+6e4,new Date(t.windowEndUtc).getTime()),l=`${s.rangePreset}|${s.includeArchived}`;Ns!==l||qe<=Le||Le<a-12e4||qe>r+3e5?(Ns=l,Le=a,qe=r):Math.abs(qe-Ws)<9e4&&Math.abs(Le-Os)<9e4?(Le=a,qe=r):(Le=Math.max(a,Math.min(Le,r-6e4)),qe=Math.min(r,Math.max(Le+6e4,qe))),Os=a,Ws=r;let d=t.excludedArchivedTaskCount??0,g=Ha.map(B=>`
    <button type="button" class="view-btn ${s.rangePreset===B.key?"active":""}" data-tl-range="${B.key}">${B.label}</button>
  `).join(""),h=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${d>0?` (${d})`:""}</button>`,f=Pn.map(B=>`
      <button type="button" class="legend-item legend-toggle ${ut.has(B.key)?"is-hidden":""}" data-series-toggle="${B.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${B.swatchClass}" style="border-top-color:${B.color};"></i>
        <span>${o(B.label)}</span>
      </button>
    `).join(""),w=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(B=>`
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
          ${g}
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
      ${w}
    </div>
  `;let u=e.querySelector("#tlWorkspace"),S=e.querySelector("#tlChartBand"),C=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),A=e.querySelector("#tlTopTicks"),b=e.querySelector("#tlBottomTicks"),E=e.querySelector("#tlScroll"),F=e.querySelector("#tlRowsHost"),O=e.querySelector("#tlCrosshairLine"),x=e.querySelector("#tlCrosshairPill"),M=e.querySelector("#tlChartTooltip"),m=Date.now(),v=t.concurrencySeries||[],P=v.map(B=>new Date(B.atUtc).getTime()),H=[],W=()=>k.getBoundingClientRect(),Z=()=>window.innerWidth<=640?60:44,ce=()=>{let B=Math.max(240,k.clientWidth||640);H=Da(Le,qe,B);let U=H.map((j,me)=>`<span class="tl-tick-label ${me===0&&j.pct<4?"is-first":me===H.length-1&&j.pct>96?"is-last":""}" style="left:${j.pct.toFixed(3)}%;">${o(j.label)}</span>`).join("");A.innerHTML=U,b.innerHTML=U},$e=()=>{if(Qe==="collapsed")return;let B=Math.max(240,Math.floor($.clientWidth||k.clientWidth||640)),U=Qe==="mini"?64:154,j=10,re=Math.max(24,U-j-8),Ie=Math.max(1,qe-Le),He=Pn.filter(se=>!ut.has(se.key)),Te=v.reduce((se,de)=>Math.max(se,de.activeExecutionCount,de.activeTestCount??0,de.queuedTestCount??0,de.waitingCount,de.mergeQueuedCount,de.planReadyCount),0),le=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,Te+1,2),we=se=>(se-Le)/Ie*B,Ne=se=>j+re-se/le*re;C.innerHTML=`<span>${le}</span>${Qe==="full"?`<span>${Math.round(le/2)}</span>`:""}<span>0</span>`;let je=re/le,ye=Math.min(3.2,Math.max(1.8,je*.22)),q=j+2,D=j+re-1.5,ie=new Map;for(let se of He)ie.set(se.key,new Array(v.length));for(let se=0;se<v.length;se++){let de=v[se],xe=new Map;for(let Ae of He){let Ce=Ae.pick(de),be=xe.get(Ce)||[];be.push(Ae),xe.set(Ce,be)}for(let[Ae,Ce]of xe.entries()){let be=Ne(Ae),V=Ce.length;for(let Ve=0;Ve<V;Ve++){let ze=be;V>1?ze=Ae===0?D-(V-1-Ve)*ye:be+(Ve-(V-1)/2)*ye:Ae===0&&(ze=D),ie.get(Ce[Ve].key)[se]=Math.max(q,Math.min(D,ze))}}}let pe=se=>{if(v.length===0)return"";let de=ie.get(se.key);if(!de||de.length===0)return"";let xe=`M ${we(P[0]).toFixed(1)} ${de[0].toFixed(1)}`;for(let Ae=1;Ae<v.length;Ae++){let Ce=de[Ae-1].toFixed(1),be=we(P[Ae]).toFixed(1),V=de[Ae].toFixed(1);xe+=` L ${be} ${Ce} L ${be} ${V}`}return xe},Pe=()=>{if(v.length===0||ut.has("active"))return"";let se=`M ${we(P[0]).toFixed(1)} ${Ne(v[0].activeExecutionCount).toFixed(1)}`;for(let Ce=1;Ce<v.length;Ce++){let be=Ne(v[Ce-1].activeExecutionCount).toFixed(1),V=we(P[Ce]).toFixed(1),Ve=Ne(v[Ce].activeExecutionCount).toFixed(1);se+=` L ${V} ${be} L ${V} ${Ve}`}let de=we(P[v.length-1]).toFixed(1),xe=we(P[0]).toFixed(1),Ae=(j+re).toFixed(1);return`${se} L ${de} ${Ae} L ${xe} ${Ae} Z`},ue=H.map(se=>{let de=se.pct/100*B;return`<line x1="${de.toFixed(1)}" y1="${j}" x2="${de.toFixed(1)}" y2="${(j+re).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ee=[0,Math.round(le/2),le].filter((se,de,xe)=>xe.indexOf(se)===de).map(se=>{let de=Ne(se);return`<line x1="0" y1="${de.toFixed(1)}" x2="${B}" y2="${de.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Q=Ne(t.maxConcurrency),G=Pe(),I=He.map(se=>{let de=pe(se);if(!de)return"";let xe=se.dashArray?` stroke-dasharray="${se.dashArray}"`:"";return`<path d="${de}" fill="none" stroke="${se.color}" stroke-width="${se.strokeWidth}"${xe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${B}" height="${U}" viewBox="0 0 ${B} ${U}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ee}
        ${ue}
        <line x1="0" y1="${Q.toFixed(1)}" x2="${B}" y2="${Q.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${G?`<path d="${G}" fill="rgba(94,139,255,0.14)" />`:""}
        ${I}
      </svg>
    `},N=()=>{let B=t.tasks.length;if(B===0){F.style.paddingTop="0px",F.style.paddingBottom="0px",F.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let U=Z(),j=Math.max(1,qe-Le),me=B>Mn,re=0,Ie=B;if(me){let le=E.clientHeight||480,we=Math.ceil(le/U);re=Math.max(0,Math.floor(E.scrollTop/U)-8),Ie=Math.min(B,re+we+16),F.style.paddingTop=`${re*U}px`,F.style.paddingBottom=`${Math.max(0,B-Ie)*U}px`}else F.style.paddingTop="0px",F.style.paddingBottom="0px";let He=H.map(le=>`<span class="gantt-gridline" style="left:${le.pct.toFixed(3)}%;"></span>`).join(""),Te=t.tasks.slice(re,Ie);F.innerHTML=Te.map(le=>{let we=le.tagIds.slice(0,1).map(ye=>{let q=i.get(ye);return q?`<span class="tag tag-custom" style="border-color:${o(q.color)};color:${o(q.color)};">${o(q.name)}</span>`:""}).join(""),Ne=le.spans.map(ye=>{let q=new Date(ye.startedAtUtc).getTime(),D=ye.endedAtUtc?new Date(ye.endedAtUtc).getTime():m;if(D<=Le||q>=qe)return"";let ie=Math.max(Le,q),pe=Math.min(qe,D);if(pe<=ie)return"";let Pe=(ie-Le)/j*100,ue=Math.max(.45,(pe-ie)/j*100),Ee=ft[ye.status]||"#64748b",Q=Math.max(0,(D-q)/1e3),G=`${De[ye.status]||ye.status}\uFF08\u7B2C ${ye.attempt} \u6B21\uFF09
${Re(ye.startedAtUtc)} ~ ${ye.endedAtUtc?Re(ye.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${Fe(Q)}${ye.note?`
\u8BF4\u660E\uFF1A${ye.note}`:""}`;return`<div class="gantt-seg" style="left:${Pe.toFixed(3)}%;width:${ue.toFixed(3)}%;background:${Ee};" title="${o(G)}"></div>`}).join(""),je=le.currentStatus==="Failed"?"task-key-err":le.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${le.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${je}">#${le.taskId}</span>
              <span class="gantt-title" title="${o(le.title)}">${o(le.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${o(le.currentStatus)}" style="padding:1px 6px;font-size:10px;">${o(De[le.currentStatus]||le.currentStatus)}</span>
              ${we}
            </div>
          </div>
          <div class="gantt-track">
            ${He}
            <div class="gantt-bar-wrap">${Ne}</div>
          </div>
        </div>
      `}).join("")},ee=()=>{ce(),$e(),N()},Y=(B,U)=>{let j=W(),me=u.getBoundingClientRect();if(j.width<=0)return;let re=B-j.left;if(re<0||re>j.width){fe();return}let Ie=j.left-me.left+re,He=(Qe==="collapsed"?k:S).getBoundingClientRect().top-me.top,Te=E.getBoundingClientRect().bottom-me.top;O.style.top=`${Math.max(0,Math.round(He))}px`,O.style.height=`${Math.max(0,Math.round(Te-He))}px`,O.style.transform=`translateX(${Ie.toFixed(1)}px)`,O.classList.remove("hidden");let le=re/j.width,we=Le+le*(qe-Le);x.textContent=un(we);let Ne=Math.max(58,Math.min(j.width-58,re));if(x.style.left=`${Ne.toFixed(0)}px`,x.classList.remove("hidden"),U&&v.length>0&&Qe!=="collapsed"){let je=0;for(let ue=0;ue<P.length&&P[ue]<=we;ue++)je=ue;let ye=v[je],q=Pn.map(ue=>`
        <div class="chart-tooltip-row" ${ut.has(ue.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${ue.color};"></i>${o(ue.label)}</span>
          <span class="chart-tooltip-val">${ue.pick(ye)}</span>
        </div>
      `).join("");M.innerHTML=`
        <div class="chart-tooltip-time">${o(un(we))}</div>
        ${q}
      `,M.classList.remove("hidden");let D=M.offsetWidth||180,ie=S.getBoundingClientRect().top-me.top+8,pe=Ie+12,Pe=pe+D>me.width-8?Math.max(8,Ie-D-12):pe;M.style.top=`${Math.round(ie)}px`,M.style.left=`${Math.round(Pe)}px`}else M.classList.add("hidden")},fe=()=>{O.classList.add("hidden"),x.classList.add("hidden"),M.classList.add("hidden")},te=(B,U=.5)=>{let j=Math.max(6e4,r-a),me=qe-Le,re=Math.min(j,6e4),Ie=Math.max(re,Math.min(j,me*B)),Te=Le+me*U-Ie*U,le=Te+Ie;Te<a&&(Te=a,le=Math.min(r,Te+Ie)),le>r&&(le=r,Te=Math.max(a,le-Ie)),Le=Te,qe=le,ee()},L=()=>{Le=a,qe=r,ee()},z=e.querySelector("#tlToggleArchivedBtn");z&&(z.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(B=>{B.onclick=()=>{let U=B.dataset.tlRange;U&&U!==s.rangePreset&&s.onChangeRangePreset(U)}}),e.querySelectorAll("[data-series-toggle]").forEach(B=>{B.onclick=()=>{let U=B.dataset.seriesToggle;ut.has(U)?(ut.delete(U),B.classList.remove("is-hidden")):(ut.add(U),B.classList.add("is-hidden")),$e()}}),e.querySelectorAll("[data-chart-mode]").forEach(B=>{B.onclick=()=>{Qe=B.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(U=>U.classList.toggle("active",U===B)),S.classList.toggle("is-mini",Qe==="mini"),S.classList.toggle("is-collapsed",Qe==="collapsed"),ee()}}),e.querySelector("#tlZoomInBtn").onclick=()=>te(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>te(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>L(),k.ondblclick=()=>L();let p=null,R=0,ne=0;k.onmousedown=B=>{p=B.clientX,R=Le,ne=qe;let U=me=>{if(p===null)return;let re=Math.max(1,k.clientWidth),Ie=me.clientX-p,He=ne-R,Te=-(Ie/re)*He,le=R+Te,we=ne+Te;le<a&&(le=a,we=a+He),we>r&&(we=r,le=Math.max(a,r-He)),Le=le,qe=we,ee()},j=()=>{p=null,window.removeEventListener("mousemove",U),window.removeEventListener("mouseup",j)};window.addEventListener("mousemove",U),window.addEventListener("mouseup",j)};let oe=(B,U)=>{if(U&&!B.ctrlKey&&!B.metaKey)return;B.preventDefault();let j=W(),me=j.width>0?Math.max(0,Math.min(1,(B.clientX-j.left)/j.width)):.5;te(B.deltaY>0?1.35:.74,me)};if(k.addEventListener("wheel",B=>oe(B,!1),{passive:!1}),u.addEventListener("wheel",B=>oe(B,!0),{passive:!1}),$.onmousemove=B=>Y(B.clientX,!0),E.onmousemove=B=>Y(B.clientX,!1),u.onmouseleave=()=>fe(),F.onclick=B=>{let U=B.target.closest(".gantt-row");U&&U.dataset.taskId&&s.onSelectTask(Number(U.dataset.taskId))},E.onscroll=()=>{Sn=E.scrollTop,t.tasks.length>Mn&&N()},ee(),E.scrollTop=Sn,t.tasks.length>Mn&&Sn>0&&N(),typeof ResizeObserver<"u"){let B=Math.floor(k.clientWidth);Ot=new ResizeObserver(()=>{let U=Math.floor(k.clientWidth);U>0&&Math.abs(U-B)>=6&&(B=U,ee())}),Ot.observe(k)}}function Us(e){Is();let t=null,n=null,s=null,i="board",a=!1,r=new Set,l=!0,d="24h",g=new Map,h=0,f=!1,w,u="",S="",C=null,$=!1,k={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},A=document.getElementById("mainContent"),b=document.getElementById("systemAlertBar"),E=document.getElementById("repoPopover"),F=document.getElementById("queuePopover"),O=document.getElementById("resourcePopover"),x=document.getElementById("toolsMenuPopover"),M=document.getElementById("filterPopover"),m=document.getElementById("repoBadge"),v=document.querySelector(".view-switch"),P=document.getElementById("queuePillBtn"),H=document.getElementById("resourcePillBtn"),W=document.getElementById("toolsMenuBtn"),Z=document.getElementById("moreFilterBtn"),ce=document.getElementById("refreshBtn"),$e=document.getElementById("createBtn"),N=document.querySelector(".filterbar"),ee=document.getElementById("filterTimePreset"),Y=document.getElementById("customTimeWrap"),fe=document.getElementById("filterCustomFrom"),te=document.getElementById("filterCustomTo"),L=document.getElementById("filterTerminalOnly"),z=document.getElementById("filterTagSelect"),p=document.getElementById("filterIncludeChildTags"),R=document.getElementById("filterSearch"),ne=document.getElementById("filterCountBadge"),oe=document.getElementById("clearFilterBtn"),B=document.getElementById("activeFilterCount"),U=document.getElementById("archiveBoxBtn"),j=()=>{ce.innerHTML=`${X("refresh",13)}<span>\u5237\u65B0</span>`,$e.innerHTML=`${X("plus",13)}<span>\u65B0\u5EFA</span>`,x.querySelectorAll("[data-menu-icon]").forEach(T=>{let _=T.dataset.menuIcon;if(_){let J=T.textContent||"";T.innerHTML=`${X(_,14)}<span>${o(J)}</span>`}});let c={system:"monitor",light:"sun",dark:"moon"};x.querySelectorAll("[data-theme-pref]").forEach(T=>{let _=T.dataset.themePref,J=T.textContent||"";T.innerHTML=`${X(c[_],12)}<span>${o(J)}</span>`})},me=()=>{let c=Ss(),T=kn();x.querySelectorAll("[data-theme-pref]").forEach(_=>{_.classList.toggle("active",_.dataset.themePref===c)}),W.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Tn(c,T)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};j(),me(),Bs(()=>{me(),i==="timeline"&&t&&n&&G(t)&&de()}),x.querySelectorAll("[data-theme-pref]").forEach(c=>{c.onclick=()=>{let T=c.dataset.themePref,_=Es(T);y(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Tn(T,_)}`)}}),cs();let re=c=>{for(let T of[E,F,O,x,M])T!==c&&T.classList.add("hidden")},Ie=()=>{Te(),a=!1,r.clear(),g.clear(),k.selectedTagId=null,k.search="",z.value="",R.value="",n=null,u="",S=""},He=ys(e,{onRepositoryChanged:async()=>{Ie(),await V(!1,!0)},onUserConfigUpdated:async()=>{await V(!1,!0)}}),Te=()=>{s=null,Xn(),ge("detailDrawer")};Be({id:"detailDrawer",onClose:Te,hasUnsavedChanges:es,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Be({id:"attachModal",onClose:()=>ge("attachModal"),hasUnsavedChanges:()=>{let c=document.getElementById("attachModal");if(!c||c.classList.contains("hidden"))return!1;let T=document.getElementById("inAttachSessionId").value.trim(),_=document.getElementById("inAttachTitle").value.trim(),J=document.getElementById("inAttachDesc").value.trim();return!!(T||_||J)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),Be({id:"perfPlanModal",onClose:()=>ge("perfPlanModal")}),Be({id:"fastForwardModal",onClose:()=>ge("fastForwardModal")});let le=ws(e,async()=>{await V(!1,!0)}),we=$s(e,async()=>{await V(!1,!0)}),Ne=ms(e,async()=>{await V(!1,!0)}),je=ls(e),ye=us(e),q=bs(e,async()=>{await V(!1,!0)},c=>{be(c,!1)}),D={onSelectTask:c=>{be(c,!1)},onUpdateRuntime:async(c,T,_,J,he)=>{try{await e.updateRuntime(c,T,_,J,he),he&&y("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await V(!1,!0)}catch(Me){y(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Me.message}`)}},onProbeAntigravity:async()=>{try{let c=await e.probeAntigravity();return y(c.message||(c.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await V(!1,!0),c}catch(c){return y(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${c.message}`),null}},onConnectAntigravity:async c=>{try{let T=await e.connectAntigravity(c);return y(T.message||(T.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),T.connected&&await V(!1,!0),T}catch(T){return y(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${T.message}`),null}},onProbeAdapter:async c=>{try{let T=await e.probeAdapter(c),_=T.connected?`${c} \u8FDE\u63A5\u6B63\u5E38`:`${c} \u672A\u8FDE\u63A5`,J=typeof T.syncedModelCount=="number"&&T.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${T.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return y(`${T.message||_}${J}`),await V(!1,!0),T}catch(T){return y(`\u68C0\u6D4B ${c} \u8FDE\u63A5\u5931\u8D25\uFF1A${T.message}`),null}},onRefreshAdapterModels:async c=>{try{let T=await e.refreshAdapterModels(c),_=T.models?.length??0;return y(`\u5DF2\u5237\u65B0 ${T.adapterName||c} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${_} \u4E2A\u6A21\u578B\uFF09`),await V(!1,!0),T}catch(T){return y(`\u5237\u65B0 ${c} \u6A21\u578B\u5931\u8D25\uFF1A${T.message}`),null}},onApplyPerformancePreset:async c=>{try{let T=await e.applyPerformancePreset(c,!1);y(T.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${T.record.presetName}\u300D\uFF1A${T.record.summary}`:`\u9884\u8BBE\u300C${T.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${T.record.errorMessage||T.record.summary}`),await V(!1,!0)}catch(T){y(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${T.message}`)}},onOpenPerformancePlanModal:()=>{re(),pe()},onShowToast:c=>{y(c)}},ie={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async c=>{let T=await e.setPerformancePlanEnabled(c);return await V(!0,!0),T},onSavePreset:async c=>{let T=await e.savePerformancePreset(c);return await V(!0,!0),T.snapshot},onDeletePreset:async c=>{let T=await e.deletePerformancePreset(c);return await V(!0,!0),T},onApplyPreset:async(c,T)=>{let _=await e.applyPerformancePreset(c,T);return await V(!0,!0),_},onSaveRule:async c=>{let T=await e.savePerformanceRule(c);return await V(!0,!0),T.snapshot},onDeleteRule:async c=>{let T=await e.deletePerformanceRule(c);return await V(!0,!0),T},onToggleRule:async(c,T)=>{let _=await e.togglePerformanceRule(c,T);return await V(!0,!0),_.snapshot},onApplyTemplate:async c=>{let T=await e.applyPerformanceTemplate(c);return await V(!0,!0),T},onConfirm:(c,T,_="\u786E\u5B9A",J=!1)=>Ye(T,c,_,J),onShowToast:c=>y(c)};async function pe(){Se("perfPlanModal"),t?.performancePlan&&Ue(t.performancePlan,ie);try{let c=await e.getPerformancePlans();Ue(c,ie)}catch(c){y(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${c.message}`)}}function Pe(){if(!t||!t.snapshot){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let c=document.getElementById("fastForwardTargetHint");c&&(c.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Se("fastForwardModal")}async function ue(){if(!G(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}i!=="board"&&(i="board"),a?de():(a=!0,await V(!1,!0)),window.requestAnimationFrame(()=>{Ds(A,"archived")})}function Ee(c){let T=c.snapshot?(()=>{let{generatedAtUtc:_,...J}=c.snapshot;return J})():null;return JSON.stringify({hasActiveRepository:c.hasActiveRepository!==!1&&!!c.snapshot,activeRepositoryId:c.activeRepositoryId??null,repositories:c.repositories??[],userConfig:c.userConfig??null,snapshot:T,adapters:c.adapters,modelsByAdapter:c.modelsByAdapter,connectedWaiterTaskIds:c.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:c.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:c.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:c.pendingMergeRetryTaskIds,testQueue:c.testQueue,mergeQueue:c.mergeQueue,performancePlan:c.performancePlan})}function Q(c,T){if(t){y(`${c}\uFF1A${T}`);return}Nt(A),A.className="tree-page",A.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${o(c)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${o(T)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let _=document.getElementById("retryBootBtn");_&&(_.onclick=()=>{V(!1,!0)})}function G(c){return!!(c&&c.hasActiveRepository!==!1&&c.snapshot)}function I(){if(!t)return;let c=t.repositories||[],T=document.getElementById("menuRepoMgrMeta");T&&(T.textContent=c.length>0?`${c.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let _=document.getElementById("menuPerfPlanMeta");if(_){let ve=t.performancePlan;ve?ve.enabled?ve.nextTrigger?_.textContent=`\u4E0B\u6B21 ${ve.nextTrigger.displayText}`:_.textContent=ve.presets.length>0?`${ve.presets.length} \u9884\u8BBE`:"":_.textContent="\u5DF2\u505C\u7528":_.textContent=""}if(!G(t)){m.textContent=c.length>0?`\u9009\u62E9\u4ED3\u5E93 (${c.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",v.classList.add("hidden"),N.classList.add("hidden"),b.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ve=(t.adapters||[]).filter(dn=>dn.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${ve}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",P.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),U.textContent="\u5DF2\u5F52\u6863 (0)",U.classList.add("hidden"),O.classList.contains("hidden")||en(O,t,D),E.classList.contains("hidden")||nn(E,t,ze);return}v.classList.remove("hidden"),N.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:J,testQueue:he,mergeQueue:Me}=t;m.textContent=`${J.repositoryName} \xB7 ${J.baseBranch} \u25BE`;let Ge=Math.max(1,J.totalLogicalProcessors??16),at=J.testMaxCpuCores??0,$t=at>0&&at<Ge?`${at}\u6838`:"\u6EE1\u6838",gt=document.getElementById("slotLiveDot");gt.className=J.dispatchPaused?"live-dot is-warn":J.activeSlotCount>0?"live-dot is-run":"live-dot";let Xe=t.performancePlan?.currentMaxCpuPerformancePercent,wt=Xe!=null&&Xe<100?` \xB7 CPU ${Xe}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${J.activeSlotCount}/${J.maxConcurrency} \xB7 ${$t}${wt}`;let ot=t.performancePlan?.recentEvents?.[0];$?ot&&ot.eventId!==C&&(C=ot.eventId,ot.triggerSource==="schedule"&&y(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${ot.presetName}\u300D\uFF1A${ot.summary}`)):($=!0,C=ot?.eventId||null);let Pt=Me?.active,ke=Me?.queued?.length??0,on=he?.running||[],Wt=he?.queued?.length??0,qt=document.getElementById("queueLiveDot"),Ut=document.getElementById("queuePillText");if(P.classList.remove("is-active","is-test-running","is-warn"),Pt){P.classList.add("is-active"),qt.className="live-dot is-merge";let ve=ke+Wt;Ut.textContent=`\u5408\u5165 #${Pt.taskId} ${Pt.stageLabel}${ve>0?` (+${ve})`:""}`}else if(on.length>0){P.classList.add("is-test-running"),qt.className="live-dot is-test";let ve=on[0],dn=(ve.totalStepCount||0)>0?` ${Math.min(ve.currentStepIndex||(ve.completedStepCount||0)+1,ve.totalStepCount)}/${ve.totalStepCount}`:"",Qs=ve.estimatedRemainingMs?` ~${We(ve.estimatedRemainingMs)}`:"",Ln=Math.max(0,on.length-1)+Wt+ke;Ut.textContent=`\u6D4B\u8BD5 #${ve.taskId}${dn}${Qs}${Ln>0?` (+${Ln})`:""}`}else ke>0||Wt>0?(P.classList.add("is-warn"),qt.className="live-dot is-warn",Ut.textContent=`\u961F\u5217\u7B49\u5F85 ${ke+Wt}`):(qt.className="live-dot",Ut.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let In=document.getElementById("pauseDispatchBtn");In.innerHTML=J.dispatchPaused?`${X("play",12)}<span>\u6062\u590D</span>`:`${X("pause",12)}<span>\u6682\u505C</span>`,In.className=J.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let En=J.scheduledTasks||[],xt=En.filter(ve=>ve.hasOverlapWarning),Bn=En.filter(ve=>ve.enabled).length;document.getElementById("menuScheduleMeta").textContent=xt.length>0?`\u26A0 ${xt.length} \u544A\u8B66`:Bn>0?`${Bn} \u542F\u7528`:"";let rn=document.getElementById("toolsAlertBadge");xt.length>0?(rn.textContent=String(xt.length),rn.classList.remove("hidden")):rn.classList.add("hidden");let _s=J.archivedTaskCount??0;U.textContent=`\u5DF2\u5F52\u6863 (${_s})`,U.classList.toggle("hidden",i!=="board");let js=et(J.tags||[]),Vs=k.selectedTagId!==null?String(k.selectedTagId):"";z.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...js.map(ve=>`<option value="${ve.tag.id}">${"\u3000".repeat(ve.depth)}${o(ve.tag.name)}</option>`)].join(""),z.value=Vs;let ht=0;k.timePreset!=="all"&&ht++,k.filterTerminalOnly||ht++,k.includeChildTags||ht++,B.textContent=String(ht),B.classList.toggle("hidden",ht===0);let zs=ht>0||!!k.search.trim()||k.selectedTagId!==null;oe.classList.toggle("hidden",!zs);let ln=J.activeTotalTaskCount??J.tasks.filter(ve=>!ve.isArchived).length,Cn=J.tasks.filter(ve=>!ve.isArchived).length;ne.textContent=Cn===ln?`\u6D3B\u8DC3 ${ln} \u6761`:`\u663E\u793A ${Cn} / ${ln} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),se(xt),F.classList.contains("hidden")||hn(F,t,D),O.classList.contains("hidden")||en(O,t,D),E.classList.contains("hidden")||nn(E,t,ze)}function se(c){if(!t)return;let{snapshot:T}=t,_=[];T.mergeLockTaskId&&_.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${T.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${X("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${T.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Me of c)_.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Me.lastTaskId||0}" title="${o(Me.overlapWarningMessage||"")}">
          ${X("alert",12)}<span>\u5B9A\u65F6\u300C${o(Me.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Me.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let J=T.staleSessionTaskIds||[];if(J.length>0&&_.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${J[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${X("alert",12)}<span>${J.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${J.slice(0,3).join(", #")}${J.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),_.length===0){b.classList.add("hidden"),b.innerHTML="";return}b.classList.remove("hidden"),b.innerHTML=`
      <div class="alert-strip-items">${_.join("")}</div>
      ${c.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,b.querySelectorAll("[data-alert-unlock-lock]").forEach(Me=>{Me.onclick=()=>{let Ge=Number(Me.dataset.alertUnlockLock);(async()=>await Ye(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${Ge} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&D.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),b.querySelectorAll("[data-alert-schedule-task]").forEach(Me=>{Me.onclick=()=>{let Ge=Number(Me.dataset.alertScheduleTask);Ge>0?be(Ge,!1):t&&q.open(t)}}),b.querySelectorAll("[data-alert-jump-task]").forEach(Me=>{Me.onclick=()=>{be(Number(Me.dataset.alertJumpTask),!1)}});let he=b.querySelector("#alertOpenScheduleBtn");he&&(he.onclick=()=>{t&&q.open(t)})}function de(){if(t){if(I(),!G(t)){Nt(A),vs(A,t,e,{onRepositoryChanged:async()=>{Ie(),await V(!1,!0)},onUserConfigUpdated:async()=>{await V(!1,!0)}});return}i==="board"?Fs(A,t,{archivedSectionExpanded:a,collapsedTaskIds:r},{onSelectTask:c=>{be(c,!1)},onForceWake:c=>{(async()=>{try{await e.forceWake(c,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),y(`\u5DE5\u5355 #${c} \u5DF2\u5F3A\u5236\u5524\u9192`),await V(!1,!0)}catch(T){y(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${T.message}`)}})()},onApprovePlan:c=>{(async()=>{try{await e.approvePlan(c,!0),y(`\u5DE5\u5355 #${c} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await V(!1,!0)}catch(T){y(`\u6279\u51C6\u5931\u8D25\uFF1A${T.message}`)}})()},onRetryTask:c=>{(async()=>{try{await e.retryTask(c),y(`\u5DE5\u5355 #${c} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await V(!1,!0)}catch(T){y(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${T.message}`)}})()},onStartTaskNow:c=>{(async()=>{try{await e.startTaskNow(c),y(`\u5DE5\u5355 #${c} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await V(!1,!0)}catch(T){y(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${T.message}`)}})()},onArchiveTask:(c,T)=>{(async()=>{try{let _=await e.archiveTask(c,T);y(_.message||(T?`\u5DE5\u5355 #${c} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${c} \u5DF2\u53D6\u6D88\u5F52\u6863`)),T&&s===c&&Te(),await V(!1,!0)}catch(_){y(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${_.message}`)}})()},onBulkArchiveDone:c=>{c.length&&(async()=>{y(`\u6B63\u5728\u5F52\u6863 ${c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let T=await e.archiveTasksBatch(c,!0);s!==null&&c.includes(s)&&Te(),y(T.message||`\u5DF2\u5F52\u6863 ${T.archivedTaskCount??c.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await V(!1,!0)}catch(T){y(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${T.message}`)}})()},onToggleTreeNode:c=>{r.has(c)?r.delete(c):r.add(c),de()},onSetTreeCollapsedAll:(c,T)=>{for(let _ of c)T?r.add(_):r.delete(_);de()},onToggleArchivedSection:()=>{a=!a,V(!1,!0)}}):(Nt(A),n?qs(A,n,t.snapshot.tags||[],{onSelectTask:c=>{be(c,!1)},includeArchived:l,onToggleIncludeArchived:()=>{l=!l,V(!1,!0)},rangePreset:k.timePreset!=="all"?k.timePreset==="custom"?"custom":k.timePreset:d,onChangeRangePreset:c=>{d=c,k.timePreset!=="all"&&(k.timePreset="all",ee.value="all",Y.classList.add("hidden")),V(!1,!0)}}):(A.className="tree-page",A.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),bt(),we.refresh(t),Ne.refresh(t),q.refresh(t)}}function xe(c,T){if(g.delete(c),g.set(c,T),g.size>40){let _=g.keys().next().value;_!==void 0&&g.delete(_)}}function Ae(c){let T=t?.snapshot;if(!T)return null;let _=T.tasks||[],J=_.find(ke=>ke.id===c);if(!J)return null;let he=new Map(_.map(ke=>[ke.id,ke])),Me=new Map((T.tags||[]).map(ke=>[ke.id,ke])),Ge=J.parentTaskId?he.get(J.parentTaskId)??null:null,at=_.filter(ke=>ke.parentTaskId===c),$t=_.filter(ke=>(ke.dependencyIds||[]).includes(c)),gt=(J.dependencyIds||[]).map(ke=>he.get(ke)).filter(ke=>!!ke).map(ke=>({taskId:ke.id,title:ke.title,status:ke.status,mergedCommitHash:ke.mergedCommitHash??null})),Xe=(J.tagIds||[]).map(ke=>Me.get(ke)).filter(ke=>!!ke),wt=t?.testQueue,Pt=[...wt?.running||[],...wt?.queued||[],...wt?.recentCompleted||[]].find(ke=>ke.taskId===c)??null;return{detail:{task:J,parentTask:Ge,subtasks:at,subtaskProgress:T.subtaskProgressByTaskId?.[String(c)]??null,tags:Xe,prerequisites:gt,dependents:$t,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:T.unreadMessageCounts?.[String(c)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(c),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(c),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(c),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(c),isStaleSession:(T.staleSessionTaskIds||[]).includes(c),sessionActivity:T.sessionActivities?.[String(c)]??null,latestTestRun:Pt}}function Ce(c){let T=new Map((t?.snapshot.tasks||[]).map(he=>[he.id,he])),_=t?.mergeQueue?.active??null,J=t?.mergeQueue?.queued?.find(he=>he.taskId===c.detail.task.id);ts(c,e,{onRefresh:()=>V(!0,!0),onSelectTask:he=>{be(he,!1)},onEditTask:(he,Me)=>{t&&le.openEdit(t,he,Me)},onCreateSubtask:he=>{t&&le.openCreate(t,he)},onOpenDocument:he=>{je.openDocument(he)},onOpenTaskLogs:he=>{ye.openLiveLogs(he)},onOpenTestLogFile:he=>{let Me=he.startsWith("run-")?`${he}.log`:`run-${he}.log`;ye.openLogFile("test",Me)},onCloseDrawer:Te},{schedules:t?.snapshot.scheduledTasks||[],allTasksById:T,activeMerge:_,mergeQueueEntry:J}),bt()}async function be(c,T){if(T){let J=document.getElementById("detailDrawer");if(!J||J.classList.contains("hidden"))return}let _=++h;if(s=c,!T){let J=g.get(c),he=J??Ae(c);if(he&&(Ce(he),!J)){let Me=document.getElementById("detailSlotEvents");Me&&(Me.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}try{let J=await e.getTask(c);if(_!==h||s!==c)return;xe(c,J),Ce(J)}catch(J){!T&&_===h&&s===c&&y(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${J.message}`)}}async function V(c=!1,T=!1){if(!f){f=!0;try{let _=mn(k,a),J=await e.getSnapshot(_),he=Ee(J),Me=T||!t||he!==u;t=J,u=he;let Ge=!1;if(i==="timeline"&&G(t)){let at=k.timePreset==="all"?{...k,timePreset:d}:k,$t=mn(at,l),gt=await e.getTimeline($t),Xe=JSON.stringify(gt);Ge=T||!n||Xe!==S,n=gt,S=Xe}Me||Ge?de():I(),s!==null&&G(t)&&await be(s,!0)}catch(_){let J=_.message||String(_);t?c||y(`\u5237\u65B0\u5931\u8D25\uFF1A${J}`):Q("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",J)}finally{f=!1}}}let Ve=(c,T,_,J="auto")=>{let he=c.classList.contains("hidden");if(re(c),!he){c.classList.add("hidden");return}_&&_(),c.classList.remove("hidden"),hs(c,T,J)},ze={onSwitchRepo:async c=>{try{let T=await e.switchRepository(c);y(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${T.repository.name}`),Ie(),await V(!1,!0)}catch(T){y(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${T.message}`)}},onOpenManager:c=>{He.open(t,c)}};m.onclick=c=>{c.stopPropagation(),Ve(E,m,()=>{t&&nn(E,t,ze)},"left")},P.onclick=c=>{if(c.stopPropagation(),!G(t)){He.open(t,"repos");return}Ve(F,P,()=>{t&&hn(F,t,D)},"right")},H.onclick=c=>{c.stopPropagation(),Ve(O,H,()=>{t&&en(O,t,D)},"right")},W.onclick=c=>{c.stopPropagation(),Ve(x,W,void 0,"right")},Z.onclick=c=>{c.stopPropagation(),Ve(M,Z,void 0,"left")},window.addEventListener("resize",()=>re()),document.addEventListener("click",c=>{let T=c.target;!E.contains(T)&&!F.contains(T)&&!O.contains(T)&&!x.contains(T)&&!M.contains(T)&&re()}),ce.onclick=()=>{V(!1,!0)},$e.onclick=()=>{re(),G(t)&&le.openCreate(t,null)},U.onclick=()=>{re(),ue()},document.getElementById("menuRepoMgrBtn").onclick=()=>{re(),He.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{re(),pe()},document.getElementById("menuFastForwardMainBtn").onclick=()=>{re(),Pe()},document.getElementById("menuScheduleBtn").onclick=()=>{re(),G(t)?q.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{re(),G(t)?we.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{re(),G(t)?Ne.open(t):y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{re(),ye.openLiveLogs()},document.getElementById("menuAttachBtn").onclick=()=>{if(re(),!G(t)){y("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Se("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>ge("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>ge("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>ge("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let c=document.getElementById("confirmFastForwardBtn"),T=document.getElementById("fastForwardCleanUntracked").checked;c.disabled=!0,c.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(T).then(_=>(ge("fastForwardModal"),y(_.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),V(!1,!0))).catch(_=>{y(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${_.message}`)}).finally(()=>{c.disabled=!1,c.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{jt("detailDrawer","button")};let pt=c=>{i!==c&&(i=c,de(),c==="timeline"&&V(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>pt("board"),document.getElementById("viewTimelineBtn").onclick=()=>pt("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!t)return;let c=!t.snapshot.dispatchPaused;D.onUpdateRuntime(c).then(()=>{y(c?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")})},ee.onchange=()=>{k.timePreset=ee.value,Y.classList.toggle("hidden",k.timePreset!=="custom"),V(!1,!0)},fe.onchange=()=>{k.customFrom=fe.value,V(!1,!0)},te.onchange=()=>{k.customTo=te.value,V(!1,!0)},L.onchange=()=>{k.filterTerminalOnly=L.checked,V(!1,!0)},z.onchange=()=>{k.selectedTagId=z.value?Number(z.value):null,V(!1,!0)},p.onchange=()=>{k.includeChildTags=p.checked,V(!1,!0)},R.oninput=()=>{k.search=R.value,window.clearTimeout(w),w=window.setTimeout(()=>{V(!0,!0)},250)},oe.onclick=()=>{k.timePreset="all",k.customFrom="",k.customTo="",k.filterTerminalOnly=!0,k.search="",k.selectedTagId=null,k.includeChildTags=!0,ee.value="all",Y.classList.add("hidden"),fe.value="",te.value="",L.checked=!0,z.value="",p.checked=!0,R.value="",V(!1,!0)},document.getElementById("attachForm").addEventListener("submit",c=>{c.preventDefault(),(async()=>{try{let T=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,ge("attachModal"),y(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${T.id}`),await V(!1,!0)}catch(T){y(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${T.message}`)}})()}),window.addEventListener("keydown",c=>{if(c.key==="Escape"){re();return}if(Dn()!==null)return;let T=c.target?.tagName;T==="INPUT"||T==="TEXTAREA"||T==="SELECT"||c.ctrlKey||c.metaKey||c.altKey||(c.key==="/"?(c.preventDefault(),R.focus(),R.select()):c.key==="1"?pt("board"):c.key==="2"&&pt("timeline"))}),window.addEventListener("error",c=>{Q("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",c.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",c=>{let T=c.reason instanceof Error?c.reason.message:String(c.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");Q("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",T)}),(async()=>{try{await e.connect(c=>{t=c,u=Ee(c),de()},()=>{V(!0,!1)},c=>{let T=document.getElementById("bootSubText");T&&!t&&(T.textContent=c)}),t||await V(!1,!0)}catch(c){Q("\u8FDE\u63A5 AgentBoard \u5931\u8D25",c.message||String(c))}})()}function mt(e){let t=new URLSearchParams;for(let[s,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(s,i.join(",")):t.set(s,String(i)));let n=t.toString();return n?`?${n}`:""}async function K(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),i=s?JSON.parse(s):{};if(!n.ok)throw new Error(i.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return i}var an=class{mode="web";async connect(t,n){let s=()=>{let i=new EventSource("/api/events");i.addEventListener("board_changed",()=>n()),i.onerror=()=>{i.close(),window.setTimeout(s,3e3)}};s()}getSnapshot(t){return K(`/api/board${mt(t)}`)}listArchivedTasks(t){return K(`/api/tasks/archived${mt(t)}`)}getTask(t){return K(`/api/tasks/${t}`)}createTask(t){return K("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return K(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}attachSession(t){return K("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return K(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return K(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return K(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return K(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return K(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}retryTask(t){return K(`/api/tasks/${t}/retry`,{method:"POST"})}startTaskNow(t){return K(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return K(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return K(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return K("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s){return K(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s})})}forceWake(t,n){return K(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return K(`/api/analytics/timeline${mt(t)}`)}inspectCommits(t){return K(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,i){return K(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return K(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:s}),a=await i.text(),r=a?JSON.parse(a):{};if(!i.ok)throw new Error(r.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${i.status}\uFF09`);return r}deleteAttachment(t){return K(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return K(`/api/tasks/${t}/files`)}readTaskTextFile(t,n){return K(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return K(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return K(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let i=this.encodeTaskFileUrl(t,n),a=document.createElement("a");a.href=`${i}?download=1`,a.download=s||n.split("/").pop()||"file",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}queryLogs(t={}){return K(`/api/logs${mt(t)}`)}listLogFiles(t="all"){return K(`/api/logs/files${mt({kind:t})}`)}readLogFileTail(t,n,s=400){return K(`/api/logs/files/content${mt({kind:t,file:n,tailLines:s})}`)}createTag(t){return K("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return K(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return K(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return K("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,i){return K("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:i})})}deleteModel(t,n){return K(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,i,a){return K("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:i,clearMergeLock:a})})}listOrphanWorktrees(){return K("/api/maintenance/worktrees")}cleanupOrphanWorktrees(t,n){return K("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return K("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return K("/api/performance-plans")}setPerformancePlanEnabled(t){return K("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return K("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return K(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return K("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return K(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return K("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return K("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return K(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return K(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return K(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return K(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return K(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return K("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return K("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return K(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return K(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return K("/api/repos")}addOrCreateRepository(t){return K("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return K(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return K(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return K(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return K("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return K(`/api/fs/browse${mt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return K("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}};Us(new an);})();
