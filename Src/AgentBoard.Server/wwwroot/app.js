(()=>{var io={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function le(e,t=14,n=""){let a=io[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var lo=1e3,co=10,Nn=new Map,it=[],yn=new Map,Fs=!1;function cs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Ns(){it.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(lo+t*co))})}function uo(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Os(){Fs||(Fs=!0,window.addEventListener("keydown",e=>{if(it.length===0)return;let t=it[it.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){it.pop();return}if(e.key==="Escape"){if(Nn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),On(t.id,"escape");return}if(e.key==="Tab"){let a=cs(n);if(a.length===0)return;let r=a[0],o=a[a.length-1],i=document.activeElement;!i||!n.contains(i)?(e.preventDefault(),(e.shiftKey?o:r).focus()):e.shiftKey&&i===r?(e.preventDefault(),o.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),r.focus())}},!0))}function We(e){Os(),Nn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;yn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{yn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=yn.get(e.id)===!0;yn.set(e.id,!1),a&&n.target===t&&On(e.id,"backdrop")}))}function Le(e,t){Os(),Nn.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let a=it.findIndex(i=>i.id===e),r=null;if(a>=0)r=it[a].openerEl,it.splice(a,1);else{let i=document.activeElement;i&&!n.contains(i)&&(r=i)}if(it.push({id:e,openerEl:r}),Ns(),n.classList.remove("hidden"),t?.focusSelector){let i=n.querySelector(t.focusSelector);if(i){i.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let i=n.querySelector("[autofocus]")||cs(n)[0];i?i.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Pe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),yn.delete(e);let n=it.findIndex(r=>r.id===e),a=null;if(n>=0&&(a=it[n].openerEl,it.splice(n,1)),Ns(),a&&a.isConnected&&it.length===0)a.focus();else if(it.length>0){let r=document.getElementById(it[it.length-1].id);r&&!r.contains(document.activeElement)&&cs(r)[0]?.focus()}}function On(e,t="button"){let n=Nn.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(uo(a),h(n.unsavedMessage||"\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u5173\u95ED\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u70B9\u51FB\u53D6\u6D88\u6309\u94AE\u3002"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Pe(e)):Pe(e),!0)}function St(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function us(){for(let e=it.length-1;e>=0;e--){let t=it[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Xe(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var st={Draft:"\u8349\u7A3F",Blocked:"\u7B49\u5F85\u524D\u7F6E",Queued:"\u6392\u961F\u5C31\u7EEA",Planning:"\u89C4\u5212\u4E2D",PlanReady:"\u5F85\u5BA1\u6838",Running:"\u5F00\u53D1\u4E2D",Waiting:"\u534F\u4F5C\u7B49\u5F85",MergeQueued:"\u7B49\u5F85\u5408\u5165",Done:"\u5DF2\u5B8C\u6210",Failed:"\u9700\u4ECB\u5165",Cancelled:"\u5DF2\u64A4\u9500"},an={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},js={Instruction:"\u7D27\u6025\u6307\u4EE4",Question:"\u63D0\u95EE\u786E\u8BA4",Reply:"\u56DE\u590D",Notice:"\u63D0\u9192"};function Un(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"\u5F85\u5BA1\u6279":st[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function Et(e){return e?e.slice(0,10):""}function je(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function qn(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let o=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${o}-${i} ${a}:${r}`}function ps(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),i=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${r}:${o}:${i}`}function at(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let r=Math.floor(n/60),o=n%60;return o>0?`${r}h ${o}m`:`${r}h`}function ze(e){return e==null||!Number.isFinite(e)?"":at(Math.max(0,e)/1e3)}function jn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"\u5DF2\u8D85\u65F6\u5F85\u5524\u9192":`\u5269\u4F59 ${at(t)}`}var Us=4500,po=1e4;function mo(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function h(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??mo(e),r=t?.durationMs??(a?po:Us);n._duration=r;let o=()=>{window.clearTimeout(n._t),n._t=void 0},i=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Us)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||i()})),n.classList.toggle("toast-error",a);let d=a?`<span class="toast-icon toast-icon-err">${le("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${le("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="\u5173\u95ED\u63D0\u793A" aria-label="\u5173\u95ED\u63D0\u793A">${le("x",13)}</button>`;let c=n.querySelector(".toast-close-btn");c&&(c.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||i()}function dt(e,t="\u5DF2\u590D\u5236"){if(!navigator.clipboard){h(e);return}navigator.clipboard.writeText(e).then(()=>h(`${t}\uFF1A${e}`)).catch(()=>h(e))}function Mt(e){let t=new Map,n=new Set(e.map(i=>i.id));for(let i of e){let d=i.parentId&&n.has(i.parentId)?i.parentId:null,c=t.get(d)||[];c.push(i),t.set(d,c)}for(let i of t.values())i.sort((d,c)=>d.sortOrder-c.sortOrder||d.id-c.id);let a=[],r=new Set,o=(i,d,c)=>{let m=t.get(i)||[];for(let u of m){if(r.has(u.id))continue;r.add(u.id);let y=c?`${c} / ${u.name}`:u.name;a.push({tag:u,depth:d,fullPath:y}),o(u.id,d+1,y)}};return o(null,0,""),a}function ms(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,r=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var bn=null,qs=!1;function Ke(e,t="\u786E\u8BA4\u64CD\u4F5C",n="\u786E\u5B9A",a=!1){let r=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),c=document.getElementById("confirmModalCancelBtn"),m=document.getElementById("confirmModalCloseBtn");return!r||!o||!i||!d||!c||!m?Promise.resolve(!1):(bn&&bn(!1),qs||(qs=!0,We({id:"confirmModal",onClose:()=>{bn?.(!1)}})),o.textContent=t,i.textContent=e,d.textContent=n,d.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(u=>{let y=!1,$=g=>{y||(y=!0,bn=null,d.onclick=null,c.onclick=null,m.onclick=null,Pe("confirmModal"),u(g))};bn=$,d.onclick=()=>$(!0),c.onclick=()=>$(!1),m.onclick=()=>$(!1),Le("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function kn(e){switch(e){case"Healthy":return{label:"\u2713 \u5065\u5EB7\u8DF3\u8FC7",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"\u26A1 \u5DF2\u89E6\u53D1\u5EFA\u5355",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"\u2715 \u68C0\u67E5\u5931\u8D25",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"\u5F85\u9996\u6B21\u68C0\u67E5",tagClass:"",boxClass:""}}}function wn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function fo(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let r=e[a];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function go(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,r=-1,o=-1,i=null;for(let d of t){let c=d.trim();if(!c||c.startsWith("#"))continue;let m=d.length-d.trimStart().length;if(!a){m===0&&/^inputs\s*:\s*(#.*)?$/.test(c)&&(a=!0,r=m);continue}if(m<=r)break;let u=fo(c),y=u.indexOf(":");if(y<=0)continue;let $=u.slice(0,y).trim(),g=u.slice(y+1).trim();i===null||m<=o?(i&&n.push(i),o=m,i={name:wn($),type:"string",required:!1,defaultValue:g?wn(g):void 0}):i&&($==="type"&&g?i.type=wn(g):$==="required"?i.required=g.toLowerCase()==="true":$==="default"&&g!=="null"&&g!=="~"?i.defaultValue=wn(g):$==="description"&&g&&(i.description=wn(g)))}return i&&n.push(i),n}function ho(e){let t=e.layer==="Builtin"?"\u5185\u7F6E":e.layer==="Repo"?"\u4ED3\u5E93":"\u5168\u5C40",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Bt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Ct(e,t,n="\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014"){let a=e.filter(d=>!d.kind||d.kind==="Workflow"),r=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],i=!!(t&&r.some(d=>d.canonicalRef===t));t&&!i&&o.push(`<option value="${s(t)}">${s(t)} (\u5DF2\u914D\u7F6E)</option>`);for(let d of r)o.push(`<option value="${s(d.canonicalRef)}">${s(ho(d))}</option>`);return o.join("")}function Ut(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u5C06\u76F4\u63A5\u4F7F\u7528\u5DE5\u5355\u6807\u9898\u3001\u63CF\u8FF0\u4E0E\u4ED3\u5E93\u4E0A\u4E0B\u6587\u8FD0\u884C\u3002</div>':`<div class="wf-inputs-grid">${e.map(o=>{let i=t[o.name]??o.defaultValue??"",d=o.required?' <span style="color:var(--err);">*</span>':"",c=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",m=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${d} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(m)}" type="text" data-wf-input="${s(o.name)}" value="${s(i)}" placeholder="${s(o.defaultValue??`\u8F93\u5165 ${o.name}`)}" ${n?"disabled":""} />
        ${c}
      </label>
    `}).join("")}</div>`}function gt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function qt(e){let t={};for(let[n,a]of Object.entries(e)){let r=n.trim();r&&a!==""&&(t[r]=a)}return Object.keys(t).length>0?t:void 0}var fs=new Map,gs=new Map;function $n(){fs.clear(),gs.clear()}function hs(e){switch(e){case"Completed":return{cls:"tag-hash",label:"\u5DF2\u5B8C\u6210"};case"WaitingApproval":return{cls:"tag-warn",label:"\u5F85\u4EBA\u5DE5\u5BA1\u6279"};case"Running":return{cls:"tag-wf",label:"\u8FD0\u884C\u4E2D"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"\u5DF2\u5347\u7EA7":"\u5931\u8D25"};case"Cancelled":return{cls:"",label:"\u5DF2\u53D6\u6D88"};default:return{cls:"",label:e||"\u672A\u77E5"}}}function vs(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"\u2713",label:"\u5DF2\u5B8C\u6210"};case"Running":return{cls:"is-running",icon:"\u25CF",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{cls:"is-approval",icon:"\u23F3",label:"\u5F85\u5BA1\u6279"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"\u2715",label:e==="Escalated"?"\u5347\u7EA7\u4E2D\u65AD":"\u5931\u8D25"};case"Cancelled":return{cls:"is-cancelled",icon:"\u2298",label:"\u5DF2\u4E2D\u6B62"};default:return{cls:"is-pending",icon:"\u25CB",label:"\u5F85\u6267\u884C"}}}async function Lt(e,t,n=!1){let a=t??"__global__";if(!n){let i=fs.get(a);if(i)return i}let r=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(r?.workflows)?r.workflows:[];return fs.set(a,o),o}async function At(e,t,n=!1){if(!t)return[];let a=n?void 0:gs.get(t);if(a)return a;let r=await e.getWorkflow(t),o=go(r.yamlContent);return gs.set(t,o),o}var rn=[{key:"pro",label:"Pro",shortDesc:"\u9AD8\u9636\u63A8\u7406 / \u67B6\u6784\u8BBE\u8BA1",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"\u5747\u8861\u4E3B\u529B / \u5E38\u89C4\u5F00\u53D1",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"\u8F7B\u91CF\u6781\u901F / \u6587\u6863\u5DE1\u68C0",badgeClass:"tier-badge-lite"}];function Sn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Tn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],r=Xe(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:r,i=e?.adapters?.find(u=>u.name.toLowerCase()===o.toLowerCase()),d=a?.model?.trim()||t,m=(e?.modelsByAdapter?.[o]||[]).find(u=>u.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:i?.displayName||o,model:d,modelDisplayName:m?.displayName||d}}function ln(e,t,n,a){let r=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),i=Sn(o),d=rn.map(m=>{let u=Tn(t,m.key),y=u.isConfigured&&u.adapterName.toLowerCase()===r&&u.model.toLowerCase()===o,$=i===m.key&&(r==="auto"||r===""||!u.isConfigured),g=y||$,R=u.isConfigured?`${u.adapterDisplayName} \xB7 ${u.modelDisplayName}`:"\u672A\u914D\u7F6E\uFF08\u70B9\u914D\u7F6E\uFF09",A=u.isConfigured?`${m.label} \u6863\u4F4D \u2192 ${u.adapterDisplayName} (${u.adapterName}) / ${u.modelDisplayName} (${u.model})`:`${m.label} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u73AF\u5883\u9ED8\u8BA4\u89E3\u6790`;return`
      <button type="button" class="tier-pill ${m.badgeClass}${g?" is-active":""}${u.isConfigured?"":" is-unconfigured"}" data-tier-key="${m.key}" title="${s(A)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(m.label)}</span>
          ${g?'<span class="tier-pill-check">\u2713</span>':""}
        </span>
        <span class="tier-pill-target">${s(R)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="\u524D\u5F80\u7528\u6237\u914D\u7F6E\u8BBE\u7F6E Pro / Flash / Lite \u5B9E\u9645 Harness \u4E0E\u6A21\u578B">${le("sliders",12)}<span>\u914D\u7F6E\u6863\u4F4D</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(m=>{m.onclick=()=>{let u=m.dataset.tierKey,y=Tn(t,u);a.onSelectTier(u,y)}});let c=e.querySelector(".tier-config-link");c&&a.onOpenTierConfig&&(c.onclick=()=>a.onOpenTierConfig?.())}var vo={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"\u8FDC\u7A0B\u63D2\u4EF6","claude-settings":"Claude \u914D\u7F6E","codex-config":"Codex \u914D\u7F6E","codex-cache":"Codex \u7F13\u5B58",builtin:"\u5185\u7F6E",config:"\u9879\u76EE\u914D\u7F6E",custom:"\u81EA\u5B9A\u4E49",tier:"\u7528\u6237\u6863\u4F4D"};function yo(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function bo(e){return vo[e]||e||"\u6A21\u578B"}var on=null;function yt(e,t){let n=t.boardState,a=t.adapterName||"",r=t.value??"",o=!!t.allowEmpty,i=t.emptyLabel||"\uFF08\u7559\u7A7A / \u8DDF\u968F\u9ED8\u8BA4\uFF09",d=!!t.includeTierOptions,c=t.allowCustom!==!1,m=!!t.allowSaveCustom,u=t.placeholder||"\u9009\u62E9\u6A21\u578B...",y=!1,$=!1,g=!1,R=!1,A="",S=-1,_=null;e.classList.add("ms-host");let U=()=>a&&a!=="auto"&&a!=="tier"?a:Xe(n),q=()=>{let l=U();return n?.adapters?.find(p=>p.name.toLowerCase()===l.toLowerCase())||null},Z=()=>{let l=U();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[l];if(p)return p;let k=Object.keys(n.modelsByAdapter).find(D=>D.toLowerCase()===l.toLowerCase());return k?n.modelsByAdapter[k]:[]},Q=()=>{let l=[],p=new Set;if(d)for(let D of rn){let O=Tn(n,D.key),N=O.isConfigured?`\u2192 ${O.adapterDisplayName} / ${O.modelDisplayName}`:`\u2192 \u8DDF\u968F\u9ED8\u8BA4\u73AF\u5883 (${O.adapterDisplayName})`;l.push({group:"tier",value:D.key,displayName:`${D.label} \u6863\u4F4D`,subtitle:D.key,description:`${D.shortDesc} ${N}`,sourceLabel:"\u7528\u6237\u6863\u4F4D",tierKey:D.key}),p.add(D.key.toLowerCase())}let k=Z();for(let D of k){let O=D.modelId.toLowerCase();d&&p.has(O)||(p.add(O),l.push({group:yo(D),value:D.modelId,displayName:D.displayName||D.modelId,subtitle:D.displayName&&D.displayName!==D.modelId?D.modelId:"",description:D.description||"",sourceLabel:bo(D.source)}))}return l},f=l=>{if(!l)return null;let p=Q(),k=p.find(D=>D.value.toLowerCase()===l.toLowerCase());if(k)return k;if(d){let D=Sn(l);if(D)return p.find(O=>O.group==="tier"&&O.value===D)||null}return null},b=l=>l?f(l)!==null:o,I=()=>{t.onChange?.(r,{isCustom:y||!!r&&!b(r),saveCustom:$})},w=()=>{R&&(R=!1,A="",S=-1,_&&(_.remove(),_=null),document.removeEventListener("mousedown",L,!0),document.removeEventListener("keydown",C,!0),window.removeEventListener("resize",T),on===w&&(on=null),M())},L=l=>{let p=l.target;p&&(e.contains(p)||_?.contains(p)||w())},C=l=>{R&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),w())},T=()=>{if(!_)return;let l=e.querySelector(".ms-trigger");if(!l)return;let p=l.getBoundingClientRect(),k=Math.max(p.width,280),D=Math.min(k,window.innerWidth-20),O=Math.max(10,Math.min(p.left,window.innerWidth-D-10)),N=window.innerHeight-p.bottom-12,J=p.top-12,re=N<220&&J>N,me=Math.max(160,Math.min(340,re?J:N));_.style.width=`${D}px`,_.style.left=`${O}px`,re?(_.style.top="auto",_.style.bottom=`${window.innerHeight-p.top+4}px`):(_.style.bottom="auto",_.style.top=`${p.bottom+4}px`);let ge=_.querySelector(".ms-list");ge&&(ge.style.maxHeight=`${Math.max(120,me-92)}px`)},W=(l,p=!1)=>{r=l,y=p,p||($=!1),w(),M(),I(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},F=async()=>{let l=U();if(!(!l||g)){g=!0,M(),R&&B();try{let p=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||l]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||l,p.models||[]),h(`\u5DF2\u5237\u65B0 ${l} \u6A21\u578B\u5217\u8868\uFF08${(p.models||[]).length} \u4E2A\uFF09`)}catch(p){h(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${p.message}`)}finally{g=!1,M(),R&&B()}}},j=()=>{let l=A.trim().toLowerCase(),p=[];o&&(!l||i.toLowerCase().includes(l)||"\u9ED8\u8BA4".includes(l)||"\u7559\u7A7A".includes(l))&&p.push({type:"empty"});for(let k of Q())(!l||k.displayName.toLowerCase().includes(l)||k.value.toLowerCase().includes(l)||k.description.toLowerCase().includes(l)||k.sourceLabel.toLowerCase().includes(l))&&p.push({type:"entry",entry:k});return p},B=()=>{if(!_)return;let l=_.querySelector(".ms-list");if(!l)return;let p=j();if(p.length===0){l.innerHTML=`<div class="ms-empty">\u672A\u627E\u5230\u5339\u914D\u300C${s(A)}\u300D\u7684\u6A21\u578B${c?"\uFF0C\u53EF\u5728\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49 ID":""}</div>`;return}let k={tier:"\u7528\u6237\u6A21\u578B\u6863\u4F4D\uFF08\u81EA\u52A8\u5339\u914D\u5B9E\u9645 Harness + \u6A21\u578B\uFF09",synced:"\u5DF2\u540C\u6B65\u53EF\u7528\u6A21\u578B",builtin:"\u5185\u7F6E\u4E0E\u9884\u8BBE\u6A21\u578B",custom:"\u81EA\u5B9A\u4E49\u5DF2\u4FDD\u5B58\u6A21\u578B"},D=[],O=0,N=null;for(let J of p){if(J.type==="empty"){let te=!y&&r==="",pe=O===S;D.push(`
          <button type="button" class="ms-option${te?" is-selected":""}${pe?" is-highlighted":""}" data-ms-idx="${O}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(i)}</span>
            </div>
            ${te?'<span class="ms-check">\u2713</span>':""}
          </button>
        `),O++;continue}let{entry:re}=J;re.group!==N&&(N=re.group,D.push(`<div class="ms-group-label">${s(k[re.group])}</div>`));let me=!y&&r.toLowerCase()===re.value.toLowerCase(),ge=O===S,Ie=re.tierKey?`<span class="ms-tier-tag tier-badge-${re.tierKey}">${s(re.tierKey.toUpperCase())}</span>`:"";D.push(`
        <button type="button" class="ms-option${me?" is-selected":""}${ge?" is-highlighted":""}" data-ms-idx="${O}" data-ms-val="${s(re.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${Ie}
              <span class="ms-option-name">${s(re.displayName)}</span>
              ${re.subtitle?`<span class="ms-option-id mono">${s(re.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(re.sourceLabel)}</span>
            </div>
            ${re.description?`<div class="ms-option-desc">${s(re.description)}</div>`:""}
          </div>
          ${me?'<span class="ms-check">\u2713</span>':""}
        </button>
      `),O++}l.innerHTML=D.join(""),l.querySelectorAll("[data-ms-val]").forEach(J=>{J.onclick=()=>{W(J.dataset.msVal??"",!1)}})},P=()=>{if(R){w();return}on&&on!==w&&on(),on=w,R=!0,A="",S=-1;let l=q(),p=!!l?.capabilities?.supportsDynamicModelSync,k=U();_=document.createElement("div"),_.className="ms-dropdown",_.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="\u641C\u7D22 ${s(l?.displayName||k||"")} \u6A21\u578B\u540D\u79F0\u6216 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="\u4ECE ${s(l?.displayName||k)} \u91CD\u65B0\u62C9\u53D6\u6A21\u578B\u5217\u8868">${le("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${c?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ \u624B\u52A8\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID</button>
        </div>
      `:""}
    `,document.body.appendChild(_),B(),T(),M();let D=_.querySelector(".ms-search-input");D.oninput=()=>{A=D.value,S=0,B()},D.onkeydown=J=>{let re=j();if(J.key==="ArrowDown")J.preventDefault(),re.length>0&&(S=(S+1)%re.length,B(),_?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(J.key==="ArrowUp")J.preventDefault(),re.length>0&&(S=S<=0?re.length-1:S-1,B(),_?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(J.key==="Enter"){J.preventDefault();let me=re[S>=0?S:0];me?W(me.type==="empty"?"":me.entry.value,!1):c&&A.trim()&&W(A.trim(),!0)}};let O=_.querySelector(".ms-dropdown-refresh");O&&(O.onclick=()=>{F()});let N=_.querySelector(".ms-custom-trigger");N&&(N.onclick=()=>{let J=A.trim()||r;W(J,!0)}),window.setTimeout(()=>D.focus(),0),document.addEventListener("mousedown",L,!0),document.addEventListener("keydown",C,!0),window.addEventListener("resize",T)},M=()=>{let p=!!q()?.capabilities?.supportsDynamicModelSync,k=f(r),D="";y?D=`<span class="ms-trigger-text"><span class="ms-option-source">\u81EA\u5B9A\u4E49</span><span class="ms-trigger-name mono">${s(r||"\u624B\u52A8\u8F93\u5165\u4E2D...")}</span></span>`:r?k?D=`
        <span class="ms-trigger-text">
          ${k.tierKey?`<span class="ms-tier-tag tier-badge-${k.tierKey}">${s(k.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(k.displayName)}</span>
          ${k.subtitle?`<span class="ms-trigger-id mono">${s(k.subtitle)}</span>`:""}
        </span>
      `:D=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(r)}</span><span class="ms-option-source">\u81EA\u5B9A\u4E49</span></span>`:D=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?i:u)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${R?" is-open":""}" aria-expanded="${R?"true":"false"}">
          ${D}
          <span class="ms-chevron">\u25BE</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="\u5237\u65B0\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u53EF\u7528\u6A21\u578B\u5217\u8868" ${g?"disabled":""}>${le("refresh",13)}</button>`:""}
      </div>
      ${c&&y?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(r)}" placeholder="\u8F93\u5165\u81EA\u5B9A\u4E49\u6A21\u578B ID\uFF08\u4F8B\u5982\uFF1Aprovider/model-id\uFF09" />
          <div class="ms-custom-actions">
            ${m?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${$?"checked":""} />
                <span>\u4FDD\u5B58\u5230\u6A21\u578B\u8868</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">\u8FD4\u56DE\u5217\u8868\u9009\u62E9</button>
          </div>
        </div>
      `:""}
    `;let O=e.querySelector(".ms-trigger");O.onclick=()=>P();let N=e.querySelector(".ms-refresh-btn");N&&(N.onclick=()=>{F()});let J=e.querySelector(".ms-custom-input");J&&(J.oninput=()=>{r=J.value.trim(),I()});let re=e.querySelector(".ms-save-custom-cb");re&&(re.onchange=()=>{$=re.checked,I()});let me=e.querySelector(".ms-back-picker-btn");me&&(me.onclick=()=>{y=!1,$=!1,M(),P()})};return M(),{getValue:()=>r.trim(),isCustomValue:()=>y||!!r.trim()&&!b(r.trim()),shouldSaveCustom:()=>y&&$,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(d=l.includeTierOptions),l.allowEmpty!==void 0&&(o=l.allowEmpty),l.value!==void 0&&(r=l.value,y=!1,$=!1),M(),R&&B()},destroy(){w(),e.innerHTML=""}}}function Vs(e,t,n){let a=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),i=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),c=document.getElementById("bePriority"),m=document.getElementById("bePriorityHint"),u=document.getElementById("beMode"),y=document.getElementById("beWorkflowWrap"),$=document.getElementById("beWorkflowId"),g=document.getElementById("beWorkflowMeta"),R=document.getElementById("beClearWorkflow"),A=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),_=document.getElementById("beRequireWalkthrough"),U=document.getElementById("bePreset"),q=document.getElementById("beParentTask"),Z=document.getElementById("beModelMode"),Q=document.getElementById("beTierShortcutHost"),f=document.getElementById("beModelCustomWrap"),b=document.getElementById("beAdapter"),I=document.getElementById("beModelSelectorHost"),w=document.getElementById("beModelHint"),L=document.getElementById("beTagMode"),C=document.getElementById("beTagPickerWrap"),T=document.getElementById("beTagPicker"),W=document.getElementById("bePublishDraftsWrap"),F=document.getElementById("bePublishDrafts"),j=document.getElementById("bePublishDraftsLabel"),B=document.getElementById("beChangeSummary"),P=document.getElementById("submitBatchEditBtn"),M=null,l=[],p="keep",k=null,D=new Set,O=null,N=[],J=[],re=0,me=()=>{let V=Ie();return V.length>0&&V.every(z=>!!z.workflowRunId)},ge=async V=>{try{let Y=Ie().some(Ne=>Ne.executionMode==="Workflow"||!!Ne.workflowId),ee=u.value==="Workflow"||u.value===""&&Y;y.classList.toggle("hidden",!ee);let ie=me();if(u.disabled=ie,$.disabled=ie||R.checked,R.disabled=ie||u.value==="Workflow",u.value==="Workflow"&&(R.checked=!1),!ee){g.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let Me=++re,ke=V!==void 0?V||"":$.value;try{N=await Lt(e,M?.activeRepositoryId)}catch{N=[]}if(Me!==re)return;$.innerHTML=Ct(N,ke,"\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014"),$.value=ke;let Ce=N.find(Ne=>Ne.canonicalRef===ke);if(g.textContent=Ce?[Ce.description,Ce.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!ke||R.checked){J=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{J=await At(e,ke)}catch{J=[]}if(Me!==re)return;A.innerHTML=Ut(J,{},ie,"be"),ue()}catch{}},Ie=()=>l.filter(V=>V.status!=="Done"&&V.status!=="Cancelled"),te=(V,z)=>{let Y=V?.closest(".field");Y&&Y.classList.toggle("is-batch-modified",z)},pe=()=>{if(Z.value=p,f.classList.toggle("hidden",p!=="custom"),te(Z,p!=="keep"),M){let z=Xe(M),Y=M.config?.defaultModel||"pro";p==="keep"?w.textContent="\u5F53\u524D\u672A\u4FEE\u6539\uFF1A\u5404\u5DE5\u5355\u7EF4\u6301\u5404\u81EA\u539F\u6709\u7684\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002":p==="default"?w.textContent=`\u5C06\u91CD\u7F6E\u4E3A\u8DDF\u968F\u9ED8\u8BA4\u914D\u7F6E\uFF08\u5F53\u524D\uFF1A${z} / ${Y}\uFF09\uFF0C\u540E\u7EED\u9ED8\u8BA4\u6A21\u578B\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:p==="tier"&&k?w.textContent=`\u5C06\u7ED1\u5B9A\u81F3\u7528\u6237\u7EA7 ${k.toUpperCase()} \u6863\u4F4D\uFF0C\u540E\u7EED\u6863\u4F4D\u6620\u5C04\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65\u3002`:w.textContent="\u5C06\u7EDF\u4E00\u8BBE\u4E3A\u4E0B\u65B9\u6307\u5B9A\u7684\u5177\u4F53\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u3002"}ln(Q,M,{adapterName:p==="custom"?b.value:"auto",model:p==="tier"?k||"":p==="custom"&&O?.getValue()||""},{onSelectTier:(z,Y)=>{p="tier",k=z,Y.isConfigured||h(`${z.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u5C06\u6309\u5F53\u524D\u9ED8\u8BA4\u73AF\u5883\u89E3\u6790`),pe(),ue()},onOpenTierConfig:n?()=>n():void 0});let V=Q.querySelector(".tier-shortcut-bar");if(V){let z=document.createElement("button");z.type="button",z.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,z.textContent=p==="keep"?"\u2713 \u4FDD\u6301\u539F\u6837":"\u4FDD\u6301\u539F\u6837",z.onclick=()=>{p="keep",k=null,pe(),ue()},V.prepend(z);let Y=document.createElement("button");Y.type="button",Y.className=`btn btn-xs${p==="default"?" btn-primary":""}`,Y.textContent=p==="default"?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Y.onclick=()=>{p="default",k=null,pe(),ue()},V.appendChild(Y)}},se=(V,z)=>{if(!M)return;let Y=M.modelsByAdapter?.[V]||[],ee=z||Y[0]?.modelId||"";O?O.setState({boardState:M,adapterName:V,value:ee}):O=yt(I,{transport:e,boardState:M,adapterName:V,value:ee,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ue()}})},ce=()=>{let V=L.value;if(C.classList.toggle("hidden",!V),te(L,!!V),!V||!M)return;let z=Mt(M.snapshot?.tags||[]);if(z.length===0){T.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u201C\u66F4\u591A \u2192 \u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\uFF09</span>';return}T.innerHTML=z.map(({tag:Y,depth:ee})=>{let ie=D.has(Y.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ee*14+4}px;">
          <input type="checkbox" value="${Y.id}" ${ie} />
          <span class="color-dot" style="background:${s(Y.color)};"></span>
          <span>${s(Y.name)}</span>
        </label>
      `}).join(""),T.querySelectorAll('input[type="checkbox"]').forEach(Y=>{Y.onchange=()=>{let ee=Number(Y.value);Y.checked?D.add(ee):D.delete(ee),ue()}})},oe=()=>{let z={taskIds:Ie().map(Me=>Me.id)},Y=[],ee=c.value.trim();if(ee!==""&&(z.priority=Number(ee),Y.push(`\u4F18\u5148\u7EA7 \u2192 P${ee}`)),te(c,ee!==""),u.value){z.executionMode=u.value;let Me=u.value==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":u.value==="Workflow"?"\u5DE5\u4F5C\u6D41\u7F16\u6392":"\u81EA\u52A8\u5F00\u53D1";Y.push(`\u6267\u884C\u6A21\u5F0F \u2192 ${Me}`)}if(te(u,!!u.value),R.checked&&!R.disabled)z.clearWorkflowId=!0,z.clearWorkflowInputs=!0,Y.push("\u6E05\u7A7A\u5DE5\u4F5C\u6D41\u7ED1\u5B9A");else if($.value&&!y.classList.contains("hidden")&&(z.workflowId=$.value,Y.push(`\u5DE5\u4F5C\u6D41 \u2192 ${$.value}`),!me())){let Me=qt(gt(A));Me&&(z.workflowInputs=Me,Y.push(`\u5DE5\u4F5C\u6D41\u53C2\u6570 (${Object.keys(Me).length} \u9879)`))}if(te($,!!($.value||R.checked)),S.value&&(z.autoMerge=S.value==="true",Y.push(`\u4EA4\u4ED8\u65B9\u5F0F \u2192 ${z.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u4FDD\u7559\u5206\u652F"}`)),te(S,!!S.value),_.value&&(z.requireWalkthrough=_.value==="true",Y.push(`Walkthrough \u2192 ${z.requireWalkthrough?"\u5FC5\u987B\u63D0\u4EA4":"\u4E0D\u5F3A\u5236"}`)),te(_,!!_.value),p==="default")z.useDefaultModel=!0,Y.push("\u6A21\u578B \u2192 \u8DDF\u968F\u9ED8\u8BA4");else if(p==="tier"&&k)z.adapterName="auto",z.model=k,Y.push(`\u6A21\u578B \u2192 ${k.toUpperCase()} \u6863\u4F4D`);else if(p==="custom"){let Me=O?.getValue()?.trim()||"";b.value&&Me&&(z.adapterName=b.value,z.model=Me,Y.push(`\u6A21\u578B \u2192 ${b.value} / ${Me}`))}U.value&&(z.verifyPreset=U.value,Y.push(`\u9A8C\u8BC1\u9884\u8BBE \u2192 ${U.value}`)),te(U,!!U.value),q.value==="__clear__"?(z.clearParentTaskId=!0,Y.push("\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 \u8BBE\u4E3A\u9876\u5C42")):q.value&&(z.parentTaskId=Number(q.value),Y.push(`\u6240\u5C5E\u7236\u5DE5\u5355 \u2192 #${q.value}`)),te(q,!!q.value);let ie=L.value;return ie==="replace"?(z.tagIds=[...D],Y.push(`\u6807\u7B7E\u8986\u76D6 (${D.size} \u9879)`)):ie==="add"&&D.size>0?(z.addTagIds=[...D],Y.push(`\u8FFD\u52A0\u6807\u7B7E (+${D.size})`)):ie==="remove"&&D.size>0&&(z.removeTagIds=[...D],Y.push(`\u79FB\u9664\u6807\u7B7E (-${D.size})`)),F.checked&&!W.classList.contains("hidden")&&(z.publishDrafts=!0,Y.push("\u540C\u65F6\u53D1\u5E03\u8349\u7A3F\u5DE5\u5355")),{payload:z,labels:Y}},ue=()=>{let V=Ie(),{labels:z}=oe();if(V.length===0){B.textContent="\u6240\u9009\u5DE5\u5355\u5747\u5DF2\u5904\u4E8E\u7EC8\u6001\uFF08\u5DF2\u5B8C\u6210/\u5DF2\u64A4\u9500\uFF09\uFF0C\u65E0\u6CD5\u8FDB\u884C\u5C5E\u6027\u7F16\u8F91\u3002",P.disabled=!0;return}if(z.length===0){B.textContent=`\u5C1A\u672A\u6539\u52A8\u4EFB\u4F55\u5B57\u6BB5\uFF08\u5171 ${V.length} \u6761\u53EF\u7F16\u8F91\u5DE5\u5355\uFF1B\u4EC5\u4F60\u4FEE\u6539\u7684\u5B57\u6BB5\u4F1A\u88AB\u66F4\u65B0\uFF0C\u5176\u4F59\u7EF4\u6301\u539F\u6837\uFF09\u3002`,P.disabled=!0;return}B.textContent=`\u5C06\u66F4\u65B0 ${V.length} \u6761\u5DE5\u5355\u7684 ${z.length} \u9879\u6539\u52A8\uFF1A${z.join(" \xB7 ")}\uFF08\u5176\u4F59\u5B57\u6BB5\u7EF4\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09\u3002`,P.disabled=!1};c.oninput=ue,u.onchange=()=>{ge(),ue()},$.onchange=()=>{ge($.value),ue()},R.onchange=()=>{ge(),ue()},A.oninput=ue,S.onchange=ue,_.onchange=ue,U.onchange=ue,q.onchange=ue,F.onchange=ue,Z.onchange=()=>{let V=Z.value;if(p=V,V==="tier"&&!k?k="pro":V!=="tier"&&(k=null),V==="custom"&&M){let z=b.value||Xe(M),Y=M.modelsByAdapter?.[z]||[];se(z,O?.getValue()||Y[0]?.modelId||M.config?.defaultModel||"pro")}pe(),ue()},b.onchange=()=>{let V=b.value,z=O?.getValue()||"",Y=M?.modelsByAdapter?.[V]||[],ee=Y.some(ie=>ie.modelId.toLowerCase()===z.toLowerCase());se(V,ee?z:Y[0]?.modelId||z),ue()},L.onchange=()=>{ce(),ue()};let K=(V,z)=>{M=V,l=[...z],p="keep",k=null,D=new Set;let Y=Ie(),ee=l.length-Y.length,ie=Y.filter(Ee=>Ee.status==="Draft").length,Me=Y.filter(Ee=>!!Ee.workflowRunId).length;r.textContent=`\u6279\u91CF\u7F16\u8F91\u5DE5\u5355\uFF08\u5DF2\u9009 ${l.length} \u6761\uFF09`;let ke=l.slice(0,12).map(Ee=>`#${Ee.id}`).join("\u3001");o.textContent=`${ke}${l.length>12?` \u7B49\u5171 ${l.length} \u6761`:""} \xB7 \u672A\u6539\u52A8\u7684\u5B57\u6BB5\u5C06\u5728\u5404\u5DE5\u5355\u5185\u7EF4\u6301\u539F\u6837`;let Ce=[];ee>0&&Ce.push(`\u5305\u542B ${ee} \u6761\u5DF2\u7EC8\u7ED3\u5DE5\u5355\uFF0C\u63D0\u4EA4\u65F6\u5C06\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4EC5\u66F4\u65B0\u5176\u4F59 ${Y.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u3002`),Me>0&&Ce.push(`\u5176\u4E2D ${Me} \u6761\u5DE5\u5355\u5DF2\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\uFF0C\u6267\u884C\u6A21\u5F0F\u4E0E\u5DE5\u4F5C\u6D41\u5F15\u7528\u4E0D\u53EF\u66F4\u6539\u3002`),Ce.length>0?(i.textContent=`\u63D0\u793A\uFF1A${Ce.join(" ")}`,i.classList.remove("hidden")):i.classList.add("hidden"),d.reset(),c.value="";let Ne=[...new Set(Y.map(Ee=>Ee.priority))];Ne.length===1?m.textContent=`\u5F53\u524D\u4E00\u81F4\uFF1AP${Ne[0]}\uFF08\u7559\u7A7A\u4FDD\u6301\u539F\u6837\uFF09`:Ne.length>1?m.textContent=`\u5F53\u524D\u6DF7\u5408\uFF1AP${Math.min(...Ne)} ~ P${Math.max(...Ne)}\uFF08\u7559\u7A7A\u4FDD\u6301\u5404\u81EA\u539F\u6837\uFF09`:m.textContent="\u7559\u7A7A\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837",u.value="",$.innerHTML='<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',$.value="",R.checked=!1,J=[],S.value="",_.value="",b.innerHTML=(V.adapters||[]).map(Ee=>`<option value="${s(Ee.name)}">${s(Ee.displayName||Ee.name)} (${Ee.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),b.value=Xe(V);let Ue=[...new Set(["default",...V.config?.verifyPresets||[],"skip"])];U.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>',...Ue.map(Ee=>`<option value="${s(Ee)}">${Ee==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":Ee==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(Ee)}</option>`)].join(""),U.value="";let kt=new Set(l.map(Ee=>Ee.id)),ft=(V.snapshot?.tasks||[]).filter(Ee=>!Ee.isArchived&&!kt.has(Ee.id)&&Ee.status!=="Cancelled");q.innerHTML=['<option value="">\u2014 \u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837 \u2014</option>','<option value="__clear__">\u8BBE\u4E3A\u9876\u5C42\u5DE5\u5355\uFF08\u6E05\u7A7A\u6240\u5C5E\u7236\u5DE5\u5355\uFF09</option>',...ft.map(Ee=>`<option value="${Ee.id}">#${Ee.id} [${s(st[Ee.status]||Ee.status)}] ${s(Ee.title)}</option>`)].join(""),q.value="",L.value="",C.classList.add("hidden"),ie>0?(W.classList.remove("hidden"),F.checked=!1,j.textContent=`\u540C\u65F6\u53D1\u5E03\u5176\u4E2D ${ie} \u6761\u8349\u7A3F\u5DE5\u5355\u8FDB\u5165\u8C03\u5EA6`):(W.classList.add("hidden"),F.checked=!1),pe(),ge(""),ue(),Le("batchEditModal")},G=()=>{O?.destroy(),O=null,l=[],Pe("batchEditModal")};return We({id:"batchEditModal",onClose:G}),document.getElementById("closeBatchEditModalBtn").onclick=G,document.getElementById("cancelBatchEditBtn").onclick=G,d.addEventListener("submit",V=>{V.preventDefault(),(async()=>{try{let{payload:z,labels:Y}=oe();if(z.taskIds.length===0){h("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u672A\u7EC8\u7ED3\u5DE5\u5355");return}if(Y.length===0){h("\u8BF7\u81F3\u5C11\u4FEE\u6539\u4E00\u4E2A\u5B57\u6BB5\u540E\u518D\u4FDD\u5B58");return}if(p==="custom"){let ie=!!O?.isCustomValue(),Me=!!O?.shouldSaveCustom();ie&&Me&&z.adapterName&&z.model&&await e.saveModel(z.adapterName,z.model,z.model,"\u6279\u91CF\u7F16\u8F91\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B")}P.disabled=!0,P.textContent="\u6B63\u5728\u5E94\u7528...";let ee=await e.batchUpdateTasks(z);if(ee.failedTasks&&ee.failedTasks.length>0){let ie=ee.failedTasks[0];h(`${ee.message}\uFF08\u4F8B\u5982 #${ie.taskId}\uFF1A${ie.error}\uFF09`)}else h(ee.message||`\u5DF2\u6279\u91CF\u66F4\u65B0 ${ee.updatedCount} \u6761\u5DE5\u5355`);G(),await t(ee.updatedCount>0)}catch(z){h(`\u6279\u91CF\u4FEE\u6539\u5931\u8D25\uFF1A${z.message}`)}finally{P.disabled=!1,P.textContent="\u5E94\u7528\u6279\u91CF\u4FEE\u6539"}})()}),{open:K,refresh:V=>{M=V,a.classList.contains("hidden")||(O?.setState({boardState:V}),pe())},close:G}}function _s(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function zs(e,t){if(e.length<=1)return{nodes:e.map(b=>({task:b,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(b.dependencyIds||[]).filter(I=>I!==b.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(b=>b.id)),a=new Map(e.map(b=>[b.id,b])),r=new Map,o=new Map,i=new Map,d=new Map,c=new Map;for(let b of e)r.set(b.id,[]),o.set(b.id,[]),i.set(b.id,[]),d.set(b.id,0),c.set(b.id,[]);let m=new Map,u=(b,I)=>{let w=m.get(b);if(w)return w;if(I.has(b))return new Set;I.add(b);let L=new Set,C=t?.get(b);if(C)for(let T of C.dependencyIds||[])if(n.has(T))L.add(T);else for(let W of u(T,I))L.add(W);return I.delete(b),m.set(b,L),L},y=!1;for(let b of e){let I=new Set,w=r.get(b.id),L=o.get(b.id),C=i.get(b.id);for(let T of b.dependencyIds||[])if(T!==b.id){if(n.has(T))w.includes(T)||w.push(T),I.add(T);else if(C.includes(T)||C.push(T),t){let W=u(T,new Set);for(let F of W)F!==b.id&&!w.includes(F)&&!L.includes(F)&&(L.push(F),I.add(F))}}for(let T of I)y=!0,c.get(T).push(b.id),d.set(b.id,(d.get(b.id)||0)+1)}let $=new Map,g=[];for(let b of e)$.set(b.id,0),(d.get(b.id)||0)===0&&g.push(b);let R=()=>{g.sort((b,I)=>($.get(b.id)||0)-($.get(I.id)||0)||_s(b,I))};R();let A=[];for(;g.length>0;){let b=g.shift();A.push(b.id);let I=$.get(b.id)||0,w=!1;for(let L of c.get(b.id)||[]){let C=Math.max($.get(L)||0,I+1);$.set(L,C);let T=(d.get(L)||0)-1;d.set(L,T),T===0&&(g.push(a.get(L)),w=!0)}w&&R()}let S=new Set(A),_=A.reduce((b,I)=>Math.max(b,$.get(I)||0),0),U=e.filter(b=>!S.has(b.id)),q=U.length>0;q&&U.sort((b,I)=>(d.get(b.id)||0)-(d.get(I.id)||0)||_s(b,I));let Z=[];for(let b of A)Z.push({task:a.get(b),waveIndex:$.get(b)||0,inSiblingDeps:r.get(b)||[],indirectSiblingDeps:o.get(b)||[],externalDeps:i.get(b)||[],inCycle:!1});let Q=A.length>0?_+1:0;for(let b of U)Z.push({task:b,waveIndex:Q,inSiblingDeps:r.get(b.id)||[],indirectSiblingDeps:o.get(b.id)||[],externalDeps:i.get(b.id)||[],inCycle:!0});let f=Z.length>0?Math.max(...Z.map(b=>b.waveIndex))+1:0;return{nodes:Z,waveCount:f,hasInternalDeps:y,hasCycle:q}}var ko=25*1024*1024;function Mn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Qs(e){if(e.isImage)return"\u{1F5BC}";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"\u{1F4D5}":/\.(zip|7z|tar|gz|rar)$/.test(t)?"\u{1F5DC}":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"\u{1F4C4}":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"\u{1F9FE}":/\.(mp3|wav|ogg|flac)$/.test(t)?"\u{1F3B5}":/\.(mp4|webm|mov)$/.test(t)?"\u{1F3AC}":"\u{1F4CE}"}function Ks(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=wo(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${r}`,{type:e.type||"application/octet-stream"})}function wo(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function dn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let r=a.getAsFile();r&&r.size>0&&t.push(Ks(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Ks(a))}return t}function $o(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function xn(e,t,n){let a=[],r=n?.maxCount??50,o=n?.currentCount??0;for(let i of e){if(o>=r){h(`\u6700\u591A\u53EF\u9644\u5E26 ${r} \u4E2A\u9644\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u8D85\u51FA\u90E8\u5206`,{isError:!0});break}if(i.size<=0){h(`\u5DF2\u8DF3\u8FC7\u7A7A\u6587\u4EF6\uFF1A${i.name}`,{isError:!0});continue}if(i.size>ko){h(`\u6587\u4EF6 ${i.name} \u8D85\u8FC7 25 MB \u4E0A\u9650`,{isError:!0});continue}let d=await t.uploadAttachment(i,{taskId:n?.taskId});a.push(d),o++}return a}function ys(e,t,n){if(!e||e.length===0)return"";let a=e.filter(m=>m.isImage),r=e.filter(m=>!m.isImage),o=!!n?.canDelete,i=n?.compact?"att-gallery-compact":"",d=a.length>0?`
      <div class="att-image-grid ${i}">
        ${a.map(m=>{let u=t.getCachedAttachmentPreviewUrl(m),y=u?`src="${s(u)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(m.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(m.id)}" title="\u70B9\u51FB\u653E\u5927\u9884\u89C8 ${s(m.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(m.id)}" ${y} alt="${s(m.fileName)}" loading="lazy" />
                ${u?"":'<span class="att-img-loading">\u52A0\u8F7D\u4E2D...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(m.fileName)} (${Mn(m.sizeBytes)})">${s(m.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(m.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\uFF08\u4F9B AI \u4F1A\u8BDD\u8BFB\u53D6\uFF09">\u{1F4CB}</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(m.id)}" title="\u4E0B\u8F7D\u539F\u56FE">\u2B07</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(m.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",c=r.length>0?`
      <div class="att-file-list">
        ${r.map(m=>`
          <div class="att-file-row" data-att-id="${s(m.id)}">
            <span class="att-file-icon">${Qs(m)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(m.fileName)}">${s(m.fileName)}</span>
              <span class="att-size">${Mn(m.sizeBytes)} \xB7 ${s(m.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(m.id)}" title="\u590D\u5236\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84">\u590D\u5236\u8DEF\u5F84</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(m.id)}" title="\u4E0B\u8F7D\u6587\u4EF6">\u4E0B\u8F7D</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(m.id)}" title="\u79FB\u9664\u9644\u4EF6">\u2715</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${c}</div>`}function Vn(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Qs(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${Mn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${r}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${Mn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="\u79FB\u9664">\u2715</button>
      </div>
    `}).join("")}function To(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let o=r.dataset.attImgId;if(!o)return;let i=a.get(o);if(!i||!i.isImage)return;let d=n.getCachedAttachmentPreviewUrl(i);if(d){r.getAttribute("src")!==d&&(r.src=d),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(i).then(c=>{r.src=c,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let c=r.parentElement?.querySelector(".att-img-loading");c&&(c.textContent="\u9884\u89C8\u5931\u8D25")}))})}function cn(e,t,n,a){let r=new Map(t.map(o=>[o.id,o]));To(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let d=r.get(o.dataset.attPreview||"");d&&(d.isImage?In(d,n):n.downloadAttachment(d).catch(c=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let d=r.get(o.dataset.attCopyPath||"");d&&dt(d.storagePath,"\u5DF2\u590D\u5236\u9644\u4EF6\u672C\u5730\u8DEF\u5F84")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let d=r.get(o.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(c=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${c.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let d=r.get(o.dataset.attDelete||"");d&&Promise.resolve(a.onDelete(d)).catch(c=>h(`\u5220\u9664\u5931\u8D25\uFF1A${c.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let d=r.get(o.dataset.attRemovePending||"");d&&Promise.resolve(a.onRemovePending(d)).catch(c=>h(`\u79FB\u9664\u5931\u8D25\uFF1A${c.message}`))}})}var Gs=!1;function In(e,t,n){let a=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),i=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),c=document.getElementById("lightboxDownloadBtn"),m=document.getElementById("closeLightboxBtn");if(!a||!r||!o||!i)return;o.textContent=`${e.fileName} (${Mn(e.sizeBytes)})`,i.textContent=e.storagePath,r.alt=e.fileName;let u=n||t.getCachedAttachmentPreviewUrl(e);u?r.src=u:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then($=>{r.src=$}).catch($=>{h(`\u52A0\u8F7D\u56FE\u7247\u9884\u89C8\u5931\u8D25\uFF1A${$.message}`)}));let y=()=>{Pe("imageLightbox")};Gs||(Gs=!0,We({id:"imageLightbox",onClose:y})),m&&(m.onclick=y),d&&(d.onclick=()=>dt(e.storagePath,"\u5DF2\u590D\u5236\u56FE\u7247\u672C\u5730\u8DEF\u5F84")),c&&(c.onclick=()=>{t.downloadAttachment(e).catch($=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${$.message}`))}),Le("imageLightbox")}function jt(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let r=$o(a.dataTransfer);r.length>0&&t(r)}}function _n(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,r=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?a++:r++;let o=e.length-n,i=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:r,failedCount:a,completionPercent:i}}function zn(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,o=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",i=[`\u5B50\u5355\u5B8C\u6210\u7387 ${e.completedCount}/${e.effectiveTotalCount}\uFF08${n}%\uFF09`];e.activeCount>0&&i.push(`\u8FDB\u884C\u4E2D/\u5F85\u6267\u884C ${e.activeCount}`),e.failedCount>0&&i.push(`\u9700\u4ECB\u5165 ${e.failedCount}`),e.cancelledCount>0&&i.push(`\u5DF2\u64A4\u9500 ${e.cancelledCount}`);let d=i.join(" \xB7 "),c=r?`<span class="subtask-progress-fail">\xB7 ${e.failedCount}\u5931\u8D25</span>`:"",m=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(d)}">
        <span class="subtask-progress-label">\u5B50\u5355</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(m)} (${n}%)</span>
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
        <span>\u5B50\u5355 ${s(m)} ${c}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Js(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Ys(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Zs(e){return e.kind==="MergeVerify"?"\u{1F500} \u5408\u5E76\u9A8C\u8BC1":e.kind==="Filtered"?"\u{1F9EA} \u5B9A\u5411\u6D4B\u8BD5":"\u{1F9EA} \u6258\u7BA1\u6D4B\u8BD5"}function Xs(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/n*100,o=1/n*100,d=t.find(m=>m.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let m=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),u=Math.min(.95,Math.max(.08,m/d));return{pct:Math.min(97,Math.max(5,Math.round(r+o*u))),basePct:r,spanPct:o,currentStepEstMs:d}}let c=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(c/n*100))),basePct:r,spanPct:o,currentStepEstMs:d}}function Pn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return at(Math.max(0,(a-n)/1e3))}function So(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"\u2713":t.status==="Running"?"\u25CF":t.status==="Failed"?"\u2715":"\u25CB",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}\u6838`:"",o=t.actualDurationMs?` ${ze(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ze(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(r)}${s(o)}</span>`}).join("")}
    </div>
  `}function Kn(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(u,y)=>`<span class="merge-stage-seg ${y+1<r?"is-done":y+1===r?"is-active":""}"></span>`).join(""),i=Pn(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ze(e.estimatedRemainingMs)}`:"",c=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">\u26A1 \u547D\u4E2D\u5DF2\u9A8C\u8BC1\u7ED3\u679C ${s(e.reusedVerifiedRunId)}\uFF0C\u8DF3\u8FC7\u91CD\u8DD1</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",m=n&&n.status==="Running"?En(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>\u{1F500} <strong>\u6B63\u5728\u5408\u5165 \xB7 ${s(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(d)}">${s(i)}${s(d)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${c}
      </div>
      ${m}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">\u{1F512} \u7B49\u5F85\u51B2\u7A81\u5355\u89E3\u9501</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"\u5373\u5C06\u8F6E\u5230":`\u9884\u8BA1\u7B49 ~${ze(t.estimatedWaitMs)}`:"\u6392\u961F\u7B49\u5F85\u5408\u5165";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>\u23F3 \u5408\u5E76\u6392\u961F <strong>\u7B2C ${t.queuePosition} \u4F4D</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function En(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Zs(e);if(e.status==="Running"){let o=Xs(e),i=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,i)),c=i>0?`${d}/${i}`:"\u6267\u884C\u4E2D",u=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`\u9884\u8BBE ${e.verifyPreset}`,y=e.startedAtUtc||"",$=e.estimatedTotalMs||0,g=Pn(y),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ze(e.estimatedRemainingMs)}`:"",A=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${r} ${c}
\u5F53\u524D\u547D\u4EE4\uFF1A${e.currentStepCommand||u}`)}">
        <div class="test-progress-head">
          <span>${s(r)} \xB7 <strong>${s(u)}</strong> (${s(c)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(y)}"
            data-live-est-ms="${$>0?$:""}">${s(g)}${s(R)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${A}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||y)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?So(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`\u7B2C ${e.queuePosition} \u4F4D`:"\u6392\u961F\u4E2D",i=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"\u5373\u5C06\u5F00\u8DD1":`\u9884\u8BA1\u7B49 ~${ze(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"\u5408\u5E76\u9AD8\u4F18\u63D2\u961F":`\u9884\u8BBE ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${r}\u6392\u961F ${o}`)}">
        <div class="test-progress-head">
          <span>\u23F3 ${s(r)}\u6392\u961F <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(i)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" \xB7 \u5408\u5E76\u53EF\u590D\u7528":"",i=Pn(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5DF2\u901A\u8FC7")}">
        <div class="test-progress-head">
          <span>\u2713 ${s(r)}\u901A\u8FC7${s(o)}</span>
          <span class="test-progress-meta">${i?s(i):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"\u6258\u7BA1\u6D4B\u8BD5\u5931\u8D25")}">
        <div class="test-progress-head">
          <span>\u2715 ${s(r)}\u5931\u8D25</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function ea(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(d,c)=>`<span class="merge-stage-seg ${c+1<a?"is-done":c+1===a?"is-active":""}"></span>`).join(""),o=Pn(e.startedAtUtc),i=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` \xB7 \u7EA6\u5269 ${ze(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>\u{1F500} \u5B9E\u65F6\u5408\u5E76\u8FDB\u5EA6\uFF08\u9636\u6BB5 ${a}/${n}\uFF09</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(i)}">${s(o)}${s(i)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${s(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">\u26A1 \u590D\u7528\u6D4B\u8BD5 ${s(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`\u9884\u8BA1\u7B49\u5F85 ~${ze(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">\u26A1 \u8BE5\u5DE5\u5355\u5DF2\u6709\u901A\u8FC7\u7684\u6258\u7BA1\u6D4B\u8BD5\u8BB0\u5F55\uFF0C\u53D8\u57FA\u65E0\u51B2\u7A81\u65F6\u53EF\u76F4\u63A5\u8DF3\u8FC7\u91CD\u8DD1\u9A8C\u8BC1</div>':""}
      </div>
    </div>
  `}function ta(e){if(!e)return"";let t=Zs(e),n=Xs(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,o=Pn(e.startedAtUtc,e.completedAtUtc),i=e.status==="Running"?"\u6267\u884C\u4E2D":e.status==="Queued"?`\u6392\u961F\u7B2C ${e.queuePosition||1} \u4F4D`:e.status==="Yielded"?"\u5DF2\u8BA9\u8DEF\u91CD\u6392":e.status==="Succeeded"?"\u5DF2\u901A\u8FC7":e.status==="Failed"?"\u672A\u901A\u8FC7":"\u5DF2\u53D6\u6D88",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",c=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,m=c?`
      <div class="test-step-list">
        ${c.map(y=>{let $=y.status==="Succeeded"?"is-pass":y.status==="Running"?"is-run":y.status==="Failed"?"is-fail":"is-pending",g=y.status==="Succeeded"?"\u2713":y.status==="Running"?"\u27F3":y.status==="Failed"?"\u2715":"\u25CB",R="";if(y.actualDurationMs)R=`${(y.actualDurationMs/1e3).toFixed(1)}s${y.exitCode!==null&&y.exitCode!==void 0&&y.exitCode!==0?` \xB7 exit=${y.exitCode}`:""}`;else if(y.status==="Running"){let A=y.estimatedDurationMs?` / \u9884\u8BA1 ~${ze(y.estimatedDurationMs)}`:"";R=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(A)}">\u8FDB\u884C\u4E2D${s(A)}</span>`}else y.estimatedDurationMs?R=`\u9884\u8BA1 ~${ze(y.estimatedDurationMs)}`:R=y.status==="Skipped"?"\u5DF2\u8DF3\u8FC7":"\u5F85\u6267\u884C";return`
            <div class="test-step-item ${$}" title="${s(y.command)}">
              <span>${g} [${y.index}] <strong>${s(y.shortLabel)}</strong> <span class="text-faint mono">${s(y.command)}</span></span>
              <span class="test-progress-meta">${R}</span>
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
      `:"",u=e.status==="Running"&&e.estimatedRemainingMs?` \xB7 \u7EA6\u5269 ${ze(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` \xB7 \u9884\u8BA1\u7B49\u5F85 ~${ze(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}\u8FDB\u5EA6\uFF08${s(i)}\uFF09</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` \xB7 ${s(o)}`:""}${s(u)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>\u9884\u8BBE\uFF1A<strong>${s(e.verifyPreset)}</strong>${e.filter?` \xB7 Filter\uFF1A<code>${s(e.filter)}</code>`:""}${a>0?` \xB7 \u6B65\u9AA4 ${r}/${a}`:""}</span>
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
        ${m}
      </div>
    </div>
  `}var Vt=null,Gn=new Map,Cn=new Set,un=new Map,Ht=0,$t=new Map,An=new Map,Qn=new Map,Wt=new Map,Dt=new Map,Rt=new Set,Bn=new Map,Jn=new Map;function Qt(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Ln(e){let t=`${e}:`;for(let a of[...Wt.keys()])(a===e||a.startsWith(t))&&Wt.delete(a);for(let a of[...Dt.keys()])(a===e||a.startsWith(t))&&Dt.delete(a);let n=$t.get(e);n&&n.pendingApproval&&$t.set(e,{...n,pendingApproval:null})}function sa(){Vt=null,Ht=0}function aa(){Gn.clear(),Cn.clear(),un.clear(),$t.clear(),An.clear(),Qn.clear(),Wt.clear(),Dt.clear(),Bn.clear(),Jn.clear()}function oa(){if(Vt===null)return!1;if(Ht>0)return!0;let e=un.get(Vt);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function ra(e,t,n,a){if(!e?.detail?.task)throw new Error("\u5DE5\u5355\u8BE6\u60C5\u6570\u636E\u4E0D\u5B8C\u6574");let{detail:r,sessionOpenHint:o}=e,i=r.task,d=document.getElementById("detailBody"),c=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",m=document.getElementById("detailId");m.textContent=`#${i.id}`,m.className=`task-key task-key-lg ${i.status==="Failed"?"task-key-err":i.status==="PlanReady"||c?"task-key-warn":""}`,m.onclick=()=>dt(`#${i.id}`,"\u5DF2\u590D\u5236\u5DE5\u5355\u7F16\u53F7");let u=document.getElementById("detailStatus");u.textContent=Un(i.status,i.waitKind),u.className=`status-badge st-${i.status}`,document.getElementById("detailTitle").textContent=i.title;let y=Vt===i.id&&!!d.querySelector("#detailSlotTop");if(!y){Vt=i.id,d.innerHTML=`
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
    `;let S=Gn.get(i.id);if(S){let _=document.getElementById("commitInspectArea");if(_)try{_.innerHTML=ia(S)}catch{Gn.delete(i.id)}}try{Io(i.id,t,n)}catch(_){throw Vt=null,_}}let $=d.scrollTop,g=document.getElementById("detailMsgList"),R=g.scrollTop;try{bs(e,t,n,a,o)}catch(S){throw y||(Vt=null),S}d.scrollTop=$,g.scrollTop=R,document.getElementById("detailDrawer").classList.contains("hidden")&&Le("detailDrawer")}function bs(e,t,n,a,r){let{detail:o,liveSessionState:i,waiterConnected:d,collabWaiterConnected:c,mergeWaiterConnected:m,pendingMergeRetry:u,isStaleSession:y,sessionActivity:$}=e,g=o.task,R=Array.isArray(o.subtasks)?o.subtasks:[],A=Array.isArray(o.prerequisites)?o.prerequisites:[],S=Array.isArray(o.dependents)?o.dependents:[],_=Array.isArray(o.events)?o.events:[],U=Array.isArray(o.messages)?o.messages:[],q=Array.isArray(o.tags)?o.tags:[],Z=Array.isArray(o.stageSpans)?o.stageSpans:[],Q=Array.isArray(o.attachments)?o.attachments:[],f=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],b=Array.isArray(a.schedules)?a.schedules:[],I=g.executionMode==="Workflow"||!!(g.workflowId||g.workflowRunId),w=g.status==="Waiting"&&g.waitKind==="WorkflowApproval",L=g.workflowRunId?$t.get(g.workflowRunId):void 0,C=Array.isArray(L?.executions)?L.executions:[],W=(C.find(E=>E.stepId===L?.run?.currentStepId)||C[C.length-1])?.stepKind,F=I&&(L?.run?.status==="WaitingVerify"||$?.kind==="WaitingTest"||W==="Verify"),j=I&&(w||F||L?.run?.status==="WaitingApproval"||W==="Deliver"||W==="Approval"||g.status==="Running"&&!g.sessionId),B=j?void 0:i,P=j?!1:y,M=j&&$&&($.kind==="SuspectedStale"||$.kind==="SessionNotFound")?void 0:$,l=[];if(["Done","Cancelled"].includes(g.status)||l.push('<button type="button" class="btn btn-sm" id="actEdit">\u7F16\u8F91\u5DE5\u5355</button>'),g.status==="Draft"&&l.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">\u53D1\u5E03\u5DE5\u5355</button>'),g.status==="Queued"){let E=A.filter(He=>He.status!=="Done"&&He.status!=="Cancelled"),ve=E.length>0,Te=ve?`\u524D\u7F6E\u4F9D\u8D56 ${E.map(He=>`#${He.taskId}`).join("\u3001")} \u5C1A\u672A\u5B8C\u6210`:"\u5FFD\u7565\u6682\u505C\u6D3E\u53D1\u5F00\u5173\uFF0C\u5728\u69FD\u4F4D\u4E0D\u6EE1\u65F6\u7ACB\u5373\u5F00\u59CB\u6267\u884C\u6B64\u5DE5\u5355";l.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ve?"disabled":""} title="${s(Te)}">\u25B6 \u7ACB\u5373\u5F00\u59CB\u6267\u884C</button>`)}g.status==="Waiting"&&!w&&l.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">\u26A1 \u5F3A\u5236\u5524\u9192\u4F1A\u8BDD</button>'),!I&&g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&l.push('<button type="button" class="btn btn-sm" id="actSwitchNew">\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8</button>'),!I&&g.status==="PlanReady"&&l.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">\u2713 \u6279\u51C6\u65B9\u6848\u5E76\u5F00\u5E72</button>'),!I&&g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&l.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"\u624B\u52A8\u9001\u5165\u5408\u5E76\u961F\u5217":"\u624B\u52A8\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8"}</button>`),!I&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&l.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">\u6807\u8BB0\u5DF2\u5B8C\u6210</button>');let p=!j&&g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,k=B==="NotFound";if(!j&&g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(P||p||k)&&l.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">\u21BB \u91CD\u7F6E\u56DE\u6392\u961F</button>'),g.status==="Failed"||g.status==="Cancelled")if(I&&g.workflowRunId){let E=Jn.get(g.id)||"ResumeFailedStep";l.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="\u9009\u62E9\u5DE5\u4F5C\u6D41\u91CD\u8BD5\u6A21\u5F0F">
            <option value="ResumeFailedStep" ${E==="ResumeFailedStep"?"selected":""}>\u65AD\u70B9\u7EED\u8DD1\u5931\u8D25\u6B65\u9AA4 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${E==="RestartWorkflow"?"selected":""}>\u4ECE\u5934\u91CD\u8DD1\u6574\u6761\u5DE5\u4F5C\u6D41 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u8BD5\u5DE5\u4F5C\u6D41</button>
        </span>
      `)}else l.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">\u21BB \u91CD\u65B0\u6FC0\u6D3B</button>');I&&!["Done","Cancelled"].includes(g.status)&&l.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="\u4E2D\u6B62\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u8BE5\u5DE5\u5355\uFF08\u4FDD\u7559\u73B0\u573A\u4E0E\u65E5\u5FD7\uFF09">\u26D4 \u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41</button>'),l.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u6B64\u5DE5\u5355\u7684\u6587\u4EF6\u7A7A\u95F4\u76EE\u5F55">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>'),l.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ \u6D3E\u53D1\u5B50\u5355</button>');let O=R.length>0;g.isArchived?(l.push('<button type="button" class="btn btn-sm" id="actUnarchive">\u{1F4E4} \u53D6\u6D88\u5F52\u6863</button>'),O&&l.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">\u{1F4E4} \u6062\u590D\u542B\u5B50\u5355(${R.length})</button>`)):(l.push('<button type="button" class="btn btn-sm" id="actArchive">\u{1F4E6} \u5F52\u6863</button>'),O&&l.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">\u{1F4E6} \u5F52\u6863\u542B\u5B50\u5355(${R.length})</button>`));let N=[];g.isArchived&&N.push(`<div class="banner banner-warn">\u{1F4E6} \u8BE5\u5DE5\u5355\u5DF2\u4E8E ${je(g.archivedAtUtc)} \u5F52\u6863\uFF08\u5DF2\u6536\u7EB3\u5230\u5F52\u6863\u7BB1\uFF0C\u53EF\u968F\u65F6\u70B9\u51FB\u4E0A\u65B9\u201C\u53D6\u6D88\u5F52\u6863\u201D\u6062\u590D\uFF09\u3002</div>`),u&&N.push('<div class="banner banner-warn">\u23F3 \u5408\u5E76/\u53D8\u57FA\u9A8C\u8BC1\u5931\u8D25\uFF0C\u4FEE\u590D\u6307\u4EE4\u5DF2\u6295\u9012\u56DE\u539F\u4F1A\u8BDD\u7B49\u5F85\u63A5\u53D6\u3002</div>');let J=b.filter(E=>E.hasOverlapWarning&&E.lastTaskId===g.id);for(let E of J)N.push(`<div class="banner banner-err">\u26A0 ${s(E.overlapWarningMessage||`\u8BE5\u5DE5\u5355\u5C1A\u672A\u5B8C\u6210\uFF0C\u5DF2\u963B\u585E\u5B9A\u65F6\u4EFB\u52A1\u300C${E.name}\u300D\u521B\u5EFA\u65B0\u5DE5\u5355\u3002`)}</div>`);p?N.push('<div class="banner banner-err">\u26A0 \u8BE5\u5DE5\u5355\u5904\u4E8E\u6267\u884C\u4E2D\u4F46\u672A\u7ED1\u5B9A\u6709\u6548\u4F1A\u8BDD\uFF08\u53EF\u80FD\u56E0\u670D\u52A1\u91CD\u542F\u6216\u6D3E\u53D1\u4E2D\u65AD\u5BFC\u81F4\uFF09\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u6216\u7B49\u5F85\u81EA\u52A8\u5DE1\u68C0\u6062\u590D\u3002</div>'):k?N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5728\u8FDC\u7AEF\u5DF2\u4E0D\u5B58\u5728\uFF0C\u53EF\u70B9\u51FB\u4E0A\u65B9\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u91CD\u65B0\u62C9\u8D77\u4F1A\u8BDD\uFF08\u539F\u4F1A\u8BDD\u8BB0\u5F55\u5C06\u4FDD\u7559\u4F9B\u5F52\u6863\uFF09\u3002</div>'):P&&N.push('<div class="banner banner-err">\u26A0 \u68C0\u6D4B\u5230\u8BE5\u5DE5\u5355\u5173\u8054\u4F1A\u8BDD\u5DF2\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4\u6216\u5FD8\u8BB0\u63D0\u4EA4\u4EA4\u4ED8\uFF0C\u8BF7\u6253\u5F00\u4F1A\u8BDD\u67E5\u770B\u6216\u70B9\u51FB\u201C\u21BB \u91CD\u7F6E\u56DE\u6392\u961F\u201D\u3002</div>'),o.unreadMessageCount>0&&!c&&N.push(`<div class="banner banner-warn">\u2709 \u5F53\u524D\u6709 ${o.unreadMessageCount} \u6761\u672A\u8BFB\u4FE1\u7BB1\u6D88\u606F\uFF08\u5C06\u5728\u76EE\u6807\u4F1A\u8BDD\u8C03\u7528\u770B\u677F\u5DE5\u5177\u6216\u4EA4\u5377\u524D\u9001\u8FBE\uFF09\u3002</div>`);let re=a.activeMerge&&a.activeMerge.taskId===g.id?a.activeMerge:null,me=g.status==="MergeQueued"||re?ea(re,a.mergeQueueEntry):"",ge=ta(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${l.join("")}</div>
    ${N.join("")}
    ${me}
    ${ge}
  `,Yn(e,t,n,a,r);let Ie=q.length?q.map(E=>`<span class="tag tag-custom" style="border-color:${s(E.color)};color:${s(E.color)};">${s(E.name)}</span>`).join(" "):'<span class="text-muted">\u672A\u6253\u6807\u7B7E</span>',te=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">\u2191 #${o.parentTask.id} [${s(st[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">\u9876\u5C42\u5DE5\u5355</span>',pe=g.status==="Waiting"?w?`
          <div class="kv-k">\u5BA1\u6279\u7B49\u5F85</div>
          <div>
            <strong>\u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</strong>\uFF08<code>${s(g.waitReason||"WorkflowApproval")}</code>\uFF09
          </div>
        `:`
          <div class="kv-k">\u534F\u4F5C\u7B49\u5F85</div>
          <div>
            \u76EE\u6807\uFF1A${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(E=>`#${E}`).join(", "):"\u7B49\u5F85\u4FE1\u7BB1\u6D88\u606F"}\uFF08${s(g.waitMode||"All")}\uFF09<br/>
            \u5012\u8BA1\u65F6\uFF1A<strong>${s(jn(g.waitTimeoutAtUtc))}</strong>\uFF08\u76D1\u542C\uFF1A${c?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09
            ${g.waitReason?`<br/>\u539F\u56E0\uFF1A${s(g.waitReason)}`:""}
          </div>
        `:"",se=g.scheduledTaskId?b.find(E=>E.id===g.scheduledTaskId):null,ce=g.scheduledTaskId?`
      <div class="kv-k">\u6765\u6E90\u5B9A\u65F6</div>
      <div>
        <span class="tag tag-schedule">\u23F1 ${s(se?`${se.name} (#${se.id})`:`\u5B9A\u65F6\u4EFB\u52A1 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">\u95EE\u9898\u7C7B\u578B\uFF1A${s(g.scheduledIssueKey)}</span>`:""}
        ${Bo(se)}
      </div>
    `:"",oe=g.status==="MergeQueued"?`<div class="kv-k">\u5408\u5165\u56DE\u544A</div><div>${m?'<span class="tag tag-hash">\u539F\u4F1A\u8BDD\u5728\u7EBF\u7B49\u5F85\u5408\u5165\u7ED3\u679C</span>':'<span class="text-muted">\u5408\u5E76\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u539F\u4F1A\u8BDD\u72B6\u6001</span>'}</div>`:"",ue=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),K=ue.length>1?`<div class="text-muted" style="margin-top:4px;">\u5171\u5173\u8054 ${ue.length} \u4E2A\u4F1A\u8BDD\uFF08\u5F52\u6863\u65F6\u5C06\u4E00\u5E76\u5F52\u6863\uFF09\uFF1A${ue.map(E=>`<code>${s(E)}</code>`).join("\u3001")}</div>`:"",G=xo(Z),x=o.storageDirPath||"",V=["Done","Cancelled"].includes(g.status),z=!V&&!g.isArchived,Y=g.walkthroughDocPath?f.find(E=>E.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):f.find(E=>E.role==="walkthrough"),ee=g.planDocPath?f.find(E=>E.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):f.find(E=>E.role==="plan"),ie=o.governance,Me=R.some(E=>E.status!=="Cancelled"),ke=ie?.parentAuditRoundCount??0,Ce=ie?.latestParentAuditVerdict==="Passed"&&!ie?.parentAuditStale,Ne=ie?.latestParentAuditReportPath||null,kt=Me&&!!(ie?.requireParentAuditRound||ke>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ce?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ce?`\u2705 \u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FBE\u6210\u5171\u8BC6\uFF08\u7B2C ${ke} \u8F6E\uFF09`:ke>0?ie?.parentAuditStale?`\u26A0\uFE0F \u7B2C ${ke} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u5DF2\u8FC7\u671F\uFF08\u51FA\u73B0\u65B0\u6539\u52A8\uFF0C\u987B\u6D3E\u65B0\u72EC\u7ACB\u5B50\u4EE3\u7406\u91CD\u5BA1\uFF09`:`\u{1F504} \u7B2C ${ke} \u8F6E\u72EC\u7ACB\u5BA1\u8BA1\u672A\u8FBE\u6210\u5171\u8BC6\uFF08${s(ie?.latestParentAuditVerdict||"Pending")}\uFF0C\u5F85\u4FEE\u6B63\u5E76\u91CD\u5BA1\uFF09`:"\u{1F6E1}\uFE0F \u6536\u5C3E\u524D\u9700\u5B8C\u6210\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u8BA1\u8F6E\u6B21\uFF08\u8FBE\u6210\u5171\u8BC6\u524D\u7981\u6B62\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ie?.latestParentAuditorId?`\u6700\u65B0\u5BA1\u67E5\uFF1A${s(ie.latestParentAuditorId)}${Ne?` \xB7 ${s(Ne)}`:""}`:"\u987B\u6D3E\u9063\u72EC\u7ACB\u5B50\u4EE3\u7406\u5BA1\u67E5\u5B8C\u6574\u6539\u52A8\u5E76\u6E05\u7406\u6280\u672F\u503A\u4E0E\u4E0D\u5E72\u51C0\u7684\u7A0B\u5E8F\u8FB9\u754C\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${Ne?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">\u{1F4D6} \u9605\u8BFB\u5BA1\u8BA1\u62A5\u544A</button>':""}
            ${!V&&!g.isArchived&&!Ce?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">\u{1F464} \u4EBA\u5DE5\u786E\u8BA4\u5BA1\u8BA1\u901A\u8FC7</button>':""}
          </div>
        </div>
      </div>
    `:"",ft=g.requireWalkthrough||Y?`
      <div class="section">
        <div class="wt-banner-card ${Y?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Y?"\u2705 Walkthrough \u6587\u6863\u5DF2\u63D0\u4EA4":"\u{1F4DD} \u672C\u5DE5\u5355\u8981\u6C42\u63D0\u4EA4 Walkthrough \u6587\u6863\uFF08\u672A\u586B\u5199\u4E0D\u5141\u8BB8\u5173\u95ED\uFF09"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Y?`${s(Y.relativePath)} \xB7 ${(Y.sizeBytes/1024).toFixed(1)} KB \xB7 \u66F4\u65B0\u4E8E ${s(je(Y.updatedAtUtc))}`:"\u5C1A\u672A\u5199\u5165 walkthrough.md\uFF0CAI \u6216\u4EBA\u5DE5\u9700\u5C06\u5176\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\u540E\u518D\u5173\u95ED\u3002"}
            </div>
          </div>
          <div class="action-bar">
            ${Y?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">\u{1F4D6} \u9605\u8BFB Walkthrough</button>':""}
            ${z?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Y?"\u270F \u7F16\u8F91":"\u270D \u7F16\u5199 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Ee=f.filter(E=>!E.isImage),Ot=Ee.length>0?`
      <div class="ws-file-list">
        ${Ee.map(E=>{let ve=E.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':E.role==="plan"?'<span class="tag tag-warn">\u65B9\u6848</span>':E.isMarkdown?'<span class="tag">MD</span>':E.isText?'<span class="tag">\u6587\u672C</span>':'<span class="tag">\u6587\u4EF6</span>',Te=E.sizeBytes<1024?`${E.sizeBytes} B`:`${(E.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(E.relativePath)}" data-ws-istext="${E.isText?"1":"0"}" title="${s(E.storagePath)}">
                ${ve}
                <span class="ws-file-path">${s(E.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Te}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${E.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(E.relativePath)}">\u{1F4D6} \u9605\u8BFB</button>`:""}
                ${E.isText&&z?`<button type="button" class="btn btn-xs" data-ws-edit="${s(E.relativePath)}">\u270F</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(E.relativePath)}" title="\u4E0B\u8F7D">\u2B07</button>
                ${z?`<button type="button" class="btn btn-xs" data-ws-delete="${s(E.relativePath)}" title="\u5220\u9664">\u{1F5D1}</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Ae=Q.filter(E=>E.isImage),De=f.filter(E=>E.isImage&&!Ae.some(ve=>ve.id===E.attachmentId)),nt=Q.filter(E=>!E.isImage&&!f.some(ve=>ve.attachmentId===E.id)),Ve=[...Ae,...nt],et=Ve.length>0?ys(Ve,t,{canDelete:z}):"",de=De.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${De.map(E=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(E.relativePath)}" title="${s(E.storagePath)}">
              <span class="tag">\u{1F5BC} \u56FE\u7247</span>
              <span class="ws-file-path">${s(E.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(E.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(E.relativePath)}">\u{1F50D} \u9884\u89C8</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(E.relativePath)}">\u2B07</button>
              ${z?`<button type="button" class="btn btn-xs" data-ws-delete="${s(E.relativePath)}">\u{1F5D1}</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",X=Math.max(f.length,Q.length),fe=X===0?`<div class="text-muted" style="font-size:12px;">${z?"\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u201C\u65B0\u5EFA\u6587\u6863\u201D\u6216\u62D6\u62FD\u56FE\u7247/\u6587\u4EF6\u5230\u6B64\u5904\uFF08\u6587\u6863\u5185\u53EF\u7528\u76F8\u5BF9\u8DEF\u5F84\u5F15\u7528\u56FE\u7247\uFF0C\u5F52\u6863\u540E\u4F9D\u7136\u53EF\u67E5\u770B\uFF09":"\u8BE5\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u5185\u6682\u65E0\u6587\u6863\u6216\u9644\u4EF6"}</div>`:"",Se=g.contextRefs||[],Oe=g.excludedScopes||[],_e=g.changedFiles||[],Be=o.parentContext,ye=!!Be?.sharedContextDocRelativePath||Se.length>0||Oe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>\u4E0A\u4E0B\u6587\u590D\u7528\u5305</h3>
          ${Be?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">\u{1F4D6} \u7236\u5355\u5E95\u7A3F\uFF08#${Be.parentTaskId}/${s(Be.sharedContextDocRelativePath)}\uFF09</button>`:""}
        </div>
        <div class="kv">
          ${Be?.sharedContextDocRelativePath?`<div class="kv-k">\u7EE7\u627F\u7236\u5355\u5E95\u7A3F</div><div class="mono">#${Be.parentTaskId} / ${s(Be.sharedContextDocRelativePath)}${Be.sharedContextTotalBytes?` <span class="text-muted">\uFF08${(Be.sharedContextTotalBytes/1024).toFixed(1)} KB${Be.sharedContextTruncated?"\uFF0C\u6D3E\u53D1\u65F6\u622A\u53D6\u524D\u6BB5":""}\uFF09</span>`:""}</div>`:""}
          ${Se.length>0?`<div class="kv-k">\u4EE3\u7801\u951A\u70B9\uFF08${Se.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Se.map(E=>s(E)).join(`
`)}</div>`:""}
          ${Oe.length>0?`<div class="kv-k">\u5DF2\u6392\u9664\u533A\u57DF</div><div class="tag-row">${Oe.map(E=>`<span class="tag">${s(E)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Re=_e.length>0?`<div class="kv-k">\u5B9E\u9645\u6539\u52A8\u6587\u4EF6\uFF08${_e.length}\uFF09</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${_e.map(E=>s(E)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${ft}
    ${kt}
    <div class="section">
      <h3>\u9700\u6C42\u63CF\u8FF0</h3>
      <div class="desc-box">${s(g.description||"\uFF08\u65E0\u8BE6\u7EC6\u63CF\u8FF0\uFF09")}</div>
    </div>
    ${ye}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4 \xB7 \u6587\u6863\u4E0E\u9644\u4EF6\uFF08${X}\uFF09</h3>
        <div class="action-bar">
          ${ee?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">\u{1F4D6} \u65B9\u6848\u6587\u6863</button>':""}
          ${z?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">\u270D \u65B0\u5EFA\u6587\u6863</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">\u{1F5BC} \u6DFB\u52A0\u56FE\u7247</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">\u{1F4CE} \u6DFB\u52A0\u6587\u4EF6</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">\u5F52\u6863/\u7EC8\u6001\u53EA\u8BFB\u4FDD\u7559</span>'}
        </div>
      </div>
      ${x?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(x)}">\u{1F4C1} ${s(x)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="\u5728\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00\u5DE5\u5355\u6587\u4EF6\u7A7A\u95F4">\u{1F4C2} \u6253\u5F00\u6587\u4EF6\u7A7A\u95F4</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">\u{1F4CB} \u590D\u5236\u76EE\u5F55</button>
          </div>
        </div>
      `:""}
      ${Ot}
      <div id="detailTaskAttGallery">${et}</div>
      ${de}
      ${fe}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>\u6267\u884C\u4E0E Git \u4FE1\u606F</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">\u{1F4CB} \u67E5\u8FD0\u884C\u65E5\u5FD7</button>
      </div>
      <div class="kv">
        <div class="kv-k">\u7C7B\u578B\u6807\u7B7E</div><div>${Ie}</div>
        <div class="kv-k">\u6240\u5C5E\u7236\u5355</div><div>${te}</div>
        ${ce}
        <div class="kv-k">\u6A21\u5F0F / \u4EA4\u4ED8</div><div>${g.executionMode==="PlanOnly"?"\u4EC5\u5236\u5B9A\u65B9\u6848":g.executionMode==="ExternalSession"?"\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD":g.executionMode==="Workflow"?`\u5DE5\u4F5C\u6D41\u7F16\u6392\uFF08${s(Bt(g.workflowId)||g.workflowId||"\u9ED8\u8BA4")}\uFF09`:"\u81EA\u52A8\u5F00\u53D1"} \xB7 ${g.autoMerge?"\u9A8C\u8BC1\u5408\u5165\u4E3B\u5E72":"\u4EC5\u5206\u652F\u4EA4\u4ED8"} \xB7 P${g.priority} \xB7 ${g.requireWalkthrough?"\u8981\u6C42 Walkthrough":"\u4E0D\u8981\u6C42 Walkthrough"}</div>
        <div class="kv-k">\u73AF\u5883 / \u6A21\u578B</div><div>${s(g.adapterName)} / <strong>${s(g.model)}</strong>${Mo(g.modelSource)} \xB7 \u9A8C\u8BC1\uFF1A${s(g.verifyPreset)}</div>
        <div class="kv-k">\u6D3E\u53D1\u65B9\u5F0F</div><div>${g.dispatchMode==="WakeBoundSession"?`\u5524\u9192\u539F\u4F1A\u8BDD\uFF08${d?"\u5728\u7EBF":"\u79BB\u7EBF"}\uFF09`:"\u65B0\u5F00\u4F1A\u8BDD"}</div>
        ${oe}
        ${pe}
        <div class="kv-k">\u5173\u8054\u4F1A\u8BDD</div>
        <div class="mono">
          ${s(g.sessionTitle||"-")}${B?` [${s(B)}]`:""}${Eo(M)}<br/>
          ${M?.lastUpdateTimeUtc?`<span class="text-muted">\u6700\u8FD1\u6D3B\u8DC3\uFF1A${s(je(M.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${s(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">\u590D\u5236</button>`:"-"}
          ${K}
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
        ${Re}
        ${g.lastError?`<div class="kv-k">\u6700\u8FD1\u5F02\u5E38</div><div style="color:var(--err);white-space:pre-wrap;">${s(g.lastError)}</div>`:""}
      </div>
    </div>
    ${G}
  `,document.getElementById("detailMsgHeading").textContent=`\u5DE5\u5355\u4FE1\u7BB1 / \u7D27\u6025\u534F\u8C03\u6D88\u606F\uFF08${U.length}\uFF09`,document.getElementById("detailMsgAckWrap").innerHTML=U.some(E=>!E.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4</button>':"";let $e=document.getElementById("detailMsgList"),mt=[];$e.innerHTML=U.length>0?U.map(E=>{let ve=E.senderRole==="User"?"\u7528\u6237":E.fromTaskId?`\u5DE5\u5355 #${E.fromTaskId}`:E.senderRole,Te=E.ackedAtUtc?'<span class="tag tag-hash">\u5DF2\u786E\u8BA4</span>':E.readAtUtc?'<span class="tag">\u5DF2\u9001\u8FBE</span>':'<span class="tag tag-warn">\u672A\u8BFB</span>',He=E.attachments||[];He.length>0&&mt.push(...He);let rt=He.length>0?`<div class="msg-attachments">${ys(He,t,{canDelete:!1,compact:!0})}</div>`:"",Ge=E.content?`<div class="msg-body">${s(E.content)}</div>`:He.length>0?"":'<div class="msg-body text-muted">\uFF08\u7A7A\u6D88\u606F\uFF09</div>';return`
          <div class="msg-item ${E.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(ve)}</strong> \xB7 <span class="tag">${s(js[E.kind]||E.kind)}</span> ${Te}</span>
              <span class="text-muted">${je(E.createdAtUtc)}</span>
            </div>
            ${Ge}
            ${rt}
          </div>
        `}).join(""):'<div class="text-muted">\u6682\u65E0\u5DE5\u5355\u4FE1\u7BB1\u6D88\u606F</div>',mt.length>0&&cn($e,mt,t);let It=new Map(a.allTasksById);for(let E of R)It.set(E.id,E);let pt=R.filter(E=>!E.isArchived),zt=R.filter(E=>E.isArchived),rs=o.subtaskProgress||_n(R),gn=zn(rs,"detail"),Tt=E=>{if(E.length===0)return'<span class="text-muted">\u6682\u65E0\u6D3B\u8DC3\u5B50\u5DE5\u5355</span>';let ve=zs(E,It),Te=ve.hasInternalDeps&&ve.waveCount>1,He=new Map;for(let Ye of ve.nodes)He.set(Ye.waveIndex,(He.get(Ye.waveIndex)||0)+1);let rt=-1,Ge=[];ve.hasCycle&&Ge.push('<div class="banner banner-err">\u26A0 \u5B50\u5355\u5B58\u5728\u4F9D\u8D56\u73AF\uFF0C\u5DF2\u515C\u5E95\u6392\u5230\u672B\u5C3E\u3002</div>');for(let Ye of ve.nodes){if(Te&&Ye.waveIndex!==rt){rt=Ye.waveIndex;let tt=He.get(Ye.waveIndex)||1,Pt=Ye.inCycle?"\u4F9D\u8D56\u73AF\u515C\u5E95":`\u7B2C ${Ye.waveIndex+1} \u6279${tt>1?` \xB7 \u53EF\u5E76\u884C \xD7${tt}`:""}`;Ge.push(`<div class="wave-group-head"><span class="wave-pill">${s(Pt)}</span></div>`)}let Qe=Ye.task,vt=[...Ye.inSiblingDeps.map(tt=>na(tt,It,!1)),...Ye.externalDeps.map(tt=>na(tt,It,!0))].join("");Ge.push(`
        <div class="subtask-row" data-jump-task="${Qe.id}">
          <span class="task-key task-key-sm">#${Qe.id}</span>
          <span class="status-badge st-${s(Qe.status)}">${s(st[Qe.status]||Qe.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Qe.title)}</span>
          ${vt}
          ${Qe.mergedCommitHash?`<span class="tag tag-hash">${s(Et(Qe.mergedCommitHash))}</span>`:""}
          ${!Qe.mergedCommitHash&&Qe.deliveredBranchHash?`<span class="tag tag-branch">\u5206\u652F@${s(Et(Qe.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Ge.join("")},be=Cn.has(g.id),Kt=zt.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>\u{1F4E6} \u5DF2\u5F52\u6863\u5B50\u5355 (${zt.length})</span>
        <span>${be?"\u25BE":"\u25B8"}</span>
      </button>
      ${be?`<div class="stack-sm">${Tt(zt)}</div>`:""}
    `:"",hn=A.length?A.map(E=>`
        <div class="subtask-row" data-jump-task="${E.taskId}">
          <span class="task-key task-key-sm">#${E.taskId}</span>
          <span class="status-badge st-${s(E.status)}">${s(st[E.status]||E.status)}</span>
          <span>${s(E.title)}</span>
          ${E.mergedCommitHash?`<span class="tag tag-hash">${s(Et(E.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">\u65E0\u524D\u7F6E\u4EFB\u52A1</span>',en=S.length?S.map(E=>`<button type="button" class="link-chip" data-jump-task="${E.id}">#${E.id} ${s(E.title)}</button>`).join(" "):'<span class="text-muted">\u65E0\u4E0B\u6E38\u4EFB\u52A1</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>\u5B50\u5DE5\u5355\uFF08\u6D3B\u8DC3 ${pt.length}${zt.length>0?` \xB7 \u5DF2\u5F52\u6863 ${zt.length}`:""}\uFF09</h3>
        <span class="text-faint">\u6309\u524D\u7F6E\u4F9D\u8D56\u62D3\u6251\u6392\u5E8F</span>
      </div>
      ${gn}
      <div class="stack-sm">${Tt(pt)}</div>
      ${Kt}
      <h3 style="margin-top:11px;">\u524D\u7F6E\u4F9D\u8D56</h3>
      <div class="stack-sm">${hn}</div>
      <h3 style="margin-top:11px;">\u4E0B\u6E38\u4F9D\u8D56</h3>
      <div class="action-bar">${en}</div>
    </div>
  `;let v=g.status!=="Done"&&g.status!=="Cancelled",H=document.getElementById("detailSlotCancel");v&&!H.querySelector("#actCancel")?H.innerHTML=`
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
    `:v||(H.innerHTML="");let ne=_.slice().reverse().map(E=>`
    <div class="event-item">
      <div class="event-time">${je(E.createdAtUtc)} \xB7 ${s(E.kind)}</div>
      <div>${s(E.message)}</div>
      ${E.detail?`<pre class="event-detail">${s(E.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>\u4E8B\u4EF6\u8BB0\u5F55\uFF08\u6700\u8FD1 ${_.length} \u6761\uFF09</h3>
      <div>${ne}</div>
    </div>
  `,Po(g,r,t,n,e,a),Ao(e,t,n,a,r)}function Mo(e){if(!e)return"";if(e==="default")return' <span class="tag" title="\u8DDF\u968F\u5F53\u524D\u4ED3\u5E93/\u7528\u6237\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\uFF0C\u9ED8\u8BA4\u9879\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">\u8DDF\u968F\u9ED8\u8BA4</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="\u8DDF\u968F\u7528\u6237 ${s(t)} \u6A21\u578B\u6863\u4F4D\u914D\u7F6E\uFF0C\u6863\u4F4D\u4FEE\u6539\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65">${s(t)} \u6863\u4F4D</span>`}return""}function na(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"\u2197 ":"\u2190 "}#${e}</span>`;let r=a.status==="Done",o=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",i=r?"\u2713":n?"\u2197":"\u23F3";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${st[a.status]||a.status}] ${a.title}`)}">${i} #${a.id}</span>`}function xo(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(i=>{let d=new Date(i.startedAtUtc).getTime(),c=i.endedAtUtc?new Date(i.endedAtUtc).getTime():t;return{span:i,sec:Math.max(.5,(c-d)/1e3)}}),a=n.reduce((i,d)=>i+d.sec,0)||1,r=n.map(({span:i,sec:d})=>{let c=d/a*100,m=an[i.status]||"#64748b",u=`${st[i.status]||i.status}\uFF08\u7B2C${i.attempt}\u6B21\uFF09\uFF1A${at(d)}`;return`<div style="width:${c.toFixed(2)}%;background:${m};height:100%;" title="${s(u)}"></div>`}).join(""),o=n.map(({span:i,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${an[i.status]||"#64748b"};margin-right:5px;"></i>${s(st[i.status]||i.status)} #${i.attempt}</span>
      <span class="text-muted">${je(i.startedAtUtc)} \u2192 ${i.endedAtUtc?je(i.endedAtUtc):"\u8FDB\u884C\u4E2D"}</span>
      <strong class="mono">${at(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>\u9636\u6BB5\u8017\u65F6\u5206\u5E03\uFF08\u603B\u8BA1 ${at(a)}\uFF09</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function ia(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">\u672A\u63D0\u4EA4\u6539\u52A8\uFF08${t.length}\uFF09\uFF1A<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF08\u65E0\u672A\u63D0\u4EA4\u6587\u4EF6\uFF09</div>',r=n.length>0?n.map(o=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(o.shortHash)}</span>
          <span>${s(o.subject)}</span>
          <span class="text-muted">${s(o.author)} \xB7 ${je(o.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">\u6682\u65E0\u76F8\u5BF9\u4E3B\u5206\u652F\u7684\u65B0\u63D0\u4EA4</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">\u5206\u652F / \u57FA\u7EBF</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}\uFF08\u9886\u5148 ${e.aheadCount} / \u843D\u540E ${e.behindCount}\uFF09</div>
      <div class="kv-k">\u76EE\u5F55\u5B58\u5728</div><div>${e.worktreeExists?"\u662F":"\u5426"} ${e.note?`\xB7 ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${r}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Io(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let A=document.getElementById("commitInspectArea");A.textContent="\u6B63\u5728\u8BFB\u53D6 Git \u63D0\u4EA4\u4FE1\u606F...";try{let S=await t.inspectCommits(e),_=ia(S);Gn.set(e,S),A.innerHTML=_}catch(S){A.innerHTML=`<div class="banner banner-err">${s(S.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),i=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),c=document.getElementById("msgAddImgBtn"),m=document.getElementById("msgAddFileBtn"),u=document.getElementById("msgAttImageInput"),y=document.getElementById("msgAttFileInput"),$=()=>un.get(e)||[],g=()=>{if(!i)return;let A=$();i.classList.toggle("hidden",A.length===0&&Ht===0);let S=Ht>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${Ht} \u4E2A\u9644\u4EF6...</span>`:"";i.innerHTML=Vn(A,t)+S,cn(i,A,t,{onRemovePending:async _=>{let U=$().filter(q=>q.id!==_.id);un.set(e,U),g(),await t.deleteAttachment(_.id).catch(()=>{})}})},R=async A=>{if(A.length!==0){Ht+=A.length,g();try{let S=$(),_=await xn(A,t,{maxCount:10,currentCount:S.length});_.length>0&&(un.set(e,[...S,..._]),h(`\u5DF2\u9644\u52A0 ${_.length} \u4E2A\u6587\u4EF6\uFF0C\u70B9\u51FB\u53D1\u9001\u5373\u53EF\u53D1\u51FA`))}catch(S){h(`\u9644\u4EF6\u4E0A\u4F20\u5931\u8D25\uFF1A${S.message}`)}finally{Ht=Math.max(0,Ht-A.length),g()}}};g(),c&&u&&(c.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let A=u.files?Array.from(u.files):[];A.length>0&&R(A)}),m&&y&&(m.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let A=y.files?Array.from(y.files):[];A.length>0&&R(A)}),o&&jt(o,A=>{R(A)}),d&&d.addEventListener("paste",A=>{let S=dn(A.clipboardData);S.length>0&&(A.preventDefault(),R(S))}),r&&(r.onsubmit=A=>{A.preventDefault(),(async()=>{try{if(Ht>0){h("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u53D1\u9001");return}let S=document.getElementById("msgKind").value,_=document.getElementById("msgContent"),U=_.value.trim(),q=$();if(!U&&q.length===0){h("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9\u6216\u6DFB\u52A0\u56FE\u7247/\u6587\u4EF6\u9644\u4EF6");return}await t.sendMessage(e,U,S,q.map(Z=>Z.id)),_.value="",un.delete(e),g(),h(q.length>0?`\u5DF2\u53D1\u9001\u6D88\u606F\uFF08\u542B ${q.length} \u4E2A\u9644\u4EF6\uFF09`:"\u5DF2\u5199\u5165\u5DE5\u5355\u4FE1\u7BB1"),await n.onRefresh()}catch(S){h(`\u53D1\u9001\u5931\u8D25\uFF1A${S.message}`)}})()})}function Po(e,t,n,a,r,o){let i=(B,P)=>{let M=document.getElementById(B);M&&(M.onclick=()=>{P().catch(l=>h(l.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>a.onEditTask(e,r.detail.attachments||[]));let c=document.getElementById("detailTaskAttSection"),m=document.getElementById("detailTaskAttGallery"),u=r.detail.attachments||[];m&&u.length>0&&cn(m,u,n,{onDelete:async B=>{await n.deleteAttachment(B.id),h(`\u5DF2\u79FB\u9664\u9644\u4EF6\uFF1A${B.fileName}`),await a.onRefresh()}});let $=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?g.find(B=>B.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(B=>B.role==="walkthrough"),A=e.planDocPath?g.find(B=>B.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(B=>B.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(B=>{B.onclick=()=>{let P=B.dataset.openTestLog;P&&a.onOpenTestLogFile(P)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let _=async()=>{let B=await n.openTaskStorageFolder(e.id);h(B.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4`)};i("actOpenStorageDir",_),i("detailOpenStorageDirBtn",_);let U=document.getElementById("detailCopyStorageDirBtn");U&&r.detail.storageDirPath&&(U.onclick=()=>dt(r.detail.storageDirPath,"\u5DF2\u590D\u5236\u5DE5\u5355\u5B58\u50A8\u7A7A\u95F4\u76EE\u5F55"));let q=document.getElementById("detailReadWalkthroughBtn");q&&R&&(q.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let Z=document.getElementById("detailEditWalkthroughBtn");Z&&(Z.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let Q=r.detail.governance?.latestParentAuditReportPath||null,f=document.getElementById("detailReadParentAuditBtn");f&&Q&&(f.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:Q,mode:"preview",readOnly:!0}));let b=document.getElementById("detailApproveParentAuditBtn");b&&(b.onclick=()=>{(async()=>{if(await Ke(`\u786E\u8BA4\u7531\u4EBA\u5DE5\u7B7E\u53D1\u7236\u5355 #${e.id} \u7684\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7\u7ED3\u8BBA\u5417\uFF1F\uFF08\u786E\u8BA4\u540E\u5C06\u5141\u8BB8\u6267\u884C\u6536\u5C3E\u5173\u95ED\uFF09`,"\u786E\u8BA4\u7236\u5355\u5BA1\u8BA1\u901A\u8FC7","\u786E\u8BA4\u901A\u8FC7")){b.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"\u4EBA\u5DE5\u5728\u770B\u677F\u786E\u8BA4\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u901A\u8FC7"}),h(`\u5DF2\u8BB0\u5F55\u7236\u5355 #${e.id} \u5BA1\u8BA1\u901A\u8FC7`),await a.onRefresh()}catch(P){h(`\u8BB0\u5F55\u7236\u5355\u5BA1\u8BA1\u5931\u8D25\uFF1A${P.message}`),b.disabled=!1}}})()});let I=document.getElementById("detailReadPlanBtn");I&&A&&(I.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!$,onSaved:a.onRefresh}));let w=document.getElementById("detailReadParentContextBtn"),L=r.detail.parentContext;w&&L?.sharedContextDocRelativePath&&(w.onclick=()=>a.onOpenDocument({taskId:L.parentTaskId,taskTitle:L.parentTitle,relativePath:L.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let C=document.getElementById("detailNewDocBtn");if(C&&(C.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),c&&(c.querySelectorAll("[data-ws-open]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsOpen||"",M=B.dataset.wsIstext==="1";P&&(M?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"preview",readOnly:!$,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,P).catch(l=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${l.message}`)))}}),c.querySelectorAll("[data-ws-preview]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsPreview||"";P&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"preview",readOnly:!$,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-edit]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsEdit||"";P&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),c.querySelectorAll("[data-ws-open-img]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsOpenImg||"",M=g.find(l=>l.relativePath===P);!P||!M||n.getTaskFileUrl(e.id,P,M.mimeType).then(l=>{let p={id:M.attachmentId||`file:${e.id}:${P}`,taskId:e.id,ownerKind:"Task",fileName:M.fileName,mimeType:M.mimeType,sizeBytes:M.sizeBytes,isImage:!0,storagePath:M.storagePath,relativePath:M.relativePath,createdAtUtc:M.updatedAtUtc,downloadUrl:l};In(p,n,l)}).catch(l=>h(`\u9884\u89C8\u56FE\u7247\u5931\u8D25\uFF1A${l.message}`))}}),c.querySelectorAll("[data-ws-download]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsDownload||"";P&&n.downloadTaskFile(e.id,P).catch(M=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${M.message}`))}}),c.querySelectorAll("[data-ws-delete]").forEach(B=>{B.onclick=()=>{let P=B.dataset.wsDelete||"";P&&n.deleteTaskFile(e.id,P).then(()=>(h(`\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A${P}`),a.onRefresh())).catch(M=>h(`\u5220\u9664\u5931\u8D25\uFF1A${M.message}`))}})),$&&c){let B=async k=>{if(k.length!==0)try{let D=await xn(k,n,{taskId:e.id,maxCount:50,currentCount:u.length});D.length>0&&(h(`\u5DF2\u4E3A\u5DE5\u5355 #${e.id} \u6DFB\u52A0 ${D.length} \u4E2A\u9644\u4EF6`),await a.onRefresh())}catch(D){h(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${D.message}`)}};jt(c,k=>{B(k)});let P=document.getElementById("detailAddImgBtn"),M=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");P&&l&&(P.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let k=l.files?Array.from(l.files):[];k.length>0&&B(k)}),M&&p&&(M.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let k=p.files?Array.from(p.files):[];k.length>0&&B(k)})}let T=document.getElementById("actCreateSub");T&&(T.onclick=()=>a.onCreateSubtask(e.id));let W=document.getElementById("copySessionBtn");W&&(W.onclick=()=>dt(t,"\u5DF2\u590D\u5236\u4F1A\u8BDD\u6807\u8BC6"));let F=document.getElementById("toggleArchivedSubsBtn");F&&(F.onclick=()=>{Cn.has(e.id)?Cn.delete(e.id):Cn.add(e.id),bs(r,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(B=>{B.onclick=()=>a.onSelectTask(Number(B.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(B=>{B.onclick=P=>{P.stopPropagation(),a.onSelectTask(Number(B.dataset.depJump))}}),i("actPublish",async()=>{await n.publishTask(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u53D1\u5E03`),await a.onRefresh()}),i("actStartNow",async()=>{await n.startTaskNow(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await a.onRefresh()}),i("actForceWake",async()=>{await n.forceWake(e.id,"\u7528\u6237\u4ECE\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u5F3A\u5236\u5524\u9192`),await a.onRefresh()}),i("actSwitchNew",async()=>{await n.switchToNewSession(e.id),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6539\u7531\u65B0\u4F1A\u8BDD\u542F\u52A8`),await a.onRefresh()}),i("actApprove",async()=>{await n.approvePlan(e.id,!0),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await a.onRefresh()}),i("actMerge",async()=>{let B=await n.submitForMerge(e.id,"\u4EBA\u5DE5\u624B\u52A8\u89E6\u53D1\u4EA4\u4ED8",!0);B?.blockedByMissingTestVerification||B?.blockedByUnreadMessages?h(String(B.message||"\u63D0\u4EA4\u88AB\u95E8\u7981\u62E6\u622A\uFF0C\u8BF7\u5148\u5B8C\u6210\u672A\u8BFB\u6D88\u606F\u786E\u8BA4\u6216\u6258\u7BA1\u6D4B\u8BD5\u9A8C\u8BC1"),{isError:!0}):h(e.autoMerge?`\u5DE5\u5355 #${e.id} \u5DF2\u8FDB\u5165\u5408\u5E76\u961F\u5217`:`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5206\u652F\u4EA4\u4ED8\u5B8C\u6210`),await a.onRefresh()}),i("actComplete",async()=>{await n.completeTask(e.id,"\u4EBA\u5DE5\u786E\u8BA4\u5B8C\u6210"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u6807\u8BB0\u5B8C\u6210`),await a.onRefresh()});let j=document.getElementById("wfRetryMode");j&&(j.onchange=()=>{Jn.set(e.id,j.value)}),i("actRetry",async()=>{let B=j?.value||Jn.get(e.id);await n.retryTask(e.id,B),h(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u65B0\u6FC0\u6D3B${B?` (${B})`:""}`),await a.onRefresh()}),i("actWorkflowAbort",async()=>{await Ke(`\u786E\u5B9A\u5F3A\u5236\u4E2D\u6B62\u5DE5\u5355 #${e.id} \u7684\u5DE5\u4F5C\u6D41\u8FD0\u884C\u5E76\u64A4\u9500\u5F53\u524D\u5DE5\u5355\u5417\uFF1F\u4EC5\u4E2D\u6B62\u5F53\u524D\u5DE5\u5355\u53CA\u5176\u8FD0\u884C\u5B9E\u4F8B\uFF0C\u4E0B\u6E38\u4F9D\u8D56\u5DE5\u5355\u5C06\u4FDD\u6301\u963B\u585E\uFF08\u4E0D\u4F1A\u8FDE\u5E26\u53D6\u6D88\uFF09\uFF0C\u5E76\u4FDD\u7559\u5DE5\u4F5C\u6811\u4E0E\u65E5\u5FD7\u4F9B\u6392\u67E5\u3002`,"\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u4E2D\u6B62",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u5F3A\u5236\u4E2D\u6B62\u5DE5\u4F5C\u6D41"),h(`\u5DE5\u5355 #${e.id} \u5DE5\u4F5C\u6D41\u5DF2\u4E2D\u6B62\u5E76\u64A4\u9500\uFF08\u4E0B\u6E38\u4F9D\u8D56\u4FDD\u6301\u963B\u585E\uFF09`),await a.onRefresh())}),i("actRequeue",async()=>{await n.requeueTask(e.id,"\u7528\u6237\u5728\u8BE6\u60C5\u62BD\u5C49\u70B9\u51FB\u91CD\u7F6E\u56DE\u6392\u961F"),h(`\u5DE5\u5355 #${e.id} \u5DF2\u91CD\u7F6E\u56DE\u6392\u961F\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u91CD\u65B0\u6D3E\u53D1`),await a.onRefresh()}),i("actArchive",async()=>{let B=await n.archiveTask(e.id,!0,!1);h(B.message||`\u5DE5\u5355 #${e.id} \u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),i("actArchiveTree",async()=>{let B=await n.archiveTask(e.id,!0,!0);h(B.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u5F52\u6863`),a.onCloseDrawer(),await a.onRefresh()}),i("actUnarchive",async()=>{let B=await n.archiveTask(e.id,!1,!1);h(B.message||`\u5DE5\u5355 #${e.id} \u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),i("actUnarchiveTree",async()=>{let B=await n.archiveTask(e.id,!1,!0);h(B.message||`\u5DE5\u5355 #${e.id} \u53CA\u5B50\u5355\u5DF2\u53D6\u6D88\u5F52\u6863`),await a.onRefresh()}),i("actCancel",async()=>{let B=document.getElementById("cancelPolicy").value,P=document.getElementById("cancelCleanWt").checked,M=await n.cancelTask(e.id,B,P),l=Array.isArray(M?.cancelled)?M.cancelled.length:Array.isArray(M?.cancelledIds)?M.cancelledIds.length:1;h(l>1?`\u5DE5\u5355 #${e.id} \u53CA\u5173\u8054\u7684 ${l-1} \u6761\u5DE5\u5355\u5DF2\u64A4\u9500`:`\u5DE5\u5355 #${e.id} \u5DF2\u64A4\u9500`),await a.onRefresh()}),i("actAckMsgs",async()=>{await n.ackMessages(e.id),h("\u5DF2\u5168\u90E8\u6807\u4E3A\u5DF2\u786E\u8BA4"),await a.onRefresh()})}function Eo(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D4B\u8BD5</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u5408\u5165</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u534F\u4F5C</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>\u23F3 \u7B49\u5F85\u6D3E\u53D1</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>\u{1F916} \u5B50\u4EE3\u7406\u6D3B\u8DC3${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u7591\u5361\u4F4F</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>\u26A0 \u4F1A\u8BDD\u5DF2\u5931\u8054</span>`;case"Active":return` <span class="tag tag-hash"${t}>\u25CF \u6D3B\u8DC3</span>`;default:return""}}function Bo(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=kn(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` \xB7 ${je(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${e.healthySkipCount||0} \u6B21</span>
        </span>
        <span class="text-muted">\u6700\u8FD1\u68C0\u67E5${s(r||"\uFF1A-")}</span>
      </div>
      ${o}
    </div>
  `}function la(e){switch(e){case"Completed":case"Done":return{icon:"\u2713",cls:"is-done",label:"\u5DF2\u5B8C\u6210"};case"Running":return{icon:"\u25CF",cls:"is-running",label:"\u6267\u884C\u4E2D"};case"WaitingApproval":return{icon:"\u23F3",cls:"is-approval",label:"\u5F85\u5BA1\u6279"};case"Failed":return{icon:"\u2715",cls:"is-failed",label:"\u5931\u8D25"};case"Cancelled":return{icon:"\u2298",cls:"is-cancelled",label:"\u5DF2\u4E2D\u6B62"};default:return{icon:"\u25CB",cls:"is-pending",label:"\u5F85\u6267\u884C"}}}function Co(e,t,n){let a=n?.preview,r=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let u of r)o.set(u.stepId,u);let i=[];if(a?.nodes?.length)for(let u of a.nodes)i.push({id:u.id,label:u.label||u.id,kind:u.kind||"step"});else{let u=new Set;for(let y of r)u.has(y.stepId)||(u.add(y.stepId),i.push({id:y.stepId,label:y.stepId,kind:y.stepKind}));t?.run?.currentStepId&&!u.has(t.run.currentStepId)&&i.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(i.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u6B65\u9AA4\u8FDB\u5EA6\u2026":"\u5DE5\u4F5C\u6D41\u5DF2\u7ED1\u5B9A\uFF0C\u7B49\u5F85\u8C03\u5EA6\u5668\u542F\u52A8\u5DE5\u4F5C\u6D41\u5B9E\u4F8B\u540E\u5C55\u793A\u6B65\u9AA4\u8FDB\u5EA6\u3002"}
      </div>
    `;let d=t?.run?.currentStepId||"",c=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${i.map((u,y)=>{let $=o.get(u.id),g=d===u.id,R=$?.status||"Pending";g&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?R="WaitingApproval":g&&(c==="Running"||c==="WaitingVerify"||e.status==="Running")&&(!$||$.status==="Pending"||$.status==="Running")&&(R="Running");let A=la(R),S=$&&($.globalAttempt>1||$.loopIteration>0)?`<span class="wf-step-iter">#${$.globalAttempt}${$.loopIteration>0?`/L${$.loopIteration}`:""}</span>`:"";return`
      ${y>0?'<span class="wf-step-arrow" aria-hidden="true">\u2192</span>':""}
      <div class="wf-step-pill ${A.cls}${g?" is-current":""}" title="${s(`${u.id} (${u.kind}) \xB7 ${A.label}`)}">
        <span class="wf-step-icon">${A.icon}</span>
        <span class="wf-step-name">${s(u.label)}</span>
        <span class="wf-step-kind">${s(u.kind)}</span>
        ${S}
      </div>
    `}).join("")}</div>`}function Lo(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],o=n.map(([d,c])=>{let m=a.find(y=>y.loopKey===d||y.subflowDomainId===d||y.stepId===d),u=m?` / ${m.maxIterations} (\u8D85\u9650\u2192${m.onMaxIterations})`:"";return`<span class="tag tag-wf" title="\u5FAA\u73AF\u57DF ${s(d)}">\u{1F501} ${s(d)}: ${c}${s(u)}</span>`});if(o.length===0&&r.length===0)return"";let i=r.slice(-12).reverse().map(d=>{let c=la(d.status),m=d.transitionEdgeKind?`\u8FB9:${d.transitionEdgeKind}`:"",u=d.verdict?`\u7ED3\u8BBA:${d.verdict}`:"",y=d.nextStepId?`\u2192 ${d.nextStepId}`:"",$=d.loopIteration>0?`\u5FAA\u73AF#${d.loopIteration}`:`\u7B2C${d.globalAttempt}\u6B21`,g=d.error||d.summary||"",R=d.endedAtUtc?at(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"\u8FDB\u884C\u4E2D";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${c.cls}">${c.icon} ${s(d.stepId)}</span>
        <span class="tag">${s(d.stepKind)}</span>
        <span class="tag">${s($)}</span>
        ${m?`<span class="tag tag-plan">${s(m)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        ${y?`<span class="tag">${s(y)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(R)}</span>
        ${g?`<div class="wf-exec-note">${s(g)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>\u6267\u884C\u4E0E\u5FAA\u73AF\u8F6E\u6B21\u8BB0\u5F55</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">\u6682\u65E0\u6709\u754C\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
      </div>
      ${i?`<div class="wf-exec-list">${i}</div>`:""}
    </div>
  `}function Yn(e,t,n,a,r){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let c=i.workflowRunId||"",m=c?$t.get(c):void 0,u=Array.isArray(m?.executions)?m.executions:[],y=i.workflowId?Qn.get(i.workflowId):void 0,$=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",g=c?Qt(c,m):"",A=(g?Wt.get(g):void 0)||m?.pendingApproval||null,S=g?Dt.get(g):void 0,_=m?.maxTotalSteps||y?.preview?.maxTotalSteps||50,U=JSON.stringify({taskId:i.id,status:i.status,waitKind:i.waitKind,waitReason:i.waitReason,workflowId:i.workflowId,runId:c,runStatus:m?.run?.status,currentStepId:m?.run?.currentStepId,currentExecutionId:m?.run?.currentExecutionId,totalSteps:m?.run?.totalStepsExecuted,maxSteps:_,execLen:u.length,lastExec:u[u.length-1]?.status,lastExecUpdated:u[u.length-1]?.endedAtUtc,hasPreview:!!y?.preview?.nodes?.length,approvalStep:A?.stepId,approvalNonce:A?.approvalNonce||"",requireNoteOnReject:!!A?.requireNoteOnReject,approvalErr:S});if(o.dataset.wfSig===U)return;let q=document.getElementById("wfApprovalNote");q&&c&&Bn.set(c,q.value),o.dataset.wfSig=U;let Z="";if($&&c){let b=A?.approvalNonce||"",I=A?.prompt||i.waitReason||"\u5DE5\u4F5C\u6D41\u6267\u884C\u81F3\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u4EA7\u7269\u7684\u8D28\u91CF\u4E0E\u8303\u56F4\u540E\u51B3\u5B9A\u6279\u51C6\u7EE7\u7EED\u6216\u9A73\u56DE\u4FEE\u6539\u3002",w=Bn.get(c)||"";Z=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">\u26A0 \u5DE5\u4F5C\u6D41\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(A?.stepId||m?.run?.currentStepId||"approval")}</span>
            ${A?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(I)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${A?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u610F\u89C1\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E\uFF09...":"\u586B\u5199\u5BA1\u6279\u610F\u89C1\u6216\u9A73\u56DE\u4FEE\u6539\u6307\u5BFC\uFF08\u9A73\u56DE\u65F6\u5EFA\u8BAE\u586B\u5199\u539F\u56E0\uFF09..."}">${s(w)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${b?"\u5BA1\u6279\u51ED\u8BC1\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u6279\u51C6\u6216\u9A73\u56DE\u5C06\u7ACB\u5373\u9A71\u52A8\u5DE5\u4F5C\u6D41\u63A8\u8FDB\u3002":S?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(S)}`:"\u6B63\u5728\u901A\u8FC7\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\u2026"}
          </span>
          <div class="action-bar">
            ${b?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${b?"":"disabled"}>\u2715 \u9A73\u56DE</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${b?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
          </div>
        </div>
      </div>
    `}let Q=m?.run?.totalStepsExecuted??0,f=m?.run?.status||(i.workflowRunId?"\u52A0\u8F7D\u4E2D\u2026":"\u5F85\u542F\u52A8");if(o.innerHTML=`
    ${Z}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>\u5DE5\u4F5C\u6D41\u6267\u884C\u8FDB\u5EA6</h3>
        <span class="text-muted" style="font-size:11.5px;">
          <code>${s(i.workflowId||"Workflow")}</code>
          \xB7 \u72B6\u6001 <strong>${s(f)}</strong>
          \xB7 \u6B65\u6570 ${Q}/${_}
          ${m?.run?.currentStepId?` \xB7 \u5F53\u524D <code>${s(m.run.currentStepId)}</code>`:""}
        </span>
      </div>
      ${Co(i,m,y)}
      ${Lo(m,y)}
    </div>
  `,$&&c){let b=document.getElementById("wfApprovalNote");b&&(b.oninput=()=>{Bn.set(c,b.value)});let I=()=>{Ln(c);let W=Qt(c,$t.get(c));t.getWorkflowApproval(c).then(F=>{Wt.set(W,F),Dt.delete(W);try{Yn(e,t,n,a,r)}catch(j){h(`\u5237\u65B0\u5DE5\u4F5C\u6D41\u89C6\u56FE\u5931\u8D25\uFF1A${j.message}`)}}).catch(F=>{Dt.set(W,F.message);try{Yn(e,t,n,a,r)}catch{}})},w=document.getElementById("actWfRefreshApproval");w&&(w.onclick=I);let L=async W=>{let F=document.getElementById("actWfApprove"),j=document.getElementById("actWfReject");try{let B=$t.get(c),P=Qt(c,B),M=Wt.get(P)||B?.pendingApproval,l=M?.approvalNonce;if(!l){h("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)\uFF0C\u8BF7\u7A0D\u5019\u6216\u70B9\u51FB\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1");return}let p=document.getElementById("wfApprovalNote"),k=p?.value.trim()||void 0;if(!W&&M?.requireNoteOnReject&&!k){h("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),p?.focus();return}F&&(F.disabled=!0),j&&(j.disabled=!0),await t.resolveWorkflowApproval(c,{approved:W,approvalNonce:l,note:k}),Bn.delete(c),Ln(c),An.delete(c),h(W?"\u5DF2\u6279\u51C6\u5DE5\u4F5C\u6D41\u5BA1\u6279\uFF0C\u5DE5\u4F5C\u6D41\u5C06\u7EE7\u7EED\u63A8\u8FDB":"\u5DF2\u9A73\u56DE\u5F53\u524D\u5DE5\u4F5C\u6D41\u6B65\u9AA4"),await n.onRefresh()}catch(B){h(`\u5DE5\u4F5C\u6D41\u5BA1\u6279\u64CD\u4F5C\u5931\u8D25\uFF1A${B.message}`),Ln(c),An.delete(c),I(),F&&(F.disabled=!1),j&&(j.disabled=!1)}},C=document.getElementById("actWfApprove");C&&(C.onclick=()=>{L(!0)});let T=document.getElementById("actWfReject");T&&(T.onclick=()=>{L(!1)})}}async function Ao(e,t,n,a,r){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let d=[];if(o.workflowId&&!Qn.has(o.workflowId)){let m=`preview:${o.workflowId}`;Rt.has(m)||(Rt.add(m),d.push(t.validateWorkflow(o.workflowId).then(u=>(Qn.set(o.workflowId,u),!0)).catch(()=>!1).finally(()=>{Rt.delete(m)})))}let c=!1;if(o.workflowRunId){let m=o.workflowRunId,u=$t.get(m),y=An.get(m)||0,$=["Done","Cancelled"].includes(o.status);if(!u||!$&&Date.now()-y>3e3){let A=`run:${m}`;Rt.has(A)||(Rt.add(A),An.set(m,Date.now()),d.push(t.getWorkflowRun(m).then(S=>{if(!S?.run)return!1;if($t.set(m,S),S.run.status!=="WaitingApproval"&&!S.run.waitingApproval)Ln(m);else if(S.pendingApproval?.approvalNonce){let _=Qt(m,S);Wt.set(_,S.pendingApproval),Dt.delete(_)}return c=!0,!0}).catch(()=>!1).finally(()=>{Rt.delete(A)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let A=$t.get(m),S=Qt(m,A),_=!!(A?.pendingApproval?.approvalNonce||Wt.get(S)?.approvalNonce),U=`approval:${S}`;!_&&!Rt.has(U)&&(Rt.add(U),d.push(t.getWorkflowApproval(m).then(q=>{let Z=Qt(m,$t.get(m));return Wt.set(Z,q),Dt.delete(Z),!0}).catch(q=>{let Z=Qt(m,$t.get(m));return Dt.set(Z,q.message),!0}).finally(()=>{Rt.delete(U)})))}else Ln(m)}if(d.length!==0)try{let m=await Promise.all(d);if(Vt!==o.id)return;m.some(Boolean)&&(c?bs(e,t,n,a,r):Yn(e,t,n,a,r))}catch(m){h(`\u540C\u6B65\u5DE5\u4F5C\u6D41\u8BE6\u60C5\u5931\u8D25\uFF1A${m.message}`)}}function da(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...r,...a.split("/")],i=[];for(let d of o)if(!(!d||d===".")){if(d===".."){if(i.length===0)return null;i.pop();continue}i.push(d)}return i.length>0?i.join("/"):null}function ca(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Jt(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,i)=>{let d=n.length;return n.push(`<code>${s(i)}</code>`),`\0CODE${d}\0`}),r=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,i,d,c)=>{let m=r.length,u=da(t,d),y=s(i||""),$=c?` title="${s(c)}"`:"";return u?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(u)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):ca(d)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${s(d)}" alt="${y}"${$} loading="lazy" />${y?`<span class="md-img-caption">${y}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[\u56FE\u7247: ${y||s(d)}]</span>`),`\0MEDIA${m}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,i,d,c)=>{let m=r.length,u=s(i),y=c?` title="${s(c)}"`:"",$=da(t,d);return $?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s($)}"${y}>${u}</a>`):ca(d)?r.push(`<a href="${s(d)}" target="_blank" rel="noopener noreferrer"${y}>${u}</a>`):d.startsWith("#")?r.push(`<a href="${s(d)}"${y}>${u}</a>`):r.push(`<span class="md-file-ref"${y}>${u} <span class="text-faint mono">(${s(d)})</span></span>`),`\0MEDIA${m}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,i)=>r[Number(i)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,i)=>n[Number(i)]||""),a}function ks(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ua(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ks(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Zn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],o=0;for(;o<a.length;){let i=a[o];if(!i.trim()){o++;continue}let d=i.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let u=d[1],y=d[2]||"",$=[];for(o++;o<a.length&&!new RegExp(`^\\s*${u[0]}{${u.length},}\\s*$`).test(a[o]);)$.push(a[o]),o++;o<a.length&&o++;let g=y?`<div class="md-code-head"><span>${s(y)}</span></div>`:"";r.push(`<div class="md-code-block">${g}<pre><code>${s($.join(`
`))}</code></pre></div>`);continue}let c=i.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(c){let u=c[1].length;r.push(`<h${u}>${Jt(c[2],n)}</h${u}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(i)){r.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(i)){let u=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)u.push(a[o].replace(/^\s*>\s?/,"")),o++;let y=u[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(y){let $=y[1].toUpperCase(),g={NOTE:"\u8BF4\u660E",TIP:"\u63D0\u793A",IMPORTANT:"\u91CD\u8981",WARNING:"\u6CE8\u610F",CAUTION:"\u8B66\u544A"},R=[y[2],...u.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${$.toLowerCase()}"><div class="md-alert-title">${g[$]||$}</div><div class="md-alert-body">${Zn(R,t)}</div></div>`)}else r.push(`<blockquote>${Zn(u.join(`
`),t)}</blockquote>`);continue}if(i.includes("|")&&o+1<a.length&&ua(a[o+1])){let u=ks(i);o+=2;let y=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)y.push(ks(a[o])),o++;let $=u.map(R=>`<th>${Jt(R,n)}</th>`).join(""),g=y.map(R=>`<tr>${u.map((A,S)=>`<td>${Jt(R[S]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${$}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(i)){let u=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let y=a[o].replace(/^\s*[-*+]\s+/,""),$=y.match(/^\[( |x|X)\]\s+(.*)$/);if($){let g=$[1].toLowerCase()==="x";u.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${Jt($[2],n)}</span></li>`)}else u.push(`<li>${Jt(y,n)}</li>`);o++}r.push(`<ul>${u.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(i)){let u=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let y=a[o].replace(/^\s*\d+\.\s+/,"");u.push(`<li>${Jt(y,n)}</li>`),o++}r.push(`<ol>${u.join("")}</ol>`);continue}let m=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&ua(a[o+1]));)m.push(a[o]),o++;r.push(`<p>${m.map(u=>Jt(u,n)).join("<br/>")}</p>`)}return r.join(`
`)}var Xn=`# \u6539\u52A8\u603B\u7ED3\uFF08Walkthrough\uFF09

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
`,pa=`# \u5B9E\u73B0\u65B9\u6848\uFF08Plan\uFF09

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
`;function ma(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),i=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),c=document.getElementById("docInsertWtTplBtn"),m=document.getElementById("docInsertImgBtn"),u=document.getElementById("docInsertImgInput"),y=document.getElementById("docMarkPlanCb"),$=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),A=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),_=document.getElementById("docSaveBtn"),U=document.getElementById("docCopyPathBtn"),q=document.getElementById("docDownloadBtn"),Z=document.getElementById("closeDocViewerBtn"),Q=0,f="",b=null,I="preview",w=!1,L=!1,C="",T="",W,F=()=>t.classList.contains("hidden")||w||I!=="edit"?!1:S.value!==T||r.value.trim()!==C,j=async(N,J)=>{if(o)try{let me=((await e.listTaskFiles(N)).files||[]).filter(ge=>ge.isText||ge.isMarkdown);if(o.innerHTML=['<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>',...me.map(ge=>`<option value="${s(ge.relativePath)}">${s(ge.relativePath)}</option>`)].join(""),J&&me.some(ge=>ge.relativePath.toLowerCase()===J.toLowerCase())){let ge=me.find(Ie=>Ie.relativePath.toLowerCase()===J.toLowerCase());o.value=ge?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">\u5DF2\u6709\u6587\u6863\u5FEB\u9009...</option>'}},B=(N,J)=>{N.querySelectorAll("img[data-md-rel-img]").forEach(re=>{let me=re.dataset.mdRelImg||"";me&&e.getTaskFileUrl(J,me).then(ge=>{re.src=ge,re.style.cursor="zoom-in",re.onclick=()=>{let Ie={id:`file:${J}:${me}`,ownerKind:"Task",fileName:me.split("/").pop()||me,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:me,createdAtUtc:"",downloadUrl:ge};In(Ie,e,ge)}}).catch(()=>{re.alt=`[\u56FE\u7247\u672A\u627E\u5230: ${me}]`})}),N.querySelectorAll("a[data-md-rel-link]").forEach(re=>{re.onclick=me=>{me.preventDefault();let ge=re.dataset.mdRelLink||"";if(!ge)return;let Ie=ge.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(Ie)?D({taskId:J,taskTitle:f,relativePath:ge,mode:"preview",readOnly:w,onSaved:W}):e.downloadTaskFile(J,ge).catch(pe=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${pe.message}`))}})},P=()=>{let N=(r.value||b?.relativePath||"").trim(),J=S.value;!N||/\.(md|markdown)$/i.test(N)?(R.innerHTML=J.trim()?`<article class="md-body">${Zn(J,{currentRelativePath:N})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">\u6587\u6863\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u53EF\u5207\u6362\u5230\u201C\u7F16\u8F91\u201D\u6A21\u5F0F\u7F16\u5199\u5185\u5BB9\u3002</div>',B(R,Q)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(N)}</span></div><pre><code>${s(J)}</code></pre></div>`},M=()=>{let N=!w;d.classList.toggle("hidden",!N),_.classList.toggle("hidden",!N||I!=="edit"),c.classList.toggle("hidden",!N||I!=="edit"),m.classList.toggle("hidden",!N||I!=="edit"),g.classList.toggle("hidden",!N||I!=="edit"),i.classList.toggle("active",I==="preview"),d.classList.toggle("active",I==="edit"),r.readOnly=!N||!L&&I==="preview",I==="preview"?(R.classList.remove("hidden"),A.classList.add("hidden"),P()):(R.classList.add("hidden"),A.classList.remove("hidden"),S.focus())},l=N=>{let J=S.selectionStart??S.value.length,re=S.selectionEnd??S.value.length,me=S.value.slice(0,J),ge=S.value.slice(re);S.value=`${me}${N}${ge}`;let Ie=J+N.length;S.selectionStart=Ie,S.selectionEnd=Ie,S.focus()},p=async N=>{if(!Q||w||N.length===0)return;let J=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let re of N)try{let me=(re.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ge=J?`${J}/assets/${me}`:`assets/${me}`,Ie=await e.uploadAttachment(re,{taskId:Q,relativePath:ge,overwrite:!0}),te=Ie.relativePath||ge,pe=J&&te.startsWith(`${J}/`)?`./${te.slice(J.length+1)}`:`./${te}`,se=Ie.isImage?`
![${Ie.fileName}](${pe})
`:`
[${Ie.fileName}](${pe})
`;l(se),h(`\u5DF2\u5199\u5165\u5DE5\u5355\u7A7A\u95F4\u5E76\u63D2\u5165\u76F8\u5BF9\u8DEF\u5F84\uFF1A${te}`)}catch(me){h(`\u4E0A\u4F20\u8D44\u6E90\u5931\u8D25\uFF1A${me.message}`)}},k=async()=>{let N=r.value.trim();if(!N){h("\u8BF7\u8F93\u5165\u5DE5\u5355\u76F8\u5BF9\u8DEF\u5F84\uFF08\u4F8B\u5982 plan.md \u6216 walkthrough.md\uFF09"),r.focus();return}_.disabled=!0;try{let J=await e.writeTaskTextFile(Q,N,{content:S.value,markAsPlan:y.checked,markAsWalkthrough:$.checked});b=J.file,L=!1,r.value=J.file.relativePath,C=J.file.relativePath,T=S.value,a.textContent=J.file.storagePath,h(`\u5DF2\u4FDD\u5B58 ${J.file.relativePath}`),j(Q,J.file.relativePath),W&&await W(),I="preview",M()}catch(J){h(`\u4FDD\u5B58\u6587\u6863\u5931\u8D25\uFF1A${J.message}`)}finally{_.disabled=!1}},D=async N=>{try{if(Q=N.taskId,f=N.taskTitle,w=!!N.readOnly,W=N.onSaved,b=null,n.textContent=`\u5DE5\u5355 #${N.taskId} \u6587\u6863\u5DE5\u4F5C\u53F0 \xB7 ${N.taskTitle}`,y.checked=!!N.defaultMarkAsPlan,$.checked=!!N.defaultMarkAsWalkthrough,j(N.taskId,N.relativePath),N.relativePath){r.value=N.relativePath,a.textContent="\u52A0\u8F7D\u4E2D...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">\u6B63\u5728\u8BFB\u53D6\u6587\u6863...</div>',Le("docViewerModal");try{let J=await e.readTaskTextFile(N.taskId,N.relativePath);if(!J?.file)throw new Error("\u6587\u6863\u5143\u6570\u636E\u7F3A\u5931");b=J.file,L=!1,r.value=J.file.relativePath,a.textContent=J.file.storagePath,S.value=J.content??"",C=J.file.relativePath,T=J.content??"",y.checked=N.defaultMarkAsPlan||J.file.role==="plan",$.checked=N.defaultMarkAsWalkthrough||J.file.role==="walkthrough",I=w?"preview":N.mode||"preview"}catch(J){!w&&N.mode==="edit"?(L=!0,S.value=N.initialTemplate==="walkthrough"?Xn:N.initialTemplate==="plan"?pa:"",C=r.value.trim(),T=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u4FDD\u5B58\u540E\u81EA\u52A8\u5199\u5165\u5DE5\u5355\u4E13\u5C5E\u5B58\u50A8\u7A7A\u95F4\uFF09",I="edit"):(R.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u6587\u6863\u5931\u8D25\uFF1A${s(J.message)}</div>`,I="preview")}}else L=!0,r.value=N.initialTemplate==="walkthrough"?"walkthrough.md":N.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=N.initialTemplate==="walkthrough"?Xn:N.initialTemplate==="plan"?pa:`# \u6587\u6863\u6807\u9898

`,C=r.value.trim(),T=S.value,a.textContent="\u65B0\u5EFA\u5DE5\u5355\u6587\u6863\uFF08\u652F\u6301\u76F8\u5BF9\u8DEF\u5F84\u5B50\u76EE\u5F55\uFF0C\u5982 docs/spec.md\uFF09",I=w?"preview":"edit",Le("docViewerModal");M()}catch(J){h(`\u6253\u5F00\u6587\u6863\u5931\u8D25\uFF1A${J.message}`)}},O=()=>{Pe("docViewerModal")};return We({id:"docViewerModal",onClose:O,hasUnsavedChanges:F,unsavedMessage:"\u6587\u6863\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u7F16\u8F91\u5185\u5BB9\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08Ctrl+S \u53EF\u4FDD\u5B58\uFF09"}),o&&(o.onchange=()=>{let N=o.value;if(!(!N||!Q)){if(F()){h("\u5F53\u524D\u6587\u6863\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u540E\u518D\u5207\u6362\u6587\u4EF6"),o.value=b?.relativePath||"";return}D({taskId:Q,taskTitle:f,relativePath:N,mode:"preview",readOnly:w,onSaved:W})}}),i.onclick=()=>{I="preview",M()},d.onclick=()=>{w||(I="edit",M())},c.onclick=()=>{S.value.trim()&&!S.value.includes("## \u4E00\u3001\u6838\u5FC3\u7ED3\u8BBA")?l(`

${Xn}`):S.value.trim()||(S.value=Xn),$.checked=!0,r.value.trim()||(r.value="walkthrough.md")},m.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let N=u.files?Array.from(u.files):[];N.length>0&&p(N)},jt(S,N=>{p(N)}),S.addEventListener("paste",N=>{let J=dn(N.clipboardData);J.length>0&&(N.preventDefault(),p(J))}),S.addEventListener("keydown",N=>{(N.ctrlKey||N.metaKey)&&N.key.toLowerCase()==="s"&&(N.preventDefault(),!w&&I==="edit"&&k())}),_.onclick=()=>{k()},U.onclick=()=>{let N=b?.storagePath||r.value.trim();N&&dt(N,"\u5DF2\u590D\u5236\u6587\u6863\u8DEF\u5F84")},q.onclick=()=>{let N=b?.relativePath||r.value.trim();!N||!Q||e.downloadTaskFile(Q,N).catch(J=>h(`\u4E0B\u8F7D\u5931\u8D25\uFF1A${J.message}`))},Z.onclick=O,{openDocument:D,close:O}}var fa=null;function ga(){fa===null&&(fa=window.setInterval(pn,1e3))}function pn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",i=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let c=d/1e3,m=Math.max(0,c-r);r>c*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${at(r)} \xB7 \u9AD8\u4E8E\u5E73\u65F6(~${at(c)})${i}`):m>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${at(r)} \xB7 \u7EA6\u5269 ${at(m)}${i}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${at(r)} \xB7 \u5373\u5C06\u5B8C\u6210${i}`)}else t.textContent=`${o}${at(r)}${i}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let i=new Date(n).getTime();if(!Number.isFinite(i))return;let d=Math.min(.95,Math.max(.08,(e-i)/a)),c=Math.min(97,Math.max(4,Math.round(r+o*d)));t.style.width=`${c}%`})}function ha(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),i=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),c=document.getElementById("logSearchInput"),m=document.getElementById("logAutoRefreshCb"),u=document.getElementById("logRefreshLiveBtn"),y=document.getElementById("logLiveMeta"),$=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),A=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),_=document.getElementById("logCopyPathBtn"),U=document.getElementById("logFileMeta"),q=document.getElementById("logFileContent"),Z=document.getElementById("closeLogViewerBtn"),Q="live",f=null,b=[],I="",w=()=>{f!==null&&(window.clearInterval(f),f=null)},L=()=>{w(),!t.classList.contains("hidden")&&Q==="live"&&m.checked&&(f=window.setInterval(()=>{W()},3e3))},C=l=>{Q=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),r.classList.toggle("hidden",l!=="live"),o.classList.toggle("hidden",l!=="files"),L()},T=l=>{if(l.length===0){$.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u8FD0\u884C\u65E5\u5FD7</div>';return}let p=[...l].reverse();$.innerHTML=p.map(k=>{let D=(k.level||"Information").toLowerCase(),O=D==="error"||D==="critical"?"log-lvl-err":D==="warning"?"log-lvl-warn":D==="debug"||D==="trace"?"log-lvl-dbg":"log-lvl-inf",N=(k.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${O}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(je(k.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(k.level)}</span>
            <span class="mono text-muted" title="${s(k.category)}">${s(N)}</span>
            ${k.taskId?`<span class="tag tag-parent">#${k.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(k.message)}</div>
          ${k.exception?`<details class="log-exc-details"><summary>\u5F02\u5E38\u5806\u6808</summary><pre class="log-exc-pre">${s(k.exception)}</pre></details>`:""}
        </div>
      `}).join("")},W=async()=>{try{let l=d.value.trim().replace(/^#/,""),p=l&&/^\d+$/.test(l)?Number(l):void 0,k=await e.queryLogs({level:i.value||void 0,search:c.value.trim()||void 0,taskId:p,limit:300});y.textContent=`\u5171 ${k.count} \u6761 \xB7 \u670D\u52A1\u7AEF\u65E5\u5FD7\u76EE\u5F55\uFF1A${k.logsDirectory}`,T(k.entries||[])}catch(l){y.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u5931\u8D25\uFF1A${l.message}`}},F=async(l,p)=>{try{let k=g.value||"all",D=await e.listLogFiles(k);if(b=D.files||[],b.length===0){R.innerHTML='<option value="">\uFF08\u6682\u65E0\u65E5\u5FD7\u6587\u4EF6\uFF09</option>',U.textContent=`\u670D\u52A1\u7AEF\u76EE\u5F55\uFF1A${D.logsDirectory} \xB7 \u6D4B\u8BD5\u65E5\u5FD7\u76EE\u5F55\uFF1A${D.testLogsDirectory}`,q.textContent="\u6682\u65E0\u53EF\u67E5\u770B\u7684\u65E5\u5FD7\u6587\u4EF6\u3002";return}if(R.innerHTML=b.map(O=>{let N=(O.sizeBytes/1024).toFixed(1),J=O.kind==="test"?"[\u6D4B\u8BD5]":"[\u670D\u52A1]",re=`${O.kind}::${O.fileName}`;return`<option value="${s(re)}">${s(J)} ${s(O.fileName)} (${N} KB)</option>`}).join(""),l&&p){let O=`${l}::${p}`,N=b.find(J=>`${J.kind}::${J.fileName}`.toLowerCase()===O.toLowerCase());N&&(R.value=`${N.kind}::${N.fileName}`)}await j()}catch(k){U.textContent=`\u52A0\u8F7D\u65E5\u5FD7\u6587\u4EF6\u5217\u8868\u5931\u8D25\uFF1A${k.message}`}},j=async()=>{let l=R.value;if(!l||!l.includes("::"))return;let[p,k]=l.split("::"),D=Number(A.value)||400;q.textContent="\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7...";try{let O=await e.readLogFileTail(p==="test"?"test":"server",k,D);I=O.file.fullPath,U.textContent=`${O.file.fullPath} \xB7 \u5171 ${O.totalLines} \u884C${O.truncated?`\uFF08\u4EC5\u5C55\u793A\u6700\u540E ${D} \u884C\uFF09`:""}`,q.textContent=O.content||"\uFF08\u65E5\u5FD7\u6587\u4EF6\u4E3A\u7A7A\uFF09",q.scrollTop=q.scrollHeight}catch(O){q.textContent=`\u8BFB\u53D6\u65E5\u5FD7\u6587\u4EF6\u5931\u8D25\uFF1A${O.message}`}},B=async l=>{d.value=l?String(l):"",Le("logViewerModal"),C("live"),await W()},P=async(l,p)=>{g.value=l,Le("logViewerModal"),C("files"),await F(l,p)},M=()=>{w(),Pe("logViewerModal")};return We({id:"logViewerModal",onClose:M}),n.onclick=()=>{C("live"),W()},a.onclick=()=>{C("files"),F()},i.onchange=()=>{W()},u.onclick=()=>{W()},m.onchange=L,c.addEventListener("keydown",l=>{l.key==="Enter"&&W()}),d.addEventListener("keydown",l=>{l.key==="Enter"&&W()}),g.onchange=()=>{F()},R.onchange=()=>{j()},A.onchange=()=>{j()},S.onclick=()=>{j()},_.onclick=()=>{I?dt(I,"\u5DF2\u590D\u5236\u65E5\u5FD7\u8DEF\u5F84"):h("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u65E5\u5FD7\u6587\u4EF6")},Z.onclick=M,{openLiveLogs:B,openLogFile:P,close:M}}function va(e,t,n){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),i=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),c=document.getElementById("maintModelForm"),m=document.getElementById("maintModelId"),u=document.getElementById("maintModelName"),y=document.getElementById("maintModelDesc"),$=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),A=document.getElementById("cleanDeleteBranches"),S=null,_=[],U=()=>{if(!S)return;let Q=r.value||Xe(S),f=S.adapters?.find(I=>I.name===Q);if(o){let I=!!f?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!I)}let b=S.modelsByAdapter?.[Q]||[];d.innerHTML=b.length>0?b.map(I=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(I.displayName)}</strong>
              <span class="tag mono">${s(I.modelId)}</span>
              <span class="tag">${s(I.source)}</span>
              ${I.description?`<span class="task-id">${s(I.description)}</span>`:""}
            </div>
            ${I.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(I.modelId)}">\u5220\u9664</button>`:'<span class="task-id">\u5185\u7F6E/\u914D\u7F6E</span>'}
          </div>
        `).join(""):'<div class="task-id">\u6682\u65E0\u6A21\u578B\u9879</div>',d.querySelectorAll("[data-del-model]").forEach(I=>{I.onclick=()=>{let w=I.dataset.delModel;(async()=>{try{await e.deleteModel(Q,w),h(`\u5DF2\u79FB\u9664\u81EA\u5B9A\u4E49\u6A21\u578B ${w}`),await t()}catch(L){h(`\u5220\u9664\u5931\u8D25\uFF1A${L.message}`)}})()}})},q=()=>{if(_.length===0){$.innerHTML='<div class="task-id" style="padding:6px;">\u672A\u53D1\u73B0\u6B8B\u7559\u7684\u5DF2\u7EC8\u7ED3\u6216\u65E0\u4E3B Worktree\u3002</div>';return}$.innerHTML=_.map((Q,f)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(Q.worktreePath)}</div>
          <div class="task-id">${s(Q.branchName||"(\u65E0\u5206\u652F)")} \xB7 ${s(Q.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${f}">\u6E05\u7406</button>
      </div>
    `).join(""),$.querySelectorAll("[data-clean-idx]").forEach(Q=>{Q.onclick=()=>{let f=_[Number(Q.dataset.cleanIdx)];f&&(async()=>{try{let b=await e.cleanupOrphanWorktrees([f.worktreePath],A.checked);h(`\u5DF2\u6E05\u7406 ${b.cleaned} \u4E2A\u5DE5\u4F5C\u6811`),await Z()}catch(b){h(`\u6E05\u7406\u5931\u8D25\uFF1A${b.message}`)}})()}})},Z=async()=>{$.innerHTML='<div class="task-id" style="padding:6px;">\u6B63\u5728\u626B\u63CF\u5DE5\u4F5C\u6811\u76EE\u5F55...</div>';try{let Q=await e.listOrphanWorktrees();_=Array.isArray(Q)?Q:[],q()}catch(Q){$.innerHTML=`<div style="color:var(--err);padding:6px;">\u626B\u63CF\u5931\u8D25\uFF1A${s(Q.message)}</div>`}};return We({id:"maintModal",onClose:()=>Pe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Pe("maintModal"),r.onchange=U,o&&(o.onclick=()=>{let Q=r.value||Xe(S);Q&&(o.disabled=!0,o.textContent="\u5237\u65B0\u4E2D...",(async()=>{try{let f=await e.refreshAdapterModels(Q);h(`\u5DF2\u5237\u65B0 ${Q} \u6A21\u578B\u5217\u8868\uFF08${(f.models||[]).length} \u4E2A\uFF09`),await t()}catch(f){h(`\u5237\u65B0\u6A21\u578B\u5931\u8D25\uFF1A${f.message}`)}finally{o.disabled=!1,o.textContent="\u5237\u65B0\u6A21\u578B"}})())}),i&&n&&(i.onclick=()=>{Pe("maintModal"),n()}),g.onclick=()=>{Z()},R.onclick=()=>{(async()=>{try{let Q=await e.cleanupOrphanWorktrees([],A.checked);h(`\u5171\u6E05\u7406 ${Q.cleaned} \u4E2A\u6B8B\u7559\u5DE5\u4F5C\u6811`),await Z()}catch(Q){h(`\u6279\u91CF\u6E05\u7406\u5931\u8D25\uFF1A${Q.message}`)}})()},c.addEventListener("submit",Q=>{Q.preventDefault(),(async()=>{try{let f=r.value||Xe(S);await e.saveModel(f,m.value.trim(),u.value.trim(),y.value.trim()),c.reset(),h("\u6A21\u578B\u9009\u9879\u5DF2\u4FDD\u5B58"),await t()}catch(f){h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${f.message}`)}})()}),{open(Q){S=Q;let f=Xe(Q);r.innerHTML=(Q.adapters||[]).map(b=>`<option value="${s(b.name)}" ${b.name===f?"selected":""}>${s(b.displayName||b.name)}</option>`).join(""),U(),Le("maintModal"),Z()},refresh(Q){S=Q,a.classList.contains("hidden")||U()}}}var Ro=[{value:1,label:"\u5468\u4E00"},{value:2,label:"\u5468\u4E8C"},{value:3,label:"\u5468\u4E09"},{value:4,label:"\u5468\u56DB"},{value:5,label:"\u5468\u4E94"},{value:6,label:"\u5468\u516D"},{value:0,label:"\u5468\u65E5"}],Ft=null,mn=!1,Nt=null,fn=!1;function Ho(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((i,d)=>i-d),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"\u6BCF\u5929";if(a==="1,2,3,4,5")return"\u5DE5\u4F5C\u65E5 (\u5468\u4E00\u81F3\u5468\u4E94)";if(a==="0,6")return"\u5468\u672B (\u5468\u516D\u3001\u5468\u65E5)";let r=[1,2,3,4,5,6,0],o={0:"\u5468\u65E5",1:"\u5468\u4E00",2:"\u5468\u4E8C",3:"\u5468\u4E09",4:"\u5468\u56DB",5:"\u5468\u4E94",6:"\u5468\u516D"};return r.filter(i=>n.includes(i)).map(i=>o[i]).join("\u3001")}function Wo(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">\u23F8 \u505C\u6B62\u6D3E\u53D1</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">\u25B6 \u6062\u590D\u6D3E\u53D1</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5 ${e.testMaxCpuCores===0?"\u6EE1\u6838":`${e.testMaxCpuCores} \u6838`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI \u69FD\u4F4D ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">\u6D4B\u8BD5\u5E76\u53D1 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function ct(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"\u672A\u77E5":"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301",o=e.nextTrigger?`\u4E0B\u6B21\u81EA\u52A8\u89E6\u53D1\uFF1A${e.nextTrigger.displayText} \u2192 ${e.nextTrigger.presetName}`:e.enabled?"\u6682\u65E0\u5DF2\u542F\u7528\u7684\u5B9A\u65F6\u89C4\u5219":"\u6027\u80FD\u8BA1\u5212\u603B\u5F00\u5173\u5DF2\u6682\u505C";a&&(a.textContent=`\u5F53\u524D\u6700\u5927 CPU \u6027\u80FD\uFF1A${r} \xB7 ${o}`);let i=Array.isArray(e?.presets)?e.presets:[],d=Array.isArray(e?.rules)?e.rules:[],c=Array.isArray(e?.recentEvents)?e.recentEvents:[],m=Ft&&i.find(T=>T.id===Ft)||null,u=Nt&&d.find(T=>T.id===Nt)||null,y=i.length>0?i.map(T=>{let W=e.activePresetId===T.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${W?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(T.name)}</strong>
                ${W?'<span class="tag tag-ok">\u5F53\u524D\u751F\u6548</span>':""}
              </div>
              ${T.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(T.description)}</div>`:""}
              <div class="card-meta">${Wo(T)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(T.id)}">\u25B6 \u7ACB\u5373\u5E94\u7528</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(T.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(T.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u521B\u5EFA\u6027\u80FD\u9884\u8BBE\u3002\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F\u300D\u5FEB\u901F\u4F53\u9A8C\uFF0C\u6216\u70B9\u51FB\u300C+ \u65B0\u589E\u9884\u8BBE\u300D\u3002</div>',$=new Map(i.map(T=>[T.id,T])),g=d.length>0?d.map(T=>{let W=$.get(T.presetId),F=T.timeOfDay==="00:00"?"00:00 (\u5348\u591C/24:00)":T.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${T.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(F)}</span>
                <span class="tag">${s(Ho(T.daysOfWeek))}</span>
                <strong style="font-size:12px;">\u2192 ${s(W?W.name:T.presetId)}</strong>
                ${T.notifyOnTrigger?'<span class="tag" title="\u81EA\u52A8\u89E6\u53D1\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5">\u{1F514} \u7CFB\u7EDF\u901A\u77E5</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(T.name||"")}${T.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u89E6\u53D1\uFF1A${je(T.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(T.id)}" data-next-enabled="${T.enabled?"0":"1"}">${T.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(T.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(T.id)}">\u5220\u9664</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">\u5C1A\u672A\u914D\u7F6E\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\u3002</div>',R=c.length>0?c.slice(0,10).map(T=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${T.triggerSource==="schedule"?"tag-branch":""}">${T.triggerSource==="schedule"?"\u5B9A\u65F6\u89E6\u53D1":"\u624B\u52A8\u5E94\u7528"}</span>
            <strong>${s(T.presetName)}</strong>
            <span class="text-muted"> \xB7 ${s(T.summary)}</span>
            ${T.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">\u26A0 ${s(T.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${je(T.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>',A=m?.dispatchPaused===!0?"pause":m?.dispatchPaused===!1?"resume":"keep",S=mn?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${m?`\u7F16\u8F91\u9884\u8BBE\uFF1A${s(m.name)}`:"\u65B0\u589E\u6027\u80FD\u9884\u8BBE"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u9884\u8BBE\u540D\u79F0 *</span>
          <input id="perfPresetName" type="text" value="${s(m?.name||"")}" placeholder="\u5982\uFF1A\u591C\u95F4\u9759\u97F3 75% / \u767D\u5929\u6EE1\u8D1F\u8377" required />
        </label>
        <label class="field">
          <span>\u6D3E\u53D1\u5DE5\u5355\u52A8\u4F5C</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${A==="keep"?"selected":""}>\u4FDD\u6301\u5F53\u524D\u72B6\u6001\u4E0D\u53D8</option>
            <option value="pause" ${A==="pause"?"selected":""}>\u23F8 \u505C\u6B62\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
            <option value="resume" ${A==="resume"?"selected":""}>\u25B6 \u6062\u590D\u81EA\u52A8\u6D3E\u53D1\u5DE5\u5355</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u6700\u5927 CPU \u6027\u80FD %\uFF085~100\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${m?.maxCpuPerformancePercent??""}" placeholder="\u5982 75 \u6216 100" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5 CPU \u6838\u5FC3\u6570\uFF080=\u6EE1\u6838\uFF0C\u7559\u7A7A=\u4E0D\u53D8\uFF09</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${m?.testMaxCpuCores??""}" placeholder="\u5982 8 \u6216 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI \u4F1A\u8BDD\u5E76\u53D1\u69FD\uFF081~32\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${m?.maxConcurrency??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
        <label class="field">
          <span>\u6D4B\u8BD5\u5E76\u53D1\u6570\uFF081~16\uFF0C\u53EF\u9009\uFF09</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${m?.maxConcurrentTestRuns??""}" placeholder="\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" />
        </label>
      </div>
      <label class="field">
        <span>\u8BF4\u660E\u5907\u6CE8\uFF08\u53EF\u9009\uFF09</span>
        <input id="perfPresetDesc" type="text" value="${s(m?.description||"")}" placeholder="\u7B80\u8FF0\u9002\u7528\u573A\u666F" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">\u4FDD\u5B58\u9884\u8BBE</button>
      </div>
    </form>
  `:"",_=u?.daysOfWeek||[1,2,3,4,5],U=fn?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${u?`\u7F16\u8F91\u89C4\u5219\uFF1A${s(u.name||u.timeOfDay)}`:"\u65B0\u589E\u5B9A\u65F6\u89C4\u5219"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">\u53D6\u6D88</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>\u89E6\u53D1\u65F6\u95F4\uFF08\u672C\u5730\u65F6\u95F4\uFF0C00:00 \u5373\u5348\u591C 24:00\uFF09*</span>
          <input id="perfRuleTime" type="time" value="${s(u?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>\u5E94\u7528\u9884\u8BBE *</span>
          <select id="perfRulePreset" required>
            ${i.map(T=>`<option value="${s(T.id)}" ${u?.presetId===T.id?"selected":""}>${s(T.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>\u89C4\u5219\u540D\u79F0\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u9884\u8BBE\u540D\uFF09</span>
        <input id="perfRuleName" type="text" value="${s(u?.name||"")}" placeholder="\u5982\uFF1A\u5DE5\u4F5C\u65E5\u665A\u4E0A\u505C\u6B62\u6D3E\u53D1" />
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
          ${Ro.map(T=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${T.value}" ${_.includes(T.value)?"checked":""} />
              <span>${T.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${u?.notifyOnTrigger??!0?"checked":""} />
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
        <span class="tag">\u5F53\u524D\u6700\u5927 CPU\uFF1A${s(r)}</span>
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
      ${y}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219\uFF08\u6309\u672C\u5730\u65F6\u95F4\u81EA\u52A8\u89E6\u53D1\uFF09</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${i.length===0?'disabled title="\u8BF7\u5148\u521B\u5EFA\u81F3\u5C11\u4E00\u4E2A\u6027\u80FD\u9884\u8BBE"':""}>+ \u65B0\u589E\u5B9A\u65F6\u89C4\u5219</button>
      </div>
      ${g}
      ${U}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>\u6700\u8FD1\u6267\u884C\u8BB0\u5F55</h3>
      </div>
      ${R}
    </div>
  `;let q=n.querySelector("#perfPlanGlobalEnabled");q&&(q.onchange=()=>{t.onSetEnabled(q.checked).then(T=>{t.onShowToast(T.enabled?"\u5DF2\u542F\u7528\u81EA\u52A8\u6027\u80FD\u8BA1\u5212":"\u5DF2\u6682\u505C\u81EA\u52A8\u6027\u80FD\u8BA1\u5212"),ct(T,t)}).catch(T=>t.onShowToast(`\u5207\u6362\u5931\u8D25\uFF1A${T.message}`))});let Z=n.querySelector("#perfApplyTemplateBtn");Z&&(Z.onclick=async()=>{try{let T=i.length>0||d.length>0,W=!1;if(T){if(!await t.onConfirm("\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u6A21\u677F","\u5C06\u8865\u5145\uFF08\u4E0D\u5220\u9664\u5DF2\u6709\u9879\uFF09\u4EE5\u4E0B\u5178\u578B\u89C4\u5219\uFF1A\u5DE5\u4F5C\u65E5 20:00 \u6682\u505C\u6D3E\u53D1\u3001\u6BCF\u5929 00:00 \u6062\u590D\u6D3E\u53D1\u5E76\u8BBE CPU 75% / \u6D4B\u8BD5 8 \u6838\u3001\u5DE5\u4F5C\u65E5 09:00 \u6EE1\u8D1F\u8377 CPU 100% / \u6D4B\u8BD5 12 \u6838\u3001\u5468\u672B 09:00 \u6682\u505C\u6D3E\u53D1\u3002\u662F\u5426\u7EE7\u7EED\uFF1F","\u8F7D\u5165\u6A21\u677F",!1))return;W=!1}let F=await t.onApplyTemplate(W);t.onShowToast("\u5DF2\u8F7D\u5165\u63A8\u8350\u4F5C\u606F\u9884\u8BBE\u4E0E\u5B9A\u65F6\u89C4\u5219\uFF0C\u53EF\u6309\u9700\u5FAE\u8C03"),ct(F,t)}catch(T){t.onShowToast(`\u8F7D\u5165\u6A21\u677F\u5931\u8D25\uFF1A${T.message}`)}});let Q=n.querySelector("#perfAddPresetBtn");Q&&(Q.onclick=()=>{Ft=null,mn=!0,ct(e,t)});let f=n.querySelector("#perfCancelPresetFormBtn");f&&(f.onclick=()=>{Ft=null,mn=!1,ct(e,t)});let b=n.querySelector("#perfPresetForm");b&&(b.onsubmit=async T=>{T.preventDefault();let W=(n.querySelector("#perfPresetName")?.value||"").trim(),F=(n.querySelector("#perfPresetDesc")?.value||"").trim(),j=n.querySelector("#perfPresetDispatch")?.value||"keep",B=(n.querySelector("#perfPresetCpu")?.value||"").trim(),P=(n.querySelector("#perfPresetCores")?.value||"").trim(),M=(n.querySelector("#perfPresetConc")?.value||"").trim(),l=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),p={id:Ft||"",name:W,description:F,dispatchPaused:j==="pause"?!0:j==="resume"?!1:null,maxCpuPerformancePercent:B!==""?Number(B):null,testMaxCpuCores:P!==""?Number(P):null,maxConcurrency:M!==""?Number(M):null,maxConcurrentTestRuns:l!==""?Number(l):null};try{let k=await t.onSavePreset(p);Ft=null,mn=!1,t.onShowToast(`\u5DF2\u4FDD\u5B58\u6027\u80FD\u9884\u8BBE\u300C${W}\u300D`),ct(k,t)}catch(k){t.onShowToast(`\u4FDD\u5B58\u9884\u8BBE\u5931\u8D25\uFF1A${k.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(T=>{T.onclick=async()=>{let W=T.dataset.presetId||"";T.disabled=!0;try{let F=await t.onApplyPreset(W,!1);t.onShowToast(F.record.succeeded?`\u5DF2\u5E94\u7528\u9884\u8BBE\u300C${F.record.presetName}\u300D\uFF1A${F.record.summary}`:`\u9884\u8BBE\u300C${F.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${F.record.errorMessage||F.record.summary}`),ct(F.snapshot,t)}catch(F){t.onShowToast(`\u5E94\u7528\u9884\u8BBE\u5931\u8D25\uFF1A${F.message}`)}finally{T.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(T=>{T.onclick=()=>{Ft=T.dataset.presetId||null,mn=!0,ct(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(T=>{T.onclick=async()=>{try{let W=T.dataset.presetId||"",F=i.find(P=>P.id===W);if(!await t.onConfirm("\u5220\u9664\u6027\u80FD\u9884\u8BBE",`\u786E\u5B9A\u8981\u5220\u9664\u9884\u8BBE\u300C${F?.name||W}\u300D\u5417\uFF1F`,"\u5220\u9664",!0))return;let B=await t.onDeletePreset(W);Ft===W&&(Ft=null,mn=!1),t.onShowToast("\u5DF2\u5220\u9664\u6027\u80FD\u9884\u8BBE"),ct(B,t)}catch(W){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${W.message}`)}}});let I=n.querySelector("#perfAddRuleBtn");I&&(I.onclick=()=>{Nt=null,fn=!0,ct(e,t)});let w=n.querySelector("#perfCancelRuleFormBtn");w&&(w.onclick=()=>{Nt=null,fn=!1,ct(e,t)});let L=T=>{n.querySelectorAll(".perf-rule-day-cb").forEach(W=>{W.checked=T.includes(Number(W.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>L([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>L([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>L([0,6]));let C=n.querySelector("#perfRuleForm");C&&(C.onsubmit=async T=>{T.preventDefault();let W=(n.querySelector("#perfRuleTime")?.value||"").trim(),F=n.querySelector("#perfRulePreset")?.value||"",j=(n.querySelector("#perfRuleName")?.value||"").trim(),B=n.querySelector("#perfRuleNotify")?.checked??!0,P=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(M=>M.checked).map(M=>Number(M.value));try{let M=await t.onSaveRule({id:Nt||"",name:j,enabled:u?.enabled??!0,presetId:F,daysOfWeek:P,timeOfDay:W,notifyOnTrigger:B});Nt=null,fn=!1,t.onShowToast("\u5DF2\u4FDD\u5B58\u5B9A\u65F6\u8BA1\u5212\u89C4\u5219"),ct(M,t)}catch(M){t.onShowToast(`\u4FDD\u5B58\u89C4\u5219\u5931\u8D25\uFF1A${M.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(T=>{T.onclick=async()=>{let W=T.dataset.ruleId||"",F=T.dataset.nextEnabled==="1";try{let j=await t.onToggleRule(W,F);t.onShowToast(F?"\u5DF2\u542F\u7528\u5B9A\u65F6\u89C4\u5219":"\u5DF2\u505C\u7528\u5B9A\u65F6\u89C4\u5219"),ct(j,t)}catch(j){t.onShowToast(`\u64CD\u4F5C\u5931\u8D25\uFF1A${j.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(T=>{T.onclick=()=>{Nt=T.dataset.ruleId||null,fn=!0,ct(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(T=>{T.onclick=async()=>{let W=T.dataset.ruleId||"";if(await t.onConfirm("\u5220\u9664\u5B9A\u65F6\u89C4\u5219","\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u5B9A\u65F6\u6027\u80FD\u8BA1\u5212\u89C4\u5219\u5417\uFF1F","\u5220\u9664",!0))try{let j=await t.onDeleteRule(W);Nt===W&&(Nt=null,fn=!1),t.onShowToast("\u5DF2\u5220\u9664\u5B9A\u65F6\u89C4\u5219"),ct(j,t)}catch(j){t.onShowToast(`\u5220\u9664\u5931\u8D25\uFF1A${j.message}`)}}})}function ya(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">\u6682\u672A\u68C0\u6D4B\u5230\u5DF2\u6CE8\u518C\u8FD0\u884C\u73AF\u5883\u3002</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,i)=>{let d=o.name===t?1:0,c=i.name===t?1:0;if(d!==c)return c-d;let m=o.isAvailable?1:0,u=i.isAvailable?1:0;return m!==u?u-m:o.name.localeCompare(i.name)}).map(o=>{let i=o.displayName?.trim()||o.name,d=!!(t&&o.name===t),c=!!o.capabilities?.supportsLiveProbe,m=!!o.capabilities?.supportsDynamicModelSync,u=!!o.capabilities?.supportsConnectionConfig,y=o.transportKind?`<span class="tag" style="font-size:10px;" title="\u4F20\u8F93\u65B9\u5F0F">${s(o.transportKind)}</span>`:"",$=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">\u9ED8\u8BA4</span>':"",g=c||m||u?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${c?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="\u63A2\u6D3B\u68C0\u67E5 ${s(i)} \u8FDE\u63A5\u72B6\u6001">\u63A2\u6D3B</button>`:""}
           ${m?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="\u5237\u65B0\u5E76\u540C\u6B65 ${s(i)} \u53EF\u7528\u6A21\u578B\u5217\u8868">\u5237\u65B0\u6A21\u578B</button>`:""}
           ${u?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="\u914D\u7F6E ${s(i)} \u8FDE\u63A5">${n?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(i)}: ${o.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}
            </span>
            ${$}
            ${y}
          </div>
          ${g}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function ba(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="\u63A2\u6D3B\u4E2D...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="\u63A2\u6D3B"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="\u5237\u65B0\u4E2D...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="\u5237\u65B0\u6A21\u578B"}))}})}function Do(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Fo(e){return`pwsh -File "${e}"`}function No(e){return`\u8BF7\u5E2E\u6211\u91CD\u65B0\u8FDE\u63A5 AgentBoard\uFF1A\u5728\u5F53\u524D Antigravity \u4F1A\u8BDD\u7EC8\u7AEF\u4E2D\u6267\u884C\u540C\u6B65\u811A\u672C "${e}"\uFF08\u4F8B\u5982 pwsh -File "${e}"\uFF0C\u82E5\u672C\u673A\u672A\u5B89\u88C5 pwsh \u53EF\u6539\u7528 powershell -File "${e}"\uFF09\uFF0C\u5B8C\u6210\u540E\u63A2\u6D3B\u786E\u8BA4\u8FDE\u63A5\u6210\u529F\u3002`}function ka(e,t,n="auto"){let a=t.getBoundingClientRect(),r=window.innerWidth,o=window.innerHeight,i=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,c=e.offsetHeight||0,u=n==="left"||n==="auto"&&a.left+a.width/2<r/2?a.left:a.right-d,y=Math.max(i,r-d-i),$=Math.max(i,Math.min(u,y));e.style.left=`${Math.round($)}px`,e.style.right="auto";let g=a.bottom+6,R=g;if(c>0&&g+c>o-i&&a.top-c-6>=i)R=a.top-c-6;else{let A=c>0?Math.min(c,o-i*2):Math.min(200,o-i*2),S=Math.max(i,o-A-i);R=Math.max(i,Math.min(g,S))}e.style.top=`${Math.round(R)}px`}function ws(e,t,n){let a=t.mergeQueue,r=t.testQueue,o=a?.active,i=a?.queued||[],d=r?.running||[],c=r?.queued||[],m=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,u=o?d.find(q=>q.taskId===o.taskId&&q.kind==="MergeVerify"):void 0,y=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${Kn(o,void 0,u)}
       </div>`:'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u5408\u5165\u7684\u5DE5\u5355</div>',$=i.length>0?i.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${q.queuePosition}</strong> <span class="task-key task-key-sm">#${q.taskId}</span> ${s(q.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${q.blockedByMergeLock?'<span class="tag tag-warn">\u{1F512} \u7B49\u51B2\u7A81\u5355\u89E3\u9501</span>':""}
            ${q.likelyReusableVerification?'<span class="tag tag-hash">\u26A1 \u53EF\u590D\u7528\u9A8C\u8BC1</span>':""}
            ${q.estimatedWaitMs?`<span class="text-muted">\u9884\u8BA1\u7B49 ~${ze(q.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${q.priority}</span>
          </div>
        </div>
      `).join(""):"",g=d.length>0?d.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${q.taskId}</span> <strong>${s(q.taskTitle)}</strong></span>
          </div>
          ${En(q,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">\u5F53\u524D\u65E0\u8FD0\u884C\u4E2D\u7684\u6258\u7BA1\u6D4B\u8BD5</div>',R=c.length>0?c.map(q=>`
        <div class="queue-entry" data-pop-task="${q.taskId}">
          <div class="queue-entry-head">
            <span><strong>\u7B2C ${q.queuePosition} \u4F4D</strong> <span class="task-key task-key-sm">#${q.taskId}</span> ${s(q.taskTitle)}</span>
            <span class="test-progress-meta">${q.estimatedRemainingMs?`\u7EA6\u7B49 ~${ze(q.estimatedRemainingMs)}`:s(q.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",A=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u{1F512} \u5DE5\u5355 <strong>#${a.mergeLockTaskId}</strong> \u6B63\u5728\u4FEE\u590D\u5408\u5E76\u51B2\u7A81\uFF0C\u5DF2\u6682\u505C\u62C9\u53D6\u5176\u4ED6\u5DE5\u5355\u5408\u5165</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">\u624B\u52A8\u89E3\u9501</button>
       </div>`:"",S=(r?.diagnostics||[]).filter(q=>q.severity==="Warning"||q.severity==="Error"),_=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>\u26A0 \u68C0\u6D4B\u5230 ${S.length} \u9879\u6D4B\u8BD5\u6548\u80FD\u544A\u8B66\uFF1A${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">\u67E5\u770B\u753B\u50CF</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">\u{1F500} \u5408\u5E76\u4E0E\u6D4B\u8BD5\u961F\u5217\u5B9E\u51B5</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">\u5171\u4EAB\u5E76\u53D1\u4E0A\u9650 ${d.length}/${m}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">\u{1F9EA} \u6D4B\u8BD5\u753B\u50CF</button>':""}
      </div>
    </div>
    ${A}
    ${_}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u4E32\u884C\u5408\u5E76\u6D41\u6C34\u7EBF</span>
          <span class="column-count">${(o?1:0)+i.length}</span>
        </div>
        ${y}
        ${$?`<div class="text-muted" style="margin-top:4px;">\u7B49\u5F85\u987A\u4F4D\uFF08${i.length}\uFF09</div>${$}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>\u6258\u7BA1\u6D4B\u8BD5\u5E76\u53D1\u69FD</span>
          <span class="column-count">${d.length}/${m} \xB7 \u961F ${c.length}</span>
        </div>
        ${g}
        ${R?`<div class="text-muted" style="margin-top:4px;">\u6392\u961F\u540D\u5355\uFF08${c.length}\uFF09</div>${R}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(q=>{q.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(q.dataset.popTask))}});let U=e.querySelector("#popUnlockMergeBtn");if(U&&a?.mergeLockTaskId){let q=a.mergeLockTaskId;U.onclick=()=>{(async()=>await Ke(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${q} \u7684\u5408\u5E76\u72EC\u5360\u9501\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let q of["popOpenProfilerBtn","popBannerProfilerBtn"]){let Z=e.querySelector(`#${q}`);Z&&n.onOpenTestProfilerModal&&(Z.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function es(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:o,testQueue:i}=t,d=t.hasActiveRepository!==!1&&!!r,c=r?.maxConcurrency??8,m=i?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,u=Math.max(1,r?.totalLogicalProcessors??16),y=r?.testMaxCpuCores??0,$=y>0&&y<u?`${y}/${u}`:`\u4E0D\u9650(${u})`,g=(o||[]).find(P=>P.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",A=Do(t),S=Fo(A),_=No(A),U=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",q=ya(o,U,R),Z=d&&r?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI \u4F1A\u8BDD\u8FD0\u884C\u69FD\u4E0A\u9650</div>
          <div class="text-muted">\u5F53\u524D\u5360\u69FD ${r.activeSlotCount} \u4E2A</div>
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
          <div class="text-muted">\u8FD0\u884C\u4E2D ${i?.activeCount??0} \xB7 \u6392\u961F ${i?.queuedCount??0}</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecTest">-</button>
          <span class="stepper-val">${m}</span>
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
      <span class="text-muted">${d&&r?`${s(r.repositoryName)} (${s(r.baseBranch)})`:"\u65E0\u4ED3\u5E93\u6A21\u5F0F"}</span>
    </div>
    ${Z}
    ${Oo(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">\u6267\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
        ${U?`<span class="text-muted" style="font-size:11px;">\u9ED8\u8BA4\uFF1A${s(U)}</span>`:""}
      </div>
      ${q}
      ${g?`
      <div id="resAntigravityForm" class="${R?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity \u8FDE\u63A5\u914D\u7F6E\uFF08\u53EF\u9009\uFF09</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(_)}">\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(S)}">\u590D\u5236\u811A\u672C\u547D\u4EE4</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          \u4EC5\u5F53\u4F7F\u7528 Antigravity \u65F6\u9700\u8981\u914D\u7F6E\uFF1A\u53EF\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\u5230 Antigravity \u5BF9\u8BDD\u4E2D\u540C\u6B65\uFF0C\u6216\u624B\u52A8\u586B\u5165\u5730\u5740\u4E0E\u4EE4\u724C\uFF1A
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="\u540C\u6B65\u811A\u672C\u7EDD\u5BF9\u8DEF\u5F84">
          ${s(A)}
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
  `;let Q=e.querySelector("#resDecConc");Q&&(Q.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,c-1))});let f=e.querySelector("#resIncConc");f&&(f.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,c+1))});let b=e.querySelector("#resDecTest");b&&(b.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,m-1))});let I=e.querySelector("#resIncTest");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,m+1))});let w=e.querySelector("#resDecCores");w&&(w.onclick=()=>{if(u<=1)return;let P=y<=0||y>=u?u-1:Math.max(1,y-1);n.onUpdateRuntime(void 0,void 0,void 0,P)});let L=e.querySelector("#resIncCores");L&&(L.onclick=()=>{if(y<=0||y>=u)return;let P=y+1>=u?0:y+1;n.onUpdateRuntime(void 0,void 0,void 0,P)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(P=>{P.onclick=()=>{let M=P.dataset.presetId||"";!M||!n.onApplyPerformancePreset||(P.disabled=!0,n.onApplyPerformancePreset(M).finally(()=>{P.disabled=!1}))}});let C=e.querySelector("#resProbeAntigravityBtn");C&&(C.onclick=()=>{n.onProbeAntigravity&&(C.disabled=!0,C.textContent="\u68C0\u6D4B\u4E2D...",n.onProbeAntigravity().finally(()=>{C.disabled=!1,C.textContent="\u91CD\u8FDE\u68C0\u6D4B"}))});let T=e.querySelector("#resToggleConnectBtn"),W=e.querySelector("#resAntigravityForm");T&&W&&(T.onclick=()=>{let P=W.classList.contains("hidden");e.dataset.antigravityConnectOpen=P?"1":"0",W.classList.toggle("hidden",!P),T.textContent=P?"\u6536\u8D77\u914D\u7F6E":"\u8FDE\u63A5\u914D\u7F6E"});let F=e.querySelector("#resCopyChatPromptBtn");F&&(F.onclick=()=>{navigator.clipboard?.writeText(_).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u5BF9\u8BDD\u6307\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u8BF7\u7C98\u8D34\u53D1\u9001\u5230\u4EFB\u610F Antigravity \u5BF9\u8BDD\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u590D\u5236\u53D1\u9001\u5230 Antigravity \u5BF9\u8BDD\uFF1A${_}`)})});let j=e.querySelector("#resCopySyncCmdBtn");j&&(j.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("\u5DF2\u590D\u5236\u811A\u672C\u547D\u4EE4\uFF08\u542B\u7EDD\u5BF9\u8DEF\u5F84\uFF09\uFF0C\u9700\u5728\u5177\u5907 Antigravity \u73AF\u5883\u53D8\u91CF\u7684\u4F1A\u8BDD\u7EC8\u7AEF\u6267\u884C")}).catch(()=>{n.onShowToast?.(`\u8BF7\u624B\u52A8\u6267\u884C\uFF1A${S}`)})});let B=e.querySelector("#resAgSubmitBtn");B&&(B.onclick=()=>{if(!n.onConnectAntigravity)return;let P=e.querySelector("#resAgAddress")?.value.trim()??"",M=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!P||!M){n.onShowToast?.("\u8BF7\u586B\u5199\u670D\u52A1\u5730\u5740\u548C CSRF \u4EE4\u724C");return}B.disabled=!0,B.textContent="\u8FDE\u63A5\u4E2D...",n.onConnectAntigravity({lsAddress:P,csrfToken:M,projectId:l||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{B.disabled=!1,B.textContent="\u8FDE\u63A5"})}),ba(e,n)}function Oo(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"\u672A\u77E5":"\u4E0D\u652F\u6301",a=t.nextTrigger?`\u4E0B\u6B21\uFF1A${t.nextTrigger.displayText} \u2192 ${t.nextTrigger.presetName}`:t.enabled?"\u6682\u65E0\u5F85\u89E6\u53D1\u89C4\u5219":"\u81EA\u52A8\u8BA1\u5212\u5DF2\u505C\u7528",r=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">\u6027\u80FD\u8BA1\u5212 \xB7 \u6700\u5927 CPU ${s(n)}</div>
          <div class="text-muted" style="font-size:11px;">${s(a)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">\u2699 \u7BA1\u7406\u8BA1\u5212</button>
      </div>
      ${r?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${r}</div>`:""}
    </div>
  `}var wa=!1,xe=null;function Rn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function ts(e){if(!xe)return;let t=xe.resolve;xe=null,Pe("pathPickerModal"),t(e)}async function xt(e){if(!xe)return;let t=Rn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55...</div>',t.noticeEl.classList.add("hidden");try{let n=await xe.transport.browseFileSystem({path:e,mode:xe.mode,includeHidden:xe.includeHidden});if(!xe)return;xe.lastResult=n,xe.currentPath=n.currentPath||"",xe.mode==="directory"&&(xe.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u81EA\u52A8\u5B9A\u4F4D\u5230\u6700\u8FD1\u4E0A\u7EA7\u76EE\u5F55\uFF1A${n.currentPath}`:"\u539F\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5207\u6362\u81F3\u78C1\u76D8\u6839\u76EE\u5F55\u5217\u8868\u3002",t.noticeEl.classList.remove("hidden")),Ts()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25\uFF1A${s(n.message)}</div>`}}function Ts(){if(!xe||!xe.lastResult)return;let e=Rn(),t=xe.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!xe.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let i=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${le(i,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{xt(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="\u78C1\u76D8\u4E0E\u6839\u76EE\u5F55">${le("hard-drive",12)}<span>\u6839\u76EE\u5F55</span></button>`,...(t.breadcrumbs||[]).map((o,i,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${i===d.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let i=o.dataset.ppCrumb||"";xt(i==="__roots__"?"__roots__":i)}});let a=xe.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"\u5F53\u524D\u7B5B\u9009\u65E0\u5339\u914D\u76EE\u5F55\u6216\u6587\u4EF6":"\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u5B50\u6587\u4EF6\u5939"}</div>`:(e.listEl.innerHTML=r.map(o=>{let i=!!(xe?.selectedPath&&xe.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),d=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",c=o.isGitRepository?'<span class="tag tag-hash">Git \u4ED3\u5E93</span>':"",m=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",u=o.isDirectory||xe?.mode==="all"?`<button type="button" class="btn btn-xs ${i?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">\u9009\u4E2D</button>`:"",y=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">\u8FDB\u5165</span>':"";return`
          <div class="path-entry-row ${i?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${le(d,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${c}
            </div>
            <div class="path-entry-actions">
              ${m}
              ${y}
              ${u}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">\u76EE\u5F55\u5185\u5BB9\u8D85\u8FC7 500 \u9879\uFF0C\u53EF\u4F7F\u7528\u4E0A\u65B9\u8FC7\u6EE4\u6846\u5FEB\u901F\u5B9A\u4F4D\u3002</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let i=o.dataset.ppRow||"",d=o.dataset.ppDir==="1";o.onclick=()=>{xe&&(d?xt(i):(xe.selectedPath=i,$s(),Ts()))},o.ondblclick=()=>{xe&&(!d||xe.mode==="directory")&&ts(i)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=i=>{i.stopPropagation(),xe&&(xe.selectedPath=o.dataset.ppSelect||"",$s(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let c=(d.dataset.ppRow||"").toLowerCase()===xe?.selectedPath.toLowerCase();d.classList.toggle("is-selected",c)}))}})),$s()}function $s(){if(!xe)return;let e=Rn(),t=xe.selectedPath||xe.currentPath||"";e.selectedPreviewEl.textContent=t||"\u8BF7\u8FDB\u5165\u6216\u9009\u62E9\u4E00\u4E2A\u76EE\u5F55",e.confirmBtn.disabled=!t}function Uo(){if(wa)return;wa=!0;let e=Rn();We({id:"pathPickerModal",onClose:()=>{if(xe){let n=xe.resolve;xe=null,n(null)}}}),e.closeBtn.onclick=()=>ts(null),e.cancelBtn.onclick=()=>ts(null),e.confirmBtn.onclick=()=>{let n=xe?.selectedPath||xe?.currentPath||"";n&&ts(n)},e.goBtn.onclick=()=>{xt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),xt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{xe?.lastResult&&xt(xe.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{xt("__roots__")},e.refreshBtn.onclick=()=>{xe&&xt(xe.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{xe&&(xe.includeHidden=e.hiddenCb.checked,xt(xe.currentPath||"__roots__"))},e.filterInput.oninput=()=>{xe&&(xe.filterText=e.filterInput.value,Ts())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!xe||!xe.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){h("\u8BF7\u8F93\u5165\u65B0\u6587\u4EF6\u5939\u540D\u79F0"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await xe.transport.createDirectory(xe.currentPath,n);e.newFolderWrap.classList.add("hidden"),h(`\u5DF2\u521B\u5EFA\u76EE\u5F55\uFF1A${a.name}`),await xt(a.fullPath)}catch(a){h(`\u521B\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function qo(e,t={}){Uo(),xe&&(xe.resolve(null),xe=null);let n=Rn();return n.titleEl.textContent=t.title||"\u9009\u62E9\u672C\u5730\u76EE\u5F55\u8DEF\u5F84",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{xe={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Le("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),xt(t.initialPath?.trim()||void 0)})}function Hn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"\u6D4F\u89C8\u5E76\u9009\u62E9\u8DEF\u5F84",o.innerHTML=`${le("folder",13)}<span>\u9009\u62E9\u8DEF\u5F84</span>`,o.onclick=()=>{qo(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(i=>{i&&(e.value=i,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function jo(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function $a(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">\u76EE\u5F55</span>':""}function Ta(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"\u4ED3\u5E93\u4F53\u91CF\u8F83\u5927\uFF0C\u5DF2\u5207\u6362\u4E3A\u539F\u5730\u53D7\u5F71\u54CD\u6587\u4EF6\u5907\u4EFD\u6A21\u5F0F\uFF08\u4E32\u884C\u6267\u884C\u4E0E\u6D4B\u8BD5\uFF09";return`<span class="tag tag-warn" title="${s(t)}">\u539F\u5730\u5907\u4EFD</span>`}return""}function ns(e,t,n){let a=t.repositories||[],r=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\u3002\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u5DF2\u6709\u4ED3\u5E93\u6216\u65B0\u5EFA\u4E00\u4E2A\u4ED3\u5E93\u3002</div>':a.map(i=>{let d=!!(r&&i.id===r),c=i.exists?i.loadError?'<span class="tag tag-warn">\u52A0\u8F7D\u5F02\u5E38</span>':i.runningTaskCount>0||i.mergeQueuedCount>0?`<span class="tag tag-hash">\u8FD0\u884C ${i.runningTaskCount}${i.mergeQueuedCount>0?` \xB7 \u5408\u5E76 ${i.mergeQueuedCount}`:""}</span>`:`<span class="tag">\u6D3B\u8DC3 ${i.activeTaskCount}</span>`:'<span class="tag tag-warn">\u76EE\u5F55\u7F3A\u5931</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${s(i.id)}" title="${s(i.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"\u2713 ":""}${s(i.name)} <span class="text-muted" style="font-weight:400;">\xB7 ${s(i.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${$a(i.vcsKind)}
              ${Ta(i)}
              ${(i.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF1A${s(i.defaultAllowedScopes.join(", "))}">\u9650\u8303\u56F4</span>`:""}
              ${i.requireWalkthroughByDefault?'<span class="tag tag-warn" title="\u8BE5\u4ED3\u5E93\u5DF2\u5F00\u542F\u5F3A\u5236 Walkthrough">\u9700WT</span>':""}
              ${i.requireParentAuditRound===!1?'<span class="tag" title="\u8BE5\u4ED3\u5E93\u5DF2\u5173\u95ED\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21">\u514D\u5BA1\u8BA1</span>':""}
              ${c}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(i.path)}</div>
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(i=>{i.onclick=()=>{let d=i.dataset.switchRepo||"";if(!d||d===r){e.classList.add("hidden");return}i.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Sa(e,t,n,a){let r=t.adapters||[],o=t.userConfig,i=o?.defaultAdapter||"auto",d=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",c=[`<option value="auto"${i==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${d?`\uFF08\u5F53\u524D\uFF1A${s(d)}\uFF09`:""}</option>`,...r.map(S=>{let _=S.displayName||S.name,U=S.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE";return`<option value="${s(S.name)}"${i===S.name?" selected":""}>${s(_)} (${U})</option>`})].join(""),m=r.map(S=>`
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
          <div class="card-meta">${m||'<span class="text-muted">\u6682\u65E0\u9002\u914D\u5668</span>'}</div>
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
  `,Hn(e.querySelector("#emptyAddRepoPath"),n,{title:"\u9009\u62E9\u672C\u5730 Git \u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!1}),Hn(e.querySelector("#emptyCreateRepoPath"),n,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let u=e.querySelector("#emptyAddRepoForm");u.onsubmit=S=>{S.preventDefault();let _=e.querySelector("#emptyAddRepoBtn"),U=e.querySelector("#emptyAddRepoPath").value.trim(),q=e.querySelector("#emptyAddRepoName").value.trim(),Z=e.querySelector("#emptyAddRepoBranch").value.trim(),Q=e.querySelector("#emptyAddInitGit").checked;U&&(_.disabled=!0,_.textContent="\u6DFB\u52A0\u4E2D...",n.addOrCreateRepository({path:U,name:q||void 0,baseBranch:Z||void 0,createDirectory:!1,initializeGit:Q,createInitialCommit:!0,activate:!0}).then(async f=>{h(`\u5DF2\u6DFB\u52A0\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{h(`\u6DFB\u52A0\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{_.disabled=!1,_.textContent="\u6DFB\u52A0\u5E76\u8FDB\u5165\u770B\u677F"}))};let y=e.querySelector("#emptyCreateRepoForm");y.onsubmit=S=>{S.preventDefault();let _=e.querySelector("#emptyCreateRepoBtn"),U=e.querySelector("#emptyCreateRepoPath").value.trim(),q=e.querySelector("#emptyCreateRepoName").value.trim(),Z=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",Q=e.querySelector("#emptyCreateInitCommit").checked;U&&(_.disabled=!0,_.textContent="\u521B\u5EFA\u4E2D...",n.addOrCreateRepository({path:U,name:q||void 0,baseBranch:Z,createDirectory:!0,initializeGit:!0,createInitialCommit:Q,activate:!0}).then(async f=>{h(`\u5DF2\u65B0\u5EFA\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${f.repository.name}`),await a.onRepositoryChanged()}).catch(f=>{h(`\u65B0\u5EFA\u4ED3\u5E93\u5931\u8D25\uFF1A${f.message}`)}).finally(()=>{_.disabled=!1,_.textContent="\u65B0\u5EFA\u5E76\u8FDB\u5165\u770B\u677F"}))};let $=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),A=yt(R,{transport:n,boardState:t,adapterName:g.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u6309\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{A.setState({adapterName:g.value})},$.onsubmit=S=>{S.preventDefault();let _=g.value,U=A.getValue();n.updateUserConfig({defaultAdapter:_,defaultModel:U}).then(async()=>{h("\u5DF2\u4FDD\u5B58\u9010\u7528\u6237\u9ED8\u8BA4\u6267\u884C\u73AF\u5883\u914D\u7F6E"),await a.onUserConfigUpdated()}).catch(q=>{h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${q.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function Ma(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),r=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),i="repos",d=null,c=[],m=null,u=null,y=[],$=()=>{for(let U of y)U.destroy();y=[]},g=()=>{$(),Pe("repoManagerModal")};We({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,r.onclick=()=>{i="repos";try{A()}catch(U){h(`\u6E32\u67D3\u4ED3\u5E93\u914D\u7F6E\u9762\u677F\u5931\u8D25\uFF1A${U.message}`)}},o.onclick=()=>{i="user";try{A()}catch(U){h(`\u6E32\u67D3\u4ED3\u5E93\u914D\u7F6E\u9762\u677F\u5931\u8D25\uFF1A${U.message}`)}};async function R(U){d=U;try{let q=await e.listRepositories();c=q.repositories||[],m=q.activeRepositoryId||null,u=q.userConfig||U?.userConfig||null}catch{c=U?.repositories||[],m=U?.activeRepositoryId||null,u=U?.userConfig||null}try{A()}catch(q){h(`\u6E32\u67D3\u4ED3\u5E93\u914D\u7F6E\u9762\u677F\u5931\u8D25\uFF1A${q.message}`)}}function A(){r.classList.toggle("active",i==="repos"),o.classList.toggle("active",i==="user"),i==="repos"?S():_()}function S(){$();let U=d?.adapters||[],q=c.length===0?'<div class="text-muted" style="padding:12px 0;">\u5F53\u524D\u5C1A\u672A\u767B\u8BB0\u4EFB\u4F55 Git \u4ED3\u5E93\uFF0C\u8BF7\u5728\u4E0B\u65B9\u6DFB\u52A0\u5DF2\u6709\u76EE\u5F55\u6216\u65B0\u5EFA\u4ED3\u5E93\u3002</div>':c.map(f=>{let b=!!(m&&f.id===m),I=f.configuredDefaultAdapter||"",w=[`<option value=""${I?"":" selected"}>\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4${u?.effectiveDefaultAdapter?`\uFF08${s(u.effectiveDefaultAdapter)}\uFF09`:""}</option>`,...U.map(W=>{let F=W.displayName||W.name;return`<option value="${s(W.name)}"${I.toLowerCase()===W.name.toLowerCase()?" selected":""}>${s(F)}\uFF08${W.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),L=!!(f.configuredDefaultAdapter||f.configuredDefaultModel),C=f.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",T=f.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${b?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(f.name)}</strong>
                <span class="tag">${s(f.baseBranch||"main")}</span>
                ${$a(f.vcsKind)}
                ${Ta(f)}
                ${L?`<span class="tag tag-plan" title="\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF1A${s(C)} / ${s(T)}">\u4ED3\u7EA7\u6A21\u578B</span>`:""}
                ${b?'<span class="tag tag-hash">\u5F53\u524D\u6D3B\u8DC3</span>':""}
                ${f.exists?"":'<span class="tag tag-warn">\u76EE\u5F55\u4E0D\u5B58\u5728</span>'}
                ${f.loadError?`<span class="tag tag-warn" title="${s(f.loadError)}">\u5F02\u5E38</span>`:""}
                <span class="text-muted" style="font-size:11px;">\u6D3B\u8DC3 ${f.activeTaskCount} \xB7 \u8FD0\u884C ${f.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">\u4EE3\u7801\u76EE\u5F55\uFF1A${s(f.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">\u9694\u79BB\u6570\u636E\uFF1A${s(f.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6267\u884C\u73AF\u5883</span>
                  <select data-mgr-default-adapter="${s(f.id)}">${w}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u652F\u6301 Pro / Flash / Lite\uFF09</span>
                  <div data-mgr-default-model-host="${s(f.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(f.id)}" title="\u4FDD\u5B58\u6B64\u4ED3\u5E93\u9ED8\u8BA4\u6A21\u578B\u5E76\u81EA\u52A8\u540C\u6B65\u672A\u5F00\u59CB\u5DE5\u5355">\u4FDD\u5B58\u6A21\u578B</button>
                  ${L?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(f.id)}" title="\u6E05\u9664\u4ED3\u5E93\u7EA7\u6A21\u578B\u8986\u5199\uFF0C\u6062\u590D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4">\u6062\u590D\u9ED8\u8BA4</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">\u5F53\u524D\u751F\u6548\u9ED8\u8BA4\uFF1A<code>${s(C)}</code> / <code>${s(T)}</code>\uFF08\u4FEE\u6539\u540E\u5C06\u81EA\u52A8\u540C\u6B65\u672C\u4ED3\u4F7F\u7528\u9ED8\u8BA4\u9879\u7684\u672A\u5F00\u59CB\u5DE5\u5355\uFF09</div>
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
              ${b?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(f.id)}">\u5207\u6362</button>`}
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
    `;for(let f of c){let b=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(f.id)}"]`),I=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(f.id)}"]`),w=a.querySelector(`[data-mgr-save-model="${CSS.escape(f.id)}"]`),L=a.querySelector(`[data-mgr-reset-model="${CSS.escape(f.id)}"]`);if(!b||!I||!w)continue;let C=yt(I,{transport:e,boardState:d,adapterName:b.value||"auto",value:f.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(C),b.onchange=()=>{C.setState({adapterName:b.value||"auto"})},w.onclick=()=>{w.disabled=!0,w.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(f.id,{defaultAdapter:b.value,defaultModel:C.getValue()}).then(async T=>{c=T.repositories||c;let W=T.syncedTaskCount??0,F=W>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${W} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u5DF2\u4FDD\u5B58\u300C${T.repository.name}\u300D\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E${F}`),await t.onUserConfigUpdated(),S()}).catch(T=>{h(`\u4FDD\u5B58\u4ED3\u5E93\u6A21\u578B\u914D\u7F6E\u5931\u8D25\uFF1A${T.message}`)}).finally(()=>{w.disabled=!1,w.textContent="\u4FDD\u5B58\u6A21\u578B"})},L&&(L.onclick=()=>{L.disabled=!0,e.updateRepositorySettings(f.id,{defaultAdapter:"",defaultModel:""}).then(async T=>{c=T.repositories||c;let W=T.syncedTaskCount??0,F=W>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${W} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u5DF2\u6062\u590D\u300C${T.repository.name}\u300D\u8DDF\u968F\u7528\u6237\u9ED8\u8BA4\u6A21\u578B${F}`),await t.onUserConfigUpdated(),S()}).catch(T=>{h(`\u6062\u590D\u9ED8\u8BA4\u5931\u8D25\uFF1A${T.message}`)}).finally(()=>{L.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(f=>{f.onchange=()=>{let b=f.dataset.mgrWtToggle||"";if(!b)return;let I=f.checked;f.disabled=!0,e.updateRepositorySettings(b,{requireWalkthrough:I}).then(async w=>{c=w.repositories||c,h(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${w.repository.name}\u300D${I?"\u5F00\u542F":"\u5173\u95ED"}\u9ED8\u8BA4 Walkthrough \u8981\u6C42`),await t.onUserConfigUpdated()}).catch(w=>{f.checked=!I,h(`\u66F4\u65B0\u4ED3\u5E93 Walkthrough \u5F00\u5173\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(f=>{f.onchange=()=>{let b=f.dataset.mgrAuditToggle||"";if(!b)return;let I=f.checked;f.disabled=!0,e.updateRepositorySettings(b,{requireParentAuditRound:I}).then(async w=>{c=w.repositories||c,h(`\u5DF2\u4E3A\u4ED3\u5E93\u300C${w.repository.name}\u300D${I?"\u5F00\u542F":"\u5173\u95ED"}\u7236\u5355\u6536\u5C3E\u524D\u72EC\u7ACB\u5BA1\u8BA1\u8F6E\u6B21`),await t.onUserConfigUpdated()}).catch(w=>{f.checked=!I,h(`\u66F4\u65B0\u7236\u5355\u72EC\u7ACB\u5BA1\u8BA1\u5F00\u5173\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(f=>{let b=f.dataset.mgrReviewPolicy||"",I=f.value;f.dataset.prev=I,f.onchange=()=>{if(!b)return;let w=f.value,L=f.dataset.prev||"Agent";f.disabled=!0,e.updateRepositorySettings(b,{reviewPolicy:w}).then(async C=>{c=C.repositories||c,f.dataset.prev=w,h(`\u5DF2\u5C06\u300C${C.repository.name}\u300D\u6700\u4F4E\u5BA1\u9605\u7B56\u7565\u8BBE\u4E3A ${w}`),await t.onUserConfigUpdated()}).catch(C=>{f.value=L,h(`\u66F4\u65B0\u5BA1\u9605\u7B56\u7565\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(f=>{let b=f.dataset.mgrScopeMode||"",I=f.value;f.dataset.prev=I,f.onchange=()=>{if(!b)return;let w=f.value,L=f.dataset.prev||"EnforceWhenDeclared";f.disabled=!0,e.updateRepositorySettings(b,{scopeEnforcement:w}).then(async C=>{c=C.repositories||c,f.dataset.prev=w,h(`\u5DF2\u5C06\u300C${C.repository.name}\u300D\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u8BBE\u4E3A ${w}`),await t.onUserConfigUpdated()}).catch(C=>{f.value=L,h(`\u66F4\u65B0\u8303\u56F4\u6821\u9A8C\u6A21\u5F0F\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(f=>{let b=f.dataset.mgrIsolationMode||"",I=f.value;f.dataset.prev=I,f.onchange=()=>{if(!b)return;let w=f.value,L=f.dataset.prev||"Auto";f.disabled=!0,e.updateRepositorySettings(b,{workspaceIsolationMode:w}).then(async C=>{c=C.repositories||c,f.dataset.prev=w,h(`\u5DF2\u5C06\u300C${C.repository.name}\u300D\u9694\u79BB\u7B56\u7565\u8BBE\u4E3A ${w}`),await t.onUserConfigUpdated(),await R(d)}).catch(C=>{f.value=L,h(`\u66F4\u65B0\u9694\u79BB\u7B56\u7565\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(f=>{f.onchange=()=>{let b=f.dataset.mgrSelfExpand||"";if(!b)return;let I=f.checked;f.disabled=!0,e.updateRepositorySettings(b,{allowAgentSelfExpandScope:I}).then(async w=>{c=w.repositories||c,h(`\u5DF2\u4E3A\u300C${w.repository.name}\u300D${I?"\u5141\u8BB8":"\u7981\u6B62"}\u4EE3\u7406\u81EA\u6279\u6269\u8303\u56F4`),await t.onUserConfigUpdated()}).catch(w=>{f.checked=!I,h(`\u66F4\u65B0\u81EA\u6279\u6269\u8303\u56F4\u5F00\u5173\u5931\u8D25\uFF1A${w.message}`)}).finally(()=>{f.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(f=>{let b=f.dataset.mgrSaveScopes||"",I=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(b)}"]`),w=()=>{if(!b||!I)return;let L=jo(I.value);f.disabled=!0,f.textContent="\u4FDD\u5B58\u4E2D...",e.updateRepositorySettings(b,{defaultAllowedScopes:L}).then(async C=>{c=C.repositories||c;let T=C.repository.defaultAllowedScopes||[];I.value=T.join(", "),h(T.length>0?`\u5DF2\u4FDD\u5B58\u300C${C.repository.name}\u300D\u9ED8\u8BA4\u5141\u8BB8\u8303\u56F4\uFF08${T.length} \u6761\uFF09`:`\u5DF2\u6E05\u7A7A\u300C${C.repository.name}\u300D\u9ED8\u8BA4\u4FEE\u6539\u8303\u56F4\u9650\u5236`),await t.onUserConfigUpdated()}).catch(C=>{h(`\u4FDD\u5B58\u9ED8\u8BA4\u8303\u56F4\u5931\u8D25\uFF1A${C.message}`)}).finally(()=>{f.disabled=!1,f.textContent="\u4FDD\u5B58\u8303\u56F4"})};f.onclick=w,I&&(I.onkeydown=L=>{L.key==="Enter"&&(L.preventDefault(),w())})}),a.querySelectorAll("[data-mgr-switch]").forEach(f=>{f.onclick=()=>{let b=f.dataset.mgrSwitch||"";b&&(f.disabled=!0,e.switchRepository(b).then(async I=>{h(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${I.repository.name}`),g(),await t.onRepositoryChanged()}).catch(I=>{h(`\u5207\u6362\u5931\u8D25\uFF1A${I.message}`),f.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(f=>{f.onclick=()=>{let b=f.dataset.mgrRemove||"",I=f.dataset.mgrName||b;b&&(async()=>{if(await Ke(`\u786E\u5B9A\u5C06\u4ED3\u5E93\u300C${I}\u300D\u4ECE AgentBoard \u770B\u677F\u5217\u8868\u4E2D\u79FB\u9664\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u78C1\u76D8\u4E0A\u7684\u4EE3\u7801\u76EE\u5F55\u548C\u5386\u53F2\u6570\u636E\u5E93\uFF0C\u540E\u7EED\u53EF\u968F\u65F6\u91CD\u65B0\u6DFB\u52A0\uFF09`,"\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0","\u786E\u8BA4\u79FB\u9664",!0))try{await e.removeRepository(b,!1),h(`\u5DF2\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${I}`),await t.onRepositoryChanged(),await R(d)}catch(L){let C=L.message;if(C.includes("force=true"))try{if(!await Ke(`${C}

\u662F\u5426\u5F3A\u5236\u4ECE\u770B\u677F\u5217\u8868\u79FB\u9664\uFF1F`,"\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93","\u5F3A\u5236\u79FB\u9664",!0))return;await e.removeRepository(b,!0),h(`\u5DF2\u5F3A\u5236\u79FB\u9664\u4ED3\u5E93\u767B\u8BB0\uFF1A${I}`),await t.onRepositoryChanged(),await R(d)}catch(T){h(`\u5F3A\u5236\u79FB\u9664\u5931\u8D25\uFF1A${T.message}`)}else h(`\u79FB\u9664\u5931\u8D25\uFF1A${C}`)}})()}});let Z=a.querySelector("#mgrRepoPath");Hn(Z,e,{title:"\u9009\u62E9\u6216\u65B0\u5EFA\u4ED3\u5E93\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let Q=a.querySelector("#mgrAddRepoForm");Q.onsubmit=f=>{f.preventDefault();let b=a.querySelector("#mgrAddRepoSubmitBtn"),I=a.querySelector("#mgrRepoPath").value.trim(),w=a.querySelector("#mgrRepoName").value.trim(),L=a.querySelector("#mgrRepoBranch").value.trim(),C=a.querySelector("#mgrVcsKind")?.value||"Auto",T=a.querySelector("#mgrIsolationMode")?.value||"Auto",W=a.querySelector("#mgrCreateDir").checked,F=a.querySelector("#mgrInitGit").checked||W&&(C==="Auto"||C==="Git"),j=a.querySelector("#mgrInitCommit").checked;I&&(b.disabled=!0,b.textContent="\u5904\u7406\u4E2D...",e.addOrCreateRepository({path:I,name:w||void 0,baseBranch:L||void 0,vcsKind:C,workspaceIsolationMode:T,createDirectory:W,initializeGit:F,createInitialCommit:j,activate:!0}).then(async B=>{h(`\u5DF2\u767B\u8BB0\u5E76\u5207\u6362\u5230\u4ED3\u5E93\uFF1A${B.repository.name}`),g(),await t.onRepositoryChanged()}).catch(B=>{h(`\u767B\u8BB0\u4ED3\u5E93\u5931\u8D25\uFF1A${B.message}`)}).finally(()=>{b.disabled=!1,b.textContent="+ \u767B\u8BB0\u5E76\u5207\u6362"}))}}function _(){$();let U=u,q=d?.adapters||[],Z=U?.defaultAdapter||"auto",Q=U?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"",f=[`<option value="auto"${Z==="auto"?" selected":""}>\u81EA\u52A8\u9009\u62E9\u53EF\u7528\u8FD0\u884C\u73AF\u5883${Q?`\uFF08\u5F53\u524D\u751F\u6548\uFF1A${s(Q)}\uFF09`:""}</option>`,...q.map(F=>{let j=F.displayName||F.name;return`<option value="${s(F.name)}"${Z===F.name?" selected":""}>${s(j)}\uFF08${F.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),b=F=>[`<option value=""${!F||F==="auto"?" selected":""}>\u8DDF\u968F\u9ED8\u8BA4\u6267\u884C\u73AF\u5883${Q?`\uFF08${s(Q)}\uFF09`:""}</option>`,...q.map(j=>{let B=j.displayName||j.name;return`<option value="${s(j.name)}"${F.toLowerCase()===j.name.toLowerCase()?" selected":""}>${s(B)}\uFF08${j.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"}\uFF09</option>`})].join(""),I=rn.map(F=>{let B=U?.modelTiers?.[F.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${F.badgeClass}">${s(F.label.toUpperCase())}</span>
              <strong>${s(F.label)} \u6863\u4F4D</strong>
              <span class="text-muted" style="font-size:11px;">${s(F.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${F.key}" title="\u6E05\u7A7A\u8BE5\u6863\u4F4D\u81EA\u5B9A\u4E49\u914D\u7F6E">\u91CD\u7F6E</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\uFF08Harness\uFF09</span>
              <select id="ucTierAdapter_${F.key}">${b(B)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>\u5B9E\u9645\u6A21\u578B</span>
              <div id="ucTierModelHost_${F.key}"></div>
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
          <div class="stack-sm">${I}</div>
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
    `;let w=a.querySelector("#ucDefaultAdapter"),L=yt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:d,adapterName:w.value,value:U?.defaultModel||"",allowEmpty:!0,emptyLabel:"\uFF08\u7559\u7A7A / \u4F7F\u7528\u5404\u73AF\u5883\u9ED8\u8BA4\u6A21\u578B\uFF09",includeTierOptions:!0,allowCustom:!0});y.push(L);let C={};for(let F of rn){let j=a.querySelector(`#ucTierAdapter_${F.key}`),B=a.querySelector(`#ucTierModelHost_${F.key}`),P=U?.modelTiers?.[F.key],M=j.value||w.value||"auto",l=yt(B,{transport:e,boardState:d,adapterName:M,value:P?.model||"",allowEmpty:!0,emptyLabel:`\uFF08\u7559\u7A7A / \u8DDF\u968F ${F.label} \u73AF\u5883\u9ED8\u8BA4\uFF09`,includeTierOptions:!1,allowCustom:!0});y.push(l),C[F.key]={adapterSelect:j,modelSelector:l},j.onchange=()=>{let k=j.value||w.value||"auto",D=k==="auto"?U?.effectiveDefaultAdapter||d?.config?.defaultAdapter||"":k,O=d?.modelsByAdapter?.[D]||[],N=l.getValue(),J=!N||O.some(re=>re.modelId.toLowerCase()===N.toLowerCase());l.setState({adapterName:k,value:J?N:O[0]?.modelId||""})};let p=a.querySelector(`[data-clear-tier="${F.key}"]`);p&&(p.onclick=()=>{j.value="",l.setState({adapterName:w.value||"auto",value:""})})}w.onchange=()=>{L.setState({adapterName:w.value});for(let F of rn){let j=C[F.key];j.adapterSelect.value||j.modelSelector.setState({adapterName:w.value||"auto"})}};let T=a.querySelector("#ucDefaultWorktreeRoot");Hn(T,e,{title:"\u9009\u62E9\u9ED8\u8BA4 Worktree \u6839\u76EE\u5F55",mode:"directory",allowCreateFolder:!0});let W=a.querySelector("#userConfigForm");W.onsubmit=F=>{F.preventDefault();let j=a.querySelector("#ucSaveBtn"),B=w.value,P=L.getValue(),M=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),l=a.querySelector("#ucServerHost").value.trim(),p=Number(a.querySelector("#ucServerPort").value)||18490,k=a.querySelector("#ucUpdateFeedUrl").value,D={pro:{adapterName:C.pro.adapterSelect.value,model:C.pro.modelSelector.getValue()},flash:{adapterName:C.flash.adapterSelect.value,model:C.flash.modelSelector.getValue()},lite:{adapterName:C.lite.adapterSelect.value,model:C.lite.modelSelector.getValue()}};j.disabled=!0,e.updateUserConfig({defaultAdapter:B,defaultModel:P,modelTiers:D,defaultWorktreeRoot:M,serverHost:l,serverPort:p,updateFeedUrl:k.trim()}).then(async O=>{u=O,d&&(d.userConfig=O);let N=O.syncedTaskCount??0,J=N>0?`\uFF08\u5DF2\u540C\u6B65\u66F4\u65B0 ${N} \u4E2A\u672A\u5F00\u59CB\u5DE5\u5355\uFF09`:"";h(`\u9010\u7528\u6237\u914D\u7F6E\u4E0E\u6A21\u578B\u6863\u4F4D\u5DF2\u4FDD\u5B58${J}`),await t.onUserConfigUpdated(),_()}).catch(O=>{h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${O.message}`)}).finally(()=>{j.disabled=!1})}}return{open(U,q="repos"){i=q,Le("repoManagerModal"),R(U)},close:g}}function xa(e,t,n,a){let r=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),c=document.getElementById("schName"),m=document.getElementById("schKind"),u=document.getElementById("schIntervalWrap"),y=document.getElementById("schCronWrap"),$=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),A=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),_=document.getElementById("schTitleTemplate"),U=document.getElementById("schDesc"),q=document.getElementById("schPriority"),Z=document.getElementById("schMode"),Q=document.getElementById("schWorkflowWrap"),f=document.getElementById("schWorkflowId"),b=document.getElementById("schWorkflowMeta"),I=document.getElementById("schWorkflowInputsHost"),w=document.getElementById("schAutoMerge"),L=document.getElementById("schTierShortcutHost"),C=document.getElementById("schAdapter"),T=document.getElementById("schModelSelectorHost"),W=document.getElementById("schPreset"),F=document.getElementById("schTagPicker"),j=document.getElementById("schEnabled"),B=document.getElementById("schPublish"),P=null,M=null,l=new Set,p=null,k=[],D=[],O={},N=0,J=()=>{let K=m.value==="Cron";u.classList.toggle("hidden",K),y.classList.toggle("hidden",!K)},re=async(K,G=!0)=>{try{let x=Z.value==="Workflow";if(Q.classList.toggle("hidden",!x),!x){b.textContent="",I.classList.add("hidden"),I.innerHTML="";return}let V=++N;O=G?{...O,...gt(I)}:{};let z=K!==void 0?K||"":f.value;z&&!Array.from(f.options).some(ee=>ee.value===z)&&(f.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(z)}">${s(z)}</option>`,f.value=z);try{k=await Lt(e,P?.activeRepositoryId)}catch{k=[]}if(V!==N)return;f.innerHTML=Ct(k,z),f.value=z;let Y=k.find(ee=>ee.canonicalRef===z);if(b.textContent=Y?[Y.description,Y.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!z){D=[],I.classList.add("hidden"),I.innerHTML="";return}I.classList.remove("hidden"),I.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{D=await At(e,z)}catch{D=[]}if(V!==N)return;I.innerHTML=Ut(D,O,!1,"sch")}catch{}},me=()=>{ln(L,P,{adapterName:C.value,model:p?.getValue()||""},{onSelectTier:(K,G)=>{if(C.value==="auto")ge("auto",K);else if(G.isConfigured){let x=(P?.adapters||[]).find(V=>V.name.toLowerCase()===G.adapterName.toLowerCase());x&&(C.value=x.name),ge(C.value,G.model)}else ge(C.value,K),h(`${K.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u5B9E\u9645 Harness \u4E0E\u6A21\u578B`);me()},onOpenTierConfig:a})},ge=(K,G)=>{if(!P)return;let x=K==="auto",V=x?Xe(P):K,z=P.modelsByAdapter?.[V]||[],Y=G??(x?"flash":P.config.defaultModel||z[0]?.modelId||"pro");p?p.setState({boardState:P,adapterName:K,value:Y,includeTierOptions:x}):p=yt(T,{transport:e,boardState:P,adapterName:K,value:Y,allowEmpty:!1,includeTierOptions:x,allowCustom:!0,onChange:()=>me()}),me()},Ie=(K,G,x)=>{if(!P)return;let V=Xe(P),z=P.adapters||[],Y=[`<option value="auto">\u81EA\u52A8\uFF08\u8DDF\u968F\u7528\u6237\u6863\u4F4D / \u9ED8\u8BA4\u73AF\u5883\uFF1A${s(V)}\uFF09</option>`,...z.map(ke=>`<option value="${s(ke.name)}">${s(ke.displayName||ke.name)} (${ke.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`)];K&&K!=="auto"&&!z.some(ke=>ke.name===K)&&Y.push(`<option value="${s(K)}">${s(K)}</option>`),C.innerHTML=Y.join("");let ee=K||V;C.value=ee,ge(ee,G);let ie=[...new Set(["default",...P.config?.verifyPresets||[],"skip"])];W.innerHTML=ie.map(ke=>`<option value="${s(ke)}">${ke==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ke==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ke)}</option>`).join(""),W.value=x||"default";let Me=Mt(P.snapshot?.tags||[]);if(Me.length===0){F.innerHTML='<div class="empty-col">\u6682\u65E0\u6807\u7B7E</div>';return}F.innerHTML=Me.map(({tag:ke,depth:Ce})=>`
      <label class="picker-row" style="padding-left:${Ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${ke.id}" ${l.has(ke.id)?"checked":""} />
        <span class="color-dot" style="background:${s(ke.color)};"></span>
        <span class="picker-text">${s(ke.name)}</span>
      </label>
    `).join(""),F.querySelectorAll("[data-sch-tag]").forEach(ke=>{ke.onchange=()=>{let Ce=Number(ke.dataset.schTag);ke.checked?l.add(Ce):l.delete(Ce)}})},te=()=>{M=null,l=new Set,d.textContent="\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1",i.reset(),m.value="Interval",$.value="60",g.value="0 9 * * *",R.value="",A.value="",S.value="0",q.value="50",Z.value="AutoImplement",f.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value="",D=[],O={},w.value=P?.config.autoMergeByDefault===!1?"false":"true",j.checked=!0,B.checked=!0,J(),re("",!1),Ie()},pe=K=>{if(M=K.id,l=new Set(K.tagIds||[]),d.textContent=`\u7F16\u8F91\u5B9A\u65F6\u4EFB\u52A1 #${K.id}\uFF1A${K.name}`,c.value=K.name,m.value=K.scheduleKind,$.value=String(K.intervalMinutes||60),g.value=K.cronExpression||"0 9 * * *",R.value="",A.value=K.precheckCommand||"",S.value=String(typeof K.precheckTimeoutSeconds=="number"&&K.precheckTimeoutSeconds>=0?K.precheckTimeoutSeconds:0),_.value=K.taskTitleTemplate,U.value=K.taskDescription||"",q.value=String(K.priority),!Array.from(Z.options).some(x=>x.value===K.executionMode)&&K.executionMode){let x=document.createElement("option");x.value=K.executionMode,x.textContent=K.executionMode,x.hidden=!0,Z.appendChild(x)}Z.value=K.executionMode||"AutoImplement";let G=K.workflowId||"";f.innerHTML=G?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(G)}">${s(G)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',f.value=G,w.value=K.autoMerge?"true":"false",j.checked=K.enabled,B.checked=K.publishImmediately,O=K.workflowInputs?{...K.workflowInputs}:{},J(),re(G,!0),Ie(K.adapterName,K.model,K.verifyPreset)},se=K=>{if(K.scheduleKind==="Cron")return`Cron: ${K.cronExpression||"-"}`;let G=K.intervalMinutes;return G%1440===0?`\u6BCF ${G/1440} \u5929`:G%60===0?`\u6BCF ${G/60} \u5C0F\u65F6`:`\u6BCF ${G} \u5206\u949F`},ce=K=>{let G=!!(K.precheckCommand&&K.precheckCommand.trim()),x=K.lastPrecheckOutcome&&K.lastPrecheckOutcome!=="None";if(!G&&!x&&(K.healthySkipCount||0)<=0)return"";let V=kn(K.lastPrecheckOutcome),z=K.precheckTimeoutSeconds>0?`${K.precheckTimeoutSeconds}s`:"\u4E0D\u9650\u65F6",Y=K.lastPrecheckAtUtc?`<span class="text-muted">\u6700\u8FD1\u68C0\u67E5\uFF1A${s(je(K.lastPrecheckAtUtc))}</span>`:"",ee=G?`<div class="schedule-precheck-cmd" title="${s(K.precheckCommand)}">\u547D\u4EE4 (${z})\uFF1A${s(K.precheckCommand)}</div>`:"",ie=K.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(K.lastPrecheckSummary)}">${s(K.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${V.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${V.tagClass}">${s(V.label)}</span>
            <span class="tag">\u5065\u5EB7\u8DF3\u8FC7 ${K.healthySkipCount||0} \u6B21</span>
          </span>
          ${Y}
        </div>
        ${ee}
        ${ie}
      </div>
    `},oe=()=>{if(!P)return;let K=P.snapshot?.scheduledTasks||[];if(K.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u5B9A\u65F6\u4EFB\u52A1\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5B9A\u65F6\u5DE1\u68C0\u3001\u6BCF\u65E5\u6784\u5EFA\u68C0\u67E5\u7B49\u81EA\u52A8\u5EFA\u5355\u89C4\u5219\u3002</div>';return}o.innerHTML=K.map(x=>{let V=x.lastTaskStatus?st[x.lastTaskStatus]||x.lastTaskStatus:"\u5DF2\u79FB\u9664",z=!!(x.lastTaskId&&x.lastTaskStatus&&!["Done","Cancelled"].includes(x.lastTaskStatus)),Y=!!(x.precheckCommand&&x.precheckCommand.trim()),ee=kn(x.lastPrecheckOutcome),ie=x.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${x.lastTaskId}">\u4E0A\u6B21\u5DE5\u5355 #${x.lastTaskId} [${s(V)}]</button>`:'<span class="task-id">\u5C1A\u672A\u89E6\u53D1\u5EFA\u5355</span>',Me=ce(x),ke=x.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>\u26A0 \u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u62E6\u622A\u521B\u5EFA</strong></div>
            <div style="margin-top:3px;">${s(x.overlapWarningMessage||"\u68C0\u6D4B\u5230\u4E0A\u6B21\u5DE5\u5355\u672A\u5B8C\u6210\uFF0C\u5DF2\u8DF3\u8FC7\u672C\u6B21\u89E6\u53D1\u3002")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${x.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${x.lastTaskId}">\u67E5\u770B\u963B\u585E\u5DE5\u5355 #${x.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${x.id}">\u6D88\u9664\u8B66\u544A</button>
            </div>
          </div>
        `:"",Ce=Y||x.lastPrecheckOutcome&&x.lastPrecheckOutcome!=="None"?`<span class="tag ${ee.tagClass}">${s(ee.label)}</span>`:"",Ne=Y||(x.healthySkipCount||0)>0?` \xB7 \u5065\u5EB7\u8DF3\u8FC7 ${x.healthySkipCount||0} \u6B21`:"";return`
        <div class="schedule-card ${x.hasOverlapWarning||x.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(x.name)}</strong>
              <span class="tag ${x.enabled?"tag-hash":""}">${x.enabled?"\u8FD0\u884C\u4E2D":"\u5DF2\u505C\u7528"}</span>
              <span class="tag tag-schedule">${s(se(x))}</span>
              ${x.executionMode==="Workflow"||x.workflowId?`<span class="tag tag-wf">WF:${s(Bt(x.workflowId)||"Workflow")}</span>`:""}
              ${Ce}
              ${!Y&&z?'<span class="tag tag-warn">\u4E0A\u4E2A\u5DE5\u5355\u8FDB\u884C\u4E2D</span>':""}
            </div>
            <span class="task-id">#${x.id} \xB7 \u5EFA\u5355 ${x.triggerCount} \u6B21${Ne}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            \u9ED8\u8BA4\u6807\u9898\uFF1A${s(x.taskTitleTemplate)} \xB7 ${s(x.model)} \xB7 P${x.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            \u4E0B\u6B21\u89E6\u53D1\uFF1A<strong>${x.enabled?s(je(x.nextRunAtUtc)):"\u5DF2\u505C\u7528"}</strong>
            ${x.lastTriggeredAtUtc?` \xB7 \u4E0A\u6B21\u5EFA\u5355\uFF1A${s(je(x.lastTriggeredAtUtc))}`:""}
          </div>
          ${Me}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ie}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${x.id}" data-next-enabled="${x.enabled?"false":"true"}">${x.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${x.id}">${Y?"\u7ACB\u5373\u4F53\u68C0":"\u7ACB\u5373\u89E6\u53D1"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${x.id}">\u7F16\u8F91</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${x.id}">\u5220\u9664</button>
            </div>
          </div>
          ${ke}
        </div>
      `}).join("");let G=new Map(K.map(x=>[x.id,x]));o.querySelectorAll("[data-jump-sch-task]").forEach(x=>{x.onclick=()=>{Pe("scheduleModal"),n(Number(x.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(x=>{x.onclick=()=>{let V=Number(x.dataset.toggleSch),z=x.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(V,z),h(z?"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u542F\u7528":"\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u505C\u7528"),await t()}catch(Y){h(`\u5207\u6362\u5931\u8D25\uFF1A${Y.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(x=>{x.onclick=()=>{let V=Number(x.dataset.triggerSch),z=x.textContent||"\u7ACB\u5373\u89E6\u53D1";x.disabled=!0,x.textContent="\u6267\u884C\u4E2D\u2026",(async()=>{try{let Y=await e.triggerScheduleNow(V);h(Y.message||(Y.created?"\u5DF2\u89E6\u53D1\u521B\u5EFA\u5DE5\u5355":"\u68C0\u67E5\u5B8C\u6210")),await t()}catch(Y){h(`\u89E6\u53D1\u5931\u8D25\uFF1A${Y.message}`)}finally{x.disabled=!1,x.textContent=z}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(x=>{x.onclick=()=>{let V=Number(x.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(V),h("\u8B66\u544A\u6807\u8BC6\u5DF2\u6D88\u9664"),await t()}catch(z){h(`\u6D88\u9664\u5931\u8D25\uFF1A${z.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(x=>{x.onclick=()=>{let V=G.get(Number(x.dataset.editSch));V&&pe(V)}}),o.querySelectorAll("[data-del-sch]").forEach(x=>{x.onclick=()=>{let V=Number(x.dataset.delSch);(async()=>{try{await e.deleteSchedule(V),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u5220\u9664"),M===V&&te(),await t()}catch(z){h(`\u5220\u9664\u5931\u8D25\uFF1A${z.message}`)}})()}})};m.onchange=J,Z.onchange=()=>{re(void 0,!0)},f.onchange=()=>{O={},re(f.value,!1)},C.onchange=()=>{let K=C.value,G=p?.getValue()||"",x=K==="auto"?Xe(P):K,V=P?.modelsByAdapter?.[x]||[],z=K==="auto"||V.some(Y=>Y.modelId.toLowerCase()===G.toLowerCase());ge(K,z?G:V[0]?.modelId||G)},R.onchange=()=>{R.value&&(g.value=R.value)};let ue=()=>{p?.destroy(),p=null,Pe("scheduleModal")};return We({id:"scheduleModal",onClose:ue}),document.getElementById("closeScheduleModalBtn").onclick=ue,document.getElementById("resetScheduleFormBtn").onclick=()=>te(),i.addEventListener("submit",K=>{K.preventDefault(),(async()=>{try{if(Z.value==="Workflow"&&!f.value){h("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let G;if(Z.value==="Workflow"&&f.value){let ee={...O,...gt(I)};for(let ie of D)if(ie.required&&!(ee[ie.name]??"").trim()){h(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${ie.name}`);return}G=qt(ee)}let x=A.value.trim(),V=Number(S.value),z=Number.isFinite(V)&&S.value.trim()!==""?Math.max(0,Math.round(V)):0,Y={name:c.value.trim(),enabled:j.checked,scheduleKind:m.value,intervalMinutes:Number($.value)||60,cronExpression:m.value==="Cron"?g.value.trim():null,taskTitleTemplate:_.value.trim(),taskDescription:U.value.trim(),priority:Number(q.value)||50,executionMode:Z.value,workflowId:Z.value==="Workflow"?f.value:null,clearWorkflowId:M!==null&&Z.value!=="Workflow",...Z.value==="Workflow"&&G?{workflowInputs:G}:{},clearWorkflowInputs:M!==null&&(Z.value!=="Workflow"||!G),autoMerge:w.value==="true",adapterName:C.value,model:p?.getValue()||"pro",verifyPreset:W.value,tagIds:[...l],publishImmediately:B.checked,precheckCommand:x||null,clearPrecheckCommand:M!==null&&!x,precheckTimeoutSeconds:z};M!==null?(await e.updateSchedule(M,Y),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u66F4\u65B0")):(await e.createSchedule(Y),h("\u5B9A\u65F6\u4EFB\u52A1\u5DF2\u521B\u5EFA")),te(),await t()}catch(G){h(`\u4FDD\u5B58\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25\uFF1A${G.message}`)}})()}),{open(K){P=K,te(),oe(),Le("scheduleModal",{focusSelector:"#schName"})},refresh(K){P=K,r.classList.contains("hidden")||(p?.setState({boardState:K}),me(),oe())}}}function Vo(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">\u8BE5\u5DE5\u4F5C\u6D41\u672A\u58F0\u660E\u989D\u5916 inputs \u53C2\u6570\uFF0C\u53EF\u76F4\u63A5\u542F\u52A8\u3002</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${r} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`\u8F93\u5165 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function Ia(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),i=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),c=document.getElementById("wfLocalLaunchForm"),m=document.getElementById("wfLocalLaunchWfId"),u=document.getElementById("wfLocalLaunchMeta"),y=document.getElementById("wfLocalLaunchInputsHost"),$=document.getElementById("wfLocalLaunchSubmitBtn"),g=document.getElementById("wfLocalRunList"),R=document.getElementById("wfLocalDetailHost"),A=[],S=null,_=null,U=new Map,q=new Map,Z=new Map,Q=new Map,f=[],b=[],I=0,w=(M,l)=>`${M}:${l?.run?.currentExecutionId||l?.run?.currentStepId||""}`,L=M=>{let l=`${M}:`;for(let p of[...U.keys()])(p===M||p.startsWith(l))&&U.delete(p);for(let p of[...q.keys()])(p===M||p.startsWith(l))&&q.delete(p)},C=M=>{let l=M.filter(k=>!k.isTerminal).length,p=M.filter(k=>k.waitingApproval||k.status==="WaitingApproval").length;t.onCountsChanged?.(l,p)},T=async M=>{let l=++I,p=M!==void 0?M:m.value;try{f=await Lt(e,null)}catch{f=[]}if(l!==I)return;let k=f.filter(O=>(!O.kind||O.kind==="Workflow")&&!O.hasCommandVerify);m.innerHTML=Ct(k,p,"\u2014 \u9009\u62E9\u53EF\u8F7B\u91CF\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41 \u2014"),m.value=p;let D=k.find(O=>O.canonicalRef===p);if(u.textContent=D?.description||"",!p){b=[],y.innerHTML="",y.classList.add("hidden");return}y.classList.remove("hidden"),y.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{b=await At(e,p)}catch{b=[]}l===I&&(y.innerHTML=Vo(b))},W=()=>{let M=o.checked?A.filter(l=>!l.isTerminal):A;if(M.length===0){g.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"\u6682\u65E0\u8FDB\u884C\u4E2D\u7684\u8F7B\u91CF\u6D41\u7A0B\uFF08\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u4EC5\u770B\u6D3B\u8DC3\u201D\u67E5\u770B\u5386\u53F2\u8BB0\u5F55\uFF0C\u6216\u70B9\u51FB\u201C+ \u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B\u201D\uFF09\u3002":"\u6682\u65E0 session_local \u8F7B\u91CF\u6D41\u7A0B\u8BB0\u5F55\u3002\u65E0\u9700\u5173\u8054 Git \u4ED3\u5E93\u5373\u53EF\u968F\u65F6\u542F\u52A8\u3002"}</div>`;return}g.innerHTML=M.map(l=>{let p=hs(l.status),k=S===l.runId,D=l.waitingApproval||l.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${k?"is-selected":""}${D?" is-approval-item":""}" data-local-run="${s(l.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(l.workflowName||Bt(l.workflowId))}</strong>
            <span class="tag ${p.cls}">${s(p.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(l.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">\u6B65\u6570 ${l.totalStepsExecuted}</span>
            ${l.currentStepId?`<span class="tag tag-plan">\u5F53\u524D: ${s(l.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(je(l.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),g.querySelectorAll("[data-local-run]").forEach(l=>{l.onclick=()=>{let p=l.dataset.localRun;p&&j(p)}})},F=()=>{let M=document.getElementById("wfLocalApprovalNote");if(M&&S&&Z.set(S,M.value),!_?.run){R.dataset.wfLocalSig!=="__empty__"&&(R.dataset.wfLocalSig="__empty__",R.innerHTML='<div class="empty-col" style="padding:20px;">\u9009\u62E9\u5DE6\u4FA7\u4E00\u6761\u8F7B\u91CF\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4EE5\u67E5\u770B\u6B65\u9AA4\u8FDB\u5EA6\u3001\u63D0\u793A\u8BCD\u6216\u6267\u884C\u4EBA\u5DE5\u5BA1\u6279\u3002</div>');return}let{run:l,currentPrompt:p}=_,k=Array.isArray(_.executions)?_.executions:[],D=l.waitingApproval||l.status==="WaitingApproval",O=w(l.runId,_),N=_.pendingApproval||U.get(O)||null,J=q.get(O),re=Q.get(l.workflowId),me=hs(l.status),ge=_.maxTotalSteps||re?.preview?.maxTotalSteps||50,Ie=JSON.stringify({runId:l.runId,status:l.status,isTerminal:l.isTerminal,waitingApproval:D,currentStepId:l.currentStepId,currentExecutionId:l.currentExecutionId,totalStepsExecuted:l.totalStepsExecuted,maxSteps:ge,lastError:l.lastError,outcomeSummary:l.outcomeSummary,execLen:k.length,lastExecStatus:k[k.length-1]?.status,lastExecEnded:k[k.length-1]?.endedAtUtc,loopDomains:l.loopDomainIterations,hasPreview:!!re?.preview?.nodes?.length,approvalStep:N?.stepId,approvalNonce:N?.approvalNonce||"",requireNoteOnReject:!!N?.requireNoteOnReject,approvalErr:J,promptStep:p?.stepId,promptText:p?.fullPrompt||p?.prompt||""});if(R.dataset.wfLocalSig===Ie)return;R.dataset.wfLocalSig=Ie;let te="";if(D){let G=N?.approvalNonce||"",x=N?.prompt||p?.prompt||"\u5DE5\u4F5C\u6D41\u6682\u505C\u5728\u4EBA\u5DE5\u5BA1\u6279\u5173\u5361\uFF0C\u8BF7\u5BA1\u9605\u5F53\u524D\u9636\u6BB5\u8F93\u51FA\u540E\u6279\u51C6\u6216\u9A73\u56DE\u3002",V=Z.get(l.runId)||"";te=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">\u26A0 \u4EBA\u5DE5\u5BA1\u6279\u5173\u5361 (${s(N?.stepId||l.currentStepId||"approval")})</span>
            ${N?.requireNoteOnReject?'<span class="tag tag-warn">\u9A73\u56DE\u5FC5\u586B\u8BF4\u660E</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(x)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${N?.requireNoteOnReject?"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\uFF08\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\uFF09...":"\u586B\u5199\u5BA1\u6279\u5907\u6CE8\u6216\u9A73\u56DE\u539F\u56E0..."}">${s(V)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${G?"\u5BA1\u6279\u51ED\u8BC1 (approvalNonce) \u5DF2\u5C31\u7EEA":J?`\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u5931\u8D25\uFF1A${s(J)}`:"\u6B63\u5728\u5B89\u5168\u901A\u9053\u83B7\u53D6\u5BA1\u6279\u51ED\u8BC1\u2026"}
            </span>
            <div class="action-bar">
              ${G?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">\u5237\u65B0\u5BA1\u6279\u51ED\u8BC1</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${G?"":"disabled"}>\u2715 \u9A73\u56DE</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${G?"":"disabled"}>\u2713 \u6279\u51C6\u5E76\u7EE7\u7EED</button>
            </div>
          </div>
        </div>
      `}let pe=new Map(k.map(G=>[G.stepId,G])),se=re?.preview?.nodes?.length?re.preview.nodes.map(G=>({id:G.id,label:G.label||G.id,kind:G.kind})):k.reduce((G,x)=>(G.some(V=>V.id===x.stepId)||G.push({id:x.stepId,label:x.stepId,kind:x.stepKind}),G),[]),ce=se.length>0?`<div class="wf-progress-strip">${se.map((G,x)=>{let V=pe.get(G.id),z=l.currentStepId===G.id,Y=V?.status||"Pending";z&&D?Y="WaitingApproval":z&&l.status==="Running"&&(!V||V.status==="Pending")&&(Y="Running");let ee=vs(Y),ie=V&&(V.globalAttempt>1||V.loopIteration>0)?`<span class="wf-step-iter">#${V.globalAttempt}${V.loopIteration>0?`/L${V.loopIteration}`:""}</span>`:"";return`
            ${x>0?'<span class="wf-step-arrow">\u2192</span>':""}
            <div class="wf-step-pill ${ee.cls}${z?" is-current":""}">
              <span>${ee.icon}</span>
              <span class="wf-step-name">${s(G.label)}</span>
              <span class="wf-step-kind">${s(G.kind)}</span>
              ${ie}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6B65\u9AA4\u8282\u70B9\u6570\u636E</div>',ue=Object.entries(l.loopDomainIterations||{}).map(([G,x])=>`<span class="tag tag-wf">\u{1F501} ${s(G)}: ${x}</span>`).join(" "),K=k.slice(-15).reverse().map(G=>{let x=vs(G.status),V=G.error||G.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${x.cls}">${x.icon} ${s(G.stepId)}</span>
          <span class="tag">${s(G.stepKind)}</span>
          <span class="tag">${G.loopIteration>0?`\u5FAA\u73AF#${G.loopIteration}`:`\u7B2C${G.globalAttempt}\u6B21`}</span>
          ${G.verdict?`<span class="tag">\u7ED3\u8BBA:${s(G.verdict)}</span>`:""}
          ${G.nextStepId?`<span class="tag">\u2192 ${s(G.nextStepId)}</span>`:""}
          ${V?`<div class="wf-exec-note">${s(V)}</div>`:""}
        </div>
      `}).join("");if(R.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(l.workflowName||l.workflowId)}</strong>
            <span class="tag ${me.cls}">${s(me.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="\u590D\u5236 Run ID">${s(l.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            \u6A21\u677F: <code>${s(l.workflowId)}</code> \xB7 \u6B65\u6570 ${l.totalStepsExecuted}/${ge}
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
      ${te}

      <div class="section">
        <div class="section-head">
          <h3>\u6B65\u9AA4\u8FDB\u5EA6</h3>
          <div class="wf-loop-domains">${ue||'<span class="text-faint">\u65E0\u5FAA\u73AF\u8FED\u4EE3</span>'}</div>
        </div>
        ${ce}
      </div>

      ${p&&!l.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>\u5F53\u524D\u6B65\u9AA4\u63D0\u793A\u8BCD (${s(p.stepId||"")})</h3>
            ${p.effectiveSessionMode?`<span class="tag">${s(p.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(p.fullPrompt||p.prompt||"\uFF08\u5F53\u524D\u6B65\u9AA4\u4E3A\u670D\u52A1\u7AEF\u81EA\u52A8\u6267\u884C\u6216\u7B49\u5F85\u4E2D\uFF09")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>\u6267\u884C\u5386\u53F2 (${k.length})</h3>
        </div>
        <div class="wf-exec-list">${K||'<div class="text-faint" style="font-size:11.5px;">\u6682\u65E0\u6267\u884C\u8BB0\u5F55</div>'}</div>
      </div>
    `,document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{dt(l.runId,"\u5DF2\u590D\u5236 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{P(),t.onOpenLibrary?.(l.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Ke(`\u786E\u5B9A\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B ${l.runId} \u5417\uFF1F`,"\u53D6\u6D88\u8F7B\u91CF\u6D41\u7A0B","\u786E\u8BA4\u53D6\u6D88",!0))try{await e.cancelSessionLocalWorkflow(l.runId,"\u7528\u6237\u5728\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u53D6\u6D88\u8FD0\u884C"),h(`\u5DF2\u53D6\u6D88 ${l.runId}`),await B(l.runId)}catch(x){h(`\u53D6\u6D88\u5931\u8D25\uFF1A${x.message}`)}})()}),D){let G=document.getElementById("wfLocalApprovalNote");G&&(G.oninput=()=>Z.set(l.runId,G.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{L(l.runId),delete R.dataset.wfLocalSig,j(l.runId)});let x=async V=>{try{let z=_?.pendingApproval||U.get(w(l.runId,_)),Y=z?.approvalNonce;if(!Y){h("\u5C1A\u672A\u83B7\u53D6\u5230\u5BA1\u6279\u51ED\u8BC1 (approvalNonce)");return}let ee=document.getElementById("wfLocalApprovalNote"),ie=ee?.value.trim()||void 0;if(!V&&z?.requireNoteOnReject&&!ie){h("\u8BE5\u5BA1\u6279\u6B65\u9AA4\u8981\u6C42\u9A73\u56DE\u65F6\u5FC5\u987B\u586B\u5199\u539F\u56E0\u8BF4\u660E"),ee?.focus();return}await e.resolveWorkflowApproval(l.runId,{approved:V,approvalNonce:Y,note:ie}),Z.delete(l.runId),L(l.runId),delete R.dataset.wfLocalSig,h(V?"\u5DF2\u6279\u51C6\u8F7B\u91CF\u6D41\u7A0B\u7EE7\u7EED\u6267\u884C":"\u5DF2\u9A73\u56DE\u8F7B\u91CF\u6D41\u7A0B\u5F53\u524D\u6B65\u9AA4"),await B(l.runId)}catch(z){h(`\u5BA1\u6279\u5931\u8D25\uFF1A${z.message}`),L(l.runId),delete R.dataset.wfLocalSig,await j(l.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{x(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{x(!1)})}},j=async M=>{try{S=M,W();let l=await e.getWorkflowRun(M);if(S!==M)return;if(!l?.run)throw new Error("\u5DE5\u4F5C\u6D41\u8FD0\u884C\u8BE6\u60C5\u6570\u636E\u4E0D\u5B8C\u6574");_=l;let p=l.run.waitingApproval||l.run.status==="WaitingApproval",k=w(M,l);if(!p)L(M);else if(l.pendingApproval?.approvalNonce)U.set(k,l.pendingApproval),q.delete(k);else if(!U.get(k)?.approvalNonce)try{let D=await e.getWorkflowApproval(M);S===M&&(U.set(k,D),q.delete(k))}catch(D){q.set(k,D.message)}if(l.run.workflowId&&!Q.has(l.run.workflowId))try{let D=await e.validateWorkflow(l.run.workflowId);Q.set(l.run.workflowId,D)}catch{}S===M&&F()}catch(l){delete R.dataset.wfLocalSig,R.innerHTML=`<div class="banner banner-err">\u8BFB\u53D6\u8FD0\u884C\u8BE6\u60C5\u5931\u8D25\uFF1A${s(l.message)}</div>`}},B=async M=>{try{A=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],C(A),W();let p=M||(S&&A.some(k=>k.runId===S)?S:null)||A.find(k=>!k.isTerminal)?.runId||A[0]?.runId||null;p?await j(p):(S=null,_=null,F())}catch(l){g.innerHTML=`<div class="banner banner-err">${s(l.message)}</div>`}},P=()=>{Pe("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:P}),a.onclick=P,r.onclick=()=>{B()},o.onchange=W,i.onclick=()=>{let M=d.classList.contains("hidden");d.classList.toggle("hidden",!M),M&&T()},m.onchange=()=>{T(m.value)},c.addEventListener("submit",M=>{M.preventDefault(),(async()=>{let l=m.value;if(!l){h("\u8BF7\u9009\u62E9\u8981\u542F\u52A8\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let p=gt(y);for(let k of b)if(k.required&&!(p[k.name]??"").trim()){h(`\u8BF7\u586B\u5199\u5FC5\u586B\u53C2\u6570\uFF1A${k.name}`);return}$.disabled=!0,$.textContent="\u542F\u52A8\u4E2D\u2026";try{let D=(await e.startSessionLocalWorkflow({workflowId:l,inputs:Object.keys(p).length>0?p:void 0})).run?.runId;d.classList.add("hidden"),h(D?`\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B ${D}`:"\u5DF2\u542F\u52A8\u8F7B\u91CF\u6D41\u7A0B"),await B(D)}catch(k){h(`\u542F\u52A8\u5931\u8D25\uFF1A${k.message}`)}finally{$.disabled=!1,$.textContent="\u542F\u52A8 wfl_* \u8FD0\u884C"}})()}),{async open(M){Le("sessionLocalModal");try{M?(d.classList.remove("hidden"),await T(M)):d.classList.add("hidden"),await B()}catch(l){h(`\u6253\u5F00\u8F7B\u91CF\u6D41\u7A0B\u9762\u677F\u5931\u8D25\uFF1A${l.message}`)}},async refreshBadge(){try{let M=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});C(Array.isArray(M?.runs)?M.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await B()}catch{}},resetCaches(){Q.clear(),U.clear(),q.clear(),Z.clear(),S=null,_=null,A=[],delete R.dataset.wfLocalSig},close:P}}var _o=600,zo=18e4,Yt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Ko=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function ot(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function ss(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Go(e){return e==null||!Number.isFinite(e)||e<=0?"":`${ss(e)}/s`}function Qo(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"\u6B63\u5728\u5207\u6362\u65B0\u7248\u670D\u52A1\u5E76\u81EA\u52A8\u91CD\u8FDE...",meta:"\u5207\u6362\u4E2D",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"\u6B63\u5728\u68C0\u67E5\u66F4\u65B0...",meta:"\u68C0\u67E5\u4E2D",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=ss(e.downloadedBytes),r=e.totalBytes?` / ${ss(e.totalBytes)}`:"",o=Go(e.bytesPerSecond);return{title:[n!==null?`\u4E0B\u8F7D\u4E2D ${Math.round(n)}%`:"\u4E0B\u8F7D\u4E2D",`${a}${r}${o?` (${o})`:""}`].join(" \xB7 "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"\u6821\u9A8C SHA256...",meta:"\u6821\u9A8C\u4E2D",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"\u89E3\u538B\u53D1\u884C\u5305...",meta:"\u89E3\u538B\u4E2D",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"\u62C9\u53D6\u6700\u65B0\u6E90\u7801...",meta:"\u62C9\u53D6\u4E2D",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"\u7B49\u5F85\u5728\u9014\u961F\u5217\u6392\u7A7A...",meta:"\u6392\u7A7A\u4E2D",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"\u5904\u7406\u4E2D...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Pa(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),r=null,o=!1,i=!1,d=!1,c=!1,m=!1,u=null,y=!1,$=null,g=null,R=!1,A=null,S=null,_,U=!1,q=!1,Z=(l,p)=>{if(!l)return!1;if(p!==null&&l.finishedAtUtc){let k=Date.parse(l.finishedAtUtc);if(Number.isFinite(k)&&k<p-5e3)return!1}return!0},Q=()=>{Pe("updateModal")};We({id:"updateModal",onClose:Q}),a.onclick=Q;let f=(l,p)=>{R===l&&!p||(R=l,l&&A===null?A=Date.now():l||(A=null),t.onReconnectingChange(l,p))},b=()=>{_!==void 0&&(window.clearTimeout(_),_=void 0)},I=()=>{b(),_=window.setTimeout(()=>{C()},_o)},w=l=>{r=l,u=null,t.onStatusLoaded?.(l)},L=l=>{let p=g,k=Z(l.lastResult,p)?l.lastResult:null,D=k?l:{...l,lastResult:null};if(b(),y=!1,$=null,g=null,S=null,f(!1),w(D),M(),k&&(k.rolledBack||!k.succeeded)){let N=k.message||(k.rolledBack?`\u66F4\u65B0\u5931\u8D25\u5E76\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(k.fromVersion)}`:`\u66F4\u65B0\u672A\u6210\u529F\uFF08${ot(k.fromVersion)} \u2192 ${ot(k.toVersion)}\uFF09`);h(N,{isError:!0,durationMs:12e3});return}let O=ot(k?.toVersion||D.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),h(`\u5DF2\u70ED\u66F4\u65B0\u81F3 ${O}\uFF0C\u6B63\u5728\u52A0\u8F7D\u6700\u65B0\u754C\u9762...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(D),h(`\u5DF2\u66F4\u65B0\u81F3 ${O}\uFF0C\u91CD\u65B0\u6253\u5F00\u770B\u677F\u9762\u677F\u53EF\u52A0\u8F7D\u6700\u65B0\u754C\u9762`,{durationMs:8e3}))};async function C(){if(!U){U=!0;try{let l=await e.getUpdateStatus();if(y&&$&&l.bootId&&l.bootId!==$){L(l);return}if(w(l),l.state==="Switching"){y=!0,$||($=l.bootId),g===null&&(g=Date.now()),f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),M(),I();return}if(Yt.has(l.state)){M(),I();return}b();let p=y;y=!1,$=null,g=null,f(!1),M(),p&&l.state==="Failed"&&l.errorMessage&&h(`\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0})}catch{if(y||R||r?.state==="Switching"){if(R||f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),(A?Date.now()-A:0)>=zo){b(),y=!1,f(!1),S="\u7B49\u5F85\u65B0\u7248\u670D\u52A1\u91CD\u8FDE\u8D85\u65F6\uFF08180 \u79D2\uFF09\u3002\u8BF7\u68C0\u67E5\u672C\u5730 AgentBoard \u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u6216\u67E5\u770B\u8FD0\u884C\u65E5\u5FD7\u3002",M(),h(S,{isError:!0});return}M(),I()}else b()}finally{U=!1}}}function T(){b(),I()}async function W(){o=!0,u=null,St("updateModal")&&M();try{let l=await e.getUpdateStatus();return w(l),Yt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$||($=l.bootId),g===null&&(g=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),T()),l}catch(l){return u=l.message||"\u8BFB\u53D6\u66F4\u65B0\u72B6\u6001\u5931\u8D25",null}finally{o=!1,St("updateModal")&&M()}}async function F(){if(!(i||y||R)){i=!0,S=null,u=null,M();try{let l=await e.checkForUpdates();w(l),l.state==="Failed"&&l.errorMessage?h(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?h(`\u53D1\u73B0\u65B0\u7248\u672C ${ot(l.lastCheck.latestVersion)}`):h("\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C"))}catch(l){let p=l.message||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25";u=p,h(`\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF1A${p}`,{isError:!0})}finally{i=!1,M()}}}async function j(){if(!r||!r.lastCheck?.canApply||y||R)return;let l=r.activeMergeCount>0||r.activeTestCount>0;if(!(m&&l&&!await Ke(`\u5F53\u524D\u4ECD\u6709 ${r.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76\u4E0E ${r.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5\u3002\u5F3A\u5236\u7ACB\u5373\u5207\u6362\u5C06\u4E2D\u65AD\u6B63\u5728\u8FD0\u884C\u7684\u961F\u5217\u4EFB\u52A1\uFF0C\u786E\u8BA4\u7EE7\u7EED\u5417\uFF1F`,"\u786E\u8BA4\u5F3A\u5236\u7ACB\u5373\u5207\u6362","\u5F3A\u5236\u5207\u6362\u5E76\u66F4\u65B0",!0))){$=r.bootId,y=!0,g=Date.now(),S=null,u=null,M();try{let p=await e.applyUpdate(m);if(w(p),p.bootId&&$&&p.bootId!==$){L(p);return}p.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),Yt.has(p.state)?(M(),T()):(y=!1,$=null,g=null,M(),p.state==="Failed"&&p.errorMessage&&h(`\u542F\u52A8\u70ED\u66F4\u65B0\u5931\u8D25\uFF1A${p.errorMessage}`,{isError:!0}))}catch(p){let k=p.message||"\u89E6\u53D1\u66F4\u65B0\u5931\u8D25";y=!1,$=null,g=null,u=k,M(),h(`\u89E6\u53D1\u66F4\u65B0\u5931\u8D25\uFF1A${k}`,{isError:!0})}}}async function B(){if(!d){d=!0,M();try{let l=await e.cancelUpdate();w(l),Yt.has(l.state)||(b(),y=!1,$=null,g=null,f(!1)),h("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u66F4\u65B0")}catch(l){h(`\u53D6\u6D88\u66F4\u65B0\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{d=!1,M()}}}async function P(){if(!c){c=!0,M();try{let l=await e.dismissUpdateResult();w(l)}catch(l){h(`\u5173\u95ED\u66F4\u65B0\u7ED3\u679C\u63D0\u793A\u5931\u8D25\uFF1A${l.message}`,{isError:!0})}finally{c=!1,M()}}}function M(){if(!St("updateModal"))return;if(o&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u7248\u672C\u4E0E\u66F4\u65B0\u72B6\u6001...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${s(u||"\u6682\u65F6\u65E0\u6CD5\u83B7\u53D6\u66F4\u65B0\u72B6\u6001")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">\u91CD\u65B0\u8BFB\u53D6</button>
        </div>
      `;let ee=n.querySelector("#updateRetryLoadBtn");ee&&(ee.onclick=()=>{W()});return}let l=r,p=l.installMode==="ReleaseBundle",k=p?'<span class="tag tag-hash">\u9884\u7F16\u8BD1\u81EA\u5305\u542B\u5305</span>':'<span class="tag">Git \u6E90\u7801\u6A21\u5F0F</span>',D=Et(l.currentCommit),O=i||R||Yt.has(l.state),N=R||Yt.has(l.state),J=!R&&Ko.has(l.state),re=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">\u5F53\u524D\u66F4\u65B0\u6E90\uFF1A</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"\u9ED8\u8BA4 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${O?"disabled":""}>\u4FEE\u6539\u66F4\u65B0\u6E90</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">\u5F53\u524D\u5206\u652F\u4E0E\u4E0A\u6E38\uFF1A</span>
            <span class="mono">${s(l.gitBranch||"\u672A\u77E5\u5206\u652F")}${l.gitUpstream?` \u2192 ${s(l.gitUpstream)}`:"\uFF08\u672A\u914D\u7F6E\u8FFD\u8E2A\u4E0A\u6E38\uFF09"}</span>
          </div>
        </div>
      `,me="";if(l.lastResult){let ee=l.lastResult,Me=ee.rolledBack||!ee.succeeded?"banner-err":"banner-ok",ke=ee.rolledBack?`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(ee.fromVersion)}`:ee.succeeded?`\u5DF2\u6210\u529F\u66F4\u65B0\uFF1A${ot(ee.fromVersion)} \u2192 ${ot(ee.toVersion)}`:`\u4E0A\u6B21\u66F4\u65B0\u672A\u6210\u529F\uFF08${ot(ee.fromVersion)} \u2192 ${ot(ee.toVersion)}\uFF09`;me=`
        <div class="banner ${Me} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(ke)}</strong></div>
            ${ee.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ee.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">\u65F6\u95F4\uFF1A${s(je(ee.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${c?"disabled":""}>\u77E5\u9053\u4E86</button>
        </div>
      `}let ge=S||u||(l.state==="Failed"?l.errorMessage:null),Ie=ge?`<div class="banner banner-err">${s(ge)}</div>`:"",te="";if(N){let ee=Qo(l,R),ie=ee.percent!==null?`${Math.max(2,Math.min(100,ee.percent))}%`:"100%",Me=R||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",ke=R||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Ce=R||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE${l.installMode==="GitSource"?"\uFF08\u6E90\u7801\u6A21\u5F0F\u9700\u91CD\u65B0\u7F16\u8BD1\uFF0C\u8017\u65F6\u8F83\u957F\u8BF7\u8010\u5FC3\u7B49\u5F85\uFF09":""}...</div>`:"";te=`
        <div class="${ke}">
          <div class="test-progress-head">
            <span><strong>${s(ee.title)}</strong></span>
            <span class="test-progress-meta">${s(ee.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Me}" style="width:${ie};"></span>
          </div>
          ${Ce}
          ${J?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"\u53D6\u6D88\u4E2D...":"\u53D6\u6D88\u66F4\u65B0"}</button>
            </div>
          `:""}
        </div>
      `}let pe="",se=l.lastCheck;if(se&&!R&&l.state!=="Switching")if(!se.hasUpdate)pe=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>\u2713 \u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08<span class="mono">${s(ot(se.currentVersion))}</span>\uFF09</span>
              <span style="font-size:11px;opacity:0.85;">\u68C0\u67E5\u4E8E ${s(je(se.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ee=[];se.assetSizeBytes&&ee.push(`<span class="tag">\u5305\u4F53\u79EF ${s(ss(se.assetSizeBytes))}</span>`),se.latestCommit&&ee.push(`<span class="tag mono">${s(Et(se.latestCommit))}</span>`),!p&&se.behindCount>0&&ee.push(`<span class="tag tag-hash">\u843D\u540E ${se.behindCount} \u63D0\u4EA4</span>`),!p&&se.aheadCount>0&&ee.push(`<span class="tag tag-warn">\u9886\u5148 ${se.aheadCount} \u63D0\u4EA4</span>`),!p&&se.dirtyFileCount>0&&ee.push(`<span class="tag tag-warn">\u672A\u63D0\u4EA4\u6539\u52A8 ${se.dirtyFileCount} \u9879</span>`),se.publishedAtUtc&&ee.push(`<span class="text-muted" style="font-size:11px;">\u53D1\u5E03\u4E8E ${s(je(se.publishedAtUtc))}</span>`);let ie=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              \u5F53\u524D\u6709 <strong>${l.activeMergeCount}</strong> \u4E2A\u5728\u9014\u5408\u5E76\u3001<strong>${l.activeTestCount}</strong> \u4E2A\u5728\u9014\u6D4B\u8BD5\uFF0C\u9ED8\u8BA4\u5C06\u7B49\u5F85\u5F53\u524D\u5728\u9014\u4EFB\u52A1\u6392\u7A7A\u540E\u5207\u6362\u3002
            </div>
          `:"",Me=se.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              \u26A0 \u6682\u4E0D\u53EF\u81EA\u52A8\u70ED\u66F4\u65B0\uFF1A${s(se.blockedReason||"\u5F53\u524D\u73AF\u5883\u72B6\u6001\u4E0D\u6EE1\u8DB3\u81EA\u52A8\u66F4\u65B0\u6761\u4EF6")}
            </div>
          `,ke=se.canApply&&!N?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${m?"checked":""} />
              <span>\u5F3A\u5236\u7ACB\u5373\u5207\u6362\uFF08\u4E0D\u7B49\u5F85\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u6392\u7A7A\uFF09</span>
            </label>
          `:"";pe=`
          <div class="section">
            <div class="section-head">
              <h3>\u53D1\u73B0\u65B0\u7248\u672C</h3>
              <span class="text-muted" style="font-size:11px;">\u68C0\u67E5\u4E8E ${s(je(se.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(ot(se.currentVersion))}</span>
              <span class="text-muted">\u2192</span>
              <strong class="mono" style="color:var(--accent);">${s(ot(se.latestVersion))}</strong>
              ${ee.join("")}
            </div>
            ${se.releaseNotes?`<pre class="update-notes-pre">${s(se.releaseNotes)}</pre>`:""}
            ${ie}
            ${Me}
            ${ke}
          </div>
        `}else!se&&!N&&(pe=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard \u4E0D\u4F1A\u5728\u540E\u53F0\u9759\u9ED8\u8BBF\u95EE\u5916\u7F51\u68C0\u67E5\u66F4\u65B0\uFF1B\u8BF7\u70B9\u51FB\u4E0B\u65B9\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u624B\u52A8\u67E5\u8BE2\u6700\u65B0\u7248\u672C\u3002
        </div>
      `);let ce=!!(se?.hasUpdate&&se?.canApply&&!O),oe=!!se?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(ot(l.currentVersion))}</span>
            ${D?`<span class="tag mono" title="${s(l.currentCommit)}">${s(D)}</span>`:""}
            ${k}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">\u6784\u5EFA\u4E8E ${s(je(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">\u5B89\u88C5\u76EE\u5F55\uFF1A${s(l.installDirectory)}</div>`:""}
        ${re}
      </div>

      ${me}
      ${Ie}
      ${te}
      ${pe}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${O?"disabled":""}>
          ${le("refresh",13)}<span>${i?"\u68C0\u67E5\u4E2D...":"\u68C0\u67E5\u66F4\u65B0"}</span>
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
    `;let ue=n.querySelector("#updateEditFeedBtn");ue&&(ue.onclick=()=>{Q(),t.onOpenUpdateFeedSettings()});let K=n.querySelector("#updateDismissResultBtn");K&&(K.onclick=()=>{P()});let G=n.querySelector("#updateCancelBtn");G&&(G.onclick=()=>{B()});let x=n.querySelector("#updateForceDuringMergeCb");x&&(x.onchange=()=>{m=x.checked});let V=n.querySelector("#updateCheckBtn");V&&(V.onclick=()=>{F()});let z=n.querySelector("#updateApplyBtn");z&&(z.onclick=()=>{j()});let Y=n.querySelector("#updateCloseFootBtn");Y&&(Y.onclick=Q)}return{open(){Le("updateModal"),M(),W()},close:Q,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(w(l),Yt.has(l.state)&&(l.state!=="Checking"&&(y=!0,$=l.bootId,g===null&&(g=Date.now())),l.state==="Switching"&&f(!0,"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),T()),!q&&l.lastResult){q=!0;let p=l.lastResult;p.rolledBack?h(`\u4E0A\u6B21\u66F4\u65B0\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u56DE\u6EDA\u81F3 ${ot(p.fromVersion)}${p.message?`\uFF1A${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?h(`\u5DF2\u6210\u529F\u70ED\u66F4\u65B0\u81F3 ${ot(p.toVersion)}`,{durationMs:6e3}):h(`\u4E0A\u6B21\u66F4\u65B0\u672A\u5B8C\u6210\uFF1A${p.message||"\u8BF7\u6253\u5F00\u8F6F\u4EF6\u66F4\u65B0\u67E5\u770B\u8BE6\u60C5"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var Jo=600,Ea=6e4;function Yo(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} \u79D2`;let a=Math.floor(n/60);if(a<60)return`${a} \u5206\u949F`;let r=Math.floor(a/60),o=a%60;if(r<24)return o>0?`${r} \u5C0F\u65F6 ${o} \u5206\u949F`:`${r} \u5C0F\u65F6`;let i=Math.floor(r/24),d=r%24;return d>0?`${i} \u5929 ${d} \u5C0F\u65F6`:`${i} \u5929`}function Ba(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),r=null,o=!1,i=null,d=null,c="normal",m=null,u=null,y=null,$,g=!1,R=()=>{Pe("systemModal")};We({id:"systemModal",onClose:R}),a.onclick=R;let A=()=>{$!==void 0&&(window.clearTimeout($),$=void 0)},S=(w,L)=>{c=w,t.onLifecycleModeChange(w,L)},_=()=>{A(),$=window.setTimeout(()=>{U()},Jo)};async function U(){if(!(g||c!=="restarting")){g=!0;try{let w=await e.getSystemStatus();if(m&&w.bootId&&w.bootId!==m){A(),r=w,i=null,y=null,m=null,u=null,d=null,S("normal"),e.resumeAutoSync(),St("systemModal")&&I(),h(`AgentBoard \u5DF2\u91CD\u542F\u5B8C\u6210\uFF08PID ${w.pid}\uFF09`),await t.onRestartCompleted();return}if((u?Date.now()-u:0)>=Ea){A(),y="\u7B49\u5F85 AgentBoard \u91CD\u542F\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u6216\u8FD0\u884C\u65E5\u5FD7\u3002",S("normal"),St("systemModal")&&I(),h(y,{isError:!0});return}_()}catch{if((u?Date.now()-u:0)>=Ea){A(),y="\u7B49\u5F85 AgentBoard \u91CD\u65B0\u4E0A\u7EBF\u8D85\u65F6\uFF0860 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u8FDB\u7A0B\u72B6\u6001\u3002",S("normal"),St("systemModal")&&I(),h(y,{isError:!0});return}_()}finally{g=!1}}}async function q(){if(c!=="restarting"){o=!0,i=null,St("systemModal")&&I();try{r=await e.getSystemStatus(),i=null,y=null,c==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(w){i=w.message||"\u65E0\u6CD5\u8FDE\u63A5\u5230 AgentBoard \u670D\u52A1"}finally{o=!1,St("systemModal")&&I()}}}function Z(w){if(!w)return"";let L=[];return w.runningTaskCount>0&&L.push(`${w.runningTaskCount} \u4E2A\u8FDB\u884C\u4E2D\u5DE5\u5355`),w.activeMergeCount>0&&L.push(`${w.activeMergeCount} \u4E2A\u5728\u9014\u5408\u5E76`),w.activeTestCount>0&&L.push(`${w.activeTestCount} \u4E2A\u5728\u9014\u6D4B\u8BD5`),L.join("\u3001")}async function Q(){if(d||c==="restarting")return;let w=Z(r),L=w?`\u5F53\u524D\u4ECD\u6709 ${w}\u3002\u91CD\u542F\u4F1A\u4F18\u96C5\u505C\u6B62\u670D\u52A1\u5E76\u91CD\u65B0\u62C9\u8D77\uFF08\u5916\u90E8 AI \u4F1A\u8BDD\u4E0D\u4F1A\u88AB\u5F3A\u5236\u4E2D\u6B62\uFF0C\u4F46\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u5C06\u88AB\u4E2D\u65AD\uFF09\u3002\u786E\u5B9A\u7ACB\u5373\u91CD\u542F AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u91CD\u542F AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u670D\u52A1\u5C06\u5728\u6570\u79D2\u5185\u91CD\u65B0\u4E0A\u7EBF\u5E76\u81EA\u52A8\u6062\u590D\u8FDE\u63A5\u3002";if(await Ke(L,"\u91CD\u542F AgentBoard","\u786E\u8BA4\u91CD\u542F",!1)){d="restart",i=null,y=null,m=r?.bootId||null,I();try{let T=await e.restartSystem();!m&&T.bootId&&(m=T.bootId),d=null,u=Date.now(),S("restarting","AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE..."),I(),_()}catch(T){d=null;let W=T.message||"\u53D1\u8D77\u91CD\u542F\u5931\u8D25";i=W,I(),h(`\u91CD\u542F\u5931\u8D25\uFF1A${W}`,{isError:!0})}}}async function f(){if(d||c==="restarting")return;let w=Z(r),L=w?`\u5F53\u524D\u4ECD\u6709 ${w}\u3002\u5173\u95ED\u540E AgentBoard \u670D\u52A1\u5C06\u5B8C\u5168\u505C\u6B62\uFF0C\u770B\u677F\u5C06\u53D8\u4E3A\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u5C06\u88AB\u4E2D\u65AD\u3002\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u5417\uFF1F`:"\u786E\u5B9A\u8981\u5173\u95ED AgentBoard \u540E\u53F0\u670D\u52A1\u5417\uFF1F\u5173\u95ED\u540E\u770B\u677F\u5C06\u79BB\u7EBF\uFF0C\u76F4\u5230\u60A8\u518D\u6B21\u624B\u52A8\u542F\u52A8\u6216\u901A\u8FC7\u5BA2\u6237\u7AEF\u62C9\u8D77\u670D\u52A1\u3002";if(await Ke(L,"\u5173\u95ED AgentBoard","\u786E\u8BA4\u5173\u95ED",!0)){d="shutdown",i=null,y=null,I();try{await e.shutdownSystem(),d=null,A(),e.stopAutoSync(),S("stopped","AgentBoard \u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u5DF2\u6682\u505C\u81EA\u52A8\u540C\u6B65\u3002"),I(),h("\u5DF2\u53D1\u9001\u5173\u95ED\u6307\u4EE4\uFF0CAgentBoard \u670D\u52A1\u6B63\u5728\u505C\u6B62")}catch(T){d=null;let W=T.message||"\u53D1\u8D77\u5173\u95ED\u5931\u8D25";i=W,I(),h(`\u5173\u95ED\u5931\u8D25\uFF1A${W}`,{isError:!0})}}}async function b(){if(!o){o=!0,i=null,I();try{let w=await e.getSystemStatus();r=w,S("normal"),e.resumeAutoSync(),h(`\u5DF2\u91CD\u65B0\u8FDE\u63A5\u5230 AgentBoard\uFF08PID ${w.pid}\uFF09`),await t.onRestartCompleted()}catch(w){i=w.message||"\u670D\u52A1\u5C1A\u672A\u542F\u52A8\uFF0C\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5",h("AgentBoard \u670D\u52A1\u5C1A\u672A\u8FD0\u884C",{isError:!0})}finally{o=!1,St("systemModal")&&I()}}}function I(){let w=r,L=c==="restarting",C=c==="stopped",T=!!w?.isUpdating,W=L||C||T||d!==null,F=w?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(ot(w.version))}</span>
              <span class="tag">${w.isDaemon?"\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B":"\u524D\u53F0\u8FD0\u884C"}</span>
              <span class="tag">${w.installMode==="ReleaseBundle"?"\u81EA\u5305\u542B\u53D1\u884C\u5305":"\u6E90\u7801\u6A21\u5F0F"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${w.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">\u76D1\u542C\u5730\u5740</span>
              <span class="mono">${s(w.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u8FD0\u884C\u65F6\u957F</span>
              <span title="\u542F\u52A8\u4E8E ${s(je(w.startedAtUtc))}">${s(Yo(w.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u5DF2\u52A0\u8F7D\u4ED3\u5E93</span>
              <span>${w.loadedRepositoryCount} \u4E2A</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">\u6D3B\u8DC3\u8D1F\u8F7D</span>
              <span>${w.runningTaskCount} \u5DE5\u5355 \xB7 ${w.activeMergeCount} \u5408\u5E76 \xB7 ${w.activeTestCount} \u6D4B\u8BD5</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">\u6B63\u5728\u8BFB\u53D6 AgentBoard \u7CFB\u7EDF\u8FD0\u884C\u72B6\u6001...</div>':"",j="";if(L)j=`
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
      `;else if(C)j=`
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
      `;else if(T)j=`
        <div class="banner banner-warn">
          \u5F53\u524D\u6B63\u5728\u6267\u884C\u8F6F\u4EF6\u66F4\u65B0\uFF0C\u4E3A\u907F\u514D\u4E2D\u65AD\u66F4\u65B0\u6D41\u7A0B\uFF0C\u5DF2\u6682\u65F6\u9501\u5B9A\u91CD\u542F\u4E0E\u5173\u95ED\u64CD\u4F5C\u3002
        </div>
      `;else{let D=Z(w);D&&(j=`
          <div class="banner banner-warn">
            \u5F53\u524D\u68C0\u6D4B\u5230\u6D3B\u8DC3\u8D1F\u8F7D\uFF1A<strong>${s(D)}</strong>\u3002\u91CD\u542F\u6216\u5173\u95ED\u4E0D\u4F1A\u4E2D\u6B62\u5916\u90E8 AI \u4F1A\u8BDD\uFF0C\u4F46\u4F1A\u4E2D\u65AD\u672C\u673A\u5728\u9014\u5408\u5E76/\u6D4B\u8BD5\u961F\u5217\u3002
          </div>
        `)}let B=y||i,P=B?`<div class="banner banner-err">${s(B)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${F}
        ${j}
        ${P}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${le("refresh",14)}<span>\u91CD\u542F AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u5F53\u524D\u670D\u52A1\u8FDB\u7A0B\u5E76\u4EE5\u76F8\u540C\u76D1\u542C\u5730\u5740\u91CD\u65B0\u542F\u52A8\u540E\u53F0\u5B88\u62A4\u8FDB\u7A0B\uFF0C\u754C\u9762\u5C06\u81EA\u52A8\u91CD\u8FDE\u3002
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${W?"disabled":""}>
              ${le("refresh",13)}<span>${d==="restart"?"\u6B63\u5728\u91CD\u542F...":"\u91CD\u542F\u670D\u52A1"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${le("power",14)}<span>\u5173\u95ED AgentBoard</span></div>
            <p class="system-action-desc">
              \u4F18\u96C5\u505C\u6B62\u672C\u5730 AgentBoard \u540E\u53F0\u670D\u52A1\u8FDB\u7A0B\u5E76\u6682\u505C\u770B\u677F\u81EA\u52A8\u8F6E\u8BE2\uFF0C\u5F7B\u5E95\u91CA\u653E\u7AEF\u53E3\u4E0E\u8D44\u6E90\u3002
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${W?"disabled":""}>
              ${le("power",13)}<span>${d==="shutdown"?"\u6B63\u5728\u5173\u95ED...":"\u5173\u95ED\u670D\u52A1"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${C?"\u670D\u52A1\u5F53\u524D\u5904\u4E8E\u5DF2\u5173\u95ED\u72B6\u6001":"\u4EC5\u672C\u673A\u56DE\u73AF\u5730\u5740\u5141\u8BB8\u6267\u884C\u7CFB\u7EDF\u63A7\u5236\u64CD\u4F5C"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||L?"disabled":""}>
              ${le("refresh",12)}<span>${o?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u72B6\u6001"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let M=n.querySelector("#systemRestartBtn");M&&(M.onclick=()=>{Q()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{f()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{q()});let k=n.querySelector("#systemReconnectBtn");k&&(k.onclick=()=>{b()})}return{open(){Le("systemModal"),I(),c!=="restarting"&&c!=="stopped"&&q()},reconnect(){return b()},getMode(){return c}}}var Zt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Ca(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],r=n[2],o=n[3];return`#${a}${a}${r}${r}${o}${o}`.toLowerCase()}return t}function La(e,t={}){let n=Ca(t.initialColor||Zt[0]);e.innerHTML=`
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
        ${Zt.map(c=>`
          <button type="button" class="color-preset-dot ${c.toLowerCase()===n?"is-active":""}" data-preset-color="${c}" style="background:${c};" title="${c}" aria-label="\u9009\u62E9\u989C\u8272 ${c}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),i=Array.from(e.querySelectorAll("[data-preset-color]")),d=(c,m)=>{n=Ca(c,n),a.value=n,o.value=n,r.style.background=n;for(let u of i)u.classList.toggle("is-active",(u.dataset.presetColor||"").toLowerCase()===n);m&&t.onChange?.(n)};a.addEventListener("input",()=>{d(a.value,!0)}),o.addEventListener("input",()=>{let c=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(c)&&d(c,!0)}),o.addEventListener("blur",()=>{d(o.value,!0)});for(let c of i)c.onclick=()=>{d(c.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:c=>d(c,!1)}}function Aa(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),i=document.getElementById("tagName"),d=document.getElementById("tagParent"),c=document.getElementById("tagColorPickerHost"),m=document.getElementById("tagDesc"),u=document.getElementById("tagDefaultModelHost"),y=document.getElementById("tagDefaultPreset"),$=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagDefaultWorkflowId"),R=document.getElementById("tagWorkflowMeta"),A=document.getElementById("tagWorkflowInputsHost"),S=document.getElementById("tagPromptHint"),_=document.getElementById("tagSortOrder"),U=document.getElementById("tagDeletePolicy"),q=La(c,{initialColor:Zt[0]}),Z=null,Q=null,f=null,b=[],I=[],w={},L=0,C=async(P=!0,M)=>{try{let l=++L;w=P?{...w,...gt(A)}:{};let p=M!==void 0?M||"":g.value;p&&!Array.from(g.options).some(D=>D.value===p)&&(g.innerHTML=`<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option><option value="${s(p)}">${s(p)}</option>`,g.value=p);try{b=await Lt(e,Z?.activeRepositoryId)}catch{b=[]}if(l!==L)return;g.innerHTML=Ct(b,p,"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09"),g.value=p;let k=b.find(D=>D.canonicalRef===p);if(R.textContent=k?[k.description,k.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):"",!p){I=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{I=await At(e,p)}catch{I=[]}if(l!==L)return;A.innerHTML=Ut(I,w,!1,"tag")}catch{}},T=(P,M="")=>{if(!Z)return;let l=Mt(Z.snapshot?.tags||[]);d.innerHTML=['<option value="">\uFF08\u6839\u7EA7\u6807\u7B7E\uFF09</option>',...l.filter(D=>D.tag.id!==P).map(D=>`<option value="${D.tag.id}">${"\u3000".repeat(D.depth)}${s(D.tag.name)}</option>`)].join("");let p=Xe(Z);f?f.setState({boardState:Z,adapterName:p,value:M,includeTierOptions:!0}):f=yt(u,{transport:e,boardState:Z,adapterName:p,value:M,allowEmpty:!0,emptyLabel:"\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u5168\u5C40\u9ED8\u8BA4\uFF09",includeTierOptions:!0,allowCustom:!0});let k=[...new Set(["default",...Z.config?.verifyPresets||[],"skip"])];y.innerHTML=['<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',...k.map(D=>`<option value="${s(D)}">${D==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":D==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(D)}</option>`)].join("")},W=(P=null)=>{Q=null,o.textContent=P?`\u65B0\u5EFA\u5B50\u6807\u7B7E\uFF08\u7236\u6807\u7B7E #${P}\uFF09`:"\u65B0\u5EFA\u6807\u7B7E",r.reset(),q.setValue(Zt[0]),_.value="0",$.value="",w={},g.innerHTML='<option value="">\uFF08\u4E0D\u6307\u5B9A / \u7EE7\u627F\u7236\u7EA7\u6216\u9ED8\u8BA4\uFF09</option>',g.value="",T(null,""),d.value=P?String(P):"",C(!1,"")},F=P=>{Q=P.id,o.textContent=`\u7F16\u8F91\u6807\u7B7E #${P.id}\uFF1A${P.name}`,T(P.id,P.defaultModel||""),i.value=P.name,d.value=P.parentId?String(P.parentId):"",q.setValue(P.color||Zt[0]),m.value=P.description||"",y.value=P.defaultVerifyPreset||"",$.value=P.defaultRequireWalkthrough===!0?"true":P.defaultRequireWalkthrough===!1?"false":"",w=P.defaultWorkflowInputs?{...P.defaultWorkflowInputs}:{},S.value=P.promptHint||"",_.value=String(P.sortOrder||0),C(!0,P.defaultWorkflowId||"")},j=()=>{if(!Z)return;let P=Z.snapshot?.tags||[],M=Mt(P);if(M.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6682\u65E0\u6807\u7B7E\u3002\u53EF\u5728\u53F3\u4FA7\u521B\u5EFA\u5982\u201C\u603B\u5355 / \u67B6\u6784 / \u7B56\u5212 / \u7F16\u7801 / \u8D44\u4EA7\u201D\u7B49\u6811\u5F62\u5206\u7C7B\u3002</div>';return}a.innerHTML=M.map(({tag:p,depth:k})=>`
      <div class="tag-tree-row" style="padding-left:${k*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(p.color)};"></span>
          <strong>${s(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${s(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${s(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Bt(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">\u9700WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">\u514DWT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+\u5B50</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">\u6539</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">\u5220</button>
        </div>
      </div>
    `).join("");let l=new Map((Z.snapshot?.tags||[]).map(p=>[p.id,p]));a.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>W(Number(p.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let k=l.get(Number(p.dataset.editTag));k&&F(k)}}),a.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let k=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(k,U.value),h("\u6807\u7B7E\u5DF2\u79FB\u9664"),Q===k&&W(),await t()}catch(D){h(`\u5220\u9664\u5931\u8D25\uFF1A${D.message}`)}})()}})},B=()=>{f?.destroy(),f=null,Pe("tagModal")};return We({id:"tagModal",onClose:B}),document.getElementById("closeTagModalBtn").onclick=B,document.getElementById("resetTagFormBtn").onclick=()=>W(),g.onchange=()=>{w={},C(!1,g.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let P=await e.seedDefaultTags();h(P.createdCount>0?`\u5DF2\u8865\u5145\u5BFC\u5165 ${P.createdCount} \u4E2A\u9ED8\u8BA4\u6807\u7B7E`:"\u9ED8\u8BA4\u6807\u7B7E\u5DF2\u5168\u90E8\u5B58\u5728\uFF0C\u65E0\u9700\u91CD\u590D\u5BFC\u5165"),await t()}catch(P){h(`\u5BFC\u5165\u9ED8\u8BA4\u6807\u7B7E\u5931\u8D25\uFF1A${P.message}`)}})()},r.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let M=d.value?Number(d.value):null,l={name:i.value.trim(),color:q.getValue()||Zt[0],description:m.value.trim(),sortOrder:Number(_.value)||0},p=f?.getValue()||"",k=g.value?qt({...w,...gt(A)}):void 0;Q!==null?(M!==null?l.parentId=M:l.clearParentId=!0,p?l.defaultModel=p:l.clearDefaultModel=!0,y.value?l.defaultVerifyPreset=y.value:l.clearDefaultVerifyPreset=!0,$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,g.value?(l.defaultWorkflowId=g.value,k?l.defaultWorkflowInputs=k:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),S.value.trim()?l.promptHint=S.value.trim():l.clearPromptHint=!0,await e.updateTag(Q,l),h("\u6807\u7B7E\u5DF2\u66F4\u65B0")):(M!==null&&(l.parentId=M),p&&(l.defaultModel=p),y.value&&(l.defaultVerifyPreset=y.value),$.value==="true"?l.defaultRequireWalkthrough=!0:$.value==="false"&&(l.defaultRequireWalkthrough=!1),g.value&&(l.defaultWorkflowId=g.value,k&&(l.defaultWorkflowInputs=k)),S.value.trim()&&(l.promptHint=S.value.trim()),await e.createTag(l),h("\u6807\u7B7E\u5DF2\u521B\u5EFA")),W(),await t()}catch(M){h(`\u4FDD\u5B58\u6807\u7B7E\u5931\u8D25\uFF1A${M.message}`)}})()}),{open(P){Z=P,W(),j(),Le("tagModal",{focusSelector:"#tagName"})},refresh(P){Z=P,n.classList.contains("hidden")||(f?.setState({boardState:P}),j())}}}function Ra(e,t,n){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),i=document.getElementById("inTitle"),d=document.getElementById("inDesc"),c=document.getElementById("inPriority"),m=document.getElementById("inMode"),u=document.getElementById("taskWorkflowLockNotice"),y=document.getElementById("taskWorkflowWrap"),$=document.getElementById("inWorkflowId"),g=document.getElementById("inWorkflowMeta"),R=document.getElementById("inWorkflowInputsHost"),A=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),_=document.getElementById("taskTierShortcutHost"),U=document.getElementById("inAdapter"),q=document.getElementById("inModelSelectorHost"),Z=document.getElementById("inPreset"),Q=document.getElementById("inRequireWalkthrough"),f=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),I=document.getElementById("tagPicker"),w=document.getElementById("depSearchInput"),L=document.getElementById("depShowDone"),C=document.getElementById("depSelectedChips"),T=document.getElementById("depPicker"),W=document.getElementById("submitTaskBtn"),F=document.getElementById("taskAddImgBtn"),j=document.getElementById("taskAddFileBtn"),B=document.getElementById("taskAttImageInput"),P=document.getElementById("taskAttFileInput"),M=document.getElementById("taskAttDropZone"),l=document.getElementById("taskAttEmptyHint"),p=document.getElementById("taskAttList"),k=null,D=null,O=new Set,N=new Set,J=[],re=new Set,me=0,ge=!1,Ie=!1,te=!1,pe=!1,se=!1,ce=null,oe=!0,ue="",K=null,G=[],x=[],V={},z=0;Q.onchange=()=>{te=!0};let Y=()=>!!D?.workflowRunId,ee=async(de=!0,X)=>{try{let fe=m.value==="Workflow",Se=Y();if(u.classList.toggle("hidden",!Se),m.disabled=Se,$.disabled=Se,y.classList.toggle("hidden",!fe),!fe){g.textContent="",R.classList.add("hidden"),R.innerHTML="";return}let Oe=++z;V=de?{...V,...gt(R)}:{};let Be=X!==void 0?X||"":$.value||D?.workflowId||"";Be&&!Array.from($.options).some(ye=>ye.value===Be)&&($.innerHTML=`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Be)}">${s(Be)}</option>`,$.value=Be);try{G=await Lt(e,k?.activeRepositoryId)}catch{G=[]}if(Oe!==z)return;$.innerHTML=Ct(G,Be),$.value=Be;let he=G.find(ye=>ye.canonicalRef===Be);if(g.textContent=he?[he.description,he.hasCommandVerify?"\u542B command \u9A8C\u8BC1":""].filter(Boolean).join(" \xB7 "):Be?"":"\u8BF7\u9009\u62E9\u8981\u6267\u884C\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F",!Be){x=[],R.classList.add("hidden"),R.innerHTML="";return}R.classList.remove("hidden"),R.innerHTML='<div class="text-faint" style="font-size:11px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u53C2\u6570\u5B9A\u4E49\u2026</div>';try{x=await At(e,Be)}catch{x=[]}if(Oe!==z)return;R.innerHTML=Ut(x,V,Se,"task")}catch{}},ie=()=>{ln(_,k,{adapterName:U.value,model:ce||K?.getValue()||""},{onSelectTier:(X,fe)=>{if(ge=!0,oe=!1,ce=X,fe.isConfigured){if(k?.adapters?.some(Se=>Se.name.toLowerCase()===fe.adapterName.toLowerCase())){let Se=k.adapters.find(Oe=>Oe.name.toLowerCase()===fe.adapterName.toLowerCase()).name;U.value=Se}Ue(U.value,fe.model)}else Ue(U.value,X),h(`${X.toUpperCase()} \u6863\u4F4D\u5C1A\u672A\u81EA\u5B9A\u4E49\uFF0C\u53EF\u5728\u300C\u7528\u6237\u914D\u7F6E\u300D\u4E2D\u7ED1\u5B9A\u4E13\u5C5E Harness \u4E0E\u6A21\u578B`);ie()},onOpenTierConfig:n?()=>{n()}:void 0});let de=_.querySelector(".tier-shortcut-bar");if(de&&k){let X=Xe(k),fe=k.config?.defaultModel||"pro",Se=document.createElement("button");Se.type="button",Se.className=`btn btn-xs${oe?" btn-primary":""}`,Se.title=`\u8DDF\u968F\u5F53\u524D\u9ED8\u8BA4\u914D\u7F6E\uFF08${X} / ${fe}\uFF09\uFF0C\u9ED8\u8BA4\u914D\u7F6E\u53D8\u66F4\u65F6\u672A\u5F00\u59CB\u5DE5\u5355\u4F1A\u81EA\u52A8\u540C\u6B65`,Se.textContent=oe?"\u2713 \u8DDF\u968F\u9ED8\u8BA4":"\u8DDF\u968F\u9ED8\u8BA4",Se.onclick=()=>{ge=!0,oe=!0,ce=null,U.value=X,Ue(X,fe)},de.appendChild(Se)}},Me=()=>JSON.stringify({title:i.value,desc:d.value,priority:c.value,mode:m.value,workflowId:$.value,workflowInputs:m.value==="Workflow"?{...V,...gt(R)}:{},autoMerge:A.value,parent:S.value,adapter:U.value,model:K?.getValue()||"",preset:Z.value,walkthrough:Q.checked,publish:b.checked,deps:[...O].sort((de,X)=>de-X),tags:[...N].sort((de,X)=>de-X),attIds:J.map(de=>de.id)}),ke=()=>a.classList.contains("hidden")?!1:me>0||re.size>0?!0:Me()!==ue,Ce=()=>{l.classList.toggle("hidden",J.length>0||me>0);let de=me>0?`<span class="tag tag-wait">\u23F3 \u6B63\u5728\u4E0A\u4F20 ${me} \u4E2A\u9644\u4EF6...</span>`:"";p.innerHTML=Vn(J,e)+de,cn(p,J,e,{onRemovePending:async X=>{J=J.filter(fe=>fe.id!==X.id),Ce(),re.has(X.id)&&(re.delete(X.id),await e.deleteAttachment(X.id).catch(()=>{}))}})},Ne=async de=>{if(de.length!==0){me+=de.length,Ce();try{let X=await xn(de,e,{maxCount:50,currentCount:J.length});for(let fe of X)J.push(fe),re.add(fe.id);X.length>0&&h(`\u5DF2\u6DFB\u52A0 ${X.length} \u4E2A\u9644\u4EF6`)}catch(X){h(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF1A${X.message}`)}finally{me=Math.max(0,me-de.length),Ce()}}};F.onclick=()=>{B.value="",B.click()},j.onclick=()=>{P.value="",P.click()},B.onchange=()=>{let de=B.files?Array.from(B.files):[];de.length>0&&Ne(de)},P.onchange=()=>{let de=P.files?Array.from(P.files):[];de.length>0&&Ne(de)},jt(M,de=>{Ne(de)}),jt(d,de=>{Ne(de)}),d.addEventListener("paste",de=>{let X=dn(de.clipboardData);X.length>0&&(de.preventDefault(),Ne(X))});let Ue=(de,X)=>{if(!k)return;let fe=k.modelsByAdapter?.[de]||[],Se=X||fe[0]?.modelId||"";K?K.setState({boardState:k,adapterName:de,value:Se}):K=yt(q,{transport:e,boardState:k,adapterName:de,value:Se,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ge=!0,oe=!1,ce=null,ie()}}),ie()},kt=()=>{if(!k)return;let de=Mt(k.snapshot.tags||[]);if(de.length===0){I.innerHTML='<span class="task-id">\u6682\u65E0\u6807\u7B7E\uFF08\u53EF\u5728\u9876\u90E8\u201C\u6807\u7B7E\u7BA1\u7406\u201D\u521B\u5EFA\u7C7B\u578B\u6807\u7B7E\uFF09</span>';return}I.innerHTML=de.map(({tag:X,depth:fe})=>{let Se=N.has(X.id)?"checked":"",Oe=[X.defaultModel?`\u6A21\u578B:${X.defaultModel}`:"",X.defaultVerifyPreset?`\u9A8C\u8BC1:${X.defaultVerifyPreset}`:"",X.defaultWorkflowId?`\u5DE5\u4F5C\u6D41:${X.defaultWorkflowId}`:"",X.defaultRequireWalkthrough===!0?"\u9700WT":X.defaultRequireWalkthrough===!1?"\u514DWT":""].filter(Boolean).join(" \xB7 ");return`
        <label class="picker-row" style="padding-left:${fe*14+4}px;">
          <input type="checkbox" value="${X.id}" ${Se} />
          <span class="color-dot" style="background:${s(X.color)};"></span>
          <span>${s(X.name)}</span>
          ${Oe?`<span class="task-id">(${s(Oe)})</span>`:""}
        </label>
      `}).join(""),I.querySelectorAll('input[type="checkbox"]').forEach(X=>{X.onchange=()=>{let fe=Number(X.value);X.checked?N.add(fe):N.delete(fe),!D&&k&&ft(k.snapshot?.tags||[])}})},ft=de=>{let X=new Map(de.map(he=>[he.id,he])),fe=null,Se=null,Oe=null,_e=null,Be=null;for(let he of N){let ye=he,Re=new Set;for(;ye&&!Re.has(ye);){Re.add(ye);let $e=X.get(ye);if(!$e)break;!fe&&$e.defaultModel&&(fe=$e.defaultModel),!Se&&$e.defaultVerifyPreset&&(Se=$e.defaultVerifyPreset),!_e&&$e.defaultWorkflowId?(_e=$e.defaultWorkflowId,$e.defaultWorkflowInputs&&Object.keys($e.defaultWorkflowInputs).length>0&&(Be={...$e.defaultWorkflowInputs})):!Be&&$e.defaultWorkflowInputs&&Object.keys($e.defaultWorkflowInputs).length>0&&(Be={...$e.defaultWorkflowInputs}),Oe===null&&typeof $e.defaultRequireWalkthrough=="boolean"&&(Oe=$e.defaultRequireWalkthrough),ye=$e.parentId}}if(!ge&&fe){let he=Sn(fe);if(he&&k){oe=!1,ce=he;let ye=Tn(k,he);if(ye.isConfigured){let Re=(k.adapters||[]).find($e=>$e.name.toLowerCase()===ye.adapterName.toLowerCase());Re&&(U.value=Re.name),Ue(U.value,ye.model)}else Ue(U.value,fe)}else oe=!1,ce=null,Ue(U.value,fe)}else if(!ge&&!fe&&k){oe=!0,ce=null;let he=Xe(k);U.value=he,Ue(he,k.config?.defaultModel||"pro")}if(!Ie&&Se&&(Z.value=Se),!te){let he=!!S.value;Q.checked=he?!1:Oe!==null?Oe:!!k?.config?.requireWalkthroughByDefault}!pe&&!se&&(_e?(m.value="Workflow",V=Be?{...Be}:{},ee(!0,_e)):m.value==="Workflow"&&(m.value="AutoImplement",$.value="",V={},ee(!1,"")))},Ee=()=>{if(!k)return;let de=k.snapshot?.tasks||[],X=new Map((k.snapshot?.tags||[]).map(he=>[he.id,he])),fe=new Map(de.map(he=>[he.id,he])),Se=w.value.trim().toLowerCase(),Oe=L.checked,_e=D?.id??-1;O.size===0?C.innerHTML='<span class="task-id">\u672A\u9009\u62E9\u524D\u7F6E\u5DE5\u5355</span>':(C.innerHTML=[...O].map(he=>{let ye=fe.get(he),Re=ye?`#${ye.id} ${ye.title}`:`#${he}`;return`<span class="chip">#${he} ${s(ye?ye.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${he}" title="${s(Re)}">\xD7</button></span>`}).join(""),C.querySelectorAll("[data-remove-dep]").forEach(he=>{he.onclick=()=>{O.delete(Number(he.dataset.removeDep)),Ee()}}));let Be=de.filter(he=>!he.isArchived&&he.id!==_e&&he.status!=="Cancelled").filter(he=>Oe||he.status!=="Done"||O.has(he.id)).filter(he=>{if(!Se)return!0;let ye=Se.startsWith("#")?Se.slice(1):Se,Re=(he.tagIds||[]).map($e=>X.get($e)?.name||"").join(" ").toLowerCase();return String(he.id).includes(ye)||he.title.toLowerCase().includes(Se)||(st[he.status]||he.status).toLowerCase().includes(Se)||Re.includes(Se)}).sort((he,ye)=>{let Re=he.status==="Done"?1:0,$e=ye.status==="Done"?1:0;return Re!==$e?Re-$e:ye.id-he.id});T.innerHTML=Be.length>0?Be.slice(0,80).map(he=>{let ye=O.has(he.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${he.id}" ${ye} />
              <span class="status-badge st-${s(he.status)}">${s(st[he.status]||he.status)}</span>
              <span class="task-key task-key-sm">#${he.id}</span>
              <span class="picker-text">${s(he.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">\u65E0\u5339\u914D\u7684\u524D\u7F6E\u5DE5\u5355</span>',T.querySelectorAll('input[type="checkbox"]').forEach(he=>{he.onchange=()=>{let ye=Number(he.value);he.checked?O.add(ye):O.delete(ye),Ee()}})};U.onchange=()=>{ge=!0,oe=!1,ce=null;let de=U.value,X=K?.getValue()||"",fe=k?.modelsByAdapter?.[de]||[],Se=fe.some(Oe=>Oe.modelId.toLowerCase()===X.toLowerCase());Ue(de,Se?X:fe[0]?.modelId||X)},Z.onchange=()=>{Ie=!0},m.onchange=()=>{pe=!0,ee(!0)},$.onchange=()=>{se=!0,V={},ee(!1,$.value)},S.onchange=()=>{!D&&k&&ft(k.snapshot?.tags||[])},w.oninput=Ee,L.onchange=Ee;let Ot=(de,X,fe,Se,Oe,_e)=>{k=de,U.innerHTML=(de.adapters||[]).map(ye=>`<option value="${s(ye.name)}">${s(ye.displayName||ye.name)} (${ye.isAvailable?"\u5C31\u7EEA":"\u672A\u8FDE"})</option>`).join(""),U.value=Se;let Be=[...new Set(["default",...de.config?.verifyPresets||[],"skip"])];Z.innerHTML=Be.map(ye=>`<option value="${s(ye)}">${ye==="default"?"\u9ED8\u8BA4\u9A8C\u8BC1":ye==="skip"?"\u8DF3\u8FC7\u9A8C\u8BC1":s(ye)}</option>`).join(""),Z.value=Be.includes(_e)?_e:"default";let he=(de.snapshot?.tasks||[]).filter(ye=>!ye.isArchived&&ye.id!==X&&ye.status!=="Cancelled");S.innerHTML=['<option value="">\uFF08\u65E0\u7236\u5DE5\u5355 / \u9876\u5C42\u5DE5\u5355\uFF09</option>',...he.map(ye=>`<option value="${ye.id}">#${ye.id} [${s(st[ye.status]||ye.status)}] ${s(ye.title)}</option>`)].join(""),S.value=fe?String(fe):"",Ue(Se,Oe),w.value="",L.checked=!1,kt(),Ee()},Ae=(de,X=null,fe)=>{D=null,ge=!1,Ie=!1,te=!1,pe=!1,se=!1,oe=!0,ce=null,O=new Set,N=new Set,J=[],re=new Set,me=0,x=[],V={},r.textContent=X?`\u6D3E\u53D1\u5B50\u5DE5\u5355\uFF08\u7236\u5DE5\u5355 #${X}\uFF09`:"\u65B0\u5EFA\u5DE5\u5355",W.textContent="\u521B\u5EFA\u5DE5\u5355",f.classList.remove("hidden"),o.reset(),c.value="50",m.value="AutoImplement",m.disabled=!1,$.disabled=!1,$.innerHTML='<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value="",A.value=de.config.autoMergeByDefault?"true":"false",Q.checked=X?!1:!!de.config.requireWalkthroughByDefault,b.checked=!0,Ot(de,null,X,Xe(de),de.config.defaultModel||"pro","default"),ee(!1,""),Ce(),fe?.title&&(i.value=fe.title),fe?.description&&(d.value=fe.description),ue=Me(),Le("taskModal",{focusSelector:"#inTitle"})},De=(de,X,fe)=>{if(D=X,ge=!1,Ie=!0,te=!0,pe=!0,se=!!X.workflowId,x=[],V=X.workflowInputs?{...X.workflowInputs}:{},oe=X.modelSource==="default",ce=X.modelSource?.startsWith("tier:")?Sn(X.modelSource.slice(5)):null,O=new Set(X.dependencyIds||[]),N=new Set(X.tagIds||[]),J=fe?[...fe]:[],re=new Set,me=0,r.textContent=`\u7F16\u8F91\u5DE5\u5355 #${X.id}`,W.textContent="\u4FDD\u5B58\u4FEE\u6539",f.classList.add("hidden"),i.value=X.title,d.value=X.description,c.value=String(X.priority),!Array.from(m.options).some(_e=>_e.value===X.executionMode)&&X.executionMode){let _e=document.createElement("option");_e.value=X.executionMode,_e.textContent=X.executionMode,_e.hidden=!0,m.appendChild(_e)}m.value=X.executionMode||"AutoImplement";let Oe=X.workflowId||"";if($.innerHTML=Oe?`<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option><option value="${s(Oe)}">${s(Oe)}</option>`:'<option value="">\u2014 \u8BF7\u9009\u62E9\u5DE5\u4F5C\u6D41\u6A21\u677F \u2014</option>',$.value=Oe,A.value=X.autoMerge?"true":"false",Q.checked=!!X.requireWalkthrough,Ot(de,X.id,X.parentTaskId??null,X.adapterName,X.model,X.verifyPreset),ee(!0,Oe),Ce(),ue=Me(),Le("taskModal",{focusSelector:"#inTitle"}),!fe){let _e=X.id;e.getTask(_e).then(Be=>{if(D?.id===_e&&Be?.detail?.attachments){let he=J.filter(ye=>re.has(ye.id));J=[...Be.detail.attachments,...he],Ce(),ue=Me()}}).catch(()=>{})}},nt=()=>{let de=[...re];re.clear();for(let X of de)e.deleteAttachment(X).catch(()=>{})},Ve=()=>{nt(),K?.destroy(),K=null,Pe("taskModal"),D=null,J=[]};return We({id:"taskModal",onClose:Ve,hasUnsavedChanges:ke,unsavedMessage:"\u5DE5\u5355\u8868\u5355\u5B58\u5728\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u8BEF\u89E6\u5173\u95ED\uFF08\u53EF\u70B9\u201C\u53D6\u6D88\u201D\u653E\u5F03\uFF09"}),document.getElementById("closeTaskModalBtn").onclick=Ve,document.getElementById("cancelTaskModalBtn").onclick=Ve,o.addEventListener("submit",de=>{de.preventDefault(),(async()=>{try{let X=U.value,fe=K?.getValue()||"",Se=!!K?.isCustomValue(),Oe=!!K?.shouldSaveCustom();if(!fe){h("\u8BF7\u9009\u62E9\u6216\u8F93\u5165\u6709\u6548\u7684\u6A21\u578B ID");return}if(Se&&Oe&&await e.saveModel(X,fe,fe,"\u5F00\u5355\u65F6\u4FDD\u5B58\u7684\u81EA\u5B9A\u4E49\u6A21\u578B"),me>0){h("\u8BF7\u7B49\u5F85\u9644\u4EF6\u4E0A\u4F20\u5B8C\u6210\u540E\u518D\u63D0\u4EA4");return}let _e=S.value,Be=_e?Number(_e):void 0,he=J.map(mt=>mt.id),ye=Y();if(m.value==="Workflow"&&!$.value&&!ye){h("\u9009\u62E9\u5DE5\u4F5C\u6D41\u7F16\u6392\u6A21\u5F0F\u65F6\u5FC5\u987B\u6307\u5B9A\u5DE5\u4F5C\u6D41\u6A21\u677F");return}let Re;if(!ye&&m.value==="Workflow"&&$.value){let mt={...V,...gt(R)};for(let It of x)if(It.required&&!(mt[It.name]??"").trim()){h(`\u8BF7\u586B\u5199\u5DE5\u4F5C\u6D41\u5FC5\u586B\u53C2\u6570\uFF1A${It.name}`);return}Re=qt(mt)}let $e={title:i.value.trim(),description:d.value.trim(),priority:Number(c.value),executionMode:m.value,autoMerge:A.value==="true",requireWalkthrough:Q.checked,verifyPreset:Z.value,dependencyIds:[...O],tagIds:[...N],attachmentIds:he};if(D)ye?delete $e.executionMode:m.value==="Workflow"&&$.value?($e.workflowId=$.value,Re?$e.workflowInputs=Re:D.workflowInputs&&Object.keys(D.workflowInputs).length>0&&($e.clearWorkflowInputs=!0)):(D.workflowId&&($e.clearWorkflowId=!0),D.workflowInputs&&Object.keys(D.workflowInputs).length>0&&($e.clearWorkflowInputs=!0)),ge&&(oe?$e.useDefaultModel=!0:ce?($e.adapterName="auto",$e.model=ce):($e.adapterName=X,$e.model=fe)),Be?$e.parentTaskId=Be:$e.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(D.status)||delete $e.dependencyIds,await e.updateTask(D.id,$e),re.clear(),h(`\u5DE5\u5355 #${D.id} \u5DF2\u4FDD\u5B58\u4FEE\u6539`);else{oe||(ce?($e.adapterName="auto",$e.model=ce):ge&&($e.adapterName=X,$e.model=fe)),Be&&($e.parentTaskId=Be),m.value==="Workflow"&&$.value&&($e.workflowId=$.value,Re&&($e.workflowInputs=Re)),$e.publishImmediately=b.checked;let mt=await e.createTask($e);re.clear(),h(`\u5DF2\u521B\u5EFA\u5DE5\u5355 #${mt.id}`)}Ve(),await t()}catch(X){h(`\u64CD\u4F5C\u5931\u8D25\uFF1A${X.message}`)}})()}),{openCreate:Ae,openEdit:De,refresh:de=>{k=de,a.classList.contains("hidden")||(K?.setState({boardState:de}),ie())},close:Ve}}function Ha(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),i=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),c="radar",m=null,u=null,y=null,$="",g="",R=!1,A="Tools/Testing/SmartTest.json",S=!1,_=()=>{a.classList.toggle("active",c==="radar"),r.classList.toggle("active",c==="slow"),o.classList.toggle("active",c==="smart")},U=()=>{if(_(),S&&!m&&c!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">\u6B63\u5728\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u4E0E\u74F6\u9888\u8BCA\u65AD...</div>';return}c==="radar"?q():c==="slow"?Z():Q()},q=()=>{if(!m){n.innerHTML='<div class="empty-col" style="padding:24px;">\u6682\u65E0\u5386\u53F2\u6027\u80FD\u753B\u50CF\uFF0C\u8FD0\u884C\u4E00\u6B21\u6258\u7BA1\u6D4B\u8BD5\u540E\u5C06\u81EA\u52A8\u91C7\u96C6 .trx / JUnit / go-json \u6570\u636E\u3002</div>';return}let L=m.latestProfile,C=m.activeDiagnostics||[],T=m.recentRuns||[],W=(m.flakyTests||[]).filter(O=>O.flakyTransitions>0).length,F=L?`${Number(L.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(L.parallelismEfficiencyRatio??0)*100)}%)`:"-",j=L?ze(L.wallDurationMs):"-",B=L?`${L.totalCases} \u9879\uFF08${L.failedCases} \u5931\u8D25\uFF09`:"\u6682\u65E0\u660E\u7EC6",P=C.length>0?C.map(O=>`
            <div class="prof-diag-card ${O.severity==="Error"?"prof-diag-err":O.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(O.code)}</span>
                <strong>${s(O.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(O.message)}</div>
              ${O.suggestion?`<div class="prof-diag-sug">\u{1F4A1} ${s(O.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">\u2713 \u5F53\u524D\u672A\u53D1\u73B0\u660E\u663E\u7684\u5206\u7247\u5931\u8861\u3001\u4E32\u884C\u74F6\u9888\u6216\u8017\u65F6\u56DE\u5F52\u544A\u8B66\u3002</div>',M=Array.isArray(L?.stepProfiles)?L.stepProfiles:[],l=L&&M.length>0?`
        <div class="prof-section-head"><span>\u6700\u8FD1\u4E00\u8F6E\u6B65\u9AA4\u5E76\u884C\u5EA6\u753B\u50CF\uFF08#${L.taskId} \xB7 ${s(L.runId)}\uFF09</span></div>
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
              ${M.map(O=>`
                <tr class="${O.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(O.stepCommand)}">${O.isSerialBottleneck?"\u26A0 ":""}${s(O.shortLabel)}</td>
                  <td>${s(ze(O.wallDurationMs))}</td>
                  <td>${O.cumulativeCaseDurationMs>0?s(ze(O.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${O.allocatedCores} \u6838</td>
                  <td>${(O.effectiveParallelism??0)>0?`${Number(O.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${O.totalCases>0?`${O.totalCases}${O.failedCases>0?` (${O.failedCases}\u5931)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...T.map(O=>O.wallDurationMs)),k=T.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u8FD1\u671F\u8FD0\u884C\u8017\u65F6\u8D8B\u52BF\uFF08\u8FD1 ${T.length} \u6B21\uFF09</span></div>
        <div class="prof-trend-list">
          ${T.slice().reverse().map(O=>{let N=Math.max(4,Math.round(O.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${O.taskId} \xB7 ${s(O.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${O.failedCases>0?"is-fail":""}" style="width:${N}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ze(O.wallDurationMs))} \xB7 ${Number(O.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6700\u8FD1\u6302\u949F\u8017\u65F6</div>
          <div class="prof-kpi-val">${s(j)}</div>
          <div class="prof-kpi-sub">${s(B)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6709\u6548\u5E76\u884C\u5EA6</div>
          <div class="prof-kpi-val">${s(F)}</div>
          <div class="prof-kpi-sub">${L?`\u914D\u989D ${L.allocatedCores} \u6838`:"\u7B49\u5F85\u9996\u6B21\u62A5\u544A"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6D3B\u8DC3\u74F6\u9888\u544A\u8B66</div>
          <div class="prof-kpi-val">${C.length}</div>
          <div class="prof-kpi-sub">${m.configHealth?.hotReloaded?"\u5DF2\u70ED\u91CD\u8F7D\u914D\u7F6E":"\u914D\u7F6E\u540C\u6B65\u4E2D"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">\u6CE2\u52A8\u4E0D\u7A33\u5B9A\u7528\u4F8B</div>
          <div class="prof-kpi-val">${W}</div>
          <div class="prof-kpi-sub">\u8DE8\u6B21\u901A\u8D25\u7FFB\u8F6C\u8BA1\u6570</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>\u8BCA\u65AD\u544A\u8B66\u4E0E\u4F18\u5316\u5EFA\u8BAE</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ \u57FA\u4E8E\u74F6\u9888\u65B0\u5EFA\u4F18\u5316\u5DE5\u5355</button>
      </div>
      <div class="stack-sm">${P}</div>
      ${l}
      ${k}
    `;let D=document.getElementById("profCreateOptTaskBtn");D&&(D.onclick=()=>{let O=[];if(C.length>0){O.push("## \u68C0\u6D4B\u5230\u7684\u6D4B\u8BD5\u74F6\u9888\u544A\u8B66");for(let N of C)O.push(`- [${N.code}] ${N.title}: ${N.message}${N.suggestion?`\uFF08\u5EFA\u8BAE\uFF1A${N.suggestion}\uFF09`:""}`);O.push("")}if((m?.slowestSuites||[]).length>0){O.push("## Top \u6162\u6D4B\u8BD5\u5957\u4EF6/\u7C7B");for(let N of(m?.slowestSuites||[]).slice(0,8))O.push(`- ${N.suiteKey}: \u4E2D\u4F4D ${(N.medianDurationMs/1e3).toFixed(1)}s\uFF08\u5360\u6BD4 ${N.sharePercent}% / ${N.caseCount} \u7528\u4F8B\uFF09`)}w(),t("\u4F18\u5316\u9AD8\u8017\u65F6\u6D4B\u8BD5\u5957\u4EF6\u4E0E\u5E76\u884C\u5206\u7247\u6548\u7387",O.join(`
`)||"\u57FA\u4E8E AgentBoard \u6D4B\u8BD5\u753B\u50CF\u5206\u6790\u5E76\u4F18\u5316\u6162\u6D4B\u4E0E\u4E32\u884C\u74F6\u9888\u3002")})},Z=()=>{let L=m?.slowestSuites||[],C=m?.latestProfile?.topSlowCases||[],T=m?.flakyTests||[],W=L.length>0?`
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
              ${L.map(B=>{let P=B.deltaVsBaselineMs?`${B.deltaVsBaselineMs>0?"+":""}${ze(B.deltaVsBaselineMs)}`:"-",M=(B.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(B.suiteKey)}</td>
                    <td>${s(ze(B.medianDurationMs))}</td>
                    <td>${s(ze(B.latestDurationMs))}</td>
                    <td ${M}>${s(P)}</td>
                    <td>${B.caseCount}</td>
                    <td>${Number(B.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">\u5C1A\u672A\u91C7\u96C6\u5230\u5957\u4EF6\u7EA7\u8017\u65F6\u8BB0\u5F55\u3002</div>',F=C.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6700\u6162\u5355\u7528\u4F8B (Top ${C.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u6D4B\u8BD5\u7C7B / \u5957\u4EF6</th><th>\u7528\u4F8B\u540D</th><th>\u8017\u65F6</th><th>\u7ED3\u679C</th></tr>
            </thead>
            <tbody>
              ${C.map(B=>`
                <tr>
                  <td class="mono">${s(B.suiteKey)}</td>
                  <td class="mono">${s(B.caseName)}</td>
                  <td>${s(ze(B.durationMs))}</td>
                  <td>${s(B.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",j=T.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>\u5E76\u53D1\u4E0D\u7A33\u5B9A\u4E0E\u9891\u7E41\u5931\u8D25\u7528\u4F8B\u8FFD\u8E2A</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>\u7528\u4F8B</th><th>\u7FFB\u8138\u6B21</th><th>\u901A / \u8D25</th><th>\u6700\u65B0\u6458\u8981</th></tr>
            </thead>
            <tbody>
              ${T.map(B=>`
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
      ${W}
      ${F}
      ${j}
    `},Q=()=>{let L=u?.configHealth||m?.configHealth,C=L?`${L.status}${L.hotReloaded?" \xB7 \u5DF2\u70ED\u91CD\u8F7D":""}`:"\u672A\u68C0\u6D4B",T=u?.previewSteps||[],W=(y?.projectGraph?.length?y.projectGraph:u?.projectGraph)||[],F=y?JSON.stringify(y.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>\u5F53\u524D\u4ED3\u5E93\u667A\u80FD\u6D4B\u8BD5\u5065\u5EB7\u72B6\u6001\uFF1A${s(C)}</strong>
          ${L?.preset?`<span class="tag">preset: ${s(L.preset)}</span>`:""}
          ${L?.dynamicShardingEnabled?'<span class="tag tag-hash">\u52A8\u6001\u88C5\u7BB1\u5DF2\u5F00\u542F</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          \u4E3B\u914D\u7F6E\uFF1A${s(L?.configSourcePath||"\u65E0\u78C1\u76D8 .agentboard.json")} \xB7 \u5916\u7F6E\u5206\u7247\uFF1A${s(L?.externalSmartTestPath||"\u672A\u72EC\u7ACB\u5916\u7F6E")}
        </div>
        ${L?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">\u26A0 ${L.warnings.map(s).join("\uFF1B")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${R?"checked":""} />
          <span>\u5F3A\u5236\u5168\u91CF</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">\u9884\u89C8\u5C55\u5F00\u6B65\u9AA4</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">\u81EA\u52A8\u626B\u63CF\u751F\u6210\u65B9\u6848</button>
        </div>
      </div>

      ${T.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>\u9884\u89C8\u5C55\u5F00\u7ED3\u679C\uFF08\u5171 ${T.length} \u6B65${u?.detectedPreset?` \xB7 \u8BC6\u522B\u751F\u6001 ${s(u.detectedPreset)}`:""}\uFF09</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>\u6807\u7B7E</th><th>\u5E76\u884C\u6279\u6B21 / \u6838\u914D\u989D</th><th>\u5C55\u5F00\u547D\u4EE4</th></tr>
            </thead>
            <tbody>
              ${T.map(k=>`
                <tr>
                  <td>${k.index}</td>
                  <td>${s(k.shortLabel)}</td>
                  <td class="mono">${k.parallelBatchId?s(k.parallelBatchId):"\u4E32\u884C"}${k.overrideMaxCpuCores?` \xB7 ${k.overrideMaxCpuCores}\u6838(off=${k.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(k.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${W.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>\u81EA\u52A8\u89E3\u6790\u7684\u9879\u76EE\u4F9D\u8D56\u56FE\uFF08${W.length} \u4E2A\u6A21\u5757\uFF09</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>\u6A21\u5757</th><th>\u7C7B\u578B</th><th>\u76EE\u5F55\u524D\u7F00</th><th>\u53D7\u5F71\u54CD\u6D4B\u8BD5</th></tr></thead>
            <tbody>
              ${W.slice(0,20).map(k=>{let D=Array.isArray(k.coveredTestIds)?k.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(k.name)}</strong></td>
                    <td>${k.isTestProject?"\u{1F9EA} \u6D4B\u8BD5":"\u6E90\u7801"}</td>
                    <td class="mono">${s(k.directoryPrefix||k.relativePath)}</td>
                    <td class="mono">${D.length>0?s(D.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${y?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>\u63A8\u8350\u5206\u7247\u914D\u7F6E\u8349\u6848\uFF08${s(y.displayName)}\uFF09</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(A)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">\u590D\u5236 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">\u5199\u5165\u4ED3\u5E93\u6587\u4EF6</button>
          </div>
        </div>
        ${(y.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(y.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(F)}</pre>
      `:""}
    `;let j=document.getElementById("profPresetSelect");j.value=$,j.onchange=()=>{$=j.value};let B=document.getElementById("profChangedPathsInput");B.onchange=()=>{g=B.value};let P=document.getElementById("profForceFullCb");P.onchange=()=>{R=P.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{b()},document.getElementById("profGenerateDraftBtn").onclick=()=>{I(!1)};let M=document.getElementById("profWritePathInput");M&&(M.onchange=()=>{A=M.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&F&&(l.onclick=()=>{dt(F,"\u5DF2\u590D\u5236\u63A8\u8350 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let k=(M?.value||A).trim()||"Tools/Testing/SmartTest.json";await Ke(`\u786E\u5B9A\u5C06\u81EA\u52A8\u751F\u6210\u7684\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5199\u5165\u4ED3\u5E93\u6587\u4EF6 ${k} \u5417\uFF1F`,"\u5199\u5165 SmartTest \u914D\u7F6E\u6587\u4EF6","\u786E\u8BA4\u5199\u5165")&&await I(!0,k)})()})},f=async()=>{S=!0;try{U(),m=await e.getTestProfiler(15,15)}catch(L){h(`\u52A0\u8F7D\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${L.message}`)}finally{S=!1;try{U()}catch(L){h(`\u6E32\u67D3\u6D4B\u8BD5\u6027\u80FD\u753B\u50CF\u5931\u8D25\uFF1A${L.message}`)}}},b=async()=>{try{let L=g.split(/[,;\n]/).map(C=>C.trim()).filter(Boolean);u=await e.previewSmartTest({preset:$||void 0,changedPaths:L.length>0?L:void 0,forceFull:R}),U()}catch(L){h(`\u9884\u89C8\u667A\u80FD\u5206\u7247\u5931\u8D25\uFF1A${L.message}`)}},I=async(L,C)=>{try{y=await e.generateSmartTest({preset:$||void 0,writeFile:L,outputPath:C||A}),L?(h(y.writtenFilePath?`\u5DF2\u5199\u5165 ${y.writtenFilePath}`:"\u5DF2\u5199\u5165\u63A8\u8350\u914D\u7F6E\u6587\u4EF6"),await b()):U()}catch(T){h(`\u751F\u6210\u63A8\u8350\u5206\u7247\u914D\u7F6E\u5931\u8D25\uFF1A${T.message}`)}},w=()=>{Pe("testProfilerModal")};return We({id:"testProfilerModal",onClose:w}),d.onclick=w,i.onclick=()=>{c==="smart"?b():f()},a.onclick=()=>{c="radar",U()},r.onclick=()=>{c="slow",U()},o.onclick=()=>{c="smart",U(),u||b()},{open:async()=>{c="radar",Le("testProfilerModal"),await f()},reset:()=>{m=null,u=null,y=null},close:w}}var Zo=`schemaVersion: 1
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
`;function Xo(e){switch(e){case"Repo":return{cls:"tag-wf",text:"\u4ED3\u5E93"};case"Global":return{cls:"tag-hash",text:"\u5168\u5C40"};case"Builtin":return{cls:"tag-plan",text:"\u5185\u7F6E"};default:return{cls:"",text:e}}}function er(e,t){let n=[];return e.length>0&&n.push(`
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
    `),n.join("")}function tr(e){if(!e)return'<div class="empty-col" style="padding:18px;">\u6682\u65E0\u5C55\u5E73\u6B65\u9AA4\u56FE\uFF08\u8BF7\u5148\u4FEE\u590D YAML \u6821\u9A8C\u9519\u8BEF\u540E\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\uFF09\u3002</div>';let t=new Map;for(let o of e.edges||[]){let i=t.get(o.fromStepId)||[];i.push(o),t.set(o.fromStepId,i)}let n=(e.subflowDomains||[]).length>0?`
      <div class="wf-lib-meta-box">
        <div class="wf-lib-meta-title">\u5B50\u6D41\u7A0B\u5C55\u5E73\u57DF (${e.subflowDomains.length})</div>
        <div class="wf-lib-chip-row">
          ${e.subflowDomains.map(o=>{let i=Array.isArray(o.stepIds)?o.stepIds:[];return`
              <span class="tag tag-wf" title="\u5165\u53E3: ${s(o.entryStepId)} \xB7 \u6B65\u9AA4\u6570: ${i.length}">
                ${s(o.domainId)} \u2190 ${s(o.subflowRef)} (${i.length}\u6B65)
              </span>
            `}).join("")}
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
    `:"",r=(e.nodes||[]).map((o,i)=>{let d=t.get(o.id)||[],c=[];(o.isEntry||o.id===e.entryStepId)&&c.push('<span class="tag tag-hash">\u5165\u53E3</span>'),o.isTerminal&&c.push('<span class="tag tag-plan">\u7EC8\u7ED3</span>'),o.subflowDomainId&&c.push(`<span class="tag tag-wf" title="\u6240\u5C5E\u5B50\u6D41\u7A0B\u57DF">${s(o.subflowDomainId)}</span>`),o.workspace&&o.workspace!=="Inherit"&&c.push(`<span class="tag">ws:${s(o.workspace)}</span>`),o.session&&o.session!=="Reuse"&&c.push(`<span class="tag">sess:${s(o.session)}</span>`),o.verifyMode&&c.push(`<span class="tag ${o.verifyMode==="Command"?"tag-err":"tag-plan"}">verify:${s(o.verifyMode)}</span>`),o.deliverMode&&c.push(`<span class="tag tag-hash">deliver:${s(o.deliverMode)}</span>`),o.maxIterations&&c.push(`<span class="tag tag-warn">max:${o.maxIterations}</span>`);let m=d.length>0?d.map(u=>{let y=[u.kind,u.branchName?`[${u.branchName}]`:"",u.decisionRole?`(${u.decisionRole})`:""].filter(Boolean).join(" ");return`
            <span class="wf-lib-edge-pill ${u.isLoopEdge?"is-loop":""}${u.isTerminalTarget?" is-term":""}">
              ${u.isLoopEdge?"\u21BA ":"\u2192 "}
              <span class="text-muted">${s(y)}</span>
              <strong>${s(u.toStepId)}</strong>
            </span>
          `}).join(""):'<span class="text-faint" style="font-size:11px;">\uFF08\u65E0\u51FA\u8FB9 / \u7EC8\u6001\uFF09</span>';return`
      <div class="wf-lib-node-card">
        <div class="wf-lib-node-head">
          <span class="task-key task-key-sm">#${i+1}</span>
          <strong class="mono">${s(o.id)}</strong>
          ${o.label&&o.label!==o.id?`<span class="text-muted">(${s(o.label)})</span>`:""}
          <span class="tag">${s(o.kind)}</span>
          ${c.join("")}
        </div>
        <div class="wf-lib-node-edges">${m}</div>
      </div>
    `}).join("");return`
    <div class="wf-lib-graph-summary">
      <span class="tag tag-wf">\u5165\u53E3: ${s(e.entryStepId)}</span>
      <span class="tag">\u8282\u70B9: ${e.nodeCount??(e.nodes||[]).length}</span>
      <span class="tag">\u8FDE\u8FB9: ${e.edgeCount??(e.edges||[]).length}</span>
      <span class="tag">\u5168\u5C40\u6B65\u6570\u7194\u65AD: ${e.maxTotalSteps}</span>
      ${e.hasCommandVerify?'<span class="tag tag-err">\u26A0 \u542B verify(command)</span>':""}
    </div>
    ${n}
    ${a}
    <div class="wf-lib-node-list">${r}</div>
  `}function Wa(e,t={}){let n=document.getElementById("workflowLibraryModal"),a=document.getElementById("wfLibList"),r=document.getElementById("wfLibRootHint"),o=document.getElementById("wfLibLayerFilter"),i=document.getElementById("wfLibKindFilter"),d=document.getElementById("wfLibSearch"),c=document.getElementById("wfLibIncludeShadowed"),m=document.getElementById("wfLibRefreshBtn"),u=document.getElementById("wfLibNewBtn"),y=document.getElementById("closeWorkflowLibraryBtn"),$=document.getElementById("wfLibDetailTitle"),g=document.getElementById("wfLibDetailMeta"),R=document.getElementById("wfLibDetailActions"),A=document.getElementById("wfLibDetailDiag"),S=document.getElementById("wfLibPaneGraph"),_=document.getElementById("wfLibPaneMermaid"),U=document.getElementById("wfLibPaneYaml"),q=document.getElementById("wfLibMermaidCode"),Z=document.getElementById("wfLibCopyMermaidBtn"),Q=document.getElementById("wfLibYamlEditor"),f=document.getElementById("wfLibSaveId"),b=document.getElementById("wfLibSaveScope"),I=document.getElementById("wfLibTrustWrap"),w=document.getElementById("wfLibTrustCommandVerify"),L=document.getElementById("wfLibTrustHint"),C=document.getElementById("wfLibValidateBtn"),T=document.getElementById("wfLibSaveBtn"),W=null,F=null,j=null,B=null,P=null,M="graph",l=!1,p=!1,k=!1,D=ce=>ce.trim().replace(/^(global|repo):/i,""),O=()=>{n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.classList.toggle("active",ce.dataset.wflibTab===M)}),S.classList.toggle("hidden",M!=="graph"),_.classList.toggle("hidden",M!=="mermaid"),U.classList.toggle("hidden",M!=="yaml")};n.querySelectorAll("[data-wflib-tab]").forEach(ce=>{ce.onclick=()=>{M=ce.dataset.wflibTab||"graph",O()}});let N=()=>{let ce=!!W?.hasRepoLibrary,oe=b.querySelector('option[value="repo"]');oe&&(oe.disabled=!ce,oe.textContent=ce?"\u4ED3\u5E93\u5E93 (repo:.agentboard/workflows)":"\u4ED3\u5E93\u5E93 (\u5F53\u524D\u65E0\u6D3B\u8DC3\u4ED3\u5E93)"),!ce&&b.value==="repo"&&(b.value="global");let ue=!!(P?.hasCommandVerify??j?.hasCommandVerify),K=e.mode==="mcp";I.classList.toggle("hidden",!ue),ue?(w.disabled=K,K?(w.checked=!1,L.textContent="\u5F53\u524D\u5904\u4E8E MCP App \u901A\u9053\uFF1A\u6309\u5B89\u5168\u7B56\u7565 MCP \u4E25\u7981\u4FDD\u5B58\u542B verify(mode: command) \u7684\u6D41\u7A0B\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668 Web \u770B\u677F\u4E2D\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58\u3002"):L.textContent="\u68C0\u6D4B\u5230 verify(mode: command)\uFF1A\u6267\u884C\u9759\u6001\u547D\u4EE4\u9700\u4EBA\u5DE5\u663E\u5F0F\u6388\u4FE1\uFF1B\u4EC5\u5728\u786E\u8BA4\u547D\u4EE4\u65E0\u6CE8\u5165\u4E14\u5DE5\u4F5C\u533A\u53EF\u4FE1\u65F6\u52FE\u9009\u4FDD\u5B58\u3002"):w.checked=!1;let G=ue&&K;T.disabled=k||G,T.title=G?"MCP \u901A\u9053\u7981\u6B62\u4FDD\u5B58\u542B verify(mode: command) \u7684\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u524D\u5F80\u6D4F\u89C8\u5668 Web \u770B\u677F\u4EBA\u5DE5\u6388\u4FE1\u4FDD\u5B58":""},J=()=>{if(!W){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6B63\u5728\u52A0\u8F7D\u6D41\u7A0B\u5E93\u2026</div>';return}let ce=[];W.globalWorkflowsRoot&&ce.push(`\u5168\u5C40: ${W.globalWorkflowsRoot}`),W.repoWorkflowsRoot&&ce.push(`\u4ED3\u5E93: ${W.repoWorkflowsRoot}`),r.textContent=ce.join(" \xB7 ")||"\u4E09\u5C42\u6D41\u7A0B\u5E93\uFF08repo > global > builtin\uFF09";let oe=d.value.trim().toLowerCase(),ue=o.value,K=i.value,G=(W.workflows||[]).filter(x=>ue&&String(x.layer||"").toLowerCase()!==ue.toLowerCase()||K&&String(x.kind||"").toLowerCase()!==K.toLowerCase()?!1:oe?String(x.canonicalRef||"").toLowerCase().includes(oe)||String(x.bareId||"").toLowerCase().includes(oe)||String(x.name||"").toLowerCase().includes(oe)||String(x.description||"").toLowerCase().includes(oe):!0);if(G.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u6D41\u6A21\u677F\u3002</div>';return}a.innerHTML=G.map(x=>{let V=Xo(x.layer);return`
        <button type="button" class="wf-lib-item ${!l&&F===x.canonicalRef?"is-selected":""}" data-wf-ref="${s(x.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(x.name||x.bareId)}</strong>
            <span class="tag ${V.cls}">${s(V.text)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(x.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${x.kind==="Subflow"?"\u5B50\u6D41\u7A0B":"\u4E3B\u6D41\u7A0B"}</span>
            ${x.isReadOnly?'<span class="tag">\u53EA\u8BFB</span>':""}
            ${x.hasCommandVerify?'<span class="tag tag-err">command\u9A8C\u8BC1</span>':""}
            ${x.shadowedBy?`<span class="tag tag-warn">\u88AB ${s(x.shadowedBy)} \u906E\u853D</span>`:""}
          </div>
          ${x.description?`<div class="wf-lib-item-desc">${s(x.description)}</div>`:""}
        </button>
      `}).join(""),a.querySelectorAll("[data-wf-ref]").forEach(x=>{x.onclick=()=>{let V=x.dataset.wfRef;V&&ge(V)}})},re=()=>{if(O(),N(),!l&&!j){$.textContent="\u8BF7\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u6D41\u6A21\u677F",g.textContent="\u652F\u6301\u67E5\u770B\u5C55\u5E73\u6B65\u9AA4\u56FE\u3001Mermaid \u6E90\u7801\u3001YAML \u5B9A\u4E49\uFF0C\u4EE5\u53CA\u590D\u5236/\u7F16\u8F91/\u5220\u9664\u6D41\u7A0B\u3002",R.innerHTML="",A.innerHTML="",S.innerHTML='<div class="empty-col" style="padding:20px;">\u672A\u9009\u4E2D\u5DE5\u4F5C\u6D41</div>',q.textContent="";return}let ce=P?.preview??null;if(l)$.textContent="\u65B0\u5EFA\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41",g.textContent="\u7F16\u8F91\u53F3\u4FA7 YAML\uFF0C\u70B9\u51FB\u201C\u6821\u9A8C\u4E0E\u9884\u89C8\u201D\u68C0\u67E5 DAG \u4E0E\u9A8C\u8BC1\u89C4\u5219\uFF0C\u518D\u4FDD\u5B58\u5230\u5168\u5C40\u6216\u5F53\u524D\u4ED3\u5E93\u3002";else if(j){$.textContent=`${B?.name||j.bareId} (${j.canonicalRef})`;let ee=[`\u5C42\u7EA7: ${j.layer}`,j.isReadOnly?"\u53EA\u8BFB\u5185\u7F6E":"\u53EF\u7F16\u8F91",j.sourceSha256?`SHA: ${j.sourceSha256.slice(0,10)}`:"",j.filePath||""].filter(Boolean);g.textContent=ee.join(" \xB7 ")}let oe=[];!l&&j&&(oe.push('<button type="button" class="btn btn-sm" id="wfLibCopyGlobalBtn">\u590D\u5236\u5230\u5168\u5C40</button>'),W?.hasRepoLibrary&&oe.push('<button type="button" class="btn btn-sm" id="wfLibCopyRepoBtn">\u590D\u5236\u5230\u4ED3\u5E93</button>'),B?.kind!=="Subflow"&&P?.valid!==!1&&P?.sessionLocalCompatible!==!1&&!j.hasCommandVerify&&t.onStartSessionLocal&&oe.push('<button type="button" class="btn btn-primary btn-sm" id="wfLibStartLocalBtn">\u25B6 \u8F7B\u91CF\u8FD0\u884C (session_local)</button>'),!j.isReadOnly&&j.layer!=="Builtin"&&oe.push('<button type="button" class="btn btn-danger btn-sm" id="wfLibDeleteBtn">\u5220\u9664\u6D41\u7A0B</button>')),R.innerHTML=oe.join("");let ue=P?.diagnostics||j?.diagnostics||[],K=P?.sessionLocalDiagnostics||[];A.innerHTML=er(ue,K),S.innerHTML=tr(ce),q.textContent=ce?.mermaid||"// \u5F53\u524D\u5DE5\u4F5C\u6D41\u6682\u65E0 Mermaid \u56FE\u6E90\u7801";let G=ee=>{j&&(b.value=ee,f.value=j.layer==="Builtin"?`${j.bareId}-custom`:j.bareId,M="yaml",O(),N(),h(`\u5DF2\u5207\u6362\u81F3 YAML \u7F16\u8F91\u533A\uFF0C\u76EE\u6807\uFF1A${ee}:${f.value}\uFF08\u53EF\u4FEE\u6539 ID \u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93\u201D\uFF09`))},x=document.getElementById("wfLibCopyGlobalBtn");x&&(x.onclick=()=>G("global"));let V=document.getElementById("wfLibCopyRepoBtn");V&&(V.onclick=()=>G("repo"));let z=document.getElementById("wfLibStartLocalBtn");z&&j&&(z.onclick=()=>{se(),t.onStartSessionLocal?.(j.canonicalRef)});let Y=document.getElementById("wfLibDeleteBtn");Y&&j&&(Y.onclick=()=>{pe()})},me=async(ce=!1)=>{let oe=Q.value,ue=D(f.value)||j?.bareId||"inline",K=b.value==="repo"&&W?.hasRepoLibrary?"repo":"global";try{let G=ce&&j&&!l?{workflowId:j.canonicalRef}:{workflowId:ue,yamlContent:oe,scope:K},x=await e.validateWorkflow(G);if(P=x,!x.preview)try{let V=await e.previewWorkflowGraph(G);V.graph&&(P={...x,preview:V.graph})}catch{}re()}catch(G){h(`\u6821\u9A8C\u5931\u8D25\uFF1A${G.message}`)}},ge=async ce=>{try{l=!1,F=ce,B=(W?.workflows||[]).find(ue=>ue.canonicalRef===ce)||null,J(),S.innerHTML='<div class="empty-col" style="padding:18px;">\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u6D41\u5B9A\u4E49\u4E0E\u5C55\u5E73\u6B65\u9AA4\u56FE\u2026</div>';let oe=await e.getWorkflow(ce);j=oe,Q.value=oe.yamlContent||"",f.value=oe.layer==="Builtin"?`${oe.bareId}-custom`:oe.bareId,b.value=oe.layer==="Repo"&&W?.hasRepoLibrary?"repo":"global",w.checked=!1,await me(!0)}catch(oe){j=null,P=null,h(`\u8BFB\u53D6\u5DE5\u4F5C\u6D41\u5931\u8D25\uFF1A${oe.message}`);try{re()}catch{}}},Ie=async ce=>{if(!p){p=!0;try{let oe=await e.listWorkflows({includeShadowed:c.checked}),ue=Array.isArray(oe?.workflows)?oe.workflows:[];W={...oe,workflows:ue},J();let K=ce||(F&&ue.some(G=>G.canonicalRef===F)?F:null)||ue[0]?.canonicalRef||null;K&&!l?await ge(K):re()}catch(oe){a.innerHTML=`<div class="banner banner-err">${s(oe.message)}</div>`}finally{p=!1}}},te=async()=>{let ce=D(f.value);if(!ce){h("\u8BF7\u8F93\u5165\u5408\u6CD5\u7684\u5DE5\u4F5C\u6D41 ID\uFF08\u5C0F\u5199\u5B57\u6BCD/\u6570\u5B57/\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF/\u659C\u6760\uFF09");return}let oe=b.value==="repo"&&W?.hasRepoLibrary?"repo":"global",ue=Q.value;if(!ue.trim()){h("YAML \u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");return}let K=e.mode==="web"&&w.checked;k=!0,T.disabled=!0,T.textContent="\u4FDD\u5B58\u4E2D\u2026";try{let G=await e.saveWorkflow({workflowId:ce,yamlContent:ue,scope:oe,trustCommandVerify:K});$n(),l=!1,h(`\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A${G.canonicalRef}`),await Ie(G.canonicalRef),await t.onLibraryChanged?.()}catch(G){h(`\u4FDD\u5B58\u5931\u8D25\uFF1A${G.message}`)}finally{k=!1,T.textContent="\u4FDD\u5B58\u5230\u6D41\u7A0B\u5E93",N()}},pe=async()=>{if(!j||j.isReadOnly||j.layer==="Builtin"){h("\u5185\u7F6E\u53EA\u8BFB\u5DE5\u4F5C\u6D41\u4E0D\u53EF\u5220\u9664");return}let ce=j.layer==="Repo"?"repo":"global";if(await Ke(`\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u6D41 ${j.canonicalRef} \u5417\uFF1F\uFF08\u5C06\u4ECE\u78C1\u76D8\u79FB\u9664\u5BF9\u5E94 YAML \u6587\u4EF6\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u5728\u8FD0\u884C\u7684\u5DE5\u4F5C\u6D41\u5FEB\u7167\uFF09`,"\u5220\u9664\u5DE5\u4F5C\u6D41","\u786E\u8BA4\u5220\u9664",!0))try{await e.deleteWorkflow(j.canonicalRef,ce),$n(),F=null,j=null,B=null,P=null,h("\u5DE5\u4F5C\u6D41\u5DF2\u5220\u9664"),await Ie(),await t.onLibraryChanged?.()}catch(ue){h(`\u5220\u9664\u5931\u8D25\uFF1A${ue.message}`)}},se=()=>{Pe("workflowLibraryModal")};return We({id:"workflowLibraryModal",onClose:se}),y.onclick=se,m.onclick=()=>{Ie()},o.onchange=J,i.onchange=J,d.oninput=J,c.onchange=()=>{Ie()},b.onchange=N,u.onclick=()=>{l=!0,F=null,j=null,B=null,P=null,Q.value=Zo,f.value="custom-flow",b.value=W?.hasRepoLibrary?"repo":"global",w.checked=!1,M="yaml",J(),re(),me(!1)},C.onclick=()=>{me(!1)},T.onclick=()=>{te()},Z.onclick=()=>{let ce=q.textContent||"";ce.trim()&&dt(ce,"\u5DF2\u590D\u5236 Mermaid \u6D41\u7A0B\u56FE\u6E90\u7801")},{async open(ce){M="graph",O(),Le("workflowLibraryModal");try{await Ie(ce)}catch(oe){h(`\u6253\u5F00\u5DE5\u4F5C\u6D41\u5E93\u5931\u8D25\uFF1A${oe.message}`)}},async refreshIfOpen(){if(!n.classList.contains("hidden"))try{await Ie()}catch{}},close:se}}var Na="agentboard.theme",Ss=new Set,_t=nr(),Da=null,Fa=!1;function nr(){try{let e=window.localStorage.getItem(Na);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function sr(e){try{window.localStorage.setItem(Na,e)}catch{}}function Oa(){return _t}function xs(){return _t==="light"||_t==="dark"?_t:Da||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ms(){let e=xs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=_t,t.style.colorScheme=e;for(let n of Ss)n(e,_t);return e}function Ua(){if(!Fa&&(Fa=!0,Ms(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{_t==="system"&&Ms()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function qa(e){return _t=e,sr(e),Ms()}function ja(e){return Ss.add(e),()=>Ss.delete(e)}function Is(e,t){return e==="system"?`\u8DDF\u968F\u7CFB\u7EDF\uFF08\u5F53\u524D\uFF1A${t==="light"?"\u7C73\u8272\u8336\u97F5":"\u5DE5\u4E1A\u6DF1\u7070"}\uFF09`:e==="light"?"\u660E\u4EAE \xB7 \u7C73\u8272\u8336\u97F5":"\u6697\u8272 \xB7 \u5DE5\u4E1A\u7070"}var ar=new Set(["Draft","Blocked","Queued"]),or=new Set(["Planning","Running","Waiting","MergeQueued"]),rr=new Set(["Done","Cancelled"]),Va=8,ut=null;function Wn(e){ut&&ut.container===e&&(e.removeEventListener("scroll",ut.onScroll),e.removeEventListener("click",ut.onClick),e.removeEventListener("keydown",ut.onKeyDown),ut.resizeObserver&&ut.resizeObserver.disconnect(),ut.scrollRafId!==null&&window.cancelAnimationFrame(ut.scrollRafId),ut.measureRafId!==null&&window.cancelAnimationFrame(ut.measureRafId),ut=null),delete e.dataset.vboardMounted}function Qa(e,t){let n=ut;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let r=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Ja(e,t,n,a){let{snapshot:r,mergeQueue:o}=t,i=Array.isArray(r?.tasks)?r.tasks:[],d=Array.isArray(r?.tags)?r.tags:[],c=new Map(d.map(p=>[p.id,p])),m=new Map;for(let p of r?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let k=m.get(p.lastTaskId)||[];k.push(p),m.set(p.lastTaskId,k)}let u=new Set(r?.staleSessionTaskIds||[]),y=r?.sessionActivities||{},$=r?.unreadMessageCounts||{},g=gr(i,r?.subtaskProgressByTaskId),R=Js(t.testQueue),A=Ys(o),S=o?.active??null,_=new Map(i.map(p=>[p.id,p])),U=r?.statusEnteredAtUtcByTaskId||{},q={boardState:t,taskById:_,tagById:c,blockingSchedulesByTaskId:m,staleSet:u,sessionActivities:y,unreadCounts:$,subtaskProgressMap:g,testRunByTaskMap:R,mergeEntryByTaskMap:A,activeMerge:S,statusEnteredAtByTask:U,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},Z=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&p.waitKind==="WorkflowApproval"),Q=i.filter(Z).sort((p,k)=>{let D=za(p,U),O=za(k,U);return D-O||p.id-k.id}),f=i.filter(p=>!p.isArchived&&!Z(p)),b=Ka(f),I=Ga(b),w=f.filter(p=>ar.has(p.status)).length,L=f.filter(p=>or.has(p.status)).length,C=f.filter(p=>rr.has(p.status)).length,T=f.filter(p=>p.status==="Done").map(p=>p.id),W=i.filter(p=>!!p.isArchived),F=n.archivedSectionExpanded?W.length:r.archivedTaskCount??W.length,j=n.archivedSectionExpanded?Ka(W,"desc"):[],B=Ga(j),P=ir(e,q,a),M=e.clientWidth||window.innerWidth||1024;P.lastContainerWidth>0&&Math.abs(M-P.lastContainerWidth)>12&&P.measuredHeights.clear(),P.lastContainerWidth=M,P.ctx=q,P.callbacks=a,P.mainParentIds=I,P.archivedParentIds=B,P.doneIds=T,P.sectionTaskIds={attention:Q.map(p=>p.id),main:f.map(p=>p.id),archived:n.archivedSectionExpanded?W.map(p=>p.id):[]};let l=lr({attentionTasks:Q,mainTasksCount:f.length,mainForest:b,mainParentIds:I,notStartedCount:w,inProgressCount:L,completedCount:C,doneIds:T,archivedCountDisplay:F,archivedForest:j,archivedParentIds:B,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:P.sectionTaskIds,containerWidth:M});P.orderedVisibleTaskIds=l.filter(p=>p.kind==="task-row").map(p=>p.task.id),P.items=l,Es(P),as(P,!0)}function ir(e,t,n){if(ut&&ut.container===e&&e.dataset.vboardMounted==="1")return ut;Wn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,as(o,!1)}))},onClick:i=>pr(i,o),onKeyDown:i=>mr(i,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let i=e.clientWidth||0;i>0&&Math.abs(i-o.lastContainerWidth)>12?(o.lastContainerWidth=i,o.measuredHeights.clear(),Es(o),as(o,!0)):as(o,!1)}),o.resizeObserver.observe(e)),ut=o,o}function lr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:r,mainParentIds:o,notStartedCount:i,inProgressCount:d,completedCount:c,doneIds:m,archivedCountDisplay:u,archivedForest:y,archivedParentIds:$,archivedExpanded:g,collapsedTaskIds:R,selectedTaskIds:A,sectionTaskIds:S,containerWidth:_}=e,U=f=>{let b=S[f]||[];if(b.length===0)return"";let I=b.filter(C=>A.has(C)).length,w=I>0&&I===b.length,L=I>0&&I<b.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${f}" title="${w?"\u53D6\u6D88\u5168\u9009\u672C\u5206\u533A\u5DE5\u5355":`\u5168\u9009\u672C\u5206\u533A\u5168\u90E8 ${b.length} \u6761\u5DE5\u5355`}">
        <input type="checkbox" class="section-select-check${L?" is-partial":""}" data-section-select="${f}" ${w?"checked":""} />
      </label>
    `},q=n.filter(f=>f.status==="Failed").length,Z=n.filter(f=>f.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${U("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">\u9700\u4ECB\u5165 \xB7 \u5F85\u5BA1\u6838</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${q>0?`<span class="tag tag-err">\u9700\u4ECB\u5165 ${q}</span>`:""}
          ${Z>0?`<span class="tag tag-warn">\u5F85\u5BA1\u6838 ${Z}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">\u6309\u8FDB\u5165\u8BE5\u72B6\u6001\u5148\u540E\u6392\u5E8F</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${le("check",14)}<span>\u5F53\u524D\u6CA1\u6709\u9700\u8981\u4ECB\u5165\u6216\u5F85\u5BA1\u6838\u7684\u5DE5\u5355</span></div>`}):n.forEach((f,b)=>{t.push({kind:"task-row",key:`task:att:${f.id}`,section:"attention",task:f,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:b===n.length-1,estimatedHeight:Ps(f,_)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${U("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">\u672A\u5F00\u59CB \xB7 \u8FDB\u884C\u4E2D \xB7 \u5DF2\u5B8C\u6210</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">\u672A\u5F00\u59CB ${i}</span>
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
          ${m.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="\u5C06\u5F53\u524D\u5168\u90E8\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5B50\u5355\uFF09\u5F52\u6863">
              ${le("archive",13)}<span>\u5F52\u6863\u5DF2\u5B8C\u6210 (${m.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let Q=_a(r,R);if(Q.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u672A\u5F00\u59CB\u3001\u8FDB\u884C\u4E2D\u6216\u5DF2\u5B8C\u6210\u5DE5\u5355</span></div>'}):Q.forEach((f,b)=>{t.push({kind:"task-row",key:`task:main:${f.node.task.id}`,section:"main",task:f.node.task,depth:f.depth,hasChildren:f.hasChildren,isExpanded:f.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:f.node.parentInSameSection,isLastInSection:b===Q.length-1,estimatedHeight:Ps(f.node.task,_)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&y.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?U("archived"):""}
          <span class="section-collapse-caret">${le(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">\u5DF2\u5F52\u6863</h2>
          <span class="section-count">${u}</span>
          <span class="text-faint">${g?"\u6309\u7236\u5B50\u5173\u7CFB \xB7 \u9876\u5C42\u6309\u5355\u53F7\u5012\u5E8F":"\u9ED8\u8BA4\u6536\u8D77 \xB7 \u70B9\u51FB\u5C55\u5F00\u5386\u53F2\u5DE5\u5355"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&$.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${le("chevron-down",12)}<span>\u5C55\u5F00</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${le("chevron-right",12)}<span>\u6536\u8D77</span></button>
          `:""}
        </div>
      </div>
    `}),g){let f=_a(y,R);f.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>\u6682\u65E0\u5339\u914D\u7684\u5DF2\u5F52\u6863\u5DE5\u5355</span></div>'}):f.forEach((b,I)=>{t.push({kind:"task-row",key:`task:arch:${b.node.task.id}`,section:"archived",task:b.node.task,depth:b.depth,hasChildren:b.hasChildren,isExpanded:b.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:b.node.parentInSameSection,isLastInSection:I===f.length-1,estimatedHeight:Ps(b.node.task,_)})})}return t}function Ps(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Es(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],r=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function dr(e,t,n){if(n<=0)return 0;let a=0,r=n-1;for(;a<r;){let o=a+r+1>>1;e[o]<=t?a=o:r=o-1}return a}function as(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+r,i=dr(e.offsets,a,n),d=i;for(;d<n-1&&e.offsets[d+1]<o;)d++;let c=Math.max(0,i-Va),m=Math.min(n-1,d+Va);if(!t&&c===e.lastRenderStart&&m===e.lastRenderEnd)return;e.lastRenderStart=c,e.lastRenderEnd=m;let u=[];for(let $=c;$<=m;$++)u.push(ur(e.items[$],e.ctx));let y=e.offsets[c]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(y)}px, 0)`,e.windowEl.innerHTML=u.join(""),pn(),cr(e,c)}function cr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,r=!1;for(let d=0;d<n.length;d++){let c=n[d],m=c.dataset.vkey;if(!m)continue;let u=c.offsetHeight;if(u>0){let y=e.measuredHeights.get(m);(y===void 0||Math.abs(y-u)>=1)&&(e.measuredHeights.set(m,u),r=!0)}}if(!r)return;Es(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let i=o-a;e.container.scrollTop>0&&Math.abs(i)>=1&&Math.abs(i)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+i))})}function ur(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,c=e.isSolo?"is-last-in-section":"",m=e.hasItems?"is-has-items":"is-empty",u=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${m} ${u} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,c=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${c}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let d=0;d<n;d++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let r=fr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,i=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${i}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function pr(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let A=a.dataset.sectionSelect,S=t.sectionTaskIds[A]||[];t.callbacks.onToggleSectionSelection(S,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let c=n.closest("[data-toggle-tree]");if(c){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(c.dataset.toggleTree));return}let m=n.closest(".card-force-wake");if(m){e.stopPropagation(),t.callbacks.onForceWake(Number(m.dataset.taskId));return}let u=n.closest(".card-archive-btn");if(u){e.stopPropagation(),t.callbacks.onArchiveTask(Number(u.dataset.taskId),u.dataset.nextArchived==="true");return}let y=n.closest(".card-approve-btn");if(y){e.stopPropagation(),t.callbacks.onApprovePlan(Number(y.dataset.taskId));return}let $=n.closest(".card-retry-btn");if($){e.stopPropagation(),t.callbacks.onRetryTask(Number($.dataset.taskId));return}let g=n.closest(".card-start-now-btn");if(g){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(g.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let A=[...t.doneIds];if(A.length===0)return;(async()=>await Ke(`\u786E\u5B9A\u5C06\u5F53\u524D\u770B\u677F\u4E2D\u5168\u90E8 ${A.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355\uFF08\u542B\u5176\u5173\u8054\u5B50\u5355\uFF09\u5F52\u6863\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DF2\u5B8C\u6210\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863")&&t.callbacks.onBulkArchiveDone(A))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let R=n.closest(".task-row-card");if(R&&R.dataset.taskId){let A=Number(R.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(A,!t.ctx.selectedTaskIds.has(A),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(A)}}function mr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function _a(e,t){let n=[],a=(r,o)=>{for(let i of r){let d=i.children.length>0,c=!t.has(i.task.id);n.push({node:i,depth:o,hasChildren:d,isExpanded:c}),d&&c&&a(i.children,o+1)}};return a(e,0),n}function za(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Ka(e,t="asc"){let n=new Map(e.map(u=>[u.id,u])),a=new Map,r=[];for(let u of e)if(u.parentTaskId&&n.has(u.parentTaskId)&&u.parentTaskId!==u.id){let y=a.get(u.parentTaskId)||[];y.push(u),a.set(u.parentTaskId,y)}else r.push(u);let o=t==="desc"?(u,y)=>y.id-u.id:(u,y)=>u.id-y.id;r.sort(o);for(let u of a.values())u.sort((y,$)=>y.id-$.id);let i=new Set,d=(u,y)=>{i.add(u.id);let $=a.get(u.id)||[],g=[];for(let R of $)i.has(R.id)||g.push(d(R,!0));return{task:u,children:g,parentInSameSection:y}},c=r.map(u=>d(u,!1)),m=e.filter(u=>!i.has(u.id)).sort(o);for(let u of m)i.has(u.id)||c.push(d(u,!1));return c}function Ga(e){let t=[],n=a=>{for(let r of a)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function fr(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",i=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],c=r&&(i==="WaitingVerify"||d?.kind==="WaitingTest"),m=r&&(o||c||i==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=m?!1:t.staleSet.has(e.id),y=m&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,$=t.unreadCounts[String(e.id)]||0,g=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,R=t.boardState.snapshot.mergeLockTaskId===e.id,A=t.testRunByTaskMap.get(e.id),S=`card-st-${e.status}`,_=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",U=a.length>0?"card-schedule-warn":"",q=e.isArchived?"card-is-archived":"",Z=t.selectedTaskIds.has(e.id),Q=Z?"card-is-selected":"",f="";n.isTreeSection&&(n.hasChildren?f=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"\u6536\u8D77\u5B50\u5355":"\u5C55\u5F00\u5B50\u5355"}">
          ${le(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:f='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let b="";e.status==="Failed"&&e.lastError?b=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(b=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let I=[];if(n.showEnteredWait){let F=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,j=Math.max(0,(Date.now()-new Date(F).getTime())/1e3);I.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="\u8FDB\u5165\u5F53\u524D\u72B6\u6001\u65F6\u95F4">
        ${le("clock",12)}
        <span data-live-since="${s(F)}" data-live-prefix="\u5DF2\u7B49\u5F85 ">\u5DF2\u7B49\u5F85 ${s(at(j))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)I.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"\u5DE5\u4F5C\u6D41\u6302\u8D77\u7B49\u5F85\u4EBA\u5DE5\u5BA1\u6279")}">
          ${le("check",12)}
          <span>\u5F85\u4EBA\u5DE5\u5BA1\u6279</span>
        </span>
      `);else{let F=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(j=>`#${j}`).join(","):"\u4FE1\u7BB1";I.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"\u534F\u4F5C\u6302\u8D77\u7B49\u5F85")}">
          ${le("clock",12)}
          <span>\u7B49 ${s(F)} \xB7 ${s(jn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let w=zn(t.subtaskProgressMap.get(e.id),"row");if(w&&I.push(w),e.status==="MergeQueued"){let F=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,j=t.mergeEntryByTaskMap.get(e.id),B=Kn(F,j,A);B&&I.push(`<div class="row-progress-slot">${B}</div>`)}else{let F=En(A,e.status,!0);F&&I.push(`<div class="row-progress-slot">${F}</div>`)}let L=vr(y,u);L&&I.push(L);let C=[];e.parentTaskId&&!n.parentInSameSection&&C.push(`<span class="tag tag-parent" title="\u6240\u5C5E\u7236\u5DE5\u5355 #${e.parentTaskId}">${le("arrow-up",10)}#${e.parentTaskId}</span>`),$>0&&C.push(`<span class="tag tag-msg">${le("mail",11)}<span>${$}</span></span>`),g>0&&C.push(`<span class="tag" title="\u542B ${g} \u4E2A\u9644\u4EF6">${le("paperclip",11)}<span>${g}</span></span>`),e.requireWalkthrough?C.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="\u5DF2\u63D0\u4EA4 Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="\u5B8C\u6210\u524D\u5FC5\u987B\u586B\u5199 Walkthrough \u6587\u6863">${le("file-text",11)}<span>\u9700WT</span></span>`):e.walkthroughDocPath&&C.push(`<span class="tag" title="Walkthrough\uFF1A${s(e.walkthroughDocPath)}">${le("file-text",11)}<span>WT</span></span>`),R&&C.push(`<span class="tag tag-warn">${le("lock",11)}<span>\u5408\u5E76\u9501</span></span>`);for(let F of a)C.push(`<span class="tag tag-err" title="${s(F.overlapWarningMessage||"")}">${le("alert",11)}<span>\u963B\u585E:${s(F.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&C.push('<span class="tag tag-plan">\u4EC5Plan</span>'),r){let F=Bt(e.workflowId)||"Workflow";C.push(`<span class="tag tag-wf" title="\u5DE5\u4F5C\u6D41\uFF1A${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(F)}</span>`),c?C.push('<span class="tag tag-plan">Verify\u6B65\u9AA4</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&C.push('<span class="tag">\u6D41\u7A0B\u8C03\u5EA6\u4E2D</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&C.push(`<span class="tag">\u524D\u7F6E ${e.dependencyIds.slice(0,2).map(F=>`#${F}`).join(",")}${e.dependencyIds.length>2?"\u2026":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?C.push(`<span class="tag tag-hash">${s(Et(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&C.push(`<span class="tag tag-branch">\u5206\u652F@${s(Et(e.deliveredBranchHash))}</span>`);let T=(e.tagIds||[]).map(F=>t.tagById.get(F)).filter(F=>!!F);for(let F of T.slice(0,2))C.push(`<span class="tag tag-custom" style="border-color:${s(F.color)};color:${s(F.color)};">${s(F.name)}</span>`);T.length>2&&C.push(`<span class="tag">+${T.length-2}</span>`);let W=[];return W.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="\u6253\u5F00\u5DE5\u5355 #${e.id} \u6587\u4EF6\u7A7A\u95F4">${le("folder",12)}</button>`),!e.isArchived&&hr(e,t)&&W.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="\u7ACB\u5373\u5F00\u59CB\u6267\u884C">${le("play",11)}<span>\u7ACB\u5373\u6267\u884C</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&W.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${le("rotate-ccw",11)}<span>\u91CD\u65B0\u6FC0\u6D3B</span></button>`),!e.isArchived&&e.status==="PlanReady"&&W.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${le("check",11)}<span>\u6279\u51C6\u5F00\u5DE5</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&W.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${le("zap",11)}<span>\u5524\u9192</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&W.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="\u5F52\u6863\u6B64\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863</span></button>`),e.isArchived&&W.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="\u53D6\u6D88\u5F52\u6863\u5E76\u6062\u590D\u56DE\u770B\u677F">${le("archive-restore",12)}<span>\u6062\u590D</span></button>`),`
    <article class="task-row-card ${S} ${U} ${q} ${Q}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="\u591A\u9009\u5DE5\u5355\uFF08\u652F\u6301 Shift \u8FDE\u9009 / Ctrl \u70B9\u51FB\uFF09">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${Z?"checked":""} />
        </label>
        ${f}
        <span class="task-key ${_}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(Un(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${b}
        </div>
      </div>
      <div class="row-center">
        ${I.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${C.join("")}</div>
        <span class="row-model-hint" title="\u4F18\u5148\u7EA7 P${e.priority} \xB7 \u6A21\u578B ${s(e.model)}">P${e.priority} \xB7 ${s(e.model)}</span>
        ${W.length>0?`<div class="row-actions">${W.join("")}</div>`:""}
      </div>
    </article>
  `}function gr(e,t){let n=new Map;if(t){for(let[r,o]of Object.entries(t)){let i=Number(r);Number.isFinite(i)&&o&&o.totalCount>0&&n.set(i,o)}return n}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let o=a.get(r.parentTaskId)||[];o.push(r),a.set(r.parentTaskId,o)}for(let[r,o]of a.entries()){let i=_n(o);i&&n.set(r,i)}return n}function hr(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let r=t.taskById.get(a);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function vr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${le("flask",11)}<span>\u7B49\u5F85\u6D4B\u8BD5</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${le("git-merge",11)}<span>\u7B49\u5F85\u5408\u5165</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u534F\u4F5C</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${le("clock",11)}<span>\u7B49\u5F85\u6D3E\u53D1</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${le("bot",11)}<span>\u5B50\u4EE3\u7406${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u4F1A\u8BDD\u5931\u8054</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`;default:return t?`<span class="tag tag-err">${le("alert",11)}<span>\u7591\u5361\u4F4F</span></span>`:""}}var Bs=[{key:"active",label:"\u6D3B\u8DC3\u6267\u884C\u69FD",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"\u6D4B\u8BD5\u5E76\u53D1\u69FD",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"\u6D4B\u8BD5\u6392\u961F\u957F\u5EA6",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"\u534F\u4F5C\u7B49\u5F85",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"\u5408\u5E76\u961F\u5217",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"\u5F85\u5BA1\u6838",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Cs=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ls=80,Xt=new Set,bt="full",Ya="",Za=0,Xa=0,Je=0,lt=0,As=0,Dn=null;function Fn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function yr(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="\u8F93\u5165 ${(r.inputTokens??0).toLocaleString()} / \u8F93\u51FA ${(r.outputTokens??0).toLocaleString()} / \u7F13\u5B58 ${(r.cachedTokens??0).toLocaleString()}">${s(r.key)}: ${Fn(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${s(r.key)} (${r.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">\u4F30\u7B97\u8D39\u7528 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token \u4E0E\u8D39\u7528\u53F0\u8D26">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">\u53F0\u8D26\u8BB0\u5F55 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} \u5355)</span></span>
        <span class="tl-kpi-item">\u7D2F\u8BA1 Token <strong style="color:var(--accent);">${Fn(e.totalTokens)}</strong> <span class="text-faint">(\u5165 ${Fn(e.totalInputTokens)} / \u51FA ${Fn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / \u7F13\u5B58 ${Fn(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">\u6A21\u578B:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">\u9636\u6BB5:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var br=[{key:"24h",label:"24\u5C0F\u65F6"},{key:"today",label:"\u4ECA\u5929"},{key:"7d",label:"7\u5929"},{key:"30d",label:"30\u5929"},{key:"all",label:"\u5168\u90E8"}];function kr(e,t,n){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/r,i=Cs[Cs.length-1];for(let u of Cs)if(u>=o){i=u;break}let d=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),c=Math.ceil(e/i)*i,m=[];for(let u=c;u<=t;u+=i){let y=(u-e)/a*100;y>=0&&y<=100&&m.push({ms:u,pct:y,label:qn(u,d)})}return(m.length===0||m[0].pct>14)&&m.unshift({ms:e,pct:0,label:qn(e,d)}),m[m.length-1].pct<86&&m.push({ms:t,pct:100,label:qn(t,d)}),m}function eo(e,t,n,a){Dn&&(Dn.disconnect(),Dn=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],i=new Map(r.map(te=>[te.id,te])),d=new Date(t.windowStartUtc).getTime(),c=Math.max(d+6e4,new Date(t.windowEndUtc).getTime()),m=`${a.rangePreset}|${a.includeArchived}`;Ya!==m||lt<=Je||Je<d-12e4||lt>c+3e5?(Ya=m,Je=d,lt=c):Math.abs(lt-Xa)<9e4&&Math.abs(Je-Za)<9e4?(Je=d,lt=c):(Je=Math.max(d,Math.min(Je,c-6e4)),lt=Math.min(c,Math.max(Je+6e4,lt))),Za=d,Xa=c;let u=t.excludedArchivedTaskCount??0,y=br.map(te=>`
    <button type="button" class="view-btn ${a.rangePreset===te.key?"active":""}" data-tl-range="${te.key}">${te.label}</button>
  `).join(""),$=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="\u5F53\u524D\u5DF2\u7EB3\u5165\u5DF2\u5F52\u6863\u5DE5\u5355\uFF0C\u70B9\u51FB\u6392\u9664">\u542B\u5DF2\u5F52\u6863</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="\u70B9\u51FB\u5C06\u5386\u53F2\u5DF2\u5F52\u6863\u5DE5\u5355\u7EB3\u5165\u7EDF\u8BA1">\u4E0D\u542B\u5F52\u6863${u>0?` (${u})`:""}</button>`,g=Bs.map(te=>`
      <button type="button" class="legend-item legend-toggle ${Xt.has(te.key)?"is-hidden":""}" data-series-toggle="${te.key}" title="\u70B9\u51FB\u5F00\u5173\u8BE5\u66F2\u7EBF">
        <i class="${te.swatchClass}" style="border-top-color:${te.color};"></i>
        <span>${s(te.label)}</span>
      </button>
    `).join(""),R=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(te=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${an[te]};"></i>
      ${s(st[te])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">\u5CF0\u503C\u6D3B\u8DC3 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5747\u503C\u6D3B\u8DC3 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">\u5CF0\u503C\u6D4B\u8BD5\u6392\u961F <strong style="color:var(--accent);">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(\u5747 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">\u5DE5\u5355\u6570 <strong>${o.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="\u65F6\u95F4\u7EBF\u8303\u56F4">
          ${y}
        </div>
        ${$}
      </div>
    </section>

    ${yr(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${g}
          <span class="legend-item"><i class="legend-dash"></i>\u4E0A\u9650(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${bt==="full"?"active":""}" data-chart-mode="full">\u66F2\u7EBF\u5C55\u5F00</button>
            <button type="button" class="view-btn ${bt==="mini"?"active":""}" data-chart-mode="mini">\u8FF7\u4F60</button>
            <button type="button" class="view-btn ${bt==="collapsed"?"active":""}" data-chart-mode="collapsed">\u6536\u8D77</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${bt==="mini"?"is-mini":bt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
          <span class="text-faint">\u5171 ${o.length} \u6761\u5DE5\u5355</span>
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
      ${R}
    </div>
  `;let A=e.querySelector("#tlWorkspace"),S=e.querySelector("#tlChartBand"),_=e.querySelector("#tlYAxisCol"),U=e.querySelector("#tlChartWrap"),q=e.querySelector("#tlTopAxisTrack"),Z=e.querySelector("#tlTopTicks"),Q=e.querySelector("#tlBottomTicks"),f=e.querySelector("#tlScroll"),b=e.querySelector("#tlRowsHost"),I=e.querySelector("#tlCrosshairLine"),w=e.querySelector("#tlCrosshairPill"),L=e.querySelector("#tlChartTooltip"),C=Date.now(),T=t.concurrencySeries||[],W=T.map(te=>new Date(te.atUtc).getTime()),F=[],j=()=>q.getBoundingClientRect(),B=()=>window.innerWidth<=640?60:44,P=()=>{let te=Math.max(240,q.clientWidth||640);F=kr(Je,lt,te);let pe=F.map((se,ce)=>`<span class="tl-tick-label ${ce===0&&se.pct<4?"is-first":ce===F.length-1&&se.pct>96?"is-last":""}" style="left:${se.pct.toFixed(3)}%;">${s(se.label)}</span>`).join("");Z.innerHTML=pe,Q.innerHTML=pe},M=()=>{if(bt==="collapsed")return;let te=Math.max(240,Math.floor(U.clientWidth||q.clientWidth||640)),pe=bt==="mini"?64:154,se=10,oe=Math.max(24,pe-se-8),ue=Math.max(1,lt-Je),K=Bs.filter(Ae=>!Xt.has(Ae.key)),G=T.reduce((Ae,De)=>Math.max(Ae,De.activeExecutionCount,De.activeTestCount??0,De.queuedTestCount??0,De.waitingCount,De.mergeQueuedCount,De.planReadyCount),0),x=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,G+1,2),V=Ae=>(Ae-Je)/ue*te,z=Ae=>se+oe-Ae/x*oe;_.innerHTML=`<span>${x}</span>${bt==="full"?`<span>${Math.round(x/2)}</span>`:""}<span>0</span>`;let Y=oe/x,ee=Math.min(3.2,Math.max(1.8,Y*.22)),ie=se+2,Me=se+oe-1.5,ke=new Map;for(let Ae of K)ke.set(Ae.key,new Array(T.length));for(let Ae=0;Ae<T.length;Ae++){let De=T[Ae],nt=new Map;for(let Ve of K){let et=Ve.pick(De),de=nt.get(et)||[];de.push(Ve),nt.set(et,de)}for(let[Ve,et]of nt.entries()){let de=z(Ve),X=et.length;for(let fe=0;fe<X;fe++){let Se=de;X>1?Se=Ve===0?Me-(X-1-fe)*ee:de+(fe-(X-1)/2)*ee:Ve===0&&(Se=Me),ke.get(et[fe].key)[Ae]=Math.max(ie,Math.min(Me,Se))}}}let Ce=Ae=>{if(T.length===0)return"";let De=ke.get(Ae.key);if(!De||De.length===0)return"";let nt=`M ${V(W[0]).toFixed(1)} ${De[0].toFixed(1)}`;for(let Ve=1;Ve<T.length;Ve++){let et=De[Ve-1].toFixed(1),de=V(W[Ve]).toFixed(1),X=De[Ve].toFixed(1);nt+=` L ${de} ${et} L ${de} ${X}`}return nt},Ne=()=>{if(T.length===0||Xt.has("active"))return"";let Ae=`M ${V(W[0]).toFixed(1)} ${z(T[0].activeExecutionCount).toFixed(1)}`;for(let et=1;et<T.length;et++){let de=z(T[et-1].activeExecutionCount).toFixed(1),X=V(W[et]).toFixed(1),fe=z(T[et].activeExecutionCount).toFixed(1);Ae+=` L ${X} ${de} L ${X} ${fe}`}let De=V(W[T.length-1]).toFixed(1),nt=V(W[0]).toFixed(1),Ve=(se+oe).toFixed(1);return`${Ae} L ${De} ${Ve} L ${nt} ${Ve} Z`},Ue=F.map(Ae=>{let De=Ae.pct/100*te;return`<line x1="${De.toFixed(1)}" y1="${se}" x2="${De.toFixed(1)}" y2="${(se+oe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),kt=[0,Math.round(x/2),x].filter((Ae,De,nt)=>nt.indexOf(Ae)===De).map(Ae=>{let De=z(Ae);return`<line x1="0" y1="${De.toFixed(1)}" x2="${te}" y2="${De.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ft=z(t.maxConcurrency),Ee=Ne(),Ot=K.map(Ae=>{let De=Ce(Ae);if(!De)return"";let nt=Ae.dashArray?` stroke-dasharray="${Ae.dashArray}"`:"";return`<path d="${De}" fill="none" stroke="${Ae.color}" stroke-width="${Ae.strokeWidth}"${nt} stroke-linejoin="round" stroke-linecap="round" />`}).join("");U.innerHTML=`
      <svg width="${te}" height="${pe}" viewBox="0 0 ${te} ${pe}" class="concurrency-svg" preserveAspectRatio="none">
        ${kt}
        ${Ue}
        <line x1="0" y1="${ft.toFixed(1)}" x2="${te}" y2="${ft.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Ee?`<path d="${Ee}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ot}
      </svg>
    `},l=()=>{let te=o.length;if(te===0){b.style.paddingTop="0px",b.style.paddingBottom="0px",b.innerHTML='<div class="empty-col" style="padding:36px;">\u5F53\u524D\u7B5B\u9009\u65F6\u95F4\u7A97\u53E3\u5185\u6682\u65E0\u5DE5\u5355\u9636\u6BB5\u8BB0\u5F55\u3002</div>';return}let pe=B(),se=Math.max(1,lt-Je),ce=te>Ls,oe=0,ue=te;if(ce){let x=f.clientHeight||480,V=Math.ceil(x/pe);oe=Math.max(0,Math.floor(f.scrollTop/pe)-8),ue=Math.min(te,oe+V+16),b.style.paddingTop=`${oe*pe}px`,b.style.paddingBottom=`${Math.max(0,te-ue)*pe}px`}else b.style.paddingTop="0px",b.style.paddingBottom="0px";let K=F.map(x=>`<span class="gantt-gridline" style="left:${x.pct.toFixed(3)}%;"></span>`).join(""),G=o.slice(oe,ue);b.innerHTML=G.map(x=>{let V=(x.tagIds||[]).slice(0,1).map(ee=>{let ie=i.get(ee);return ie?`<span class="tag tag-custom" style="border-color:${s(ie.color)};color:${s(ie.color)};">${s(ie.name)}</span>`:""}).join(""),z=(x.spans||[]).map(ee=>{let ie=new Date(ee.startedAtUtc).getTime(),Me=ee.endedAtUtc?new Date(ee.endedAtUtc).getTime():C;if(Me<=Je||ie>=lt)return"";let ke=Math.max(Je,ie),Ce=Math.min(lt,Me);if(Ce<=ke)return"";let Ne=(ke-Je)/se*100,Ue=Math.max(.45,(Ce-ke)/se*100),kt=an[ee.status]||"#64748b",ft=Math.max(0,(Me-ie)/1e3),Ee=`${st[ee.status]||ee.status}\uFF08\u7B2C ${ee.attempt} \u6B21\uFF09
${je(ee.startedAtUtc)} ~ ${ee.endedAtUtc?je(ee.endedAtUtc):"\u8FDB\u884C\u4E2D"}
\u8017\u65F6\uFF1A${at(ft)}${ee.note?`
\u8BF4\u660E\uFF1A${ee.note}`:""}`;return`<div class="gantt-seg" style="left:${Ne.toFixed(3)}%;width:${Ue.toFixed(3)}%;background:${kt};" title="${s(Ee)}"></div>`}).join(""),Y=x.currentStatus==="Failed"?"task-key-err":x.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${x.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${Y}">#${x.taskId}</span>
              <span class="gantt-title" title="${s(x.title)}">${s(x.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(x.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(st[x.currentStatus]||x.currentStatus)}</span>
              ${V}
            </div>
          </div>
          <div class="gantt-track">
            ${K}
            <div class="gantt-bar-wrap">${z}</div>
          </div>
        </div>
      `}).join("")},p=()=>{P(),M(),l()},k=(te,pe)=>{let se=j(),ce=A.getBoundingClientRect();if(se.width<=0)return;let oe=te-se.left;if(oe<0||oe>se.width){D();return}let ue=se.left-ce.left+oe,K=(bt==="collapsed"?q:S).getBoundingClientRect().top-ce.top,G=f.getBoundingClientRect().bottom-ce.top;I.style.top=`${Math.max(0,Math.round(K))}px`,I.style.height=`${Math.max(0,Math.round(G-K))}px`,I.style.transform=`translateX(${ue.toFixed(1)}px)`,I.classList.remove("hidden");let x=oe/se.width,V=Je+x*(lt-Je);w.textContent=ps(V);let z=Math.max(58,Math.min(se.width-58,oe));if(w.style.left=`${z.toFixed(0)}px`,w.classList.remove("hidden"),pe&&T.length>0&&bt!=="collapsed"){let Y=0;for(let Ue=0;Ue<W.length&&W[Ue]<=V;Ue++)Y=Ue;let ee=T[Y],ie=Bs.map(Ue=>`
        <div class="chart-tooltip-row" ${Xt.has(Ue.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ue.color};"></i>${s(Ue.label)}</span>
          <span class="chart-tooltip-val">${Ue.pick(ee)}</span>
        </div>
      `).join("");L.innerHTML=`
        <div class="chart-tooltip-time">${s(ps(V))}</div>
        ${ie}
      `,L.classList.remove("hidden");let Me=L.offsetWidth||180,ke=S.getBoundingClientRect().top-ce.top+8,Ce=ue+12,Ne=Ce+Me>ce.width-8?Math.max(8,ue-Me-12):Ce;L.style.top=`${Math.round(ke)}px`,L.style.left=`${Math.round(Ne)}px`}else L.classList.add("hidden")},D=()=>{I.classList.add("hidden"),w.classList.add("hidden"),L.classList.add("hidden")},O=(te,pe=.5)=>{let se=Math.max(6e4,c-d),ce=lt-Je,oe=Math.min(se,6e4),ue=Math.max(oe,Math.min(se,ce*te)),G=Je+ce*pe-ue*pe,x=G+ue;G<d&&(G=d,x=Math.min(c,G+ue)),x>c&&(x=c,G=Math.max(d,x-ue)),Je=G,lt=x,p()},N=()=>{Je=d,lt=c,p()},J=e.querySelector("#tlToggleArchivedBtn");J&&(J.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(te=>{te.onclick=()=>{let pe=te.dataset.tlRange;pe&&pe!==a.rangePreset&&a.onChangeRangePreset(pe)}}),e.querySelectorAll("[data-series-toggle]").forEach(te=>{te.onclick=()=>{let pe=te.dataset.seriesToggle;Xt.has(pe)?(Xt.delete(pe),te.classList.remove("is-hidden")):(Xt.add(pe),te.classList.add("is-hidden")),M()}}),e.querySelectorAll("[data-chart-mode]").forEach(te=>{te.onclick=()=>{bt=te.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(pe=>pe.classList.toggle("active",pe===te)),S.classList.toggle("is-mini",bt==="mini"),S.classList.toggle("is-collapsed",bt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>O(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>O(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>N(),q.ondblclick=()=>N();let re=null,me=0,ge=0;q.onmousedown=te=>{re=te.clientX,me=Je,ge=lt;let pe=ce=>{if(re===null)return;let oe=Math.max(1,q.clientWidth),ue=ce.clientX-re,K=ge-me,G=-(ue/oe)*K,x=me+G,V=ge+G;x<d&&(x=d,V=d+K),V>c&&(V=c,x=Math.max(d,c-K)),Je=x,lt=V,p()},se=()=>{re=null,window.removeEventListener("mousemove",pe),window.removeEventListener("mouseup",se)};window.addEventListener("mousemove",pe),window.addEventListener("mouseup",se)};let Ie=(te,pe)=>{if(pe&&!te.ctrlKey&&!te.metaKey)return;te.preventDefault();let se=j(),ce=se.width>0?Math.max(0,Math.min(1,(te.clientX-se.left)/se.width)):.5;O(te.deltaY>0?1.35:.74,ce)};if(q.addEventListener("wheel",te=>Ie(te,!1),{passive:!1}),A.addEventListener("wheel",te=>Ie(te,!0),{passive:!1}),U.onmousemove=te=>k(te.clientX,!0),f.onmousemove=te=>k(te.clientX,!1),A.onmouseleave=()=>D(),b.onclick=te=>{let pe=te.target.closest(".gantt-row");pe&&pe.dataset.taskId&&a.onSelectTask(Number(pe.dataset.taskId))},f.onscroll=()=>{As=f.scrollTop,o.length>Ls&&l()},p(),f.scrollTop=As,o.length>Ls&&As>0&&l(),typeof ResizeObserver<"u"){let te=Math.floor(q.clientWidth);Dn=new ResizeObserver(()=>{let pe=Math.floor(q.clientWidth);pe>0&&Math.abs(pe-te)>=6&&(te=pe,p())}),Dn.observe(q)}}function to(e){Ua();let t=null,n=null,a=null,r=null,o="board",i=!1,d=new Set,c=new Set,m=null,u=!0,y="24h",$=new Map,g=0,R=!1,A,S="",_="",U="",q=null,Z=!1,Q=!1,f="",b="normal",I="",w={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},L=document.getElementById("mainContent"),C=document.getElementById("systemAlertBar"),T=document.getElementById("batchActionBar"),W=document.getElementById("repoPopover"),F=document.getElementById("queuePopover"),j=document.getElementById("resourcePopover"),B=document.getElementById("toolsMenuPopover"),P=document.getElementById("filterPopover"),M=document.getElementById("repoBadge"),l=document.querySelector(".view-switch"),p=document.getElementById("queuePillBtn"),k=document.getElementById("resourcePillBtn"),D=document.getElementById("toolsMenuBtn"),O=document.getElementById("moreFilterBtn"),N=document.getElementById("refreshBtn"),J=document.getElementById("createBtn"),re=document.querySelector(".filterbar"),me=document.getElementById("filterTimePreset"),ge=document.getElementById("customTimeWrap"),Ie=document.getElementById("filterCustomFrom"),te=document.getElementById("filterCustomTo"),pe=document.getElementById("filterTerminalOnly"),se=document.getElementById("filterTagSelect"),ce=document.getElementById("filterIncludeChildTags"),oe=document.getElementById("filterSearch"),ue=document.getElementById("filterCountBadge"),K=document.getElementById("clearFilterBtn"),G=document.getElementById("activeFilterCount"),x=document.getElementById("archiveBoxBtn"),V=document.getElementById("sessionLocalBtn"),z=document.getElementById("sessionLocalBadge"),Y=()=>{N.innerHTML=`${le("refresh",13)}<span>\u5237\u65B0</span>`,J.innerHTML=`${le("plus",13)}<span>\u65B0\u5EFA</span>`,B.querySelectorAll("[data-menu-icon]").forEach(H=>{let ne=H.dataset.menuIcon;if(ne){let E=H.textContent||"";H.innerHTML=`${le(ne,14)}<span>${s(E)}</span>`}});let v={system:"monitor",light:"sun",dark:"moon"};B.querySelectorAll("[data-theme-pref]").forEach(H=>{let ne=H.dataset.themePref,E=H.textContent||"";H.innerHTML=`${le(v[ne],12)}<span>${s(E)}</span>`})},ee=()=>{let v=Oa(),H=xs();B.querySelectorAll("[data-theme-pref]").forEach(ne=>{ne.classList.toggle("active",ne.dataset.themePref===v)}),D.title=`\u5916\u89C2\u4E3B\u9898\uFF08${Is(v,H)}\uFF09\u3001\u8C03\u5EA6\u7BA1\u7406\u3001\u4ED3\u5E93\u4E0E\u7EF4\u62A4`};Y(),ee(),ja(()=>{ee(),o==="timeline"&&t&&n&&Re(t)&&pt()}),B.querySelectorAll("[data-theme-pref]").forEach(v=>{v.onclick=()=>{let H=v.dataset.themePref,ne=qa(H);h(`\u5DF2\u5207\u6362\u4E3B\u9898\uFF1A${Is(H,ne)}`)}}),ga();let ie=v=>{for(let H of[W,F,j,B,P])H!==v&&H.classList.add("hidden")},Me=()=>{Ce(),aa(),$n(),De.reset(),de.resetCaches(),i=!1,d.clear(),c.clear(),m=null,$.clear(),w.selectedTagId=null,w.search="",se.value="",oe.value="",n=null,a=null,S="",_="",U=""},ke=Ma(e,{onRepositoryChanged:async()=>{Me(),await be(!1,!0)},onUserConfigUpdated:async()=>{await be(!1,!0)}}),Ce=()=>{r=null,sa(),Pe("detailDrawer")};We({id:"detailDrawer",onClose:Ce,hasUnsavedChanges:oa,unsavedMessage:"\u4FE1\u7BB1\u4E2D\u6709\u672A\u53D1\u9001\u7684\u6D88\u606F\u6216\u9644\u4EF6\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),We({id:"attachModal",onClose:()=>Pe("attachModal"),hasUnsavedChanges:()=>{let v=document.getElementById("attachModal");if(!v||v.classList.contains("hidden"))return!1;let H=document.getElementById("inAttachSessionId").value.trim(),ne=document.getElementById("inAttachTitle").value.trim(),E=document.getElementById("inAttachDesc").value.trim();return!!(H||ne||E)},unsavedMessage:"\u7ED1\u5B9A\u4F1A\u8BDD\u8868\u5355\u6709\u672A\u4FDD\u5B58\u8F93\u5165\uFF0C\u5DF2\u963B\u6B62\u70B9\u51FB\u5916\u4FA7\u5173\u95ED"}),We({id:"perfPlanModal",onClose:()=>Pe("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>Pe("fastForwardModal")});let Ne=()=>{ke.open(t,"user")},Ue=Ra(e,async()=>{await be(!1,!0)},Ne),kt=Vs(e,async v=>{v&&(c.clear(),m=null),await be(!1,!0)},Ne),ft=Aa(e,async()=>{await be(!1,!0)}),Ee=va(e,async()=>{await be(!1,!0)},Ne),Ot=ma(e),Ae=ha(e),De=Ha(e,(v,H)=>{Re(t)&&Ue.openCreate(t,null,{title:v,description:H})}),nt=Pa(e,{onOpenUpdateFeedSettings:()=>{ke.open(t,"user")},onReconnectingChange:(v,H)=>{Q=v,f=H||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...";let ne=(t?.snapshot?.scheduledTasks||[]).filter(E=>E.hasOverlapWarning);mt(ne)},onStatusLoaded:v=>{let H=document.getElementById("menuUpdateMeta");if(H){let ne=ot(v.currentVersion);H.textContent=v.lastCheck?.hasUpdate?`${ne} \xB7 \u6709\u65B0\u7248`:ne}},onUpdateCompleted:async()=>{await be(!1,!0)}}),Ve=Ba(e,{onLifecycleModeChange:(v,H)=>{b=v,I=H||"";let ne=(t?.snapshot?.scheduledTasks||[]).filter(E=>E.hasOverlapWarning);mt(ne)},onRestartCompleted:async()=>{await be(!1,!0)}}),et=xa(e,async()=>{await be(!1,!0)},v=>{Tt(v,!1)},Ne),de=Ia(e,{onCountsChanged:(v,H)=>{let ne=document.getElementById("menuSessionLocalMeta");ne&&(ne.textContent=H>0?`\u26A0 ${H} \u5F85\u5BA1`:v>0?`${v} \u8FD0\u884C`:""),H>0?(z.textContent=String(H),z.classList.remove("hidden"),V.classList.add("btn-warn")):v>0?(z.textContent=String(v),z.classList.remove("hidden"),V.classList.remove("btn-warn")):(z.classList.add("hidden"),V.classList.remove("btn-warn"))},onOpenLibrary:v=>{X.open(v)}}),X=Wa(e,{onLibraryChanged:async()=>{await be(!1,!0)},onStartSessionLocal:v=>{de.open(v)}}),fe={onSelectTask:v=>{Tt(v,!1)},onUpdateRuntime:async(v,H,ne,E,ve)=>{try{await e.updateRuntime(v,H,ne,E,ve),ve&&h("\u5DF2\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501"),await be(!1,!0)}catch(Te){h(`\u66F4\u65B0\u8FD0\u884C\u914D\u7F6E\u5931\u8D25\uFF1A${Te.message}`)}},onProbeAntigravity:async()=>{try{let v=await e.probeAntigravity();return h(v.message||(v.connected?"Antigravity \u8FDE\u63A5\u6B63\u5E38":"Antigravity \u672A\u8FDE\u63A5")),await be(!1,!0),v}catch(v){return h(`\u68C0\u6D4B Antigravity \u8FDE\u63A5\u5931\u8D25\uFF1A${v.message}`),null}},onConnectAntigravity:async v=>{try{let H=await e.connectAntigravity(v);return h(H.message||(H.connected?"Antigravity \u5DF2\u8FDE\u63A5":"Antigravity \u8FDE\u63A5\u5931\u8D25")),H.connected&&await be(!1,!0),H}catch(H){return h(`\u8FDE\u63A5 Antigravity \u5931\u8D25\uFF1A${H.message}`),null}},onProbeAdapter:async v=>{try{let H=await e.probeAdapter(v),ne=H.connected?`${v} \u8FDE\u63A5\u6B63\u5E38`:`${v} \u672A\u8FDE\u63A5`,E=typeof H.syncedModelCount=="number"&&H.syncedModelCount>0?`\uFF08\u5DF2\u540C\u6B65 ${H.syncedModelCount} \u4E2A\u6A21\u578B\uFF09`:"";return h(`${H.message||ne}${E}`),await be(!1,!0),H}catch(H){return h(`\u68C0\u6D4B ${v} \u8FDE\u63A5\u5931\u8D25\uFF1A${H.message}`),null}},onRefreshAdapterModels:async v=>{try{let H=await e.refreshAdapterModels(v),ne=H.models?.length??0;return h(`\u5DF2\u5237\u65B0 ${H.adapterName||v} \u6A21\u578B\u5217\u8868\uFF08\u5171 ${ne} \u4E2A\u6A21\u578B\uFF09`),await be(!1,!0),H}catch(H){return h(`\u5237\u65B0 ${v} \u6A21\u578B\u5931\u8D25\uFF1A${H.message}`),null}},onApplyPerformancePreset:async v=>{try{let H=await e.applyPerformancePreset(v,!1);h(H.record.succeeded?`\u5DF2\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u300C${H.record.presetName}\u300D\uFF1A${H.record.summary}`:`\u9884\u8BBE\u300C${H.record.presetName}\u300D\u90E8\u5206\u5931\u8D25\uFF1A${H.record.errorMessage||H.record.summary}`),await be(!1,!0)}catch(H){h(`\u5E94\u7528\u6027\u80FD\u9884\u8BBE\u5931\u8D25\uFF1A${H.message}`)}},onOpenPerformancePlanModal:()=>{ie(),Oe()},onOpenTestProfilerModal:()=>{ie(),Re(t)&&De.open(t)},onShowToast:v=>{h(v)}},Se={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async v=>{let H=await e.setPerformancePlanEnabled(v);return await be(!0,!0),H},onSavePreset:async v=>{let H=await e.savePerformancePreset(v);return await be(!0,!0),H.snapshot},onDeletePreset:async v=>{let H=await e.deletePerformancePreset(v);return await be(!0,!0),H},onApplyPreset:async(v,H)=>{let ne=await e.applyPerformancePreset(v,H);return await be(!0,!0),ne},onSaveRule:async v=>{let H=await e.savePerformanceRule(v);return await be(!0,!0),H.snapshot},onDeleteRule:async v=>{let H=await e.deletePerformanceRule(v);return await be(!0,!0),H},onToggleRule:async(v,H)=>{let ne=await e.togglePerformanceRule(v,H);return await be(!0,!0),ne.snapshot},onApplyTemplate:async v=>{let H=await e.applyPerformanceTemplate(v);return await be(!0,!0),H},onConfirm:(v,H,ne="\u786E\u5B9A",E=!1)=>Ke(H,v,ne,E),onShowToast:v=>h(v)};async function Oe(){Le("perfPlanModal");try{t?.performancePlan&&ct(t.performancePlan,Se);let v=await e.getPerformancePlans();ct(v,Se)}catch(v){h(`\u52A0\u8F7D\u6027\u80FD\u8BA1\u5212\u5931\u8D25\uFF1A${v.message}`)}}function _e(){if(!t||!t.snapshot){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}let v=document.getElementById("fastForwardTargetHint");v&&(v.textContent=`\u76EE\u6807\u4ED3\u5E93\uFF1A${t.snapshot.repositoryName} \xB7 \u672C\u5730\u5206\u652F\uFF1A${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Le("fastForwardModal")}async function Be(){try{if(!Re(t)){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}o!=="board"&&(o="board"),i?pt():(i=!0,await be(!1,!0)),window.requestAnimationFrame(()=>{Qa(L,"archived")})}catch(v){h(`\u8DF3\u8F6C\u5F52\u6863\u533A\u5931\u8D25\uFF1A${v.message}`)}}function he(v){let H=v.snapshot?(()=>{let{generatedAtUtc:ne,...E}=v.snapshot;return E})():null;return JSON.stringify({hasActiveRepository:v.hasActiveRepository!==!1&&!!v.snapshot,activeRepositoryId:v.activeRepositoryId??null,repositories:v.repositories??[],userConfig:v.userConfig??null,snapshot:H,adapters:v.adapters,modelsByAdapter:v.modelsByAdapter,connectedWaiterTaskIds:v.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:v.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:v.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:v.pendingMergeRetryTaskIds,testQueue:v.testQueue,mergeQueue:v.mergeQueue,performancePlan:v.performancePlan})}function ye(v,H){if(t){h(`${v}\uFF1A${H}`);return}Wn(L),L.className="tree-page",L.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(v)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(H)}</div>
        <button id="retryBootBtn" class="btn btn-primary">\u7ACB\u5373\u91CD\u8BD5</button>
      </div>
    `;let ne=document.getElementById("retryBootBtn");ne&&(ne.onclick=()=>{be(!1,!0)})}function Re(v){return!!(v&&v.hasActiveRepository!==!1&&v.snapshot)}function $e(){if(!t)return;let v=t.repositories||[],H=document.getElementById("menuRepoMgrMeta");H&&(H.textContent=v.length>0?`${v.length} \u4ED3\u5E93`:"\u672A\u6DFB\u52A0");let ne=document.getElementById("menuPerfPlanMeta");if(ne){let qe=t.performancePlan;qe?qe.enabled?qe.nextTrigger?ne.textContent=`\u4E0B\u6B21 ${qe.nextTrigger.displayText}`:ne.textContent=(qe.presets||[]).length>0?`${qe.presets.length} \u9884\u8BBE`:"":ne.textContent="\u5DF2\u505C\u7528":ne.textContent=""}if(!Re(t)){M.textContent=v.length>0?`\u9009\u62E9\u4ED3\u5E93 (${v.length}) \u25BE`:"+ \u6DFB\u52A0 / \u65B0\u5EFA\u4ED3\u5E93 \u25BE",l.classList.add("hidden"),re.classList.add("hidden"),Q||b!=="normal"?mt([]):C.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let qe=(t.adapters||[]).filter(ds=>ds.isAvailable).length;document.getElementById("resourcePillText").textContent=`\u8FD0\u884C\u73AF\u5883 ${qe}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="\u65E0\u4ED3\u5E93",p.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),x.textContent="\u5DF2\u5F52\u6863 (0)",x.classList.add("hidden"),j.classList.contains("hidden")||es(j,t,fe),W.classList.contains("hidden")||ns(W,t,hn);return}l.classList.remove("hidden"),re.classList.remove("hidden"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:E,testQueue:ve,mergeQueue:Te}=t;M.textContent=`${E.repositoryName} \xB7 ${E.baseBranch} \u25BE`;let He=Math.max(1,E.totalLogicalProcessors??16),rt=E.testMaxCpuCores??0,Ge=rt>0&&rt<He?`${rt}\u6838`:"\u6EE1\u6838",Ye=document.getElementById("slotLiveDot");Ye.className=E.dispatchPaused?"live-dot is-warn":E.activeSlotCount>0?"live-dot is-run":"live-dot";let Qe=t.performancePlan?.currentMaxCpuPerformancePercent,vt=Qe!=null&&Qe<100?` \xB7 CPU ${Qe}%`:"";document.getElementById("resourcePillText").textContent=`\u69FD\u4F4D ${E.activeSlotCount}/${E.maxConcurrency} \xB7 ${Ge}${vt}`;let tt=t.performancePlan?.recentEvents?.[0];Z?tt&&tt.eventId!==q&&(q=tt.eventId,tt.triggerSource==="schedule"&&h(`\u6027\u80FD\u8BA1\u5212\u5DF2\u81EA\u52A8\u89E6\u53D1\u300C${tt.presetName}\u300D\uFF1A${tt.summary}`)):(Z=!0,q=tt?.eventId||null);let Pt=Te?.active,Fe=Te?.queued?.length??0,tn=ve?.running||[],Gt=ve?.queued?.length??0,we=document.getElementById("queueLiveDot"),Ze=document.getElementById("queuePillText");if(p.classList.remove("is-active","is-test-running","is-warn"),Pt){p.classList.add("is-active"),we.className="live-dot is-merge";let qe=Fe+Gt;Ze.textContent=`\u5408\u5165 #${Pt.taskId} ${Pt.stageLabel}${qe>0?` (+${qe})`:""}`}else if(tn.length>0){p.classList.add("is-test-running"),we.className="live-dot is-test";let qe=tn[0],ds=(qe.totalStepCount||0)>0?` ${Math.min(qe.currentStepIndex||(qe.completedStepCount||0)+1,qe.totalStepCount)}/${qe.totalStepCount}`:"",ro=qe.estimatedRemainingMs?` ~${ze(qe.estimatedRemainingMs)}`:"",Ds=Math.max(0,tn.length-1)+Gt+Fe;Ze.textContent=`\u6D4B\u8BD5 #${qe.taskId}${ds}${ro}${Ds>0?` (+${Ds})`:""}`}else Fe>0||Gt>0?(p.classList.add("is-warn"),we.className="live-dot is-warn",Ze.textContent=`\u961F\u5217\u7B49\u5F85 ${Fe+Gt}`):(we.className="live-dot",Ze.textContent="\u9A8C\u8BC1\u7A7A\u95F2");let wt=document.getElementById("pauseDispatchBtn");wt.innerHTML=E.dispatchPaused?`${le("play",12)}<span>\u6062\u590D</span>`:`${le("pause",12)}<span>\u6682\u505C</span>`,wt.className=E.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let nn=E.scheduledTasks||[],vn=nn.filter(qe=>qe.hasOverlapWarning),Rs=nn.filter(qe=>qe.enabled).length;document.getElementById("menuScheduleMeta").textContent=vn.length>0?`\u26A0 ${vn.length} \u544A\u8B66`:Rs>0?`${Rs} \u542F\u7528`:"";let is=document.getElementById("toolsAlertBadge");vn.length>0?(is.textContent=String(vn.length),is.classList.remove("hidden")):is.classList.add("hidden");let no=E.archivedTaskCount??0;x.textContent=`\u5DF2\u5F52\u6863 (${no})`,x.classList.toggle("hidden",o!=="board");let so=Mt(E.tags||[]),ao=w.selectedTagId!==null?String(w.selectedTagId):"";se.innerHTML=['<option value="">\u5168\u90E8\u6807\u7B7E</option>',...so.map(qe=>`<option value="${qe.tag.id}">${"\u3000".repeat(qe.depth)}${s(qe.tag.name)}</option>`)].join(""),se.value=ao;let sn=0;w.timePreset!=="all"&&sn++,w.filterTerminalOnly||sn++,w.includeChildTags||sn++,G.textContent=String(sn),G.classList.toggle("hidden",sn===0);let oo=sn>0||!!w.search.trim()||w.selectedTagId!==null;K.classList.toggle("hidden",!oo);let Hs=Array.isArray(E.tasks)?E.tasks:[],ls=E.activeTotalTaskCount??Hs.filter(qe=>!qe.isArchived).length,Ws=Hs.filter(qe=>!qe.isArchived).length;ue.textContent=Ws===ls?`\u6D3B\u8DC3 ${ls} \u6761`:`\u663E\u793A ${Ws} / ${ls} \u6761`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),mt(vn),It(),F.classList.contains("hidden")||ws(F,t,fe),j.classList.contains("hidden")||es(j,t,fe),W.classList.contains("hidden")||ns(W,t,hn)}function mt(v){if(Q){C.classList.add("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(f||"\u65B0\u7248\u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">\u67E5\u770B\u66F4\u65B0\u8FDB\u5EA6</button>
      `;let Te=C.querySelector("#alertOpenUpdateModalBtn");Te&&(Te.onclick=()=>nt.open());return}if(b==="restarting"){C.classList.add("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${le("refresh",12)}<span>${s(I||"AgentBoard \u670D\u52A1\u6B63\u5728\u91CD\u542F\uFF0C\u9884\u8BA1 2~10 \u79D2\u81EA\u52A8\u91CD\u8FDE...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u67E5\u770B\u7CFB\u7EDF\u72B6\u6001</button>
      `;let Te=C.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>Ve.open());return}if(b==="stopped"){C.classList.remove("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${le("power",12)}<span>${s(I||"AgentBoard \u540E\u53F0\u670D\u52A1\u5DF2\u5173\u95ED\uFF0C\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\u3002")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">\u7CFB\u7EDF\u63A7\u5236</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">\u91CD\u65B0\u8FDE\u63A5</button>
        </div>
      `;let Te=C.querySelector("#alertOpenSystemModalBtn");Te&&(Te.onclick=()=>Ve.open());let He=C.querySelector("#alertReconnectSystemBtn");He&&(He.onclick=()=>{Ve.reconnect()});return}if(C.classList.remove("is-reconnecting"),!t||!Re(t)){C.classList.add("hidden"),C.innerHTML="";return}let{snapshot:H}=t,ne=[];H.mergeLockTaskId&&ne.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${H.mergeLockTaskId}" title="\u70B9\u51FB\u67E5\u770B\u6216\u624B\u52A8\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501">
          ${le("lock",12)}<span>\u5408\u5E76\u72EC\u5360\u4E2D #${H.mergeLockTaskId}\uFF08\u70B9\u51FB\u89E3\u9501\uFF09</span>
        </button>
      `);for(let Te of v)ne.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Te.lastTaskId||0}" title="${s(Te.overlapWarningMessage||"")}">
          ${le("alert",12)}<span>\u5B9A\u65F6\u300C${s(Te.name)}\u300D\u963B\u585E\uFF08\u8DF3 ${Te.skippedCount} \u6B21\uFF09</span>
        </button>
      `);let E=H.staleSessionTaskIds||[];if(E.length>0&&ne.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${E[0]}" title="\u5173\u8054\u4F1A\u8BDD\u6301\u7EED\u7A7A\u95F2\uFF0C\u7591\u4F3C\u7B49\u5F85\u4EBA\u5DE5\u786E\u8BA4">
          ${le("alert",12)}<span>${E.length} \u4E2A\u4F1A\u8BDD\u7A7A\u95F2\u7591\u5361\u4F4F\uFF08#${E.slice(0,3).join(", #")}${E.length>3?"\u2026":""}\uFF09</span>
        </button>
      `),ne.length===0){C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML=`
      <div class="alert-strip-items">${ne.join("")}</div>
      ${v.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1</button>':""}
    `,C.querySelectorAll("[data-alert-unlock-lock]").forEach(Te=>{Te.onclick=()=>{let He=Number(Te.dataset.alertUnlockLock);(async()=>await Ke(`\u786E\u5B9A\u624B\u52A8\u89E3\u9664\u5DE5\u5355 #${He} \u7684\u5408\u5E76\u72EC\u5360\u9501\uFF0C\u653E\u884C\u5176\u4ED6\u6392\u961F\u5DE5\u5355\u5408\u5165\u5417\uFF1F`,"\u89E3\u9664\u5408\u5E76\u72EC\u5360\u9501","\u786E\u8BA4\u89E3\u9664")&&fe.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),C.querySelectorAll("[data-alert-schedule-task]").forEach(Te=>{Te.onclick=()=>{let He=Number(Te.dataset.alertScheduleTask);He>0?Tt(He,!1):t&&et.open(t)}}),C.querySelectorAll("[data-alert-jump-task]").forEach(Te=>{Te.onclick=()=>{Tt(Number(Te.dataset.alertJumpTask),!1)}});let ve=C.querySelector("#alertOpenScheduleBtn");ve&&(ve.onclick=()=>{t&&et.open(t)})}function It(){if(!t||!Re(t)||o!=="board"){T.classList.add("hidden"),T.innerHTML="";return}let v=t.snapshot.tasks||[],H=new Map(v.map(we=>[we.id,we]));for(let we of[...c])H.has(we)||c.delete(we);if(c.size===0){T.classList.add("hidden"),T.innerHTML="";return}let ne=[...c].map(we=>H.get(we)).filter(we=>!!we),E=ne.filter(we=>we.status!=="Done"&&we.status!=="Cancelled"),ve=ne.filter(we=>!we.isArchived&&we.status==="Draft"),Te=ne.filter(we=>!we.isArchived&&(we.status==="Failed"||we.status==="Cancelled")),He=ne.filter(we=>!we.isArchived),rt=ne.filter(we=>!!we.isArchived),Ge=ne.filter(we=>!we.isArchived&&we.status!=="Done"&&we.status!=="Cancelled"),Ye=v.filter(we=>!we.isArchived&&["Draft","Blocked","Queued"].includes(we.status));T.classList.remove("hidden"),T.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">\u5DF2\u9009 <strong>${ne.length}</strong> \u6761\u5DE5\u5355</span>
        ${Ye.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="\u9009\u4E2D\u5F53\u524D\u5168\u90E8\u672A\u5F00\u59CB\u5DE5\u5355\uFF08\u8349\u7A3F/\u963B\u585E/\u6392\u961F\uFF09">\u5168\u9009\u672A\u5F00\u59CB (${Ye.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">\u5168\u9009\u5F53\u524D (${v.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">\u53D6\u6D88\u9009\u62E9</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${E.length===0?'disabled title="\u6240\u9009\u5DE5\u5355\u5747\u4E3A\u7EC8\u6001\uFF0C\u65E0\u6CD5\u7F16\u8F91"':'title="\u6279\u91CF\u4FEE\u6539\u6240\u9009\u5DE5\u5355\u5C5E\u6027\uFF08\u672A\u6539\u52A8\u5B57\u6BB5\u4FDD\u6301\u5404\u5DE5\u5355\u539F\u6837\uFF09"'}>${le("edit",12)}<span>\u6279\u91CF\u7F16\u8F91${E.length>0?` (${E.length})`:""}</span></button>
        ${ve.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="\u5C06\u6240\u9009\u8349\u7A3F\u5DE5\u5355\u6279\u91CF\u53D1\u5E03\u8FDB\u5165\u8C03\u5EA6">${le("play",12)}<span>\u53D1\u5E03 (${ve.length})</span></button>`:""}
        ${Te.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="\u91CD\u65B0\u6FC0\u6D3B\u6240\u9009\u5931\u8D25\u6216\u5DF2\u64A4\u9500\u5DE5\u5355">${le("rotate-ccw",12)}<span>\u91CD\u6FC0\u6D3B (${Te.length})</span></button>`:""}
        ${He.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="\u6279\u91CF\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive",12)}<span>\u5F52\u6863 (${He.length})</span></button>`:""}
        ${rt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="\u6279\u91CF\u53D6\u6D88\u5F52\u6863\u6240\u9009\u5DE5\u5355">${le("archive-restore",12)}<span>\u6062\u590D (${rt.length})</span></button>`:""}
        ${Ge.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="\u6279\u91CF\u64A4\u9500\u6240\u9009\u672A\u7EC8\u7ED3\u5DE5\u5355">${le("x",12)}<span>\u64A4\u9500 (${Ge.length})</span></button>`:""}
      </div>
    `;let Qe=T.querySelector("#batchSelectNotStartedBtn");Qe&&(Qe.onclick=()=>{c.clear();for(let we of Ye)c.add(we.id);pt()}),T.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let we of v)c.add(we.id);pt()},T.querySelector("#batchClearSelectionBtn").onclick=()=>{c.clear(),m=null,pt()};let vt=T.querySelector("#batchOpenEditBtn");vt&&(vt.onclick=()=>{t&&ne.length>0&&kt.open(t,ne)});let tt=T.querySelector("#batchPublishBtn");tt&&(tt.onclick=()=>{(async()=>{try{let we=await e.batchUpdateTasks({taskIds:ve.map(Ze=>Ze.id),publishDrafts:!0});h(we.message||`\u5DF2\u6279\u91CF\u53D1\u5E03 ${we.updatedCount} \u6761\u8349\u7A3F\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(we){h(`\u6279\u91CF\u53D1\u5E03\u5931\u8D25\uFF1A${we.message}`)}})()});let Pt=T.querySelector("#batchRetryBtn");Pt&&(Pt.onclick=()=>{(async()=>{let we=0,Ze=0;for(let wt of Te)try{await e.retryTask(wt.id),we++}catch{Ze++}h(Ze===0?`\u5DF2\u6279\u91CF\u91CD\u65B0\u6FC0\u6D3B ${we} \u6761\u5DE5\u5355`:`\u5DF2\u91CD\u65B0\u6FC0\u6D3B ${we} \u6761\u5DE5\u5355\uFF0C${Ze} \u6761\u5931\u8D25`),c.clear(),await be(!1,!0)})()});let Fe=T.querySelector("#batchArchiveBtn");Fe&&(Fe.onclick=()=>{(async()=>{if(await Ke(`\u786E\u5B9A\u6279\u91CF\u5F52\u6863\u5DF2\u9009\u7684 ${He.length} \u6761\u5DE5\u5355\u5417\uFF1F`,"\u6279\u91CF\u5F52\u6863\u5DE5\u5355","\u786E\u8BA4\u5F52\u6863"))try{let Ze=He.map(nn=>nn.id),wt=await e.archiveTasksBatch(Ze,!0);r!==null&&Ze.includes(r)&&Ce(),h(wt.message||`\u5DF2\u6279\u91CF\u5F52\u6863 ${Ze.length} \u6761\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(Ze){h(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${Ze.message}`)}})()});let tn=T.querySelector("#batchUnarchiveBtn");tn&&(tn.onclick=()=>{(async()=>{try{let we=rt.map(wt=>wt.id),Ze=await e.archiveTasksBatch(we,!1);h(Ze.message||`\u5DF2\u6279\u91CF\u6062\u590D ${we.length} \u6761\u5DE5\u5355`),c.clear(),await be(!1,!0)}catch(we){h(`\u6279\u91CF\u6062\u590D\u5931\u8D25\uFF1A${we.message}`)}})()});let Gt=T.querySelector("#batchCancelBtn");Gt&&(Gt.onclick=()=>{(async()=>{if(!await Ke(`\u786E\u5B9A\u6279\u91CF\u64A4\u9500\u5DF2\u9009\u7684 ${Ge.length} \u6761\u672A\u7EC8\u7ED3\u5DE5\u5355\u5417\uFF1F\uFF08\u4E0B\u6E38\u4F9D\u8D56\u5C06\u4FDD\u6301\u963B\u585E\uFF0C\u4E0D\u81EA\u52A8\u5220\u9664 Worktree\uFF09`,"\u6279\u91CF\u64A4\u9500\u5DE5\u5355","\u786E\u8BA4\u64A4\u9500",!0))return;let Ze=0,wt=0;for(let nn of Ge)try{await e.cancelTask(nn.id,"KeepDependentsBlocked",!1),Ze++}catch{wt++}h(wt===0?`\u5DF2\u6279\u91CF\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355`:`\u5DF2\u64A4\u9500 ${Ze} \u6761\u5DE5\u5355\uFF0C${wt} \u6761\u5931\u8D25`),c.clear(),await be(!1,!0)})()})}function pt(){if(t){if($e(),!Re(t)){T.classList.add("hidden"),Wn(L),Sa(L,t,e,{onRepositoryChanged:async()=>{Me(),await be(!1,!0)},onUserConfigUpdated:async()=>{await be(!1,!0)},onOpenWorkflowLibrary:()=>{X.open()},onOpenSessionLocal:()=>{de.open()}});return}o==="board"?Ja(L,t,{archivedSectionExpanded:i,collapsedTaskIds:d,selectedTaskIds:c},{onSelectTask:v=>{Tt(v,!1)},onToggleTaskSelection:(v,H,ne,E)=>{if(ne&&m!==null&&E.length>0){let ve=E.indexOf(m),Te=E.indexOf(v);if(ve>=0&&Te>=0){let He=Math.min(ve,Te),rt=Math.max(ve,Te);for(let Ge=He;Ge<=rt;Ge++)H?c.add(E[Ge]):c.delete(E[Ge])}else H?c.add(v):c.delete(v)}else H?c.add(v):c.delete(v);m=v,pt()},onToggleSectionSelection:(v,H)=>{for(let ne of v)H?c.add(ne):c.delete(ne);pt()},onOpenTaskFolder:v=>{(async()=>{try{let H=await e.openTaskStorageFolder(v);h(H.message||`\u5DF2\u6253\u5F00\u5DE5\u5355 #${v} \u6587\u4EF6\u7A7A\u95F4`)}catch(H){h(`\u6253\u5F00\u6587\u4EF6\u7A7A\u95F4\u5931\u8D25\uFF1A${H.message}`)}})()},onForceWake:v=>{(async()=>{try{await e.forceWake(v,"\u7528\u6237\u4ECE\u770B\u677F\u5361\u7247\u70B9\u51FB\u5F3A\u5236\u5524\u9192"),h(`\u5DE5\u5355 #${v} \u5DF2\u5F3A\u5236\u5524\u9192`),await be(!1,!0)}catch(H){h(`\u5F3A\u5236\u5524\u9192\u5931\u8D25\uFF1A${H.message}`)}})()},onApprovePlan:v=>{(async()=>{try{await e.approvePlan(v,!0),h(`\u5DE5\u5355 #${v} \u5DF2\u6279\u51C6\u5E76\u5F00\u5DE5`),await be(!1,!0)}catch(H){h(`\u6279\u51C6\u5931\u8D25\uFF1A${H.message}`)}})()},onRetryTask:v=>{(async()=>{try{await e.retryTask(v),h(`\u5DE5\u5355 #${v} \u5DF2\u91CD\u65B0\u6FC0\u6D3B`),await be(!1,!0)}catch(H){h(`\u91CD\u65B0\u6FC0\u6D3B\u5931\u8D25\uFF1A${H.message}`)}})()},onStartTaskNow:v=>{(async()=>{try{await e.startTaskNow(v),h(`\u5DE5\u5355 #${v} \u5DF2\u624B\u52A8\u5F00\u59CB\u6267\u884C`),await be(!1,!0)}catch(H){h(`\u624B\u52A8\u5F00\u59CB\u6267\u884C\u5931\u8D25\uFF1A${H.message}`)}})()},onArchiveTask:(v,H)=>{(async()=>{try{let ne=await e.archiveTask(v,H);h(ne.message||(H?`\u5DE5\u5355 #${v} \u5DF2\u5F52\u6863`:`\u5DE5\u5355 #${v} \u5DF2\u53D6\u6D88\u5F52\u6863`)),H&&r===v&&Ce(),await be(!1,!0)}catch(ne){h(`\u5F52\u6863\u64CD\u4F5C\u5931\u8D25\uFF1A${ne.message}`)}})()},onBulkArchiveDone:v=>{v.length&&(async()=>{h(`\u6B63\u5728\u5F52\u6863 ${v.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355...`);try{let H=await e.archiveTasksBatch(v,!0);r!==null&&v.includes(r)&&Ce(),h(H.message||`\u5DF2\u5F52\u6863 ${H.archivedTaskCount??v.length} \u6761\u5DF2\u5B8C\u6210\u5DE5\u5355`),await be(!1,!0)}catch(H){h(`\u6279\u91CF\u5F52\u6863\u5931\u8D25\uFF1A${H.message}`)}})()},onToggleTreeNode:v=>{d.has(v)?d.delete(v):d.add(v),pt()},onSetTreeCollapsedAll:(v,H)=>{for(let ne of v)H?d.add(ne):d.delete(ne);pt()},onToggleArchivedSection:()=>{i=!i,be(!1,!0)}}):(Wn(L),n?eo(L,n,t.snapshot.tags||[],{onSelectTask:v=>{Tt(v,!1)},includeArchived:u,onToggleIncludeArchived:()=>{u=!u,be(!1,!0)},rangePreset:w.timePreset!=="all"?w.timePreset==="custom"?"custom":w.timePreset:y,onChangeRangePreset:v=>{y=v,w.timePreset!=="all"&&(w.timePreset="all",me.value="all",ge.classList.add("hidden")),be(!1,!0)},ledgerReport:a}):(L.className="tree-page",L.innerHTML='<div class="empty-col" style="padding:32px;">\u6B63\u5728\u52A0\u8F7D\u65F6\u95F4\u4E0E\u5E76\u884C\u5EA6\u5206\u6790...</div>')),pn(),Ue.refresh(t),kt.refresh(t),ft.refresh(t),Ee.refresh(t),et.refresh(t)}}function zt(v,H){if($.delete(v),$.set(v,H),$.size>40){let ne=$.keys().next().value;ne!==void 0&&$.delete(ne)}}function rs(v){let H=t?.snapshot;if(!H)return null;let ne=H.tasks||[],E=ne.find(Fe=>Fe.id===v);if(!E)return null;let ve=new Map(ne.map(Fe=>[Fe.id,Fe])),Te=new Map((H.tags||[]).map(Fe=>[Fe.id,Fe])),He=E.parentTaskId?ve.get(E.parentTaskId)??null:null,rt=ne.filter(Fe=>Fe.parentTaskId===v),Ge=ne.filter(Fe=>(Fe.dependencyIds||[]).includes(v)),Ye=(E.dependencyIds||[]).map(Fe=>ve.get(Fe)).filter(Fe=>!!Fe).map(Fe=>({taskId:Fe.id,title:Fe.title,status:Fe.status,mergedCommitHash:Fe.mergedCommitHash??null})),Qe=(E.tagIds||[]).map(Fe=>Te.get(Fe)).filter(Fe=>!!Fe),vt=t?.testQueue,Pt=[...vt?.running||[],...vt?.queued||[],...vt?.recentCompleted||[]].find(Fe=>Fe.taskId===v)??null;return{detail:{task:E,parentTask:He,subtasks:rt,subtaskProgress:H.subtaskProgressByTaskId?.[String(v)]??null,tags:Qe,prerequisites:Ye,dependents:Ge,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:H.unreadMessageCounts?.[String(v)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(v),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(v),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(v),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(v),isStaleSession:(H.staleSessionTaskIds||[]).includes(v),sessionActivity:H.sessionActivities?.[String(v)]??null,latestTestRun:Pt}}function gn(v){if(!v?.detail?.task)throw new Error("\u5DE5\u5355\u8BE6\u60C5\u6570\u636E\u4E0D\u5B8C\u6574");let H=new Map((t?.snapshot?.tasks||[]).map(ve=>[ve.id,ve])),ne=t?.mergeQueue?.active??null,E=t?.mergeQueue?.queued?.find(ve=>ve.taskId===v.detail.task.id);ra(v,e,{onRefresh:()=>be(!0,!0),onSelectTask:ve=>{Tt(ve,!1)},onEditTask:(ve,Te)=>{t&&Ue.openEdit(t,ve,Te)},onCreateSubtask:ve=>{t&&Ue.openCreate(t,ve)},onOpenDocument:ve=>{Ot.openDocument(ve)},onOpenTaskLogs:ve=>{Ae.openLiveLogs(ve)},onOpenTestLogFile:ve=>{let Te=ve.startsWith("run-")?`${ve}.log`:`run-${ve}.log`;Ae.openLogFile("test",Te)},onCloseDrawer:Ce},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:H,activeMerge:ne,mergeQueueEntry:E}),pn()}async function Tt(v,H){if(H){let E=document.getElementById("detailDrawer");if(!E||E.classList.contains("hidden"))return}let ne=++g;if(r=v,!H){let E=$.get(v),ve=!1;if(E)try{gn(E),ve=!0}catch{$.delete(v)}if(!ve)try{let Te=rs(v);if(Te){gn(Te);let He=document.getElementById("detailSlotEvents");He&&(He.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">\u6B63\u5728\u540C\u6B65\u5B8C\u6574\u65F6\u95F4\u7EBF\u3001\u6D88\u606F\u4E0E\u9644\u4EF6...</div>')}}catch{}}try{let E=await e.getTask(v);if(ne!==g||r!==v)return;if(!E?.detail?.task)throw new Error("\u670D\u52A1\u7AEF\u8FD4\u56DE\u7684\u5DE5\u5355\u8BE6\u60C5\u683C\u5F0F\u5F02\u5E38");gn(E),zt(v,E)}catch(E){if(Q||b!=="normal")return;!H&&ne===g&&r===v&&h(`\u8BFB\u53D6\u8BE6\u60C5\u5931\u8D25\uFF1A${E.message}`)}}async function be(v=!1,H=!1){if(!R&&!(v&&b==="stopped")){R=!0;try{let ne=ms(w,i),E=await e.getSnapshot(ne),ve=he(E),Te=H||!t||ve!==S;t=E,S=ve;let He=!1;if(o==="timeline"&&Re(t)){let rt=w.timePreset==="all"?{...w,timePreset:y}:w,Ge=ms(rt,u),[Ye,Qe]=await Promise.all([e.getTimeline(Ge),e.getLedgerAnalytics({fromUtc:Ge.fromUtc,toUtc:Ge.toUtc}).catch(()=>null)]),vt=JSON.stringify(Ye),tt=JSON.stringify(Qe);He=H||!n||vt!==_||tt!==U,n=Ye,a=Qe,_=vt,U=tt}Te||He?pt():$e(),r!==null&&Re(t)&&await Tt(r,!0),X.refreshIfOpen(),de.refreshIfOpen()}catch(ne){if(Q||b!=="normal")return;let E=ne.message||String(ne);t?v||h(`\u5237\u65B0\u5931\u8D25\uFF1A${E}`):ye("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 AgentBoard \u6570\u636E\uFF08\u5C06\u81EA\u52A8\u91CD\u8BD5\uFF09",E)}finally{R=!1}}}let Kt=(v,H,ne,E="auto")=>{let ve=v.classList.contains("hidden");if(ie(v),!ve){v.classList.add("hidden");return}ne&&ne(),v.classList.remove("hidden"),ka(v,H,E)},hn={onSwitchRepo:async v=>{try{let H=await e.switchRepository(v);h(`\u5DF2\u5207\u6362\u4ED3\u5E93\uFF1A${H.repository.name}`),Me(),await be(!1,!0)}catch(H){h(`\u5207\u6362\u4ED3\u5E93\u5931\u8D25\uFF1A${H.message}`)}},onOpenManager:v=>{ke.open(t,v)}};M.onclick=v=>{v.stopPropagation(),Kt(W,M,()=>{t&&ns(W,t,hn)},"left")},p.onclick=v=>{if(v.stopPropagation(),!Re(t)){ke.open(t,"repos");return}Kt(F,p,()=>{t&&ws(F,t,fe)},"right")},k.onclick=v=>{v.stopPropagation(),Kt(j,k,()=>{t&&es(j,t,fe)},"right")},D.onclick=v=>{v.stopPropagation(),Kt(B,D,void 0,"right")},O.onclick=v=>{v.stopPropagation(),Kt(P,O,void 0,"left")},window.addEventListener("resize",()=>ie()),document.addEventListener("click",v=>{let H=v.target;!W.contains(H)&&!F.contains(H)&&!j.contains(H)&&!B.contains(H)&&!P.contains(H)&&ie()}),N.onclick=()=>{be(!1,!0)},J.onclick=()=>{ie(),Re(t)&&Ue.openCreate(t,null)},V.onclick=()=>{ie(),de.open()},x.onclick=()=>{ie(),Be()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{ie(),X.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{ie(),de.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{ie(),ke.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{ie(),Oe()},document.getElementById("menuTestProfilerBtn").onclick=()=>{ie(),Re(t)?De.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{ie(),_e()},document.getElementById("menuScheduleBtn").onclick=()=>{ie(),Re(t)?et.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuTagBtn").onclick=()=>{ie(),Re(t)?ft.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuMaintBtn").onclick=()=>{ie(),Re(t)?Ee.open(t):h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93")},document.getElementById("menuLogsBtn").onclick=()=>{ie(),Ae.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{ie(),nt.open()},document.getElementById("menuSystemBtn").onclick=()=>{ie(),Ve.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(ie(),!Re(t)){h("\u8BF7\u5148\u6DFB\u52A0\u6216\u9009\u62E9\u4E00\u4E2A Git \u4ED3\u5E93");return}Le("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Pe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Pe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Pe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Pe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Pe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let v=document.getElementById("confirmFastForwardBtn"),H=document.getElementById("fastForwardCleanUntracked").checked;v.disabled=!0,v.textContent="\u6B63\u5728\u5FEB\u8FDB...",e.fastForwardMain(H).then(ne=>(Pe("fastForwardModal"),h(ne.message||"\u672C\u5730 main \u5DF2\u5FEB\u8FDB\u81F3\u8FDC\u7AEF"),be(!1,!0))).catch(ne=>{h(`\u5FEB\u8FDB\u672C\u5730 main \u5931\u8D25\uFF1A${ne.message}`)}).finally(()=>{v.disabled=!1,v.textContent="\u786E\u8BA4\u5FEB\u8FDB\u672C\u5730 main"})},document.getElementById("closeDetailBtn").onclick=()=>{On("detailDrawer","button")};let en=v=>{o!==v&&(o=v,pt(),v==="timeline"&&be(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>en("board"),document.getElementById("viewTimelineBtn").onclick=()=>en("timeline"),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!Re(t))return;let v=!t.snapshot.dispatchPaused;fe.onUpdateRuntime(v).then(()=>{h(v?"\u5DF2\u6682\u505C\u81EA\u52A8\u6D3E\u53D1\u65B0\u4EFB\u52A1":"\u5DF2\u6062\u590D\u81EA\u52A8\u6D3E\u53D1")}).catch(H=>{h(`\u66F4\u65B0\u6D3E\u53D1\u72B6\u6001\u5931\u8D25\uFF1A${H.message}`)})},me.onchange=()=>{w.timePreset=me.value,ge.classList.toggle("hidden",w.timePreset!=="custom"),be(!1,!0)},Ie.onchange=()=>{w.customFrom=Ie.value,be(!1,!0)},te.onchange=()=>{w.customTo=te.value,be(!1,!0)},pe.onchange=()=>{w.filterTerminalOnly=pe.checked,be(!1,!0)},se.onchange=()=>{w.selectedTagId=se.value?Number(se.value):null,be(!1,!0)},ce.onchange=()=>{w.includeChildTags=ce.checked,be(!1,!0)},oe.oninput=()=>{w.search=oe.value,window.clearTimeout(A),A=window.setTimeout(()=>{be(!0,!0)},250)},K.onclick=()=>{w.timePreset="all",w.customFrom="",w.customTo="",w.filterTerminalOnly=!0,w.search="",w.selectedTagId=null,w.includeChildTags=!0,me.value="all",ge.classList.add("hidden"),Ie.value="",te.value="",pe.checked=!0,se.value="",ce.checked=!0,oe.value="",be(!1,!0)},document.getElementById("attachForm").addEventListener("submit",v=>{v.preventDefault(),(async()=>{try{let H=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Pe("attachModal"),h(`\u5DF2\u7ED1\u5B9A\u73B0\u6709\u4F1A\u8BDD\u4E3A\u5DE5\u5355 #${H.id}`),await be(!1,!0)}catch(H){h(`\u7ED1\u5B9A\u5931\u8D25\uFF1A${H.message}`)}})()}),window.addEventListener("keydown",v=>{if(v.key==="Escape"){ie(),us()===null&&c.size>0&&(c.clear(),m=null,pt());return}if(us()!==null)return;let H=v.target?.tagName;H==="INPUT"||H==="TEXTAREA"||H==="SELECT"||v.ctrlKey||v.metaKey||v.altKey||(v.key==="/"?(v.preventDefault(),oe.focus(),oe.select()):v.key==="1"?en("board"):v.key==="2"&&en("timeline"))}),window.addEventListener("error",v=>{ye("\u770B\u677F\u811A\u672C\u8FD0\u884C\u5F02\u5E38",v.message||"\u672A\u77E5\u811A\u672C\u9519\u8BEF")}),window.addEventListener("unhandledrejection",v=>{if(Q||b!=="normal")return;let H=v.reason instanceof Error?v.reason.message:String(v.reason??"\u672A\u77E5\u5F02\u6B65\u9519\u8BEF");ye("\u770B\u677F\u5F02\u6B65\u8BF7\u6C42\u5F02\u5E38",H)}),(async()=>{try{await e.connect(v=>{!v||typeof v!="object"||!("snapshot"in v)&&!("hasActiveRepository"in v)||(t=v,S=he(v),pt())},()=>{be(!0,!1)},v=>{let H=document.getElementById("bootSubText");H&&!t&&(H.textContent=v)}),t||await be(!1,!0),nt.loadInitialStatus()}catch(v){ye("\u8FDE\u63A5 AgentBoard \u5931\u8D25",v.message||String(v))}})()}function ht(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let n=t.toString();return n?`?${n}`:""}async function ae(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),r={};if(a)try{r=JSON.parse(a)}catch{throw n.ok?new Error("\u670D\u52A1\u7AEF\u8FD4\u56DE\u4E86\u975E JSON \u54CD\u5E94"):new Error(`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`)}if(!n.ok)throw new Error(typeof r.error=="string"&&r.error||`\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${n.status}\uFF09`);return r}var os=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ae(`/api/board${ht(t)}`)}listArchivedTasks(t){return ae(`/api/tasks/archived${ht(t)}`)}getTask(t){return ae(`/api/tasks/${t}`)}createTask(t){return ae("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ae(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ae("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ae("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ae(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ae(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ae(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ae(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ae(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return ae(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ae(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ae(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ae(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ae(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ae("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,r){return ae(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...r?{reason:r}:{}})})}listWorkflows(t={}){return ae(`/api/workflows${ht(t)}`)}getWorkflow(t){return ae(`/api/workflows/item${ht({ref:t})}`)}validateWorkflow(t){return ae("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ae("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ae("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ae(`/api/workflows/item${ht({ref:t,layer:n})}`,{method:"DELETE"})}listWorkflowRuns(t={}){return ae(`/api/workflows/runs${ht({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ae("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ae(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ae(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ae(`/api/analytics/timeline${ht(t)}`)}getLedgerAnalytics(t={}){return ae(`/api/analytics/ledger${ht(t)}`)}inspectCommits(t){return ae(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,r){return ae(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ae(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:a}),o=await r.text(),i={};if(o)try{i=JSON.parse(o)}catch{throw r.ok?new Error("\u4E0A\u4F20\u9644\u4EF6\u8FD4\u56DE\u4E86\u975E JSON \u54CD\u5E94"):new Error(`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${r.status}\uFF09`)}if(!r.ok)throw new Error(typeof i.error=="string"&&i.error||`\u4E0A\u4F20\u9644\u4EF6\u5931\u8D25\uFF08HTTP ${r.status}\uFF09`);return i}deleteAttachment(t){return ae(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ae(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ae(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ae(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ae(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ae(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let r=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${r}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return ae(`/api/logs${ht(t)}`)}listLogFiles(t="all"){return ae(`/api/logs/files${ht({kind:t})}`)}readLogFileTail(t,n,a=400){return ae(`/api/logs/files/content${ht({kind:t,file:n,tailLines:a})}`)}createTag(t){return ae("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ae(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ae(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ae("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,r){return ae("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:r})})}deleteModel(t,n){return ae(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,r,o){return ae("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:o})})}async listOrphanWorktrees(){let t=await ae("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ae("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ae("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ae("/api/performance-plans")}setPerformancePlanEnabled(t){return ae("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ae("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ae(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ae("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ae(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ae("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ae("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ae(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ae(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ae(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ae(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ae(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ae("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ae("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ae(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ae(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ae("/api/repos")}addOrCreateRepository(t){return ae("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ae(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ae(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ae(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ae("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ae(`/api/fs/browse${ht({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ae("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ae("/api/update/status")}checkForUpdates(){return ae("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ae("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ae("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ae("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ae("/api/system/status")}restartSystem(){return ae("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ae("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return ae(`/api/tests/profiler${ht({top:t,recentRuns:n})}`)}previewSmartTest(t){return ae(`/api/tests/smart-config/preview${ht({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ae("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};to(new os);})();
