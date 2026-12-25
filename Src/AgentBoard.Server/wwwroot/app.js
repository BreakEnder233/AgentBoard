(()=>{var yr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=yr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var br=1e3,wr=10,Os=new Map,Rt=[],ps=new Map,ro=!1;function Ea(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function lo(){Rt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(br+t*wr))})}function kr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function co(){ro||(ro=!0,window.addEventListener("keydown",e=>{if(Rt.length===0)return;let t=Rt[Rt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Rt.pop();return}if(e.key==="Escape"){if(Os.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Us(t.id,"escape");return}if(e.key==="Tab"){let a=Ea(n);if(a.length===0)return;let r=a[0],i=a[a.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function Je(e){co(),Os.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;ps.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{ps.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=ps.get(e.id)===!0;ps.set(e.id,!1),a&&n.target===t&&Us(e.id,"backdrop")}))}function Ve(e,t){co(),Os.has(e)||Je({id:e});let n=document.getElementById(e);if(!n)return;let a=Rt.findIndex(o=>o.id===e),r=null;if(a>=0)r=Rt[a].openerEl,Rt.splice(a,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(Rt.push({id:e,openerEl:r}),lo(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||Ea(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function He(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),ps.delete(e);let n=Rt.findIndex(r=>r.id===e),a=null;if(n>=0&&(a=Rt[n].openerEl,Rt.splice(n,1)),lo(),a&&a.isConnected&&Rt.length===0)a.focus();else if(Rt.length>0){let r=document.getElementById(Rt[Rt.length-1].id);r&&!r.contains(document.activeElement)&&Ea(r)[0]?.focus()}}function Us(e,t="button"){let n=Os.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(kr(a),T(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||He(e)):He(e),!0)}function an(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function ms(){for(let e=Rt.length-1;e>=0;e--){let t=Rt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function $t(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(a)return a;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var Mt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Gn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},mo={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function js(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":Mt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function cn(e){return e?e.slice(0,10):""}function et(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function _s(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${a} ${r}:${i}`}function Vs(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function Ia(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${r}:${i}:${o}`}function ft(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function ut(e){return e==null||!Number.isFinite(e)?"":ft(Math.max(0,e)/1e3)}function zs(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ft(t)}`}var uo=4500,$r=1e4;function Sr(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function T(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Sr(e),r=t?.durationMs??(a?$r:uo);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??uo)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a);let u=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${u}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let f=n.querySelector(".toast-close-btn");f&&(f.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function gt(e,t="已复制"){if(!navigator.clipboard){T(e);return}navigator.clipboard.writeText(e).then(()=>T(`${t}：${e}`)).catch(()=>T(e))}function on(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let u=o.parentId&&n.has(o.parentId)?o.parentId:null,f=t.get(u)||[];f.push(o),t.set(u,f)}for(let o of t.values())o.sort((u,f)=>u.sortOrder-f.sortOrder||u.id-f.id);let a=[],r=new Set,i=(o,u,f)=>{let d=t.get(o)||[];for(let c of d){if(r.has(c.id))continue;r.add(c.id);let h=f?`${f} / ${c.name}`:c.name;a.push({tag:c,depth:u,fullPath:h}),i(c.id,u+1,h)}};return i(null,0,""),a}function Ba(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,r=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var fs=null,po=!1;function Ye(e,t="确认操作",n="确定",a=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),u=document.getElementById("confirmModalOkBtn"),f=document.getElementById("confirmModalCancelBtn"),d=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!u||!f||!d?Promise.resolve(!1):(fs&&fs(!1),po||(po=!0,Je({id:"confirmModal",onClose:()=>{fs?.(!1)}})),i.textContent=t,o.textContent=e,u.textContent=n,u.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let h=!1,m=g=>{h||(h=!0,fs=null,u.onclick=null,f.onclick=null,d.onclick=null,He("confirmModal"),c(g))};fs=m,u.onclick=()=>m(!0),f.onclick=()=>m(!1),d.onclick=()=>m(!1),Ve("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function gs(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function hs(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function xr(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let r=e[a];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Tr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,r=-1,i=-1,o=null;for(let u of t){let f=u.trim();if(!f||f.startsWith("#"))continue;let d=u.length-u.trimStart().length;if(!a){d===0&&/^inputs\s*:\s*(#.*)?$/.test(f)&&(a=!0,r=d);continue}if(d<=r)break;let c=xr(f),h=c.indexOf(":");if(h<=0)continue;let m=c.slice(0,h).trim(),g=c.slice(h+1).trim();o===null||d<=i?(o&&n.push(o),i=d,o={name:hs(m),type:"string",required:!1,defaultValue:g?hs(g):void 0}):o&&(m==="type"&&g?o.type=hs(g):m==="required"?o.required=g.toLowerCase()==="true":m==="default"&&g!=="null"&&g!=="~"?o.defaultValue=hs(g):m==="description"&&g&&(o.description=hs(g)))}return o&&n.push(o),n}function Mr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function un(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function pn(e,t,n="— 请选择工作流模板 —"){let a=e.filter(u=>!u.kind||u.kind==="Workflow"),r=a.length>0?a:e,i=[`<option value="">${s(n)}</option>`],o=!!(t&&r.some(u=>u.canonicalRef===t));t&&!o&&i.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let u of r)i.push(`<option value="${s(u.canonicalRef)}">${s(Mr(u))}</option>`);return i.join("")}function Tn(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",u=i.required?' <span style="color:var(--err);">*</span>':"",f=i.description?`<span class="text-faint" style="font-size:11px;">${s(i.description)}</span>`:"",d=`${a}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(i.name)}${u} <code class="text-faint">(${s(i.type||"string")})</code></span>
        <input id="${s(d)}" type="text" data-wf-input="${s(i.name)}" value="${s(o)}" placeholder="${s(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${f}
      </label>
    `}).join("")}</div>`}function _t(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function Mn(e){let t={};for(let[n,a]of Object.entries(e)){let r=n.trim();r&&a!==""&&(t[r]=a)}return Object.keys(t).length>0?t:void 0}var Ca=new Map,La=new Map;function Jn(){Ca.clear(),La.clear()}function Aa(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function rn(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function mn(e,t,n=!1){let a=t??"__global__";if(!n){let o=Ca.get(a);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Ca.set(a,i),i}async function fn(e,t,n=!1){if(!t)return[];let a=n?void 0:La.get(t);if(a)return a;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,u])=>({name:o,type:u?.type||"string",required:!!u?.required,defaultValue:u?.default!=null?String(u.default):"",description:u?.description||""})):i=Tr(r.yamlContent),La.set(t,i),i}function xn(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Pa(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function fo(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function go(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function ho(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${go(e)}`,cls:n}}function Er(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let a=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?ho(r):null;return`<span class="wf-kpi-chip">${s(n)}=${s(go(a))}${i?` <span class="wf-kpi-delta ${i.cls}">(${s(i.text)})</span>`:""}</span>`}).join("")}function Ir(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,a])=>{if(a==null||!Number.isFinite(a))return`<span class="wf-kpi-chip">${s(n)}: —</span>`;let r=ho(a);return`<span class="wf-kpi-chip">${s(n)}: <span class="wf-kpi-delta ${r.cls}">${s(r.text)}/1M</span></span>`}).join("")}function Ks(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${s(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${n}
        </div>
        <div class="text-faint" style="font-size:11.5px;">读取账本失败：${s(t.error)}</div>
      </div>
    `;if(!e)return`
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${n}
        </div>
        <div class="text-faint" style="font-size:11.5px;">${t.loading?"正在加载分轮 Token 与 KPI 收益账本…":"暂无账本统计数据。"}</div>
      </div>
    `;let a=Array.isArray(e.rounds)?e.rounds:[],r=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,i=(e.totalInputTokens||0)+(e.totalOutputTokens||0),o=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${s(xn(i))}</strong>
        <span class="text-faint">(${s(xn(e.totalInputTokens))} in / ${s(xn(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${s(fo(r))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${s(xn(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${s(Pa(e.totalEstimatedCostUsd))}</strong>
      </span>
      <span class="wf-analytics-stat">
        轮次 <strong>${a.length}</strong>
      </span>
      ${t.budgetExceededTriggered?'<span class="tag tag-warn">⚠ 已触发预算上限</span>':""}
    </div>
  `,u=a.length>0?`
      <div class="wf-analytics-table-wrap">
        <table class="wf-analytics-table">
          <thead>
            <tr>
              <th>轮次</th>
              <th>步骤</th>
              <th>耗时</th>
              <th>Input / Output</th>
              <th>Cache 命中率</th>
              <th>估算成本</th>
              <th>KPI 指标 / 增量</th>
              <th>单位 1M Token 收益</th>
            </tr>
          </thead>
          <tbody>
            ${a.map(d=>{let c=[d.startCheckpointId?`起:${d.startCheckpointId}`:"",d.endCheckpointId?`止:${d.endCheckpointId}`:""].filter(Boolean).join(" · "),h=d.durationSeconds!=null&&Number.isFinite(d.durationSeconds)?ft(d.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${s(c||`第 ${d.roundIndex} 轮`)}">
                    <strong>R${d.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${d.stepExecutionCount}</td>
                  <td class="mono">${s(h)}</td>
                  <td class="mono" title="输入 ${d.inputTokens} / 输出 ${d.outputTokens}">${s(xn(d.inputTokens))} / ${s(xn(d.outputTokens))}</td>
                  <td class="mono" title="缓存 ${d.cachedTokens} / 总输入 ${d.inputTokens}">${s(fo(d.cacheHitRate))}${d.cachedTokens>0?` <span class="text-faint">(${s(xn(d.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${s(Pa(d.estimatedCostUsd))}</td>
                  <td>${Er(d)}</td>
                  <td>${Ir(d)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',f=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(d=>`<span class="tag mono" title="${s(`${d.adapterName}/${d.model} · ${d.stepExecutionCount} 步 · cache ${d.cachedTokens}`)}">${s(d.model)}: ${s(xn(d.inputTokens+d.outputTokens))} · ${s(Pa(d.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${o}
      ${u}
      ${f}
    </div>
  `}var Yn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function An(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function vs(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],r=$t(e),i=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:r,o=e?.adapters?.find(c=>c.name.toLowerCase()===i.toLowerCase()),u=a?.model?.trim()||t,d=(e?.modelsByAdapter?.[i]||[]).find(c=>c.modelId.toLowerCase()===u.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:u,modelDisplayName:d?.displayName||u}}function En(e,t,n,a){let r=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=An(i),u=Yn.map(d=>{let c=vs(t,d.key),h=c.isConfigured&&c.adapterName.toLowerCase()===r&&c.model.toLowerCase()===i,m=o===d.key&&(r==="auto"||r===""||!c.isConfigured),g=h||m,I=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",F=c.isConfigured?`${d.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${d.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${d.badgeClass}${g?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${d.key}" title="${s(F)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(d.label)}</span>
          ${g?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(I)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${u}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(d=>{d.onclick=()=>{let c=d.dataset.tierKey,h=vs(t,c);a.onSelectTier(c,h)}});let f=e.querySelector(".tier-config-link");f&&a.onOpenTierConfig&&(f.onclick=()=>a.onOpenTierConfig?.())}var Br={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Pr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Cr(e){return Br[e]||e||"模型"}var Qn=null;function Ot(e,t){let n=t.boardState,a=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",u=!!t.includeTierOptions,f=t.allowCustom!==!1,d=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",h=!1,m=!1,g=!1,I=!1,F="",x=-1,M=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:$t(n),S=()=>{let l=$();return n?.adapters?.find(p=>p.name.toLowerCase()===l.toLowerCase())||null},N=()=>{let l=$();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[l];if(p)return p;let v=Object.keys(n.modelsByAdapter).find(R=>R.toLowerCase()===l.toLowerCase());return v?n.modelsByAdapter[v]:[]},z=()=>{let l=[],p=new Set;if(u)for(let R of Yn){let H=vs(n,R.key),y=H.isConfigured?`→ ${H.adapterDisplayName} / ${H.modelDisplayName}`:`→ 跟随默认环境 (${H.adapterDisplayName})`;l.push({group:"tier",value:R.key,displayName:`${R.label} 档位`,subtitle:R.key,description:`${R.shortDesc} ${y}`,sourceLabel:"用户档位",tierKey:R.key}),p.add(R.key.toLowerCase())}let v=N();for(let R of v){let H=R.modelId.toLowerCase();u&&p.has(H)||(p.add(H),l.push({group:Pr(R),value:R.modelId,displayName:R.displayName||R.modelId,subtitle:R.displayName&&R.displayName!==R.modelId?R.modelId:"",description:R.description||"",sourceLabel:Cr(R.source)}))}return l},b=l=>{if(!l)return null;let p=z(),v=p.find(R=>R.value.toLowerCase()===l.toLowerCase());if(v)return v;if(u){let R=An(l);if(R)return p.find(H=>H.group==="tier"&&H.value===R)||null}return null},L=l=>l?b(l)!==null:i,P=()=>{t.onChange?.(r,{isCustom:h||!!r&&!L(r),saveCustom:m})},W=()=>{I&&(I=!1,F="",x=-1,M&&(M.remove(),M=null),document.removeEventListener("mousedown",j,!0),document.removeEventListener("keydown",X,!0),window.removeEventListener("resize",Z),Qn===W&&(Qn=null),U())},j=l=>{let p=l.target;p&&(e.contains(p)||M?.contains(p)||W())},X=l=>{I&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),W())},Z=()=>{if(!M)return;let l=e.querySelector(".ms-trigger");if(!l)return;let p=l.getBoundingClientRect(),v=Math.max(p.width,280),R=Math.min(v,window.innerWidth-20),H=Math.max(10,Math.min(p.left,window.innerWidth-R-10)),y=window.innerHeight-p.bottom-12,D=p.top-12,B=y<220&&D>y,V=Math.max(160,Math.min(340,B?D:y));M.style.width=`${R}px`,M.style.left=`${H}px`,B?(M.style.top="auto",M.style.bottom=`${window.innerHeight-p.top+4}px`):(M.style.bottom="auto",M.style.top=`${p.bottom+4}px`);let ee=M.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,V-92)}px`)},w=(l,p=!1)=>{r=l,h=p,p||(m=!1),W(),U(),P(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},A=async()=>{let l=$();if(!(!l||g)){g=!0,U(),I&&q();try{let p=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||l]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||l,p.models||[]),T(`已刷新 ${l} 模型列表（${(p.models||[]).length} 个）`)}catch(p){T(`刷新模型失败：${p.message}`)}finally{g=!1,U(),I&&q()}}},E=()=>{let l=F.trim().toLowerCase(),p=[];i&&(!l||o.toLowerCase().includes(l)||"默认".includes(l)||"留空".includes(l))&&p.push({type:"empty"});for(let v of z())(!l||v.displayName.toLowerCase().includes(l)||v.value.toLowerCase().includes(l)||v.description.toLowerCase().includes(l)||v.sourceLabel.toLowerCase().includes(l))&&p.push({type:"entry",entry:v});return p},q=()=>{if(!M)return;let l=M.querySelector(".ms-list");if(!l)return;let p=E();if(p.length===0){l.innerHTML=`<div class="ms-empty">未找到匹配「${s(F)}」的模型${f?"，可在下方手动输入自定义 ID":""}</div>`;return}let v={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},R=[],H=0,y=null;for(let D of p){if(D.type==="empty"){let Q=!h&&r==="",ae=H===x;R.push(`
          <button type="button" class="ms-option${Q?" is-selected":""}${ae?" is-highlighted":""}" data-ms-idx="${H}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(o)}</span>
            </div>
            ${Q?'<span class="ms-check">✓</span>':""}
          </button>
        `),H++;continue}let{entry:B}=D;B.group!==y&&(y=B.group,R.push(`<div class="ms-group-label">${s(v[B.group])}</div>`));let V=!h&&r.toLowerCase()===B.value.toLowerCase(),ee=H===x,O=B.tierKey?`<span class="ms-tier-tag tier-badge-${B.tierKey}">${s(B.tierKey.toUpperCase())}</span>`:"";R.push(`
        <button type="button" class="ms-option${V?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${H}" data-ms-val="${s(B.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${O}
              <span class="ms-option-name">${s(B.displayName)}</span>
              ${B.subtitle?`<span class="ms-option-id mono">${s(B.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(B.sourceLabel)}</span>
            </div>
            ${B.description?`<div class="ms-option-desc">${s(B.description)}</div>`:""}
          </div>
          ${V?'<span class="ms-check">✓</span>':""}
        </button>
      `),H++}l.innerHTML=R.join(""),l.querySelectorAll("[data-ms-val]").forEach(D=>{D.onclick=()=>{w(D.dataset.msVal??"",!1)}})},C=()=>{if(I){W();return}Qn&&Qn!==W&&Qn(),Qn=W,I=!0,F="",x=-1;let l=S(),p=!!l?.capabilities?.supportsDynamicModelSync,v=$();M=document.createElement("div"),M.className="ms-dropdown",M.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(l?.displayName||v||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(l?.displayName||v)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${f?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(M),q(),Z(),U();let R=M.querySelector(".ms-search-input");R.oninput=()=>{F=R.value,x=0,q()},R.onkeydown=D=>{let B=E();if(D.key==="ArrowDown")D.preventDefault(),B.length>0&&(x=(x+1)%B.length,q(),M?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(D.key==="ArrowUp")D.preventDefault(),B.length>0&&(x=x<=0?B.length-1:x-1,q(),M?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(D.key==="Enter"){D.preventDefault();let V=B[x>=0?x:0];V?w(V.type==="empty"?"":V.entry.value,!1):f&&F.trim()&&w(F.trim(),!0)}};let H=M.querySelector(".ms-dropdown-refresh");H&&(H.onclick=()=>{A()});let y=M.querySelector(".ms-custom-trigger");y&&(y.onclick=()=>{let D=F.trim()||r;w(D,!0)}),window.setTimeout(()=>R.focus(),0),document.addEventListener("mousedown",j,!0),document.addEventListener("keydown",X,!0),window.addEventListener("resize",Z)},U=()=>{let p=!!S()?.capabilities?.supportsDynamicModelSync,v=b(r),R="";h?R=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(r||"手动输入中...")}</span></span>`:r?v?R=`
        <span class="ms-trigger-text">
          ${v.tierKey?`<span class="ms-tier-tag tier-badge-${v.tierKey}">${s(v.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(v.displayName)}</span>
          ${v.subtitle?`<span class="ms-trigger-id mono">${s(v.subtitle)}</span>`:""}
        </span>
      `:R=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(r)}</span><span class="ms-option-source">自定义</span></span>`:R=`<span class="ms-trigger-text ms-trigger-placeholder">${s(i?o:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${I?" is-open":""}" aria-expanded="${I?"true":"false"}">
          ${R}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${g?"disabled":""}>${ye("refresh",13)}</button>`:""}
      </div>
      ${f&&h?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(r)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${d?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${m?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let H=e.querySelector(".ms-trigger");H.onclick=()=>C();let y=e.querySelector(".ms-refresh-btn");y&&(y.onclick=()=>{A()});let D=e.querySelector(".ms-custom-input");D&&(D.oninput=()=>{r=D.value.trim(),P()});let B=e.querySelector(".ms-save-custom-cb");B&&(B.onchange=()=>{m=B.checked,P()});let V=e.querySelector(".ms-back-picker-btn");V&&(V.onclick=()=>{h=!1,m=!1,U(),C()})};return U(),{getValue:()=>r.trim(),isCustomValue:()=>h||!!r.trim()&&!L(r.trim()),shouldSaveCustom:()=>h&&m,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(u=l.includeTierOptions),l.allowEmpty!==void 0&&(i=l.allowEmpty),l.value!==void 0&&(r=l.value,h=!1,m=!1),U(),I&&q()},destroy(){W(),e.innerHTML=""}}}function vo(e,t,n){let a=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),u=document.getElementById("batchEditForm"),f=document.getElementById("bePriority"),d=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),h=document.getElementById("beWorkflowWrap"),m=document.getElementById("beWorkflowId"),g=document.getElementById("beWorkflowMeta"),I=document.getElementById("beClearWorkflow"),F=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),M=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),S=document.getElementById("beParentTask"),N=document.getElementById("beModelMode"),z=document.getElementById("beTierShortcutHost"),b=document.getElementById("beModelCustomWrap"),L=document.getElementById("beAdapter"),P=document.getElementById("beModelSelectorHost"),W=document.getElementById("beModelHint"),j=document.getElementById("beTagMode"),X=document.getElementById("beTagPickerWrap"),Z=document.getElementById("beTagPicker"),w=document.getElementById("bePublishDraftsWrap"),A=document.getElementById("bePublishDrafts"),E=document.getElementById("bePublishDraftsLabel"),q=document.getElementById("beChangeSummary"),C=document.getElementById("submitBatchEditBtn"),U=null,l=[],p="keep",v=null,R=new Set,H=null,y=[],D=[],B=0,V=()=>{let ie=O();return ie.length>0&&ie.every(oe=>!!oe.workflowRunId)},ee=async ie=>{try{let ce=O().some(De=>De.executionMode==="Workflow"||!!De.workflowId),me=c.value==="Workflow"||c.value===""&&ce;h.classList.toggle("hidden",!me);let Se=V();if(c.disabled=Se,m.disabled=Se||I.checked,I.disabled=Se||c.value==="Workflow",c.value==="Workflow"&&(I.checked=!1),!me){g.textContent="",F.classList.add("hidden"),F.innerHTML="";return}let xe=++B,Ie=ie!==void 0?ie||"":m.value;try{y=await mn(e,U?.activeRepositoryId)}catch{y=[]}if(xe!==B)return;m.innerHTML=pn(y,Ie,"— 保持各工单原样 —"),m.value=Ie;let he=y.find(De=>De.canonicalRef===Ie);if(g.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Ie||I.checked){D=[],F.classList.add("hidden"),F.innerHTML="";return}F.classList.remove("hidden"),F.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{D=await fn(e,Ie)}catch{D=[]}if(xe!==B)return;F.innerHTML=Tn(D,{},Se,"be"),ge()}catch{}},O=()=>l.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),Q=(ie,oe)=>{let ce=ie?.closest(".field");ce&&ce.classList.toggle("is-batch-modified",oe)},ae=()=>{if(N.value=p,b.classList.toggle("hidden",p!=="custom"),Q(N,p!=="keep"),U){let oe=$t(U),ce=U.config?.defaultModel||"pro";p==="keep"?W.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?W.textContent=`将重置为跟随默认配置（当前：${oe} / ${ce}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&v?W.textContent=`将绑定至用户级 ${v.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:W.textContent="将统一设为下方指定的具体运行环境与模型。"}En(z,U,{adapterName:p==="custom"?L.value:"auto",model:p==="tier"?v||"":p==="custom"&&H?.getValue()||""},{onSelectTier:(oe,ce)=>{p="tier",v=oe,ce.isConfigured||T(`${oe.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ae(),ge()},onOpenTierConfig:n?()=>n():void 0});let ie=z.querySelector(".tier-shortcut-bar");if(ie){let oe=document.createElement("button");oe.type="button",oe.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,oe.textContent=p==="keep"?"✓ 保持原样":"保持原样",oe.onclick=()=>{p="keep",v=null,ae(),ge()},ie.prepend(oe);let ce=document.createElement("button");ce.type="button",ce.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ce.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ce.onclick=()=>{p="default",v=null,ae(),ge()},ie.appendChild(ce)}},K=(ie,oe)=>{if(!U)return;let ce=U.modelsByAdapter?.[ie]||[],me=oe||ce[0]?.modelId||"";H?H.setState({boardState:U,adapterName:ie,value:me}):H=Ot(P,{transport:e,boardState:U,adapterName:ie,value:me,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ge()}})},le=()=>{let ie=j.value;if(X.classList.toggle("hidden",!ie),Q(j,!!ie),!ie||!U)return;let oe=on(U.snapshot?.tags||[]);if(oe.length===0){Z.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}Z.innerHTML=oe.map(({tag:ce,depth:me})=>{let Se=R.has(ce.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${me*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${Se} />
          <span class="color-dot" style="background:${s(ce.color)};"></span>
          <span>${s(ce.name)}</span>
        </label>
      `}).join(""),Z.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let me=Number(ce.value);ce.checked?R.add(me):R.delete(me),ge()}})},we=()=>{let oe={taskIds:O().map(xe=>xe.id)},ce=[],me=f.value.trim();if(me!==""&&(oe.priority=Number(me),ce.push(`优先级 → P${me}`)),Q(f,me!==""),c.value){oe.executionMode=c.value;let xe=c.value==="PlanOnly"?"仅制定方案":c.value==="Workflow"?"工作流编排":"自动开发";ce.push(`执行模式 → ${xe}`)}if(Q(c,!!c.value),I.checked&&!I.disabled)oe.clearWorkflowId=!0,oe.clearWorkflowInputs=!0,ce.push("清空工作流绑定");else if(m.value&&!h.classList.contains("hidden")&&(oe.workflowId=m.value,ce.push(`工作流 → ${m.value}`),!V())){let xe=Mn(_t(F));xe&&(oe.workflowInputs=xe,ce.push(`工作流参数 (${Object.keys(xe).length} 项)`))}if(Q(m,!!(m.value||I.checked)),x.value&&(oe.autoMerge=x.value==="true",ce.push(`交付方式 → ${oe.autoMerge?"验证合入主干":"仅保留分支"}`)),Q(x,!!x.value),M.value&&(oe.requireWalkthrough=M.value==="true",ce.push(`Walkthrough → ${oe.requireWalkthrough?"必须提交":"不强制"}`)),Q(M,!!M.value),p==="default")oe.useDefaultModel=!0,ce.push("模型 → 跟随默认");else if(p==="tier"&&v)oe.adapterName="auto",oe.model=v,ce.push(`模型 → ${v.toUpperCase()} 档位`);else if(p==="custom"){let xe=H?.getValue()?.trim()||"";L.value&&xe&&(oe.adapterName=L.value,oe.model=xe,ce.push(`模型 → ${L.value} / ${xe}`))}$.value&&(oe.verifyPreset=$.value,ce.push(`验证预设 → ${$.value}`)),Q($,!!$.value),S.value==="__clear__"?(oe.clearParentTaskId=!0,ce.push("所属父工单 → 设为顶层")):S.value&&(oe.parentTaskId=Number(S.value),ce.push(`所属父工单 → #${S.value}`)),Q(S,!!S.value);let Se=j.value;return Se==="replace"?(oe.tagIds=[...R],ce.push(`标签覆盖 (${R.size} 项)`)):Se==="add"&&R.size>0?(oe.addTagIds=[...R],ce.push(`追加标签 (+${R.size})`)):Se==="remove"&&R.size>0&&(oe.removeTagIds=[...R],ce.push(`移除标签 (-${R.size})`)),A.checked&&!w.classList.contains("hidden")&&(oe.publishDrafts=!0,ce.push("同时发布草稿工单")),{payload:oe,labels:ce}},ge=()=>{let ie=O(),{labels:oe}=we();if(ie.length===0){q.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",C.disabled=!0;return}if(oe.length===0){q.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,C.disabled=!0;return}q.textContent=`将更新 ${ie.length} 条工单的 ${oe.length} 项改动：${oe.join(" · ")}（其余字段维持各工单原样）。`,C.disabled=!1};f.oninput=ge,c.onchange=()=>{ee(),ge()},m.onchange=()=>{ee(m.value),ge()},I.onchange=()=>{ee(),ge()},F.oninput=ge,x.onchange=ge,M.onchange=ge,$.onchange=ge,S.onchange=ge,A.onchange=ge,N.onchange=()=>{let ie=N.value;if(p=ie,ie==="tier"&&!v?v="pro":ie!=="tier"&&(v=null),ie==="custom"&&U){let oe=L.value||$t(U),ce=U.modelsByAdapter?.[oe]||[];K(oe,H?.getValue()||ce[0]?.modelId||U.config?.defaultModel||"pro")}ae(),ge()},L.onchange=()=>{let ie=L.value,oe=H?.getValue()||"",ce=U?.modelsByAdapter?.[ie]||[],me=ce.some(Se=>Se.modelId.toLowerCase()===oe.toLowerCase());K(ie,me?oe:ce[0]?.modelId||oe),ge()},j.onchange=()=>{le(),ge()};let ne=(ie,oe)=>{U=ie,l=[...oe],p="keep",v=null,R=new Set;let ce=O(),me=l.length-ce.length,Se=ce.filter(Re=>Re.status==="Draft").length,xe=ce.filter(Re=>!!Re.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${l.length} 条）`;let Ie=l.slice(0,12).map(Re=>`#${Re.id}`).join("、");i.textContent=`${Ie}${l.length>12?` 等共 ${l.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];me>0&&he.push(`包含 ${me} 条已终结工单，提交时将自动跳过，仅更新其余 ${ce.length} 条未终结工单。`),xe>0&&he.push(`其中 ${xe} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(o.textContent=`提示：${he.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),u.reset(),f.value="";let De=[...new Set(ce.map(Re=>Re.priority))];De.length===1?d.textContent=`当前一致：P${De[0]}（留空保持原样）`:De.length>1?d.textContent=`当前混合：P${Math.min(...De)} ~ P${Math.max(...De)}（留空保持各自原样）`:d.textContent="留空保持各工单原样",c.value="",m.innerHTML='<option value="">— 保持各工单原样 —</option>',m.value="",I.checked=!1,D=[],x.value="",M.value="",L.innerHTML=(ie.adapters||[]).map(Re=>`<option value="${s(Re.name)}">${s(Re.displayName||Re.name)} (${Re.isAvailable?"就绪":"未连"})</option>`).join(""),L.value=$t(ie);let Pe=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Pe.map(Re=>`<option value="${s(Re)}">${Re==="default"?"默认验证":Re==="skip"?"跳过验证":s(Re)}</option>`)].join(""),$.value="";let Ke=new Set(l.map(Re=>Re.id)),it=(ie.snapshot?.tasks||[]).filter(Re=>!Re.isArchived&&!Ke.has(Re.id)&&Re.status!=="Cancelled");S.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...it.map(Re=>`<option value="${Re.id}">#${Re.id} [${s(Mt[Re.status]||Re.status)}] ${s(Re.title)}</option>`)].join(""),S.value="",j.value="",X.classList.add("hidden"),Se>0?(w.classList.remove("hidden"),A.checked=!1,E.textContent=`同时发布其中 ${Se} 条草稿工单进入调度`):(w.classList.add("hidden"),A.checked=!1),ae(),ee(""),ge(),Ve("batchEditModal")},pe=()=>{H?.destroy(),H=null,l=[],He("batchEditModal")};return Je({id:"batchEditModal",onClose:pe}),document.getElementById("closeBatchEditModalBtn").onclick=pe,document.getElementById("cancelBatchEditBtn").onclick=pe,u.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:oe,labels:ce}=we();if(oe.taskIds.length===0){T("没有可编辑的未终结工单");return}if(ce.length===0){T("请至少修改一个字段后再保存");return}if(p==="custom"){let Se=!!H?.isCustomValue(),xe=!!H?.shouldSaveCustom();Se&&xe&&oe.adapterName&&oe.model&&await e.saveModel(oe.adapterName,oe.model,oe.model,"批量编辑时保存的自定义模型")}C.disabled=!0,C.textContent="正在应用...";let me=await e.batchUpdateTasks(oe);if(me.failedTasks&&me.failedTasks.length>0){let Se=me.failedTasks[0];T(`${me.message}（例如 #${Se.taskId}：${Se.error}）`)}else T(me.message||`已批量更新 ${me.updatedCount} 条工单`);pe(),await t(me.updatedCount>0)}catch(oe){T(`批量修改失败：${oe.message}`)}finally{C.disabled=!1,C.textContent="应用批量修改"}})()}),{open:ne,refresh:ie=>{U=ie,a.classList.contains("hidden")||(H?.setState({boardState:ie}),ae())},close:pe}}function yo(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function bo(e,t){if(e.length<=1)return{nodes:e.map(L=>({task:L,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(L.dependencyIds||[]).filter(P=>P!==L.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(L=>L.id)),a=new Map(e.map(L=>[L.id,L])),r=new Map,i=new Map,o=new Map,u=new Map,f=new Map;for(let L of e)r.set(L.id,[]),i.set(L.id,[]),o.set(L.id,[]),u.set(L.id,0),f.set(L.id,[]);let d=new Map,c=(L,P)=>{let W=d.get(L);if(W)return W;if(P.has(L))return new Set;P.add(L);let j=new Set,X=t?.get(L);if(X)for(let Z of X.dependencyIds||[])if(n.has(Z))j.add(Z);else for(let w of c(Z,P))j.add(w);return P.delete(L),d.set(L,j),j},h=!1;for(let L of e){let P=new Set,W=r.get(L.id),j=i.get(L.id),X=o.get(L.id);for(let Z of L.dependencyIds||[])if(Z!==L.id){if(n.has(Z))W.includes(Z)||W.push(Z),P.add(Z);else if(X.includes(Z)||X.push(Z),t){let w=c(Z,new Set);for(let A of w)A!==L.id&&!W.includes(A)&&!j.includes(A)&&(j.push(A),P.add(A))}}for(let Z of P)h=!0,f.get(Z).push(L.id),u.set(L.id,(u.get(L.id)||0)+1)}let m=new Map,g=[];for(let L of e)m.set(L.id,0),(u.get(L.id)||0)===0&&g.push(L);let I=()=>{g.sort((L,P)=>(m.get(L.id)||0)-(m.get(P.id)||0)||yo(L,P))};I();let F=[];for(;g.length>0;){let L=g.shift();F.push(L.id);let P=m.get(L.id)||0,W=!1;for(let j of f.get(L.id)||[]){let X=Math.max(m.get(j)||0,P+1);m.set(j,X);let Z=(u.get(j)||0)-1;u.set(j,Z),Z===0&&(g.push(a.get(j)),W=!0)}W&&I()}let x=new Set(F),M=F.reduce((L,P)=>Math.max(L,m.get(P)||0),0),$=e.filter(L=>!x.has(L.id)),S=$.length>0;S&&$.sort((L,P)=>(u.get(L.id)||0)-(u.get(P.id)||0)||yo(L,P));let N=[];for(let L of F)N.push({task:a.get(L),waveIndex:m.get(L)||0,inSiblingDeps:r.get(L)||[],indirectSiblingDeps:i.get(L)||[],externalDeps:o.get(L)||[],inCycle:!1});let z=F.length>0?M+1:0;for(let L of $)N.push({task:L,waveIndex:z,inSiblingDeps:r.get(L.id)||[],indirectSiblingDeps:i.get(L.id)||[],externalDeps:o.get(L.id)||[],inCycle:!0});let b=N.length>0?Math.max(...N.map(L=>L.waveIndex))+1:0;return{nodes:N,waveCount:b,hasInternalDeps:h,hasCycle:S}}function wo(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=a.startsWith("/")?a.slice(1).split("/"):[...r,...a.split("/")],o=[];for(let u of i)if(!(!u||u===".")){if(u===".."){if(o.length===0)return null;o.pop();continue}o.push(u)}return o.length>0?o.join("/"):null}function ko(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Rn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(i,o)=>{let u=n.length;return n.push(`<code>${s(o)}</code>`),`\0CODE${u}\0`}),r=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,u,f)=>{let d=r.length,c=wo(t,u),h=s(o||""),m=f?` title="${s(f)}"`:"";return c?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(c)}" alt="${h}"${m} loading="lazy" />${h?`<span class="md-img-caption">${h}</span>`:""}</span>`):ko(u)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${s(u)}" alt="${h}"${m} loading="lazy" />${h?`<span class="md-img-caption">${h}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${h||s(u)}]</span>`),`\0MEDIA${d}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,u,f)=>{let d=r.length,c=s(o),h=f?` title="${s(f)}"`:"",m=wo(t,u);return m?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(m)}"${h}>${c}</a>`):ko(u)?r.push(`<a href="${s(u)}" target="_blank" rel="noopener noreferrer"${h}>${c}</a>`):u.startsWith("#")?r.push(`<a href="${s(u)}"${h}>${c}</a>`):r.push(`<span class="md-file-ref"${h}>${c} <span class="text-faint mono">(${s(u)})</span></span>`),`\0MEDIA${d}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),a}function Ra(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function $o(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Ra(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Xn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<a.length;){let o=a[i];if(!o.trim()){i++;continue}let u=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(u){let c=u[1],h=u[2]||"",m=[];for(i++;i<a.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(a[i]);)m.push(a[i]),i++;i<a.length&&i++;let g=h?`<div class="md-code-head"><span>${s(h)}</span></div>`:"";r.push(`<div class="md-code-block">${g}<pre><code>${s(m.join(`
`))}</code></pre></div>`);continue}let f=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(f){let c=f[1].length;r.push(`<h${c}>${Rn(f[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let c=[];for(;i<a.length&&/^\s*>\s?/.test(a[i]);)c.push(a[i].replace(/^\s*>\s?/,"")),i++;let h=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(h){let m=h[1].toUpperCase(),g={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},I=[h[2],...c.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${m.toLowerCase()}"><div class="md-alert-title">${g[m]||m}</div><div class="md-alert-body">${Xn(I,t)}</div></div>`)}else r.push(`<blockquote>${Xn(c.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<a.length&&$o(a[i+1])){let c=Ra(o);i+=2;let h=[];for(;i<a.length&&a[i].trim()&&a[i].includes("|");)h.push(Ra(a[i])),i++;let m=c.map(I=>`<th>${Rn(I,n)}</th>`).join(""),g=h.map(I=>`<tr>${c.map((F,x)=>`<td>${Rn(I[x]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${m}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let c=[];for(;i<a.length&&/^\s*[-*+]\s+/.test(a[i]);){let h=a[i].replace(/^\s*[-*+]\s+/,""),m=h.match(/^\[( |x|X)\]\s+(.*)$/);if(m){let g=m[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${Rn(m[2],n)}</span></li>`)}else c.push(`<li>${Rn(h,n)}</li>`);i++}r.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let c=[];for(;i<a.length&&/^\s*\d+\.\s+/.test(a[i]);){let h=a[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${Rn(h,n)}</li>`),i++}r.push(`<ol>${c.join("")}</ol>`);continue}let d=[];for(;i<a.length&&a[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[i])&&!/^#{1,6}\s+/.test(a[i])&&!/^\s*>\s?/.test(a[i])&&!/^\s*[-*+]\s+/.test(a[i])&&!/^\s*\d+\.\s+/.test(a[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[i])&&!(a[i].includes("|")&&i+1<a.length&&$o(a[i+1]));)d.push(a[i]),i++;r.push(`<p>${d.map(c=>Rn(c,n)).join("<br/>")}</p>`)}return r.join(`
`)}var Lr=25*1024*1024;function ys(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function To(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function So(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=Ar(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${a}${r}`,{type:e.type||"application/octet-stream"})}function Ar(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Zn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let r=a.getAsFile();r&&r.size>0&&t.push(So(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(So(a))}return t}function Rr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function bs(e,t,n){let a=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){T(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){T(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>Lr){T(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let u=await t.uploadAttachment(o,{taskId:n?.taskId});a.push(u),i++}return a}function Ha(e,t,n){if(!e||e.length===0)return"";let a=e.filter(d=>d.isImage),r=e.filter(d=>!d.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",u=a.length>0?`
      <div class="att-image-grid ${o}">
        ${a.map(d=>{let c=t.getCachedAttachmentPreviewUrl(d),h=c?`src="${s(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(d.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(d.id)}" title="点击放大预览 ${s(d.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(d.id)}" ${h} alt="${s(d.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(d.fileName)} (${ys(d.sizeBytes)})">${s(d.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(d.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(d.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(d.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",f=r.length>0?`
      <div class="att-file-list">
        ${r.map(d=>`
          <div class="att-file-row" data-att-id="${s(d.id)}">
            <span class="att-file-icon">${To(d)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(d.fileName)}">${s(d.fileName)}</span>
              <span class="att-size">${ys(d.sizeBytes)} · ${s(d.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(d.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(d.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(d.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${u}${f}</div>`}function Gs(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${To(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ys(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${r}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ys(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Hr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=a.get(i);if(!o||!o.isImage)return;let u=n.getCachedAttachmentPreviewUrl(o);if(u){r.getAttribute("src")!==u&&(r.src=u),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(f=>{r.src=f,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let f=r.parentElement?.querySelector(".att-img-loading");f&&(f.textContent="预览失败")}))})}function es(e,t,n,a){let r=new Map(t.map(i=>[i.id,i]));Hr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attPreview||"");u&&(u.isImage?ws(u,n):n.downloadAttachment(u).catch(f=>T(`下载失败：${f.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attCopyPath||"");u&&gt(u.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attDownload||"");u&&n.downloadAttachment(u).catch(f=>T(`下载失败：${f.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attDelete||"");u&&Promise.resolve(a.onDelete(u)).catch(f=>T(`删除失败：${f.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attRemovePending||"");u&&Promise.resolve(a.onRemovePending(u)).catch(f=>T(`移除失败：${f.message}`))}})}var xo=!1;function ws(e,t,n){let a=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),u=document.getElementById("lightboxCopyPathBtn"),f=document.getElementById("lightboxDownloadBtn"),d=document.getElementById("closeLightboxBtn");if(!a||!r||!i||!o)return;i.textContent=`${e.fileName} (${ys(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?r.src=c:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{r.src=m}).catch(m=>{T(`加载图片预览失败：${m.message}`)}));let h=()=>{He("imageLightbox")};xo||(xo=!0,Je({id:"imageLightbox",onClose:h})),d&&(d.onclick=h),u&&(u.onclick=()=>gt(e.storagePath,"已复制图片本地路径")),f&&(f.onclick=()=>{t.downloadAttachment(e).catch(m=>T(`下载失败：${m.message}`))}),Ve("imageLightbox")}function In(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let r=Rr(a.dataTransfer);r.length>0&&t(r)}}function Js(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,r=0;for(let u of e)u.status==="Done"?t++:u.status==="Cancelled"?n++:u.status==="Failed"?a++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:a,completionPercent:o}}function Qs(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let u=o.join(" · "),f=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",d=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(u)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(d)} (${n}%)</span>
        ${f}
      </span>
    `;if(t==="detail"){let c=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&c.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&c.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&c.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(u)}">
        <div class="subtask-progress-head">
          <span>${c.join(" · ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(u)}">
      <div class="subtask-progress-head">
        <span>子单 ${s(d)} ${f}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Mo(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Eo(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Io(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Bo(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/n*100,i=1/n*100,u=t.find(d=>d.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&u>0&&e.currentStepStartedAtUtc){let d=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,d/u));return{pct:Math.min(97,Math.max(5,Math.round(r+i*c))),basePct:r,spanPct:i,currentStepEstMs:u}}let f=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:r,spanPct:i,currentStepEstMs:u}}function ks(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return ft(Math.max(0,(a-n)/1e3))}function Dr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${ut(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ut(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(r)}${s(i)}</span>`}).join("")}
    </div>
  `}function Ys(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(c,h)=>`<span class="merge-stage-seg ${h+1<r?"is-done":h+1===r?"is-active":""}"></span>`).join(""),o=ks(e.startedAtUtc),u=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",d=n&&n.status==="Running"?$s(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(u)}">${s(o)}${s(u)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${f}
      </div>
      ${d}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ut(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function $s(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Io(e);if(e.status==="Running"){let i=Bo(e),o=e.totalStepCount||e.plannedSteps?.length||0,u=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),f=o>0?`${u}/${o}`:"执行中",c=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,h=e.startedAtUtc||"",m=e.estimatedTotalMs||0,g=ks(h),I=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"",F=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${r} ${f}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${s(r)} · <strong>${s(c)}</strong> (${s(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(h)}"
            data-live-est-ms="${m>0?m:""}">${s(g)}${s(I)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${F}"
            style="width:${i.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||h)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Dr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ut(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${r}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(r)}排队 <strong>${s(i)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",o=ks(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${s(r)}通过${s(i)}</span>
          <span class="test-progress-meta">${o?s(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"托管测试失败")}">
        <div class="test-progress-head">
          <span>✕ ${s(r)}失败</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Po(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(u,f)=>`<span class="merge-stage-seg ${f+1<a?"is-done":f+1===a?"is-active":""}"></span>`).join(""),i=ks(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${a}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(o)}">${s(i)}${s(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${s(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">⚡ 复用测试 ${s(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
          ${e.detailNote?`<div class="text-muted">${s(e.detailNote)}</div>`:""}
        </div>
      </div>
    `}return`
    <div class="section">
      <div class="section-head">
        <h3>🔀 合并排队状态</h3>
        <span class="test-progress-meta">第 ${t.queuePosition} 位</span>
      </div>
      <div class="test-progress-box test-progress-detail is-queued">
        <div class="test-progress-head">
          <span>${t.blockedByMergeLock?"🔒 等待合并独占冲突单解锁后放行":"排队等待串行合入主干"}</span>
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ut(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Co(e){if(!e)return"";let t=Io(e),n=Bo(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=ks(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",u=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,d=f?`
      <div class="test-step-list">
        ${f.map(h=>{let m=h.status==="Succeeded"?"is-pass":h.status==="Running"?"is-run":h.status==="Failed"?"is-fail":"is-pending",g=h.status==="Succeeded"?"✓":h.status==="Running"?"⟳":h.status==="Failed"?"✕":"○",I="";if(h.actualDurationMs)I=`${(h.actualDurationMs/1e3).toFixed(1)}s${h.exitCode!==null&&h.exitCode!==void 0&&h.exitCode!==0?` · exit=${h.exitCode}`:""}`;else if(h.status==="Running"){let F=h.estimatedDurationMs?` / 预计 ~${ut(h.estimatedDurationMs)}`:"";I=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(F)}">进行中${s(F)}</span>`}else h.estimatedDurationMs?I=`预计 ~${ut(h.estimatedDurationMs)}`:I=h.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${m}" title="${s(h.command)}">
              <span>${g} [${h.index}] <strong>${s(h.shortLabel)}</strong> <span class="text-faint mono">${s(h.command)}</span></span>
              <span class="test-progress-meta">${I}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((h,m)=>`
            <div class="test-step-item ${h.succeeded?"is-pass":"is-fail"}">
              <span>${h.succeeded?"✓":"✕"} [${m+1}] ${s(h.command)}</span>
              <span class="test-progress-meta">exit=${h.exitCode} · ${(h.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ut(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ut(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(o)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${i?` · ${s(i)}`:""}${s(c)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${s(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${s(e.filter)}</code>`:""}${a>0?` · 步骤 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${u}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(e.logFilePath)}">日志：${s(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${s(e.runId)}">📋 查看测试日志</button>
          </div>
        `:""}
        ${d}
      </div>
    </div>
  `}function Jt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function ts(e){return e==="$escalate"||e==="$fail"}function Xs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Lo(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ao(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Ro(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],r=new Set(a.map($=>$.id)),i=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),o=new Map,u=new Map;for(let $ of t){if(!$.stepId)continue;let S=$.stepId.split("/")[0];$.isWarning?u.set(S,(u.get(S)||0)+1):o.set(S,(o.get(S)||0)+1)}let f=[],d=[],c=0,h=($,S,N,z,b,L,P,W=!1)=>{let j=(N||"").trim();if(!j)return;if(ts(j)){$.escapeBadges.push({label:z==="onMaxIterations"?`超限→${j}`:`${Xs(z,b,P)||z}→${j}`,target:j,kind:j==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(j)&&!r.has(j)){$.escapeBadges.push({label:`出口:${j}`,target:j,kind:"max_iter"});return}if(z==="onMaxIterations"){$.escapeBadges.push({label:`超限→${j}`,target:j,kind:"max_iter"});return}if(!r.has(j))return;let{isHappy:X,isFail:Z}=Lo(z,L);d.push({id:`e_${c++}_${S}_${j}`,from:S,to:j,kind:z,label:Xs(z,b,P),branchName:b||null,exitName:P||null,isHappy:X,isFail:Z,isLoopEdge:!1,maxIterations:$.maxIterations,startsNewRound:W})};for(let $ of a){let S=Jt($.kind),N=($.mode||"").trim().toLowerCase(),z=S==="parallel"?($.parallelBranches||[]).map(L=>({id:L.id,compiledId:`${$.id}/${L.id}`,title:L.title||null,model:L.model||e.defaults?.model||null,adapter:L.adapter||e.defaults?.adapter||null,when:L.when||null})):void 0,b={id:$.id,label:$.title?.trim()||$.id,kind:S,isEntry:$.id===e.entry,isTerminal:S==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:Ao($),verifyMode:S==="verify"?$.verifyMode||N||"test_queue":null,deliverMode:S==="deliver"?$.deliverMode||N||"auto":null,publishMode:S==="publish"?$.publishMode||N||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,joinMode:S==="parallel"?$.joinMode||"all":null,parallelBranches:z,parallelBranchIds:z?.map(L=>L.compiledId),checkpoint:$.checkpoint&&$.checkpoint.toLowerCase()!=="none"?$.checkpoint:null,includeDiff:$.includeDiff&&$.includeDiff.toLowerCase()!=="none"?$.includeDiff:null,resourceLock:$.resourceLock?.trim()||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:o.get($.id)||0,warningCount:u.get($.id)||0};if($.onMaxIterations&&h(b,$.id,$.onMaxIterations,"onMaxIterations"),S==="agent"||S==="parallel")h(b,$.id,$.next,"next");else if(S==="approval")h(b,$.id,$.onApprove,"onApprove"),h(b,$.id,$.onReject,"onReject");else if(S==="verify"||S==="publish")h(b,$.id,$.onPass,"onPass"),h(b,$.id,$.onFail,"onFail");else if(S==="decision")for(let L of $.branches||[])h(b,$.id,L.target,"decisionBranch",L.name,L.role,null,!!L.startsNewRound);else if(S==="deliver")h(b,$.id,$.onMergeFail,"onMergeFail");else if(S==="subflow"){for(let[L,P]of Object.entries($.exits||{}))h(b,$.id,P,"subflowExit",null,L==="fail"?"fail":"pass",L);$.next&&Object.keys($.exits||{}).length===0&&h(b,$.id,$.next,"next")}f.push(b)}let m=new Map;for(let $ of d){let S=m.get($.from)||[];S.push($),m.set($.from,S)}for(let $ of m.values())$.sort((S,N)=>S.isHappy===N.isHappy?0:S.isHappy?-1:1);let g=new Set,I=new Set,F=[],x=new Map,M=$=>{g.add($),I.add($),F.push($);for(let S of m.get($)||[])if(I.has(S.to)){S.isLoopEdge=!0,S.isBoundedLoopEdge=!!S.maxIterations;let N=F.indexOf(S.to);if(N>=0){let z=new Set(F.slice(N));for(let b of z){let L=x.get(b)||new Set;for(let P of z)L.add(P);x.set(b,L)}}}else g.has(S.to)||M(S.to);F.pop(),I.delete($)};e.entry&&r.has(e.entry)&&M(e.entry);for(let $ of f)g.has($.id)||M($.id);return{entryId:e.entry||f[0]?.id||"",nodes:f,edges:d,subflowDomains:[],loopCycleMap:x}}function Hn(e,t,n=[]){let a=new Map;for(let m of t?.steps||[])a.set(m.id,m);let r=new Map;for(let m of e.subflowDomains||[])r.set(m.domainId,m);let i=new Map,o=new Map;for(let m of n)m.stepId&&(m.isWarning?o.set(m.stepId,(o.get(m.stepId)||0)+1):i.set(m.stepId,(i.get(m.stepId)||0)+1));let u=new Map,f=[];for(let m of e.nodes||[]){let g=a.get(m.id)||(m.localStepId?a.get(m.localStepId):void 0),I=Jt(m.kind),F=m.subflowDomainId?r.get(m.subflowDomainId):void 0,x=new Map((g?.parallelBranches||[]).map(N=>[N.id,N])),M=m.parallelBranchIds&&m.parallelBranchIds.length>0?m.parallelBranchIds:(g?.parallelBranches||[]).map(N=>`${m.id}/${N.id}`),$=I==="parallel"?M.map(N=>{let z=N.includes("/")?N.slice(N.lastIndexOf("/")+1):N,b=x.get(z);return{id:z,compiledId:N,title:b?.title||null,model:b?.model||t?.defaults?.model||null,adapter:b?.adapter||t?.defaults?.adapter||null,when:b?.when||null}}):void 0,S={id:m.id,label:m.title||m.label||m.localStepId||m.id,kind:I,isEntry:m.isEntry||m.id===e.entryStepId,isTerminal:m.isTerminal||I==="deliver",model:g?.model||t?.defaults?.model||null,workspace:m.workspace||g?.workspace||null,session:m.session||g?.session||null,skills:g?.skills||[],exitCheckCount:Ao(g),verifyMode:m.verifyMode||null,deliverMode:m.deliverMode||null,publishMode:m.publishMode||null,targetBranch:g?.targetBranch||null,when:m.when||g?.when||null,joinMode:I==="parallel"?m.joinMode||g?.joinMode||"all":null,parallelBranches:$,parallelBranchIds:I==="parallel"?M:void 0,checkpoint:m.checkpoint||(g?.checkpoint&&g.checkpoint.toLowerCase()!=="none"?g.checkpoint:null),includeDiff:m.includeDiff||(g?.includeDiff&&g.includeDiff.toLowerCase()!=="none"?g.includeDiff:null),resourceLock:m.resourceLock||g?.resourceLock||null,maxIterations:m.maxIterations??null,onMaxIterations:m.onMaxIterations||null,subflowDomainId:m.subflowDomainId||null,subflowRef:F?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(m.id)||0,warningCount:o.get(m.id)||0};f.push(S),u.set(S.id,S)}let d=[],c=0;for(let m of e.edges||[]){let g=u.get(m.fromStepId);if(!g)continue;let I=(m.kind||"").toLowerCase();if(I==="onmaxiterations"||I==="onbudgetexceeded"||ts(m.toStepId)){let M=m.toStepId,$=I==="onmaxiterations"?`超限→${M}`:I==="onbudgetexceeded"?`超预算→${M}`:`${Xs(m.kind,m.branchName,m.sourceSubflowExit)||m.kind}→${M}`;g.escapeBadges.some(S=>S.label===$)||g.escapeBadges.push({label:$,target:M,kind:M==="$escalate"?"escalate":M==="$fail"?"fail":"max_iter"});continue}if(!u.has(m.toStepId))continue;let{isHappy:F,isFail:x}=Lo(m.kind,m.decisionRole);d.push({id:`pe_${c++}_${m.fromStepId}_${m.toStepId}`,from:m.fromStepId,to:m.toStepId,kind:m.kind,label:Xs(m.kind,m.branchName,m.sourceSubflowExit),branchName:m.branchName||null,exitName:m.sourceSubflowExit||null,isHappy:F,isFail:x,isLoopEdge:!!m.isLoopEdge,isBoundedLoopEdge:!!m.isBoundedLoopEdge,maxIterations:m.maxIterations??g.maxIterations,startsNewRound:!!m.startsNewRound})}let h=new Map;for(let m of e.loopBoundaries||[]){let g=new Set(m.cycleStepIds||[m.stepId]);for(let I of g){let F=h.get(I)||new Set;for(let x of g)F.add(x);h.set(I,F)}}return{entryId:e.entryStepId||f[0]?.id||"",nodes:f,edges:d,subflowDomains:e.subflowDomains||[],loopCycleMap:h}}function Wr(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let a=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);a>0&&(t+=a*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Ho(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,u=e.nodes;if(u.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let f=e.edges.filter(B=>!B.isLoopEdge&&B.from!==B.to),d=e.edges.filter(B=>B.isLoopEdge||B.from===B.to),c=new Map,h=new Map;for(let B of u)c.set(B.id,[]),h.set(B.id,[]);for(let B of f)c.get(B.from)?.push(B),h.get(B.to)?.push(B);let m=new Map;for(let B of u)m.set(B.id,(h.get(B.id)||[]).length);let g=new Map,I=[];e.entryId&&m.get(e.entryId)===0&&(I.push(e.entryId),g.set(e.entryId,0));for(let B of u)B.id!==e.entryId&&(m.get(B.id)||0)===0&&(I.push(B.id),g.set(B.id,0));if(I.length===0){let B=e.entryId||u[0].id;I.push(B),g.set(B,0)}let F=new Set,x=0;for(;x<I.length;){let B=I[x++];if(F.has(B))continue;F.add(B);let V=g.get(B)??0;for(let ee of c.get(B)||[]){let O=g.get(ee.to)??-1;V+1>O&&g.set(ee.to,V+1);let Q=(m.get(ee.to)||1)-1;m.set(ee.to,Q),Q<=0&&!F.has(ee.to)&&I.push(ee.to)}}for(let B of u)if(!g.has(B.id)){let V=(h.get(B.id)||[]).map(ee=>g.get(ee.from)).filter(ee=>ee!==void 0);g.set(B.id,V.length>0?Math.max(...V)+1:0)}let M=new Set,$=e.entryId||u[0].id;for(;$&&!M.has($);){M.add($);let B=c.get($)||[];$=(B.find(ee=>ee.isHappy)||B[0])?.to}let S=Math.max(0,...g.values()),N=Array.from({length:S+1},()=>[]);for(let B of u)N[g.get(B.id)??0].push(B);let z=new Map;for(let B=0;B<=S;B++){let V=N[B];V.sort((ee,O)=>{let Q=M.has(ee.id)?0:1,ae=M.has(O.id)?0:1;if(Q!==ae)return Q-ae;let K=we=>{let ge=(h.get(we)||[]).map(ne=>z.get(ne.from)).filter(ne=>ne!==void 0);return ge.length?ge.reduce((ne,pe)=>ne+pe,0)/ge.length:99},le=K(ee.id)-K(O.id);return Math.abs(le)>.01?le:ee.id.localeCompare(O.id)}),V.forEach((ee,O)=>z.set(ee.id,O))}let b=new Map;for(let B of u)b.set(B.id,Wr(B));let L=N.map(B=>B.reduce((V,ee)=>Math.max(V,t==="TD"?b.get(ee.id)||88:n),88)),P=[],W=t==="TD"?o:i;for(let B=0;B<=S;B++)P.push(W),W+=L[B]+a;let j=Math.max(1,...N.map(B=>B.length)),X=Array.from({length:j},()=>t==="TD"?n:96);if(t==="LR")for(let B of u){let V=z.get(B.id)||0;X[V]=Math.max(X[V],b.get(B.id)||92)}let Z=[],w=t==="TD"?i:o;for(let B=0;B<j;B++)Z.push(w),w+=X[B]+r;let A=[],E=new Map;for(let B of u){let V=g.get(B.id)??0,ee=z.get(B.id)??0,O=b.get(B.id)||88,Q=t==="TD"?Z[ee]:P[V],ae=t==="TD"?P[V]:Z[ee],K={...B,x:Q,y:ae,w:n,h:O,layer:V,lane:ee};A.push(K),E.set(K.id,K)}let q=[];for(let B of e.subflowDomains){let V=B.stepIds.map(K=>E.get(K)).filter(K=>!!K);if(V.length===0)continue;let ee=Math.min(...V.map(K=>K.x))-14,O=Math.min(...V.map(K=>K.y))-26,Q=Math.max(...V.map(K=>K.x+K.w))+14,ae=Math.max(...V.map(K=>K.y+K.h))+14;q.push({domainId:B.domainId,subflowRef:B.subflowRef,x:ee,y:O,w:Q-ee,h:ae-O})}let C=[],U=new Map;for(let B of f){let V=U.get(B.from)||[];V.push(B),U.set(B.from,V)}for(let B of f){let V=E.get(B.from),ee=E.get(B.to);if(!V||!ee)continue;let O=U.get(B.from)||[B],Q=O.indexOf(B),ae=O.length>1?(Q-(O.length-1)/2)*20:0;if(t==="TD"){let K=V.x+V.w/2+ae,le=V.y+V.h,we=ee.x+ee.w/2,ge=ee.y,ne=Math.max(28,Math.abs(ge-le)*.48),pe=`M ${K} ${le} C ${K} ${le+ne}, ${we} ${ge-ne}, ${we} ${ge}`;C.push({...B,path:pe,labelX:(K+we)/2+(Math.abs(K-we)<12?0:we>K?8:-8),labelY:(le+ge)/2})}else{let K=V.x+V.w,le=V.y+V.h/2+ae*.7,we=ee.x,ge=ee.y+ee.h/2,ne=Math.max(28,Math.abs(we-K)*.48),pe=`M ${K} ${le} C ${K+ne} ${le}, ${we-ne} ${ge}, ${we} ${ge}`;C.push({...B,path:pe,labelX:(K+we)/2,labelY:(le+ge)/2-8})}}let l=Math.max(...A.map(B=>B.x+B.w)),p=Math.max(...A.map(B=>B.y+B.h)),v=[],R=[...d].sort((B,V)=>{let ee=E.get(B.from),O=E.get(B.to),Q=E.get(V.from),ae=E.get(V.to),K=ee&&O?Math.abs(ee.layer-O.layer):0,le=Q&&ae?Math.abs(Q.layer-ae.layer):0;return K-le}),H=t==="TD"?l:p;for(let B of R){let V=E.get(B.from),ee=E.get(B.to);if(!V||!ee)continue;let O=Math.min(V.layer,ee.layer),Q=Math.max(V.layer,ee.layer),ae=0;for(;ae<v.length&&v[ae].some(([le,we])=>!(Q<le||O>we));)ae++;if(v[ae]||(v[ae]=[]),v[ae].push([O,Q]),t==="TD"){let K=l+36+ae*34;H=Math.max(H,K+34);let le=V.x+V.w,we=V.y+V.h*.62,ge=ee.x+ee.w,ne=ee.y+ee.h*.36,pe=ne<we?-1:1,G=Math.min(12,Math.abs(ne-we)/2),ie=we===ne?`M ${le} ${we} C ${K} ${we-28}, ${K} ${ne+28}, ${ge} ${ne}`:`M ${le} ${we} L ${K-G} ${we} Q ${K} ${we} ${K} ${we+pe*G} L ${K} ${ne-pe*G} Q ${K} ${ne} ${K-G} ${ne} L ${ge} ${ne}`;C.push({...B,path:ie,labelX:K,labelY:(we+ne)/2,loopTrack:ae})}else{let K=p+34+ae*30;H=Math.max(H,K+26);let le=V.x+V.w*.62,we=V.y+V.h,ge=ee.x+ee.w*.36,ne=ee.y+ee.h,pe=ge<le?-1:1,G=Math.min(12,Math.abs(ge-le)/2),ie=le===ge?`M ${le} ${we} C ${le-28} ${K}, ${ge+28} ${K}, ${ge} ${ne}`:`M ${le} ${we} L ${le} ${K-G} Q ${le} ${K} ${le+pe*G} ${K} L ${ge-pe*G} ${K} Q ${ge} ${K} ${ge} ${K-G} L ${ge} ${ne}`;C.push({...B,path:ie,labelX:(le+ge)/2,labelY:K-4,loopTrack:ae})}}let y=Math.max(360,(t==="TD"?H:l)+i+20),D=Math.max(240,(t==="TD"?p:H)+o+20);return{direction:t,width:y,height:D,nodes:A,edges:C,subflowBoxes:q,nodeMap:E,loopCycleMap:e.loopCycleMap}}var Zs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Fr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Nr(e){if(!e)return"";let t=An(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Do(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function qr(e,t){let n=t.executions.filter(S=>S.stepId===e.id),a=e.kind==="parallel"?t.executions.filter(S=>S.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),u=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?u="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(u="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(u="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(u="Running");let f="rt-pending",d="○",c="待执行";u==="Completed"||u==="Done"?(f="rt-done",d="✓",c="已完成"):u==="Running"?(f="rt-running",d="●",c="执行中"):u==="WaitingVerify"?(f="rt-running",d="🧪",c="验证中"):u==="WaitingMerge"?(f="rt-running",d="🔀",c="合入中"):u==="WaitingApproval"?(f="rt-approval",d="⏳",c="待审批"):u==="Skipped"?(f="rt-skipped",d="↷",c="已跳过"):u==="Failed"||u==="Escalated"?(f="rt-failed",d="✕",c=u==="Escalated"?"已升级":"失败"):u==="Cancelled"&&(f="rt-cancelled",d="⊘",c="已中止");let h,m;if(e.kind==="parallel"){let S=new Map((i?.activeParallelBranches||[]).map(b=>[b.compiledBranchId,b])),N=new Map;for(let b of a)N.set(b.stepId,b);let z=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...a.map(b=>b.stepId),...(i?.activeParallelBranches||[]).filter(b=>b.compiledBranchId.startsWith(`${e.id}/`)).map(b=>b.compiledBranchId)])].map(b=>({id:b.includes("/")?b.slice(b.lastIndexOf("/")+1):b,compiledId:b,title:null,model:null,adapter:null}));if(z.length>0){m=z.map(P=>{let W=S.get(P.compiledId),j=N.get(P.compiledId),X=W?.status||j?.status||"Pending",Z=rn(X);return{branchId:P.id,compiledId:P.compiledId,title:P.title,status:X,icon:Z.icon,cls:Z.cls,model:W?.model||j?.model||P.model||null,adapter:W?.adapterName||j?.adapterName||P.adapter||null,sessionId:W?.sessionId||null,verdict:W?.verdict||j?.verdict||null}});let b=m.filter(P=>P.status==="Completed"||P.status==="Done"||P.status==="Skipped").length,L=m.filter(P=>P.status==="Running").length;h=L>0?`⑂ ${b}/${m.length} (运行:${L})`:`⑂ ${b}/${m.length}`}}let g=0;if(i?.loopDomainIterations)for(let[S,N]of Object.entries(i.loopDomainIterations))(S===e.id||S.endsWith(`::${e.id}`))&&(g=Math.max(g,N));let I=i?.stepGlobalAttempts?.[e.id]||n.length,F="";e.maxIterations&&(g>0||I>1)?F=`↺ ${Math.max(g,I)}/${e.maxIterations}`:I>1&&(F=`↺ ×${I}`);let x=[];if(r?.startedAtUtc){let S=new Date(r.startedAtUtc).getTime(),N=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),z=Math.max(0,(N-S)/1e3);Number.isFinite(z)&&x.push(ft(z))}let $=[...n,...a].reduce((S,N)=>S+(N.inputTokens||0)+(N.outputTokens||0),0);return $>0&&x.push(`${Do($)} tok`),{statusCls:f,statusIcon:d,statusLabel:c,loopText:F,telemetryText:x.join(" · "),isCurrent:o,parallelSummary:h,parallelBranches:m}}function ns(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,u=new Set,f=null,d=null,c=!!t.initialViewport,h=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
    <div class="wf-dag-root ${t.mode==="runtime"?"is-runtime":"is-studio"}">
      <div class="wf-dag-stage" tabindex="0">
        <div class="wf-canvas-world">
          <svg class="wf-svg-layer" aria-hidden="true"></svg>
          <div class="wf-html-layer"></div>
        </div>
        <div class="wf-marquee-box hidden"></div>
        <div class="wf-edge-floating-bar hidden"></div>
        ${t.mode==="runtime"?`
          <div class="wf-runtime-mini-controls">
            <button type="button" class="btn btn-xs" data-rt-act="fit" title="适配视图">适配</button>
            <button type="button" class="btn btn-xs" data-rt-act="zoomIn" title="放大">+</button>
            <button type="button" class="btn btn-xs" data-rt-act="zoomOut" title="缩小">−</button>
          </div>
        `:""}
      </div>
      ${t.mode==="runtime"?'<div class="wf-runtime-step-detail hidden"></div>':""}
    </div>
  `;let m=e.querySelector(".wf-dag-stage"),g=e.querySelector(".wf-canvas-world"),I=e.querySelector(".wf-svg-layer"),F=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),M=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),S=null,N={x:0,y:0},z={tx:0,ty:0},b=null,L=null,P=!1,W=()=>{g.style.transform=`translate3d(${h.tx.toFixed(1)}px, ${h.ty.toFixed(1)}px, 0) scale(${h.scale.toFixed(3)})`,t.onViewportChange?.({...h})},j=(y,D)=>{let B=m.getBoundingClientRect();return{x:(y-B.left-h.tx)/h.scale,y:(D-B.top-h.ty)/h.scale}},X=()=>{if(!o||o.nodes.length===0)return;let y=m.getBoundingClientRect(),D=Math.max(240,y.width||m.clientWidth||640),B=Math.max(180,y.height||m.clientHeight||360),V=24,ee=(D-V*2)/Math.max(1,o.width),O=(B-V*2)/Math.max(1,o.height),Q=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,O)));h={scale:Q,tx:Math.max(V,(D-o.width*Q)/2),ty:Math.max(V,(B-o.height*Q)/2)},c=!0,W()},Z=(y,D)=>{let B=m.getBoundingClientRect(),V=D?D.x-B.left:B.width/2,ee=D?D.y-B.top:B.height/2,O=h.scale,Q=Math.max(.25,Math.min(2.2,O*y)),ae=Q/O;h={scale:Q,tx:V-(V-h.tx)*ae,ty:ee-(ee-h.ty)*ae},W()},w=y=>{if(!o||y.length===0)return;let D=y.map(le=>o.nodeMap.get(le)).filter(le=>!!le);if(D.length===0)return;let B=Math.min(...D.map(le=>le.x)),V=Math.min(...D.map(le=>le.y)),ee=Math.max(...D.map(le=>le.x+le.w)),O=Math.max(...D.map(le=>le.y+le.h)),Q=(B+ee)/2,ae=(V+O)/2,K=m.getBoundingClientRect();h.tx=K.width/2-Q*h.scale,h.ty=K.height/2-ae*h.scale,W()},A=()=>{let y=f&&o&&o.edges.find(D=>D.id===f)||null;E(y),t.onSelectionChange?.([...u],y),t.mode==="runtime"&&U()},E=y=>{if(!y||t.mode!=="studio"||r||!t.onDeleteEdge){M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(y.from)} → ${s(y.to)} (${s(y.label||y.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,M.querySelector(`#${n}_delEdge`)?.addEventListener("click",D=>{D.stopPropagation(),t.onDeleteEdge?.(y)})},q=()=>{if(!o)return;let y=F.querySelectorAll(".wf-node-card"),D=I.querySelectorAll("g[data-edge-id]");if(!L){y.forEach(O=>{O.classList.remove("is-related","is-dimmed","is-loop-member")}),D.forEach(O=>{O.classList.remove("is-related","is-dimmed")});return}let B=new Set([L]),V=o.loopCycleMap.get(L)||new Set;for(let O of V)B.add(O);let ee=new Set;for(let O of o.edges)(O.from===L||O.to===L||V.has(O.from)&&V.has(O.to))&&(ee.add(O.id),B.add(O.from),B.add(O.to));y.forEach(O=>{let Q=O.dataset.stepId||"";O.classList.toggle("is-related",B.has(Q)),O.classList.toggle("is-loop-member",V.has(Q)&&Q!==L),O.classList.toggle("is-dimmed",!B.has(Q))}),D.forEach(O=>{let Q=O.dataset.edgeId||"";O.classList.toggle("is-related",ee.has(Q)),O.classList.toggle("is-dimmed",!ee.has(Q))})},C=()=>{F.querySelectorAll(".wf-node-card").forEach(y=>{y.classList.toggle("is-selected",u.has(y.dataset.stepId||""))}),I.querySelectorAll("g[data-edge-id]").forEach(y=>{y.classList.toggle("is-selected",y.dataset.edgeId===f)})},U=()=>{if(!$||t.mode!=="runtime")return;let y=[...u][0];if(!y||!o||!d){$.classList.add("hidden"),$.innerHTML="";return}let D=o.nodeMap.get(y);if(!D){$.classList.add("hidden");return}let B=d.executions.filter(K=>K.stepId===y||D.kind==="parallel"&&K.stepId.startsWith(`${y}/`)).slice().reverse(),V=new Map((d.run?.activeParallelBranches||[]).map(K=>[K.executionId,K])),ee=d.currentPrompt?.stepId===y&&!d.run?.isTerminal,O=Zs[D.kind]||Zs.agent,Q=B.length>0?B.map(K=>{let le=K.startedAtUtc?ft(Math.max(0,((K.endedAtUtc?new Date(K.endedAtUtc).getTime():Date.now())-new Date(K.startedAtUtc).getTime())/1e3)):"-",we=(K.inputTokens||0)+(K.outputTokens||0),ne=K.stepId!==y&&K.stepId.startsWith(`${y}/`)?K.stepId.slice(y.length+1):K.parallelBranchId||"",pe=V.get(K.executionId),G=rn(K.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ne?`<span class="tag tag-wf mono">⑂ ${s(ne)}</span>`:""}
                <span class="tag">#${K.globalAttempt}${K.loopIteration>0?` / 环#${K.loopIteration}`:""}</span>
                <span class="tag ${G.cls}">${G.icon} ${s(G.label)}</span>
                ${K.adapterName?`<span class="tag">${s(K.adapterName)}</span>`:""}
                ${K.model?`<span class="tag mono">${s(K.model)}</span>`:""}
                ${pe?.sessionId?`<span class="tag mono" title="会话 ID: ${s(pe.sessionId)}">sess:${s(pe.sessionId.slice(0,8))}</span>`:""}
                ${K.verdict?`<span class="tag tag-plan">结论: ${s(K.verdict)}</span>`:""}
                ${K.nextStepId?`<span class="tag">→ ${s(K.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(le)}${we>0?` · ${Do(we)} tok`:""} · ${s(et(K.startedAtUtc))}</span>
              </div>
              ${K.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${s(K.artifactPath)}">${s(K.artifactPath)}</button>
                </div>
              `:""}
              ${K.summary?`<div class="wf-rt-note">${s(K.summary)}</div>`:""}
              ${K.error?`<div class="wf-rt-note is-err">${s(K.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',ae=ee&&(d.currentPrompt?.fullPrompt||d.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(d.currentPrompt.fullPrompt||d.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";$.classList.remove("hidden"),$.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${O.icon}</span>
          <strong>${s(D.label)}</strong>
          <code class="text-muted">${s(D.id)}</code>
          <span class="tag">${s(O.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${Q}</div>
      ${ae}
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{u.clear(),C(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(K=>{K.onclick=()=>{let le=K.dataset.openArtifact||"";le&&(d?.onOpenArtifact?d.onOpenArtifact(le):gt(le,"已复制产物路径"))}})},l=y=>{o=Ho(y,a),I.setAttribute("width",String(o.width)),I.setAttribute("height",String(o.height)),I.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),g.style.width=`${o.width}px`,g.style.height=`${o.height}px`;let D=d?.run&&!d.run.isTerminal?d.run.currentStepId:null,B=d?.executions[d.executions.length-1],V=o.subflowBoxes.map(O=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${O.x}" y="${O.y}" width="${O.w}" height="${O.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${O.x+10}" y="${O.y+16}">⧉ ${s(O.domainId)} (${s(O.subflowRef)})</text>
      </g>
    `).join(""),ee=o.edges.map(O=>{let Q=O.id===f,ae=!!(D&&(O.to===D&&B?.stepId===O.from||O.from===D)),K=O.isLoopEdge?`${n}_arr_loop`:O.isFail?`${n}_arr_fail`:O.isHappy?`${n}_arr_happy`:`${n}_arr_def`,le=["wf-edge-group",O.isLoopEdge?"is-loop":"",O.isFail?"is-fail":"",O.isHappy?"is-happy":"",Q?"is-selected":"",ae?"is-runtime-active":""].filter(Boolean).join(" "),we=O.isLoopEdge&&O.maxIterations?`${O.label||"回环"} ≤${O.maxIterations}`:O.label,ge=O.startsNewRound?`${we?`${we} · `:""}↻新轮`:we,ne=ge?Math.max(32,ge.length*10+14):0,pe=ge?`<g class="wf-edge-label-g" transform="translate(${O.labelX.toFixed(1)}, ${O.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-ne/2).toFixed(1)}" y="-9" width="${ne}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(ge)}</text>
           </g>`:"";return`
        <g class="${le}" data-edge-id="${s(O.id)}">
          <path class="wf-edge-path" d="${O.path}" marker-end="url(#${K})"></path>
          <path class="wf-edge-hit" d="${O.path}"></path>
          ${pe}
        </g>
      `}).join("");I.innerHTML=`
      <defs>
        <marker id="${n}_arr_def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-def"></path>
        </marker>
        <marker id="${n}_arr_happy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-happy"></path>
        </marker>
        <marker id="${n}_arr_fail" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-fail"></path>
        </marker>
        <marker id="${n}_arr_loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="wf-arrow-loop"></path>
        </marker>
      </defs>
      ${V}
      ${ee}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,F.innerHTML=o.nodes.map(O=>{let Q=Zs[O.kind]||Zs.agent,ae=u.has(O.id),K=d?qr(O,d):null,le=[];if(O.kind==="agent"&&O.model&&le.push(Nr(O.model)),O.skills&&O.skills.length>0){let G=O.skills.slice(0,2).map(ie=>ie.replace(/^(repo|global|user|builtin):/i,""));for(let ie of G)le.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(ie)}">${s(ie)}</span>`);O.skills.length>2&&le.push(`<span class="wf-chip wf-chip-skill">+${O.skills.length-2}</span>`)}O.exitCheckCount&&O.exitCheckCount>0&&le.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${O.exitCheckCount}</span>`),O.verifyMode&&le.push(`<span class="wf-chip">${s(O.verifyMode)}</span>`),O.publishMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(O.publishMode)}</span>`),O.deliverMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(O.deliverMode)}</span>`),O.kind==="parallel"&&O.joinMode&&le.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${s(O.joinMode)}</span>`),K?.parallelSummary&&le.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${s(K.parallelSummary)}</span>`),O.checkpoint&&le.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${s(O.checkpoint)}">📌 ${s(O.checkpoint)}</span>`),O.includeDiff&&le.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${s(O.includeDiff)}">Δ ${s(O.includeDiff)}</span>`),O.resourceLock&&le.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${s(O.resourceLock)}">🔒 ${s(O.resourceLock)}</span>`),O.targetBranch&&le.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(O.targetBranch)}</span>`),O.uses&&le.push(`<span class="wf-chip wf-chip-subflow" title="${s(O.uses)}">uses:${s(O.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),O.when&&le.push(`<span class="wf-chip" title="when: ${s(O.when)}">when</span>`),O.maxIterations&&!K?.loopText&&le.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${O.maxIterations}</span>`),K?.loopText&&le.push(`<span class="wf-chip wf-chip-loop">${s(K.loopText)}</span>`),K?.telemetryText&&le.push(`<span class="wf-chip wf-chip-tel">${s(K.telemetryText)}</span>`);let we="";O.kind==="parallel"&&(K?.parallelBranches&&K.parallelBranches.length>0?we=`<div class="wf-parallel-branches">${K.parallelBranches.map(G=>`
            <div class="wf-parallel-branch-row ${G.cls}" title="${s(`${G.compiledId}${G.sessionId?` · 会话 ${G.sessionId}`:""}${G.verdict?` · 结论 ${G.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${G.icon}</span>
              <span class="wf-parallel-branch-name mono">${s(G.branchId)}</span>
              ${G.verdict?`<span class="wf-parallel-branch-meta">${s(G.verdict)}</span>`:G.model?`<span class="wf-parallel-branch-meta">${s(G.model.length>10?`${G.model.slice(0,9)}…`:G.model)}</span>`:""}
            </div>
          `).join("")}</div>`:O.parallelBranches&&O.parallelBranches.length>0&&(we=`<div class="wf-parallel-branches">${O.parallelBranches.map(G=>`
            <div class="wf-parallel-branch-row" title="${s(`${G.id}${G.title?` (${G.title})`:""}${G.model?` · ${G.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${s(G.id)}</span>
              ${G.model?`<span class="wf-parallel-branch-meta">${s(G.model.length>10?`${G.model.slice(0,9)}…`:G.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let ge=[];for(let G of O.escapeBadges)ge.push(`<span class="wf-esc-badge is-${G.kind}" title="${s(G.label)}">⚡ ${s(G.label)}</span>`);for(let G of O.danglingEdges)ge.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(G.originalTarget)})</span>`);let ne=t.mode==="studio"&&!r?`<div class="wf-node-ports">
             ${Fr(O.kind).map(G=>`<button type="button" class="wf-port ${G.cls}" data-port-from="${s(O.id)}" data-port-kind="${s(G.portKind)}" title="拖拽连线：${s(G.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",Q.cls,ae?"is-selected":"",O.isEntry?"is-entry":"",O.errorCount>0?"has-error":"",K?K.statusCls:"",K?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(O.id)}" style="left:${O.x}px;top:${O.y}px;width:${O.w}px;min-height:${O.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${K?K.statusIcon:Q.icon}</span>
            <span class="wf-node-title" title="${s(O.label)}">${s(O.label)}</span>
            ${O.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${O.errorCount>0?`<span class="wf-node-err-dot" title="${O.errorCount} 个校验错误">!${O.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(O.id)} <span class="wf-node-kind-lbl">· ${s(Q.label)}</span></div>
          ${le.length>0?`<div class="wf-node-chips">${le.join("")}</div>`:""}
          ${we}
          ${ge.length>0?`<div class="wf-node-alerts">${ge.join("")}</div>`:""}
          ${ne}
        </div>
      `}).join(""),F.querySelectorAll(".wf-node-card").forEach(O=>{let Q=O.dataset.stepId||"";O.addEventListener("mouseenter",()=>{L=Q,q()}),O.addEventListener("mouseleave",()=>{L===Q&&(L=null,q())}),O.addEventListener("click",ae=>{ae.stopPropagation(),f=null,t.mode==="studio"&&(ae.shiftKey||ae.ctrlKey||ae.metaKey)?u.has(Q)?u.delete(Q):u.add(Q):u=new Set([Q]),C(),A()}),O.addEventListener("dblclick",ae=>{ae.stopPropagation(),t.onNodeDoubleClick?.(Q)})}),F.querySelectorAll(".wf-port").forEach(O=>{O.addEventListener("pointerdown",Q=>{Q.stopPropagation(),Q.preventDefault();let ae=O.dataset.portFrom||"",K=O.dataset.portKind||"next",le=j(Q.clientX,Q.clientY);S="connect",b={stepId:ae,portKind:K,x:le.x,y:le.y},m.classList.add("is-connecting")})}),I.querySelectorAll("g[data-edge-id]").forEach(O=>{O.addEventListener("click",Q=>{Q.stopPropagation();let ae=O.dataset.edgeId||null;u.clear(),f=f===ae?null:ae,C(),A()})}),W(),t.mode==="runtime"&&U()},p=y=>{y.preventDefault();let D=y.deltaY<0?1.12:1/1.12;Z(D,{x:y.clientX,y:y.clientY})},v=y=>{if(y.button!==0&&y.button!==1)return;let D=y.target;if(!(D?.closest(".wf-node-card")||D?.closest(".wf-runtime-mini-controls")||D?.closest(".wf-edge-floating-bar")))if(N={x:y.clientX,y:y.clientY},t.mode==="studio"&&(y.shiftKey||i==="select")&&y.button===0){S="marquee",x.classList.remove("hidden");let B=m.getBoundingClientRect();x.style.left=`${y.clientX-B.left}px`,x.style.top=`${y.clientY-B.top}px`,x.style.width="0px",x.style.height="0px"}else S="pan",z={tx:h.tx,ty:h.ty},m.classList.add("is-panning")},R=y=>{if(!(!S||P)){if(S==="pan")h.tx=z.tx+(y.clientX-N.x),h.ty=z.ty+(y.clientY-N.y),W();else if(S==="marquee"){let D=m.getBoundingClientRect(),B=Math.min(N.x,y.clientX)-D.left,V=Math.min(N.y,y.clientY)-D.top,ee=Math.abs(y.clientX-N.x),O=Math.abs(y.clientY-N.y);x.style.left=`${B}px`,x.style.top=`${V}px`,x.style.width=`${ee}px`,x.style.height=`${O}px`}else if(S==="connect"&&b){let D=j(y.clientX,y.clientY),B=I.querySelector(`#${n}_draftPath`);if(B){B.classList.remove("hidden");let V=b.x,ee=b.y,O=(D.x-V)*.45,Q=(D.y-ee)*.45,ae=a==="TD"?`M ${V} ${ee} C ${V} ${ee+Q}, ${D.x} ${D.y-Q}, ${D.x} ${D.y}`:`M ${V} ${ee} C ${V+O} ${ee}, ${D.x-O} ${D.y}, ${D.x} ${D.y}`;B.setAttribute("d",ae)}}}},H=y=>{if(!S||P)return;let D=S;if(S=null,m.classList.remove("is-panning","is-connecting"),D==="pan")Math.hypot(y.clientX-N.x,y.clientY-N.y)<5&&(u.size>0||f)&&(u.clear(),f=null,C(),A());else if(D==="marquee"){if(x.classList.add("hidden"),o){let B=j(Math.min(N.x,y.clientX),Math.min(N.y,y.clientY)),V=j(Math.max(N.x,y.clientX),Math.max(N.y,y.clientY)),ee=y.shiftKey?new Set(u):new Set;for(let O of o.nodes)O.x<V.x&&O.x+O.w>B.x&&O.y<V.y&&O.y+O.h>B.y&&ee.add(O.id);u=ee,f=null,C(),A()}}else if(D==="connect"&&b){let B=I.querySelector(`#${n}_draftPath`);B&&B.classList.add("hidden");let ee=document.elementFromPoint(y.clientX,y.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==b.stepId&&t.onConnectPort?.(b.stepId,b.portKind,ee),b=null}};return m.addEventListener("wheel",p,{passive:!1}),m.addEventListener("pointerdown",v),window.addEventListener("pointermove",R),window.addEventListener("pointerup",H),e.querySelectorAll("[data-rt-act]").forEach(y=>{y.onclick=D=>{D.stopPropagation();let B=y.dataset.rtAct;B==="fit"?X():B==="zoomIn"?Z(1.18):B==="zoomOut"&&Z(1/1.18)}}),{render(y,D={}){D.direction&&(a=D.direction),D.readOnly!==void 0&&(r=D.readOnly),D.selectedStepIds!==void 0&&(u=new Set(D.selectedStepIds)),D.selectedEdgeId!==void 0&&(f=D.selectedEdgeId),D.runtimeOverlay!==void 0&&(d=D.runtimeOverlay),l(y),D.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{P||X()})},setInteractionTool(y){i=y,m.classList.toggle("is-select-tool",y==="select")},fitToView:X,zoomBy(y){Z(y)},centerOnNodes:w,getViewport(){return{...h}},setViewport(y){h={...y},c=!0,W()},getLayout(){return o},destroy(){P=!0,m.removeEventListener("wheel",p),m.removeEventListener("pointerdown",v),window.removeEventListener("pointermove",R),window.removeEventListener("pointerup",H)}}}function Or(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Ur(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function gn(e,t){if(!Or(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let a=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${a}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Ye(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),T("已刷新至最新工单修订状态")),!0}async function Wo(e,t){if(!Ur(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],a=n.slice(0,12),r=a.length>0?`

检测到分叉文件（${n.length} 个）：
${a.map(f=>`• ${f}`).join(`
`)}${n.length>a.length?`
… 以及其余 ${n.length-a.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Ye(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}var Vt=null,oa=new Map,Es=new Set,as=new Map,vn=0,Yt=new Map,Ps=new Map,Cs=new Map,is=new Map,Ls=new Map,ia=new Map,bn=new Map,wn=new Map,Qt=new Set,Ss=new Map,ra=new Map,xs=new Map,Ts=new Map,Ms=new Map,ta=new Map,ss=new Set,Dn=new Map,na=new Set,yn=new Map,sa=new Set,os=new Set,la=new Map,aa=new Set,da=new Map,No=new Map,Bn="";function qo(e){os.add(e),yn.delete(e)}var Is=null,ea="graph";function ca(){Is&&(Is.destroy(),Is=null)}function Nn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Bs(e){let t=`${e}:`;for(let a of[...bn.keys()])(a===e||a.startsWith(t))&&bn.delete(a);for(let a of[...wn.keys()])(a===e||a.startsWith(t))&&wn.delete(a);let n=Yt.get(e);n&&n.pendingApproval&&Yt.set(e,{...n,pendingApproval:null})}function Oo(){Vt=null,vn=0,Bn="",ca()}function Uo(){oa.clear(),Es.clear(),as.clear(),Yt.clear(),Ps.clear(),la.clear(),aa.clear(),da.clear(),Cs.clear(),is.clear(),Ls.clear(),ia.clear(),bn.clear(),wn.clear(),Ss.clear(),ra.clear(),xs.clear(),Ts.clear(),Ms.clear(),ta.clear(),ss.clear(),Dn.clear(),na.clear(),yn.clear(),sa.clear(),os.clear(),Bn=""}function jo(){if(Vt===null)return!1;if(vn>0)return!0;let e=as.get(Vt);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function _o(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,u=document.getElementById("detailBody"),f=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",d=o.status==="Waiting"&&o.waitKind==="HumanAction",c=o.status==="Waiting"&&o.waitKind==="UserPaused",h=document.getElementById("detailId");h.textContent=`#${o.id}`,h.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||f||d?"task-key-warn":""}`,h.onclick=()=>gt(`#${o.id}`,"已复制工单编号");let m=document.getElementById("detailRevision");if(m){let S=o.revision??1;m.textContent=`r${S}`,m.title=`工单乐观并发修订号 r${S}`}let g=document.getElementById("detailStatus");g.textContent=js(o.status,o.waitKind),g.className=`status-badge st-${c?"UserPaused":d?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let I=Vt===o.id&&!!u.querySelector("#detailSlotTop");if(!I){ca(),Bn="",Vt=o.id,u.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
      <div id="detailSteeringSection" class="section">
        <div class="section-head">
          <h3 id="detailSteeringHeading">补充指令（下一步生效）</h3>
          <span id="detailSteeringMeta" class="text-muted"></span>
        </div>
        <div id="detailSteeringCapHint" class="text-muted" style="font-size:12px;margin-bottom:6px;"></div>
        <div id="detailSteeringList" class="msg-list" style="margin-bottom:8px;"></div>
        <form id="steerTaskForm" class="msg-form" style="flex-direction:column;align-items:stretch;gap:6px;">
          <input id="steerContent" type="text" placeholder="运行中追加纠偏或补充指令（不中断当前会话，默认在下一步骤边界注入）..." />
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
              <input id="steerLiveCheck" type="checkbox" />
              <span>尝试即时追发（若当前 Harness 支持，失败自动降级入队）</span>
            </label>
            <button type="submit" class="btn btn-primary btn-sm" id="steerSendBtn">发送补充指令</button>
          </div>
        </form>
      </div>
      <div id="detailSlotGovernance" class="stack-sm"></div>
      <div id="detailSlotCheckpoints" class="stack-sm"></div>
      <div id="detailSlotInfo" class="stack-sm"></div>
      <div class="section">
        <div class="section-head">
          <h3>Git 提交与改动检查</h3>
          <button type="button" class="btn btn-sm" id="actInspectCommits">🔍 检查提交情况</button>
        </div>
        <div id="commitInspectArea" class="text-muted">点击按钮读取分支提交记录、领先/落后主干数、未提交改动与文件统计。</div>
      </div>
      <div class="section">
        <div class="section-head">
          <h3 id="detailMsgHeading">工单信箱 / 紧急协调消息</h3>
          <span id="detailMsgAckWrap"></span>
        </div>
        <div id="detailMsgList" class="msg-list"></div>
        <div id="msgComposerWrap" class="msg-composer-wrap">
          <div id="msgPendingAtts" class="att-pending-strip hidden"></div>
          <form id="sendMsgForm" class="msg-form">
            <select id="msgKind" class="inline-select">
              <option value="Instruction">紧急指令（合入前拦截提醒）</option>
              <option value="Question">提问确认</option>
              <option value="Reply">回复说明</option>
              <option value="Notice">普通提醒</option>
            </select>
            <input id="msgContent" type="text" placeholder="发送消息、Ctrl+V 粘贴参考图或拖拽图片/文件到此处..." />
            <button type="button" class="btn btn-sm" id="msgAddImgBtn" title="添加参考图 / 图片">🖼</button>
            <button type="button" class="btn btn-sm" id="msgAddFileBtn" title="添加文件附件">📎</button>
            <input id="msgAttImageInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="msgAttFileInput" type="file" multiple class="hidden" />
            <button type="submit" class="btn btn-primary btn-sm" id="msgSendBtn">发送</button>
          </form>
        </div>
      </div>
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotCancel"></div>
      <div id="detailSlotEvents"></div>
    `;let S=oa.get(o.id);if(S){let N=document.getElementById("commitInspectArea");if(N)try{N.innerHTML=Vo(S)}catch{oa.delete(o.id)}}try{Vr(o.id,t,n)}catch(N){throw Vt=null,N}}let F=u.scrollTop,x=document.getElementById("detailMsgList"),M=x.scrollTop;try{Da(e,t,n,a,i)}catch(S){throw I||(Vt=null),S}u.scrollTop=F,x.scrollTop=M,document.getElementById("detailDrawer").classList.contains("hidden")&&Ve("detailDrawer")}function Da(e,t,n,a,r){let{detail:i,liveSessionState:o,waiterConnected:u,collabWaiterConnected:f,mergeWaiterConnected:d,pendingMergeRetry:c,isStaleSession:h,sessionActivity:m}=e,g=i.task,I=Array.isArray(i.subtasks)?i.subtasks:[],F=Array.isArray(i.prerequisites)?i.prerequisites:[],x=Array.isArray(i.dependents)?i.dependents:[],M=Array.isArray(i.events)?i.events:[],$=Array.isArray(i.messages)?i.messages:[],S=Array.isArray(i.tags)?i.tags:[],N=Array.isArray(i.stageSpans)?i.stageSpans:[],z=Array.isArray(i.attachments)?i.attachments:[],b=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],L=Array.isArray(a.schedules)?a.schedules:[],P=g.executionMode==="Manual",W=g.status==="Waiting"&&g.waitKind==="HumanAction",j=g.executionMode==="Workflow"||!!(g.workflowId||g.workflowRunId),X=g.status==="Waiting"&&g.waitKind==="WorkflowApproval",Z=g.status==="Waiting"&&g.waitKind==="UserPaused",w=g.workflowRunId?Yt.get(g.workflowRunId):void 0,A=Array.isArray(w?.executions)?w.executions:[],q=(A.find(re=>re.stepId===w?.run?.currentStepId)||A[A.length-1])?.stepKind,C=j&&(w?.run?.status==="WaitingVerify"||m?.kind==="WaitingTest"||q==="Verify"),U=j&&(X||C||w?.run?.status==="WaitingApproval"||q==="Deliver"||q==="Approval"||g.status==="Running"&&!g.sessionId),l=U||Z?void 0:o,p=U||Z||P?!1:h,v=(U||Z||P)&&m&&(m.kind==="SuspectedStale"||m.kind==="SessionNotFound")?void 0:m,R=[];if(["Done","Cancelled"].includes(g.status)||R.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),g.status==="Draft"&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),g.status==="Queued"&&!P){let re=F.filter(en=>en.status!=="Done"&&en.status!=="Cancelled"),Qe=re.length>0,Zt=!!a.hibernateActive,Ft=Zt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":Qe?`前置依赖 ${re.map(en=>`#${en.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";R.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Qe||Zt?"disabled":""} title="${s(Ft)}">▶ 立即开始执行</button>`)}g.status==="Waiting"&&!X&&!Z&&!W&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!j&&!P&&g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&R.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!j&&!P&&g.status==="PlanReady"&&R.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!j&&!P&&g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&R.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!j&&!P&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&R.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let H=!U&&!P&&g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,y=l==="NotFound";if(!U&&!P&&g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(p||H||y)&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),g.status==="Failed"||g.status==="Cancelled")if(j&&g.workflowRunId){let re=ra.get(g.id)||"ResumeFailedStep";R.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${re==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${re==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else R.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');j&&!["Done","Cancelled"].includes(g.status)&&R.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),R.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),R.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let B=I.length>0;g.isArchived?(R.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),B&&R.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${I.length})</button>`)):(R.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),B&&R.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${I.length})</button>`));let V=[];g.isArchived&&V.push(`<div class="banner banner-warn">📦 该工单已于 ${et(g.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),c&&V.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let ee=L.filter(re=>re.hasOverlapWarning&&re.lastTaskId===g.id);for(let re of ee)V.push(`<div class="banner banner-err">⚠ ${s(re.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${re.name}」创建新工单。`)}</div>`);H?V.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):y?V.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&V.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!f&&V.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let O=a.activeMerge&&a.activeMerge.taskId===g.id?a.activeMerge:null,Q=g.status==="MergeQueued"||O?Po(O,a.mergeQueueEntry):"",ae=Co(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${R.join("")}</div>
    ${V.join("")}
    ${Q}
    ${ae}
  `,Wa(e,t,n,a,r),Wn(e,t,n,a,r),ua(e,t,n),Fn(e,t,n);let K=S.length?S.map(re=>`<span class="tag tag-custom" style="border-color:${s(re.color)};color:${s(re.color)};">${s(re.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',le=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${s(Mt[i.parentTask.status]||i.parentTask.status)}] ${s(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',we=g.status==="Waiting"?Z?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(g.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:X?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(g.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:W?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(re=>`#${re}`).join(", "):"等待信箱消息"}（${s(g.waitMode||"All")}）<br/>
              倒计时：<strong>${s(zs(g.waitTimeoutAtUtc))}</strong>（监听：${f?"在线":"离线"}）
              ${g.waitReason?`<br/>原因：${s(g.waitReason)}`:""}
            </div>
          `:"",ge=g.scheduledTaskId?L.find(re=>re.id===g.scheduledTaskId):null,ne=g.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(ge?`${ge.name} (#${ge.id})`:`定时任务 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(g.scheduledIssueKey)}</span>`:""}
        ${Gr(ge)}
      </div>
    `:"",pe=g.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${d?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",G=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),ie=G.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${G.length} 个会话（归档时将一并归档）：${G.map(re=>`<code>${s(re)}</code>`).join("、")}</div>`:"",oe=_r(N),ce=i.storageDirPath||"",me=["Done","Cancelled"].includes(g.status),Se=!me&&!g.isArchived,xe=g.walkthroughDocPath?b.find(re=>re.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):b.find(re=>re.role==="walkthrough"),Ie=g.planDocPath?b.find(re=>re.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):b.find(re=>re.role==="plan"),he=i.governance,De=I.some(re=>re.status!=="Cancelled"),Pe=he?.parentAuditRoundCount??0,Ke=he?.latestParentAuditVerdict==="Passed"&&!he?.parentAuditStale,it=he?.latestParentAuditReportPath||null,Ut=De&&!!(he?.requireParentAuditRound||Pe>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ke?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ke?`✅ 父单独立审计已达成共识（第 ${Pe} 轮）`:Pe>0?he?.parentAuditStale?`⚠️ 第 ${Pe} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Pe} 轮独立审计未达成共识（${s(he?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${he?.latestParentAuditorId?`最新审查：${s(he.latestParentAuditorId)}${it?` · ${s(it)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${it?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!me&&!g.isArchived&&!Ke?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Fe=g.requireWalkthrough||xe?`
      <div class="section">
        <div class="wt-banner-card ${xe?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${xe?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${xe?`${s(xe.relativePath)} · ${(xe.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(et(xe.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${xe?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${Se?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${xe?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Oe=b.filter(re=>!re.isImage),je=Oe.length>0?`
      <div class="ws-file-list">
        ${Oe.map(re=>{let Qe=re.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':re.role==="plan"?'<span class="tag tag-warn">方案</span>':re.isMarkdown?'<span class="tag">MD</span>':re.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Zt=re.sizeBytes<1024?`${re.sizeBytes} B`:`${(re.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(re.relativePath)}" data-ws-istext="${re.isText?"1":"0"}" title="${s(re.storagePath)}">
                ${Qe}
                <span class="ws-file-path">${s(re.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Zt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${re.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(re.relativePath)}">📖 阅读</button>`:""}
                ${re.isText&&Se?`<button type="button" class="btn btn-xs" data-ws-edit="${s(re.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(re.relativePath)}" title="下载">⬇</button>
                ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(re.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",ot=z.filter(re=>re.isImage),Xe=b.filter(re=>re.isImage&&!ot.some(Qe=>Qe.id===re.attachmentId)),ht=z.filter(re=>!re.isImage&&!b.some(Qe=>Qe.attachmentId===re.id)),dt=[...ot,...ht],Ge=dt.length>0?Ha(dt,t,{canDelete:Se}):"",St=Xe.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Xe.map(re=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(re.relativePath)}" title="${s(re.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(re.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(re.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(re.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(re.relativePath)}">⬇</button>
              ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(re.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Xt=Math.max(b.length,z.length),mt=Xt===0?`<div class="text-muted" style="font-size:12px;">${Se?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",bt=g.contextRefs||[],ke=g.excludedScopes||[],fe=g.changedFiles||[],Te=i.parentContext,J=!!Te?.sharedContextDocRelativePath||bt.length>0||ke.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Te?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Te.parentTaskId}/${s(Te.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Te?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Te.parentTaskId} / ${s(Te.sharedContextDocRelativePath)}${Te.sharedContextTotalBytes?` <span class="text-muted">（${(Te.sharedContextTotalBytes/1024).toFixed(1)} KB${Te.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${bt.length>0?`<div class="kv-k">代码锚点（${bt.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${bt.map(re=>s(re)).join(`
`)}</div>`:""}
          ${ke.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${ke.map(re=>`<span class="tag">${s(re)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",se=fe.length>0?`<div class="kv-k">实际改动文件（${fe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${fe.map(re=>s(re)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Fe}
    ${Ut}
    ${P?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${s(g.description||"（无详细描述）")}</div>
      </div>
    `}
    ${J}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${Xt}）</h3>
        <div class="action-bar">
          ${Ie?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${Se?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${ce?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(ce)}">📁 ${s(ce)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${je}
      <div id="detailTaskAttGallery">${Ge}</div>
      ${St}
      ${mt}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${K}</div>
        <div class="kv-k">所属父单</div><div>${le}</div>
        ${ne}
        <div class="kv-k">模式 / 交付</div><div>${g.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${g.executionMode==="PlanOnly"?"仅制定方案":g.executionMode==="ExternalSession"?"绑定现有会话":g.executionMode==="Workflow"?`工作流编排（${s(un(g.workflowId)||g.workflowId||"默认")}）`:"自动开发"} · ${g.autoMerge?"验证合入主干":"仅分支交付"}`} · P${g.priority}${P?"":` · ${g.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${P?"协助环境":"环境 / 模型"}</div><div>${P?g.sessionId?`${s(g.adapterName)} / <strong>${s(g.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${s(g.adapterName)} / <strong>${s(g.model)}</strong>${jr(g.modelSource)} · 验证：${s(g.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${g.dispatchMode==="WakeBoundSession"?`唤醒原会话（${u?"在线":"离线"}）`:"新开会话"}</div>
        ${pe}
        ${we}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(g.sessionTitle||"-")}${l?` [${s(l)}]`:""}${Kr(v)}<br/>
          ${v?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(et(v.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${s(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ie}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${s(g.branchName||"-")}<br/>${s(g.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${g.mergedCommitHash?`主干：${s(g.mergedCommitHash)}`:g.deliveredBranchHash?`分支：${s(g.deliveredBranchHash)}`:"-"}
        </div>
        ${g.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${s(g.planSummary)}${g.planDocPath?`
${s(g.planDocPath)}`:""}</div>`:""}
        ${g.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(g.walkthroughDocPath)}</div>`:""}
        ${g.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${s(g.completionSummary)}</div>`:""}
        ${se}
        ${g.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(g.lastError)}</div>`:""}
      </div>
    </div>
    ${oe}
  `,No.set(g.id,g.revision??1),zo(g,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(re=>!re.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let te=document.getElementById("detailMsgList"),Y=[];te.innerHTML=$.length>0?$.map(re=>{let Qe=re.senderRole==="User"?"用户":re.fromTaskId?`工单 #${re.fromTaskId}`:re.senderRole,Zt=re.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':re.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',Ft=re.attachments||[];Ft.length>0&&Y.push(...Ft);let en=Ft.length>0?`<div class="msg-attachments">${Ha(Ft,t,{canDelete:!1,compact:!0})}</div>`:"",tn=re.content?`<div class="msg-body">${s(re.content)}</div>`:Ft.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${re.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(Qe)}</strong> · <span class="tag">${s(mo[re.kind]||re.kind)}</span> ${Zt}</span>
              <span class="text-muted">${et(re.createdAtUtc)}</span>
            </div>
            ${tn}
            ${en}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Y.length>0&&es(te,Y,t);let ve=new Map(a.allTasksById);for(let re of I)ve.set(re.id,re);let Le=I.filter(re=>!re.isArchived),Be=I.filter(re=>re.isArchived),Ue=i.subtaskProgress||Js(I),st=Qs(Ue,"detail"),$e=re=>{if(re.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let Qe=bo(re,ve),Zt=Qe.hasInternalDeps&&Qe.waveCount>1,Ft=new Map;for(let It of Qe.nodes)Ft.set(It.waveIndex,(Ft.get(It.waveIndex)||0)+1);let en=-1,tn=[];Qe.hasCycle&&tn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let It of Qe.nodes){if(Zt&&It.waveIndex!==en){en=It.waveIndex;let Nt=Ft.get(It.waveIndex)||1,wa=It.inCycle?"依赖环兜底":`第 ${It.waveIndex+1} 批${Nt>1?` · 可并行 ×${Nt}`:""}`;tn.push(`<div class="wave-group-head"><span class="wave-pill">${s(wa)}</span></div>`)}let jt=It.task,qs=[...It.inSiblingDeps.map(Nt=>Fo(Nt,ve,!1)),...It.externalDeps.map(Nt=>Fo(Nt,ve,!0))].join("");tn.push(`
        <div class="subtask-row" data-jump-task="${jt.id}">
          <span class="task-key task-key-sm">#${jt.id}</span>
          <span class="status-badge st-${s(jt.status)}">${s(Mt[jt.status]||jt.status)}</span>
          <span style="flex:1;min-width:120px;">${s(jt.title)}</span>
          ${qs}
          ${jt.mergedCommitHash?`<span class="tag tag-hash">${s(cn(jt.mergedCommitHash))}</span>`:""}
          ${!jt.mergedCommitHash&&jt.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(cn(jt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return tn.join("")},ze=Es.has(g.id),rt=Be.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Be.length})</span>
        <span>${ze?"▾":"▸"}</span>
      </button>
      ${ze?`<div class="stack-sm">${$e(Be)}</div>`:""}
    `:"",vt=F.length?F.map(re=>`
        <div class="subtask-row" data-jump-task="${re.taskId}">
          <span class="task-key task-key-sm">#${re.taskId}</span>
          <span class="status-badge st-${s(re.status)}">${s(Mt[re.status]||re.status)}</span>
          <span>${s(re.title)}</span>
          ${re.mergedCommitHash?`<span class="tag tag-hash">${s(cn(re.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',lt=x.length?x.map(re=>`<button type="button" class="link-chip" data-jump-task="${re.id}">#${re.id} ${s(re.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Le.length}${Be.length>0?` · 已归档 ${Be.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${st}
      <div class="stack-sm">${$e(Le)}</div>
      ${rt}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${vt}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${lt}</div>
    </div>
  `;let xt=g.status!=="Done"&&g.status!=="Cancelled",Gt=document.getElementById("detailSlotCancel");xt&&!Gt.querySelector("#actCancel")?Gt.innerHTML=`
      <div class="section">
        <h3>撤销任务</h3>
        <div class="action-bar">
          <select id="cancelPolicy" class="inline-select">
            <option value="KeepDependentsBlocked">下游保持阻塞</option>
            <option value="DetachDependents">解除下游依赖</option>
            <option value="CancelDependents">连带取消下游</option>
          </select>
          <label class="checkbox-inline"><input type="checkbox" id="cancelCleanWt" /> 清理 Worktree</label>
          <button type="button" class="btn btn-danger btn-sm" id="actCancel">确认撤销</button>
        </div>
      </div>
    `:xt||(Gt.innerHTML="");let _n=M.slice().reverse().map(re=>`
    <div class="event-item">
      <div class="event-time">${et(re.createdAtUtc)} · ${s(re.kind)}</div>
      <div>${s(re.message)}</div>
      ${re.detail?`<pre class="event-detail">${s(re.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${M.length} 条）</h3>
      <div>${_n}</div>
    </div>
  `,zr(g,r,t,n,e,a),Xr(e,t,n,a,r)}function jr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function Fo(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Mt[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function _r(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let u=new Date(o.startedAtUtc).getTime(),f=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(f-u)/1e3)}}),a=n.reduce((o,u)=>o+u.sec,0)||1,r=n.map(({span:o,sec:u})=>{let f=u/a*100,d=Gn[o.status]||"#64748b",c=`${Mt[o.status]||o.status}（第${o.attempt}次）：${ft(u)}`;return`<div style="width:${f.toFixed(2)}%;background:${d};height:100%;" title="${s(c)}"></div>`}).join(""),i=n.map(({span:o,sec:u})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Gn[o.status]||"#64748b"};margin-right:5px;"></i>${s(Mt[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${et(o.startedAtUtc)} → ${o.endedAtUtc?et(o.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ft(u)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ft(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Vo(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',r=n.length>0?n.map(i=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(i.shortHash)}</span>
          <span>${s(i.subject)}</span>
          <span class="text-muted">${s(i.author)} · ${et(i.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${r}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Vr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let x=document.getElementById("commitInspectArea");x.textContent="正在读取 Git 提交信息...";try{let M=await t.inspectCommits(e),$=Vo(M);oa.set(e,M),x.innerHTML=$}catch(M){x.innerHTML=`<div class="banner banner-err">${s(M.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),u=document.getElementById("msgContent"),f=document.getElementById("msgAddImgBtn"),d=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),h=document.getElementById("msgAttFileInput"),m=()=>as.get(e)||[],g=()=>{if(!o)return;let x=m();o.classList.toggle("hidden",x.length===0&&vn===0);let M=vn>0?`<span class="tag tag-wait">⏳ 正在上传 ${vn} 个附件...</span>`:"";o.innerHTML=Gs(x,t)+M,es(o,x,t,{onRemovePending:async $=>{let S=m().filter(N=>N.id!==$.id);as.set(e,S),g(),await t.deleteAttachment($.id).catch(()=>{})}})},I=async x=>{if(x.length!==0){vn+=x.length,g();try{let M=m(),$=await bs(x,t,{maxCount:10,currentCount:M.length});$.length>0&&(as.set(e,[...M,...$]),T(`已附加 ${$.length} 个文件，点击发送即可发出`))}catch(M){T(`附件上传失败：${M.message}`)}finally{vn=Math.max(0,vn-x.length),g()}}};g(),f&&c&&(f.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let x=c.files?Array.from(c.files):[];x.length>0&&I(x)}),d&&h&&(d.onclick=()=>{h.value="",h.click()},h.onchange=()=>{let x=h.files?Array.from(h.files):[];x.length>0&&I(x)}),i&&In(i,x=>{I(x)}),u&&u.addEventListener("paste",x=>{let M=Zn(x.clipboardData);M.length>0&&(x.preventDefault(),I(M))});let F=document.getElementById("steerTaskForm");F&&(F.onsubmit=x=>{x.preventDefault(),(async()=>{let M=document.getElementById("steerContent"),$=document.getElementById("steerLiveCheck"),S=M?.value.trim()||"";if(!S){T("请输入补充指令内容");return}try{let N=!!$?.checked,z=No.get(e),b=await t.steerTask(e,{content:S,live:N,deliveryMode:N?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:z});M&&(M.value=""),la.delete(e),da.delete(e),b.liveDelivered?T(`补充指令 #${b.note.id} 已即时追发至活跃会话`):b.degradedToQueue?T(`即时追发已安全降级排队：${b.degradationReason||"将在下一步骤边界注入"}`):T(`补充指令 #${b.note.id} 已排队（r${b.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(N){if(await gn(N,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;T(`发送补充指令失败：${N.message}`)}})()}),r&&(r.onsubmit=x=>{x.preventDefault(),(async()=>{try{if(vn>0){T("请等待附件上传完成后再发送");return}let M=document.getElementById("msgKind").value,$=document.getElementById("msgContent"),S=$.value.trim(),N=m();if(!S&&N.length===0){T("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,S,M,N.map(z=>z.id)),$.value="",as.delete(e),g(),T(N.length>0?`已发送消息（含 ${N.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(M){T(`发送失败：${M.message}`)}})()})}function zr(e,t,n,a,r,i){let o=(q,C)=>{let U=document.getElementById(q);U&&(U.onclick=()=>{C().catch(l=>T(l.message))})},u=document.getElementById("actEdit");u&&(u.onclick=()=>a.onEditTask(e,r.detail.attachments||[]));let f=document.getElementById("detailTaskAttSection"),d=document.getElementById("detailTaskAttGallery"),c=r.detail.attachments||[];d&&c.length>0&&es(d,c,n,{onDelete:async q=>{await n.deleteAttachment(q.id),T(`已移除附件：${q.fileName}`),await a.onRefresh()}});let m=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=r.detail.workspaceFiles||[],I=e.walkthroughDocPath?g.find(q=>q.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(q=>q.role==="walkthrough"),F=e.planDocPath?g.find(q=>q.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(q=>q.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(q=>{q.onclick=()=>{let C=q.dataset.openTestLog;C&&a.onOpenTestLogFile(C)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let M=async()=>{let q=await n.openTaskStorageFolder(e.id);T(q.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",M),o("detailOpenStorageDirBtn",M);let $=document.getElementById("detailCopyStorageDirBtn");$&&r.detail.storageDirPath&&($.onclick=()=>gt(r.detail.storageDirPath,"已复制工单存储空间目录"));let S=document.getElementById("detailReadWalkthroughBtn");S&&I&&(S.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let N=document.getElementById("detailEditWalkthroughBtn");N&&(N.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let z=r.detail.governance?.latestParentAuditReportPath||null,b=document.getElementById("detailReadParentAuditBtn");b&&z&&(b.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:z,mode:"preview",readOnly:!0}));let L=document.getElementById("detailApproveParentAuditBtn");L&&(L.onclick=()=>{(async()=>{if(await Ye(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){L.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),T(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(C){T(`记录父单审计失败：${C.message}`),L.disabled=!1}}})()});let P=document.getElementById("detailReadPlanBtn");P&&F&&(P.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:F.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let W=document.getElementById("detailReadParentContextBtn"),j=r.detail.parentContext;W&&j?.sharedContextDocRelativePath&&(W.onclick=()=>a.onOpenDocument({taskId:j.parentTaskId,taskTitle:j.parentTitle,relativePath:j.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let X=document.getElementById("detailNewDocBtn");if(X&&(X.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),f&&(f.querySelectorAll("[data-ws-open]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsOpen||"",U=q.dataset.wsIstext==="1";C&&(U?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"preview",readOnly:!m,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,C).catch(l=>T(`下载失败：${l.message}`)))}}),f.querySelectorAll("[data-ws-preview]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsPreview||"";C&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"preview",readOnly:!m,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-edit]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsEdit||"";C&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-open-img]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsOpenImg||"",U=g.find(l=>l.relativePath===C);!C||!U||n.getTaskFileUrl(e.id,C,U.mimeType).then(l=>{let p={id:U.attachmentId||`file:${e.id}:${C}`,taskId:e.id,ownerKind:"Task",fileName:U.fileName,mimeType:U.mimeType,sizeBytes:U.sizeBytes,isImage:!0,storagePath:U.storagePath,relativePath:U.relativePath,createdAtUtc:U.updatedAtUtc,downloadUrl:l};ws(p,n,l)}).catch(l=>T(`预览图片失败：${l.message}`))}}),f.querySelectorAll("[data-ws-download]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsDownload||"";C&&n.downloadTaskFile(e.id,C).catch(U=>T(`下载失败：${U.message}`))}}),f.querySelectorAll("[data-ws-delete]").forEach(q=>{q.onclick=()=>{let C=q.dataset.wsDelete||"";C&&n.deleteTaskFile(e.id,C).then(()=>(T(`已删除文件：${C}`),a.onRefresh())).catch(U=>T(`删除失败：${U.message}`))}})),m&&f){let q=async v=>{if(v.length!==0)try{let R=await bs(v,n,{taskId:e.id,maxCount:50,currentCount:c.length});R.length>0&&(T(`已为工单 #${e.id} 添加 ${R.length} 个附件`),await a.onRefresh())}catch(R){T(`上传附件失败：${R.message}`)}};In(f,v=>{q(v)});let C=document.getElementById("detailAddImgBtn"),U=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");C&&l&&(C.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let v=l.files?Array.from(l.files):[];v.length>0&&q(v)}),U&&p&&(U.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let v=p.files?Array.from(p.files):[];v.length>0&&q(v)})}let Z=document.getElementById("actCreateSub");Z&&(Z.onclick=()=>a.onCreateSubtask(e.id));let w=document.getElementById("copySessionBtn");w&&(w.onclick=()=>gt(t,"已复制会话标识"));let A=document.getElementById("toggleArchivedSubsBtn");A&&(A.onclick=()=>{Es.has(e.id)?Es.delete(e.id):Es.add(e.id),Da(r,n,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(q=>{q.onclick=()=>a.onSelectTask(Number(q.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(q=>{q.onclick=C=>{C.stopPropagation(),a.onSelectTask(Number(q.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),T(`工单 #${e.id} 已发布`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),T(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),T(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),T(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),T(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}catch(q){if(!await gn(q,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>a.onRefresh()}))throw q}}),o("actMerge",async()=>{let q=await n.submitForMerge(e.id,"人工手动触发交付",!0);q?.blockedByMissingTestVerification||q?.blockedByUnreadMessages?T(String(q.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):T(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),T(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let E=document.getElementById("wfRetryMode");E&&(E.onchange=()=>{ra.set(e.id,E.value)}),o("actRetry",async()=>{let q=E?.value||ra.get(e.id);await n.retryTask(e.id,q),T(`工单 #${e.id} 已重新激活${q?` (${q})`:""}`),await a.onRefresh()}),o("actWorkflowAbort",async()=>{await Ye(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),T(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),T(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),o("actArchive",async()=>{let q=await n.archiveTask(e.id,!0,!1);T(q.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let q=await n.archiveTask(e.id,!0,!0);T(q.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let q=await n.archiveTask(e.id,!1,!1);T(q.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let q=await n.archiveTask(e.id,!1,!0);T(q.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),o("actCancel",async()=>{let q=document.getElementById("cancelPolicy").value,C=document.getElementById("cancelCleanWt").checked,U=await n.cancelTask(e.id,q,C),l=Array.isArray(U?.cancelled)?U.cancelled.length:Array.isArray(U?.cancelledIds)?U.cancelledIds.length:1;T(l>1?`工单 #${e.id} 及关联的 ${l-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),T("已全部标为已确认"),await a.onRefresh()})}function Kr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Gr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=gs(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` · ${et(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${s(r||"：-")}</span>
      </div>
      ${i}
    </div>
  `}function Jr(e,t,n){let a=n?.preview,r=Array.isArray(t?.executions)?t.executions:[],i=new Map;for(let c of r)i.set(c.stepId,c);let o=[];if(a?.nodes?.length)for(let c of a.nodes)o.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let h of r)h.stepId.includes("/")&&c.has(h.stepId.split("/")[0])||c.has(h.stepId)||(c.add(h.stepId),o.push({id:h.stepId,label:h.stepId,kind:h.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let u=t?.run?.currentStepId||"",f=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((c,h)=>{let m=i.get(c.id),g=u===c.id,I=m?.status||"Pending";g&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?I="WaitingApproval":g&&f==="WaitingVerify"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingVerify")&&(I="WaitingVerify"):g&&f==="WaitingMerge"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingMerge")&&(I="WaitingMerge"):g&&(f==="Running"||e.status==="Running")&&(!m||m.status==="Pending"||m.status==="Running")&&(I="Running");let F=rn(I),x=m&&(m.globalAttempt>1||m.loopIteration>0)?`<span class="wf-step-iter">#${m.globalAttempt}${m.loopIteration>0?`/L${m.loopIteration}`:""}</span>`:"",M="";if(c.kind.toLowerCase()==="parallel"){let $=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(r.filter(S=>S.stepId.startsWith(`${c.id}/`)).map(S=>S.stepId))];$.length>0&&(M=`<span class="wf-step-iter">⑂${$.filter(N=>{let z=i.get(N);return z&&(z.status==="Completed"||z.status==="Done"||z.status==="Skipped")}).length}/${$.length}</span>`)}return`
      ${h>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${F.cls}${g?" is-current":""}" title="${s(`${c.id} (${c.kind}) · ${F.label}`)}">
        <span class="wf-step-icon">${F.icon}</span>
        <span class="wf-step-name">${s(c.label)}</span>
        <span class="wf-step-kind">${s(c.kind)}</span>
        ${M}
        ${x}
      </div>
    `}).join("")}</div>`}function Qr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",a=Array.isArray(e.executions)?e.executions:[],r=n?a.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&r.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let u=rn(o.status);return`<span class="tag ${u.cls}" title="${s(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${u.icon} ⑂ ${s(o.branchId)}${o.model?` (${s(o.model)})`:""}${o.sessionId?` · ${s(o.sessionId.slice(0,6))}`:""}</span>`}):r.map(o=>{let u=rn(o.status),f=o.stepId.slice(n.length+1);return`<span class="tag ${u.cls}" title="${s(`${o.stepId} · ${u.label}`)}">${u.icon} ⑂ ${s(f)}${o.model?` (${s(o.model)})`:""}${o.verdict?` · ${s(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function Yr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],i=n.map(([u,f])=>{let d=a.find(h=>h.loopKey===u||h.subflowDomainId===u||h.stepId===u),c=d?` / ${d.maxIterations} (超限→${d.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(u)}">🔁 ${s(u)}: ${f}${s(c)}</span>`});if(i.length===0&&r.length===0)return"";let o=r.slice(-12).reverse().map(u=>{let f=rn(u.status),d=u.transitionEdgeKind?`边:${u.transitionEdgeKind}`:"",c=u.verdict?`结论:${u.verdict}`:"",h=u.nextStepId?`→ ${u.nextStepId}`:"",m=u.loopIteration>0?`循环#${u.loopIteration}`:`第${u.globalAttempt}次`,g=u.error||u.summary||"",I=u.endedAtUtc?ft(Math.max(0,(new Date(u.endedAtUtc).getTime()-new Date(u.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${f.cls}">${f.icon} ${s(u.stepId)}</span>
        <span class="tag">${s(u.stepKind)}</span>
        <span class="tag">${s(m)}</span>
        ${d?`<span class="tag tag-plan">${s(d)}</span>`:""}
        ${c?`<span class="tag">${s(c)}</span>`:""}
        ${h?`<span class="tag">${s(h)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(I)}</span>
        ${g?`<div class="wf-exec-note">${s(g)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${o?`<div class="wf-exec-list">${o}</div>`:""}
    </div>
  `}function Wa(e,t,n,a,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",Bn="";return}let u=i.querySelector("#humanCompleteSummary");u&&xs.set(o.id,u.value);let f=i.querySelector("#humanCompleteCommit");f&&Ts.set(o.id,f.value);let d=i.querySelector("#humanAssistInstruction");d&&Ms.set(o.id,d.value);let c=i.querySelector("#humanAssistAdapter");c&&ta.set(o.id,c.value);let m=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(v=>v.status!=="Done"&&v.status!=="Cancelled"),g=o.status==="Done"||o.status==="Cancelled",I=o.status==="Waiting"&&o.waitKind==="HumanAction",F=!g&&(I||o.status==="Failed"),x=ss.has(o.id),M=a.adapters||[],$=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:m.map(v=>v.taskId),assistExpanded:x,adapters:M.map(v=>`${v.name}:${v.isAvailable?1:0}`)});if($===Bn&&i.children.length>0)return;Bn=$;let S=o.description?.trim()?Xn(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',N=xs.get(o.id)??"",z=Ts.get(o.id)??"",b=Ms.get(o.id)??"",L=ta.get(o.id)??"",P=[`<option value=""${L?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...M.map(v=>{let R=v.displayName||v.name;return`<option value="${s(v.name)}"${L===v.name?" selected":""}>${s(R)}（${v.isAvailable?"就绪":"未连"}）</option>`})].join(""),W=I?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${m.map(v=>`#${v.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",j=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${s(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${s(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",X=g?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${s(W)}</div>
            <div class="text-muted" style="font-size:11.5px;margin-top:2px;">
              本工单为【人工参与】关卡，不自动调度 AI，且禁止 AI 通过 CLI/MCP 自动完单。
            </div>
          </div>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="humanAssistToggleBtn" title="拉起一个 AI 会话协助调整上下游工单、修改计划或排查前置成果问题">
              🤖 ${x?"收起 AI 协助面板":"拉起 AI 会话进行调整"}
            </button>
          </div>
        </div>
        ${j}
        ${F?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${s(N)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${s(z)}" placeholder="留空表示无代码提交" />
              </label>
              <button type="button" class="btn btn-success" id="humanCompleteBtn" style="height:34px;flex-shrink:0;">✓ 确认完成并解锁下游</button>
            </div>
          </div>
        `:""}
        ${x?`
          <div class="human-assist-box" id="humanAssistBox">
            <div class="human-assist-box-head">
              <span>🤖 拉起 AI 协助会话（不改变本单待人工状态，不创建 Worktree）</span>
            </div>
            <label class="field">
              <span>补充指示（可选：告诉 AI 需要修改哪些下游工单、调整计划或核查什么问题）</span>
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${s(b)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${P}</select>
              </label>
              <button type="button" class="btn btn-primary btn-sm" id="humanAssistLaunchBtn" style="height:32px;flex-shrink:0;">🚀 立即拉起 AI 协助会话</button>
            </div>
          </div>
        `:""}
      </div>
    `;i.innerHTML=`
    <div class="human-guide-card">
      <div class="human-guide-head">
        <div class="human-guide-title">
          <span class="tag tag-manual">👤 人工参与</span>
          <span>人工操作说明</span>
        </div>
        <span class="text-faint" style="font-size:11px;">Markdown 渲染</span>
      </div>
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${S}</div>
    </div>
    ${X}
  `;let Z=i.querySelector("#humanGuideMarkdownBody");Z&&Z.querySelectorAll("a.md-rel-link").forEach(v=>{v.onclick=R=>{R.preventDefault();let H=v.dataset.mdRelLink;H&&n.onOpenDocument({taskId:o.id,relativePath:H,readOnly:g||!!o.isArchived})}});let w=i.querySelector("#humanCompleteSummary");w&&(w.oninput=()=>xs.set(o.id,w.value));let A=i.querySelector("#humanCompleteCommit");A&&(A.oninput=()=>Ts.set(o.id,A.value));let E=i.querySelector("#humanAssistInstruction");E&&(E.oninput=()=>Ms.set(o.id,E.value));let q=i.querySelector("#humanAssistAdapter");q&&(q.onchange=()=>ta.set(o.id,q.value));let C=i.querySelector("#humanCopyAssistSessionBtn");C&&r&&(C.onclick=()=>gt(r,"已复制协助会话标识"));let U=i.querySelector("#humanAssistToggleBtn");U&&(U.onclick=()=>{ss.has(o.id)?ss.delete(o.id):ss.add(o.id),Wa(e,t,n,a,r)});let l=i.querySelector("#humanCompleteBtn");l&&(l.onclick=()=>{(async()=>{let v=(w?.value||"").trim()||"人工确认完成",R=(A?.value||"").trim()||void 0;l.disabled=!0,l.textContent="提交中...";try{await t.completeTask(o.id,v,R),xs.delete(o.id),Ts.delete(o.id),ss.delete(o.id),Bn="",T(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(H){T(`确认完成失败：${H.message}`),l.disabled=!1,l.textContent="✓ 确认完成并解锁下游"}})()});let p=i.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let v=(E?.value||"").trim()||void 0,R=(q?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let H=await t.launchAssistSession(o.id,{instruction:v,adapterName:R});Ms.delete(o.id),Bn="",T(`已拉起 AI 协助会话：${H.sessionTitle||H.sessionId}（${H.adapterName}）`),await n.onRefresh()}catch(H){T(`拉起 AI 协助会话失败：${H.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Wn(e,t,n,a,r){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId))){ca(),i.innerHTML="",delete i.dataset.wfSig;return}let f=o.workflowRunId||"",d=f?Yt.get(f):void 0,c=f?Cs.get(f):void 0,h=f?is.get(f):void 0,m=Array.isArray(d?.executions)?d.executions:[],g=o.workflowId?ia.get(o.workflowId):void 0,I=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",F=f?Nn(f,d):"",M=(F?bn.get(F):void 0)||d?.pendingApproval||null,$=F?wn.get(F):void 0,S=d?.maxTotalSteps||g?.preview?.maxTotalSteps||50,N=JSON.stringify({taskId:o.id,status:o.status,waitKind:o.waitKind,waitReason:o.waitReason,workflowId:o.workflowId,runId:f,runStatus:d?.run?.status,currentStepId:d?.run?.currentStepId,currentExecutionId:d?.run?.currentExecutionId,currentRound:d?.run?.currentRound,budgetExceeded:d?.run?.budgetExceededTriggered,activeBranches:d?.run?.activeParallelBranches?.map(w=>`${w.branchId}:${w.status}:${w.sessionId||""}`),totalSteps:d?.run?.totalStepsExecuted,maxSteps:S,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!g?.preview?.nodes?.length,approvalStep:M?.stepId,approvalNonce:M?.approvalNonce||"",requireNoteOnReject:!!M?.requireNoteOnReject,approvalErr:$,analyticsRounds:c?.rounds?.length??-1,analyticsTokens:c?`${c.totalInputTokens}:${c.totalOutputTokens}:${c.totalCachedTokens}:${c.totalEstimatedCostUsd}`:"",analyticsErr:h||"",viewMode:ea});if(i.dataset.wfSig===N)return;let z=document.getElementById("wfApprovalNote");z&&f&&Ss.set(f,z.value),ca(),i.dataset.wfSig=N;let b="";if(I&&f){let w=M?.approvalNonce||"",A=M?.prompt||o.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",E=Ss.get(f)||"";b=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(M?.stepId||d?.run?.currentStepId||"approval")}</span>
            ${M?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(A)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${M?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(E)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${w?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":$?`获取审批凭证失败：${s($)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${w?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${w?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${w?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let L=d?.run?.totalStepsExecuted??0,P=d?.run?.status||(o.workflowRunId?"加载中…":"待启动"),W=d?.run?.currentRound??(c?.rounds?.length||0),j=!!g?.preview?.nodes?.length,X=j&&ea==="graph",Z=f?Ks(c,{loading:!c&&!h,error:h,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:d?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${b}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(o.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(P)}</strong>
            · 步数 ${L}/${S}
            ${W>0?` · 轮次 <strong>R${W}</strong>`:""}
            ${d?.run?.currentStepId?` · 当前 <code>${s(d.run.currentStepId)}</code>`:""}
          </span>
          ${j?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${X?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${X?'<div id="detailWfGraphHost"></div>':Jr(o,d,g)}
      ${Qr(d)}
      ${Yr(d,g)}
      ${Z}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{ea=ea==="graph"?"strip":"graph",delete i.dataset.wfSig,Wn(e,t,n,a,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{f&&(Ls.delete(f),is.delete(f),t.getWorkflowAnalytics({runId:f,includeRounds:!0}).then(w=>{Cs.set(f,w),Ls.set(f,Date.now()),Vt===o.id&&(delete i.dataset.wfSig,Wn(e,t,n,a,r))}).catch(w=>{is.set(f,w.message),Vt===o.id&&(delete i.dataset.wfSig,Wn(e,t,n,a,r))}))}),X&&g?.preview){let w=document.getElementById("detailWfGraphHost");w&&(Is=ns(w,{mode:"runtime",direction:"LR",readOnly:!0}),Is.render(Hn(g.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:d?.run,executions:m,currentPrompt:d?.currentPrompt,isApprovalWait:I,onOpenArtifact:A=>{n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:A,mode:"preview"})}}}))}if(I&&f){let w=document.getElementById("wfApprovalNote");w&&(w.oninput=()=>{Ss.set(f,w.value)});let A=()=>{Bs(f);let l=Nn(f,Yt.get(f));t.getWorkflowApproval(f).then(p=>{bn.set(l,p),wn.delete(l);try{Wn(e,t,n,a,r)}catch(v){T(`刷新工作流视图失败：${v.message}`)}}).catch(p=>{wn.set(l,p.message);try{Wn(e,t,n,a,r)}catch{}})},E=document.getElementById("actWfRefreshApproval");E&&(E.onclick=A);let q=async l=>{let p=document.getElementById("actWfApprove"),v=document.getElementById("actWfReject");try{let R=Yt.get(f),H=Nn(f,R),y=bn.get(H)||R?.pendingApproval,D=y?.approvalNonce;if(!D){T("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let B=document.getElementById("wfApprovalNote"),V=B?.value.trim()||void 0;if(!l&&y?.requireNoteOnReject&&!V){T("该审批步骤要求驳回时必须填写原因说明"),B?.focus();return}p&&(p.disabled=!0),v&&(v.disabled=!0),await t.resolveWorkflowApproval(f,{approved:l,approvalNonce:D,note:V,expectedTaskRevision:o.revision}),Ss.delete(f),Bs(f),Ps.delete(f),T(l?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(R){await gn(R,{actionLabel:`工作流审批（工单 #${o.id}）`,onRefresh:()=>n.onRefresh()})||T(`工作流审批操作失败：${R.message}`),Bs(f),Ps.delete(f),A(),p&&(p.disabled=!1),v&&(v.disabled=!1)}},C=document.getElementById("actWfApprove");C&&(C.onclick=()=>{q(!0)});let U=document.getElementById("actWfReject");U&&(U.onclick=()=>{q(!1)})}}async function Xr(e,t,n,a,r){let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId)))return;let u=[];if(i.workflowId&&!ia.has(i.workflowId)){let d=`preview:${i.workflowId}`;Qt.has(d)||(Qt.add(d),u.push(t.validateWorkflow(i.workflowId).then(c=>(ia.set(i.workflowId,c),!0)).catch(()=>!1).finally(()=>{Qt.delete(d)})))}let f=!1;if(i.workflowRunId){let d=i.workflowRunId,c=Yt.get(d),h=Ps.get(d)||0,m=["Done","Cancelled"].includes(i.status);if(!c||!m&&Date.now()-h>3e3){let $=`run:${d}`;Qt.has($)||(Qt.add($),Ps.set(d,Date.now()),u.push(t.getWorkflowRun(d).then(S=>{if(!S?.run)return!1;if(Yt.set(d,S),S.run.status!=="WaitingApproval"&&!S.run.waitingApproval)Bs(d);else if(S.pendingApproval?.approvalNonce){let N=Nn(d,S);bn.set(N,S.pendingApproval),wn.delete(N)}return f=!0,!0}).catch(()=>!1).finally(()=>{Qt.delete($)})))}let I=Cs.get(d),F=Ls.get(d)||0;if(!I||!m&&Date.now()-F>5e3){let $=`analytics:${d}`;Qt.has($)||(Qt.add($),Ls.set(d,Date.now()),u.push(t.getWorkflowAnalytics({runId:d,includeRounds:!0}).then(S=>(Cs.set(d,S),is.delete(d),!0)).catch(S=>(is.set(d,S.message),!0)).finally(()=>{Qt.delete($)})))}if(i.status==="Waiting"&&i.waitKind==="WorkflowApproval"){let $=Yt.get(d),S=Nn(d,$),N=!!($?.pendingApproval?.approvalNonce||bn.get(S)?.approvalNonce),z=`approval:${S}`;!N&&!Qt.has(z)&&(Qt.add(z),u.push(t.getWorkflowApproval(d).then(b=>{let L=Nn(d,Yt.get(d));return bn.set(L,b),wn.delete(L),!0}).catch(b=>{let L=Nn(d,Yt.get(d));return wn.set(L,b.message),!0}).finally(()=>{Qt.delete(z)})))}else Bs(d)}if(u.length!==0)try{let d=await Promise.all(u);if(Vt!==i.id)return;d.some(Boolean)&&(f?Da(e,t,n,a,r):(Wa(e,t,n,a,r),Wn(e,t,n,a,r),ua(e,t,n),Fn(e,t,n)))}catch(d){T(`同步工作流详情失败：${d.message}`)}}function ua(e,t,n){let a=document.getElementById("detailSlotGovernance");if(!a)return;let r=e.detail.task,o=e.detail.governance?.pendingExpandCount??0;if(o<=0){Dn.delete(r.id),a.innerHTML="";return}let u=Dn.get(r.id);!u&&!na.has(r.id)&&(na.add(r.id),t.getTaskGovernance(r.id).then(d=>{Dn.set(r.id,d),Vt===r.id&&ua(e,t,n)}).catch(()=>{}).finally(()=>{na.delete(r.id)}));let f=u?u.pendingScopeRevisions&&u.pendingScopeRevisions.length>0?u.pendingScopeRevisions:(u.scopeRevisions||[]).filter(d=>d.status==="Pending"):[];a.innerHTML=`
    <div class="section" style="border-color:color-mix(in srgb, var(--warn) 60%, var(--border));">
      <div class="section-head">
        <h3>⚠ 待审批扩范围申请（${o} · r${r.revision??1}）</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${f.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':f.map(d=>`
            <div class="checkpoint-row" style="margin-top:4px;">
              <div style="min-width:0;flex:1;">
                <div><strong>申请 #${d.id}</strong> · <span class="mono">${s((d.addedPaths||[]).join(", "))}</span></div>
                ${d.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${s(d.reason)}</div>`:""}
              </div>
              <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${d.id}">✓ 批准扩范围</button>
            </div>
          `).join("")}
    </div>
  `,a.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{Dn.delete(r.id),ua(e,t,n)}),a.querySelectorAll("[data-approve-scope-id]").forEach(d=>{d.addEventListener("click",()=>{let c=Number(d.dataset.approveScopeId);d.disabled=!0,(async()=>{try{await t.approveExpandScope(r.id,{pendingRevisionId:c,expectedRevision:r.revision}),Dn.delete(r.id),T(`工单 #${r.id} 扩范围申请 #${c} 已批准`),await n.onRefresh()}catch(h){await gn(h,{actionLabel:`批准工单 #${r.id} 扩范围申请 #${c}`,onRefresh:async()=>{Dn.delete(r.id),await n.onRefresh()}})||T(`批准扩范围失败：${h.message}`),d.disabled=!1}})()})})}function Fn(e,t,n){let a=document.getElementById("detailSlotCheckpoints");if(!a)return;let r=e.detail.task,i=os.has(r.id),o=yn.get(r.id);i&&!o&&!sa.has(r.id)&&(sa.add(r.id),t.listCheckpoints(r.id).then(d=>{yn.set(r.id,Array.isArray(d?.checkpoints)?d.checkpoints:[]),Vt===r.id&&Fn(e,t,n)}).catch(()=>{yn.set(r.id,[]),Vt===r.id&&Fn(e,t,n)}).finally(()=>{sa.delete(r.id)}));let u=o||[],f=r.executionMode==="PlanOnly";a.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${o?` · ${u.length}`:""}）</h3>
        <div class="action-bar" style="gap:5px;">
          ${i?'<button type="button" class="btn btn-xs" id="actRefreshCheckpoints">刷新</button>':""}
          <button type="button" class="btn btn-xs" id="actToggleCheckpoints">${i?"收起":"展开管理 / 回滚"}</button>
        </div>
      </div>
      ${i?`
        <div class="action-bar" style="margin-bottom:6px;">
          <input id="detailCheckpointLabelInput" type="text" placeholder="可选检查点标签（如 before-fix）" style="flex:1;min-width:160px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 8px;font-size:12px;" />
          <button type="button" class="btn btn-primary btn-xs" id="actSaveCheckpoint">+ 保存检查点</button>
        </div>
        ${f?'<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>':""}
        ${o?u.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${u.map(d=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${s(d.checkpointId)}</strong>
                      ${d.label?` · ${s(d.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${d.changedFileCount} 文件 · ${s(et(d.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${s(d.checkpointId)}" ${f?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,a.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{os.has(r.id)?os.delete(r.id):os.add(r.id),Fn(e,t,n)}),a.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{yn.delete(r.id),Fn(e,t,n)}),a.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,c),yn.delete(r.id),T(`工单 #${r.id} 已保存检查点`),Fn(e,t,n)}catch(h){T(`保存检查点失败：${h.message}`)}})()}),a.querySelectorAll("[data-rollback-cp]").forEach(d=>{d.addEventListener("click",()=>{let c=d.dataset.rollbackCp||"";c&&(d.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,c,!1),yn.delete(r.id),T(`工单 #${r.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(h){await Wo(h,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,c,!0),yn.delete(r.id),T(`工单 #${r.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await gn(h,{actionLabel:`回滚工单 #${r.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||T(`回滚检查点失败：${h.message}`),d.disabled=!1}})())})})}function Zr(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${s(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function zo(e,t){let n=document.getElementById("detailSteeringSection"),a=document.getElementById("detailSteeringHeading"),r=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),o=document.getElementById("detailSteeringList"),u=document.getElementById("steerTaskForm");if(!n||!a||!r||!i||!o)return;let f=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,d=la.get(e.id),c=Date.now(),h=da.get(e.id)??0;!aa.has(e.id)&&(!d||c-h>=5e3)&&(aa.add(e.id),da.set(e.id,c),t.listSteeringNotes(e.id).then(I=>{la.set(e.id,I),Vt===e.id&&zo(e,t)}).catch(()=>{}).finally(()=>{aa.delete(e.id)}));let m=d?.notes??[],g=d?.pendingCount??m.filter(I=>!I.consumedAtUtc).length;if(f&&m.length===0){n.classList.add("hidden");return}n.classList.remove("hidden"),a.textContent=g>0?`补充指令（下一步生效 · 待消费 ${g}）`:`补充指令（下一步生效 · 共 ${m.length}）`,r.textContent=d?.adapterName?`${d.adapterName}${d.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",d&&d.supportsLiveSteering===!1&&d.steeringDegradationReason?i.textContent=`ℹ ${d.steeringDegradationReason}`:d&&d.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",u&&u.classList.toggle("hidden",f),o.innerHTML=m.length>0?m.map(I=>`
        <div class="msg-item ${I.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${s(I.author||"human")}</strong> · <span class="tag">#${I.id} · r${I.baseRevision}</span> ${Zr(I)}</span>
            <span class="text-muted">${et(I.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${s(I.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}var pa=`# 改动总结（Walkthrough）

## 一、核心结论
- **解决了什么问题**：用 1~2 句直白说明本次变更的起因与目标。
- **最终效果**：简述上线/合入后的实际表现与影响面。

## 二、核心设计与关键实现
1. **机制 / 模块拆解**：说明新增或调整了哪些模块、数据流如何衔接。
2. **边界与兼容性处理**：说明异常路径、旧数据/旧配置兼容及回退保护。

## 三、涉及文件与改动对照
| 文件 | 改动摘要 |
| --- | --- |
| \`path/to/file.cs\` | 说明该文件的关键变化 |

## 四、验证方式与实测结果
- 构建命令：\`dotnet build ...\`（0 警告 0 错误）
- 测试命令：\`dotnet test ...\`（全部通过，说明新增/更新的关键用例）

## 五、效果截图与运行证据（可选）
<!-- 将截图拖拽或粘贴到编辑器，会自动存入 ./assets/ 并生成相对路径引用 -->
`,Ko=`# 实现方案（Plan）

## 一、目标与范围
- **目标**：
- **不涉及范围**：

## 二、方案设计
1. **数据模型与存储**
2. **核心流程与接口**
3. **前端交互 / 表现**

## 三、风险点与测试影响面
- **受影响既有测试**：
- **新增测试计划**：
`;function Go(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),u=document.getElementById("docModeEditBtn"),f=document.getElementById("docInsertWtTplBtn"),d=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),h=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),I=document.getElementById("docPreviewPane"),F=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),M=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),N=document.getElementById("closeDocViewerBtn"),z=0,b="",L=null,P="preview",W=!1,j=!1,X="",Z="",w,A=()=>t.classList.contains("hidden")||W||P!=="edit"?!1:x.value!==Z||r.value.trim()!==X,E=async(y,D)=>{if(i)try{let V=((await e.listTaskFiles(y)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',...V.map(ee=>`<option value="${s(ee.relativePath)}">${s(ee.relativePath)}</option>`)].join(""),D&&V.some(ee=>ee.relativePath.toLowerCase()===D.toLowerCase())){let ee=V.find(O=>O.relativePath.toLowerCase()===D.toLowerCase());i.value=ee?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},q=(y,D)=>{y.querySelectorAll("img[data-md-rel-img]").forEach(B=>{let V=B.dataset.mdRelImg||"";V&&e.getTaskFileUrl(D,V).then(ee=>{B.src=ee,B.style.cursor="zoom-in",B.onclick=()=>{let O={id:`file:${D}:${V}`,ownerKind:"Task",fileName:V.split("/").pop()||V,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:V,createdAtUtc:"",downloadUrl:ee};ws(O,e,ee)}}).catch(()=>{B.alt=`[图片未找到: ${V}]`})}),y.querySelectorAll("a[data-md-rel-link]").forEach(B=>{B.onclick=V=>{V.preventDefault();let ee=B.dataset.mdRelLink||"";if(!ee)return;let O=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(O)?R({taskId:D,taskTitle:b,relativePath:ee,mode:"preview",readOnly:W,onSaved:w}):e.downloadTaskFile(D,ee).catch(ae=>T(`下载失败：${ae.message}`))}})},C=()=>{let y=(r.value||L?.relativePath||"").trim(),D=x.value;!y||/\.(md|markdown)$/i.test(y)?(I.innerHTML=D.trim()?`<article class="md-body">${Xn(D,{currentRelativePath:y})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',q(I,z)):I.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(y)}</span></div><pre><code>${s(D)}</code></pre></div>`},U=()=>{let y=!W;u.classList.toggle("hidden",!y),M.classList.toggle("hidden",!y||P!=="edit"),f.classList.toggle("hidden",!y||P!=="edit"),d.classList.toggle("hidden",!y||P!=="edit"),g.classList.toggle("hidden",!y||P!=="edit"),o.classList.toggle("active",P==="preview"),u.classList.toggle("active",P==="edit"),r.readOnly=!y||!j&&P==="preview",P==="preview"?(I.classList.remove("hidden"),F.classList.add("hidden"),C()):(I.classList.add("hidden"),F.classList.remove("hidden"),x.focus())},l=y=>{let D=x.selectionStart??x.value.length,B=x.selectionEnd??x.value.length,V=x.value.slice(0,D),ee=x.value.slice(B);x.value=`${V}${y}${ee}`;let O=D+y.length;x.selectionStart=O,x.selectionEnd=O,x.focus()},p=async y=>{if(!z||W||y.length===0)return;let D=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let B of y)try{let V=(B.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=D?`${D}/assets/${V}`:`assets/${V}`,O=await e.uploadAttachment(B,{taskId:z,relativePath:ee,overwrite:!0}),Q=O.relativePath||ee,ae=D&&Q.startsWith(`${D}/`)?`./${Q.slice(D.length+1)}`:`./${Q}`,K=O.isImage?`
![${O.fileName}](${ae})
`:`
[${O.fileName}](${ae})
`;l(K),T(`已写入工单空间并插入相对路径：${Q}`)}catch(V){T(`上传资源失败：${V.message}`)}},v=async()=>{let y=r.value.trim();if(!y){T("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}M.disabled=!0;try{let D=await e.writeTaskTextFile(z,y,{content:x.value,markAsPlan:h.checked,markAsWalkthrough:m.checked});L=D.file,j=!1,r.value=D.file.relativePath,X=D.file.relativePath,Z=x.value,a.textContent=D.file.storagePath,T(`已保存 ${D.file.relativePath}`),E(z,D.file.relativePath),w&&await w(),P="preview",U()}catch(D){T(`保存文档失败：${D.message}`)}finally{M.disabled=!1}},R=async y=>{try{if(z=y.taskId,b=y.taskTitle,W=!!y.readOnly,w=y.onSaved,L=null,n.textContent=`工单 #${y.taskId} 文档工作台 · ${y.taskTitle}`,h.checked=!!y.defaultMarkAsPlan,m.checked=!!y.defaultMarkAsWalkthrough,E(y.taskId,y.relativePath),y.relativePath){r.value=y.relativePath,a.textContent="加载中...",I.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Ve("docViewerModal");try{let D=await e.readTaskTextFile(y.taskId,y.relativePath);if(!D?.file)throw new Error("文档元数据缺失");L=D.file,j=!1,r.value=D.file.relativePath,a.textContent=D.file.storagePath,x.value=D.content??"",X=D.file.relativePath,Z=D.content??"",h.checked=y.defaultMarkAsPlan||D.file.role==="plan",m.checked=y.defaultMarkAsWalkthrough||D.file.role==="walkthrough",P=W?"preview":y.mode||"preview"}catch(D){!W&&y.mode==="edit"?(j=!0,x.value=y.initialTemplate==="walkthrough"?pa:y.initialTemplate==="plan"?Ko:"",X=r.value.trim(),Z=x.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",P="edit"):(I.innerHTML=`<div class="banner banner-err">读取文档失败：${s(D.message)}</div>`,P="preview")}}else j=!0,r.value=y.initialTemplate==="walkthrough"?"walkthrough.md":y.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=y.initialTemplate==="walkthrough"?pa:y.initialTemplate==="plan"?Ko:`# 文档标题

`,X=r.value.trim(),Z=x.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",P=W?"preview":"edit",Ve("docViewerModal");U()}catch(D){T(`打开文档失败：${D.message}`)}},H=()=>{He("docViewerModal")};return Je({id:"docViewerModal",onClose:H,hasUnsavedChanges:A,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let y=i.value;if(!(!y||!z)){if(A()){T("当前文档有未保存修改，请先保存后再切换文件"),i.value=L?.relativePath||"";return}R({taskId:z,taskTitle:b,relativePath:y,mode:"preview",readOnly:W,onSaved:w})}}),o.onclick=()=>{P="preview",U()},u.onclick=()=>{W||(P="edit",U())},f.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?l(`

${pa}`):x.value.trim()||(x.value=pa),m.checked=!0,r.value.trim()||(r.value="walkthrough.md")},d.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let y=c.files?Array.from(c.files):[];y.length>0&&p(y)},In(x,y=>{p(y)}),x.addEventListener("paste",y=>{let D=Zn(y.clipboardData);D.length>0&&(y.preventDefault(),p(D))}),x.addEventListener("keydown",y=>{(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),!W&&P==="edit"&&v())}),M.onclick=()=>{v()},$.onclick=()=>{let y=L?.storagePath||r.value.trim();y&&gt(y,"已复制文档路径")},S.onclick=()=>{let y=L?.relativePath||r.value.trim();!y||!z||e.downloadTaskFile(z,y).catch(D=>T(`下载失败：${D.message}`))},N.onclick=H,{openDocument:R,close:H}}function Qo(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,a]of Object.entries(e.properties))a.default!==void 0?t[n]=structuredClone(a.default):a.type==="object"?t[n]=Qo(a):a.type==="boolean"?t[n]=!1:a.type==="array"&&(t[n]=[]);return t}function el(e,t){let n=e;for(let a of t){if(!n||typeof n!="object")return;n=n[a]}return n}function As(e,t,n){let a=e;for(let i=0;i<t.length-1;i++){let o=t[i];(!a[o]||typeof a[o]!="object"||Array.isArray(a[o]))&&(a[o]={}),a=a[o]}let r=t[t.length-1];n===void 0?delete a[r]:a[r]=n}function Jo(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),a=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),r=Date.now().toString(36);return`ui_${n}_${a}_${r}`}function Yo(e,t,n=[]){let a=e.properties||{},r=new Set(e.required||[]),i=Object.entries(a);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([o,u])=>{let f=[...n,o],d=f.join("."),c=r.has(o),h=u.title||o,m=c?' <span style="color:var(--danger);">*</span>':"",g=el(t,f),I=u.description?`<span class="text-faint" style="font-size:11px;">${s(u.description)}</span>`:"";if(u.type==="object"&&u.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${s(h)}${m}</legend>
          ${I}
          ${Yo(u,t,f)}
        </fieldset>`;if(u.type==="boolean"){let x=!!(g??u.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${s(d)}" data-ext-type="boolean" ${x?"checked":""} />
          <span><strong>${s(h)}</strong>${m}${u.description?` — <span class="text-muted">${s(u.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(u.enum)&&u.enum.length>0){let x=g!==void 0?String(g):u.default!==void 0?String(u.default):"",M=u.enum.map($=>{let S=String($);return`<option value="${s(S)}" ${S===x?"selected":""}>${s(S)}</option>`}).join("");return`
        <label class="field">
          <span>${s(h)}${m} <code class="text-faint" style="font-size:10.5px;">(${s(u.type)})</code></span>
          <select data-ext-field="${s(d)}" data-ext-type="${s(u.type)}">
            ${!c&&u.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${M}
          </select>
          ${I}
        </label>`}if(u.type==="integer"||u.type==="number"){let x=g!=null?String(g):"",M=[];u.minimum!==void 0&&M.push(`min=${u.minimum}`),u.maximum!==void 0&&M.push(`max=${u.maximum}`);let $=M.length>0?` [${M.join(", ")}]`:"";return`
        <label class="field">
          <span>${s(h)}${m} <code class="text-faint" style="font-size:10.5px;">${s(u.type)}${s($)}</code></span>
          <input
            type="number"
            data-ext-field="${s(d)}"
            data-ext-type="${s(u.type)}"
            value="${s(x)}"
            ${u.minimum!==void 0?`min="${u.minimum}"`:""}
            ${u.maximum!==void 0?`max="${u.maximum}"`:""}
            step="${u.type==="integer"?"1":"any"}"
            placeholder="${u.default!==void 0?`默认 ${s(String(u.default))}`:""}"
          />
          ${I}
        </label>`}if(u.type==="array"){let x=Array.isArray(g)?g.map(String).join(`
`):"",M=u.items?.type||"string";return`
        <label class="field">
          <span>${s(h)}${m} <code class="text-faint" style="font-size:10.5px;">array&lt;${s(M)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${s(d)}" data-ext-type="array" data-ext-item-type="${s(M)}" placeholder="每行输入一项">${s(x)}</textarea>
          ${I}
        </label>`}let F=g!=null?String(g):"";return`
      <label class="field">
        <span>${s(h)}${m} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${s(d)}"
          data-ext-type="string"
          value="${s(F)}"
          ${u.minLength!==void 0?`minlength="${u.minLength}"`:""}
          ${u.maxLength!==void 0?`maxlength="${u.maxLength}"`:""}
          placeholder="${u.default!==void 0?`默认 ${s(String(u.default))}`:""}"
        />
        ${I}
      </label>`}).join("")}function Xo(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),a=document.getElementById("extTabJobsBtn"),r=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),o="run",u=null,f=null,d=[],c="",h="",m={},g="",I="",F="",x=null,M=null,$=null,S=null,N=null,z=()=>f?.extensions.find(w=>w.ref===c)??f?.extensions[0]??null,b=w=>w?.commands.find(A=>A.name===h)??w?.commands[0]??null,L=w=>{let A=z();if(!A){c="",h="";return}c=A.ref;let E=b(A);if(!E){h="";return}h=E.name,w&&(m=Qo(E.inputSchema),x=null,M=null,$=null,F=Jo(A.id,E.name))},P=async()=>{S="正在发现已启用扩展...",N=null,W();try{let[w,A]=await Promise.all([e.listExtensions(!1),u?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);f=w,d=A.jobs||[];let E=!!(c&&f.extensions.some(q=>q.ref===c));L(!E)}catch(w){N=w.message||"加载扩展清单失败"}finally{S=null,W()}},W=()=>{if(n.classList.toggle("active",o==="run"),a.classList.toggle("active",o==="jobs"),S&&!f){t.innerHTML=`<div class="empty-col" style="padding:28px;">${s(S)}</div>`;return}if(o==="jobs"){Z();return}j()},j=()=>{let w=f?.extensions??[],A=z(),E=b(A),q=u?.snapshot?.tasks??[],C=f?.issues&&f.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${f.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${f.issues.map(v=>`<div><code>[${s(v.code)}]</code> ${s(v.message)}</div>`).join("")}
        </div>`:"",U=N?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${s(N)}</div>`:"",l=w.map(v=>`
      <button type="button" class="wf-lib-item ${v.ref===A?.ref?"active":""}" data-select-ext="${s(v.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${s(v.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${s(v.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${s(v.ref)} · v${s(v.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${s(v.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(A&&E){let v=A.permissions.map(V=>`<span class="tag-pill" style="font-size:11px;">${s(V)}</span>`).join(" "),R=A.commands.map(V=>`<option value="${s(V.name)}" ${V.name===E.name?"selected":""}>${s(V.title||V.name)} (${s(V.name)})</option>`).join(""),H=q.slice(0,80).map(V=>`<option value="${V.id}" data-rev="${V.revision??1}" ${String(V.id)===g?"selected":""}>#${V.id} [r${V.revision??1}] ${s(V.title)}</option>`).join(""),y=x?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:12.5px;">Step 1 预检计划已签发（15 分钟有效）</strong>
              <button type="button" class="btn btn-xs" id="extCopyPlanIdBtn">复制 planId</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${s(x.previewSummary)}</div>
            <div class="mono text-faint" style="font-size:11px;word-break:break-all;">planId: ${s(x.planId)}</div>
            <div class="text-faint" style="font-size:11px;">过期时间：${s(new Date(x.expiresAtUtc).toLocaleString())}</div>
            <div class="field-row" style="align-items:flex-end;margin-top:4px;">
              <label class="field" style="flex:1;">
                <span>幂等执行键 (key)</span>
                <input id="extRunKeyInput" type="text" value="${s(F)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",D=M?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${s(M.status)}</code> ${M.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${S?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${s(M.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${s((M.statusHistory||[]).join(" → "))}</div>
            ${M.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${M.artifacts.length}）：</strong>
                ${M.artifacts.map(V=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${s(V.relativePath||V.path)} (${V.size} B | sha256:${s(V.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",B=$?`<div class="banner ${$.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${$.verified?"true ✓":"false ✕"}（${s($.status)}）</strong>
            <div>${s($.summary)}</div>
            ${$.artifacts.map(V=>`
              <div class="mono" style="font-size:10.5px;">
                ${V.verified?"✓":"✕"} ${s(V.relativePath||V.path)} | size=${V.actualSize??"missing"}/${V.expectedSize} | sha256=${s((V.actualSha256||"missing").slice(0,12))}...${V.mismatchReason?` [${s(V.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";p=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${s(A.name)} <span class="text-faint mono" style="font-size:11px;">v${s(A.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${s(A.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${s(A.manifestSha256.slice(0,12))}</span>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
            <span class="text-muted">最小权限声明：</span>
            ${v}
          </div>

          <div class="field-row">
            <label class="field" style="flex:1.4;">
              <span>选择扩展命令</span>
              <select id="extCommandSelect">${R}</select>
            </label>
            <label class="field" style="flex:1.4;">
              <span>绑定工单${E.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${H}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${s(I)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${Yo(E.inputSchema,m)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>
                ${S?s(S):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${y}
          ${D}
          ${B}
        </div>`}t.innerHTML=`
      ${C}
      ${U}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${l||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,X(A,E)},X=(w,A)=>{t.querySelectorAll("[data-select-ext]").forEach(H=>{H.onclick=()=>{c=H.dataset.selectExt||"",h="",N=null,L(!0),W()}});let E=document.getElementById("extCommandSelect");E&&(E.onchange=()=>{h=E.value,N=null,L(!0),W()});let q=document.getElementById("extTaskSelect"),C=document.getElementById("extIfRevisionInput");q&&(q.onchange=()=>{g=q.value;let H=q.selectedOptions[0];g&&H?.dataset.rev?(I=H.dataset.rev,C&&(C.value=I)):(I="",C&&(C.value="")),x=null}),C&&(C.oninput=()=>{I=C.value.trim(),x=null}),t.querySelectorAll("[data-ext-field]").forEach(H=>{let y=(H.dataset.extField||"").split(".").filter(Boolean),D=H.dataset.extType||"string",B=H.dataset.extItemType||"string",V=()=>{if(D==="boolean")As(m,y,H.checked);else if(D==="integer"){let ee=H.value.trim();As(m,y,ee===""?void 0:parseInt(ee,10))}else if(D==="number"){let ee=H.value.trim();As(m,y,ee===""?void 0:Number(ee))}else if(D==="array"){let O=H.value.split(/\r?\n/).map(Q=>Q.trim()).filter(Boolean).map(Q=>B==="integer"?parseInt(Q,10):B==="number"?Number(Q):B==="boolean"?Q==="true":Q);As(m,y,O)}else{let ee=H.value;As(m,y,ee===""?void 0:ee)}x=null};H.onchange=V,(H.tagName==="INPUT"||H.tagName==="TEXTAREA")&&(H.oninput=V)});let U=document.getElementById("extGeneratePlanBtn");U&&w&&A&&(U.onclick=()=>{(async()=>{S="正在预检并签发计划...",N=null,W();try{let H=g?parseInt(g,10):void 0,y=I?parseInt(I,10):void 0;x=await e.planExtension({extensionRef:w.ref,command:A.name,input:m,taskId:Number.isFinite(H)?H:void 0,ifRevision:Number.isFinite(y)?y:void 0}),M=null,$=null,F=Jo(w.id,A.name),T("扩展执行计划预检通过")}catch(H){N=H.message||"预检计划失败"}finally{S=null,W()}})()});let l=document.getElementById("extCopyPlanIdBtn");l&&x&&(l.onclick=()=>{gt(x.planId,"planId")});let p=document.getElementById("extRunKeyInput");p&&(p.oninput=()=>{F=p.value.trim()});let v=document.getElementById("extExecuteRunBtn");v&&x&&(v.onclick=()=>{(async()=>{let H=F.trim();if(!H){N="请提供合法的幂等执行键 (key)。",W();return}S="正在执行扩展计划...",N=null,W();try{M=await e.runExtension({planId:x.planId,key:H}),$=null;let y=await e.listExtensionJobs({limit:30}).catch(()=>null);y&&(d=y.jobs||[]),T(`扩展作业已完成（${M.status}）`)}catch(y){N=y.message||"执行扩展计划失败"}finally{S=null,W()}})()});let R=document.getElementById("extVerifyJobBtn");R&&M&&(R.onclick=()=>{(async()=>{S="正在独立回读核验产物...",N=null,W();try{$=await e.verifyExtension({jobId:M.jobId}),T($.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(H){N=H.message||"产物核验失败"}finally{S=null,W()}})()})},Z=()=>{let w=N?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${s(N)}</div>`:"";if(d.length===0){t.innerHTML=`${w}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${w}
      <div class="stack-sm">
        ${d.map(A=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${s(A.extensionRef)} / ${s(A.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${s(A.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(A.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${s(A.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${s(A.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${s(A.jobId)} | key=${s(A.idempotencyKey)} | artifacts=${A.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(A=>{A.onclick=()=>{let E=A.dataset.verifyJob||"";(async()=>{try{let q=await e.verifyExtension({jobId:E});$=q,T(`${E}: ${q.verified?"核验通过 ✓":"核验失败 ✕"}`),await P()}catch(q){T(`核验失败：${q.message}`)}})()}})};return n.onclick=()=>{o="run",W()},a.onclick=()=>{o="jobs",W()},r.onclick=()=>{P()},i.onclick=()=>He("extensionModal"),Je("extensionModal",{}),{async open(w){u=w,o="run",Ve("extensionModal"),await P()},reset(){f=null,d=[],c="",h="",m={},x=null,M=null,$=null,N=null},close(){He("extensionModal")}}}var ni="agentboard.followAgent.enabled",tl=2400,nl=9e3,sl=12,al=new Set(["agent","cli","workflow"]),ol=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function il(){try{return window.localStorage.getItem(ni)==="1"}catch{return!1}}function Zo(e){try{window.localStorage.setItem(ni,e?"1":"0")}catch{}}function Fa(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function ei(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function rl(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function ti(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function si(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),a=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=il(),u=!1,f="",d="Connecting",c="",h=0,m=0,g=null,I=[],F,x,M=null,$=()=>d==="Connecting"?"Connecting":d==="Reconnecting"?"Reconnecting":d==="Disconnected"?"Disconnected":o?u?"Paused":g?"Following":"Waiting":"Connected",S=()=>{if(!t||!n||!a)return;let E=$(),{label:q,dotClass:C}=ti(E);t.dataset.followState=E,t.classList.toggle("is-follow-active",E==="Following"||E==="Waiting"),t.classList.toggle("is-follow-paused",E==="Paused"),n.className=`live-dot follow-dot ${C}`,a.textContent=q,t.title=`跟随智能体 (${E}) · 仓库修订 r${h} · SSE #${m}`},N=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},z=()=>{N(),M=null,i&&(i.classList.add("hidden"),i.innerHTML="")},b=(E,q=!1)=>{if(!i)return;M=E,N();let C=E.taskId?`#${E.taskId}`:"看板",U=E.revision?` · r${E.revision}`:"",l=ei(E.actorKind),p=rl(E.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${s(l)} · ${s(p)}</span>
          <strong class="mono">${s(C)}${s(U)}</strong>
          <span class="text-faint">${s(_s(E.atUtc))}</span>
          ${q?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${s(E.summary||E.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${q?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${E.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${ye("eye",12)}<span>定位</span></button>`:""}
        ${E.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${E.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),j()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",v=>{v.stopPropagation(),E.taskId&&(e.onLocateTask(E.taskId,E.targetType),L(E.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",v=>{v.stopPropagation(),E.taskId&&e.onOpenTaskDetail(E.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",v=>{v.stopPropagation(),E.taskId&&e.onRollbackCheckpoint(E.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",v=>{v.stopPropagation(),z()}),x=window.setTimeout(()=>{z()},nl)},L=E=>{F!==void 0&&(window.clearTimeout(F),F=void 0),document.querySelectorAll("[data-agent-flash]").forEach(C=>{delete C.dataset.agentFlash});let q=()=>{let C=document.querySelector(`.task-row-card[data-task-id="${E}"]`);C&&(C.dataset.agentFlash="true");let U=document.getElementById("detailId"),l=document.getElementById("detailDrawer");if(l&&!l.classList.contains("hidden")&&U?.textContent===`#${E}`){let p=l.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{q(),window.setTimeout(q,160)}),F=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(C=>{delete C.dataset.agentFlash}),F=void 0},tl)},P=()=>{if(!r)return;let E=$(),{label:q,dotClass:C}=ti(E),U=g?_s(g.atUtc):"暂无",l=g?`${g.taskId?`#${g.taskId} `:""}${g.summary||g.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=I.length>0?I.slice(0,6).map(v=>`
          <button type="button" class="follow-event-row" data-follow-jump="${v.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${s(ei(v.actorKind))}</span>
              <span class="mono">${v.taskId?`#${v.taskId}`:"全局"}${v.revision?` · r${v.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${s(_s(v.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${s(v.summary||v.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${C}"></i>
          <strong>Follow Agent · ${s(q)}</strong>
          <span class="tag mono">${s(E)}</span>
        </div>
        <button type="button" class="btn btn-xs ${o?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${o?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${u&&o?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${f?`（${s(f)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${s(c||"-")} · 修订合计 r${h}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${m}</div>
        <div class="kv-k">最近提交</div><div>${s(U)} · <span class="text-muted">${s(l)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${ye("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",v=>{v.stopPropagation(),X(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),j()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",v=>{v.stopPropagation(),e.onReconnect(),T("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(v=>{v.addEventListener("click",R=>{R.stopPropagation();let H=Number(v.dataset.followJump);Number.isFinite(H)&&H>0&&(e.onLocateTask(H),L(H),e.onOpenTaskDetail(H))})})},W=(E="")=>{!o||u||(u=!0,f=E,S(),r&&!r.classList.contains("hidden")&&P(),M&&i&&!i.classList.contains("hidden")&&b(M,!0))},j=()=>{o=!0,u=!1,f="",Zo(!0),S(),r&&!r.classList.contains("hidden")&&P(),g?.taskId?(e.onLocateTask(g.taskId,g.targetType),L(g.taskId),b(g,!1)):T("已恢复 Follow Agent 实时跟随")},X=E=>{o=E,u=!1,f="",Zo(o),o||z(),S(),r&&!r.classList.contains("hidden")&&P(),T(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},Z=E=>{!o||u||Fa(E.target)||W("指针交互")},w=E=>{!o||u||Fa(E.target)||W("滚轮浏览")},A=E=>{!o||u||ol.has(E.key)||Fa(E.target)||W("键盘输入")};return window.addEventListener("pointerdown",Z,{capture:!0,passive:!0}),window.addEventListener("wheel",w,{capture:!0,passive:!0}),window.addEventListener("keydown",A,{capture:!0,passive:!0}),S(),{getState:$,isEnabled:()=>o,setEnabled:X,resume:j,pause:W,setConnectionState(E){d=E,S(),r&&!r.classList.contains("hidden")&&P()},setRepoMeta(E){E.repoName!==void 0&&(c=E.repoName),typeof E.boardRevision=="number"&&(h=E.boardRevision),typeof E.latestSeq=="number"&&E.latestSeq>m&&(m=E.latestSeq),S(),r&&!r.classList.contains("hidden")&&P()},handleActivity(E){typeof E.seq=="number"&&E.seq>m&&(m=E.seq),I=[E,...I.filter(C=>C.seq!==E.seq)].slice(0,sl);let q=al.has((E.actorKind||"").toLowerCase());q&&(g=E),S(),r&&!r.classList.contains("hidden")&&P(),!(!o||!q)&&(u||(E.taskId&&(e.onLocateTask(E.taskId,E.targetType),L(E.taskId)),b(E,!1)))},handleResyncRequired(E){typeof E.latestSeq=="number"&&E.latestSeq>m&&(m=E.latestSeq),S(),r&&!r.classList.contains("hidden")&&P()},renderPopover:P,destroy(){window.removeEventListener("pointerdown",Z,{capture:!0}),window.removeEventListener("wheel",w,{capture:!0}),window.removeEventListener("keydown",A,{capture:!0}),N(),F!==void 0&&window.clearTimeout(F)}}}var ai=null;function oi(){ai===null&&(ai=window.setInterval(qn,1e3))}function qn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",u=Number(t.dataset.liveEstMs||0);if(u>0){let f=u/1e3,d=Math.max(0,f-r);r>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${ft(r)} · 高于平时(~${ft(f)})${o}`):d>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${ft(r)} · 约剩 ${ft(d)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${ft(r)} · 即将完成${o}`)}else t.textContent=`${i}${ft(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let u=Math.min(.95,Math.max(.08,(e-o)/a)),f=Math.min(97,Math.max(4,Math.round(r+i*u)));t.style.width=`${f}%`})}function ii(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),u=document.getElementById("logTaskIdInput"),f=document.getElementById("logSearchInput"),d=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),h=document.getElementById("logLiveMeta"),m=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),I=document.getElementById("logFileSelect"),F=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),M=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),S=document.getElementById("logFileContent"),N=document.getElementById("closeLogViewerBtn"),z="live",b=null,L=[],P="",W=()=>{b!==null&&(window.clearInterval(b),b=null)},j=()=>{W(),!t.classList.contains("hidden")&&z==="live"&&d.checked&&(b=window.setInterval(()=>{w()},3e3))},X=l=>{z=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),r.classList.toggle("hidden",l!=="live"),i.classList.toggle("hidden",l!=="files"),j()},Z=l=>{if(l.length===0){m.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...l].reverse();m.innerHTML=p.map(v=>{let R=(v.level||"Information").toLowerCase(),H=R==="error"||R==="critical"?"log-lvl-err":R==="warning"?"log-lvl-warn":R==="debug"||R==="trace"?"log-lvl-dbg":"log-lvl-inf",y=(v.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${H}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(et(v.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(v.level)}</span>
            <span class="mono text-muted" title="${s(v.category)}">${s(y)}</span>
            ${v.taskId?`<span class="tag tag-parent">#${v.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(v.message)}</div>
          ${v.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(v.exception)}</pre></details>`:""}
        </div>
      `}).join("")},w=async()=>{try{let l=u.value.trim().replace(/^#/,""),p=l&&/^\d+$/.test(l)?Number(l):void 0,v=await e.queryLogs({level:o.value||void 0,search:f.value.trim()||void 0,taskId:p,limit:300});h.textContent=`共 ${v.count} 条 · 服务端日志目录：${v.logsDirectory}`,Z(v.entries||[])}catch(l){h.textContent=`读取日志失败：${l.message}`}},A=async(l,p)=>{try{let v=g.value||"all",R=await e.listLogFiles(v);if(L=R.files||[],L.length===0){I.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${R.logsDirectory} · 测试日志目录：${R.testLogsDirectory}`,S.textContent="暂无可查看的日志文件。";return}if(I.innerHTML=L.map(H=>{let y=(H.sizeBytes/1024).toFixed(1),D=H.kind==="test"?"[测试]":"[服务]",B=`${H.kind}::${H.fileName}`;return`<option value="${s(B)}">${s(D)} ${s(H.fileName)} (${y} KB)</option>`}).join(""),l&&p){let H=`${l}::${p}`,y=L.find(D=>`${D.kind}::${D.fileName}`.toLowerCase()===H.toLowerCase());y&&(I.value=`${y.kind}::${y.fileName}`)}await E()}catch(v){$.textContent=`加载日志文件列表失败：${v.message}`}},E=async()=>{let l=I.value;if(!l||!l.includes("::"))return;let[p,v]=l.split("::"),R=Number(F.value)||400;S.textContent="正在读取日志...";try{let H=await e.readLogFileTail(p==="test"?"test":"server",v,R);P=H.file.fullPath,$.textContent=`${H.file.fullPath} · 共 ${H.totalLines} 行${H.truncated?`（仅展示最后 ${R} 行）`:""}`,S.textContent=H.content||"（日志文件为空）",S.scrollTop=S.scrollHeight}catch(H){S.textContent=`读取日志文件失败：${H.message}`}},q=async l=>{u.value=l?String(l):"",Ve("logViewerModal"),X("live"),await w()},C=async(l,p)=>{g.value=l,Ve("logViewerModal"),X("files"),await A(l,p)},U=()=>{W(),He("logViewerModal")};return Je({id:"logViewerModal",onClose:U}),n.onclick=()=>{X("live"),w()},a.onclick=()=>{X("files"),A()},o.onchange=()=>{w()},c.onclick=()=>{w()},d.onchange=j,f.addEventListener("keydown",l=>{l.key==="Enter"&&w()}),u.addEventListener("keydown",l=>{l.key==="Enter"&&w()}),g.onchange=()=>{A()},I.onchange=()=>{E()},F.onchange=()=>{E()},x.onclick=()=>{E()},M.onclick=()=>{P?gt(P,"已复制日志路径"):T("当前没有选中的日志文件")},N.onclick=U,{openLiveLogs:q,openLogFile:C,close:U}}function ri(e,t,n){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),u=document.getElementById("maintModelList"),f=document.getElementById("maintModelForm"),d=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),h=document.getElementById("maintModelDesc"),m=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),I=document.getElementById("cleanAllWorktreesBtn"),F=document.getElementById("cleanDeleteBranches"),x=null,M=[],$=()=>{if(!x)return;let z=r.value||$t(x),b=x.adapters?.find(P=>P.name===z);if(i){let P=!!b?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!P)}let L=x.modelsByAdapter?.[z]||[];u.innerHTML=L.length>0?L.map(P=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(P.displayName)}</strong>
              <span class="tag mono">${s(P.modelId)}</span>
              <span class="tag">${s(P.source)}</span>
              ${P.description?`<span class="task-id">${s(P.description)}</span>`:""}
            </div>
            ${P.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(P.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',u.querySelectorAll("[data-del-model]").forEach(P=>{P.onclick=()=>{let W=P.dataset.delModel;(async()=>{try{await e.deleteModel(z,W),T(`已移除自定义模型 ${W}`),await t()}catch(j){T(`删除失败：${j.message}`)}})()}})},S=()=>{if(M.length===0){m.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}m.innerHTML=M.map((z,b)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(z.worktreePath)}</div>
          <div class="task-id">${s(z.branchName||"(无分支)")} · ${s(z.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${b}">清理</button>
      </div>
    `).join(""),m.querySelectorAll("[data-clean-idx]").forEach(z=>{z.onclick=()=>{let b=M[Number(z.dataset.cleanIdx)];b&&(async()=>{try{let L=await e.cleanupOrphanWorktrees([b.worktreePath],F.checked);T(`已清理 ${L.cleaned} 个工作树`),await N()}catch(L){T(`清理失败：${L.message}`)}})()}})},N=async()=>{m.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let z=await e.listOrphanWorktrees();M=Array.isArray(z)?z:[],S()}catch(z){m.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(z.message)}</div>`}};return Je({id:"maintModal",onClose:()=>He("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>He("maintModal"),r.onchange=$,i&&(i.onclick=()=>{let z=r.value||$t(x);z&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let b=await e.refreshAdapterModels(z);T(`已刷新 ${z} 模型列表（${(b.models||[]).length} 个）`),await t()}catch(b){T(`刷新模型失败：${b.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{He("maintModal"),n()}),g.onclick=()=>{N()},I.onclick=()=>{(async()=>{try{let z=await e.cleanupOrphanWorktrees([],F.checked);T(`共清理 ${z.cleaned} 个残留工作树`),await N()}catch(z){T(`批量清理失败：${z.message}`)}})()},f.addEventListener("submit",z=>{z.preventDefault(),(async()=>{try{let b=r.value||$t(x);await e.saveModel(b,d.value.trim(),c.value.trim(),h.value.trim()),f.reset(),T("模型选项已保存"),await t()}catch(b){T(`保存失败：${b.message}`)}})()}),{open(z){x=z;let b=$t(z);r.innerHTML=(z.adapters||[]).map(L=>`<option value="${s(L.name)}" ${L.name===b?"selected":""}>${s(L.displayName||L.name)}</option>`).join(""),$(),Ve("maintModal"),N()},refresh(z){x=z,a.classList.contains("hidden")||$()}}}var ll=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],kn=null,rs=!1,$n=null,ls=!1;function dl(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,u)=>o-u),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function cl(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Wt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],u=Array.isArray(e?.rules)?e.rules:[],f=Array.isArray(e?.recentEvents)?e.recentEvents:[],d=kn&&o.find(w=>w.id===kn)||null,c=$n&&u.find(w=>w.id===$n)||null,h=o.length>0?o.map(w=>{let A=e.activePresetId===w.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${A?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(w.name)}</strong>
                ${A?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${w.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(w.description)}</div>`:""}
              <div class="card-meta">${cl(w)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(w.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(w.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(w.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',m=new Map(o.map(w=>[w.id,w])),g=u.length>0?u.map(w=>{let A=m.get(w.presetId),E=w.timeOfDay==="00:00"?"00:00 (午夜/24:00)":w.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${w.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(E)}</span>
                <span class="tag">${s(dl(w.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(A?A.name:w.presetId)}</strong>
                ${w.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(w.name||"")}${w.lastTriggeredAtUtc?` · 上次触发：${et(w.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(w.id)}" data-next-enabled="${w.enabled?"0":"1"}">${w.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(w.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(w.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',I=f.length>0?f.slice(0,10).map(w=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${w.triggerSource==="schedule"?"tag-branch":""}">${w.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(w.presetName)}</strong>
            <span class="text-muted"> · ${s(w.summary)}</span>
            ${w.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(w.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${et(w.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',F=d?.dispatchPaused===!0?"pause":d?.dispatchPaused===!1?"resume":"keep",x=d?.suspendActiveSessions===!0?"suspend":d?.suspendActiveSessions===!1?"resume":"keep",M=rs?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${d?`编辑预设：${s(d.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${s(d?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${F==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${F==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${F==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
          </select>
        </label>
        <label class="field">
          <span>运行中会话联动</span>
          <select id="perfPresetSessions">
            <option value="keep" ${x==="keep"?"selected":""}>保持不变（不操作现有会话）</option>
            <option value="suspend" ${x==="suspend"?"selected":""}>💤 连带休眠全部运行中会话</option>
            <option value="resume" ${x==="resume"?"selected":""}>▶ 自动恢复休眠中的会话</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>最大 CPU 性能 %（5~100，留空=不变）</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${d?.maxCpuPerformancePercent??""}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${d?.testMaxCpuCores??""}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${d?.maxConcurrency??""}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${d?.maxConcurrentTestRuns??""}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${s(d?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",$=c?.daysOfWeek||[1,2,3,4,5],S=ls?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${c?`编辑规则：${s(c.name||c.timeOfDay)}`:"新增定时规则"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${s(c?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${o.map(w=>`<option value="${s(w.id)}" ${c?.presetId===w.id?"selected":""}>${s(w.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${s(c?.name||"")}" placeholder="如：工作日晚上停止派发" />
      </label>
      <div class="field">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span>生效星期 *</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysDailyBtn">每天</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWorkdayBtn">工作日</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWeekendBtn">周末</button>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${ll.map(w=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${w.value}" ${$.includes(w.value)?"checked":""} />
              <span>${w.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${c?.notifyOnTrigger??!0?"checked":""} />
        <span>自动触发时发送 Windows 系统消息提示</span>
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存规则</button>
      </div>
    </form>
  `:"";n.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:14px;background:var(--surface-2);">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="checkbox-inline" style="font-weight:600;">
          <input id="perfPlanGlobalEnabled" type="checkbox" ${e.enabled?"checked":""} />
          <span>启用自动性能计划</span>
        </label>
        <span class="tag">当前最大 CPU：${s(r)}</span>
        ${e.nextTrigger?`<span class="tag tag-branch">下次：${s(e.nextTrigger.displayText)} · ${s(e.nextTrigger.presetName)}</span>`:""}
      </div>
      <div class="action-bar" style="gap:6px;">
        <button type="button" id="perfApplyTemplateBtn" class="btn btn-sm" title="一键创建工作日 20:00 暂停、每日 00:00 75%/8核、工作日 09:00 100%/12核、周末 09:00 暂停的常用模板">✨ 载入推荐作息模板</button>
      </div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>性能预设（可随时手动一键切换）</h3>
        <button type="button" id="perfAddPresetBtn" class="btn btn-primary btn-sm">+ 新增预设</button>
      </div>
      ${h}
      ${M}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${g}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${I}
    </div>
  `;let N=n.querySelector("#perfPlanGlobalEnabled");N&&(N.onchange=()=>{t.onSetEnabled(N.checked).then(w=>{t.onShowToast(w.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Wt(w,t)}).catch(w=>t.onShowToast(`切换失败：${w.message}`))});let z=n.querySelector("#perfApplyTemplateBtn");z&&(z.onclick=async()=>{try{let w=o.length>0||u.length>0,A=!1;if(w){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;A=!1}let E=await t.onApplyTemplate(A);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Wt(E,t)}catch(w){t.onShowToast(`载入模板失败：${w.message}`)}});let b=n.querySelector("#perfAddPresetBtn");b&&(b.onclick=()=>{kn=null,rs=!0,Wt(e,t)});let L=n.querySelector("#perfCancelPresetFormBtn");L&&(L.onclick=()=>{kn=null,rs=!1,Wt(e,t)});let P=n.querySelector("#perfPresetForm");P&&(P.onsubmit=async w=>{w.preventDefault();let A=(n.querySelector("#perfPresetName")?.value||"").trim(),E=(n.querySelector("#perfPresetDesc")?.value||"").trim(),q=n.querySelector("#perfPresetDispatch")?.value||"keep",C=n.querySelector("#perfPresetSessions")?.value||"keep",U=(n.querySelector("#perfPresetCpu")?.value||"").trim(),l=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),v=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),R={id:kn||"",name:A,description:E,dispatchPaused:q==="pause"?!0:q==="resume"?!1:null,suspendActiveSessions:C==="suspend"?!0:C==="resume"?!1:null,maxCpuPerformancePercent:U!==""?Number(U):null,testMaxCpuCores:l!==""?Number(l):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:v!==""?Number(v):null};try{let H=await t.onSavePreset(R);kn=null,rs=!1,t.onShowToast(`已保存性能预设「${A}」`),Wt(H,t)}catch(H){t.onShowToast(`保存预设失败：${H.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(w=>{w.onclick=async()=>{let A=w.dataset.presetId||"";w.disabled=!0;try{let E=await t.onApplyPreset(A,!1);t.onShowToast(E.record.succeeded?`已应用预设「${E.record.presetName}」：${E.record.summary}`:`预设「${E.record.presetName}」部分失败：${E.record.errorMessage||E.record.summary}`),Wt(E.snapshot,t)}catch(E){t.onShowToast(`应用预设失败：${E.message}`)}finally{w.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(w=>{w.onclick=()=>{kn=w.dataset.presetId||null,rs=!0,Wt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(w=>{w.onclick=async()=>{try{let A=w.dataset.presetId||"",E=o.find(U=>U.id===A);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${E?.name||A}」吗？`,"删除",!0))return;let C=await t.onDeletePreset(A);kn===A&&(kn=null,rs=!1),t.onShowToast("已删除性能预设"),Wt(C,t)}catch(A){t.onShowToast(`删除失败：${A.message}`)}}});let W=n.querySelector("#perfAddRuleBtn");W&&(W.onclick=()=>{$n=null,ls=!0,Wt(e,t)});let j=n.querySelector("#perfCancelRuleFormBtn");j&&(j.onclick=()=>{$n=null,ls=!1,Wt(e,t)});let X=w=>{n.querySelectorAll(".perf-rule-day-cb").forEach(A=>{A.checked=w.includes(Number(A.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>X([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>X([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>X([0,6]));let Z=n.querySelector("#perfRuleForm");Z&&(Z.onsubmit=async w=>{w.preventDefault();let A=(n.querySelector("#perfRuleTime")?.value||"").trim(),E=n.querySelector("#perfRulePreset")?.value||"",q=(n.querySelector("#perfRuleName")?.value||"").trim(),C=n.querySelector("#perfRuleNotify")?.checked??!0,U=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(l=>l.checked).map(l=>Number(l.value));try{let l=await t.onSaveRule({id:$n||"",name:q,enabled:c?.enabled??!0,presetId:E,daysOfWeek:U,timeOfDay:A,notifyOnTrigger:C});$n=null,ls=!1,t.onShowToast("已保存定时计划规则"),Wt(l,t)}catch(l){t.onShowToast(`保存规则失败：${l.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(w=>{w.onclick=async()=>{let A=w.dataset.ruleId||"",E=w.dataset.nextEnabled==="1";try{let q=await t.onToggleRule(A,E);t.onShowToast(E?"已启用定时规则":"已停用定时规则"),Wt(q,t)}catch(q){t.onShowToast(`操作失败：${q.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(w=>{w.onclick=()=>{$n=w.dataset.ruleId||null,ls=!0,Wt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(w=>{w.onclick=async()=>{let A=w.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let q=await t.onDeleteRule(A);$n===A&&($n=null,ls=!1),t.onShowToast("已删除定时规则"),Wt(q,t)}catch(q){t.onShowToast(`删除失败：${q.message}`)}}})}function li(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let u=i.name===t?1:0,f=o.name===t?1:0;if(u!==f)return f-u;let d=i.isAvailable?1:0,c=o.isAvailable?1:0;return d!==c?c-d:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,u=!!(t&&i.name===t),f=!!i.capabilities?.supportsLiveProbe,d=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,h=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(i.transportKind)}</span>`:"",m=u?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",g=f||d||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${f?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(i.name)}" title="探活检查 ${s(o)} 连接状态">探活</button>`:""}
           ${d?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(i.name)}" title="刷新并同步 ${s(o)} 可用模型列表">刷新模型</button>`:""}
           ${c?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(o)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${s(i.statusSummary)}">
              ${s(o)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${m}
            ${h}
          </div>
          ${g}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function di(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function ul(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function pl(e){return`pwsh -File "${e}"`}function ml(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function ci(e,t,n="auto"){let a=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let u=e.offsetWidth||320,f=e.offsetHeight||0,c=n==="left"||n==="auto"&&a.left+a.width/2<r/2?a.left:a.right-u,h=Math.max(o,r-u-o),m=Math.max(o,Math.min(c,h));e.style.left=`${Math.round(m)}px`,e.style.right="auto";let g=a.bottom+6,I=g;if(f>0&&g+f>i-o&&a.top-f-6>=o)I=a.top-f-6;else{let F=f>0?Math.min(f,i-o*2):Math.min(200,i-o*2),x=Math.max(o,i-F-o);I=Math.max(o,Math.min(g,x))}e.style.top=`${Math.round(I)}px`}function Na(e,t,n){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],u=r?.running||[],f=r?.queued||[],d=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||a?.queuesPaused||r?.queuesPaused),h=!!t.snapshot?.hibernateActive,m=i?u.find(P=>P.taskId===i.taskId&&P.kind==="MergeVerify"):void 0,g=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${s(i.taskTitle)}</strong></span>
         </div>
         ${Ys(i,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',I=o.length>0?o.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${P.queuePosition}</strong> <span class="task-key task-key-sm">#${P.taskId}</span> ${s(P.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${P.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${P.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${P.estimatedWaitMs?`<span class="text-muted">预计等 ~${ut(P.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${P.priority}</span>
          </div>
        </div>
      `).join(""):"",F=u.length>0?u.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${P.taskId}</span> <strong>${s(P.taskTitle)}</strong></span>
          </div>
          ${$s(P,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',x=f.length>0?f.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${P.queuePosition} 位</strong> <span class="task-key task-key-sm">#${P.taskId}</span> ${s(P.taskTitle)}</span>
            <span class="test-progress-meta">${P.estimatedRemainingMs?`约等 ~${ut(P.estimatedRemainingMs)}`:s(P.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",M=c&&!h?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",$=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(r?.diagnostics||[]).filter(P=>P.severity==="Warning"||P.severity==="Error"),N=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${S.length} 项测试效能告警：${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${u.length}/${d}</span>
        <button type="button" class="btn btn-xs ${c?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${h?"disabled":""}>${c?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${M}
    ${$}
    ${N}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${g}
        ${I?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${I}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${u.length}/${d} · 队 ${f.length}</span>
        </div>
        ${F}
        ${x?`<div class="text-muted" style="margin-top:4px;">排队名单（${f.length}）</div>${x}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(P=>{P.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(P.dataset.popTask))}});let z=e.querySelector("#popToggleQueuesPausedBtn");z&&!h&&(z.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let b=e.querySelector("#popResumeQueuesBtn");b&&(b.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let L=e.querySelector("#popUnlockMergeBtn");if(L&&a?.mergeLockTaskId){let P=a.mergeLockTaskId;L.onclick=()=>{(async()=>await Ye(`确定手动解除工单 #${P} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let P of["popOpenProfilerBtn","popBannerProfilerBtn"]){let W=e.querySelector(`#${P}`);W&&n.onOpenTestProfilerModal&&(W.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ma(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,u=t.hasActiveRepository!==!1&&!!r,f=r?.maxConcurrency??8,d=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,c=Math.max(1,r?.totalLogicalProcessors??16),h=r?.testMaxCpuCores??0,m=h>0&&h<c?`${h}/${c}`:`不限(${c})`,g=(i||[]).find(C=>C.name==="antigravity"),I=e.dataset.antigravityConnectOpen==="1",F=ul(t),x=pl(F),M=ml(F),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",S=li(i,$,I),N=u&&r?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${r.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${f}</span>
          <button type="button" class="btn btn-sm" id="resIncConc">+</button>
        </div>
      </div>
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">测试 / 合并验证并发</div>
          <div class="text-muted">运行中 ${o?.activeCount??0} · 排队 ${o?.queuedCount??0}</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecTest">-</button>
          <span class="stepper-val">${d}</span>
          <button type="button" class="btn btn-sm" id="resIncTest">+</button>
        </div>
      </div>
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">后台验证 CPU 核数上限</div>
          <div class="text-muted">下一步构建/测试立即生效</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecCores">-</button>
          <span class="stepper-val">${m}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${u&&r?`${s(r.repositoryName)} (${s(r.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${N}
    ${fl(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${S}
      ${g?`
      <div id="resAntigravityForm" class="${I?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(M)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(x)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${s(F)}
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <input type="text" class="input input-sm" id="resAgAddress" placeholder="服务地址，例如 localhost:1653" style="width:100%;font-size:11px;padding:4px 6px;" />
          <input type="password" class="input input-sm" id="resAgToken" placeholder="CSRF 令牌（ANTIGRAVITY_CSRF_TOKEN）" style="width:100%;font-size:11px;padding:4px 6px;" />
          <div style="display:flex;gap:5px;align-items:center;">
            <input type="text" class="input input-sm" id="resAgProjectId" placeholder="项目 ID（可选）" style="flex:1;font-size:11px;padding:4px 6px;" />
            <button type="button" class="btn btn-sm btn-primary" id="resAgSubmitBtn">连接</button>
          </div>
        </div>
      </div>
      `:""}
    </div>
  `;let z=e.querySelector("#resDecConc");z&&(z.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,f-1))});let b=e.querySelector("#resIncConc");b&&(b.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,f+1))});let L=e.querySelector("#resDecTest");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,d-1))});let P=e.querySelector("#resIncTest");P&&(P.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,d+1))});let W=e.querySelector("#resDecCores");W&&(W.onclick=()=>{if(c<=1)return;let C=h<=0||h>=c?c-1:Math.max(1,h-1);n.onUpdateRuntime(void 0,void 0,void 0,C)});let j=e.querySelector("#resIncCores");j&&(j.onclick=()=>{if(h<=0||h>=c)return;let C=h+1>=c?0:h+1;n.onUpdateRuntime(void 0,void 0,void 0,C)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(C=>{C.onclick=()=>{let U=C.dataset.presetId||"";!U||!n.onApplyPerformancePreset||(C.disabled=!0,n.onApplyPerformancePreset(U).finally(()=>{C.disabled=!1}))}});let X=e.querySelector("#resProbeAntigravityBtn");X&&(X.onclick=()=>{n.onProbeAntigravity&&(X.disabled=!0,X.textContent="检测中...",n.onProbeAntigravity().finally(()=>{X.disabled=!1,X.textContent="重连检测"}))});let Z=e.querySelector("#resToggleConnectBtn"),w=e.querySelector("#resAntigravityForm");Z&&w&&(Z.onclick=()=>{let C=w.classList.contains("hidden");e.dataset.antigravityConnectOpen=C?"1":"0",w.classList.toggle("hidden",!C),Z.textContent=C?"收起配置":"连接配置"});let A=e.querySelector("#resCopyChatPromptBtn");A&&(A.onclick=()=>{navigator.clipboard?.writeText(M).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${M}`)})});let E=e.querySelector("#resCopySyncCmdBtn");E&&(E.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let q=e.querySelector("#resAgSubmitBtn");q&&(q.onclick=()=>{if(!n.onConnectAntigravity)return;let C=e.querySelector("#resAgAddress")?.value.trim()??"",U=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!C||!U){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}q.disabled=!0,q.textContent="连接中...",n.onConnectAntigravity({lsAddress:C,csrfToken:U,projectId:l||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{q.disabled=!1,q.textContent="连接"})}),di(e,n)}function fl(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(i.id)}" title="${s(i.description||i.name)}">${s(i.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${s(n)}</div>
          <div class="text-muted" style="font-size:11px;">${s(a)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${r?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${r}</div>`:""}
    </div>
  `}var ui=!1,We=null;function Rs(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function fa(e){if(!We)return;let t=We.resolve;We=null,He("pathPickerModal"),t(e)}async function ln(e){if(!We)return;let t=Rs();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await We.transport.browseFileSystem({path:e,mode:We.mode,includeHidden:We.includeHidden});if(!We)return;We.lastResult=n,We.currentPath=n.currentPath||"",We.mode==="directory"&&(We.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Oa()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function Oa(){if(!We||!We.lastResult)return;let e=Rs(),t=We.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!We.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(i.fullPath)}" title="${s(i.fullPath)}">${ye(o,12)}<span>${s(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{ln(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,u)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===u.length-1?"is-active":""}" data-pp-crumb="${s(i.fullPath)}" title="${s(i.fullPath)}">${s(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";ln(o==="__roots__"?"__roots__":o)}});let a=We.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!a||i.name.toLowerCase().includes(a));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(We?.selectedPath&&We.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),u=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",f=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",d=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||We?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${s(i.fullPath)}">选中</button>`:"",h=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${s(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${ye(u,15)}</span>
              <span class="path-entry-name" title="${s(i.fullPath)}">${s(i.name)}</span>
              ${f}
            </div>
            <div class="path-entry-actions">
              ${d}
              ${h}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",u=i.dataset.ppDir==="1";i.onclick=()=>{We&&(u?ln(o):(We.selectedPath=o,qa(),Oa()))},i.ondblclick=()=>{We&&(!u||We.mode==="directory")&&fa(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),We&&(We.selectedPath=i.dataset.ppSelect||"",qa(),e.listEl.querySelectorAll("[data-pp-row]").forEach(u=>{let f=(u.dataset.ppRow||"").toLowerCase()===We?.selectedPath.toLowerCase();u.classList.toggle("is-selected",f)}))}})),qa()}function qa(){if(!We)return;let e=Rs(),t=We.selectedPath||We.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function gl(){if(ui)return;ui=!0;let e=Rs();Je({id:"pathPickerModal",onClose:()=>{if(We){let n=We.resolve;We=null,n(null)}}}),e.closeBtn.onclick=()=>fa(null),e.cancelBtn.onclick=()=>fa(null),e.confirmBtn.onclick=()=>{let n=We?.selectedPath||We?.currentPath||"";n&&fa(n)},e.goBtn.onclick=()=>{ln(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),ln(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{We?.lastResult&&ln(We.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{ln("__roots__")},e.refreshBtn.onclick=()=>{We&&ln(We.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{We&&(We.includeHidden=e.hiddenCb.checked,ln(We.currentPath||"__roots__"))},e.filterInput.oninput=()=>{We&&(We.filterText=e.filterInput.value,Oa())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!We||!We.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){T("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await We.transport.createDirectory(We.currentPath,n);e.newFolderWrap.classList.add("hidden"),T(`已创建目录：${a.name}`),await ln(a.fullPath)}catch(a){T(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function hl(e,t={}){gl(),We&&(We.resolve(null),We=null);let n=Rs();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{We={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ve("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),ln(t.initialPath?.trim()||void 0)})}function Hs(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(a,e),a.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,i.onclick=()=>{hl(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(i)}function vl(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function pi(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function mi(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function ga(e,t,n){let a=t.repositories||[],r=t.activeRepositoryId||null,i=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(o=>{let u=!!(r&&o.id===r),f=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${u?"is-active":""}" data-switch-repo="${s(o.id)}" title="${s(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${u?"✓ ":""}${s(o.name)} <span class="text-muted" style="font-weight:400;">· ${s(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${pi(o.vcsKind)}
              ${mi(o)}
              ${(o.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${s(o.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${o.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${o.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${f}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(o.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ye("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${a.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${i}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ye("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ye("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let u=o.dataset.switchRepo||"";if(!u||u===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(u).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function fi(e,t,n,a){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",u=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",f=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${u?`（当前：${s(u)}）`:""}</option>`,...r.map(x=>{let M=x.displayName||x.name,$=x.isAvailable?"就绪":"未连";return`<option value="${s(x.name)}"${o===x.name?" selected":""}>${s(M)} (${$})</option>`})].join(""),d=r.map(x=>`
    <span class="tag ${x.isAvailable?"tag-hash":""}" title="${s(x.statusSummary)}">
      ${s(x.displayName||x.name)}: ${x.isAvailable?"就绪":"未连"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>欢迎使用 AgentBoard 多仓库编排看板</h2>
        <p class="text-muted">当前以无仓库模式启动。每个 Git 仓库拥有独立隔离的工单数据库、附件与工作树，你可以随时添加多个仓库并在顶栏一键切换。</p>
        ${i?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">用户配置文件：${s(i.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${ye("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">关联本机已有的代码仓库目录，不会污染该仓库的 Git 工作区。</p>
          <label class="field">
            <span>仓库本地目录路径 *</span>
            <input id="emptyAddRepoPath" type="text" required placeholder="例如：C:\\Projects\\my-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>显示名称（可选）</span>
              <input id="emptyAddRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field">
              <span>主分支（可选）</span>
              <input id="emptyAddRepoBranch" type="text" placeholder="自动检测（默认 main）" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyAddInitGit" type="checkbox" />
            <span>若目录尚不是 Git 仓库，自动执行 git init</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyAddRepoBtn" class="btn btn-primary">添加并进入看板</button>
          </div>
        </form>

        <form id="emptyCreateRepoForm" class="empty-workspace-card">
          <h3>${ye("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
          <p class="text-muted" style="font-size:12px;margin:0 0 10px;">自动创建空目录、初始化 Git 并生成初始提交，创建完即可立即派发 Worktree 任务。</p>
          <label class="field">
            <span>新仓库目录路径 *</span>
            <input id="emptyCreateRepoPath" type="text" required placeholder="例如：C:\\Projects\\new-app" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>显示名称（可选）</span>
              <input id="emptyCreateRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field">
              <span>初始主分支</span>
              <input id="emptyCreateRepoBranch" type="text" value="main" />
            </label>
          </div>
          <label class="checkbox-inline" style="margin-top:4px;">
            <input id="emptyCreateInitCommit" type="checkbox" checked />
            <span>自动创建初始提交（支持立即创建 Git Worktree）</span>
          </label>
          <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
            <button type="submit" id="emptyCreateRepoBtn" class="btn btn-primary">新建并进入看板</button>
          </div>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:8px;">
          <h3 style="margin:0;font-size:13px;">${ye("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${d||'<span class="text-muted">暂无适配器</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>默认执行环境</span>
            <select id="emptyPrefAdapter">${f}</select>
          </label>
          <div class="field" style="flex:1.4;">
            <span>默认模型（可选，支持 Pro / Flash / Lite 档位）</span>
            <div id="emptyPrefModelHost"></div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">保存个人偏好</button>
        </form>
      </div>

      <div class="empty-workspace-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:6px;">
          <h3 style="margin:0;font-size:13px;">${ye("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,Hs(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Hs(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=x=>{x.preventDefault();let M=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),S=e.querySelector("#emptyAddRepoName").value.trim(),N=e.querySelector("#emptyAddRepoBranch").value.trim(),z=e.querySelector("#emptyAddInitGit").checked;$&&(M.disabled=!0,M.textContent="添加中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:N||void 0,createDirectory:!1,initializeGit:z,createInitialCommit:!0,activate:!0}).then(async b=>{T(`已添加仓库：${b.repository.name}`),await a.onRepositoryChanged()}).catch(b=>{T(`添加仓库失败：${b.message}`)}).finally(()=>{M.disabled=!1,M.textContent="添加并进入看板"}))};let h=e.querySelector("#emptyCreateRepoForm");h.onsubmit=x=>{x.preventDefault();let M=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),S=e.querySelector("#emptyCreateRepoName").value.trim(),N=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",z=e.querySelector("#emptyCreateInitCommit").checked;$&&(M.disabled=!0,M.textContent="创建中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:N,createDirectory:!0,initializeGit:!0,createInitialCommit:z,activate:!0}).then(async b=>{T(`已新建并切换到仓库：${b.repository.name}`),await a.onRepositoryChanged()}).catch(b=>{T(`新建仓库失败：${b.message}`)}).finally(()=>{M.disabled=!1,M.textContent="新建并进入看板"}))};let m=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),I=e.querySelector("#emptyPrefModelHost"),F=Ot(I,{transport:n,boardState:t,adapterName:g.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{F.setState({adapterName:g.value})},m.onsubmit=x=>{x.preventDefault();let M=g.value,$=F.getValue();n.updateUserConfig({defaultAdapter:M,defaultModel:$}).then(async()=>{T("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(S=>{T(`保存失败：${S.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function gi(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),r=document.getElementById("repoMgrTabReposBtn"),i=document.getElementById("repoMgrTabUserBtn"),o="repos",u=null,f=[],d=null,c=null,h=[],m=()=>{for(let $ of h)$.destroy();h=[]},g=()=>{m(),He("repoManagerModal")};Je({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,r.onclick=()=>{o="repos";try{F()}catch($){T(`渲染仓库配置面板失败：${$.message}`)}},i.onclick=()=>{o="user";try{F()}catch($){T(`渲染仓库配置面板失败：${$.message}`)}};async function I($){u=$;try{let S=await e.listRepositories();f=S.repositories||[],d=S.activeRepositoryId||null,c=S.userConfig||$?.userConfig||null}catch{f=$?.repositories||[],d=$?.activeRepositoryId||null,c=$?.userConfig||null}try{F()}catch(S){T(`渲染仓库配置面板失败：${S.message}`)}}function F(){r.classList.toggle("active",o==="repos"),i.classList.toggle("active",o==="user"),o==="repos"?x():M()}function x(){m();let $=u?.adapters||[],S=f.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':f.map(b=>{let L=!!(d&&b.id===d),P=b.configuredDefaultAdapter||"",W=[`<option value=""${P?"":" selected"}>跟随用户默认${c?.effectiveDefaultAdapter?`（${s(c.effectiveDefaultAdapter)}）`:""}</option>`,...$.map(w=>{let A=w.displayName||w.name;return`<option value="${s(w.name)}"${P.toLowerCase()===w.name.toLowerCase()?" selected":""}>${s(A)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),j=!!(b.configuredDefaultAdapter||b.configuredDefaultModel),X=b.effectiveDefaultAdapter||c?.effectiveDefaultAdapter||"-",Z=b.effectiveDefaultModel||c?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${L?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(b.name)}</strong>
                <span class="tag">${s(b.baseBranch||"main")}</span>
                ${pi(b.vcsKind)}
                ${mi(b)}
                ${j?`<span class="tag tag-plan" title="仓库级模型覆写：${s(X)} / ${s(Z)}">仓级模型</span>`:""}
                ${L?'<span class="tag tag-hash">当前活跃</span>':""}
                ${b.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${b.loadError?`<span class="tag tag-warn" title="${s(b.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${b.activeTaskCount} · 运行 ${b.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(b.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(b.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(b.id)}">${W}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(b.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(b.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${j?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(b.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(X)}</code> / <code>${s(Z)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(b.id)}" ${b.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(b.id)}" ${b.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(b.id)}">
                    <option value="Agent"${(b.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${b.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${b.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(b.id)}">
                    <option value="EnforceWhenDeclared"${(b.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${b.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${b.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${b.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(b.id)}">
                    <option value="Auto"${(b.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${b.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${b.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(b.id)}" ${b.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(b.id)}" value="${s((b.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(b.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${L?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(b.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(b.id)}" data-mgr-name="${s(b.name)}">移除</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${f.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${S}</div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:8px 0;" />
        <form id="mgrAddRepoForm" class="stack-sm">
          <h3 style="margin:0;font-size:13px;">添加已有仓库 / 新建本地 Git 仓库</h3>
          <div class="field-row">
            <label class="field" style="flex:2;">
              <span>本地仓库目录路径 *</span>
              <input id="mgrRepoPath" type="text" required placeholder="例如：C:\\Projects\\another-repo" />
            </label>
            <label class="field" style="flex:1;">
              <span>显示名称（可选）</span>
              <input id="mgrRepoName" type="text" placeholder="默认取目录名" />
            </label>
            <label class="field" style="flex:0.8;">
              <span>主分支（可选）</span>
              <input id="mgrRepoBranch" type="text" placeholder="自动检测 / main" />
            </label>
            <label class="field" style="flex:0.9;">
              <span>VCS 模式</span>
              <select id="mgrVcsKind">
                <option value="Auto" selected>自动识别 (Auto)</option>
                <option value="Git">Git (Worktree)</option>
                <option value="Svn">SVN (工作副本)</option>
                <option value="Directory">Directory (纯目录)</option>
              </select>
            </label>
            <label class="field" style="flex:1;">
              <span>工作区隔离策略</span>
              <select id="mgrIsolationMode">
                <option value="Auto" selected>按体积自动 (Auto)</option>
                <option value="Isolated">强制完整隔离 (Isolated)</option>
                <option value="InPlaceBackup">原地备份 (InPlaceBackup)</option>
              </select>
            </label>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;">
            <label class="checkbox-inline">
              <input id="mgrCreateDir" type="checkbox" />
              <span>目录不存在时自动新建目录并 git init</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitGit" type="checkbox" />
              <span>非 Git 目录时自动初始化</span>
            </label>
            <label class="checkbox-inline">
              <input id="mgrInitCommit" type="checkbox" checked />
              <span>空仓自动创建初始提交</span>
            </label>
          </div>
          <div class="action-bar" style="justify-content:flex-end;">
            <button type="submit" id="mgrAddRepoSubmitBtn" class="btn btn-primary btn-sm">+ 登记并切换</button>
          </div>
        </form>
      </div>
    `;for(let b of f){let L=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(b.id)}"]`),P=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(b.id)}"]`),W=a.querySelector(`[data-mgr-save-model="${CSS.escape(b.id)}"]`),j=a.querySelector(`[data-mgr-reset-model="${CSS.escape(b.id)}"]`);if(!L||!P||!W)continue;let X=Ot(P,{transport:e,boardState:u,adapterName:L.value||"auto",value:b.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});h.push(X),L.onchange=()=>{X.setState({adapterName:L.value||"auto"})},W.onclick=()=>{W.disabled=!0,W.textContent="保存中...",e.updateRepositorySettings(b.id,{defaultAdapter:L.value,defaultModel:X.getValue()}).then(async Z=>{f=Z.repositories||f;let w=Z.syncedTaskCount??0,A=w>0?`（已同步更新 ${w} 个未开始工单）`:"";T(`已保存「${Z.repository.name}」默认模型配置${A}`),await t.onUserConfigUpdated(),x()}).catch(Z=>{T(`保存仓库模型配置失败：${Z.message}`)}).finally(()=>{W.disabled=!1,W.textContent="保存模型"})},j&&(j.onclick=()=>{j.disabled=!0,e.updateRepositorySettings(b.id,{defaultAdapter:"",defaultModel:""}).then(async Z=>{f=Z.repositories||f;let w=Z.syncedTaskCount??0,A=w>0?`（已同步更新 ${w} 个未开始工单）`:"";T(`已恢复「${Z.repository.name}」跟随用户默认模型${A}`),await t.onUserConfigUpdated(),x()}).catch(Z=>{T(`恢复默认失败：${Z.message}`)}).finally(()=>{j.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(b=>{b.onchange=()=>{let L=b.dataset.mgrWtToggle||"";if(!L)return;let P=b.checked;b.disabled=!0,e.updateRepositorySettings(L,{requireWalkthrough:P}).then(async W=>{f=W.repositories||f,T(`已为仓库「${W.repository.name}」${P?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(W=>{b.checked=!P,T(`更新仓库 Walkthrough 开关失败：${W.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(b=>{b.onchange=()=>{let L=b.dataset.mgrAuditToggle||"";if(!L)return;let P=b.checked;b.disabled=!0,e.updateRepositorySettings(L,{requireParentAuditRound:P}).then(async W=>{f=W.repositories||f,T(`已为仓库「${W.repository.name}」${P?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(W=>{b.checked=!P,T(`更新父单独立审计开关失败：${W.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(b=>{let L=b.dataset.mgrReviewPolicy||"",P=b.value;b.dataset.prev=P,b.onchange=()=>{if(!L)return;let W=b.value,j=b.dataset.prev||"Agent";b.disabled=!0,e.updateRepositorySettings(L,{reviewPolicy:W}).then(async X=>{f=X.repositories||f,b.dataset.prev=W,T(`已将「${X.repository.name}」最低审阅策略设为 ${W}`),await t.onUserConfigUpdated()}).catch(X=>{b.value=j,T(`更新审阅策略失败：${X.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(b=>{let L=b.dataset.mgrScopeMode||"",P=b.value;b.dataset.prev=P,b.onchange=()=>{if(!L)return;let W=b.value,j=b.dataset.prev||"EnforceWhenDeclared";b.disabled=!0,e.updateRepositorySettings(L,{scopeEnforcement:W}).then(async X=>{f=X.repositories||f,b.dataset.prev=W,T(`已将「${X.repository.name}」范围校验模式设为 ${W}`),await t.onUserConfigUpdated()}).catch(X=>{b.value=j,T(`更新范围校验模式失败：${X.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(b=>{let L=b.dataset.mgrIsolationMode||"",P=b.value;b.dataset.prev=P,b.onchange=()=>{if(!L)return;let W=b.value,j=b.dataset.prev||"Auto";b.disabled=!0,e.updateRepositorySettings(L,{workspaceIsolationMode:W}).then(async X=>{f=X.repositories||f,b.dataset.prev=W,T(`已将「${X.repository.name}」隔离策略设为 ${W}`),await t.onUserConfigUpdated(),await I(u)}).catch(X=>{b.value=j,T(`更新隔离策略失败：${X.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(b=>{b.onchange=()=>{let L=b.dataset.mgrSelfExpand||"";if(!L)return;let P=b.checked;b.disabled=!0,e.updateRepositorySettings(L,{allowAgentSelfExpandScope:P}).then(async W=>{f=W.repositories||f,T(`已为「${W.repository.name}」${P?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(W=>{b.checked=!P,T(`更新自批扩范围开关失败：${W.message}`)}).finally(()=>{b.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(b=>{let L=b.dataset.mgrSaveScopes||"",P=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(L)}"]`),W=()=>{if(!L||!P)return;let j=vl(P.value);b.disabled=!0,b.textContent="保存中...",e.updateRepositorySettings(L,{defaultAllowedScopes:j}).then(async X=>{f=X.repositories||f;let Z=X.repository.defaultAllowedScopes||[];P.value=Z.join(", "),T(Z.length>0?`已保存「${X.repository.name}」默认允许范围（${Z.length} 条）`:`已清空「${X.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(X=>{T(`保存默认范围失败：${X.message}`)}).finally(()=>{b.disabled=!1,b.textContent="保存范围"})};b.onclick=W,P&&(P.onkeydown=j=>{j.key==="Enter"&&(j.preventDefault(),W())})}),a.querySelectorAll("[data-mgr-switch]").forEach(b=>{b.onclick=()=>{let L=b.dataset.mgrSwitch||"";L&&(b.disabled=!0,e.switchRepository(L).then(async P=>{T(`已切换仓库：${P.repository.name}`),g(),await t.onRepositoryChanged()}).catch(P=>{T(`切换失败：${P.message}`),b.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(b=>{b.onclick=()=>{let L=b.dataset.mgrRemove||"",P=b.dataset.mgrName||L;L&&(async()=>{if(await Ye(`确定将仓库「${P}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(L,!1),T(`已移除仓库登记：${P}`),await t.onRepositoryChanged(),await I(u)}catch(j){let X=j.message;if(X.includes("force=true"))try{if(!await Ye(`${X}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(L,!0),T(`已强制移除仓库登记：${P}`),await t.onRepositoryChanged(),await I(u)}catch(Z){T(`强制移除失败：${Z.message}`)}else T(`移除失败：${X}`)}})()}});let N=a.querySelector("#mgrRepoPath");Hs(N,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let z=a.querySelector("#mgrAddRepoForm");z.onsubmit=b=>{b.preventDefault();let L=a.querySelector("#mgrAddRepoSubmitBtn"),P=a.querySelector("#mgrRepoPath").value.trim(),W=a.querySelector("#mgrRepoName").value.trim(),j=a.querySelector("#mgrRepoBranch").value.trim(),X=a.querySelector("#mgrVcsKind")?.value||"Auto",Z=a.querySelector("#mgrIsolationMode")?.value||"Auto",w=a.querySelector("#mgrCreateDir").checked,A=a.querySelector("#mgrInitGit").checked||w&&(X==="Auto"||X==="Git"),E=a.querySelector("#mgrInitCommit").checked;P&&(L.disabled=!0,L.textContent="处理中...",e.addOrCreateRepository({path:P,name:W||void 0,baseBranch:j||void 0,vcsKind:X,workspaceIsolationMode:Z,createDirectory:w,initializeGit:A,createInitialCommit:E,activate:!0}).then(async q=>{T(`已登记并切换到仓库：${q.repository.name}`),g(),await t.onRepositoryChanged()}).catch(q=>{T(`登记仓库失败：${q.message}`)}).finally(()=>{L.disabled=!1,L.textContent="+ 登记并切换"}))}}function M(){m();let $=c,S=u?.adapters||[],N=$?.defaultAdapter||"auto",z=$?.effectiveDefaultAdapter||u?.config?.defaultAdapter||"",b=[`<option value="auto"${N==="auto"?" selected":""}>自动选择可用运行环境${z?`（当前生效：${s(z)}）`:""}</option>`,...S.map(A=>{let E=A.displayName||A.name;return`<option value="${s(A.name)}"${N===A.name?" selected":""}>${s(E)}（${A.isAvailable?"就绪":"未连"}）</option>`})].join(""),L=A=>[`<option value=""${!A||A==="auto"?" selected":""}>跟随默认执行环境${z?`（${s(z)}）`:""}</option>`,...S.map(E=>{let q=E.displayName||E.name;return`<option value="${s(E.name)}"${A.toLowerCase()===E.name.toLowerCase()?" selected":""}>${s(q)}（${E.isAvailable?"就绪":"未连"}）</option>`})].join(""),P=Yn.map(A=>{let q=$?.modelTiers?.[A.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${A.badgeClass}">${s(A.label.toUpperCase())}</span>
              <strong>${s(A.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(A.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${A.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${A.key}">${L(q)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${A.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${s($?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${s($?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ye("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${P}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${b}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s($?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${s($?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${$?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s($?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${s($?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${$?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let W=a.querySelector("#ucDefaultAdapter"),j=Ot(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:u,adapterName:W.value,value:$?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});h.push(j);let X={};for(let A of Yn){let E=a.querySelector(`#ucTierAdapter_${A.key}`),q=a.querySelector(`#ucTierModelHost_${A.key}`),C=$?.modelTiers?.[A.key],U=E.value||W.value||"auto",l=Ot(q,{transport:e,boardState:u,adapterName:U,value:C?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${A.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});h.push(l),X[A.key]={adapterSelect:E,modelSelector:l},E.onchange=()=>{let v=E.value||W.value||"auto",R=v==="auto"?$?.effectiveDefaultAdapter||u?.config?.defaultAdapter||"":v,H=u?.modelsByAdapter?.[R]||[],y=l.getValue(),D=!y||H.some(B=>B.modelId.toLowerCase()===y.toLowerCase());l.setState({adapterName:v,value:D?y:H[0]?.modelId||""})};let p=a.querySelector(`[data-clear-tier="${A.key}"]`);p&&(p.onclick=()=>{E.value="",l.setState({adapterName:W.value||"auto",value:""})})}W.onchange=()=>{j.setState({adapterName:W.value});for(let A of Yn){let E=X[A.key];E.adapterSelect.value||E.modelSelector.setState({adapterName:W.value||"auto"})}};let Z=a.querySelector("#ucDefaultWorktreeRoot");Hs(Z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let w=a.querySelector("#userConfigForm");w.onsubmit=A=>{A.preventDefault();let E=a.querySelector("#ucSaveBtn"),q=W.value,C=j.getValue(),U=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),l=a.querySelector("#ucServerHost").value.trim(),p=Number(a.querySelector("#ucServerPort").value)||18490,v=a.querySelector("#ucUpdateFeedUrl").value,R=a.querySelector("#ucNotifyHumanAction").checked,H={pro:{adapterName:X.pro.adapterSelect.value,model:X.pro.modelSelector.getValue()},flash:{adapterName:X.flash.adapterSelect.value,model:X.flash.modelSelector.getValue()},lite:{adapterName:X.lite.adapterSelect.value,model:X.lite.modelSelector.getValue()}};E.disabled=!0,e.updateUserConfig({defaultAdapter:q,defaultModel:C,modelTiers:H,defaultWorktreeRoot:U,serverHost:l,serverPort:p,updateFeedUrl:v.trim(),notifyOnHumanActionReady:R}).then(async y=>{c=y,u&&(u.userConfig=y);let D=y.syncedTaskCount??0,B=D>0?`（已同步更新 ${D} 个未开始工单）`:"";T(`逐用户配置与模型档位已保存${B}`),await t.onUserConfigUpdated(),M()}).catch(y=>{T(`保存失败：${y.message}`)}).finally(()=>{E.disabled=!1})}}return{open($,S="repos"){o=S,Ve("repoManagerModal"),I($)},close:g}}function hi(e,t,n,a){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),u=document.getElementById("scheduleFormTitle"),f=document.getElementById("schName"),d=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),h=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),I=document.getElementById("schCronPreset"),F=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),M=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),S=document.getElementById("schPriority"),N=document.getElementById("schMode"),z=document.getElementById("schWorkflowWrap"),b=document.getElementById("schWorkflowId"),L=document.getElementById("schWorkflowMeta"),P=document.getElementById("schWorkflowInputsHost"),W=document.getElementById("schAutoMerge"),j=document.getElementById("schTierShortcutHost"),X=document.getElementById("schAdapter"),Z=document.getElementById("schModelSelectorHost"),w=document.getElementById("schPreset"),A=document.getElementById("schTagPicker"),E=document.getElementById("schEnabled"),q=document.getElementById("schPublish"),C=null,U=null,l=new Set,p=null,v=[],R=[],H={},y=0,D=()=>{let ne=d.value==="Cron";c.classList.toggle("hidden",ne),h.classList.toggle("hidden",!ne)},B=async(ne,pe=!0)=>{try{let G=N.value==="Workflow";if(z.classList.toggle("hidden",!G),!G){L.textContent="",P.classList.add("hidden"),P.innerHTML="";return}let ie=++y;H=pe?{...H,..._t(P)}:{};let oe=ne!==void 0?ne||"":b.value;oe&&!Array.from(b.options).some(me=>me.value===oe)&&(b.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(oe)}">${s(oe)}</option>`,b.value=oe);try{v=await mn(e,C?.activeRepositoryId)}catch{v=[]}if(ie!==y)return;b.innerHTML=pn(v,oe),b.value=oe;let ce=v.find(me=>me.canonicalRef===oe);if(L.textContent=ce?[ce.description,ce.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!oe){R=[],P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{R=await fn(e,oe)}catch{R=[]}if(ie!==y)return;P.innerHTML=Tn(R,H,!1,"sch")}catch{}},V=()=>{En(j,C,{adapterName:X.value,model:p?.getValue()||""},{onSelectTier:(ne,pe)=>{if(X.value==="auto")ee("auto",ne);else if(pe.isConfigured){let G=(C?.adapters||[]).find(ie=>ie.name.toLowerCase()===pe.adapterName.toLowerCase());G&&(X.value=G.name),ee(X.value,pe.model)}else ee(X.value,ne),T(`${ne.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);V()},onOpenTierConfig:a})},ee=(ne,pe)=>{if(!C)return;let G=ne==="auto",ie=G?$t(C):ne,oe=C.modelsByAdapter?.[ie]||[],ce=pe??(G?"flash":C.config.defaultModel||oe[0]?.modelId||"pro");p?p.setState({boardState:C,adapterName:ne,value:ce,includeTierOptions:G}):p=Ot(Z,{transport:e,boardState:C,adapterName:ne,value:ce,allowEmpty:!1,includeTierOptions:G,allowCustom:!0,onChange:()=>V()}),V()},O=(ne,pe,G)=>{if(!C)return;let ie=$t(C),oe=C.adapters||[],ce=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(ie)}）</option>`,...oe.map(Ie=>`<option value="${s(Ie.name)}">${s(Ie.displayName||Ie.name)} (${Ie.isAvailable?"就绪":"未连"})</option>`)];ne&&ne!=="auto"&&!oe.some(Ie=>Ie.name===ne)&&ce.push(`<option value="${s(ne)}">${s(ne)}</option>`),X.innerHTML=ce.join("");let me=ne||ie;X.value=me,ee(me,pe);let Se=[...new Set(["default",...C.config?.verifyPresets||[],"skip"])];w.innerHTML=Se.map(Ie=>`<option value="${s(Ie)}">${Ie==="default"?"默认验证":Ie==="skip"?"跳过验证":s(Ie)}</option>`).join(""),w.value=G||"default";let xe=on(C.snapshot?.tags||[]);if(xe.length===0){A.innerHTML='<div class="empty-col">暂无标签</div>';return}A.innerHTML=xe.map(({tag:Ie,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${Ie.id}" ${l.has(Ie.id)?"checked":""} />
        <span class="color-dot" style="background:${s(Ie.color)};"></span>
        <span class="picker-text">${s(Ie.name)}</span>
      </label>
    `).join(""),A.querySelectorAll("[data-sch-tag]").forEach(Ie=>{Ie.onchange=()=>{let he=Number(Ie.dataset.schTag);Ie.checked?l.add(he):l.delete(he)}})},Q=()=>{U=null,l=new Set,u.textContent="新建定时任务",o.reset(),d.value="Interval",m.value="60",g.value="0 9 * * *",I.value="",F.value="",x.value="0",S.value="50",N.value="AutoImplement",b.innerHTML='<option value="">— 请选择工作流模板 —</option>',b.value="",R=[],H={},W.value=C?.config.autoMergeByDefault===!1?"false":"true",E.checked=!0,q.checked=!0,D(),B("",!1),O()},ae=ne=>{if(U=ne.id,l=new Set(ne.tagIds||[]),u.textContent=`编辑定时任务 #${ne.id}：${ne.name}`,f.value=ne.name,d.value=ne.scheduleKind,m.value=String(ne.intervalMinutes||60),g.value=ne.cronExpression||"0 9 * * *",I.value="",F.value=ne.precheckCommand||"",x.value=String(typeof ne.precheckTimeoutSeconds=="number"&&ne.precheckTimeoutSeconds>=0?ne.precheckTimeoutSeconds:0),M.value=ne.taskTitleTemplate,$.value=ne.taskDescription||"",S.value=String(ne.priority),!Array.from(N.options).some(G=>G.value===ne.executionMode)&&ne.executionMode){let G=document.createElement("option");G.value=ne.executionMode,G.textContent=ne.executionMode,G.hidden=!0,N.appendChild(G)}N.value=ne.executionMode||"AutoImplement";let pe=ne.workflowId||"";b.innerHTML=pe?`<option value="">— 请选择工作流模板 —</option><option value="${s(pe)}">${s(pe)}</option>`:'<option value="">— 请选择工作流模板 —</option>',b.value=pe,W.value=ne.autoMerge?"true":"false",E.checked=ne.enabled,q.checked=ne.publishImmediately,H=ne.workflowInputs?{...ne.workflowInputs}:{},D(),B(pe,!0),O(ne.adapterName,ne.model,ne.verifyPreset)},K=ne=>{if(ne.scheduleKind==="Cron")return`Cron: ${ne.cronExpression||"-"}`;let pe=ne.intervalMinutes;return pe%1440===0?`每 ${pe/1440} 天`:pe%60===0?`每 ${pe/60} 小时`:`每 ${pe} 分钟`},le=ne=>{let pe=!!(ne.precheckCommand&&ne.precheckCommand.trim()),G=ne.lastPrecheckOutcome&&ne.lastPrecheckOutcome!=="None";if(!pe&&!G&&(ne.healthySkipCount||0)<=0)return"";let ie=gs(ne.lastPrecheckOutcome),oe=ne.precheckTimeoutSeconds>0?`${ne.precheckTimeoutSeconds}s`:"不限时",ce=ne.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(et(ne.lastPrecheckAtUtc))}</span>`:"",me=pe?`<div class="schedule-precheck-cmd" title="${s(ne.precheckCommand)}">命令 (${oe})：${s(ne.precheckCommand)}</div>`:"",Se=ne.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(ne.lastPrecheckSummary)}">${s(ne.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ie.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ie.tagClass}">${s(ie.label)}</span>
            <span class="tag">健康跳过 ${ne.healthySkipCount||0} 次</span>
          </span>
          ${ce}
        </div>
        ${me}
        ${Se}
      </div>
    `},we=()=>{if(!C)return;let ne=C.snapshot?.scheduledTasks||[];if(ne.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=ne.map(G=>{let ie=G.lastTaskStatus?Mt[G.lastTaskStatus]||G.lastTaskStatus:"已移除",oe=!!(G.lastTaskId&&G.lastTaskStatus&&!["Done","Cancelled"].includes(G.lastTaskStatus)),ce=!!(G.precheckCommand&&G.precheckCommand.trim()),me=gs(G.lastPrecheckOutcome),Se=G.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${G.lastTaskId}">上次工单 #${G.lastTaskId} [${s(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',xe=le(G),Ie=G.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(G.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${G.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${G.lastTaskId}">查看阻塞工单 #${G.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${G.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ce||G.lastPrecheckOutcome&&G.lastPrecheckOutcome!=="None"?`<span class="tag ${me.tagClass}">${s(me.label)}</span>`:"",De=ce||(G.healthySkipCount||0)>0?` · 健康跳过 ${G.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${G.hasOverlapWarning||G.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(G.name)}</strong>
              <span class="tag ${G.enabled?"tag-hash":""}">${G.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(K(G))}</span>
              ${G.executionMode==="Workflow"||G.workflowId?`<span class="tag tag-wf">WF:${s(un(G.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ce&&oe?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${G.id} · 建单 ${G.triggerCount} 次${De}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(G.taskTitleTemplate)} · ${s(G.model)} · P${G.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${G.enabled?s(et(G.nextRunAtUtc)):"已停用"}</strong>
            ${G.lastTriggeredAtUtc?` · 上次建单：${s(et(G.lastTriggeredAtUtc))}`:""}
          </div>
          ${xe}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${Se}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${G.id}" data-next-enabled="${G.enabled?"false":"true"}">${G.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${G.id}">${ce?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${G.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${G.id}">删除</button>
            </div>
          </div>
          ${Ie}
        </div>
      `}).join("");let pe=new Map(ne.map(G=>[G.id,G]));i.querySelectorAll("[data-jump-sch-task]").forEach(G=>{G.onclick=()=>{He("scheduleModal"),n(Number(G.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.toggleSch),oe=G.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,oe),T(oe?"定时任务已启用":"定时任务已停用"),await t()}catch(ce){T(`切换失败：${ce.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.triggerSch),oe=G.textContent||"立即触发";G.disabled=!0,G.textContent="执行中…",(async()=>{try{let ce=await e.triggerScheduleNow(ie);T(ce.message||(ce.created?"已触发创建工单":"检查完成")),await t()}catch(ce){T(`触发失败：${ce.message}`)}finally{G.disabled=!1,G.textContent=oe}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),T("警告标识已消除"),await t()}catch(oe){T(`消除失败：${oe.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(G=>{G.onclick=()=>{let ie=pe.get(Number(G.dataset.editSch));ie&&ae(ie)}}),i.querySelectorAll("[data-del-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),T("定时任务已删除"),U===ie&&Q(),await t()}catch(oe){T(`删除失败：${oe.message}`)}})()}})};d.onchange=D,N.onchange=()=>{B(void 0,!0)},b.onchange=()=>{H={},B(b.value,!1)},X.onchange=()=>{let ne=X.value,pe=p?.getValue()||"",G=ne==="auto"?$t(C):ne,ie=C?.modelsByAdapter?.[G]||[],oe=ne==="auto"||ie.some(ce=>ce.modelId.toLowerCase()===pe.toLowerCase());ee(ne,oe?pe:ie[0]?.modelId||pe)},I.onchange=()=>{I.value&&(g.value=I.value)};let ge=()=>{p?.destroy(),p=null,He("scheduleModal")};return Je({id:"scheduleModal",onClose:ge}),document.getElementById("closeScheduleModalBtn").onclick=ge,document.getElementById("resetScheduleFormBtn").onclick=()=>Q(),o.addEventListener("submit",ne=>{ne.preventDefault(),(async()=>{try{if(N.value==="Workflow"&&!b.value){T("选择工作流编排模式时请选择工作流模板");return}let pe;if(N.value==="Workflow"&&b.value){let me={...H,..._t(P)};for(let Se of R)if(Se.required&&!(me[Se.name]??"").trim()){T(`请填写工作流必填参数：${Se.name}`);return}pe=Mn(me)}let G=F.value.trim(),ie=Number(x.value),oe=Number.isFinite(ie)&&x.value.trim()!==""?Math.max(0,Math.round(ie)):0,ce={name:f.value.trim(),enabled:E.checked,scheduleKind:d.value,intervalMinutes:Number(m.value)||60,cronExpression:d.value==="Cron"?g.value.trim():null,taskTitleTemplate:M.value.trim(),taskDescription:$.value.trim(),priority:Number(S.value)||50,executionMode:N.value,workflowId:N.value==="Workflow"?b.value:null,clearWorkflowId:U!==null&&N.value!=="Workflow",...N.value==="Workflow"&&pe?{workflowInputs:pe}:{},clearWorkflowInputs:U!==null&&(N.value!=="Workflow"||!pe),autoMerge:W.value==="true",adapterName:X.value,model:p?.getValue()||"pro",verifyPreset:w.value,tagIds:[...l],publishImmediately:q.checked,precheckCommand:G||null,clearPrecheckCommand:U!==null&&!G,precheckTimeoutSeconds:oe};U!==null?(await e.updateSchedule(U,ce),T("定时任务已更新")):(await e.createSchedule(ce),T("定时任务已创建")),Q(),await t()}catch(pe){T(`保存定时任务失败：${pe.message}`)}})()}),{open(ne){C=ne,Q(),we(),Ve("scheduleModal",{focusSelector:"#schName"})},refresh(ne){C=ne,r.classList.contains("hidden")||(p?.setState({boardState:ne}),V(),we())}}}function yl(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${r} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function vi(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),u=document.getElementById("wfLocalLaunchWrap"),f=document.getElementById("wfLocalLaunchForm"),d=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),h=document.getElementById("wfLocalLaunchInputsHost"),m=document.getElementById("wfLocalLaunchSubmitBtn"),g=document.getElementById("wfLocalRunList"),I=document.getElementById("wfLocalDetailHost"),F=[],x=null,M=null,$=new Map,S=new Map,N=new Map,z=new Map,b=new Map,L=new Map,P=[],W=[],j=0,X=null,Z="graph",w=()=>{X&&(X.destroy(),X=null)},A=(H,y)=>`${H}:${y?.run?.currentExecutionId||y?.run?.currentStepId||""}`,E=H=>{let y=`${H}:`;for(let D of[...$.keys()])(D===H||D.startsWith(y))&&$.delete(D);for(let D of[...S.keys()])(D===H||D.startsWith(y))&&S.delete(D)},q=H=>{let y=H.filter(B=>!B.isTerminal).length,D=H.filter(B=>B.waitingApproval||B.status==="WaitingApproval").length;t.onCountsChanged?.(y,D)},C=async H=>{let y=++j,D=H!==void 0?H:d.value;try{P=await mn(e,null)}catch{P=[]}if(y!==j)return;let B=P.filter(ee=>(!ee.kind||ee.kind==="Workflow")&&!ee.hasCommandVerify);d.innerHTML=pn(B,D,"— 选择可轻量运行的工作流 —"),d.value=D;let V=B.find(ee=>ee.canonicalRef===D);if(c.textContent=V?.description||"",!D){W=[],h.innerHTML="",h.classList.add("hidden");return}h.classList.remove("hidden"),h.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{W=await fn(e,D)}catch{W=[]}y===j&&(h.innerHTML=yl(W))},U=()=>{let H=i.checked?F.filter(y=>!y.isTerminal):F;if(H.length===0){g.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}g.innerHTML=H.map(y=>{let D=Aa(y.status),B=x===y.runId,V=y.waitingApproval||y.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${B?"is-selected":""}${V?" is-approval-item":""}" data-local-run="${s(y.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(y.workflowName||un(y.workflowId))}</strong>
            <span class="tag ${D.cls}">${s(D.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(y.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${y.totalStepsExecuted}</span>
            ${y.currentStepId?`<span class="tag tag-plan">当前: ${s(y.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(et(y.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),g.querySelectorAll("[data-local-run]").forEach(y=>{y.onclick=()=>{let D=y.dataset.localRun;D&&p(D)}})},l=()=>{let H=document.getElementById("wfLocalApprovalNote");if(H&&x&&N.set(x,H.value),!M?.run){I.dataset.wfLocalSig!=="__empty__"&&(w(),I.dataset.wfLocalSig="__empty__",I.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:y,currentPrompt:D}=M,B=Array.isArray(M.executions)?M.executions:[],V=y.waitingApproval||y.status==="WaitingApproval",ee=A(y.runId,M),O=M.pendingApproval||$.get(ee)||null,Q=S.get(ee),ae=z.get(y.runId),K=b.get(y.runId),le=L.get(y.workflowId),we=Aa(y.status),ge=M.maxTotalSteps||le?.preview?.maxTotalSteps||50,ne=JSON.stringify({runId:y.runId,status:y.status,isTerminal:y.isTerminal,waitingApproval:V,currentStepId:y.currentStepId,currentExecutionId:y.currentExecutionId,totalStepsExecuted:y.totalStepsExecuted,maxSteps:ge,lastError:y.lastError,outcomeSummary:y.outcomeSummary,execLen:B.length,lastExecStatus:B[B.length-1]?.status,lastExecEnded:B[B.length-1]?.endedAtUtc,loopDomains:y.loopDomainIterations,hasPreview:!!le?.preview?.nodes?.length,approvalStep:O?.stepId,approvalNonce:O?.approvalNonce||"",requireNoteOnReject:!!O?.requireNoteOnReject,approvalErr:Q,analyticsRounds:ae?.rounds?.length??-1,analyticsTokens:ae?`${ae.totalInputTokens}:${ae.totalOutputTokens}:${ae.totalCachedTokens}:${ae.totalEstimatedCostUsd}`:"",analyticsErr:K||"",promptStep:D?.stepId,promptText:D?.fullPrompt||D?.prompt||"",viewMode:Z});if(I.dataset.wfLocalSig===ne)return;w(),I.dataset.wfLocalSig=ne;let pe="";if(V){let he=O?.approvalNonce||"",De=O?.prompt||D?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Pe=N.get(y.runId)||"";pe=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(O?.stepId||y.currentStepId||"approval")})</span>
            ${O?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(De)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${O?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(Pe)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${he?"审批凭证 (approvalNonce) 已就绪":Q?`获取审批凭证失败：${s(Q)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${he?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${he?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${he?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let G=new Map(B.map(he=>[he.stepId,he])),ie=le?.preview?.nodes?.length?le.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):B.reduce((he,De)=>(De.stepId.includes("/")&&he.some(Pe=>Pe.id===De.stepId.split("/")[0])||he.some(Pe=>Pe.id===De.stepId)||he.push({id:De.stepId,label:De.stepId,kind:De.stepKind}),he),[]),oe=ie.length>0?`<div class="wf-progress-strip">${ie.map((he,De)=>{let Pe=G.get(he.id),Ke=y.currentStepId===he.id,it=Pe?.status||"Pending";Ke&&V?it="WaitingApproval":Ke&&y.status==="WaitingVerify"&&(!Pe||Pe.status==="Pending"||Pe.status==="Running")?it="WaitingVerify":Ke&&y.status==="WaitingMerge"&&(!Pe||Pe.status==="Pending"||Pe.status==="Running")?it="WaitingMerge":Ke&&y.status==="Running"&&(!Pe||Pe.status==="Pending")&&(it="Running");let Re=rn(it),Ut=Pe&&(Pe.globalAttempt>1||Pe.loopIteration>0)?`<span class="wf-step-iter">#${Pe.globalAttempt}${Pe.loopIteration>0?`/L${Pe.loopIteration}`:""}</span>`:"",Fe="";if(he.kind.toLowerCase()==="parallel"){let Oe=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(B.filter(je=>je.stepId.startsWith(`${he.id}/`)).map(je=>je.stepId))];Oe.length>0&&(Fe=`<span class="wf-step-iter">⑂${Oe.filter(ot=>{let Xe=G.get(ot);return Xe&&(Xe.status==="Completed"||Xe.status==="Done"||Xe.status==="Skipped")}).length}/${Oe.length}</span>`)}return`
            ${De>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Re.cls}${Ke?" is-current":""}">
              <span>${Re.icon}</span>
              <span class="wf-step-name">${s(he.label)}</span>
              <span class="wf-step-kind">${s(he.kind)}</span>
              ${Fe}
              ${Ut}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',me=Object.entries(y.loopDomainIterations||{}).map(([he,De])=>`<span class="tag tag-wf">🔁 ${s(he)}: ${De}</span>`).join(" "),Se=B.slice(-15).reverse().map(he=>{let De=rn(he.status),Pe=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${De.cls}">${De.icon} ${s(he.stepId)}</span>
          <span class="tag">${s(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${s(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${s(he.nextStepId)}</span>`:""}
          ${Pe?`<div class="wf-exec-note">${s(Pe)}</div>`:""}
        </div>
      `}).join(""),xe=!!le?.preview?.nodes?.length,Ie=xe&&Z==="graph";if(I.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(y.workflowName||y.workflowId)}</strong>
            <span class="tag ${we.cls}">${s(we.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(y.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(y.workflowId)}</code> · 步数 ${y.totalStepsExecuted}/${ge}
            ${y.storageDirPath?` · 存储: <code class="mono">${s(y.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${y.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${y.lastError?`<div class="banner banner-err">${s(y.lastError)}</div>`:""}
      ${y.outcomeSummary?`<div class="banner banner-info">${s(y.outcomeSummary)}</div>`:""}
      ${pe}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${me||'<span class="text-faint">无循环迭代</span>'}</div>
            ${xe?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Ie?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Ie?'<div id="wfLocalGraphHost"></div>':oe}
      </div>

      ${D&&!y.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${s(D.stepId||"")})</h3>
            ${D.effectiveSessionMode?`<span class="tag">${s(D.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(D.fullPrompt||D.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${B.length})</h3>
        </div>
        <div class="wf-exec-list">${Se||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Ks(ae,{loading:!ae&&!K,error:K,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:y.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{Z=Z==="graph"?"strip":"graph",delete I.dataset.wfLocalSig,l()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:y.runId,includeRounds:!0}).then(he=>{z.set(y.runId,he),b.delete(y.runId),x===y.runId&&(delete I.dataset.wfLocalSig,l())}).catch(he=>{b.set(y.runId,he.message),x===y.runId&&(delete I.dataset.wfLocalSig,l())})}),Ie&&le?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(X=ns(he,{mode:"runtime",direction:"LR",readOnly:!0}),X.render(Hn(le.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:y,executions:B,currentPrompt:D,isApprovalWait:V}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{gt(y.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{R(),t.onOpenLibrary?.(y.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Ye(`确定取消轻量流程 ${y.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(y.runId,"用户在轻量流程面板取消运行"),T(`已取消 ${y.runId}`),await v(y.runId)}catch(De){T(`取消失败：${De.message}`)}})()}),V){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>N.set(y.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{E(y.runId),delete I.dataset.wfLocalSig,p(y.runId)});let De=async Pe=>{try{let Ke=M?.pendingApproval||$.get(A(y.runId,M)),it=Ke?.approvalNonce;if(!it){T("尚未获取到审批凭证 (approvalNonce)");return}let Re=document.getElementById("wfLocalApprovalNote"),Ut=Re?.value.trim()||void 0;if(!Pe&&Ke?.requireNoteOnReject&&!Ut){T("该审批步骤要求驳回时必须填写原因说明"),Re?.focus();return}await e.resolveWorkflowApproval(y.runId,{approved:Pe,approvalNonce:it,note:Ut}),N.delete(y.runId),E(y.runId),delete I.dataset.wfLocalSig,T(Pe?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await v(y.runId)}catch(Ke){T(`审批失败：${Ke.message}`),E(y.runId),delete I.dataset.wfLocalSig,await p(y.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{De(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{De(!1)})}},p=async H=>{try{x=H,U();let y=await e.getWorkflowRun(H);if(x!==H)return;if(!y?.run)throw new Error("工作流运行详情数据不完整");M=y;let D=y.run.waitingApproval||y.run.status==="WaitingApproval",B=A(H,y);if(!D)E(H);else if(y.pendingApproval?.approvalNonce)$.set(B,y.pendingApproval),S.delete(B);else if(!$.get(B)?.approvalNonce)try{let V=await e.getWorkflowApproval(H);x===H&&($.set(B,V),S.delete(B))}catch(V){S.set(B,V.message)}if(y.run.workflowId&&!L.has(y.run.workflowId))try{let V=await e.validateWorkflow(y.run.workflowId);L.set(y.run.workflowId,V)}catch{}try{let V=await e.getWorkflowAnalytics({runId:H,includeRounds:!0});x===H&&(z.set(H,V),b.delete(H))}catch(V){x===H&&b.set(H,V.message)}x===H&&l()}catch(y){w(),delete I.dataset.wfLocalSig,I.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(y.message)}</div>`}},v=async H=>{try{F=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],q(F),U();let D=H||(x&&F.some(B=>B.runId===x)?x:null)||F.find(B=>!B.isTerminal)?.runId||F[0]?.runId||null;D?await p(D):(x=null,M=null,l())}catch(y){g.innerHTML=`<div class="banner banner-err">${s(y.message)}</div>`}},R=()=>{w(),He("sessionLocalModal")};return Je({id:"sessionLocalModal",onClose:R}),a.onclick=R,r.onclick=()=>{v()},i.onchange=U,o.onclick=()=>{let H=u.classList.contains("hidden");u.classList.toggle("hidden",!H),H&&C()},d.onchange=()=>{C(d.value)},f.addEventListener("submit",H=>{H.preventDefault(),(async()=>{let y=d.value;if(!y){T("请选择要启动的工作流模板");return}let D=_t(h);for(let B of W)if(B.required&&!(D[B.name]??"").trim()){T(`请填写必填参数：${B.name}`);return}m.disabled=!0,m.textContent="启动中…";try{let V=(await e.startSessionLocalWorkflow({workflowId:y,inputs:Object.keys(D).length>0?D:void 0})).run?.runId;u.classList.add("hidden"),T(V?`已启动轻量流程 ${V}`:"已启动轻量流程"),await v(V)}catch(B){T(`启动失败：${B.message}`)}finally{m.disabled=!1,m.textContent="启动 wfl_* 运行"}})()}),{async open(H){Ve("sessionLocalModal");try{H?(u.classList.remove("hidden"),await C(H)):u.classList.add("hidden"),await v()}catch(y){T(`打开轻量流程面板失败：${y.message}`)}},async refreshBadge(){try{let H=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});q(Array.isArray(H?.runs)?H.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await v()}catch{}},resetCaches(){w(),L.clear(),$.clear(),S.clear(),N.clear(),z.clear(),b.clear(),x=null,M=null,F=[],delete I.dataset.wfLocalSig},close:R}}var bl=600,wl=18e4,On=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),kl=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Et(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function ha(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function $l(e){return e==null||!Number.isFinite(e)||e<=0?"":`${ha(e)}/s`}function Sl(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=ha(e.downloadedBytes),r=e.totalBytes?` / ${ha(e.totalBytes)}`:"",i=$l(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function yi(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,u=!1,f=!1,d=!1,c=null,h=!1,m=null,g=null,I=!1,F=null,x=null,M,$=!1,S=!1,N=(l,p)=>{if(!l)return!1;if(p!==null&&l.finishedAtUtc){let v=Date.parse(l.finishedAtUtc);if(Number.isFinite(v)&&v<p-5e3)return!1}return!0},z=()=>{He("updateModal")};Je({id:"updateModal",onClose:z}),a.onclick=z;let b=(l,p)=>{I===l&&!p||(I=l,l&&F===null?F=Date.now():l||(F=null),t.onReconnectingChange(l,p))},L=()=>{M!==void 0&&(window.clearTimeout(M),M=void 0)},P=()=>{L(),M=window.setTimeout(()=>{X()},bl)},W=l=>{r=l,c=null,t.onStatusLoaded?.(l)},j=l=>{let p=g,v=N(l.lastResult,p)?l.lastResult:null,R=v?l:{...l,lastResult:null};if(L(),h=!1,m=null,g=null,x=null,b(!1),W(R),U(),v&&(v.rolledBack||!v.succeeded)){let y=v.message||(v.rolledBack?`更新失败并已自动回滚至 ${Et(v.fromVersion)}`:`更新未成功（${Et(v.fromVersion)} → ${Et(v.toVersion)}）`);T(y,{isError:!0,durationMs:12e3});return}let H=Et(v?.toVersion||R.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),T(`已热更新至 ${H}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(R),T(`已更新至 ${H}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function X(){if(!$){$=!0;try{let l=await e.getUpdateStatus();if(h&&m&&l.bootId&&l.bootId!==m){j(l);return}if(W(l),l.state==="Switching"){h=!0,m||(m=l.bootId),g===null&&(g=Date.now()),b(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),U(),P();return}if(On.has(l.state)){U(),P();return}L();let p=h;h=!1,m=null,g=null,b(!1),U(),p&&l.state==="Failed"&&l.errorMessage&&T(`更新失败：${l.errorMessage}`,{isError:!0})}catch{if(h||I||r?.state==="Switching"){if(I||b(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(F?Date.now()-F:0)>=wl){L(),h=!1,b(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",U(),T(x,{isError:!0});return}U(),P()}else L()}finally{$=!1}}}function Z(){L(),P()}async function w(){i=!0,c=null,an("updateModal")&&U();try{let l=await e.getUpdateStatus();return W(l),On.has(l.state)&&(l.state!=="Checking"&&(h=!0,m||(m=l.bootId),g===null&&(g=Date.now())),l.state==="Switching"&&b(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Z()),l}catch(l){return c=l.message||"读取更新状态失败",null}finally{i=!1,an("updateModal")&&U()}}async function A(){if(!(o||h||I)){o=!0,x=null,c=null,U();try{let l=await e.checkForUpdates();W(l),l.state==="Failed"&&l.errorMessage?T(`检查更新失败：${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?T(`发现新版本 ${Et(l.lastCheck.latestVersion)}`):T("当前已是最新版本"))}catch(l){let p=l.message||"检查更新失败";c=p,T(`检查更新失败：${p}`,{isError:!0})}finally{o=!1,U()}}}async function E(){if(!r||!r.lastCheck?.canApply||h||I)return;let l=r.activeMergeCount>0||r.activeTestCount>0;if(!(d&&l&&!await Ye(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){m=r.bootId,h=!0,g=Date.now(),x=null,c=null,U();try{let p=await e.applyUpdate(d);if(W(p),p.bootId&&m&&p.bootId!==m){j(p);return}p.state==="Switching"&&b(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),On.has(p.state)?(U(),Z()):(h=!1,m=null,g=null,U(),p.state==="Failed"&&p.errorMessage&&T(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let v=p.message||"触发更新失败";h=!1,m=null,g=null,c=v,U(),T(`触发更新失败：${v}`,{isError:!0})}}}async function q(){if(!u){u=!0,U();try{let l=await e.cancelUpdate();W(l),On.has(l.state)||(L(),h=!1,m=null,g=null,b(!1)),T("已请求取消更新")}catch(l){T(`取消更新失败：${l.message}`,{isError:!0})}finally{u=!1,U()}}}async function C(){if(!f){f=!0,U();try{let l=await e.dismissUpdateResult();W(l)}catch(l){T(`关闭更新结果提示失败：${l.message}`,{isError:!0})}finally{f=!1,U()}}}function U(){if(!an("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${s(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let me=n.querySelector("#updateRetryLoadBtn");me&&(me.onclick=()=>{w()});return}let l=r,p=l.installMode==="ReleaseBundle",v=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',R=cn(l.currentCommit),H=o||I||On.has(l.state),y=I||On.has(l.state),D=!I&&kl.has(l.state),B=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${H?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(l.gitBranch||"未知分支")}${l.gitUpstream?` → ${s(l.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,V="";if(l.lastResult){let me=l.lastResult,xe=me.rolledBack||!me.succeeded?"banner-err":"banner-ok",Ie=me.rolledBack?`上次更新失败，已自动回滚至 ${Et(me.fromVersion)}`:me.succeeded?`已成功更新：${Et(me.fromVersion)} → ${Et(me.toVersion)}`:`上次更新未成功（${Et(me.fromVersion)} → ${Et(me.toVersion)}）`;V=`
        <div class="banner ${xe} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Ie)}</strong></div>
            ${me.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(me.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(et(me.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${f?"disabled":""}>知道了</button>
        </div>
      `}let ee=x||c||(l.state==="Failed"?l.errorMessage:null),O=ee?`<div class="banner banner-err">${s(ee)}</div>`:"",Q="";if(y){let me=Sl(l,I),Se=me.percent!==null?`${Math.max(2,Math.min(100,me.percent))}%`:"100%",xe=I||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Ie=I||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=I||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${l.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";Q=`
        <div class="${Ie}">
          <div class="test-progress-head">
            <span><strong>${s(me.title)}</strong></span>
            <span class="test-progress-meta">${s(me.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${xe}" style="width:${Se};"></span>
          </div>
          ${he}
          ${D?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${u?"disabled":""}>${u?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ae="",K=l.lastCheck;if(K&&!I&&l.state!=="Switching")if(!K.hasUpdate)ae=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(Et(K.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(et(K.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let me=[];K.assetSizeBytes&&me.push(`<span class="tag">包体积 ${s(ha(K.assetSizeBytes))}</span>`),K.latestCommit&&me.push(`<span class="tag mono">${s(cn(K.latestCommit))}</span>`),!p&&K.behindCount>0&&me.push(`<span class="tag tag-hash">落后 ${K.behindCount} 提交</span>`),!p&&K.aheadCount>0&&me.push(`<span class="tag tag-warn">领先 ${K.aheadCount} 提交</span>`),!p&&K.dirtyFileCount>0&&me.push(`<span class="tag tag-warn">未提交改动 ${K.dirtyFileCount} 项</span>`),K.publishedAtUtc&&me.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(et(K.publishedAtUtc))}</span>`);let Se=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${l.activeMergeCount}</strong> 个在途合并、<strong>${l.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",xe=K.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(K.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Ie=K.canApply&&!y?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${d?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ae=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(et(K.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Et(K.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(Et(K.latestVersion))}</strong>
              ${me.join("")}
            </div>
            ${K.releaseNotes?`<pre class="update-notes-pre">${s(K.releaseNotes)}</pre>`:""}
            ${Se}
            ${xe}
            ${Ie}
          </div>
        `}else!K&&!y&&(ae=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let le=!!(K?.hasUpdate&&K?.canApply&&!H),we=!!K?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Et(l.currentVersion))}</span>
            ${R?`<span class="tag mono" title="${s(l.currentCommit)}">${s(R)}</span>`:""}
            ${v}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(et(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(l.installDirectory)}</div>`:""}
        ${B}
      </div>

      ${V}
      ${O}
      ${Q}
      ${ae}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${H?"disabled":""}>
          ${ye("refresh",13)}<span>${o?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${we?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${le?"":"disabled"}>
              ${ye("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let ge=n.querySelector("#updateEditFeedBtn");ge&&(ge.onclick=()=>{z(),t.onOpenUpdateFeedSettings()});let ne=n.querySelector("#updateDismissResultBtn");ne&&(ne.onclick=()=>{C()});let pe=n.querySelector("#updateCancelBtn");pe&&(pe.onclick=()=>{q()});let G=n.querySelector("#updateForceDuringMergeCb");G&&(G.onchange=()=>{d=G.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{A()});let oe=n.querySelector("#updateApplyBtn");oe&&(oe.onclick=()=>{E()});let ce=n.querySelector("#updateCloseFootBtn");ce&&(ce.onclick=z)}return{open(){Ve("updateModal"),U(),w()},close:z,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(W(l),On.has(l.state)&&(l.state!=="Checking"&&(h=!0,m=l.bootId,g===null&&(g=Date.now())),l.state==="Switching"&&b(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Z()),!S&&l.lastResult){S=!0;let p=l.lastResult;p.rolledBack?T(`上次更新失败，已自动回滚至 ${Et(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?T(`已成功热更新至 ${Et(p.toVersion)}`,{durationMs:6e3}):T(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var xl=600,bi=6e4;function Tl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let r=Math.floor(a/60),i=a%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),u=r%24;return u>0?`${o} 天 ${u} 小时`:`${o} 天`}function wi(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,u=null,f="normal",d=null,c=null,h=null,m,g=!1,I=()=>{He("systemModal")};Je({id:"systemModal",onClose:I}),a.onclick=I;let F=()=>{m!==void 0&&(window.clearTimeout(m),m=void 0)},x=(W,j)=>{f=W,t.onLifecycleModeChange(W,j)},M=()=>{F(),m=window.setTimeout(()=>{$()},xl)};async function $(){if(!(g||f!=="restarting")){g=!0;try{let W=await e.getSystemStatus();if(d&&W.bootId&&W.bootId!==d){F(),r=W,o=null,h=null,d=null,c=null,u=null,x("normal"),e.resumeAutoSync(),an("systemModal")&&P(),T(`AgentBoard 已重启完成（PID ${W.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=bi){F(),h="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),an("systemModal")&&P(),T(h,{isError:!0});return}M()}catch{if((c?Date.now()-c:0)>=bi){F(),h="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),an("systemModal")&&P(),T(h,{isError:!0});return}M()}finally{g=!1}}}async function S(){if(f!=="restarting"){i=!0,o=null,an("systemModal")&&P();try{r=await e.getSystemStatus(),o=null,h=null,f==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(W){o=W.message||"无法连接到 AgentBoard 服务"}finally{i=!1,an("systemModal")&&P()}}}function N(W){if(!W)return"";let j=[];return W.runningTaskCount>0&&j.push(`${W.runningTaskCount} 个进行中工单`),W.activeMergeCount>0&&j.push(`${W.activeMergeCount} 个在途合并`),W.activeTestCount>0&&j.push(`${W.activeTestCount} 个在途测试`),j.join("、")}async function z(){if(u||f==="restarting")return;let W=N(r),j=W?`当前仍有 ${W}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Ye(j,"重启 AgentBoard","确认重启",!1)){u="restart",o=null,h=null,d=r?.bootId||null,P();try{let Z=await e.restartSystem();!d&&Z.bootId&&(d=Z.bootId),u=null,c=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),P(),M()}catch(Z){u=null;let w=Z.message||"发起重启失败";o=w,P(),T(`重启失败：${w}`,{isError:!0})}}}async function b(){if(u||f==="restarting")return;let W=N(r),j=W?`当前仍有 ${W}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Ye(j,"关闭 AgentBoard","确认关闭",!0)){u="shutdown",o=null,h=null,P();try{await e.shutdownSystem(),u=null,F(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),P(),T("已发送关闭指令，AgentBoard 服务正在停止")}catch(Z){u=null;let w=Z.message||"发起关闭失败";o=w,P(),T(`关闭失败：${w}`,{isError:!0})}}}async function L(){if(!i){i=!0,o=null,P();try{let W=await e.getSystemStatus();r=W,x("normal"),e.resumeAutoSync(),T(`已重新连接到 AgentBoard（PID ${W.pid}）`),await t.onRestartCompleted()}catch(W){o=W.message||"服务尚未启动，暂时无法连接",T("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,an("systemModal")&&P()}}}function P(){let W=r,j=f==="restarting",X=f==="stopped",Z=!!W?.isUpdating,w=j||X||Z||u!==null,A=W?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Et(W.version))}</span>
              <span class="tag">${W.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${W.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${W.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(W.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(et(W.startedAtUtc))}">${s(Tl(W.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${W.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${W.runningTaskCount} 工单 · ${W.activeMergeCount} 合并 · ${W.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",E="";if(j)E=`
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <span><strong>正在重启 AgentBoard 服务并等待自动重连...</strong></span>
            <span class="test-progress-meta">重启中</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="test-progress-fill is-merge" style="width:100%;"></span>
          </div>
          <div class="text-muted" style="font-size:11.5px;">旧进程优雅停机后将自动拉起新实例，预计 2~10 秒恢复连接。</div>
        </div>
      `;else if(X)E=`
        <div class="banner banner-warn system-stopped-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>AgentBoard 后台服务已关闭</strong></div>
            <div style="margin-top:3px;font-size:11.5px;line-height:1.45;">
              自动同步已暂停。如需恢复使用，请手动重新启动服务（或重新触发客户端自动启动）后点击右侧「重新连接」。
            </div>
          </div>
          <button type="button" id="systemReconnectBtn" class="btn btn-primary btn-xs" ${i?"disabled":""}>
            ${i?"连接中...":"重新连接"}
          </button>
        </div>
      `;else if(Z)E=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let R=N(W);R&&(E=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(R)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let q=h||o,C=q?`<div class="banner banner-err">${s(q)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${A}
        ${E}
        ${C}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${w?"disabled":""}>
              ${ye("refresh",13)}<span>${u==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${w?"disabled":""}>
              ${ye("power",13)}<span>${u==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${X?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||j?"disabled":""}>
              ${ye("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let U=n.querySelector("#systemRestartBtn");U&&(U.onclick=()=>{z()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{b()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{S()});let v=n.querySelector("#systemReconnectBtn");v&&(v.onclick=()=>{L()})}return{open(){Ve("systemModal"),P(),f!=="restarting"&&f!=="stopped"&&S()},reconnect(){return L()},getMode(){return f}}}var Un=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ki(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],r=n[2],i=n[3];return`#${a}${a}${r}${r}${i}${i}`.toLowerCase()}return t}function $i(e,t={}){let n=ki(t.initialColor||Un[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${ye("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${Un.map(f=>`
          <button type="button" class="color-preset-dot ${f.toLowerCase()===n?"is-active":""}" data-preset-color="${f}" style="background:${f};" title="${f}" aria-label="选择颜色 ${f}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),u=(f,d)=>{n=ki(f,n),a.value=n,i.value=n,r.style.background=n;for(let c of o)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);d&&t.onChange?.(n)};a.addEventListener("input",()=>{u(a.value,!0)}),i.addEventListener("input",()=>{let f=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(f)&&u(f,!0)}),i.addEventListener("blur",()=>{u(i.value,!0)});for(let f of o)f.onclick=()=>{u(f.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:f=>u(f,!1)}}function Si(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),u=document.getElementById("tagParent"),f=document.getElementById("tagColorPickerHost"),d=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),h=document.getElementById("tagDefaultPreset"),m=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagDefaultWorkflowId"),I=document.getElementById("tagWorkflowMeta"),F=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),M=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),S=$i(f,{initialColor:Un[0]}),N=null,z=null,b=null,L=[],P=[],W={},j=0,X=async(C=!0,U)=>{try{let l=++j;W=C?{...W,..._t(F)}:{};let p=U!==void 0?U||"":g.value;p&&!Array.from(g.options).some(R=>R.value===p)&&(g.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(p)}">${s(p)}</option>`,g.value=p);try{L=await mn(e,N?.activeRepositoryId)}catch{L=[]}if(l!==j)return;g.innerHTML=pn(L,p,"（不指定 / 继承父级或默认）"),g.value=p;let v=L.find(R=>R.canonicalRef===p);if(I.textContent=v?[v.description,v.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){P=[],F.classList.add("hidden"),F.innerHTML="";return}F.classList.remove("hidden"),F.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{P=await fn(e,p)}catch{P=[]}if(l!==j)return;F.innerHTML=Tn(P,W,!1,"tag")}catch{}},Z=(C,U="")=>{if(!N)return;let l=on(N.snapshot?.tags||[]);u.innerHTML=['<option value="">（根级标签）</option>',...l.filter(R=>R.tag.id!==C).map(R=>`<option value="${R.tag.id}">${"　".repeat(R.depth)}${s(R.tag.name)}</option>`)].join("");let p=$t(N);b?b.setState({boardState:N,adapterName:p,value:U,includeTierOptions:!0}):b=Ot(c,{transport:e,boardState:N,adapterName:p,value:U,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let v=[...new Set(["default",...N.config?.verifyPresets||[],"skip"])];h.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...v.map(R=>`<option value="${s(R)}">${R==="default"?"默认验证":R==="skip"?"跳过验证":s(R)}</option>`)].join("")},w=(C=null)=>{z=null,i.textContent=C?`新建子标签（父标签 #${C}）`:"新建标签",r.reset(),S.setValue(Un[0]),M.value="0",m.value="",W={},g.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',g.value="",Z(null,""),u.value=C?String(C):"",X(!1,"")},A=C=>{z=C.id,i.textContent=`编辑标签 #${C.id}：${C.name}`,Z(C.id,C.defaultModel||""),o.value=C.name,u.value=C.parentId?String(C.parentId):"",S.setValue(C.color||Un[0]),d.value=C.description||"",h.value=C.defaultVerifyPreset||"",m.value=C.defaultRequireWalkthrough===!0?"true":C.defaultRequireWalkthrough===!1?"false":"",W=C.defaultWorkflowInputs?{...C.defaultWorkflowInputs}:{},x.value=C.promptHint||"",M.value=String(C.sortOrder||0),X(!0,C.defaultWorkflowId||"")},E=()=>{if(!N)return;let C=N.snapshot?.tags||[],U=on(C);if(U.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=U.map(({tag:p,depth:v})=>`
      <div class="tag-tree-row" style="padding-left:${v*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(p.color)};"></span>
          <strong>${s(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${s(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${s(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(un(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">删</button>
        </div>
      </div>
    `).join("");let l=new Map((N.snapshot?.tags||[]).map(p=>[p.id,p]));a.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>w(Number(p.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let v=l.get(Number(p.dataset.editTag));v&&A(v)}}),a.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let v=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(v,$.value),T("标签已移除"),z===v&&w(),await t()}catch(R){T(`删除失败：${R.message}`)}})()}})},q=()=>{b?.destroy(),b=null,He("tagModal")};return Je({id:"tagModal",onClose:q}),document.getElementById("closeTagModalBtn").onclick=q,document.getElementById("resetTagFormBtn").onclick=()=>w(),g.onchange=()=>{W={},X(!1,g.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let C=await e.seedDefaultTags();T(C.createdCount>0?`已补充导入 ${C.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(C){T(`导入默认标签失败：${C.message}`)}})()},r.addEventListener("submit",C=>{C.preventDefault(),(async()=>{try{let U=u.value?Number(u.value):null,l={name:o.value.trim(),color:S.getValue()||Un[0],description:d.value.trim(),sortOrder:Number(M.value)||0},p=b?.getValue()||"",v=g.value?Mn({...W,..._t(F)}):void 0;z!==null?(U!==null?l.parentId=U:l.clearParentId=!0,p?l.defaultModel=p:l.clearDefaultModel=!0,h.value?l.defaultVerifyPreset=h.value:l.clearDefaultVerifyPreset=!0,m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,g.value?(l.defaultWorkflowId=g.value,v?l.defaultWorkflowInputs=v:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),x.value.trim()?l.promptHint=x.value.trim():l.clearPromptHint=!0,await e.updateTag(z,l),T("标签已更新")):(U!==null&&(l.parentId=U),p&&(l.defaultModel=p),h.value&&(l.defaultVerifyPreset=h.value),m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"&&(l.defaultRequireWalkthrough=!1),g.value&&(l.defaultWorkflowId=g.value,v&&(l.defaultWorkflowInputs=v)),x.value.trim()&&(l.promptHint=x.value.trim()),await e.createTag(l),T("标签已创建")),w(),await t()}catch(U){T(`保存标签失败：${U.message}`)}})()}),{open(C){N=C,w(),E(),Ve("tagModal",{focusSelector:"#tagName"})},refresh(C){N=C,n.classList.contains("hidden")||(b?.setState({boardState:C}),E())}}}function xi(e,t,n){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),u=document.getElementById("inDesc"),f=document.getElementById("inPriority"),d=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),h=document.getElementById("taskManualNotice"),m=document.getElementById("taskAiConfigWrap"),g=document.getElementById("taskWalkthroughWrap"),I=document.getElementById("taskWorkflowLockNotice"),F=document.getElementById("taskWorkflowWrap"),x=document.getElementById("inWorkflowId"),M=document.getElementById("inWorkflowMeta"),$=document.getElementById("inWorkflowInputsHost"),S=document.getElementById("inAutoMerge"),N=document.getElementById("inParentTask"),z=document.getElementById("taskTierShortcutHost"),b=document.getElementById("inAdapter"),L=document.getElementById("inModelSelectorHost"),P=document.getElementById("inPreset"),W=document.getElementById("inRequireWalkthrough"),j=document.getElementById("publishFieldWrap"),X=document.getElementById("inPublish"),Z=document.getElementById("tagPicker"),w=document.getElementById("depSearchInput"),A=document.getElementById("depShowDone"),E=document.getElementById("depSelectedChips"),q=document.getElementById("depPicker"),C=document.getElementById("submitTaskBtn"),U=document.getElementById("taskAddImgBtn"),l=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),v=document.getElementById("taskAttFileInput"),R=document.getElementById("taskAttDropZone"),H=document.getElementById("taskAttEmptyHint"),y=document.getElementById("taskAttList"),D=null,B=null,V=new Set,ee=new Set,O=[],Q=new Set,ae=0,K=!1,le=!1,we=!1,ge=!1,ne=!1,pe=null,G=!0,ie="",oe=null,ce=[],me=[],Se={},xe=0;W.onchange=()=>{we=!0};let Ie=()=>!!B?.workflowRunId,he=()=>!!(B&&(B.workflowRunId||!["Draft","Blocked","Queued"].includes(B.status))),De=u.placeholder||"",Pe=()=>{let ke=d.value==="Manual";h.classList.toggle("hidden",!ke),c.classList.toggle("hidden",ke),m.classList.toggle("hidden",ke),g.classList.toggle("hidden",ke),u.placeholder=ke?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:De},Ke=async(ke=!0,fe)=>{try{let Te=d.value==="Workflow",Ne=Ie();if(I.classList.toggle("hidden",!Ne),d.disabled=he(),x.disabled=Ne,Pe(),F.classList.toggle("hidden",!Te),!Te){M.textContent="",$.classList.add("hidden"),$.innerHTML="";return}let J=++xe;Se=ke?{...Se,..._t($)}:{};let te=fe!==void 0?fe||"":x.value||B?.workflowId||"";te&&!Array.from(x.options).some(ve=>ve.value===te)&&(x.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(te)}">${s(te)}</option>`,x.value=te);try{ce=await mn(e,D?.activeRepositoryId)}catch{ce=[]}if(J!==xe)return;x.innerHTML=pn(ce,te),x.value=te;let Y=ce.find(ve=>ve.canonicalRef===te);if(M.textContent=Y?[Y.description,Y.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):te?"":"请选择要执行的工作流模板",!te){me=[],$.classList.add("hidden"),$.innerHTML="";return}$.classList.remove("hidden"),$.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{me=await fn(e,te)}catch{me=[]}if(J!==xe)return;$.innerHTML=Tn(me,Se,Ne,"task")}catch{}},it=()=>{En(z,D,{adapterName:b.value,model:pe||oe?.getValue()||""},{onSelectTier:(fe,Te)=>{if(K=!0,G=!1,pe=fe,Te.isConfigured){if(D?.adapters?.some(Ne=>Ne.name.toLowerCase()===Te.adapterName.toLowerCase())){let Ne=D.adapters.find(J=>J.name.toLowerCase()===Te.adapterName.toLowerCase()).name;b.value=Ne}je(b.value,Te.model)}else je(b.value,fe),T(`${fe.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);it()},onOpenTierConfig:n?()=>{n()}:void 0});let ke=z.querySelector(".tier-shortcut-bar");if(ke&&D){let fe=$t(D),Te=D.config?.defaultModel||"pro",Ne=document.createElement("button");Ne.type="button",Ne.className=`btn btn-xs${G?" btn-primary":""}`,Ne.title=`跟随当前默认配置（${fe} / ${Te}），默认配置变更时未开始工单会自动同步`,Ne.textContent=G?"✓ 跟随默认":"跟随默认",Ne.onclick=()=>{K=!0,G=!0,pe=null,b.value=fe,je(fe,Te)},ke.appendChild(Ne)}},Re=()=>JSON.stringify({title:o.value,desc:u.value,priority:f.value,mode:d.value,workflowId:x.value,workflowInputs:d.value==="Workflow"?{...Se,..._t($)}:{},autoMerge:S.value,parent:N.value,adapter:b.value,model:oe?.getValue()||"",preset:P.value,walkthrough:W.checked,publish:X.checked,deps:[...V].sort((ke,fe)=>ke-fe),tags:[...ee].sort((ke,fe)=>ke-fe),attIds:O.map(ke=>ke.id)}),Ut=()=>a.classList.contains("hidden")?!1:ae>0||Q.size>0?!0:Re()!==ie,Fe=()=>{H.classList.toggle("hidden",O.length>0||ae>0);let ke=ae>0?`<span class="tag tag-wait">⏳ 正在上传 ${ae} 个附件...</span>`:"";y.innerHTML=Gs(O,e)+ke,es(y,O,e,{onRemovePending:async fe=>{O=O.filter(Te=>Te.id!==fe.id),Fe(),Q.has(fe.id)&&(Q.delete(fe.id),await e.deleteAttachment(fe.id).catch(()=>{}))}})},Oe=async ke=>{if(ke.length!==0){ae+=ke.length,Fe();try{let fe=await bs(ke,e,{maxCount:50,currentCount:O.length});for(let Te of fe)O.push(Te),Q.add(Te.id);fe.length>0&&T(`已添加 ${fe.length} 个附件`)}catch(fe){T(`上传附件失败：${fe.message}`)}finally{ae=Math.max(0,ae-ke.length),Fe()}}};U.onclick=()=>{p.value="",p.click()},l.onclick=()=>{v.value="",v.click()},p.onchange=()=>{let ke=p.files?Array.from(p.files):[];ke.length>0&&Oe(ke)},v.onchange=()=>{let ke=v.files?Array.from(v.files):[];ke.length>0&&Oe(ke)},In(R,ke=>{Oe(ke)}),In(u,ke=>{Oe(ke)}),u.addEventListener("paste",ke=>{let fe=Zn(ke.clipboardData);fe.length>0&&(ke.preventDefault(),Oe(fe))});let je=(ke,fe)=>{if(!D)return;let Te=D.modelsByAdapter?.[ke]||[],Ne=fe||Te[0]?.modelId||"";oe?oe.setState({boardState:D,adapterName:ke,value:Ne}):oe=Ot(L,{transport:e,boardState:D,adapterName:ke,value:Ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{K=!0,G=!1,pe=null,it()}}),it()},ot=()=>{if(!D)return;let ke=on(D.snapshot.tags||[]);if(ke.length===0){Z.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}Z.innerHTML=ke.map(({tag:fe,depth:Te})=>{let Ne=ee.has(fe.id)?"checked":"",J=[fe.defaultModel?`模型:${fe.defaultModel}`:"",fe.defaultVerifyPreset?`验证:${fe.defaultVerifyPreset}`:"",fe.defaultWorkflowId?`工作流:${fe.defaultWorkflowId}`:"",fe.defaultRequireWalkthrough===!0?"需WT":fe.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Te*14+4}px;">
          <input type="checkbox" value="${fe.id}" ${Ne} />
          <span class="color-dot" style="background:${s(fe.color)};"></span>
          <span>${s(fe.name)}</span>
          ${J?`<span class="task-id">(${s(J)})</span>`:""}
        </label>
      `}).join(""),Z.querySelectorAll('input[type="checkbox"]').forEach(fe=>{fe.onchange=()=>{let Te=Number(fe.value);fe.checked?ee.add(Te):ee.delete(Te),!B&&D&&Xe(D.snapshot?.tags||[])}})},Xe=ke=>{let fe=new Map(ke.map(Y=>[Y.id,Y])),Te=null,Ne=null,J=null,se=null,te=null;for(let Y of ee){let ve=Y,Le=new Set;for(;ve&&!Le.has(ve);){Le.add(ve);let Be=fe.get(ve);if(!Be)break;!Te&&Be.defaultModel&&(Te=Be.defaultModel),!Ne&&Be.defaultVerifyPreset&&(Ne=Be.defaultVerifyPreset),!se&&Be.defaultWorkflowId?(se=Be.defaultWorkflowId,Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(te={...Be.defaultWorkflowInputs})):!te&&Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(te={...Be.defaultWorkflowInputs}),J===null&&typeof Be.defaultRequireWalkthrough=="boolean"&&(J=Be.defaultRequireWalkthrough),ve=Be.parentId}}if(!K&&Te){let Y=An(Te);if(Y&&D){G=!1,pe=Y;let ve=vs(D,Y);if(ve.isConfigured){let Le=(D.adapters||[]).find(Be=>Be.name.toLowerCase()===ve.adapterName.toLowerCase());Le&&(b.value=Le.name),je(b.value,ve.model)}else je(b.value,Te)}else G=!1,pe=null,je(b.value,Te)}else if(!K&&!Te&&D){G=!0,pe=null;let Y=$t(D);b.value=Y,je(Y,D.config?.defaultModel||"pro")}if(!le&&Ne&&(P.value=Ne),!we){let Y=!!N.value;W.checked=Y?!1:J!==null?J:!!D?.config?.requireWalkthroughByDefault}!ge&&!ne&&(se?(d.value="Workflow",Se=te?{...te}:{},Ke(!0,se)):d.value==="Workflow"&&(d.value="AutoImplement",x.value="",Se={},Ke(!1,"")))},ht=()=>{if(!D)return;let ke=D.snapshot?.tasks||[],fe=new Map((D.snapshot?.tags||[]).map(Y=>[Y.id,Y])),Te=new Map(ke.map(Y=>[Y.id,Y])),Ne=w.value.trim().toLowerCase(),J=A.checked,se=B?.id??-1;V.size===0?E.innerHTML='<span class="task-id">未选择前置工单</span>':(E.innerHTML=[...V].map(Y=>{let ve=Te.get(Y),Le=ve?`#${ve.id} ${ve.title}`:`#${Y}`;return`<span class="chip">#${Y} ${s(ve?ve.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Y}" title="${s(Le)}">×</button></span>`}).join(""),E.querySelectorAll("[data-remove-dep]").forEach(Y=>{Y.onclick=()=>{V.delete(Number(Y.dataset.removeDep)),ht()}}));let te=ke.filter(Y=>!Y.isArchived&&Y.id!==se&&Y.status!=="Cancelled").filter(Y=>J||Y.status!=="Done"||V.has(Y.id)).filter(Y=>{if(!Ne)return!0;let ve=Ne.startsWith("#")?Ne.slice(1):Ne,Le=(Y.tagIds||[]).map(Be=>fe.get(Be)?.name||"").join(" ").toLowerCase();return String(Y.id).includes(ve)||Y.title.toLowerCase().includes(Ne)||(Mt[Y.status]||Y.status).toLowerCase().includes(Ne)||Le.includes(Ne)}).sort((Y,ve)=>{let Le=Y.status==="Done"?1:0,Be=ve.status==="Done"?1:0;return Le!==Be?Le-Be:ve.id-Y.id});q.innerHTML=te.length>0?te.slice(0,80).map(Y=>{let ve=V.has(Y.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Y.id}" ${ve} />
              <span class="status-badge st-${s(Y.status)}">${s(Mt[Y.status]||Y.status)}</span>
              <span class="task-key task-key-sm">#${Y.id}</span>
              <span class="picker-text">${s(Y.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',q.querySelectorAll('input[type="checkbox"]').forEach(Y=>{Y.onchange=()=>{let ve=Number(Y.value);Y.checked?V.add(ve):V.delete(ve),ht()}})};b.onchange=()=>{K=!0,G=!1,pe=null;let ke=b.value,fe=oe?.getValue()||"",Te=D?.modelsByAdapter?.[ke]||[],Ne=Te.some(J=>J.modelId.toLowerCase()===fe.toLowerCase());je(ke,Ne?fe:Te[0]?.modelId||fe)},P.onchange=()=>{le=!0},d.onchange=()=>{ge=!0,Ke(!0)},x.onchange=()=>{ne=!0,Se={},Ke(!1,x.value)},N.onchange=()=>{!B&&D&&Xe(D.snapshot?.tags||[])},w.oninput=ht,A.onchange=ht;let dt=(ke,fe,Te,Ne,J,se)=>{D=ke,b.innerHTML=(ke.adapters||[]).map(ve=>`<option value="${s(ve.name)}">${s(ve.displayName||ve.name)} (${ve.isAvailable?"就绪":"未连"})</option>`).join(""),b.value=Ne;let te=[...new Set(["default",...ke.config?.verifyPresets||[],"skip"])];P.innerHTML=te.map(ve=>`<option value="${s(ve)}">${ve==="default"?"默认验证":ve==="skip"?"跳过验证":s(ve)}</option>`).join(""),P.value=te.includes(se)?se:"default";let Y=(ke.snapshot?.tasks||[]).filter(ve=>!ve.isArchived&&ve.id!==fe&&ve.status!=="Cancelled");N.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...Y.map(ve=>`<option value="${ve.id}">#${ve.id} [${s(Mt[ve.status]||ve.status)}] ${s(ve.title)}</option>`)].join(""),N.value=Te?String(Te):"",je(Ne,J),w.value="",A.checked=!1,ot(),ht()},Ge=(ke,fe=null,Te)=>{B=null,K=!1,le=!1,we=!1,ge=!1,ne=!1,G=!0,pe=null,V=new Set,ee=new Set,O=[],Q=new Set,ae=0,me=[],Se={},r.textContent=fe?`派发子工单（父工单 #${fe}）`:"新建工单",C.textContent="创建工单",j.classList.remove("hidden"),i.reset(),f.value="50",d.value="AutoImplement",d.disabled=!1,x.disabled=!1,x.innerHTML='<option value="">— 请选择工作流模板 —</option>',x.value="",S.value=ke.config.autoMergeByDefault?"true":"false",W.checked=fe?!1:!!ke.config.requireWalkthroughByDefault,X.checked=!0,dt(ke,null,fe,$t(ke),ke.config.defaultModel||"pro","default"),Ke(!1,""),Fe(),Te?.title&&(o.value=Te.title),Te?.description&&(u.value=Te.description),ie=Re(),Ve("taskModal",{focusSelector:"#inTitle"})},St=(ke,fe,Te)=>{if(B=fe,K=!1,le=!0,we=!0,ge=!0,ne=!!fe.workflowId,me=[],Se=fe.workflowInputs?{...fe.workflowInputs}:{},G=fe.modelSource==="default",pe=fe.modelSource?.startsWith("tier:")?An(fe.modelSource.slice(5)):null,V=new Set(fe.dependencyIds||[]),ee=new Set(fe.tagIds||[]),O=Te?[...Te]:[],Q=new Set,ae=0,r.textContent=`编辑工单 #${fe.id} · r${fe.revision??1}`,C.textContent="保存修改",j.classList.add("hidden"),o.value=fe.title,u.value=fe.description,f.value=String(fe.priority),!Array.from(d.options).some(se=>se.value===fe.executionMode)&&fe.executionMode){let se=document.createElement("option");se.value=fe.executionMode,se.textContent=fe.executionMode,se.hidden=!0,d.appendChild(se)}d.value=fe.executionMode||"AutoImplement";let J=fe.workflowId||"";if(x.innerHTML=J?`<option value="">— 请选择工作流模板 —</option><option value="${s(J)}">${s(J)}</option>`:'<option value="">— 请选择工作流模板 —</option>',x.value=J,S.value=fe.autoMerge?"true":"false",W.checked=!!fe.requireWalkthrough,dt(ke,fe.id,fe.parentTaskId??null,fe.adapterName,fe.model,fe.verifyPreset),Ke(!0,J),Fe(),ie=Re(),Ve("taskModal",{focusSelector:"#inTitle"}),!Te){let se=fe.id;e.getTask(se).then(te=>{if(B?.id===se&&te?.detail?.attachments){let Y=O.filter(ve=>Q.has(ve.id));O=[...te.detail.attachments,...Y],Fe(),ie=Re()}}).catch(()=>{})}},Xt=()=>{let ke=[...Q];Q.clear();for(let fe of ke)e.deleteAttachment(fe).catch(()=>{})},mt=()=>{Xt(),oe?.destroy(),oe=null,He("taskModal"),B=null,O=[]};return Je({id:"taskModal",onClose:mt,hasUnsavedChanges:Ut,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=mt,document.getElementById("cancelTaskModalBtn").onclick=mt,i.addEventListener("submit",ke=>{ke.preventDefault(),(async()=>{try{let fe=b.value,Te=oe?.getValue()||"",Ne=d.value==="Manual",J=!!oe?.isCustomValue(),se=!!oe?.shouldSaveCustom();if(!Ne&&!Te){T("请选择或输入有效的模型 ID");return}if(!Ne&&J&&se&&await e.saveModel(fe,Te,Te,"开单时保存的自定义模型"),ae>0){T("请等待附件上传完成后再提交");return}let te=N.value,Y=te?Number(te):void 0,ve=O.map(st=>st.id),Le=Ie();if(d.value==="Workflow"&&!x.value&&!Le){T("选择工作流编排模式时必须指定工作流模板");return}let Be;if(!Le&&d.value==="Workflow"&&x.value){let st={...Se,..._t($)};for(let $e of me)if($e.required&&!(st[$e.name]??"").trim()){T(`请填写工作流必填参数：${$e.name}`);return}Be=Mn(st)}let Ue={title:o.value.trim(),description:u.value.trim(),priority:Number(f.value),executionMode:d.value,autoMerge:S.value==="true",requireWalkthrough:W.checked,verifyPreset:P.value,dependencyIds:[...V],tagIds:[...ee],attachmentIds:ve};if(B)Le||he()?delete Ue.executionMode:d.value==="Workflow"&&x.value?(Ue.workflowId=x.value,Be?Ue.workflowInputs=Be:B.workflowInputs&&Object.keys(B.workflowInputs).length>0&&(Ue.clearWorkflowInputs=!0)):(B.workflowId&&(Ue.clearWorkflowId=!0),B.workflowInputs&&Object.keys(B.workflowInputs).length>0&&(Ue.clearWorkflowInputs=!0)),K&&(G?Ue.useDefaultModel=!0:pe?(Ue.adapterName="auto",Ue.model=pe):(Ue.adapterName=fe,Ue.model=Te)),Y?Ue.parentTaskId=Y:Ue.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(B.status)||B.executionMode==="Manual"&&B.status==="Waiting"&&B.waitKind==="HumanAction"||delete Ue.dependencyIds,typeof B.revision=="number"&&B.revision>0&&(Ue.expectedRevision=B.revision),await e.updateTask(B.id,Ue),Q.clear(),T(`工单 #${B.id} 已保存修改`);else{G||(pe?(Ue.adapterName="auto",Ue.model=pe):K&&(Ue.adapterName=fe,Ue.model=Te)),Y&&(Ue.parentTaskId=Y),d.value==="Workflow"&&x.value&&(Ue.workflowId=x.value,Be&&(Ue.workflowInputs=Be)),Ue.publishImmediately=X.checked;let st=await e.createTask(Ue);Q.clear(),T(`已创建工单 #${st.id}`)}mt(),await t()}catch(fe){await gn(fe,{actionLabel:B?`保存工单 #${B.id}`:"保存工单",onRefresh:async()=>{mt(),await t()}})||T(`操作失败：${fe.message}`)}})()}),{openCreate:Ge,openEdit:St,refresh:ke=>{D=ke,a.classList.contains("hidden")||(oe?.setState({boardState:ke}),it())},close:mt}}function Ti(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),u=document.getElementById("closeTestProfilerBtn"),f="radar",d=null,c=null,h=null,m="",g="",I=!1,F="Tools/Testing/SmartTest.json",x=!1,M=()=>{a.classList.toggle("active",f==="radar"),r.classList.toggle("active",f==="slow"),i.classList.toggle("active",f==="smart")},$=()=>{if(M(),x&&!d&&f!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}f==="radar"?S():f==="slow"?N():z()},S=()=>{if(!d){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let j=d.latestProfile,X=d.activeDiagnostics||[],Z=d.recentRuns||[],w=(d.flakyTests||[]).filter(H=>H.flakyTransitions>0).length,A=j?`${Number(j.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(j.parallelismEfficiencyRatio??0)*100)}%)`:"-",E=j?ut(j.wallDurationMs):"-",q=j?`${j.totalCases} 项（${j.failedCases} 失败）`:"暂无明细",C=X.length>0?X.map(H=>`
            <div class="prof-diag-card ${H.severity==="Error"?"prof-diag-err":H.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(H.code)}</span>
                <strong>${s(H.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(H.message)}</div>
              ${H.suggestion?`<div class="prof-diag-sug">💡 ${s(H.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',U=Array.isArray(j?.stepProfiles)?j.stepProfiles:[],l=j&&U.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${j.taskId} · ${s(j.runId)}）</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>步骤</th>
                <th>挂钟耗时</th>
                <th>累计用例耗时</th>
                <th>分配核</th>
                <th>有效并行度</th>
                <th>用例数</th>
              </tr>
            </thead>
            <tbody>
              ${U.map(H=>`
                <tr class="${H.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(H.stepCommand)}">${H.isSerialBottleneck?"⚠ ":""}${s(H.shortLabel)}</td>
                  <td>${s(ut(H.wallDurationMs))}</td>
                  <td>${H.cumulativeCaseDurationMs>0?s(ut(H.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${H.allocatedCores} 核</td>
                  <td>${(H.effectiveParallelism??0)>0?`${Number(H.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${H.totalCases>0?`${H.totalCases}${H.failedCases>0?` (${H.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...Z.map(H=>H.wallDurationMs)),v=Z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${Z.length} 次）</span></div>
        <div class="prof-trend-list">
          ${Z.slice().reverse().map(H=>{let y=Math.max(4,Math.round(H.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${H.taskId} · ${s(H.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${H.failedCases>0?"is-fail":""}" style="width:${y}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ut(H.wallDurationMs))} · ${Number(H.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(E)}</div>
          <div class="prof-kpi-sub">${s(q)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(A)}</div>
          <div class="prof-kpi-sub">${j?`配额 ${j.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${X.length}</div>
          <div class="prof-kpi-sub">${d.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${w}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${C}</div>
      ${l}
      ${v}
    `;let R=document.getElementById("profCreateOptTaskBtn");R&&(R.onclick=()=>{let H=[];if(X.length>0){H.push("## 检测到的测试瓶颈告警");for(let y of X)H.push(`- [${y.code}] ${y.title}: ${y.message}${y.suggestion?`（建议：${y.suggestion}）`:""}`);H.push("")}if((d?.slowestSuites||[]).length>0){H.push("## Top 慢测试套件/类");for(let y of(d?.slowestSuites||[]).slice(0,8))H.push(`- ${y.suiteKey}: 中位 ${(y.medianDurationMs/1e3).toFixed(1)}s（占比 ${y.sharePercent}% / ${y.caseCount} 用例）`)}W(),t("优化高耗时测试套件与并行分片效率",H.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},N=()=>{let j=d?.slowestSuites||[],X=d?.latestProfile?.topSlowCases||[],Z=d?.flakyTests||[],w=j.length>0?`
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr>
                <th>测试类 / 套件</th>
                <th>中位耗时</th>
                <th>最新耗时</th>
                <th>变化</th>
                <th>用例数</th>
                <th>占比</th>
              </tr>
            </thead>
            <tbody>
              ${j.map(q=>{let C=q.deltaVsBaselineMs?`${q.deltaVsBaselineMs>0?"+":""}${ut(q.deltaVsBaselineMs)}`:"-",U=(q.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(q.suiteKey)}</td>
                    <td>${s(ut(q.medianDurationMs))}</td>
                    <td>${s(ut(q.latestDurationMs))}</td>
                    <td ${U}>${s(C)}</td>
                    <td>${q.caseCount}</td>
                    <td>${Number(q.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',A=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${X.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${X.map(q=>`
                <tr>
                  <td class="mono">${s(q.suiteKey)}</td>
                  <td class="mono">${s(q.caseName)}</td>
                  <td>${s(ut(q.durationMs))}</td>
                  <td>${s(q.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",E=Z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${Z.map(q=>`
                <tr>
                  <td class="mono">${s(`${q.suiteKey}.${q.caseName}`)}</td>
                  <td><strong style="color:${q.flakyTransitions>0?"var(--warn)":"inherit"};">${q.flakyTransitions}</strong></td>
                  <td>${q.passCount} / ${q.failCount}</td>
                  <td class="text-muted">${s(q.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${w}
      ${A}
      ${E}
    `},z=()=>{let j=c?.configHealth||d?.configHealth,X=j?`${j.status}${j.hotReloaded?" · 已热重载":""}`:"未检测",Z=c?.previewSteps||[],w=(h?.projectGraph?.length?h.projectGraph:c?.projectGraph)||[],A=h?JSON.stringify(h.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(X)}</strong>
          ${j?.preset?`<span class="tag">preset: ${s(j.preset)}</span>`:""}
          ${j?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(j?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(j?.externalSmartTestPath||"未独立外置")}
        </div>
        ${j?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${j.warnings.map(s).join("；")}</div>`:""}
      </div>

      <div class="prof-smart-toolbar">
        <label class="field" style="min-width:150px;">
          <span>预设模式</span>
          <select id="profPresetSelect">
            <option value="">跟随当前配置</option>
            <option value="auto">auto (自动识别)</option>
            <option value="dotnet-auto">dotnet-auto</option>
            <option value="node-auto">node-auto</option>
            <option value="rust-auto">rust-auto</option>
            <option value="go-auto">go-auto</option>
            <option value="python-auto">python-auto</option>
          </select>
        </label>
        <label class="field" style="flex:1;min-width:200px;">
          <span>模拟改动文件（逗号分隔，留空按当前分支改动）</span>
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(g)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${I?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${Z.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${Z.length} 步${c?.detectedPreset?` · 识别生态 ${s(c.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${Z.map(v=>`
                <tr>
                  <td>${v.index}</td>
                  <td>${s(v.shortLabel)}</td>
                  <td class="mono">${v.parallelBatchId?s(v.parallelBatchId):"串行"}${v.overrideMaxCpuCores?` · ${v.overrideMaxCpuCores}核(off=${v.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(v.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${w.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${w.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${w.slice(0,20).map(v=>{let R=Array.isArray(v.coveredTestIds)?v.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(v.name)}</strong></td>
                    <td>${v.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(v.directoryPrefix||v.relativePath)}</td>
                    <td class="mono">${R.length>0?s(R.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${h?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${s(h.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(F)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(h.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(h.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(A)}</pre>
      `:""}
    `;let E=document.getElementById("profPresetSelect");E.value=m,E.onchange=()=>{m=E.value};let q=document.getElementById("profChangedPathsInput");q.onchange=()=>{g=q.value};let C=document.getElementById("profForceFullCb");C.onchange=()=>{I=C.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{L()},document.getElementById("profGenerateDraftBtn").onclick=()=>{P(!1)};let U=document.getElementById("profWritePathInput");U&&(U.onchange=()=>{F=U.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&A&&(l.onclick=()=>{gt(A,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let v=(U?.value||F).trim()||"Tools/Testing/SmartTest.json";await Ye(`确定将自动生成的推荐分片配置写入仓库文件 ${v} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await P(!0,v)})()})},b=async()=>{x=!0;try{$(),d=await e.getTestProfiler(15,15)}catch(j){T(`加载测试性能画像失败：${j.message}`)}finally{x=!1;try{$()}catch(j){T(`渲染测试性能画像失败：${j.message}`)}}},L=async()=>{try{let j=g.split(/[,;\n]/).map(X=>X.trim()).filter(Boolean);c=await e.previewSmartTest({preset:m||void 0,changedPaths:j.length>0?j:void 0,forceFull:I}),$()}catch(j){T(`预览智能分片失败：${j.message}`)}},P=async(j,X)=>{try{h=await e.generateSmartTest({preset:m||void 0,writeFile:j,outputPath:X||F}),j?(T(h.writtenFilePath?`已写入 ${h.writtenFilePath}`:"已写入推荐配置文件"),await L()):$()}catch(Z){T(`生成推荐分片配置失败：${Z.message}`)}},W=()=>{He("testProfilerModal")};return Je({id:"testProfilerModal",onClose:W}),u.onclick=W,o.onclick=()=>{f==="smart"?L():b()},a.onclick=()=>{f="radar",$()},r.onclick=()=>{f="slow",$()},i.onclick=()=>{f="smart",$(),c||L()},{open:async()=>{f="radar",Ve("testProfilerModal"),await b()},reset:()=>{d=null,c=null,h=null},close:W}}var Ii="agentboard.theme",Ua=new Set,Pn=Ml(),Mi=null,Ei=!1;function Ml(){try{let e=window.localStorage.getItem(Ii);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function El(e){try{window.localStorage.setItem(Ii,e)}catch{}}function Bi(){return Pn}function _a(){return Pn==="light"||Pn==="dark"?Pn:Mi||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ja(){let e=_a(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Pn,t.style.colorScheme=e;for(let n of Ua)n(e,Pn);return e}function Pi(){if(!Ei&&(Ei=!0,ja(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Pn==="system"&&ja()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ci(e){return Pn=e,El(e),ja()}function Li(e){return Ua.add(e),()=>Ua.delete(e)}function Va(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Il=new Set(["Draft","Blocked","Queued"]),Bl=new Set(["Planning","Running","Waiting","MergeQueued"]),Pl=new Set(["Done","Cancelled"]),Ai=8,Ht=null;function ds(e){Ht&&Ht.container===e&&(e.removeEventListener("scroll",Ht.onScroll),e.removeEventListener("click",Ht.onClick),e.removeEventListener("keydown",Ht.onKeyDown),Ht.resizeObserver&&Ht.resizeObserver.disconnect(),Ht.scrollRafId!==null&&window.cancelAnimationFrame(Ht.scrollRafId),Ht.measureRafId!==null&&window.cancelAnimationFrame(Ht.measureRafId),Ht=null),delete e.dataset.vboardMounted}function Fi(e,t){let n=Ht;if(!n||n.container!==e)return;let a=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(a<0)return;let r=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Ka(e,t){let n=Ht;if(!n||n.container!==e)return!1;let a=n.items.findIndex(u=>u.kind==="task-row"&&u.task.id===t);if(a<0)return!1;let r=n.offsets[a]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),Ds(n,!1),!0}function Ni(e,t,n,a){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],u=Array.isArray(r?.tags)?r.tags:[],f=new Map(u.map(p=>[p.id,p])),d=new Map;for(let p of r?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let v=d.get(p.lastTaskId)||[];v.push(p),d.set(p.lastTaskId,v)}let c=new Set(r?.staleSessionTaskIds||[]),h=r?.sessionActivities||{},m=r?.unreadMessageCounts||{},g=Nl(o,r?.subtaskProgressByTaskId),I=Mo(t.testQueue),F=Eo(i),x=i?.active??null,M=new Map(o.map(p=>[p.id,p])),$=r?.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:M,tagById:f,blockingSchedulesByTaskId:d,staleSet:c,sessionActivities:h,unreadCounts:m,subtaskProgressMap:g,testRunByTaskMap:I,mergeEntryByTaskMap:F,activeMerge:x,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},N=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),z=o.filter(N).sort((p,v)=>{let R=Hi(p,$),H=Hi(v,$);return R-H||p.id-v.id}),b=o.filter(p=>!p.isArchived&&!N(p)),L=Di(b),P=Wi(L),W=b.filter(p=>Il.has(p.status)).length,j=b.filter(p=>Bl.has(p.status)).length,X=b.filter(p=>Pl.has(p.status)).length,Z=b.filter(p=>p.status==="Done").map(p=>p.id),w=o.filter(p=>!!p.isArchived),A=n.archivedSectionExpanded?w.length:r.archivedTaskCount??w.length,E=n.archivedSectionExpanded?Di(w,"desc"):[],q=Wi(E),C=Cl(e,S,a),U=e.clientWidth||window.innerWidth||1024;C.lastContainerWidth>0&&Math.abs(U-C.lastContainerWidth)>12&&C.measuredHeights.clear(),C.lastContainerWidth=U,C.ctx=S,C.callbacks=a,C.mainParentIds=P,C.archivedParentIds=q,C.doneIds=Z,C.sectionTaskIds={attention:z.map(p=>p.id),main:b.map(p=>p.id),archived:n.archivedSectionExpanded?w.map(p=>p.id):[]};let l=Ll({attentionTasks:z,mainTasksCount:b.length,mainForest:L,mainParentIds:P,notStartedCount:W,inProgressCount:j,completedCount:X,doneIds:Z,archivedCountDisplay:A,archivedForest:E,archivedParentIds:q,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:C.sectionTaskIds,containerWidth:U});C.orderedVisibleTaskIds=l.filter(p=>p.kind==="task-row").map(p=>p.task.id),C.items=l,Ga(C),Ds(C,!0)}function Cl(e,t,n){if(Ht&&Ht.container===e&&e.dataset.vboardMounted==="1")return Ht;ds(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:a,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,Ds(i,!1)}))},onClick:o=>Dl(o,i),onKeyDown:o=>Wl(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),Ga(i),Ds(i,!0)):Ds(i,!1)}),i.resizeObserver.observe(e)),Ht=i,i}function Ll(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:u,completedCount:f,doneIds:d,archivedCountDisplay:c,archivedForest:h,archivedParentIds:m,archivedExpanded:g,collapsedTaskIds:I,selectedTaskIds:F,sectionTaskIds:x,containerWidth:M}=e,$=b=>{let L=x[b]||[];if(L.length===0)return"";let P=L.filter(X=>F.has(X)).length,W=P>0&&P===L.length,j=P>0&&P<L.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${b}" title="${W?"取消全选本分区工单":`全选本分区全部 ${L.length} 条工单`}">
        <input type="checkbox" class="section-select-check${j?" is-partial":""}" data-section-select="${b}" ${W?"checked":""} />
      </label>
    `},S=n.filter(b=>b.status==="Failed").length,N=n.filter(b=>b.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${S>0?`<span class="tag tag-err">需介入 ${S}</span>`:""}
          ${N>0?`<span class="tag tag-warn">待审核 ${N}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((b,L)=>{t.push({kind:"task-row",key:`task:att:${b.id}`,section:"attention",task:b,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:L===n.length-1,estimatedHeight:za(b,M)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${o}</span>
            <span class="tag tag-plan">进行中 ${u}</span>
            <span class="tag tag-ok">已完成 ${f}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${i.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${d.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ye("archive",13)}<span>归档已完成 (${d.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let z=Ri(r,I);if(z.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):z.forEach((b,L)=>{t.push({kind:"task-row",key:`task:main:${b.node.task.id}`,section:"main",task:b.node.task,depth:b.depth,hasChildren:b.hasChildren,isExpanded:b.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:b.node.parentInSameSection,isLastInSection:L===z.length-1,estimatedHeight:za(b.node.task,M)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&h.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?$("archived"):""}
          <span class="section-collapse-caret">${ye(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${g?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&m.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),g){let b=Ri(h,I);b.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):b.forEach((L,P)=>{t.push({kind:"task-row",key:`task:arch:${L.node.task.id}`,section:"archived",task:L.node.task,depth:L.depth,hasChildren:L.hasChildren,isExpanded:L.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:L.node.parentInSameSection,isLastInSection:P===b.length-1,estimatedHeight:za(L.node.task,M)})})}return t}function za(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Ga(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],r=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Al(e,t,n){if(n<=0)return 0;let a=0,r=n-1;for(;a<r;){let i=a+r+1>>1;e[i]<=t?a=i:r=i-1}return a}function Ds(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=a+r,o=Al(e.offsets,a,n),u=o;for(;u<n-1&&e.offsets[u+1]<i;)u++;let f=Math.max(0,o-Ai),d=Math.min(n-1,u+Ai);if(!t&&f===e.lastRenderStart&&d===e.lastRenderEnd)return;e.lastRenderStart=f,e.lastRenderEnd=d;let c=[];for(let m=f;m<=d;m++)c.push(Hl(e.items[m],e.ctx));let h=e.offsets[f]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(h)}px, 0)`,e.windowEl.innerHTML=c.join(""),qn(),Rl(e,f)}function Rl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,r=!1;for(let u=0;u<n.length;u++){let f=n[u],d=f.dataset.vkey;if(!d)continue;let c=f.offsetHeight;if(c>0){let h=e.measuredHeights.get(d);(h===void 0||Math.abs(h-c)>=1)&&(e.measuredHeights.set(d,c),r=!0)}}if(!r)return;Ga(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-a;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function Hl(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let u=`vsec-${e.section}`,f=e.isSolo?"is-last-in-section":"",d=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${u} ${d} ${c} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let u=`vsec-${e.section}`,f=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${u} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let u=0;u<n;u++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let r=Fl(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Dl(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let x=a.dataset.sectionSelect,M=t.sectionTaskIds[x]||[];t.callbacks.onToggleSectionSelection(M,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let u=n.closest(".card-open-folder-btn");if(u){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(u.dataset.taskId));return}let f=n.closest("[data-toggle-tree]");if(f){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(f.dataset.toggleTree));return}let d=n.closest(".card-force-wake");if(d){e.stopPropagation(),t.callbacks.onForceWake(Number(d.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let h=n.closest(".card-approve-btn");if(h){e.stopPropagation(),t.callbacks.onApprovePlan(Number(h.dataset.taskId));return}let m=n.closest(".card-complete-manual-btn");if(m){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(m.dataset.taskId));return}let g=n.closest(".card-retry-btn");if(g){e.stopPropagation(),t.callbacks.onRetryTask(Number(g.dataset.taskId));return}let I=n.closest(".card-start-now-btn");if(I){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(I.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let x=[...t.doneIds];if(x.length===0)return;(async()=>await Ye(`确定将当前看板中全部 ${x.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(x))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let F=n.closest(".task-row-card");if(F&&F.dataset.taskId){let x=Number(F.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(x,!t.ctx.selectedTaskIds.has(x),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(x)}}function Wl(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Ri(e,t){let n=[],a=(r,i)=>{for(let o of r){let u=o.children.length>0,f=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:u,isExpanded:f}),u&&f&&a(o.children,i+1)}};return a(e,0),n}function Hi(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Di(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),a=new Map,r=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let h=a.get(c.parentTaskId)||[];h.push(c),a.set(c.parentTaskId,h)}else r.push(c);let i=t==="desc"?(c,h)=>h.id-c.id:(c,h)=>c.id-h.id;r.sort(i);for(let c of a.values())c.sort((h,m)=>h.id-m.id);let o=new Set,u=(c,h)=>{o.add(c.id);let m=a.get(c.id)||[],g=[];for(let I of m)o.has(I.id)||g.push(u(I,!0));return{task:c,children:g,parentInSameSection:h}},f=r.map(c=>u(c,!1)),d=e.filter(c=>!o.has(c.id)).sort(i);for(let c of d)o.has(c.id)||f.push(u(c,!1));return f}function Wi(e){let t=[],n=a=>{for(let r of a)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function Fl(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),u=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",f=e.status==="Waiting"&&e.waitKind==="UserPaused",d=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],h=o&&(d==="WaitingVerify"||c?.kind==="WaitingTest"),m=o&&(d==="WaitingMerge"||c?.kind==="WaitingMerge"),g=o&&(u||h||m||d==="WaitingApproval"||d==="WaitingVerify"||d==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),I=g||f||r?!1:t.staleSet.has(e.id),F=(g||f||r)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,x=t.unreadCounts[String(e.id)]||0,M=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,$=t.boardState.snapshot.mergeLockTaskId===e.id,S=t.testRunByTaskMap.get(e.id),N=f?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,z=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||u||i?"task-key-warn":"",b=a.length>0?"card-schedule-warn":"",L=e.isArchived?"card-is-archived":"",P=t.selectedTaskIds.has(e.id),W=P?"card-is-selected":"",j="";n.isTreeSection&&(n.hasChildren?j=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:j='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let X="";if(e.status==="Failed"&&e.lastError)X=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`;else if(e.status==="PlanReady"&&e.planSummary)X=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`;else if(i&&e.description){let U=e.description.split(/\r?\n/).map(l=>l.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);U&&(X=`<div class="row-excerpt row-excerpt-warn" title="${s(U)}">${s(U)}</div>`)}let Z=[];if(n.showEnteredWait){let U=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,l=Math.max(0,(Date.now()-new Date(U).getTime())/1e3);Z.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(U)}" data-live-prefix="已等待 ">已等待 ${s(ft(l))}</span>
      </span>
    `)}if(e.status==="Waiting")if(f){let U=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";Z.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ye("moon",12)}
          <span>💤 已休眠 · ${s(U)}</span>
        </span>
      `)}else if(u)Z.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)Z.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${ye("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let U=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(l=>`#${l}`).join(","):"信箱";Z.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(U)} · ${s(zs(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let w=Qs(t.subtaskProgressMap.get(e.id),"row");if(w&&Z.push(w),e.status==="MergeQueued"){let U=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,l=t.mergeEntryByTaskMap.get(e.id),p=Ys(U,l,S);p&&Z.push(`<div class="row-progress-slot">${p}</div>`)}else{let U=$s(S,e.status,!0);U&&Z.push(`<div class="row-progress-slot">${U}</div>`)}let A=Ol(F,I);A&&Z.push(A);let E=[];e.parentTaskId&&!n.parentInSameSection&&E.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),x>0&&E.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${x}</span></span>`),M>0&&E.push(`<span class="tag" title="含 ${M} 个附件">${ye("paperclip",11)}<span>${M}</span></span>`),e.requireWalkthrough?E.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&E.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),$&&E.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let U of a)E.push(`<span class="tag tag-err" title="${s(U.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(U.name)}</span></span>`);if(r&&E.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&E.push('<span class="tag tag-plan">仅Plan</span>'),o){let U=un(e.workflowId)||"Workflow";E.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(U)}</span>`),h?E.push('<span class="tag tag-plan">Verify步骤</span>'):m?E.push('<span class="tag tag-plan">Merge步骤</span>'):!u&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&E.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&E.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(U=>`#${U}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?E.push(`<span class="tag tag-hash">${s(cn(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&E.push(`<span class="tag tag-branch">分支@${s(cn(e.deliveredBranchHash))}</span>`);let q=(e.tagIds||[]).map(U=>t.tagById.get(U)).filter(U=>!!U);for(let U of q.slice(0,2))E.push(`<span class="tag tag-custom" style="border-color:${s(U.color)};color:${s(U.color)};">${s(U.name)}</span>`);q.length>2&&E.push(`<span class="tag">+${q.length-2}</span>`);let C=[];return C.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&ql(e,t)&&C.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&C.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&C.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&C.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${ye("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&C.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&C.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&C.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${N} ${b} ${L} ${W}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${P?"checked":""} />
        </label>
        ${j}
        <span class="task-key ${z}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${s(f?"UserPaused":i?"HumanAction":e.status)}">${s(js(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${X}
        </div>
      </div>
      <div class="row-center">
        ${Z.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${E.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${s(e.model)}`}">P${e.priority} · ${r?"人工参与":s(e.model)}</span>
        ${C.length>0?`<div class="row-actions">${C.join("")}</div>`:""}
      </div>
    </article>
  `}function Nl(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Js(i);o&&n.set(r,o)}return n}function ql(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let r=t.taskById.get(a);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function Ol(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var Ja=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Qa=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ya=80,jn=new Set,Kt="full",qi="",Oi=0,Ui=0,kt=0,Dt=0,Xa=0,Ws=null;function Fs(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Ul(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${s(r.key)}: ${Fs(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${s(r.key)} (${r.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Fs(e.totalTokens)}</strong> <span class="text-faint">(入 ${Fs(e.totalInputTokens)} / 出 ${Fs(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Fs(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var jl=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function _l(e,t,n){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=a/r,o=Qa[Qa.length-1];for(let c of Qa)if(c>=i){o=c;break}let u=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/o)*o,d=[];for(let c=f;c<=t;c+=o){let h=(c-e)/a*100;h>=0&&h<=100&&d.push({ms:c,pct:h,label:Vs(c,u)})}return(d.length===0||d[0].pct>14)&&d.unshift({ms:e,pct:0,label:Vs(e,u)}),d[d.length-1].pct<86&&d.push({ms:t,pct:100,label:Vs(t,u)}),d}function ji(e,t,n,a){Ws&&(Ws.disconnect(),Ws=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(Q=>[Q.id,Q])),u=new Date(t.windowStartUtc).getTime(),f=Math.max(u+6e4,new Date(t.windowEndUtc).getTime()),d=`${a.rangePreset}|${a.includeArchived}`;qi!==d||Dt<=kt||kt<u-12e4||Dt>f+3e5?(qi=d,kt=u,Dt=f):Math.abs(Dt-Ui)<9e4&&Math.abs(kt-Oi)<9e4?(kt=u,Dt=f):(kt=Math.max(u,Math.min(kt,f-6e4)),Dt=Math.min(f,Math.max(kt+6e4,Dt))),Oi=u,Ui=f;let c=t.excludedArchivedTaskCount??0,h=jl.map(Q=>`
    <button type="button" class="view-btn ${a.rangePreset===Q.key?"active":""}" data-tl-range="${Q.key}">${Q.label}</button>
  `).join(""),m=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,g=Ja.map(Q=>`
      <button type="button" class="legend-item legend-toggle ${jn.has(Q.key)?"is-hidden":""}" data-series-toggle="${Q.key}" title="点击开关该曲线">
        <i class="${Q.swatchClass}" style="border-top-color:${Q.color};"></i>
        <span>${s(Q.label)}</span>
      </button>
    `).join(""),I=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(Q=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Gn[Q]};"></i>
      ${s(Mt[Q])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">峰值活跃 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">均值活跃 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">峰值测试 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">峰值测试排队 <strong style="color:var(--accent);">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(均 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">工单数 <strong>${i.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="时间线范围">
          ${h}
        </div>
        ${m}
      </div>
    </section>

    ${Ul(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${g}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Kt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Kt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Kt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Kt==="mini"?"is-mini":Kt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
        <div class="tl-left-col tl-yaxis-col" id="tlYAxisCol"></div>
        <div class="tl-right-col">
          <div class="tl-chart-wrap" id="tlChartWrap"></div>
        </div>
      </div>

      <div class="tl-split-row tl-axis-band">
        <div class="tl-left-col">
          <div class="tl-zoom-controls">
            <span class="text-faint">时间轴</span>
            <div class="action-bar" style="gap:3px;">
              <button type="button" class="btn btn-xs" id="tlZoomOutBtn" title="缩小时间窗口">−</button>
              <button type="button" class="btn btn-xs" id="tlZoomInBtn" title="放大时间窗口">+</button>
              <button type="button" class="btn btn-xs" id="tlZoomResetBtn" title="重置为完整窗口（也可双击刻度尺）">全部</button>
            </div>
          </div>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlTopAxisTrack" title="拖拽平移时间轴，Ctrl+滚轮缩放，双击重置">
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
          <span class="text-faint">共 ${i.length} 条工单</span>
          <span class="text-faint">点击行看详情</span>
        </div>
        <div class="tl-right-col tl-axis-track" id="tlBottomAxisTrack">
          <div id="tlBottomTicks"></div>
        </div>
      </div>

      <div id="tlCrosshairLine" class="tl-crosshair-line hidden"></div>
      <div id="tlChartTooltip" class="chart-tooltip hidden"></div>
    </section>

    <div class="legend-bar" style="padding:0 4px;flex-shrink:0;">
      <span class="text-faint">阶段图例：</span>
      ${I}
    </div>
  `;let F=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),M=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),N=e.querySelector("#tlTopTicks"),z=e.querySelector("#tlBottomTicks"),b=e.querySelector("#tlScroll"),L=e.querySelector("#tlRowsHost"),P=e.querySelector("#tlCrosshairLine"),W=e.querySelector("#tlCrosshairPill"),j=e.querySelector("#tlChartTooltip"),X=Date.now(),Z=t.concurrencySeries||[],w=Z.map(Q=>new Date(Q.atUtc).getTime()),A=[],E=()=>S.getBoundingClientRect(),q=()=>window.innerWidth<=640?60:44,C=()=>{let Q=Math.max(240,S.clientWidth||640);A=_l(kt,Dt,Q);let ae=A.map((K,le)=>`<span class="tl-tick-label ${le===0&&K.pct<4?"is-first":le===A.length-1&&K.pct>96?"is-last":""}" style="left:${K.pct.toFixed(3)}%;">${s(K.label)}</span>`).join("");N.innerHTML=ae,z.innerHTML=ae},U=()=>{if(Kt==="collapsed")return;let Q=Math.max(240,Math.floor($.clientWidth||S.clientWidth||640)),ae=Kt==="mini"?64:154,K=10,we=Math.max(24,ae-K-8),ge=Math.max(1,Dt-kt),ne=Ja.filter(Fe=>!jn.has(Fe.key)),pe=Z.reduce((Fe,Oe)=>Math.max(Fe,Oe.activeExecutionCount,Oe.activeTestCount??0,Oe.queuedTestCount??0,Oe.waitingCount,Oe.mergeQueuedCount,Oe.planReadyCount),0),G=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),ie=Fe=>(Fe-kt)/ge*Q,oe=Fe=>K+we-Fe/G*we;M.innerHTML=`<span>${G}</span>${Kt==="full"?`<span>${Math.round(G/2)}</span>`:""}<span>0</span>`;let ce=we/G,me=Math.min(3.2,Math.max(1.8,ce*.22)),Se=K+2,xe=K+we-1.5,Ie=new Map;for(let Fe of ne)Ie.set(Fe.key,new Array(Z.length));for(let Fe=0;Fe<Z.length;Fe++){let Oe=Z[Fe],je=new Map;for(let ot of ne){let Xe=ot.pick(Oe),ht=je.get(Xe)||[];ht.push(ot),je.set(Xe,ht)}for(let[ot,Xe]of je.entries()){let ht=oe(ot),dt=Xe.length;for(let Ge=0;Ge<dt;Ge++){let St=ht;dt>1?St=ot===0?xe-(dt-1-Ge)*me:ht+(Ge-(dt-1)/2)*me:ot===0&&(St=xe),Ie.get(Xe[Ge].key)[Fe]=Math.max(Se,Math.min(xe,St))}}}let he=Fe=>{if(Z.length===0)return"";let Oe=Ie.get(Fe.key);if(!Oe||Oe.length===0)return"";let je=`M ${ie(w[0]).toFixed(1)} ${Oe[0].toFixed(1)}`;for(let ot=1;ot<Z.length;ot++){let Xe=Oe[ot-1].toFixed(1),ht=ie(w[ot]).toFixed(1),dt=Oe[ot].toFixed(1);je+=` L ${ht} ${Xe} L ${ht} ${dt}`}return je},De=()=>{if(Z.length===0||jn.has("active"))return"";let Fe=`M ${ie(w[0]).toFixed(1)} ${oe(Z[0].activeExecutionCount).toFixed(1)}`;for(let Xe=1;Xe<Z.length;Xe++){let ht=oe(Z[Xe-1].activeExecutionCount).toFixed(1),dt=ie(w[Xe]).toFixed(1),Ge=oe(Z[Xe].activeExecutionCount).toFixed(1);Fe+=` L ${dt} ${ht} L ${dt} ${Ge}`}let Oe=ie(w[Z.length-1]).toFixed(1),je=ie(w[0]).toFixed(1),ot=(K+we).toFixed(1);return`${Fe} L ${Oe} ${ot} L ${je} ${ot} Z`},Pe=A.map(Fe=>{let Oe=Fe.pct/100*Q;return`<line x1="${Oe.toFixed(1)}" y1="${K}" x2="${Oe.toFixed(1)}" y2="${(K+we).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ke=[0,Math.round(G/2),G].filter((Fe,Oe,je)=>je.indexOf(Fe)===Oe).map(Fe=>{let Oe=oe(Fe);return`<line x1="0" y1="${Oe.toFixed(1)}" x2="${Q}" y2="${Oe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),it=oe(t.maxConcurrency),Re=De(),Ut=ne.map(Fe=>{let Oe=he(Fe);if(!Oe)return"";let je=Fe.dashArray?` stroke-dasharray="${Fe.dashArray}"`:"";return`<path d="${Oe}" fill="none" stroke="${Fe.color}" stroke-width="${Fe.strokeWidth}"${je} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${Q}" height="${ae}" viewBox="0 0 ${Q} ${ae}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ke}
        ${Pe}
        <line x1="0" y1="${it.toFixed(1)}" x2="${Q}" y2="${it.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Re?`<path d="${Re}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ut}
      </svg>
    `},l=()=>{let Q=i.length;if(Q===0){L.style.paddingTop="0px",L.style.paddingBottom="0px",L.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ae=q(),K=Math.max(1,Dt-kt),le=Q>Ya,we=0,ge=Q;if(le){let G=b.clientHeight||480,ie=Math.ceil(G/ae);we=Math.max(0,Math.floor(b.scrollTop/ae)-8),ge=Math.min(Q,we+ie+16),L.style.paddingTop=`${we*ae}px`,L.style.paddingBottom=`${Math.max(0,Q-ge)*ae}px`}else L.style.paddingTop="0px",L.style.paddingBottom="0px";let ne=A.map(G=>`<span class="gantt-gridline" style="left:${G.pct.toFixed(3)}%;"></span>`).join(""),pe=i.slice(we,ge);L.innerHTML=pe.map(G=>{let ie=(G.tagIds||[]).slice(0,1).map(me=>{let Se=o.get(me);return Se?`<span class="tag tag-custom" style="border-color:${s(Se.color)};color:${s(Se.color)};">${s(Se.name)}</span>`:""}).join(""),oe=(G.spans||[]).map(me=>{let Se=new Date(me.startedAtUtc).getTime(),xe=me.endedAtUtc?new Date(me.endedAtUtc).getTime():X;if(xe<=kt||Se>=Dt)return"";let Ie=Math.max(kt,Se),he=Math.min(Dt,xe);if(he<=Ie)return"";let De=(Ie-kt)/K*100,Pe=Math.max(.45,(he-Ie)/K*100),Ke=Gn[me.status]||"#64748b",it=Math.max(0,(xe-Se)/1e3),Re=`${Mt[me.status]||me.status}（第 ${me.attempt} 次）
${et(me.startedAtUtc)} ~ ${me.endedAtUtc?et(me.endedAtUtc):"进行中"}
耗时：${ft(it)}${me.note?`
说明：${me.note}`:""}`;return`<div class="gantt-seg" style="left:${De.toFixed(3)}%;width:${Pe.toFixed(3)}%;background:${Ke};" title="${s(Re)}"></div>`}).join(""),ce=G.currentStatus==="Failed"?"task-key-err":G.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${G.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ce}">#${G.taskId}</span>
              <span class="gantt-title" title="${s(G.title)}">${s(G.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(G.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Mt[G.currentStatus]||G.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${ne}
            <div class="gantt-bar-wrap">${oe}</div>
          </div>
        </div>
      `}).join("")},p=()=>{C(),U(),l()},v=(Q,ae)=>{let K=E(),le=F.getBoundingClientRect();if(K.width<=0)return;let we=Q-K.left;if(we<0||we>K.width){R();return}let ge=K.left-le.left+we,ne=(Kt==="collapsed"?S:x).getBoundingClientRect().top-le.top,pe=b.getBoundingClientRect().bottom-le.top;P.style.top=`${Math.max(0,Math.round(ne))}px`,P.style.height=`${Math.max(0,Math.round(pe-ne))}px`,P.style.transform=`translateX(${ge.toFixed(1)}px)`,P.classList.remove("hidden");let G=we/K.width,ie=kt+G*(Dt-kt);W.textContent=Ia(ie);let oe=Math.max(58,Math.min(K.width-58,we));if(W.style.left=`${oe.toFixed(0)}px`,W.classList.remove("hidden"),ae&&Z.length>0&&Kt!=="collapsed"){let ce=0;for(let Pe=0;Pe<w.length&&w[Pe]<=ie;Pe++)ce=Pe;let me=Z[ce],Se=Ja.map(Pe=>`
        <div class="chart-tooltip-row" ${jn.has(Pe.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Pe.color};"></i>${s(Pe.label)}</span>
          <span class="chart-tooltip-val">${Pe.pick(me)}</span>
        </div>
      `).join("");j.innerHTML=`
        <div class="chart-tooltip-time">${s(Ia(ie))}</div>
        ${Se}
      `,j.classList.remove("hidden");let xe=j.offsetWidth||180,Ie=x.getBoundingClientRect().top-le.top+8,he=ge+12,De=he+xe>le.width-8?Math.max(8,ge-xe-12):he;j.style.top=`${Math.round(Ie)}px`,j.style.left=`${Math.round(De)}px`}else j.classList.add("hidden")},R=()=>{P.classList.add("hidden"),W.classList.add("hidden"),j.classList.add("hidden")},H=(Q,ae=.5)=>{let K=Math.max(6e4,f-u),le=Dt-kt,we=Math.min(K,6e4),ge=Math.max(we,Math.min(K,le*Q)),pe=kt+le*ae-ge*ae,G=pe+ge;pe<u&&(pe=u,G=Math.min(f,pe+ge)),G>f&&(G=f,pe=Math.max(u,G-ge)),kt=pe,Dt=G,p()},y=()=>{kt=u,Dt=f,p()},D=e.querySelector("#tlToggleArchivedBtn");D&&(D.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(Q=>{Q.onclick=()=>{let ae=Q.dataset.tlRange;ae&&ae!==a.rangePreset&&a.onChangeRangePreset(ae)}}),e.querySelectorAll("[data-series-toggle]").forEach(Q=>{Q.onclick=()=>{let ae=Q.dataset.seriesToggle;jn.has(ae)?(jn.delete(ae),Q.classList.remove("is-hidden")):(jn.add(ae),Q.classList.add("is-hidden")),U()}}),e.querySelectorAll("[data-chart-mode]").forEach(Q=>{Q.onclick=()=>{Kt=Q.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ae=>ae.classList.toggle("active",ae===Q)),x.classList.toggle("is-mini",Kt==="mini"),x.classList.toggle("is-collapsed",Kt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>H(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>H(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>y(),S.ondblclick=()=>y();let B=null,V=0,ee=0;S.onmousedown=Q=>{B=Q.clientX,V=kt,ee=Dt;let ae=le=>{if(B===null)return;let we=Math.max(1,S.clientWidth),ge=le.clientX-B,ne=ee-V,pe=-(ge/we)*ne,G=V+pe,ie=ee+pe;G<u&&(G=u,ie=u+ne),ie>f&&(ie=f,G=Math.max(u,f-ne)),kt=G,Dt=ie,p()},K=()=>{B=null,window.removeEventListener("mousemove",ae),window.removeEventListener("mouseup",K)};window.addEventListener("mousemove",ae),window.addEventListener("mouseup",K)};let O=(Q,ae)=>{if(ae&&!Q.ctrlKey&&!Q.metaKey)return;Q.preventDefault();let K=E(),le=K.width>0?Math.max(0,Math.min(1,(Q.clientX-K.left)/K.width)):.5;H(Q.deltaY>0?1.35:.74,le)};if(S.addEventListener("wheel",Q=>O(Q,!1),{passive:!1}),F.addEventListener("wheel",Q=>O(Q,!0),{passive:!1}),$.onmousemove=Q=>v(Q.clientX,!0),b.onmousemove=Q=>v(Q.clientX,!1),F.onmouseleave=()=>R(),L.onclick=Q=>{let ae=Q.target.closest(".gantt-row");ae&&ae.dataset.taskId&&a.onSelectTask(Number(ae.dataset.taskId))},b.onscroll=()=>{Xa=b.scrollTop,i.length>Ya&&l()},p(),b.scrollTop=Xa,i.length>Ya&&Xa>0&&l(),typeof ResizeObserver<"u"){let Q=Math.floor(S.clientWidth);Ws=new ResizeObserver(()=>{let ae=Math.floor(S.clientWidth);ae>0&&Math.abs(ae-Q)>=6&&(Q=ae,p())}),Ws.observe(S)}}var Ki="agentboard.workflow.nodes.v1",va="agentboard.workflow.clipboard.v1",Sn=null,Za=new Set,_i=!1;function Cn(e){return JSON.parse(JSON.stringify(e))}function Vl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Ki&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function eo(){for(let e of Za)try{e()}catch{}}function Gi(e){if(Za.add(e),!_i&&typeof window<"u"){_i=!0;try{window.addEventListener("storage",t=>{t.key===va&&(Sn=Ji(),eo())})}catch{}}return()=>{Za.delete(e)}}function Ji(){try{let e=window.localStorage.getItem(va);if(!e)return null;let t=JSON.parse(e);return Vl(t)?t:null}catch{return null}}function ya(){if(Sn)return Sn;let e=Ji();return e&&(Sn=e),Sn}function Qi(){Sn=null;try{window.localStorage.removeItem(va)}catch{}eo()}function Yi(e){Sn=Cn(e);try{window.localStorage.setItem(va,JSON.stringify(Sn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Sn,null,2)).catch(()=>{})}catch{}eo()}function zl(e){let t=[],n=(a,r,i,o)=>{let u=(r||"").trim();u&&t.push({edgeKind:a,target:u,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,a);return t}function Kl(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=a.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let u=/\binputs\.([a-zA-Z0-9_-]+)/g,f;for(;(f=u.exec(o))!==null;)t.add(f[1])};for(let o of e){i(o.when);for(let u of o.parallelBranches||[])i(u.when)}return t}function to(e,t,n){let a=new Set(t),r=(e.steps||[]).filter(M=>a.has(M.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let M of r)i.set(M.id,0),o.set(M.id,[]);let u=[];for(let M of r)for(let $ of zl(M))a.has($.target)?$.target!==M.id&&(o.get(M.id).push($.target),i.set($.target,(i.get($.target)||0)+1)):ts($.target)||u.push({fromStepId:M.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let f=r.filter(M=>(i.get(M.id)||0)===0).map(M=>M.id),d=[],c=[...f],h=new Set(c),m=new Map(i);for(;c.length>0;){let M=c.shift();d.push(M);for(let $ of o.get(M)||[]){let S=(m.get($)||1)-1;m.set($,S),S<=0&&!h.has($)&&(h.add($),c.push($))}}for(let M of r)h.has(M.id)||d.push(M.id);let g=new Map(r.map(M=>[M.id,M])),I=d.map(M=>Cn(g.get(M))),F=Kl(I),x={};for(let M of F)e.inputs&&e.inputs[M]&&(x[M]=Cn(e.inputs[M]));return{type:Ki,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:I,referencedInputs:x,entryStepIds:f.length>0?f:[I[0].id],danglingEdges:u}}function Vi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function zi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let a=e.slice(0,n);if(t[a])return`${t[a]}${e.slice(n)}`}return e}function Xi(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,u)=>u.length-o.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Vi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(Vi).join("|")})(\\.|\\/)`,"g"),i=(o,u)=>{if(typeof o=="string"){let f=o.replace(a,(d,c,h,m)=>`${c}${t[h]||h}${m}`);return u==="expression"&&(f=f.replace(r,(d,c,h,m)=>`${c}${t[h]||h}${m}`)),f}if(Array.isArray(o))return u==="stepIds"?o.map(f=>typeof f=="string"?zi(f,t):i(f)):o.map(f=>i(f));if(o&&typeof o=="object"){let f={};for(let[d,c]of Object.entries(o))d==="againstStepId"&&typeof c=="string"?f[d]=zi(c,t):f[d]=i(c,d);return f}return o};return i(e)}function Gl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),r=2;for(;t.has(`${a}_${r}`);)r++;let i=`${a}_${r}`;return t.add(i),i}function Zi(e,t,n={}){let a=Cn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let r=new Set(a.steps.map($=>$.id)),i=new Set(r),o=new Set(t.steps.map($=>$.id)),u={};for(let $ of t.steps)u[$.id]=Gl($.id,i);let f={},d=($,S,N,z,b)=>{let L=f[$]||[];L.push({fromStepId:$,edgeKind:S,branchName:z,exitName:b,originalTarget:N,suggestedTarget:r.has(N)?N:void 0}),f[$]=L},c=($,S,N,z,b)=>{let L=(N||"").trim();if(L){if(ts(L))return L;if(o.has(L))return u[L];d($,S,L,z,b)}},h=[];for(let $ of t.steps){let S=Xi(Cn($),u),N=u[$.id];if(S.id=N,S.next&&(S.next=c(N,"next",S.next)),S.onApprove&&(S.onApprove=c(N,"onApprove",S.onApprove)),S.onReject&&(S.onReject=c(N,"onReject",S.onReject)),S.onPass&&(S.onPass=c(N,"onPass",S.onPass)),S.onFail&&(S.onFail=c(N,"onFail",S.onFail)),S.onMergeFail&&(S.onMergeFail=c(N,"onMergeFail",S.onMergeFail)),S.onMaxIterations&&(S.onMaxIterations=c(N,"onMaxIterations",S.onMaxIterations)),Array.isArray(S.branches)&&(S.branches=S.branches.map(z=>({...z,target:c(N,"decisionBranch",z.target,z.name)||""}))),S.exits&&typeof S.exits=="object"){let z={};for(let[b,L]of Object.entries(S.exits)){let P=c(N,"subflowExit",L,void 0,b);P&&(z[b]=P)}S.exits=z}h.push(S)}let m=null,g=t.entryStepIds[0]?u[t.entryStepIds[0]]:h[0]?.id;if(n.anchorStepId&&g){let $=a.steps.find(S=>S.id===n.anchorStepId);if($){let S=Jt($.kind);S==="agent"||S==="parallel"?($.next=g,m=$.id):S==="approval"?($.onApprove=g,m=$.id):(S==="verify"||S==="publish")&&($.onPass=g,m=$.id)}}a.steps.push(...h),!a.entry&&g&&(a.entry=g);let I=[];for(let[$,S]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=Cn(S),I.push($));let F=Object.entries(u).filter(([$,S])=>$!==S).length,x=Object.values(f).reduce(($,S)=>$+S.length,0),M=[`已粘贴 ${h.length} 个节点`];return F>0&&M.push(`重命名 ${F} 个冲突 ID`),I.length>0&&M.push(`自动导入 ${I.length} 个 inputs`),m&&M.push(`已接在 ${m} 后`),x>0&&M.push(`${x} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:h.map($=>$.id),renamedMap:u,importedInputNames:I,danglingByStep:f,anchoredFrom:m,summary:M.join(" · ")}}function er(e,t,n,a){let r=to(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(d=>d.id)),o=[],u=d=>{let c=d.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(c)||o.push(c),c},f=Cn(r.steps).map(d=>{let c=(h,m,g)=>{let I=(m||"").trim();return I?i.has(I)||ts(I)?I:u(g||(h==="onFail"||h==="onReject"?"fail":"done")):void 0};if(d.next&&(d.next=c("next",d.next)),d.onApprove&&(d.onApprove=c("onApprove",d.onApprove)),d.onReject&&(d.onReject=c("onReject",d.onReject)),d.onPass&&(d.onPass=c("onPass",d.onPass)),d.onFail&&(d.onFail=c("onFail",d.onFail)),d.onMergeFail&&(d.onMergeFail=c("onMergeFail",d.onMergeFail)),d.onMaxIterations&&(d.onMaxIterations=c("onMaxIterations",d.onMaxIterations)),d.exits&&typeof d.exits=="object"){let h={};for(let[m,g]of Object.entries(d.exits)){let I=c("subflowExit",g,m);I&&(h[m]=I)}d.exits=h}return Array.isArray(d.branches)&&(d.branches=d.branches.map(h=>{let m={...h,target:c("decisionBranch",h.target,h.name)||u(h.name||"done")};return delete m.startsNewRound,m})),d});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||f[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:f}}function tr(e,t,n){let a=n.trim();if(!a||a===t)return e;let r={[t]:a},i=Xi(Cn(e),r);i.entry===t&&(i.entry=a),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:a});for(let o of i.steps||[]){if(o.id===t&&(o.id=a),o.next===t&&(o.next=a),o.onApprove===t&&(o.onApprove=a),o.onReject===t&&(o.onReject=a),o.onPass===t&&(o.onPass=a),o.onFail===t&&(o.onFail=a),o.onMergeFail===t&&(o.onMergeFail=a),o.onMaxIterations===t&&(o.onMaxIterations=a),Array.isArray(o.branches))for(let u of o.branches)u.target===t&&(u.target=a);if(o.exits)for(let u of Object.keys(o.exits))o.exits[u]===t&&(o.exits[u]=a)}return i}var Jl=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function Pt(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var nt=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),pt=(e,t,n,a,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${s(String(n))}"${r.ph?` placeholder="${s(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${a?" disabled":""}/></label>`,at=(e,t,n,a,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${a?" disabled":""}>${n}</select></label>`;function hn(e,t,n){let a=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!i.has(a)&&r.push([a,`${a} (未定义)`]),nt(r,a)}function nr(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function sr(e,t,n,a){let r=e||[],i=r.map(f=>`<span class="wf-skill-tag"><span>${s(f)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(f)}" data-skill-prefix="${a}">×</button>`}</span>`).join(""),o=t.filter(f=>!r.includes(f.canonicalRef)&&!r.includes(f.bareId)),u=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(f=>`<option value="${s(f.canonicalRef)}">[${s(f.layer)}] ${s(f.name||f.bareId)} (${(f.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${a}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${a}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${u}</div>`}function ar(e,t,n){let a=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${a.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(a.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+at("模式 (mode)",`${n}KnowMode`,nt([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],Pt(a.mode)),t)+at("范围 (scope)",`${n}KnowScope`,nt([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],Pt(a.scope)),t)+'</div><div class="wf-insp-row">'+at("来源 (sourceKind)",`${n}KnowSource`,nt(["all","lesson","task","audit","workflow"].map(i=>[i,i]),a.sourceKind||"all"),t)+pt("分类 (category)",`${n}KnowCategory`,a.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+pt("条数",`${n}KnowMaxItems`,a.maxItems??5,t,{type:"number",min:1,max:20})+pt("字节",`${n}KnowMaxBytes`,a.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+pt("查询词 (query)",`${n}KnowQuery`,a.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function no(e,t,n){let a=t?" disabled":"",r=e.map((i,o)=>{let u=Pt(i.kind||"artifact_exists")||"artifact_exists",f="";if(u==="artifact_exists")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${a}>${nt([["","scope: storage"],["workspace","workspace"],["auto","auto"]],Pt(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${a}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${s(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${a}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${s(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${a}/></div>`;else if(u==="verdict")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${s((i.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${s((i.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`;else if(u==="reviewer_independent"){let d=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";f=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${s(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${a}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${s((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${a}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${a}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${a}>${nt([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],d)}</select></div>`}else u==="test_passed"?f=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${s(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:u==="expression"&&(f=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${s(i.expression||"")}" placeholder="安全布尔表达式"${a}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${a}>${nt(Jl,u)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${f}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function or(e){let t=[],n=()=>{for(let d of t)try{d.destroy()}catch{}t=[]},a=(d,c,h,m,g)=>{let I=d.querySelector(`[data-ck-container="${c}"]`);I&&(I.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{g.onMutate(F=>m(F,[...h(F),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),I.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(F=>{F.onclick=()=>{let x=Number(F.dataset.ckRm);g.onMutate(M=>m(M,h(M).filter(($,S)=>S!==x)))}}),I.querySelectorAll("[data-ck-field]").forEach(F=>{F.onchange=()=>{let x=Number(F.dataset.ckIdx),M=F.dataset.ckField;g.onMutate($=>{let S=[...h($)];if(M==="kind"){let N=F.value.trim()||"artifact_exists";S[x]=N==="artifact_exists"?{kind:N,artifactPath:"",nonEmpty:!0}:{kind:N}}else{let N={...S[x]||{kind:"artifact_exists"}};if(M==="nonEmpty")N.nonEmpty=F.checked;else if(M==="requireDistinctReviewers")N.requireDistinctReviewers=F.checked;else if(M==="minBytes"||M==="maxBytes"){let z=F.value.trim(),b=z===""?void 0:Number(z);N[M]=b!==void 0&&Number.isFinite(b)&&b>=0?Math.floor(b):void 0}else if(M==="passValues"||M==="failValues"||M==="stepIds"){let z=F.value.split(",").map(b=>b.trim()).filter(Boolean);N[M]=z.length>0?z:void 0}else N[M]=F.value.trim()||void 0;S[x]=N}m($,S)})}}))},r=(d,c,h,m,g,I)=>{if(g.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(m||"继承默认模型")}</div>`);return}d&&En(d,g.boardState,{adapterName:h||"auto",model:m||""},{onSelectTier:F=>I(F),onOpenTierConfig:g.onOpenUserTierConfig}),c&&t.push(Ot(c,{transport:g.transport,boardState:g.boardState,adapterName:h||g.boardState?.config?.defaultAdapter||"antigravity",value:m||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:F=>I(F||void 0)}))},i=(d,c,h,m)=>{e.querySelector(`#${d}KnowEnabled`)?.addEventListener("change",I=>{let F=I.target.checked;m.onMutate(x=>{h(x,F?{...c(x)||{},enabled:!0}:void 0)})});let g=(I,F)=>{let x=e.querySelector(`#${d}${I}`);x&&(x.onchange=()=>m.onMutate(M=>{let $={...c(M)||{},enabled:!0};F($,x.value),h(M,$)}))};g("KnowMode",(I,F)=>{I.mode=F||void 0}),g("KnowScope",(I,F)=>{I.scope=F||void 0}),g("KnowSource",(I,F)=>{I.sourceKind=F||void 0}),g("KnowCategory",(I,F)=>{I.category=F.trim()||void 0}),g("KnowMaxItems",(I,F)=>{let x=Number(F);I.maxItems=Number.isFinite(x)&&x>=1?Math.floor(x):5}),g("KnowMaxBytes",(I,F)=>{let x=Number(F);I.maxBytes=Number.isFinite(x)&&x>=256?Math.floor(x):2048}),g("KnowQuery",(I,F)=>{I.query=F.trim()||void 0})},o=d=>{let{def:c,readOnly:h,skills:m,schema:g}=d,I=h?" disabled":"",F=c.defaults||{},x=F.knowledge||{},M=c.contextPrefix||{},$=c.budgets||{},S=(c.kind||"").toLowerCase()==="subflow",N=Object.entries(c.inputs||{}),z=c.exits||[],b=g?.availableAdapters?.length?g.availableAdapters:(d.boardState?.adapters||[]).map(w=>w.name),L=g?.verifyPresets?.length?g.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],P=(c.steps||[]).some(w=>Jt(w.kind)==="verify"&&(w.verifyMode==="Command"||(w.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${h?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(h?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(P?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+pt("名称","wfMetaName",c.name||"",h)+`<div class="wf-insp-row">${pt("流程 ID","wfMetaId",c.id||"",h,{cls:"mono"})}${at("类型","wfMetaKind",nt([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),h)}</div><div class="wf-insp-row">${at("入口步骤","wfMetaEntry",nt((c.steps||[]).map(w=>[w.id,w.id]),c.entry||""),h)}${pt("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,h,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${I}>${s(c.description||"")}</textarea></label></div>`+(S?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${pt("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",$.maxTotalTokens??"",h,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${pt("最大估算成本 USD","wfBudgetCost",$.maxEstimatedCostUsd??"",h,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+at("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",hn(c,$.onBudgetExceeded),h)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${I}>${s((M.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${pt("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",M.maxBytes??"",h,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${M.includeMissingHint?" checked":""}${I}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("默认 Adapter","wfDefAdapter",nt([["","自动"],...b.map(w=>[w,w])],F.adapter||""),h)}${at("VerifyPreset","wfDefVerifyPreset",nt([["","默认"],...L.map(w=>[w,w])],F.verifyPreset||""),h)}</div><div class="wf-insp-row">${at("Workspace","wfDefWorkspace",nt([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Pt(F.workspace)),h)}${at("Session","wfDefSession",nt([["","未指定"],["reuse","reuse"],["fresh","fresh"]],Pt(F.session)),h)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${sr(F.skills||[],m,h,"defaults")}</div>`+ar(x,h,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${h?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(N.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':N.map(([w,A])=>`<div class="wf-kv-card" data-input-name="${s(w)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(w)}" value="${s(w)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${I}/><select data-in-field="type"${I}>${nt([["string","string"],["boolean","boolean"],["number","number"]],A.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${A.required?" checked":""}${I}/>必填</label>${h?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(w)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(A.default??"")}" placeholder="默认值"${I}/><input type="text" data-in-field="description" value="${s(A.description||"")}" placeholder="说明"${I}/></div></div>`).join(""))+"</div></div>"+(S?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${h?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${z.map(w=>`<span class="wf-skill-tag mono">${s(w)}${h?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(w)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>d.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),F.adapter||"",F.model||"",d,w=>{d.onMutate(A=>{A.defaults={...A.defaults||{},model:w}})}),h)return;let W=(w,A)=>{let E=e.querySelector(`#${w}`);E&&(E.onchange=()=>d.onMutate(q=>A(q,E.value)))},j=w=>{w.budgets&&w.budgets.maxTotalTokens==null&&w.budgets.maxEstimatedCostUsd==null&&!w.budgets.onBudgetExceeded&&(w.budgets=void 0)},X=w=>{w.contextPrefix&&(!w.contextPrefix.files||w.contextPrefix.files.length===0)&&w.contextPrefix.maxBytes==null&&!w.contextPrefix.includeMissingHint&&(w.contextPrefix=void 0)};W("wfMetaName",(w,A)=>{w.name=A.trim()}),W("wfMetaId",(w,A)=>{A.trim()&&(w.id=A.trim())}),W("wfMetaKind",(w,A)=>{w.kind=A,A==="subflow"&&((!w.exits||w.exits.length===0)&&(w.exits=["done"]),w.budgets=void 0)}),W("wfMetaEntry",(w,A)=>{w.entry=A}),W("wfMetaMaxSteps",(w,A)=>{let E=Number(A);w.maxTotalSteps=Number.isFinite(E)&&E>0?E:50}),W("wfMetaDesc",(w,A)=>{w.description=A.trim()}),W("wfBudgetTokens",(w,A)=>{w.budgets={...w.budgets||{},maxTotalTokens:nr(A)??null},j(w)}),W("wfBudgetCost",(w,A)=>{w.budgets={...w.budgets||{},maxEstimatedCostUsd:nr(A)??null},j(w)}),W("wfBudgetExceeded",(w,A)=>{w.budgets={...w.budgets||{},onBudgetExceeded:A.trim()||void 0},j(w)}),W("wfCtxPrefixFiles",(w,A)=>{let E=A.split(/[\n,]/).map(q=>q.trim()).filter(Boolean).slice(0,5);w.contextPrefix={...w.contextPrefix||{},files:E},X(w)}),W("wfCtxPrefixMaxBytes",(w,A)=>{let E=A.trim()===""?void 0:Number(A);w.contextPrefix={...w.contextPrefix||{},maxBytes:E!==void 0&&Number.isFinite(E)?Math.floor(E):void 0},X(w)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",w=>{let A=w.target.checked;d.onMutate(E=>{E.contextPrefix={...E.contextPrefix||{},includeMissingHint:A||void 0},X(E)})}),W("wfDefAdapter",(w,A)=>{w.defaults={...w.defaults||{},adapter:A||void 0}}),W("wfDefVerifyPreset",(w,A)=>{w.defaults={...w.defaults||{},verifyPreset:A||void 0}}),W("wfDefWorkspace",(w,A)=>{w.defaults={...w.defaults||{},workspace:A||void 0}}),W("wfDefSession",(w,A)=>{w.defaults={...w.defaults||{},session:A||void 0}}),i("wfDef",w=>w.defaults?.knowledge,(w,A)=>{w.defaults={...w.defaults||{},knowledge:A}},d);let Z=w=>{let A=w.trim();A&&d.onMutate(E=>{let q=[...E.defaults?.skills||[]];!q.includes(A)&&q.length<8&&q.push(A),E.defaults={...E.defaults||{},skills:q}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",w=>{Z(w.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let w=e.querySelector('[data-add-custom-skill-input="defaults"]');w?.value.trim()&&Z(w.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(w=>{w.onclick=()=>d.onMutate(A=>{A.defaults={...A.defaults||{},skills:(A.defaults?.skills||[]).filter(E=>E!==w.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{d.onMutate(w=>{w.inputs=w.inputs||{};let A=Object.keys(w.inputs).length+1;for(;w.inputs[`param_${A}`];)A++;w.inputs[`param_${A}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(w=>{w.onclick=()=>d.onMutate(A=>{A.inputs&&delete A.inputs[w.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(w=>{let A=w.dataset.inputName,E=w.querySelector("[data-in-rename]");E&&(E.onchange=()=>{let q=E.value.trim();if(!q||q===A){E.value=A;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(q)){T("输入参数名仅支持字母、数字、下划线和短横线"),E.value=A;return}if(c.inputs&&c.inputs[q]!==void 0){T(`输入参数 '${q}' 已存在`),E.value=A;return}d.onMutate(C=>{if(!C.inputs||C.inputs[A]===void 0)return;let U={};for(let[l,p]of Object.entries(C.inputs))U[l===A?q:l]=p;C.inputs=U})}),w.querySelectorAll("[data-in-field]").forEach(q=>{q.onchange=()=>d.onMutate(C=>{C.inputs=C.inputs||{};let U={...C.inputs[A]||{type:"string"}},l=q.dataset.inField;l==="required"?U.required=q.checked:l==="default"?U.default=q.value===""?void 0:q.value:l==="type"?U.type=q.value:l==="description"&&(U.description=q.value.trim()||void 0),C.inputs[A]=U})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{d.onMutate(w=>{w.exits=[...w.exits||[]];let A=w.exits.length+1;for(;w.exits.includes(`exit_${A}`);)A++;w.exits.push(`exit_${A}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(w=>{w.onclick=()=>d.onMutate(A=>{A.exits=(A.exits||[]).filter(E=>E!==w.dataset.rmExit)})})},u=(d,c)=>{let{def:h,readOnly:m,skills:g,schema:I,subflows:F}=d,x=m?" disabled":"",M=Jt(c.kind),$=d.danglingByStep[c.id]||[],S=I?.availableAdapters?.length?I.availableAdapters:(d.boardState?.adapters||[]).map(l=>l.name),N=I?.verifyPresets?.length?I.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],z=I?.checkPresets||[],b=Pt(c.verifyMode||c.mode||"test_queue")||"test_queue",L=Pt(c.deliverMode||c.mode||"auto")||"auto",P=Pt(c.publishMode||c.mode||"push_branch")||"push_branch",W=[...Object.keys(h.inputs||{}).map(l=>`{{inputs.${l}}}`),...(h.steps||[]).filter(l=>l.id!==c.id).slice(0,4).map(l=>`{{steps.${l.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],j=$.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${$.length} 条悬空出边</div>${$.map((l,p)=>`<div class="wf-dangling-row"><span><code>${s(l.edgeKind)}</code> 原→<code>${s(l.originalTarget)}</code></span><div class="action-bar">${!m&&l.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${s(l.suggestedTarget)}</button>`:""}${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",X=M==="agent"||M==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${at("自动注入 Diff (includeDiff)","wfStepIncludeDiff",nt([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],Pt(c.includeDiff)),m)}${pt("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",m,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",Z="";if(M==="agent"){let l=c.outputs||[];Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("Adapter","wfStepAdapter",nt([["","继承"],...S.map(p=>[p,p])],c.adapter||""),m)}${at("Workspace","wfStepWorkspace",nt([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Pt(c.workspace)),m)}${at("Session","wfStepSession",nt([["","继承"],["reuse","reuse"],["fresh","fresh"]],Pt(c.session)),m)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${sr(c.skills||[],g,m,"step")}</div>`+ar(c.knowledge,m,"wfStep")+X+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(m?"":`<div class="wf-var-chips">${W.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(p)}">${s(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${x}>${s(c.prompt||"")}</textarea><div class="wf-insp-row">${at("证据类型","wfStepEvidence",nt(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),Pt(c.evidenceKind)),m)}${at("治理桥接","wfStepBridge",nt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),Pt(c.governanceBridge)),m)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(l.map((p,v)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${v}" value="${s(p.path)}" placeholder="plan.md"${x}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${v}"${p.required!==!1?" checked":""}${x}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${v}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${at("匹配模式","wfExitMatch",nt([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),m)}${pt("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,m,{type:"number",min:1,max:10})}</div>${no(c.exitConditions?.checks||[],m,"exit")}</div>`}else if(M==="parallel"){let l=c.parallelBranches||[],p=Pt(c.joinMode||"all")||"all";Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${l.length}/6)</span>${!m&&l.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${s(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+at("汇合策略 (joinMode)","wfParallelJoinMode",nt([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),m)+'<div class="wf-kv-list" style="margin-top:4px;">'+(l.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':l.map((v,R)=>`
              <details class="wf-parallel-branch-editor" ${R===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${s(v.id||`branch_${R+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(v.title||"")}</span>
                  ${v.model?`<span class="tag">${s(v.model)}</span>`:""}
                  ${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${R}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${R}" value="${s(v.id)}"${x}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${R}" value="${s(v.title||"")}" placeholder="独立评审 A"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${R}" value="${s(v.adapter||"")}" placeholder="继承或 {{inputs.*}}"${x}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${R}" value="${s(v.model||"")}" placeholder="pro / flash / {{inputs.*}}"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${R}" value="${s(v.when||"")}" placeholder="可选 inputs.* 表达式"${x}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${R}"${x}>${nt([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],Pt(v.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${R}" value="${s(v.diffMaxBytes!=null?String(v.diffMaxBytes):"")}" placeholder="16384"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${R}"${x}>${nt(["","none","plan","review","code","walkthrough","artifact"].map(H=>[H,H||"默认"]),Pt(v.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${R}"${x}>${nt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(H=>[H,H||"无"]),Pt(v.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${R}" value="${s((v.skills||[]).join(", "))}" placeholder="可选"${x}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${R}" value="${s((v.outputs||[]).map(H=>H.path).join(", "))}" placeholder="review-a.md"${x}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${R}" placeholder="输入该并行分支的独立审阅/分析指令..."${x}>${s(v.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${no(v.exitConditions?.checks||[],m,`pb_exit_${R}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(M==="approval")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${x}>${s(c.prompt||"")}</textarea></label>${pt("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),m,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${x}/>驳回时必须填写原因说明</label></div>`;else if(M==="verify"){let l=c.checks?.length?c.checks:c.check?.checks||[],p=[["","— 选择预设 —"],...z.map(v=>[v.name,v.description?`${v.name} · ${v.description}`:v.name])];c.checkPreset&&!z.some(v=>v.name===c.checkPreset)&&p.push([c.checkPreset,c.checkPreset]),Z='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+at("验证模式 (mode)","wfVerifyMode",nt([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],b),m)+(b==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(b==="test_queue"?`<div class="wf-insp-row">${at("VerifyPreset","wfStepVerifyPreset",nt([["","默认"],...N.map(v=>[v,v])],c.verifyPreset||""),m)}${pt("Filter","wfStepFilter",c.filter||"",m,{cls:"mono"})}</div>`:"")+(b==="check_preset"?at("CheckPreset","wfStepCheckPreset",nt(p,c.checkPreset||""),m):"")+(b==="check"?`${at("匹配模式","wfVerifyMatch",nt([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),m)}${no(l,m,"verify")}`:"")+(b==="command"?`${pt("命令 (command)","wfStepCommand",c.command||"",m,{cls:"mono"})}<div class="wf-insp-row">${pt("工作目录","wfStepWorkDir",c.workingDirectory||"",m,{cls:"mono"})}${pt("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,m,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(M==="decision"){let l=c.branches||[];Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${x}>${s(c.prompt||"")}</textarea></label>`+X+'<div class="wf-kv-list">'+(l.map((p,v)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${v}" value="${s(p.name)}" placeholder="分支名"${x}/><select data-br-field="role" data-br-idx="${v}"${x}>${nt([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${v}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${v}"${x}>${hn(h,p.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${v}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${x}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${v}"${p.startsNewRound?" checked":""}${x}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(M==="publish")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${at("发布模式","wfPublishMode",nt([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],P),m)}<div class="wf-insp-row">${pt("目标分支","wfStepTargetBranch",c.targetBranch||"",m,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${pt("远端分支","wfStepRemoteBranch",c.remoteBranch||"",m,{cls:"mono"})}</div></div>`;else if(M==="deliver")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${at("交付模式","wfDeliverMode",nt([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],L),m)}<div class="wf-insp-row">${pt("目标分支","wfStepTargetBranch",c.targetBranch||"",m,{cls:"mono",ph:"默认主干"})}${pt("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",m,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${x}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${x}>${s(c.summaryTemplate||"")}</textarea></label></div>`;else if(M==="subflow"){let l=[["","— 选择子流程 —"],...F.map(v=>[v.canonicalRef,`${v.name||v.bareId} (${v.canonicalRef})`])];c.uses&&!F.some(v=>v.canonicalRef===c.uses||v.bareId===c.uses)&&l.push([c.uses,c.uses]);let p=Object.entries(c.exits||{});Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${at("引用子流程 (uses)","wfStepUses",nt(l,c.uses||""),m)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([v,R])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(v)}" value="${s(v)}" style="max-width:96px;"${x}/><select data-sf-exit="${s(v)}"${x}>${hn(h,R,c.id)}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(v)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let w=M!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${at("检查点 (checkpoint)","wfStepCheckpoint",nt([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],Pt(c.checkpoint)),m)}${pt("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",m,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+pt("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",m,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",A="";if(M==="agent"||M==="parallel"?A=at("下一步 (next)","",hn(h,c.next,c.id),m,'data-edge-field="next"'):M==="approval"?A=`<div class="wf-insp-row">${at("批准 (onApprove)","",hn(h,c.onApprove,c.id),m,'data-edge-field="onApprove"')}${at("驳回 (onReject)","",hn(h,c.onReject,c.id),m,'data-edge-field="onReject"')}</div>`:M==="verify"||M==="publish"?A=`<div class="wf-insp-row">${at("通过 (onPass)","",hn(h,c.onPass,c.id),m,'data-edge-field="onPass"')}${at("失败 (onFail)","",hn(h,c.onFail,c.id),m,'data-edge-field="onFail"')}</div>`:M==="deliver"&&(A=at("合入失败 (onMergeFail)","",hn(h,c.onMergeFail,c.id),m,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(c.title||c.id)}</strong><span class="tag">${s(M)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${m?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${j}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${pt("步骤 ID（级联重命名）","wfStepId",c.id,m,{cls:"mono"})}${at("类型","wfStepKind",nt(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(l=>[l,l]),M),m)}</div><div class="wf-insp-row">${pt("显示标题","wfStepTitle",c.title||"",m,{ph:"步骤标题"})}${pt("条件跳过 (when)","wfStepWhen",c.when||"",m,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+Z+w+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${A}<div class="wf-insp-row" style="margin-top:4px;">${pt("最大循环","wfStepMaxIter",c.maxIterations??"",m,{type:"number",min:1,max:50,ph:"无限制"})}${at("超限逃逸","",hn(h,c.onMaxIterations,c.id),m,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(l=>{l.onclick=()=>{let p=$[Number(l.dataset.danglingConnect)];p?.suggestedTarget&&d.onResolveDangling(c.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(l=>{l.onclick=()=>d.onDismissDangling(c.id,Number(l.dataset.danglingDismiss))}),M==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||h.defaults?.adapter||"",c.model||"",d,l=>{d.onMutate(p=>{let v=p.steps.find(R=>R.id===c.id);v&&(v.model=l)})}),m)return;let E=l=>{d.onMutate(p=>{let v=p.steps.find(R=>R.id===c.id);v&&l(v)})},q=e.querySelector("#wfStepId");q&&(q.onchange=()=>{let l=q.value.trim();if(!(!l||l===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(l)){T("步骤 ID 仅支持字母、数字、下划线和短横线"),q.value=c.id;return}if(h.steps.some(p=>p.id===l)){T(`步骤 ID '${l}' 已存在`),q.value=c.id;return}d.onMutate(p=>{let v=tr(p,c.id,l);p.entry=v.entry,p.budgets=v.budgets,p.steps=v.steps}),d.onSelectSteps([l])}});let C=(l,p)=>{let v=e.querySelector(`#${l}`);v&&(v.onchange=()=>E(R=>p(R,v.value)))};C("wfStepKind",(l,p)=>{l.kind=p,l.mode=void 0,l.verifyMode=void 0,l.deliverMode=void 0,l.publishMode=void 0,p==="verify"?l.mode="test_queue":p==="deliver"?l.mode="auto":p==="publish"?l.mode="push_branch":p==="parallel"&&(l.joinMode=l.joinMode||"all",(!l.parallelBranches||l.parallelBranches.length===0)&&(l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),C("wfStepTitle",(l,p)=>{l.title=p.trim()||void 0}),C("wfStepWhen",(l,p)=>{l.when=p.trim()||void 0}),C("wfStepAdapter",(l,p)=>{l.adapter=p||void 0}),C("wfStepWorkspace",(l,p)=>{l.workspace=p||void 0}),C("wfStepSession",(l,p)=>{l.session=p||void 0}),C("wfStepPrompt",(l,p)=>{l.prompt=p||void 0}),C("wfStepEvidence",(l,p)=>{l.evidenceKind=p||void 0}),C("wfStepBridge",(l,p)=>{l.governanceBridge=p||void 0}),C("wfStepCheckpoint",(l,p)=>{l.checkpoint=p||void 0}),C("wfStepCheckpointLabel",(l,p)=>{l.checkpointLabel=p.trim()||void 0}),C("wfStepIncludeDiff",(l,p)=>{l.includeDiff=p||void 0}),C("wfStepDiffMaxBytes",(l,p)=>{let v=p.trim()===""?void 0:Number(p);l.diffMaxBytes=v!==void 0&&Number.isFinite(v)&&v>=1024?Math.floor(v):void 0}),C("wfStepResourceLock",(l,p)=>{l.resourceLock=p.trim()||void 0}),C("wfParallelJoinMode",(l,p)=>{l.joinMode=p||"all"}),C("wfStepArtifacts",(l,p)=>{l.artifactPaths=p.split(",").map(v=>v.trim()).filter(Boolean)}),C("wfVerifyMode",(l,p)=>{l.mode=p,l.verifyMode=void 0}),C("wfStepVerifyPreset",(l,p)=>{l.verifyPreset=p||void 0}),C("wfStepFilter",(l,p)=>{l.filter=p.trim()||void 0}),C("wfStepCheckPreset",(l,p)=>{l.checkPreset=p||void 0}),C("wfVerifyMatch",(l,p)=>{l.match=p}),C("wfStepCommand",(l,p)=>{l.command=p.trim()||void 0}),C("wfStepWorkDir",(l,p)=>{l.workingDirectory=p.trim()||void 0}),C("wfStepTimeout",(l,p)=>{l.timeoutSeconds=Number(p)||void 0}),C("wfPublishMode",(l,p)=>{l.mode=p,l.publishMode=void 0}),C("wfDeliverMode",(l,p)=>{l.mode=p,l.deliverMode=void 0}),C("wfStepTargetBranch",(l,p)=>{l.targetBranch=p.trim()||void 0}),C("wfStepRemoteBranch",(l,p)=>{l.remoteBranch=p.trim()||void 0}),C("wfStepWalkthrough",(l,p)=>{l.walkthroughPath=p.trim()||void 0}),C("wfStepSummaryTpl",(l,p)=>{l.summaryTemplate=p||void 0}),C("wfStepUses",(l,p)=>{l.uses=p||void 0}),C("wfStepMaxIter",(l,p)=>{let v=Number(p);l.maxIterations=Number.isFinite(v)&&v>=1?v:void 0}),C("wfExitMatch",(l,p)=>{l.exitConditions={...l.exitConditions||{},match:p}}),C("wfExitMaxRej",(l,p)=>{l.exitConditions={...l.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",l=>E(p=>{p.requireNoteOnReject=l.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",l=>E(p=>{p.pushBranch=l.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(l=>{l.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),v=l.dataset.insertVar||"";if(!p||!v)return;let R=p.selectionStart??p.value.length,H=p.selectionEnd??p.value.length;p.value=p.value.slice(0,R)+v+p.value.slice(H),p.focus(),p.setSelectionRange(R+v.length,R+v.length),E(y=>{y.prompt=p.value})}});let U=l=>{let p=l.trim();p&&E(v=>{let R=[...v.skills||[]];!R.includes(p)&&R.length<8&&R.push(p),v.skills=R})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",l=>{U(l.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let l=e.querySelector('[data-add-custom-skill-input="step"]');l?.value.trim()&&U(l.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(l=>{l.onclick=()=>E(p=>{p.skills=(p.skills||[]).filter(v=>v!==l.dataset.rmSkill)})}),M==="agent"&&i("wfStep",l=>l.steps.find(p=>p.id===c.id)?.knowledge,(l,p)=>{let v=l.steps.find(R=>R.id===c.id);v&&(v.knowledge=p)},d),M==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>E(l=>{let p=[...l.parallelBranches||[]];if(p.length>=6)return;let v=p.length+1;for(;p.some(R=>R.id===`branch_${v}`);)v++;p.push({id:`branch_${v}`,title:`并行分支 ${v}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),l.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(l=>{l.onclick=p=>{p.preventDefault(),p.stopPropagation();let v=Number(l.dataset.pbRm);E(R=>{R.parallelBranches=(R.parallelBranches||[]).filter((H,y)=>y!==v)})}}),e.querySelectorAll("[data-pb-field]").forEach(l=>{l.onchange=()=>{let p=Number(l.dataset.pbIdx),v=l.dataset.pbField,R=l.value;E(H=>{let y=[...H.parallelBranches||[]],D=y[p];if(D){if(v==="id"){let B=R.trim();if(!B||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(B)){T("分支 ID 仅支持字母、数字、下划线和短横线"),l.value=D.id;return}if(y.some((V,ee)=>ee!==p&&V.id===B)){T(`并行分支 ID '${B}' 已存在`),l.value=D.id;return}D.id=B}else if(v==="diffMaxBytes"){let B=R.trim()===""?void 0:Number(R);D.diffMaxBytes=B!==void 0&&Number.isFinite(B)&&B>=1024?Math.floor(B):void 0}else v==="skills"?D.skills=R.split(",").map(B=>B.trim()).filter(Boolean).slice(0,8):v==="outputs"?D.outputs=R.split(",").map(B=>B.trim()).filter(Boolean).map(B=>({path:B,required:!0})):v==="prompt"?D.prompt=R||void 0:D[v]=R.trim()||void 0;H.parallelBranches=y}})}}),(c.parallelBranches||[]).forEach((l,p)=>{a(e,`pb_exit_${p}`,v=>v.steps.find(R=>R.id===c.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(v,R)=>{let H=v.steps.find(y=>y.id===c.id)?.parallelBranches?.[p];H&&(H.exitConditions=R.length>0?{...H.exitConditions||{},checks:R}:void 0)},d)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>E(l=>{l.outputs=[...l.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(l=>{l.onchange=()=>E(p=>{p.outputs?.[Number(l.dataset.outPath)]&&(p.outputs[Number(l.dataset.outPath)].path=l.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(l=>{l.onchange=()=>E(p=>{p.outputs?.[Number(l.dataset.outReq)]&&(p.outputs[Number(l.dataset.outReq)].required=l.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(l=>{l.onclick=()=>E(p=>{p.outputs=(p.outputs||[]).filter((v,R)=>R!==Number(l.dataset.outRm))})}),a(e,"exit",l=>l.steps.find(p=>p.id===c.id)?.exitConditions?.checks||[],(l,p)=>{let v=l.steps.find(R=>R.id===c.id);v&&(v.exitConditions=p.length>0?{...v.exitConditions||{},checks:p}:void 0)},d),a(e,"verify",l=>{let p=l.steps.find(v=>v.id===c.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(l,p)=>{let v=l.steps.find(R=>R.id===c.id);v&&(v.checks=p,v.check=void 0)},d),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>E(l=>{l.branches=[...l.branches||[],{name:`branch_${(l.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(l=>{l.onclick=()=>E(p=>{p.branches=(p.branches||[]).filter((v,R)=>R!==Number(l.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(l=>{l.onchange=()=>E(p=>{let v=p.branches?.[Number(l.dataset.brIdx)];if(!v)return;let R=l.dataset.brField;R==="countsTowardLoop"?v.countsTowardLoop=l.checked:R==="startsNewRound"?v.startsNewRound=l.checked||void 0:R==="name"?v.name=l.value.trim():R==="role"?v.role=l.value:R==="target"&&(v.target=l.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>E(l=>{l.exits={...l.exits||{}};let p=Object.keys(l.exits).length+1,v=p===1?"done":`exit_${p}`;for(;l.exits[v]!==void 0;)p++,v=`exit_${p}`;l.exits[v]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(l=>{l.onchange=()=>{let p=l.dataset.sfExitRename,v=l.value.trim();if(!v||v===p){l.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(v)){T("出口名仅支持字母、数字、下划线和短横线"),l.value=p;return}if(c.exits&&c.exits[v]!==void 0){T(`出口 '${v}' 已存在`),l.value=p;return}E(R=>{if(!R.exits||R.exits[p]===void 0)return;let H={};for(let[y,D]of Object.entries(R.exits))H[y===p?v:y]=D;R.exits=H})}}),e.querySelectorAll("[data-sf-exit]").forEach(l=>{l.onchange=()=>E(p=>{p.exits={...p.exits||{},[l.dataset.sfExit]:l.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(l=>{l.onclick=()=>E(p=>{p.exits&&delete p.exits[l.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(l=>{l.onchange=()=>E(p=>{p[l.dataset.edgeField]=l.value||void 0})})},f=d=>{let{def:c,selectedStepIds:h,readOnly:m,skills:g}=d,I=new Set(h),F=(c.steps||[]).filter(M=>I.has(M.id)),x=F.filter(M=>Jt(M.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${F.length} 个节点</strong>${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${F.map(M=>`<span class="tag mono">${s(M.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${F.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${m?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!m&&x>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${x} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${g.map(M=>`<option value="${s(M.canonicalRef)}">[${s(M.layer)}] ${s(M.name||M.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>d.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(M=>{M.onclick=()=>{let $=M.dataset.batchTier||void 0;d.onMutate(S=>{for(let N of S.steps)I.has(N.id)&&Jt(N.kind)==="agent"&&(N.model=$)}),T(`已批量设置 ${x} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",M=>{let $=M.target.value;$&&(d.onMutate(S=>{for(let N of S.steps)if(I.has(N.id)&&Jt(N.kind)==="agent"){let z=[...N.skills||[]];!z.includes($)&&z.length<8&&z.push($),N.skills=z}}),T(`已向 ${x} 个节点追加 Skill`))})};return{render(d){if(n(),d.selectedStepIds.length>1)f(d);else if(d.selectedStepIds.length===1){let c=(d.def.steps||[]).find(h=>h.id===d.selectedStepIds[0]);c?u(d,c):o(d)}else o(d)},destroy(){n()}}}var Ql=50;function cs(e){return JSON.parse(JSON.stringify(e))}function Yl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function ir(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function rr(e,t={}){let n=null,a=null,r=[],i=!1,o=[],u=null,f=!1,d="",c="",h="",m=!0,g=null,I="Global",F=!1,x="",M=null,$=null,S=null,N="",z="global",b=!1,L=!1,P=!1,W=!1,j=!1,X=!1,Z="",w=null,A=[],E=!1,q=!1,C="canvas",U="author",l="TD",p="pan",v=null,R=[],H=null,y={},D=[],B=[],V=!1,ee=!1,O=null,Q=null,ae,K=0,le=null,we=null,ge=()=>!!(n&&n.querySelector(".wf-studio")),ne=()=>{window.clearTimeout(ae),ae=void 0,K++},pe=J=>J?JSON.stringify({repoId:J.activeRepositoryId||"",defaultAdapter:J.config?.defaultAdapter||"",defaultModel:J.config?.defaultModel||"",verifyPresets:J.config?.verifyPresets||[],tiers:J.userConfig?.modelTiers||null,adapters:(J.adapters||[]).map(se=>`${se.name}:${se.isAvailable}:${se.statusSummary||""}`)}):"",G=()=>{S&&(D.push({def:cs(S),selectedStepIds:[...R],danglingByStep:cs(y)}),D.length>Ql&&D.shift(),B=[])},ie=async(J=!1)=>{if(!S)return!1;window.clearTimeout(ae),ae=void 0;let se=async()=>{if(!S)return!1;let te=++K;try{let Y=await e.serializeWorkflow({definition:S,workflowId:S.id||"custom-flow",scope:z});return te!==K?!1:(N=Y.yamlContent||N,W=!1,w=Y.preview||null,A=Y.diagnostics||[],E=!!Y.hasCommandVerify,q=!!Y.sessionLocalCompatible,Ge(),Xt(),!0)}catch(Y){return te!==K||(A=[{code:"SERIALIZE_ERROR",message:Y.message}],ht()),!1}};return J?await se():(ae=window.setTimeout(()=>{se()},220),!0)},oe=async()=>{let J=++K;try{let se=await e.parseWorkflow({yamlContent:N,workflowId:S?.id||void 0,scope:z});return J!==K?!1:(se.definition&&(S=se.definition),b=!!se.hasComments,w=se.preview||null,A=se.diagnostics||[],E=!!se.hasCommandVerify,q=!!se.sessionLocalCompatible,Ge(),mt(),se.valid)}catch(se){return A=[{code:"PARSE_ERROR",message:se.message}],ht(),!1}},ce=async(J,se,te={})=>{if(!S)return!1;if(F)return T("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(b&&!L&&!te.skipCommentPrompt){if(!await Ye(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;L=!0}return G(),J(S),te.nextSelection&&(R=te.nextSelection),te.nextDangling&&(y=te.nextDangling),P=!0,W=!0,dt(),mt(),ie(!1),!0},me=J=>{if(!S||F)return;let se=J==="undo"?D:B,te=J==="undo"?B:D,Y=se.pop();Y&&(te.push({def:cs(S),selectedStepIds:[...R],danglingByStep:cs(y)}),S=Y.def,R=Y.selectedStepIds,y=Y.danglingByStep,H=null,P=!0,W=!0,dt(),mt(),ie(!1))},Se=async()=>{if(!f){f=!0;try{let[J,se]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);J?.skills&&(o=J.skills),se&&(u=se),ge()&&St()}catch{}}},xe=async J=>{try{let se=await e.listWorkflows({includeShadowed:!0});if(r=se.workflows||[],i=!!se.hasRepoLibrary,!i&&z==="repo"&&(z="global"),g&&!j){let Y=r.find(ve=>ve.canonicalRef===g);Y&&x&&Y.sourceSha256&&Y.sourceSha256!==x&&Y.sourceSha256!==$&&(M=Y.sourceSha256)}ge()&&(je(),Xe());let te=J||(S?null:g||r[0]?.canonicalRef||null);te&&te!==g?await Ie(te,!0):te&&!S&&await Ie(te,!0)}catch(se){if(ge()){let te=n.querySelector("#wfStudioList");te&&(te.innerHTML=`<div class="banner banner-err">${s(se.message)}</div>`)}}},Ie=async(J,se=!1)=>{if(!(!se&&P&&!await Ye("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){ne();try{let te=await e.getWorkflow(J);g=te.canonicalRef,I=te.layer,F=!!te.isReadOnly,x=te.sourceSha256||"",M=null,$=null,N=te.yamlContent||"",S=te.definition?cs(te.definition):null,b=!!te.hasComments,L=!1,z=te.layer==="Repo"&&i?"repo":"global",P=!1,W=!1,j=!1,X=!1,w=te.preview||null,A=te.diagnostics||[],E=!!te.hasCommandVerify,q=typeof te.sessionLocalCompatible=="boolean"?te.sessionLocalCompatible:!!(te.valid&&!te.hasCommandVerify),R=[],H=null,y={},D=[],B=[],v=null,V=!1,ee=!1,S||(C="yaml"),t.onSelectedRefChange?.(g),ge()&&ke(!0)}catch(te){T(`加载工作流失败：${te.message}`)}}},he=async J=>{if(P&&!await Ye("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;ne();let se=Yl(J);g=null,I=i?"Repo":"Global",F=!1,x="",M=null,$=null,S=se,z=i?"repo":"global",b=!1,L=!1,P=!0,W=!0,j=!0,X=!1,R=[],H=null,y={},D=[],B=[],v=null,C="canvas",U="author",V=!1,t.onSelectedRefChange?.(null),ge()&&ke(!0),await ie(!0)},De=async()=>{if(!S)return!1;ne();let J=(S.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),se=J.endsWith("-custom")?`${J}-2`:`${J}-custom`;return S=cs(S),S.id=se,S.name=`${S.name||J} (自定义副本)`,g=null,F=!1,x="",M=null,z=i?"repo":"global",I=z==="repo"?"Repo":"Global",P=!0,W=!0,j=!0,U="author",D=[],B=[],t.onSelectedRefChange?.(null),ge()&&ke(!1),await ie(!0),T(`已派生自定义副本 ${se}，可自由编辑并保存`),!0},Pe=()=>{if(!S||R.length===0){T("请先在画布中选中至少 1 个节点");return}let J=to(S,R,g||S.id||"draft");J&&(Yi(J),T(`已复制 ${J.steps.length} 个节点（可跨工作流粘贴）`),ot())},Ke=async(J=!1)=>{let se=ya();if(!se){T("剪贴板为空，请先在任意工作流中复制节点");return}if(S||await he("workflow"),!S)return;if(F){if(!await Ye(`当前打开的是只读内置模板 (${g||S.id})。
是否一键派生自定义副本并将剪贴板中的 ${se.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await De()}let te=J&&R.length===1?R[0]:null,Y=Zi(S,se,{anchorStepId:te}),ve={...y};for(let[Be,Ue]of Object.entries(Y.danglingByStep))ve[Be]=[...ve[Be]||[],...Ue];await ce(Be=>{Be.entry=Y.nextDef.entry,Be.inputs=Y.nextDef.inputs,Be.steps=Y.nextDef.steps},"智能粘贴节点",{nextSelection:Y.pastedStepIds,nextDangling:ve})&&(C="canvas",U="author",ke(!1),window.requestAnimationFrame(()=>O?.centerOnNodes(Y.pastedStepIds)),T(Y.summary))},it=async()=>{if(!S||F)return;if(H){let se=H;await ce(te=>{let Y=te.steps.find(ve=>ve.id===se.from);Y&&(se.kind==="next"&&Y.next===se.to?Y.next=void 0:se.kind==="onApprove"&&Y.onApprove===se.to?Y.onApprove=void 0:se.kind==="onReject"&&Y.onReject===se.to?Y.onReject=void 0:se.kind==="onPass"&&Y.onPass===se.to?Y.onPass=void 0:se.kind==="onFail"&&Y.onFail===se.to?Y.onFail=void 0:se.kind==="onMergeFail"&&Y.onMergeFail===se.to?Y.onMergeFail=void 0:se.kind==="decisionBranch"&&Y.branches?Y.branches=Y.branches.filter(ve=>!(ve.target===se.to&&(!se.branchName||ve.name===se.branchName))):se.kind==="subflowExit"&&Y.exits&&se.exitName&&delete Y.exits[se.exitName])},"删除连线"),H=null;return}if(R.length===0)return;let J=new Set(R);await ce(se=>{se.steps=se.steps.filter(te=>!J.has(te.id));for(let te of se.steps)if(te.next&&J.has(te.next)&&(te.next=void 0),te.onApprove&&J.has(te.onApprove)&&(te.onApprove=void 0),te.onReject&&J.has(te.onReject)&&(te.onReject=void 0),te.onPass&&J.has(te.onPass)&&(te.onPass=void 0),te.onFail&&J.has(te.onFail)&&(te.onFail=void 0),te.onMergeFail&&J.has(te.onMergeFail)&&(te.onMergeFail=void 0),te.onMaxIterations&&J.has(te.onMaxIterations)&&(te.onMaxIterations=void 0),te.branches&&(te.branches=te.branches.map(Y=>J.has(Y.target)?{...Y,target:""}:Y)),te.exits)for(let Y of Object.keys(te.exits))J.has(te.exits[Y])&&delete te.exits[Y];J.has(se.entry)&&(se.entry=se.steps[0]?.id||""),se.budgets?.onBudgetExceeded&&J.has(se.budgets.onBudgetExceeded)&&(se.budgets={...se.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let se of J)delete y[se]},Re=async J=>{if(S||await he("workflow"),!S)return;if(F){if(!await Ye("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await De()}let se=new Set(S.steps.map(st=>st.id)),te=1,Y=`${J}_${te}`;for(;se.has(Y);)te++,Y=`${J}_${te}`;let Le={id:Y,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[J]||J,kind:J};J==="agent"?(Le.workspace="isolated",Le.session="fresh",Le.prompt="请完成本步骤任务并汇报结果。"):J==="parallel"?(Le.joinMode="all",Le.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):J==="verify"?(Le.mode="test_queue",Le.verifyPreset="default"):J==="publish"?Le.mode="push_branch":J==="deliver"?Le.mode="auto":J==="decision"?Le.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:J==="subflow"&&(Le.uses=r.find(st=>st.kind==="Subflow")?.canonicalRef||"",Le.exits={done:""});let Be=R.length===1?R[0]:null;await ce(st=>{if(st.steps.push(Le),st.entry||(st.entry=Y),Be){let $e=st.steps.find(ze=>ze.id===Be);if($e){let ze=Jt($e.kind);(ze==="agent"||ze==="parallel")&&!$e.next?$e.next=Y:ze==="approval"&&!$e.onApprove?$e.onApprove=Y:(ze==="verify"||ze==="publish")&&!$e.onPass&&($e.onPass=Y)}}},`添加节点 ${Y}`,{nextSelection:[Y]})&&(C="canvas",U="author",ke(!1),window.requestAnimationFrame(()=>O?.centerOnNodes([Y])))},Ut=async()=>{if(!S||R.length===0)return;let J=`${(S.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,se=er(S,R,J,`${S.name||"子流程"} · 提取`);se&&(P&&!await Ye("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(g=null,F=!1,x="",M=null,S=se,z=i?"repo":"global",I=z==="repo"?"Repo":"Global",ne(),P=!0,W=!0,j=!0,R=[],y={},D=[],B=[],C="canvas",U="author",t.onSelectedRefChange?.(null),ke(!0),await ie(!0),T(`已从选中节点提取子流程 ${se.id}，请确认 exits 后保存`)))},Fe=async(J=!1)=>{if(C==="yaml")await oe();else if(S){let Y=n?.querySelector("#wfStudioInspector"),ve=document.activeElement;if(Y&&ve&&Y.contains(ve)&&(ve.blur(),await Promise.resolve()),(W||!N.trim())&&!await ie(!0)){T("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let se=(S?.id||"").trim();if(!se){T("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(z==="repo"&&!i){T("当前无活跃仓库，请保存至全局库 (Global)"),z="global";return}if(E&&e.mode==="mcp"){T("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(E&&!X){T("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let te=!J&&!j&&g===`${z}:${se}`&&x?x:void 0;try{let Y=await e.saveWorkflow({workflowId:se,yamlContent:N,scope:z,trustCommandVerify:e.mode==="web"&&E&&X,expectedSourceSha256:te});Jn(),x=Y.sourceSha256||"",g=Y.canonicalRef,I=Y.layer,F=!1,P=!1,W=!1,j=!1,M=null,$=null,T(`已保存工作流：${Y.canonicalRef}`),t.onSelectedRefChange?.(g),await xe(Y.canonicalRef),await t.onLibraryChanged?.(),dt(),Xe()}catch(Y){let ve=Y;ve.status===409||ve.code==="WORKFLOW_CONFLICT"||ve.message.includes("WORKFLOW_CONFLICT")?(M=ve.actualSourceSha256||"updated",Xe(),T("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):T(`保存失败：${ve.message}`)}},Oe=async()=>{if(!g||F||j)return;let J=I==="Repo"?"repo":"global";if(await Ye(`确定删除工作流 ${g} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){ne();try{await e.deleteWorkflow(g,J),Jn(),T(`已删除工作流：${g}`),g=null,S=null,P=!1,W=!1,await xe(),await t.onLibraryChanged?.()}catch(te){T(`删除失败：${te.message}`)}}},je=()=>{if(!n)return;let J=n.querySelector("#wfStudioList");if(!J)return;let se=d.trim().toLowerCase(),te=r.filter(Y=>!m&&Y.shadowedBy||c&&Y.layer!==c||h&&Y.kind!==h?!1:se?`${Y.canonicalRef} ${Y.bareId} ${Y.name} ${Y.description}`.toLowerCase().includes(se):!0);if(te.length===0){J.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}J.innerHTML=te.map(Y=>`
        <button type="button" class="wf-lib-item ${g===Y.canonicalRef&&!j?"is-selected":""}" data-studio-ref="${s(Y.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(Y.name||Y.bareId)}</strong>
            ${ir(Y.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(Y.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${Y.kind==="Subflow"?"子流程":"主流程"}</span>
            ${Y.isReadOnly?'<span class="tag">只读</span>':""}
            ${Y.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${Y.shadowedBy?`<span class="tag tag-warn">被 ${s(Y.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),J.querySelectorAll("[data-studio-ref]").forEach(Y=>{Y.onclick=()=>{let ve=Y.dataset.studioRef;ve&&Ie(ve)}})},ot=()=>{if(!n)return;let J=n.querySelector("#wfClipboardTray");if(!J)return;let se=ya();if(!se){J.classList.add("hidden"),J.innerHTML="";return}let te=R.length===1;J.classList.remove("hidden"),J.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${se.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(se.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${te?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(R[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,J.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{Ke(!1)}),J.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{Ke(!0)}),J.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Qi()})},Xe=()=>{if(!n)return;let J=n.querySelector("#wfDiskConflictBanner");if(J){if(!M){J.classList.add("hidden"),J.innerHTML="";return}J.classList.remove("hidden"),J.innerHTML=`
      <span>⚠ 磁盘版本已更新${P?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${P?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,J.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{g&&Ie(g,!0)}),J.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{Fe(!0)}),J.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=M,M=null,Xe()})}},ht=()=>{if(!n)return;let J=n.querySelector("#wfStudioDiagBar");if(!J)return;if(A.length===0){J.classList.add("hidden"),J.innerHTML="";return}let se=A.filter(te=>!te.isWarning).length;J.classList.remove("hidden"),J.innerHTML=`
      <div class="wf-diag-chips">
        ${A.slice(0,6).map(te=>`
          <button type="button" class="wf-diag-chip ${te.isWarning?"is-warn":"is-err"}" data-diag-step="${s(te.stepId||"")}" title="${s(te.message)}">
            ${te.isWarning?"⚠":"✕"} [${s(te.code)}] ${te.stepId?`${s(te.stepId)}: `:""}${s(te.message)}
          </button>
        `).join("")}
        ${A.length>6?`<span class="text-muted" style="font-size:11px;">+${A.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${se>0?`${se} 错误`:"仅警告"}</span>
    `,J.querySelectorAll("[data-diag-step]").forEach(te=>{te.onclick=()=>{let Y=te.dataset.diagStep?.split("/")[0];!Y||!S||S.steps.some(ve=>ve.id===Y)&&(R=[Y],C="canvas",ke(!1),O?.centerOnNodes([Y]))}})},dt=()=>{if(!n)return;let J=n.querySelector("#wfStudioTitle"),se=n.querySelector("#wfStudioMeta");J&&(J.innerHTML=`
        <span>${s(S?.name||S?.id||"未选择工作流")}</span>
        ${P?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${ir(I)}
        ${F?'<span class="tag">只读</span>':""}
      `),se&&(se.textContent=g||(S?`${z}:${S.id} (草稿)`:""));let te=n.querySelector("#wfUndoBtn"),Y=n.querySelector("#wfRedoBtn");te&&(te.disabled=F||D.length===0),Y&&(Y.disabled=F||B.length===0);let ve=n.querySelector("#wfSaveBtn"),Le=n.querySelector("#wfForkBtn"),Be=n.querySelector("#wfDeleteBtn"),Ue=n.querySelector("#wfRunLocalBtn"),st=n.querySelector("#wfSaveScopeSel");if(ve&&(ve.classList.toggle("hidden",F),ve.disabled=E&&e.mode==="mcp"),Le&&Le.classList.toggle("hidden",!F),Be&&Be.classList.toggle("hidden",F||j||!g),Ue){let vt=!!(g&&!P&&q&&(S?.kind||"workflow").toLowerCase()!=="subflow");Ue.classList.toggle("hidden",!vt)}if(st){st.classList.toggle("hidden",F);let vt=st.querySelector('option[value="repo"]');vt&&(vt.disabled=!i),st.value=z}let $e=n.querySelector("#wfTrustBar");if($e){$e.classList.toggle("hidden",!E||F);let vt=$e.querySelector("#wfStudioTrustCommandVerify"),lt=$e.querySelector("#wfStudioTrustHint");vt&&(vt.disabled=e.mode==="mcp",vt.checked=X),lt&&(lt.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(vt=>{vt.classList.toggle("active",vt.dataset.studioPane===C)}),n.querySelectorAll("[data-graph-mode]").forEach(vt=>{vt.classList.toggle("active",vt.dataset.graphMode===U)});let ze=n.querySelector("#wfDirToggleBtn");ze&&(ze.textContent=l==="TD"?"方向: 纵向":"方向: 横向");let rt=n.querySelector("#wfToolToggleBtn");rt&&(rt.textContent=p==="pan"?"抓手":"框选"),ot()},Ge=()=>{if(!n)return;let J=n.querySelector("#wfStudioYamlEditor");J&&(J.readOnly=F,document.activeElement!==J&&(J.value=N));let se=n.querySelector("#wfStudioMermaidPre");se&&(se.textContent=w?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),ht(),dt()},St=()=>{if(!Q||!S)return;let J=r.filter(se=>se.kind==="Subflow");Q.render({transport:e,boardState:a,def:S,selectedStepIds:R,readOnly:F,skills:o,schema:u,subflows:J,danglingByStep:y,onMutate:(se,te)=>{ce(se,te)},onSelectSteps:se=>{R=se,mt()},onResolveDangling:(se,te,Y)=>{ce(ve=>{let Le=ve.steps.find(Be=>Be.id===se);if(Le)if(te.edgeKind==="next")Le.next=Y;else if(te.edgeKind==="onApprove")Le.onApprove=Y;else if(te.edgeKind==="onReject")Le.onReject=Y;else if(te.edgeKind==="onPass")Le.onPass=Y;else if(te.edgeKind==="onFail")Le.onFail=Y;else if(te.edgeKind==="onMergeFail")Le.onMergeFail=Y;else if(te.edgeKind==="onMaxIterations")Le.onMaxIterations=Y;else if(te.edgeKind==="decisionBranch"&&Le.branches){let Be=Le.branches.find(Ue=>Ue.name===te.branchName);Be&&(Be.target=Y)}else te.edgeKind==="subflowExit"&&te.exitName&&(Le.exits={...Le.exits||{},[te.exitName]:Y})},"重连悬空边"),y[se]=(y[se]||[]).filter(ve=>ve!==te),y[se].length===0&&delete y[se]},onDismissDangling:(se,te)=>{y[se]=(y[se]||[]).filter((Y,ve)=>ve!==te),y[se].length===0&&delete y[se],mt()},onCopySelection:Pe,onDeleteSelection:()=>{it()},onSaveAsSubflow:()=>{Ut()},onForkWorkflow:()=>{De()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{ee=!1,bt()}})},Xt=(J=!1)=>{if(n){if(O&&(S||w)){let se=U==="flattened"&&w?Hn(w,S,A):S?Ro(S,A,y):Hn(w,null,A);O.render(se,{direction:l,readOnly:F||U==="flattened",selectedStepIds:R,selectedEdgeId:H?.id||null,fitIfFirst:J})}ot()}},mt=(J=!1)=>{n&&(Xt(J),St())},bt=()=>{if(!n)return;let J=n.querySelector(".wf-studio");J&&(J.classList.toggle("is-lib-open",V),J.classList.toggle("is-sheet-open",ee))},ke=(J=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",C!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",C!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",C!=="mermaid"),je(),dt(),Xe(),Ge(),mt(J),bt())},fe=()=>`
    <div class="wf-studio" data-wf-studio="true">
      <aside class="wf-studio-sidebar">
        <div class="wf-studio-side-head">
          <strong>工作流库</strong>
          <div class="action-bar" style="gap:4px;">
            <button type="button" id="wfNewFlowBtn" class="btn btn-primary btn-xs">+ 新建</button>
            <button type="button" id="wfNewSubflowBtn" class="btn btn-xs" title="新建可复用子流程">+ 子流程</button>
            <button type="button" id="wfRefreshLibBtn" class="btn btn-ghost btn-xs" title="刷新目录">↻</button>
            <button type="button" id="wfCloseLibDrawerBtn" class="btn btn-ghost btn-xs wf-only-tablet" title="关闭抽屉">✕</button>
          </div>
        </div>
        <div class="wf-lib-filters">
          <input id="wfStudioSearch" type="text" value="${s(d)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${c==="Repo"?"selected":""}>仓库 (Repo)</option>
              <option value="Global" ${c==="Global"?"selected":""}>全局 (Global)</option>
              <option value="Builtin" ${c==="Builtin"?"selected":""}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${h==="Workflow"?"selected":""}>主流程</option>
              <option value="Subflow" ${h==="Subflow"?"selected":""}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${m?"checked":""} />
            <span>显示被遮蔽模板</span>
          </label>
        </div>
        <div id="wfStudioList" class="wf-lib-list wf-studio-list"></div>
      </aside>
      <div class="wf-studio-lib-backdrop" id="wfLibBackdrop"></div>

      <section class="wf-studio-main">
        <header class="wf-studio-toolbar">
          <div class="wf-toolbar-row">
            <div class="wf-toolbar-left">
              <button type="button" id="wfToggleLibBtn" class="btn btn-xs wf-only-tablet" title="展开工作流列表">☰ 流程库</button>
              <div class="wf-title-block">
                <div id="wfStudioTitle" class="wf-studio-title">加载中…</div>
                <div id="wfStudioMeta" class="wf-studio-meta mono"></div>
              </div>
            </div>
            <div class="wf-toolbar-actions">
              <select id="wfSaveScopeSel" class="wf-scope-sel" title="保存目标库">
                <option value="global">全局库</option>
                <option value="repo">仓库库</option>
              </select>
              <button type="button" id="wfForkBtn" class="btn btn-primary btn-xs hidden">派生副本</button>
              <button type="button" id="wfSaveBtn" class="btn btn-primary btn-xs">保存</button>
              <button type="button" id="wfRunLocalBtn" class="btn btn-xs hidden" title="启动轻量 session_local 运行">▶ 试运行</button>
              <button type="button" id="wfDeleteBtn" class="btn btn-danger btn-xs hidden">删除</button>
              <button type="button" id="wfToggleSheetBtn" class="btn btn-xs wf-only-narrow">属性</button>
            </div>
          </div>

          <div class="wf-toolbar-row wf-toolbar-sub">
            <div class="wf-toolbar-group">
              <div class="view-switch">
                <button type="button" class="view-btn active" data-studio-pane="canvas">画布</button>
                <button type="button" class="view-btn" data-studio-pane="yaml">YAML</button>
                <button type="button" class="view-btn" data-studio-pane="mermaid">Mermaid</button>
              </div>
              <div class="view-switch" title="作者视图可编辑子流程单卡；展平视图展示编译后的子流程虚线框">
                <button type="button" class="view-btn active" data-graph-mode="author">作者</button>
                <button type="button" class="view-btn" data-graph-mode="flattened">展平</button>
              </div>
              <button type="button" id="wfDirToggleBtn" class="btn btn-xs">方向: 纵向</button>
              <button type="button" id="wfToolToggleBtn" class="btn btn-xs" title="切换画布拖动抓手与框选多选工具">抓手</button>
              <button type="button" id="wfFitBtn" class="btn btn-xs" title="适配视图 (0)">适配</button>
              <button type="button" id="wfZoomInBtn" class="btn btn-xs">+</button>
              <button type="button" id="wfZoomOutBtn" class="btn btn-xs">−</button>
            </div>
            <div class="wf-toolbar-group">
              <select id="wfAddStepSel" class="wf-add-step-sel" title="向画布新增步骤节点">
                <option value="">+ 添加节点…</option>
                <option value="agent">🤖 Agent 步骤</option>
                <option value="parallel">⑂ Parallel 并行只读扇出</option>
                <option value="approval">🛡 Approval 审批</option>
                <option value="verify">✓ Verify 验证</option>
                <option value="decision">❖ Decision 决策</option>
                <option value="publish">↗ Publish 阶段推分支</option>
                <option value="deliver">🚀 Deliver 终态交付</option>
                <option value="subflow">⧉ Subflow 子流程</option>
              </select>
              <button type="button" id="wfUndoBtn" class="btn btn-xs" title="撤销 (Ctrl+Z)">↶</button>
              <button type="button" id="wfRedoBtn" class="btn btn-xs" title="重做 (Ctrl+Shift+Z)">↷</button>
            </div>
          </div>

          <div id="wfClipboardTray" class="wf-clipboard-tray hidden"></div>
          <div id="wfDiskConflictBanner" class="banner banner-warn wf-disk-banner hidden"></div>
          <div id="wfTrustBar" class="banner banner-warn wf-trust-bar hidden">
            <label class="checkbox-inline" style="font-size:11.5px;color:var(--text);">
              <input id="wfStudioTrustCommandVerify" type="checkbox" />
              <span><strong>人工授信 verify(command)</strong></span>
            </label>
            <span id="wfStudioTrustHint" class="text-muted" style="font-size:11px;"></span>
          </div>
          <div id="wfStudioDiagBar" class="wf-diag-bar hidden"></div>
        </header>

        <div class="wf-studio-stage-wrap">
          <div id="wfPaneCanvas" class="wf-pane-fill"></div>
          <div id="wfPaneYaml" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">规范 YAML 源码（支持保留手工 # 注释并直接保存）</span>
              <div class="action-bar" style="gap:5px;">
                <button type="button" id="wfYamlValidateBtn" class="btn btn-xs">校验并同步画布</button>
                <button type="button" id="wfYamlCopyBtn" class="btn btn-xs">复制 YAML</button>
              </div>
            </div>
            <textarea id="wfStudioYamlEditor" class="wf-studio-yaml-ta mono" spellcheck="false" placeholder="在此编写或编辑工作流 YAML..."></textarea>
          </div>
          <div id="wfPaneMermaid" class="wf-pane-fill wf-yaml-pane hidden">
            <div class="wf-yaml-head">
              <span class="text-muted" style="font-size:11.5px;">编译器生成的 Mermaid 流程图源码</span>
              <button type="button" id="wfCopyMermaidBtn" class="btn btn-xs">复制 Mermaid</button>
            </div>
            <pre id="wfStudioMermaidPre" class="wf-studio-mermaid-pre mono"></pre>
          </div>
        </div>
      </section>

      <aside class="wf-studio-inspector" id="wfStudioInspector"></aside>
    </div>
  `,Te=J=>{let se=J.querySelector("#wfPaneCanvas"),te=J.querySelector("#wfStudioInspector");O=ns(se,{mode:"studio",direction:l,readOnly:F,initialViewport:v,onSelectionChange:($e,ze)=>{R=$e,H=ze,$e.length>0&&J.clientWidth<720&&(ee=!0,bt()),St(),ot()},onConnectPort:($e,ze,rt)=>{!S||F||U==="flattened"||(ce(vt=>{let lt=vt.steps.find(xt=>xt.id===$e);if(lt){if(ze==="next")lt.next=rt;else if(ze==="onApprove")lt.onApprove=rt;else if(ze==="onReject")lt.onReject=rt;else if(ze==="onPass")lt.onPass=rt;else if(ze==="onFail")lt.onFail=rt;else if(ze==="onMergeFail")lt.onMergeFail=rt;else if(ze==="decisionBranch"){lt.branches=[...lt.branches||[]];let xt=lt.branches.find(Gt=>!Gt.target);xt?xt.target=rt:lt.branches.push({name:`to_${rt}`,target:rt,role:"pass"})}else if(ze==="subflowExit"){let xt={...lt.exits||{}},Gt=Object.entries(xt).find(([,re])=>!re||!String(re).trim()),_n=Gt?Gt[0]:"done";xt[_n]=rt,lt.exits=xt}}},`连接 ${$e} → ${rt}`),y[$e]&&(y[$e]=y[$e].filter(vt=>vt.edgeKind!==ze),y[$e].length===0&&delete y[$e]))},onDeleteEdge:$e=>{H=$e,it()},onNodeDoubleClick:$e=>{R=[$e],ee=!0,bt(),St()},onViewportChange:$e=>{v=$e}}),O.setInteractionTool(p),Q=or(te);let Y=J.querySelector("#wfStudioSearch");Y.oninput=()=>{d=Y.value,je()};let ve=J.querySelector("#wfStudioLayerFilter");ve.onchange=()=>{c=ve.value,je()};let Le=J.querySelector("#wfStudioKindFilter");Le.onchange=()=>{h=Le.value,je()};let Be=J.querySelector("#wfStudioIncludeShadowed");Be.onchange=()=>{m=Be.checked,je()},J.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{he("workflow")}),J.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{he("subflow")}),J.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Jn(),xe()}),J.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{V=!V,bt()}),J.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{V=!1,bt()}),J.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{V=!1,bt()}),J.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{ee=!ee,bt()}),J.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{Fe(!1)}),J.querySelector("#wfForkBtn")?.addEventListener("click",()=>{De()}),J.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Oe()}),J.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{g&&t.onStartSessionLocal?.(g)}),J.querySelector("#wfSaveScopeSel")?.addEventListener("change",$e=>{z=$e.target.value==="repo"&&i?"repo":"global"}),J.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",$e=>{X=$e.target.checked}),J.querySelectorAll("[data-studio-pane]").forEach($e=>{$e.onclick=()=>{let ze=$e.dataset.studioPane;if(ze===C)return;let rt=C==="yaml";C=ze,ke(!1),rt&&P&&oe()}}),J.querySelectorAll("[data-graph-mode]").forEach($e=>{$e.onclick=()=>{let ze=$e.dataset.graphMode;ze!==U&&(U=ze,ze==="flattened"&&!w&&S?ie(!0):(dt(),mt(!1)))}}),J.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{l=l==="TD"?"LR":"TD",dt(),mt(!1),window.requestAnimationFrame(()=>O?.fitToView())}),J.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{p=p==="pan"?"select":"pan",O?.setInteractionTool(p),dt()}),J.querySelector("#wfFitBtn")?.addEventListener("click",()=>O?.fitToView()),J.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>O?.zoomBy(1.18)),J.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>O?.zoomBy(1/1.18)),J.querySelector("#wfUndoBtn")?.addEventListener("click",()=>me("undo")),J.querySelector("#wfRedoBtn")?.addEventListener("click",()=>me("redo"));let Ue=J.querySelector("#wfAddStepSel");Ue.onchange=()=>{let $e=Ue.value;Ue.value="",$e&&Re($e)};let st=J.querySelector("#wfStudioYamlEditor");st.oninput=()=>{ne(),N=st.value,F||(P=!0,W=!1,dt())},J.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{oe().then($e=>{T($e?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),J.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{gt(N,"已复制工作流 YAML")}),J.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{w?.mermaid&&gt(w.mermaid,"已复制 Mermaid 源码")}),le=Gi(()=>{ge()&&ot()}),we=$e=>{if(!ge()||ms()!==null)return;let ze=$e.target,rt=ze?.tagName;if(rt==="INPUT"||rt==="TEXTAREA"||rt==="SELECT"||!!ze?.isContentEditable){($e.ctrlKey||$e.metaKey)&&$e.key.toLowerCase()==="s"&&($e.preventDefault(),Fe(!1));return}let lt=$e.ctrlKey||$e.metaKey,xt=$e.key.toLowerCase();lt&&xt==="z"&&!$e.shiftKey?($e.preventDefault(),me("undo")):lt&&xt==="z"&&$e.shiftKey||lt&&xt==="y"?($e.preventDefault(),me("redo")):lt&&xt==="c"&&R.length>0?($e.preventDefault(),Pe()):lt&&xt==="v"&&ya()?($e.preventDefault(),Ke(!1)):lt&&xt==="s"?($e.preventDefault(),Fe(!1)):lt&&xt==="a"&&C==="canvas"&&S?($e.preventDefault(),R=(S.steps||[]).map(Gt=>Gt.id),mt(!1)):($e.key==="Delete"||$e.key==="Backspace")&&C==="canvas"&&!F&&(R.length>0||H)?($e.preventDefault(),it()):!lt&&$e.key==="0"&&C==="canvas"?($e.preventDefault(),O?.fitToView()):$e.key==="Escape"&&(ee?(ee=!1,bt()):V?(V=!1,bt()):(R.length>0||H)&&(R=[],H=null,mt(!1)))},window.addEventListener("keydown",we)},Ne=()=>{ne(),O&&(v=O.getViewport(),O.destroy(),O=null),Q&&(Q.destroy(),Q=null),le&&(le(),le=null),we&&(window.removeEventListener("keydown",we),we=null),n=null};return{async mount(J,se,te){Ne(),a=se,Z=pe(se),n=J,J.className="wf-studio-host",J.innerHTML=fe(),Te(J),Se(),S&&(!te||te===g)?(ke(!1),xe()):await xe(te||g)},unmount:Ne,updateBoardState(J){if(a=J,!ge())return;let se=pe(J);if(se===Z)return;Z=se;let te=n?.querySelector("#wfStudioInspector");te&&document.activeElement&&te.contains(document.activeElement)||St()},async openRef(J){J&&J!==g&&await Ie(J)},async refreshCatalogOnly(){ge()&&await xe()},resetForRepositoryChange(){ne(),f=!1,o=[],u=null,Z="",I==="Repo"&&(g=null,S=null,N="",P=!1,W=!1,j=!1,x="",M=null,$=null,R=[],H=null,y={}),ge()&&(Se(),xe())},getSelectedRef(){return g},hasUnsavedDraft(){return P}}}function lr(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function Ns(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function dr(e){Pi();let t=null,n=null,a=null,r=null,i=lr(),o=i.view||"board",u=i.ref||null,f=!1,d=!1,c=new Set,h=new Set,m=null,g=!0,I="24h",F=new Map,x=0,M=!1,$=!1,S=!0,N=!1,z,b="",L="",P="",W=null,j=!1,X=!1,Z="",w="normal",A="",E=null,q=null,C=null,U=!1,l={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},p=document.getElementById("mainContent"),v=document.getElementById("systemAlertBar"),R=document.getElementById("hibernateBanner"),H=document.getElementById("batchActionBar"),y=document.getElementById("hibernateBtn"),D=document.getElementById("pauseDispatchBtn"),B=document.getElementById("hibernateReportBody"),V=document.getElementById("closeHibernateReportBtn"),ee=document.getElementById("repoPopover"),O=document.getElementById("followAgentPopover"),Q=document.getElementById("queuePopover"),ae=document.getElementById("resourcePopover"),K=document.getElementById("toolsMenuPopover"),le=document.getElementById("filterPopover"),we=document.getElementById("repoBadge"),ge=document.getElementById("followAgentBtn"),ne=document.querySelector(".view-switch"),pe=document.getElementById("queuePillBtn"),G=document.getElementById("resourcePillBtn"),ie=document.getElementById("toolsMenuBtn"),oe=document.getElementById("moreFilterBtn"),ce=document.getElementById("refreshBtn"),me=document.getElementById("createBtn"),Se=document.querySelector(".filterbar"),xe=document.getElementById("filterTimePreset"),Ie=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),De=document.getElementById("filterCustomTo"),Pe=document.getElementById("filterTerminalOnly"),Ke=document.getElementById("filterTagSelect"),it=document.getElementById("filterIncludeChildTags"),Re=document.getElementById("filterSearch"),Ut=document.getElementById("filterCountBadge"),Fe=document.getElementById("clearFilterBtn"),Oe=document.getElementById("activeFilterCount"),je=document.getElementById("archiveBoxBtn"),ot=document.getElementById("sessionLocalBtn"),Xe=document.getElementById("sessionLocalBadge"),ht=()=>{ce.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,me.innerHTML=`${ye("plus",13)}<span>新建</span>`,K.querySelectorAll("[data-menu-icon]").forEach(_=>{let de=_.dataset.menuIcon;if(de){let be=_.textContent||"";_.innerHTML=`${ye(de,14)}<span>${s(be)}</span>`}});let k={system:"monitor",light:"sun",dark:"moon"};K.querySelectorAll("[data-theme-pref]").forEach(_=>{let de=_.dataset.themePref,be=_.textContent||"";_.innerHTML=`${ye(k[de],12)}<span>${s(be)}</span>`})},dt=()=>{let k=Bi(),_=_a();K.querySelectorAll("[data-theme-pref]").forEach(de=>{de.classList.toggle("active",de.dataset.themePref===k)}),ie.title=`外观主题（${Va(k,_)}）、调度管理、仓库与维护`};ht(),dt(),Li(()=>{dt(),o==="timeline"&&t&&n&&Qe(t)&&qt()}),K.querySelectorAll("[data-theme-pref]").forEach(k=>{k.onclick=()=>{let _=k.dataset.themePref,de=Ci(_);T(`已切换主题：${Va(_,de)}`)}}),oi();let Ge=k=>{for(let _ of[ee,O,Q,ae,K,le])_!==k&&_.classList.add("hidden")},St=si({onLocateTask:k=>{o!=="board"&&(o="board",Ns("board"),qt()),Ka(p,k)||Ee(!0,!0).then(()=>{Ka(p,k)})},onOpenTaskDetail:k=>{dn(k,!1)},onRollbackCheckpoint:k=>{qo(k),dn(k,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),Ee(!0,!1)}});e.setLiveEventCallbacks?.({onConnectionState:k=>{St.setConnectionState(k)},onConnectedMeta:k=>{typeof k.latestSeq=="number"&&St.setRepoMeta({latestSeq:k.latestSeq})},onActivity:k=>{St.handleActivity(k)},onResyncRequired:k=>{St.handleResyncRequired(k),Ee(!0,!0)}});let Xt=()=>{bt(),Uo(),Jn(),Y.reset(),ve.reset(),st.resetCaches(),d=!1,c.clear(),h.clear(),m=null,F.clear(),l.selectedTagId=null,l.search="",Ke.value="",Re.value="",n=null,a=null,b="",L="",P="",$e.resetForRepositoryChange()},mt=gi(e,{onRepositoryChanged:async()=>{Xt(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)}}),bt=()=>{r=null,Oo(),He("detailDrawer")};Je({id:"detailDrawer",onClose:bt,hasUnsavedChanges:jo,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Je({id:"attachModal",onClose:()=>He("attachModal"),hasUnsavedChanges:()=>{let k=document.getElementById("attachModal");if(!k||k.classList.contains("hidden"))return!1;let _=document.getElementById("inAttachSessionId").value.trim(),de=document.getElementById("inAttachTitle").value.trim(),be=document.getElementById("inAttachDesc").value.trim();return!!(_||de||be)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Je({id:"perfPlanModal",onClose:()=>He("perfPlanModal")}),Je({id:"fastForwardModal",onClose:()=>He("fastForwardModal")});let ke=()=>{mt.open(t,"user")},fe=xi(e,async()=>{await Ee(!1,!0)},ke),Te=vo(e,async k=>{k&&(h.clear(),m=null),await Ee(!1,!0)},ke),Ne=Si(e,async()=>{await Ee(!1,!0)}),J=ri(e,async()=>{await Ee(!1,!0)},ke),se=Go(e),te=ii(e),Y=Ti(e,(k,_)=>{Qe(t)&&fe.openCreate(t,null,{title:k,description:_})}),ve=Xo(e),Le=yi(e,{onOpenUpdateFeedSettings:()=>{mt.open(t,"user")},onReconnectingChange:(k,_)=>{X=k,Z=_||"新版服务正在重启，预计 2~10 秒自动重连...";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);Ft(de)},onStatusLoaded:k=>{let _=document.getElementById("menuUpdateMeta");if(_){let de=Et(k.currentVersion);_.textContent=k.lastCheck?.hasUpdate?`${de} · 有新版`:de}},onUpdateCompleted:async()=>{await Ee(!1,!0)}}),Be=wi(e,{onLifecycleModeChange:(k,_)=>{w=k,A=_||"";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);Ft(de)},onRestartCompleted:async()=>{await Ee(!1,!0)}}),Ue=hi(e,async()=>{await Ee(!1,!0)},k=>{dn(k,!1)},ke),st=vi(e,{onCountsChanged:(k,_)=>{let de=document.getElementById("menuSessionLocalMeta");de&&(de.textContent=_>0?`⚠ ${_} 待审`:k>0?`${k} 运行`:""),_>0?(Xe.textContent=String(_),Xe.classList.remove("hidden"),ot.classList.add("btn-warn")):k>0?(Xe.textContent=String(k),Xe.classList.remove("hidden"),ot.classList.remove("btn-warn")):(Xe.classList.add("hidden"),ot.classList.remove("btn-warn"))},onOpenLibrary:k=>{ze(k)}}),$e=rr(e,{onLibraryChanged:async()=>{await Ee(!1,!0)},onStartSessionLocal:k=>{st.open(k)},onSelectedRefChange:k=>{o==="workflows"&&Ns("workflows",k)},onOpenUserTierConfig:ke});function ze(k){k&&(u=k),o!=="workflows"?(o="workflows",Ns("workflows",k||$e.getSelectedRef()),qt()):k&&(Ns("workflows",k),$e.openRef(k))}let rt={onSelectTask:k=>{dn(k,!1)},onUpdateRuntime:async(k,_,de,be,Ce,_e)=>{try{await e.updateRuntime(k,_,de,be,Ce,_e),Ce&&T("已手动解除合并独占锁"),_e!==void 0&&T(_e?"已暂停合并与测试队列":"已恢复合并与测试队列"),await Ee(!1,!0)}catch(ct){T(`更新运行配置失败：${ct.message}`)}},onProbeAntigravity:async()=>{try{let k=await e.probeAntigravity();return T(k.message||(k.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ee(!1,!0),k}catch(k){return T(`检测 Antigravity 连接失败：${k.message}`),null}},onConnectAntigravity:async k=>{try{let _=await e.connectAntigravity(k);return T(_.message||(_.connected?"Antigravity 已连接":"Antigravity 连接失败")),_.connected&&await Ee(!1,!0),_}catch(_){return T(`连接 Antigravity 失败：${_.message}`),null}},onProbeAdapter:async k=>{try{let _=await e.probeAdapter(k),de=_.connected?`${k} 连接正常`:`${k} 未连接`,be=typeof _.syncedModelCount=="number"&&_.syncedModelCount>0?`（已同步 ${_.syncedModelCount} 个模型）`:"";return T(`${_.message||de}${be}`),await Ee(!1,!0),_}catch(_){return T(`检测 ${k} 连接失败：${_.message}`),null}},onRefreshAdapterModels:async k=>{try{let _=await e.refreshAdapterModels(k),de=_.models?.length??0;return T(`已刷新 ${_.adapterName||k} 模型列表（共 ${de} 个模型）`),await Ee(!1,!0),_}catch(_){return T(`刷新 ${k} 模型失败：${_.message}`),null}},onApplyPerformancePreset:async k=>{try{let _=await e.applyPerformancePreset(k,!1);T(_.record.succeeded?`已应用性能预设「${_.record.presetName}」：${_.record.summary}`:`预设「${_.record.presetName}」部分失败：${_.record.errorMessage||_.record.summary}`),await Ee(!1,!0),Nt(!0)}catch(_){T(`应用性能预设失败：${_.message}`)}},onOpenPerformancePlanModal:()=>{Ge(),lt()},onOpenTestProfilerModal:()=>{Ge(),Qe(t)&&Y.open(t)},onShowToast:k=>{T(k)}},vt={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async k=>{let _=await e.setPerformancePlanEnabled(k);return await Ee(!0,!0),_},onSavePreset:async k=>{let _=await e.savePerformancePreset(k);return await Ee(!0,!0),_.snapshot},onDeletePreset:async k=>{let _=await e.deletePerformancePreset(k);return await Ee(!0,!0),_},onApplyPreset:async(k,_)=>{let de=await e.applyPerformancePreset(k,_);return await Ee(!0,!0),Nt(!0),de},onSaveRule:async k=>{let _=await e.savePerformanceRule(k);return await Ee(!0,!0),_.snapshot},onDeleteRule:async k=>{let _=await e.deletePerformanceRule(k);return await Ee(!0,!0),_},onToggleRule:async(k,_)=>{let de=await e.togglePerformanceRule(k,_);return await Ee(!0,!0),de.snapshot},onApplyTemplate:async k=>{let _=await e.applyPerformanceTemplate(k);return await Ee(!0,!0),_},onConfirm:(k,_,de="确定",be=!1)=>Ye(_,k,de,be),onShowToast:k=>T(k)};async function lt(){Ve("perfPlanModal");try{t?.performancePlan&&Wt(t.performancePlan,vt);let k=await e.getPerformancePlans();Wt(k,vt)}catch(k){T(`加载性能计划失败：${k.message}`)}}function xt(){if(!t||!t.snapshot){T("请先添加或选择一个 Git 仓库");return}let k=document.getElementById("fastForwardTargetHint");k&&(k.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ve("fastForwardModal")}async function Gt(){try{if(!Qe(t)){T("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),d?qt():(d=!0,await Ee(!1,!0)),window.requestAnimationFrame(()=>{Fi(p,"archived")})}catch(k){T(`跳转归档区失败：${k.message}`)}}function _n(k){let _=k.snapshot?(()=>{let{generatedAtUtc:de,...be}=k.snapshot;return be})():null;return JSON.stringify({hasActiveRepository:k.hasActiveRepository!==!1&&!!k.snapshot,activeRepositoryId:k.activeRepositoryId??null,repositories:k.repositories??[],userConfig:k.userConfig??null,snapshot:_,adapters:k.adapters,modelsByAdapter:k.modelsByAdapter,connectedWaiterTaskIds:k.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:k.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:k.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:k.pendingMergeRetryTaskIds,testQueue:k.testQueue,mergeQueue:k.mergeQueue,performancePlan:k.performancePlan})}function re(k,_){if(t){T(`${k}：${_}`);return}ds(p),p.className="tree-page",p.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(k)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(_)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let de=document.getElementById("retryBootBtn");de&&(de.onclick=()=>{Ee(!1,!0)})}function Qe(k){return!!(k&&k.hasActiveRepository!==!1&&k.snapshot)}function Zt(){if(!t)return;let k=t.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=k.length>0?`${k.length} 仓库`:"未添加");let de=document.getElementById("menuPerfPlanMeta");if(de){let tt=t.performancePlan;tt?tt.enabled?tt.nextTrigger?de.textContent=`下次 ${tt.nextTrigger.displayText}`:de.textContent=(tt.presets||[]).length>0?`${tt.presets.length} 预设`:"":de.textContent="已停用":de.textContent=""}if(!Qe(t)){we.textContent=k.length>0?`选择仓库 (${k.length}) ▾`:"+ 添加 / 新建仓库 ▾",ne.classList.remove("hidden"),Se.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),X||w!=="normal"?Ft([]):v.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let tt=(t.adapters||[]).filter(Ma=>Ma.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${tt}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",pe.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),je.textContent="已归档 (0)",je.classList.add("hidden"),It(),ae.classList.contains("hidden")||ma(ae,t,rt),ee.classList.contains("hidden")||ga(ee,t,Sa);return}ne.classList.remove("hidden"),Se.classList.toggle("hidden",o==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:be,testQueue:Ce,mergeQueue:_e}=t;we.textContent=`${be.repositoryName} · ${be.baseBranch} ▾`;let ct=Math.max(1,be.totalLogicalProcessors??16),qe=be.testMaxCpuCores??0,Ze=qe>0&&qe<ct?`${qe}核`:"满核",yt=document.getElementById("slotLiveDot");yt.className=be.dispatchPaused?"live-dot is-warn":be.activeSlotCount>0?"live-dot is-run":"live-dot";let Bt=t.performancePlan?.currentMaxCpuPerformancePercent,Lt=Bt!=null&&Bt<100?` · CPU ${Bt}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${be.activeSlotCount}/${be.maxConcurrency} · ${Ze}${Lt}`;let Tt=t.performancePlan?.recentEvents?.[0];j?Tt&&Tt.eventId!==W&&(W=Tt.eventId,Tt.triggerSource==="schedule"&&T(`性能计划已自动触发「${Tt.presetName}」：${Tt.summary}`)):(j=!0,W=Tt?.eventId||null);let At=_e?.active,Me=_e?.queued?.length??0,nn=Ce?.running||[],zt=Ce?.queued?.length??0,Ae=document.getElementById("queueLiveDot"),wt=document.getElementById("queuePillText");pe.classList.remove("is-active","is-test-running","is-warn");let sn=!!(be.queuesPaused||_e?.queuesPaused||Ce?.queuesPaused);if(At){pe.classList.add("is-active"),Ae.className="live-dot is-merge";let tt=Me+zt;wt.textContent=`合入 #${At.taskId} ${At.stageLabel}${tt>0?` (+${tt})`:""}`}else if(nn.length>0){pe.classList.add("is-test-running"),Ae.className="live-dot is-test";let tt=nn[0],Ma=(tt.totalStepCount||0)>0?` ${Math.min(tt.currentStepIndex||(tt.completedStepCount||0)+1,tt.totalStepCount)}/${tt.totalStepCount}`:"",vr=tt.estimatedRemainingMs?` ~${ut(tt.estimatedRemainingMs)}`:"",io=Math.max(0,nn.length-1)+zt+Me;wt.textContent=`测试 #${tt.taskId}${Ma}${vr}${io>0?` (+${io})`:""}`}else if(sn&&!be.hibernateActive){pe.classList.add("is-warn"),Ae.className="live-dot is-warn";let tt=Me+zt;wt.textContent=tt>0?`队列已暂停 (${tt})`:"队列已暂停"}else Me>0||zt>0?(pe.classList.add("is-warn"),Ae.className="live-dot is-warn",wt.textContent=`队列等待 ${Me+zt}`):(Ae.className="live-dot",wt.textContent="验证空闲");It();let zn=be.scheduledTasks||[],us=zn.filter(tt=>tt.hasOverlapWarning),so=zn.filter(tt=>tt.enabled).length;document.getElementById("menuScheduleMeta").textContent=us.length>0?`⚠ ${us.length} 告警`:so>0?`${so} 启用`:"";let xa=document.getElementById("toolsAlertBadge");us.length>0?(xa.textContent=String(us.length),xa.classList.remove("hidden")):xa.classList.add("hidden");let mr=be.archivedTaskCount??0;je.textContent=`已归档 (${mr})`,je.classList.toggle("hidden",o!=="board");let fr=on(be.tags||[]),gr=l.selectedTagId!==null?String(l.selectedTagId):"";Ke.innerHTML=['<option value="">全部标签</option>',...fr.map(tt=>`<option value="${tt.tag.id}">${"　".repeat(tt.depth)}${s(tt.tag.name)}</option>`)].join(""),Ke.value=gr;let Kn=0;l.timePreset!=="all"&&Kn++,l.filterTerminalOnly||Kn++,l.includeChildTags||Kn++,Oe.textContent=String(Kn),Oe.classList.toggle("hidden",Kn===0);let hr=Kn>0||!!l.search.trim()||l.selectedTagId!==null;Fe.classList.toggle("hidden",!hr);let ao=Array.isArray(be.tasks)?be.tasks:[],Ta=be.activeTotalTaskCount??ao.filter(tt=>!tt.isArchived).length,oo=ao.filter(tt=>!tt.isArchived).length;Ut.textContent=oo===Ta?`活跃 ${Ta} 条`:`显示 ${oo} / ${Ta} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),Ft(us),cr(),Q.classList.contains("hidden")||Na(Q,t,rt),ae.classList.contains("hidden")||ma(ae,t,rt),ee.classList.contains("hidden")||ga(ee,t,Sa)}function Ft(k){if(X){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(Z||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let qe=v.querySelector("#alertOpenUpdateModalBtn");qe&&(qe.onclick=()=>Le.open());return}if(w==="restarting"){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(A||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let qe=v.querySelector("#alertOpenSystemModalBtn");qe&&(qe.onclick=()=>Be.open());return}if(w==="stopped"){v.classList.remove("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(A||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let qe=v.querySelector("#alertOpenSystemModalBtn");qe&&(qe.onclick=()=>Be.open());let Ze=v.querySelector("#alertReconnectSystemBtn");Ze&&(Ze.onclick=()=>{Be.reconnect()});return}if(v.classList.remove("is-reconnecting"),!t||!Qe(t)){v.classList.add("hidden"),v.innerHTML="";return}let{snapshot:_}=t,de=[];!!(_.queuesPaused||t.mergeQueue?.queuesPaused||t.testQueue?.queuesPaused)&&!_.hibernateActive&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${ye("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let qe of k)de.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${qe.lastTaskId||0}" title="${s(qe.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(qe.name)}」阻塞（跳 ${qe.skippedCount} 次）</span>
        </button>
      `);let Ce=_.staleSessionTaskIds||[];if(Ce.length>0&&de.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Ce[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${Ce.length} 个会话空闲疑卡住（#${Ce.slice(0,3).join(", #")}${Ce.length>3?"…":""}）</span>
        </button>
      `),de.length===0){v.classList.add("hidden"),v.innerHTML="";return}v.classList.remove("hidden"),v.innerHTML=`
      <div class="alert-strip-items">${de.join("")}</div>
      ${k.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let _e=v.querySelector("#alertResumeQueuesBtn");_e&&(_e.onclick=()=>{rt.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),v.querySelectorAll("[data-alert-unlock-lock]").forEach(qe=>{qe.onclick=()=>{let Ze=Number(qe.dataset.alertUnlockLock);(async()=>await Ye(`确定手动解除工单 #${Ze} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&rt.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),v.querySelectorAll("[data-alert-schedule-task]").forEach(qe=>{qe.onclick=()=>{let Ze=Number(qe.dataset.alertScheduleTask);Ze>0?dn(Ze,!1):t&&Ue.open(t)}}),v.querySelectorAll("[data-alert-jump-task]").forEach(qe=>{qe.onclick=()=>{dn(Number(qe.dataset.alertJumpTask),!1)}});let ct=v.querySelector("#alertOpenScheduleBtn");ct&&(ct.onclick=()=>{t&&Ue.open(t)})}function en(){return q||E?.lastSuspendReport||null}function tn(){let k=Qe(t)?t.snapshot:null,_=!!k?.hibernateActive,de=k?.userPausedTaskCount??0,be=!!E?.hibernateActive,Ce=E?.userPausedTaskCount??0,_e=_||be,ct=Math.max(de,Ce),qe=_e?en():null,Ze=_e?E?.manualStopRequired!==void 0?E.manualStopRequired:qe?.manualStopRequired||[]:[],yt=_e?E?.pendingMerges!==void 0?E.pendingMerges:qe?.pendingMerges||[]:[],Bt=_e&&qe?qe.errors||[]:[],Lt=E?E.activeMergeCount:k?.activeMergeTaskId?1:0,Tt=E?E.activeTestCount:t?.testQueue?.running?.length??0,At=E?E.runningTaskCount:(k?.tasks||[]).filter(zt=>!zt.isArchived&&zt.executionMode!=="ExternalSession"&&(zt.status==="Running"||zt.status==="Planning")).length,Me=[];Ze.length>0&&Me.push(`${Ze.length} 个会话需人工停止`),(yt.length>0||Lt>0)&&Me.push(`${Math.max(yt.length,Lt)} 个原子合并进行中`),Tt>0&&Me.push(`${Tt} 个测试仍在运行`),_e&&At>0&&Me.push(`${At} 个运行中工单未挂起`);let nn=_e&&Me.length===0&&(E?E.safeToShutdown:!0);return{activeRepo:k,isHibernated:_e,userPausedCount:ct,report:qe,manualStops:Ze,pendingMerges:yt,errors:Bt,activeMerges:Lt,activeTests:Tt,runningTasks:At,unsafeReasons:Me,safeToShutdown:nn,hibernatedRepoCount:E?.hibernatedRepoCount??(_?1:0),totalRepoCount:E?.totalRepoCount??(t?.repositories?.length||(k?1:0))}}function It(){let k=tn(),de=k.totalRepoCount>0||!!k.activeRepo||k.isHibernated||k.userPausedCount>0;if(y.classList.toggle("hidden",!de),y.disabled=C!==null,C==="suspend"?(y.innerHTML=`${ye("moon",12)}<span>休眠中…</span>`,y.className="btn btn-hibernate-active btn-sm"):C==="resume"?(y.innerHTML=`${ye("play",12)}<span>恢复中…</span>`,y.className="btn btn-hibernate-active btn-sm"):k.isHibernated||k.userPausedCount>0?(y.innerHTML=`${ye("play",12)}<span>恢复全部</span>`,y.className="btn btn-hibernate-active btn-sm",y.title=`一键恢复全部已休眠仓库与 ${k.userPausedCount} 个已挂起会话`):(y.innerHTML=`${ye("moon",12)}<span>休眠</span>`,y.className="btn btn-sm",y.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!k.activeRepo||k.activeRepo.hibernateActive?D.classList.add("hidden"):(D.classList.remove("hidden"),D.disabled=C!==null,D.innerHTML=k.activeRepo.dispatchPaused?`${ye("play",12)}<span>恢复派发</span>`:`${ye("pause",12)}<span>仅停派发</span>`,D.className=k.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",D.title=k.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(k.isHibernated||k.userPausedCount>0||k.manualStops.length>0||k.pendingMerges.length>0)){R.classList.add("hidden"),R.innerHTML="";return}let Ce=k.manualStops.length+k.pendingMerges.length+k.errors.length;R.classList.remove("hidden"),R.classList.toggle("is-unsafe",k.isHibernated&&!k.safeToShutdown);let _e=k.totalRepoCount>1?`（${k.hibernatedRepoCount}/${k.totalRepoCount} 仓库已冻结）`:"",ct=k.isHibernated?k.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(k.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',qe=k.isHibernated?`💤 全局休眠中${_e}`:"💤 存在待续跑的休眠会话";R.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(qe)}</span>
        <span>已挂起 <strong>${k.userPausedCount}</strong> 个会话</span>
        ${ct}
      </div>
      <div class="hibernate-banner-actions">
        ${Ce>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Ce})</button>`:k.report||E?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${C!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let Ze=R.querySelector("#hibernateBannerDetailBtn");Ze&&(Ze.onclick=()=>qs());let yt=R.querySelector("#hibernateBannerRefreshBtn");yt&&(yt.onclick=()=>{Nt(!1)});let Bt=R.querySelector("#hibernateBannerResumeBtn");Bt&&(Bt.onclick=()=>{ka()})}function jt(){let k=tn(),_=k.report,de=E,be=document.getElementById("hibernateReportSub");be&&(be.textContent=k.isHibernated?k.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Ce=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${de?`${de.hibernatedRepoCount}/${de.totalRepoCount}`:_?.pausedRepoCount??k.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${k.userPausedCount}</span>
          ${_?`<span class="tag">已中止测试：${_.cancelledTestRunCount}</span>`:""}
          ${_?`<span class="tag">已排空合并：${_.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${k.safeToShutdown?"is-safe":"is-unsafe"}">
          ${k.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,_e=k.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${k.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${k.manualStops.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${Me.taskId} ${s(Me.title)}</strong> <span class="tag">${s(Me.adapterName)}</span> <span class="tag">${s(Me.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${s(Me.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${s(Me.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",ct=k.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${k.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${k.pendingMerges.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${Me.taskId} ${s(Me.title||"合并中工单")}</strong> <span class="tag">${s(Me.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",qe=k.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${k.errors.length}）</div>
          ${k.errors.map(Me=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(Me)}</div>`).join("")}
        </div>
      `:"",Ze=_?.suspendedTasks||[],yt=Ze.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${Ze.length}）</div>
          ${Ze.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${Me.taskId} ${s(Me.title)}</strong>
                  <span class="tag">${s(Me.adapterName)}</span>
                  <span class="tag">${s(Me.vcsKind)}</span>
                  ${Me.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':Me.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${Me.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",Bt=!_e&&!ct&&!qe&&!yt?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";B.innerHTML=`
      ${Ce}
      ${_e}
      ${ct}
      ${qe}
      ${yt}
      ${Bt}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${k.isHibernated||k.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${C!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,B.querySelectorAll(".hib-copy-sid-btn").forEach(Me=>{Me.onclick=()=>{let nn=Me.dataset.sid||"";nn&&gt(nn,"已复制会话 ID")}});let Lt=B.querySelector("#hibModalRefreshBtn");Lt&&(Lt.onclick=()=>{Nt(!1).then(()=>jt())});let Tt=B.querySelector("#hibModalResumeBtn");Tt&&(Tt.onclick=()=>{He("hibernateReportModal"),ka()});let At=B.querySelector("#hibModalCloseBtn");At&&(At.onclick=()=>He("hibernateReportModal"))}function qs(){jt(),Ve("hibernateReportModal")}Je({id:"hibernateReportModal",onClose:()=>He("hibernateReportModal")}),V.onclick=()=>He("hibernateReportModal");async function Nt(k=!0){if(U)return E;U=!0;try{let _=await e.getHibernateStatus({scope:"all"});if(E=_,q=_.hibernateActive?_.lastSuspendReport??null:null,It(),!k){let de=tn();T(_.hibernateActive?de.safeToShutdown?`休眠状态已刷新：已挂起 ${_.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${de.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return _}catch(_){return k||T(`查询休眠状态失败：${_.message}`,{isError:!0}),null}finally{U=!1}}async function wa(){if(!(C||!await Ye("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){C="suspend",It();try{let _=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(q=_,await Promise.all([Nt(!0),Ee(!1,!0)]),(_.manualStopRequired?.length??0)>0||(_.pendingMerges?.length??0)>0||(_.errors?.length??0)>0||!_.safeToShutdown)T(`已休眠 ${_.suspendedTaskCount} 个会话，存在 ${(_.manualStopRequired?.length??0)+(_.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),qs();else{let be=_.cancelledTestRunCount>0?`、中止 ${_.cancelledTestRunCount} 个测试`:"",Ce=_.drainedMergeCount>0?`、排空 ${_.drainedMergeCount} 个合并`:"";T(`💤 已全局休眠：挂起 ${_.suspendedTaskCount} 个会话${be}${Ce}，当前可安全关机`,{durationMs:5e3})}}catch(_){T(`全局休眠失败：${_.message}`,{isError:!0})}finally{C=null,It()}}}async function ka(){if(!C){C="resume",It();try{let k=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});q=null,await Promise.all([Nt(!0),Ee(!1,!0)]);let _=[];k.resumedInPlaceCount>0&&_.push(`原地续跑 ${k.resumedInPlaceCount}`),k.resumedFreshSessionCount>0&&_.push(`新会话续跑 ${k.resumedFreshSessionCount}`),k.deferredByConcurrencyCount>0&&_.push(`并发延后 ${k.deferredByConcurrencyCount}`);let de=_.length>0?`（${_.join("、")}）`:"";k.errors?.length>0?T(`已恢复 ${k.resumedRepoCount} 个仓库${de}，但有 ${k.errors.length} 项错误：${k.errors[0]}`,{isError:!0,durationMs:6e3}):T(`▶ 已恢复 ${k.resumedRepoCount} 个仓库${de}`,{durationMs:4500})}catch(k){T(`恢复休眠失败：${k.message}`,{isError:!0})}finally{C=null,It()}}}function cr(){if(!t||!Qe(t)||o!=="board"){H.classList.add("hidden"),H.innerHTML="";return}let k=t.snapshot.tasks||[],_=new Map(k.map(Ae=>[Ae.id,Ae]));for(let Ae of[...h])_.has(Ae)||h.delete(Ae);if(h.size===0){H.classList.add("hidden"),H.innerHTML="";return}let de=[...h].map(Ae=>_.get(Ae)).filter(Ae=>!!Ae),be=de.filter(Ae=>Ae.status!=="Done"&&Ae.status!=="Cancelled"),Ce=de.filter(Ae=>!Ae.isArchived&&Ae.status==="Draft"),_e=de.filter(Ae=>!Ae.isArchived&&(Ae.status==="Failed"||Ae.status==="Cancelled")),ct=de.filter(Ae=>!Ae.isArchived),qe=de.filter(Ae=>!!Ae.isArchived),Ze=de.filter(Ae=>!Ae.isArchived&&Ae.status!=="Done"&&Ae.status!=="Cancelled"),yt=k.filter(Ae=>!Ae.isArchived&&["Draft","Blocked","Queued"].includes(Ae.status));H.classList.remove("hidden"),H.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${de.length}</strong> 条工单</span>
        ${yt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${yt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${k.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${be.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${be.length>0?` (${be.length})`:""}</span></button>
        ${Ce.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Ce.length})</span></button>`:""}
        ${_e.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${_e.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${ct.length})</span></button>`:""}
        ${qe.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${qe.length})</span></button>`:""}
        ${Ze.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${Ze.length})</span></button>`:""}
      </div>
    `;let Bt=H.querySelector("#batchSelectNotStartedBtn");Bt&&(Bt.onclick=()=>{h.clear();for(let Ae of yt)h.add(Ae.id);qt()}),H.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Ae of k)h.add(Ae.id);qt()},H.querySelector("#batchClearSelectionBtn").onclick=()=>{h.clear(),m=null,qt()};let Lt=H.querySelector("#batchOpenEditBtn");Lt&&(Lt.onclick=()=>{t&&de.length>0&&Te.open(t,de)});let Tt=H.querySelector("#batchPublishBtn");Tt&&(Tt.onclick=()=>{(async()=>{try{let Ae=await e.batchUpdateTasks({taskIds:Ce.map(wt=>wt.id),publishDrafts:!0});T(Ae.message||`已批量发布 ${Ae.updatedCount} 条草稿工单`),h.clear(),await Ee(!1,!0)}catch(Ae){T(`批量发布失败：${Ae.message}`)}})()});let At=H.querySelector("#batchRetryBtn");At&&(At.onclick=()=>{(async()=>{let Ae=0,wt=0;for(let sn of _e)try{await e.retryTask(sn.id),Ae++}catch{wt++}T(wt===0?`已批量重新激活 ${Ae} 条工单`:`已重新激活 ${Ae} 条工单，${wt} 条失败`),h.clear(),await Ee(!1,!0)})()});let Me=H.querySelector("#batchArchiveBtn");Me&&(Me.onclick=()=>{(async()=>{if(await Ye(`确定批量归档已选的 ${ct.length} 条工单吗？`,"批量归档工单","确认归档"))try{let wt=ct.map(zn=>zn.id),sn=await e.archiveTasksBatch(wt,!0);r!==null&&wt.includes(r)&&bt(),T(sn.message||`已批量归档 ${wt.length} 条工单`),h.clear(),await Ee(!1,!0)}catch(wt){T(`批量归档失败：${wt.message}`)}})()});let nn=H.querySelector("#batchUnarchiveBtn");nn&&(nn.onclick=()=>{(async()=>{try{let Ae=qe.map(sn=>sn.id),wt=await e.archiveTasksBatch(Ae,!1);T(wt.message||`已批量恢复 ${Ae.length} 条工单`),h.clear(),await Ee(!1,!0)}catch(Ae){T(`批量恢复失败：${Ae.message}`)}})()});let zt=H.querySelector("#batchCancelBtn");zt&&(zt.onclick=()=>{(async()=>{if(!await Ye(`确定批量撤销已选的 ${Ze.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let wt=0,sn=0;for(let zn of Ze)try{await e.cancelTask(zn.id,"KeepDependentsBlocked",!1),wt++}catch{sn++}T(sn===0?`已批量撤销 ${wt} 条工单`:`已撤销 ${wt} 条工单，${sn} 条失败`),h.clear(),await Ee(!1,!0)})()})}function qt(){if(t){if(Zt(),o==="workflows"){H.classList.add("hidden"),ds(p);let k=u;u=null,f?($e.updateBoardState(t),k&&$e.openRef(k)):(f=!0,$e.mount(p,t,k)),qn();return}if(f&&($e.unmount(),f=!1),!Qe(t)){H.classList.add("hidden"),ds(p),fi(p,t,e,{onRepositoryChanged:async()=>{Xt(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)},onOpenWorkflowLibrary:()=>{ze()},onOpenSessionLocal:()=>{st.open()}});return}o==="board"?Ni(p,t,{archivedSectionExpanded:d,collapsedTaskIds:c,selectedTaskIds:h},{onSelectTask:k=>{dn(k,!1)},onToggleTaskSelection:(k,_,de,be)=>{if(de&&m!==null&&be.length>0){let Ce=be.indexOf(m),_e=be.indexOf(k);if(Ce>=0&&_e>=0){let ct=Math.min(Ce,_e),qe=Math.max(Ce,_e);for(let Ze=ct;Ze<=qe;Ze++)_?h.add(be[Ze]):h.delete(be[Ze])}else _?h.add(k):h.delete(k)}else _?h.add(k):h.delete(k);m=k,qt()},onToggleSectionSelection:(k,_)=>{for(let de of k)_?h.add(de):h.delete(de);qt()},onOpenTaskFolder:k=>{(async()=>{try{let _=await e.openTaskStorageFolder(k);T(_.message||`已打开工单 #${k} 文件空间`)}catch(_){T(`打开文件空间失败：${_.message}`)}})()},onForceWake:k=>{(async()=>{try{await e.forceWake(k,"用户从看板卡片点击强制唤醒"),T(`工单 #${k} 已强制唤醒`),await Ee(!1,!0)}catch(_){T(`强制唤醒失败：${_.message}`)}})()},onApprovePlan:k=>{(async()=>{let _=t?.snapshot?.tasks?.find(de=>de.id===k);try{await e.approvePlan(k,!0,{expectedRevision:_?.revision,expectedPlanSha256:_?.currentPlanSha256??void 0}),T(`工单 #${k} 已批准并开工`),await Ee(!1,!0)}catch(de){await gn(de,{actionLabel:`批准工单 #${k} 方案`,onRefresh:()=>Ee(!1,!0)})||T(`批准失败：${de.message}`)}})()},onCompleteManualTask:k=>{(async()=>{let _=t?.snapshot?.tasks?.find(be=>be.id===k);if(await Ye(`确认人工参与工单 #${k}${_?`《${_.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(k,"人工确认完成"),T(`人工参与工单 #${k} 已确认完成`),await Ee(!1,!0)}catch(be){T(`标记完成失败：${be.message}`)}})()},onRetryTask:k=>{(async()=>{try{await e.retryTask(k),T(`工单 #${k} 已重新激活`),await Ee(!1,!0)}catch(_){T(`重新激活失败：${_.message}`)}})()},onStartTaskNow:k=>{(async()=>{try{await e.startTaskNow(k),T(`工单 #${k} 已手动开始执行`),await Ee(!1,!0)}catch(_){T(`手动开始执行失败：${_.message}`)}})()},onArchiveTask:(k,_)=>{(async()=>{try{let de=await e.archiveTask(k,_);T(de.message||(_?`工单 #${k} 已归档`:`工单 #${k} 已取消归档`)),_&&r===k&&bt(),await Ee(!1,!0)}catch(de){T(`归档操作失败：${de.message}`)}})()},onBulkArchiveDone:k=>{k.length&&(async()=>{T(`正在归档 ${k.length} 条已完成工单...`);try{let _=await e.archiveTasksBatch(k,!0);r!==null&&k.includes(r)&&bt(),T(_.message||`已归档 ${_.archivedTaskCount??k.length} 条已完成工单`),await Ee(!1,!0)}catch(_){T(`批量归档失败：${_.message}`)}})()},onToggleTreeNode:k=>{c.has(k)?c.delete(k):c.add(k),qt()},onSetTreeCollapsedAll:(k,_)=>{for(let de of k)_?c.add(de):c.delete(de);qt()},onToggleArchivedSection:()=>{d=!d,Ee(!1,!0)}}):(ds(p),n?ji(p,n,t.snapshot.tags||[],{onSelectTask:k=>{dn(k,!1)},includeArchived:g,onToggleIncludeArchived:()=>{g=!g,Ee(!1,!0)},rangePreset:l.timePreset!=="all"?l.timePreset==="custom"?"custom":l.timePreset:I,onChangeRangePreset:k=>{I=k,l.timePreset!=="all"&&(l.timePreset="all",xe.value="all",Ie.classList.add("hidden")),Ee(!1,!0)},ledgerReport:a}):(p.className="tree-page",p.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),qn(),fe.refresh(t),Te.refresh(t),Ne.refresh(t),J.refresh(t),Ue.refresh(t)}}function ur(k,_){if(F.delete(k),F.set(k,_),F.size>40){let de=F.keys().next().value;de!==void 0&&F.delete(de)}}function pr(k){let _=t?.snapshot;if(!_)return null;let de=_.tasks||[],be=de.find(Me=>Me.id===k);if(!be)return null;let Ce=new Map(de.map(Me=>[Me.id,Me])),_e=new Map((_.tags||[]).map(Me=>[Me.id,Me])),ct=be.parentTaskId?Ce.get(be.parentTaskId)??null:null,qe=de.filter(Me=>Me.parentTaskId===k),Ze=de.filter(Me=>(Me.dependencyIds||[]).includes(k)),yt=(be.dependencyIds||[]).map(Me=>Ce.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),Bt=(be.tagIds||[]).map(Me=>_e.get(Me)).filter(Me=>!!Me),Lt=t?.testQueue,At=[...Lt?.running||[],...Lt?.queued||[],...Lt?.recentCompleted||[]].find(Me=>Me.taskId===k)??null;return{detail:{task:be,parentTask:ct,subtasks:qe,subtaskProgress:_.subtaskProgressByTaskId?.[String(k)]??null,tags:Bt,prerequisites:yt,dependents:Ze,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:_.unreadMessageCounts?.[String(k)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(k),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(k),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(k),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(k),isStaleSession:(_.staleSessionTaskIds||[]).includes(k),sessionActivity:_.sessionActivities?.[String(k)]??null,latestTestRun:At}}function $a(k){if(!k?.detail?.task)throw new Error("工单详情数据不完整");let _=new Map((t?.snapshot?.tasks||[]).map(Ce=>[Ce.id,Ce])),de=t?.mergeQueue?.active??null,be=t?.mergeQueue?.queued?.find(Ce=>Ce.taskId===k.detail.task.id);_o(k,e,{onRefresh:()=>Ee(!0,!0),onSelectTask:Ce=>{dn(Ce,!1)},onEditTask:(Ce,_e)=>{t&&fe.openEdit(t,Ce,_e)},onCreateSubtask:Ce=>{t&&fe.openCreate(t,Ce)},onOpenDocument:Ce=>{se.openDocument(Ce)},onOpenTaskLogs:Ce=>{te.openLiveLogs(Ce)},onOpenTestLogFile:Ce=>{let _e=Ce.startsWith("run-")?`${Ce}.log`:`run-${Ce}.log`;te.openLogFile("test",_e)},onCloseDrawer:bt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:_,activeMerge:de,mergeQueueEntry:be,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),qn()}async function dn(k,_){if(_){let be=document.getElementById("detailDrawer");if(!be||be.classList.contains("hidden"))return}let de=++x;if(r=k,!_){let be=F.get(k),Ce=!1;if(be)try{$a(be),Ce=!0}catch{F.delete(k)}if(!Ce)try{let _e=pr(k);if(_e){$a(_e);let ct=document.getElementById("detailSlotEvents");ct&&(ct.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let be=await e.getTask(k);if(de!==x||r!==k)return;if(!be?.detail?.task)throw new Error("服务端返回的工单详情格式异常");$a(be),ur(k,be)}catch(be){if(X||w!=="normal")return;!_&&de===x&&r===k&&T(`读取详情失败：${be.message}`)}}async function Ee(k=!1,_=!1){if(!(k&&w==="stopped")){if(M){$=!0,N=N||_,S=S&&k;return}M=!0;try{let de=Ba(l,d),be=await e.getSnapshot(de),Ce=_n(be),_e=_||!t||Ce!==b;t=be,b=Ce,St.setRepoMeta({repoName:be.snapshot?.repositoryName||"",boardRevision:typeof be.boardRevision=="number"?be.boardRevision:(be.snapshot?.tasks||[]).reduce((Ze,yt)=>Ze+(yt.revision??1),0),latestSeq:be.latestActivitySeq});let ct=!1;if(o==="timeline"&&Qe(t)){let Ze=l.timePreset==="all"?{...l,timePreset:I}:l,yt=Ba(Ze,g),[Bt,Lt]=await Promise.all([e.getTimeline(yt),e.getLedgerAnalytics({fromUtc:yt.fromUtc,toUtc:yt.toUtc}).catch(()=>null)]),Tt=JSON.stringify(Bt),At=JSON.stringify(Lt);ct=_||!n||Tt!==L||At!==P,n=Bt,a=Lt,L=Tt,P=At}_e||ct?qt():Zt(),(Qe(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||E?.hibernateActive||(E?.userPausedTaskCount??0)>0)&&Nt(!0),r!==null&&Qe(t)&&await dn(r,!0),o==="workflows"&&f&&$e.refreshCatalogOnly(),st.refreshIfOpen()}catch(de){if(X||w!=="normal")return;let be=de.message||String(de);t?k||T(`刷新失败：${be}`):re("暂时无法读取 AgentBoard 数据（将自动重试）",be)}finally{if(M=!1,$){let de=S,be=N;$=!1,S=!0,N=!1,de&&w==="stopped"||Ee(de,be)}}}}let Vn=(k,_,de,be="auto")=>{let Ce=k.classList.contains("hidden");if(Ge(k),!Ce){k.classList.add("hidden");return}de&&de(),k.classList.remove("hidden"),ci(k,_,be)},Sa={onSwitchRepo:async k=>{try{let _=await e.switchRepository(k);T(`已切换仓库：${_.repository.name}`),Xt(),await Ee(!1,!0)}catch(_){T(`切换仓库失败：${_.message}`)}},onOpenManager:k=>{mt.open(t,k)}};we.onclick=k=>{k.stopPropagation(),Vn(ee,we,()=>{t&&ga(ee,t,Sa)},"left")},ge.onclick=k=>{k.stopPropagation(),Vn(O,ge,()=>{St.renderPopover()},"right")},pe.onclick=k=>{if(k.stopPropagation(),!Qe(t)){mt.open(t,"repos");return}Vn(Q,pe,()=>{t&&Na(Q,t,rt)},"right")},G.onclick=k=>{k.stopPropagation(),Vn(ae,G,()=>{t&&ma(ae,t,rt)},"right")},ie.onclick=k=>{k.stopPropagation(),Vn(K,ie,void 0,"right")},oe.onclick=k=>{k.stopPropagation(),Vn(le,oe,void 0,"left")},window.addEventListener("resize",()=>Ge()),document.addEventListener("click",k=>{let _=k.target;!ee.contains(_)&&!O.contains(_)&&!Q.contains(_)&&!ae.contains(_)&&!K.contains(_)&&!le.contains(_)&&Ge()}),ce.onclick=()=>{Ee(!1,!0)},me.onclick=()=>{Ge(),Qe(t)&&fe.openCreate(t,null)},ot.onclick=()=>{Ge(),st.open()},je.onclick=()=>{Ge(),Gt()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Ge(),ze()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Ge(),st.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Ge(),mt.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Ge(),lt()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Ge(),Qe(t)?Y.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{Ge(),ve.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Ge(),xt()},document.getElementById("menuScheduleBtn").onclick=()=>{Ge(),Qe(t)?Ue.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Ge(),Qe(t)?Ne.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Ge(),Qe(t)?J.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Ge(),te.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Ge(),Le.open()},document.getElementById("menuSystemBtn").onclick=()=>{Ge(),Be.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Ge(),!Qe(t)){T("请先添加或选择一个 Git 仓库");return}Ve("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>He("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>He("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>He("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>He("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>He("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let k=document.getElementById("confirmFastForwardBtn"),_=document.getElementById("fastForwardCleanUntracked").checked;k.disabled=!0,k.textContent="正在快进...",e.fastForwardMain(_).then(de=>(He("fastForwardModal"),T(de.message||"本地 main 已快进至远端"),Ee(!1,!0))).catch(de=>{T(`快进本地 main 失败：${de.message}`)}).finally(()=>{k.disabled=!1,k.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Us("detailDrawer","button")};let Ln=k=>{o!==k&&(o=k,Ns(k,k==="workflows"?$e.getSelectedRef():null),qt(),k==="timeline"&&Ee(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ln("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ln("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ln("workflows"),window.addEventListener("hashchange",()=>{let k=lr();k.view&&(k.view==="workflows"?ze(k.ref):Ln(k.view))}),y.onclick=()=>{let k=tn();k.isHibernated||k.userPausedCount>0?ka():wa()},D.onclick=()=>{if(!Qe(t))return;let k=!t.snapshot.dispatchPaused;rt.onUpdateRuntime(k).then(()=>{T(k?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(_=>{T(`更新派发状态失败：${_.message}`)})},xe.onchange=()=>{l.timePreset=xe.value,Ie.classList.toggle("hidden",l.timePreset!=="custom"),Ee(!1,!0)},he.onchange=()=>{l.customFrom=he.value,Ee(!1,!0)},De.onchange=()=>{l.customTo=De.value,Ee(!1,!0)},Pe.onchange=()=>{l.filterTerminalOnly=Pe.checked,Ee(!1,!0)},Ke.onchange=()=>{l.selectedTagId=Ke.value?Number(Ke.value):null,Ee(!1,!0)},it.onchange=()=>{l.includeChildTags=it.checked,Ee(!1,!0)},Re.oninput=()=>{l.search=Re.value,window.clearTimeout(z),z=window.setTimeout(()=>{Ee(!0,!0)},250)},Fe.onclick=()=>{l.timePreset="all",l.customFrom="",l.customTo="",l.filterTerminalOnly=!0,l.search="",l.selectedTagId=null,l.includeChildTags=!0,xe.value="all",Ie.classList.add("hidden"),he.value="",De.value="",Pe.checked=!0,Ke.value="",it.checked=!0,Re.value="",Ee(!1,!0)},document.getElementById("attachForm").addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let _=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,He("attachModal"),T(`已绑定现有会话为工单 #${_.id}`),await Ee(!1,!0)}catch(_){T(`绑定失败：${_.message}`)}})()}),window.addEventListener("keydown",k=>{if(k.key==="Escape"){Ge(),ms()===null&&h.size>0&&(h.clear(),m=null,qt());return}if(ms()!==null)return;let _=k.target?.tagName;_==="INPUT"||_==="TEXTAREA"||_==="SELECT"||k.ctrlKey||k.metaKey||k.altKey||(k.key==="/"?o!=="workflows"&&(k.preventDefault(),Re.focus(),Re.select()):k.key==="1"?Ln("board"):k.key==="2"?Ln("timeline"):k.key==="3"&&Ln("workflows"))}),window.addEventListener("error",k=>{re("看板脚本运行异常",k.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",k=>{if(X||w!=="normal")return;let _=k.reason instanceof Error?k.reason.message:String(k.reason??"未知异步错误");re("看板异步请求异常",_)}),(async()=>{try{await e.connect(k=>{!k||typeof k!="object"||!("snapshot"in k)&&!("hasActiveRepository"in k)||(t=k,b=_n(k),St.setRepoMeta({repoName:k.snapshot?.repositoryName||"",boardRevision:typeof k.boardRevision=="number"?k.boardRevision:(k.snapshot?.tasks||[]).reduce((_,de)=>_+(de.revision??1),0),latestSeq:k.latestActivitySeq}),qt())},()=>{Ee(!0,!1)},k=>{let _=document.getElementById("bootSubText");_&&!t&&(_.textContent=k)}),t||await Ee(!1,!0),Le.loadInitialStatus(),Nt(!0)}catch(k){re("连接 AgentBoard 失败",k.message||String(k))}})()}function Ct(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let n=t.toString();return n?`?${n}`:""}async function ue(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),r={};if(a)try{r=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let i=r.details&&typeof r.details=="object"?r.details:void 0,o=new Error(typeof r.error=="string"&&r.error||`请求失败（HTTP ${n.status}）`);o.status=n.status,typeof r.code=="string"&&(o.code=r.code),typeof r.actualSourceSha256=="string"&&(o.actualSourceSha256=r.actualSourceSha256),typeof r.taskId=="number"?o.taskId=r.taskId:typeof i?.taskId=="number"&&(o.taskId=i.taskId),typeof r.expectedRevision=="number"?o.expectedRevision=r.expectedRevision:typeof i?.expectedRevision=="number"&&(o.expectedRevision=i.expectedRevision),typeof r.currentRevision=="number"?o.currentRevision=r.currentRevision:typeof i?.currentRevision=="number"&&(o.currentRevision=i.currentRevision),typeof r.lastReason=="string"&&(o.lastReason=r.lastReason),typeof r.retryable=="boolean"?o.retryable=r.retryable:typeof i?.retryable=="boolean"&&(o.retryable=i.retryable),typeof r.checkpointId=="string"?o.checkpointId=r.checkpointId:typeof i?.checkpointId=="string"&&(o.checkpointId=i.checkpointId),typeof r.expectedFingerprint=="string"?o.expectedFingerprint=r.expectedFingerprint:typeof i?.expectedFingerprint=="string"&&(o.expectedFingerprint=i.expectedFingerprint),typeof r.currentFingerprint=="string"?o.currentFingerprint=r.currentFingerprint:typeof i?.currentFingerprint=="string"&&(o.currentFingerprint=i.currentFingerprint);let u=Array.isArray(r.divergedFiles)?r.divergedFiles:Array.isArray(i?.divergedFiles)?i.divergedFiles:void 0;throw u&&(o.divergedFiles=u.map(String)),i&&(o.details=i),o}return r}var ba=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",a=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",a=>{if(!this.autoSyncStopped)try{let r=a,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",a=>{if(!this.autoSyncStopped){try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ue(`/api/board${Ct(t)}`)}listArchivedTasks(t){return ue(`/api/tasks/archived${Ct(t)}`)}getTask(t){return ue(`/api/tasks/${t}`)}createTask(t){return ue("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ue(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ue("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ue("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ue(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ue(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,a){let r={launchNewSession:n};return a?.expectedRevision!==void 0&&(r.expectedRevision=a.expectedRevision),a?.expectedPlanSha256&&(r.expectedPlanSha256=a.expectedPlanSha256),ue(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ue(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ue(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ue(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ue(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,a=!1){return ue(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...a?{force:!0}:{}})})}submitForMerge(t,n,a=!1,r){return ue(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,a){return ue(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:a?.trim()||void 0})})}launchAssistSession(t,n){return ue(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ue(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ue(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ue(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ue(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ue(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ue("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,r){return ue(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...r?{reason:r}:{}})})}listWorkflows(t={}){return ue(`/api/workflows${Ct(t)}`)}getWorkflow(t){return ue(`/api/workflows/item${Ct({ref:t})}`)}parseWorkflow(t){return ue("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ue("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ue("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ue("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ue("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ue(`/api/workflows/item${Ct({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ue(`/api/skills${Ct(t)}`)}getWorkflowSchema(){return ue("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ue(`/api/workflows/analytics${Ct({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return ue(`/api/workflows/runs${Ct({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ue("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ue(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ue(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ue(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ue(`/api/analytics/timeline${Ct(t)}`)}getLedgerAnalytics(t={}){return ue(`/api/analytics/ledger${Ct(t)}`)}inspectCommits(t){return ue(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,r){return ue(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ue(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return ue(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return ue(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:a}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ue(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ue(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ue(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ue(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ue(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ue(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=a||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ue(`/api/logs${Ct(t)}`)}listLogFiles(t="all"){return ue(`/api/logs/files${Ct({kind:t})}`)}readLogFileTail(t,n,a=400){return ue(`/api/logs/files/content${Ct({kind:t,file:n,tailLines:a})}`)}createTag(t){return ue("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ue(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ue(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ue("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,r){return ue("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:r})})}deleteModel(t,n){return ue(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,r,i,o){return ue("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ue("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ue("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ue("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ue("/api/performance-plans")}setPerformancePlanEnabled(t){return ue("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ue("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ue(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ue(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ue("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ue(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ue(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ue("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ue("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ue(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ue(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ue(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ue(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ue(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ue("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ue("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ue(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ue(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ue("/api/repos")}addOrCreateRepository(t){return ue("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ue(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ue(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ue(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ue("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ue(`/api/fs/browse${Ct({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ue("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ue("/api/update/status")}checkForUpdates(){return ue("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ue("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ue("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ue("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ue("/api/system/status")}restartSystem(){return ue("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ue("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ue(`/api/system/hibernate-status${Ct({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ue("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ue("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ue(`/api/tests/profiler${Ct({top:t,recentRuns:n})}`)}previewSmartTest(t){return ue(`/api/tests/smart-config/preview${Ct({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ue("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return ue(`/api/extensions${Ct({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return ue(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return ue("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return ue("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return ue("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return ue(`/api/extensions/jobs${Ct({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};dr(new ba);})();
