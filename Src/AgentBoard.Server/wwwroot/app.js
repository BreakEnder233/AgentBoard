(()=>{var rr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=rr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var lr=1e3,dr=10,Os=new Map,Lt=[],fs=new Map,no=!1;function $a(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function so(){Lt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(lr+t*dr))})}function cr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ao(){no||(no=!0,window.addEventListener("keydown",e=>{if(Lt.length===0)return;let t=Lt[Lt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Lt.pop();return}if(e.key==="Escape"){if(Os.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Us(t.id,"escape");return}if(e.key==="Tab"){let a=$a(n);if(a.length===0)return;let r=a[0],i=a[a.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function Ye(e){ao(),Os.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;fs.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{fs.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=fs.get(e.id)===!0;fs.set(e.id,!1),a&&n.target===t&&Us(e.id,"backdrop")}))}function ze(e,t){ao(),Os.has(e)||Ye({id:e});let n=document.getElementById(e);if(!n)return;let a=Lt.findIndex(o=>o.id===e),r=null;if(a>=0)r=Lt[a].openerEl,Lt.splice(a,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(Lt.push({id:e,openerEl:r}),so(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||$a(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Fe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),fs.delete(e);let n=Lt.findIndex(r=>r.id===e),a=null;if(n>=0&&(a=Lt[n].openerEl,Lt.splice(n,1)),so(),a&&a.isConnected&&Lt.length===0)a.focus();else if(Lt.length>0){let r=document.getElementById(Lt[Lt.length-1].id);r&&!r.contains(document.activeElement)&&$a(r)[0]?.focus()}}function Us(e,t="button"){let n=Os.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(cr(a),x(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Fe(e)):Fe(e),!0)}function sn(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function gs(){for(let e=Lt.length-1;e>=0;e--){let t=Lt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function kt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(a)return a;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var xt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Qn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ro={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function _s(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":xt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function cn(e){return e?e.slice(0,10):""}function tt(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function js(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${a} ${r}:${i}`}function Vs(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function Sa(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${r}:${i}:${o}`}function mt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function dt(e){return e==null||!Number.isFinite(e)?"":mt(Math.max(0,e)/1e3)}function zs(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${mt(t)}`}var oo=4500,ur=1e4;function pr(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function x(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??pr(e),r=t?.durationMs??(a?ur:oo);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??oo)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a);let p=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${p}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let f=n.querySelector(".toast-close-btn");f&&(f.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function bt(e,t="已复制"){if(!navigator.clipboard){x(e);return}navigator.clipboard.writeText(e).then(()=>x(`${t}：${e}`)).catch(()=>x(e))}function an(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let p=o.parentId&&n.has(o.parentId)?o.parentId:null,f=t.get(p)||[];f.push(o),t.set(p,f)}for(let o of t.values())o.sort((p,f)=>p.sortOrder-f.sortOrder||p.id-f.id);let a=[],r=new Set,i=(o,p,f)=>{let c=t.get(o)||[];for(let d of c){if(r.has(d.id))continue;r.add(d.id);let g=f?`${f} / ${d.name}`:d.name;a.push({tag:d,depth:p,fullPath:g}),i(d.id,p+1,g)}};return i(null,0,""),a}function Ta(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,r=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var hs=null,io=!1;function Je(e,t="确认操作",n="确定",a=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),p=document.getElementById("confirmModalOkBtn"),f=document.getElementById("confirmModalCancelBtn"),c=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!p||!f||!c?Promise.resolve(!1):(hs&&hs(!1),io||(io=!0,Ye({id:"confirmModal",onClose:()=>{hs?.(!1)}})),i.textContent=t,o.textContent=e,p.textContent=n,p.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(d=>{let g=!1,m=h=>{g||(g=!0,hs=null,p.onclick=null,f.onclick=null,c.onclick=null,Fe("confirmModal"),d(h))};hs=m,p.onclick=()=>m(!0),f.onclick=()=>m(!1),c.onclick=()=>m(!1),ze("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function vs(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function ys(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function mr(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let r=e[a];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function fr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,r=-1,i=-1,o=null;for(let p of t){let f=p.trim();if(!f||f.startsWith("#"))continue;let c=p.length-p.trimStart().length;if(!a){c===0&&/^inputs\s*:\s*(#.*)?$/.test(f)&&(a=!0,r=c);continue}if(c<=r)break;let d=mr(f),g=d.indexOf(":");if(g<=0)continue;let m=d.slice(0,g).trim(),h=d.slice(g+1).trim();o===null||c<=i?(o&&n.push(o),i=c,o={name:ys(m),type:"string",required:!1,defaultValue:h?ys(h):void 0}):o&&(m==="type"&&h?o.type=ys(h):m==="required"?o.required=h.toLowerCase()==="true":m==="default"&&h!=="null"&&h!=="~"?o.defaultValue=ys(h):m==="description"&&h&&(o.description=ys(h)))}return o&&n.push(o),n}function gr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function un(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function pn(e,t,n="— 请选择工作流模板 —"){let a=e.filter(p=>!p.kind||p.kind==="Workflow"),r=a.length>0?a:e,i=[`<option value="">${s(n)}</option>`],o=!!(t&&r.some(p=>p.canonicalRef===t));t&&!o&&i.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let p of r)i.push(`<option value="${s(p.canonicalRef)}">${s(gr(p))}</option>`);return i.join("")}function In(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",p=i.required?' <span style="color:var(--err);">*</span>':"",f=i.description?`<span class="text-faint" style="font-size:11px;">${s(i.description)}</span>`:"",c=`${a}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(i.name)}${p} <code class="text-faint">(${s(i.type||"string")})</code></span>
        <input id="${s(c)}" type="text" data-wf-input="${s(i.name)}" value="${s(o)}" placeholder="${s(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${f}
      </label>
    `}).join("")}</div>`}function jt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function En(e){let t={};for(let[n,a]of Object.entries(e)){let r=n.trim();r&&a!==""&&(t[r]=a)}return Object.keys(t).length>0?t:void 0}var Ma=new Map,Ia=new Map;function Yn(){Ma.clear(),Ia.clear()}function Ea(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function on(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function mn(e,t,n=!1){let a=t??"__global__";if(!n){let o=Ma.get(a);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Ma.set(a,i),i}async function fn(e,t,n=!1){if(!t)return[];let a=n?void 0:Ia.get(t);if(a)return a;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,p])=>({name:o,type:p?.type||"string",required:!!p?.required,defaultValue:p?.default!=null?String(p.default):"",description:p?.description||""})):i=fr(r.yamlContent),Ia.set(t,i),i}function Mn(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function xa(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function lo(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function co(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function uo(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${co(e)}`,cls:n}}function hr(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let a=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?uo(r):null;return`<span class="wf-kpi-chip">${s(n)}=${s(co(a))}${i?` <span class="wf-kpi-delta ${i.cls}">(${s(i.text)})</span>`:""}</span>`}).join("")}function vr(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,a])=>{if(a==null||!Number.isFinite(a))return`<span class="wf-kpi-chip">${s(n)}: —</span>`;let r=uo(a);return`<span class="wf-kpi-chip">${s(n)}: <span class="wf-kpi-delta ${r.cls}">${s(r.text)}/1M</span></span>`}).join("")}function Ks(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${s(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
        总 Token <strong>${s(Mn(i))}</strong>
        <span class="text-faint">(${s(Mn(e.totalInputTokens))} in / ${s(Mn(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${s(lo(r))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${s(Mn(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${s(xa(e.totalEstimatedCostUsd))}</strong>
      </span>
      <span class="wf-analytics-stat">
        轮次 <strong>${a.length}</strong>
      </span>
      ${t.budgetExceededTriggered?'<span class="tag tag-warn">⚠ 已触发预算上限</span>':""}
    </div>
  `,p=a.length>0?`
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
            ${a.map(c=>{let d=[c.startCheckpointId?`起:${c.startCheckpointId}`:"",c.endCheckpointId?`止:${c.endCheckpointId}`:""].filter(Boolean).join(" · "),g=c.durationSeconds!=null&&Number.isFinite(c.durationSeconds)?mt(c.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${s(d||`第 ${c.roundIndex} 轮`)}">
                    <strong>R${c.roundIndex}</strong>
                    ${d?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${c.stepExecutionCount}</td>
                  <td class="mono">${s(g)}</td>
                  <td class="mono" title="输入 ${c.inputTokens} / 输出 ${c.outputTokens}">${s(Mn(c.inputTokens))} / ${s(Mn(c.outputTokens))}</td>
                  <td class="mono" title="缓存 ${c.cachedTokens} / 总输入 ${c.inputTokens}">${s(lo(c.cacheHitRate))}${c.cachedTokens>0?` <span class="text-faint">(${s(Mn(c.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${s(xa(c.estimatedCostUsd))}</td>
                  <td>${hr(c)}</td>
                  <td>${vr(c)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',f=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(c=>`<span class="tag mono" title="${s(`${c.adapterName}/${c.model} · ${c.stepExecutionCount} 步 · cache ${c.cachedTokens}`)}">${s(c.model)}: ${s(Mn(c.inputTokens+c.outputTokens))} · ${s(xa(c.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${o}
      ${p}
      ${f}
    </div>
  `}var Xn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Hn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function bs(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],r=kt(e),i=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:r,o=e?.adapters?.find(d=>d.name.toLowerCase()===i.toLowerCase()),p=a?.model?.trim()||t,c=(e?.modelsByAdapter?.[i]||[]).find(d=>d.modelId.toLowerCase()===p.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:p,modelDisplayName:c?.displayName||p}}function Bn(e,t,n,a){let r=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=Hn(i),p=Xn.map(c=>{let d=bs(t,c.key),g=d.isConfigured&&d.adapterName.toLowerCase()===r&&d.model.toLowerCase()===i,m=o===c.key&&(r==="auto"||r===""||!d.isConfigured),h=g||m,L=d.isConfigured?`${d.adapterDisplayName} · ${d.modelDisplayName}`:"未配置（点配置）",R=d.isConfigured?`${c.label} 档位 → ${d.adapterDisplayName} (${d.adapterName}) / ${d.modelDisplayName} (${d.model})`:`${c.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${c.badgeClass}${h?" is-active":""}${d.isConfigured?"":" is-unconfigured"}" data-tier-key="${c.key}" title="${s(R)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(c.label)}</span>
          ${h?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(L)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${p}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(c=>{c.onclick=()=>{let d=c.dataset.tierKey,g=bs(t,d);a.onSelectTier(d,g)}});let f=e.querySelector(".tier-config-link");f&&a.onOpenTierConfig&&(f.onclick=()=>a.onOpenTierConfig?.())}var yr={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function br(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function wr(e){return yr[e]||e||"模型"}var Jn=null;function Ft(e,t){let n=t.boardState,a=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",p=!!t.includeTierOptions,f=t.allowCustom!==!1,c=!!t.allowSaveCustom,d=t.placeholder||"选择模型...",g=!1,m=!1,h=!1,L=!1,R="",T=-1,C=null;e.classList.add("ms-host");let S=()=>a&&a!=="auto"&&a!=="tier"?a:kt(n),$=()=>{let l=S();return n?.adapters?.find(u=>u.name.toLowerCase()===l.toLowerCase())||null},U=()=>{let l=S();if(!n?.modelsByAdapter)return[];let u=n.modelsByAdapter[l];if(u)return u;let v=Object.keys(n.modelsByAdapter).find(A=>A.toLowerCase()===l.toLowerCase());return v?n.modelsByAdapter[v]:[]},K=()=>{let l=[],u=new Set;if(p)for(let A of Xn){let W=bs(n,A.key),b=W.isConfigured?`→ ${W.adapterDisplayName} / ${W.modelDisplayName}`:`→ 跟随默认环境 (${W.adapterDisplayName})`;l.push({group:"tier",value:A.key,displayName:`${A.label} 档位`,subtitle:A.key,description:`${A.shortDesc} ${b}`,sourceLabel:"用户档位",tierKey:A.key}),u.add(A.key.toLowerCase())}let v=U();for(let A of v){let W=A.modelId.toLowerCase();p&&u.has(W)||(u.add(W),l.push({group:br(A),value:A.modelId,displayName:A.displayName||A.modelId,subtitle:A.displayName&&A.displayName!==A.modelId?A.modelId:"",description:A.description||"",sourceLabel:wr(A.source)}))}return l},y=l=>{if(!l)return null;let u=K(),v=u.find(A=>A.value.toLowerCase()===l.toLowerCase());if(v)return v;if(p){let A=Hn(l);if(A)return u.find(W=>W.group==="tier"&&W.value===A)||null}return null},B=l=>l?y(l)!==null:i,E=()=>{t.onChange?.(r,{isCustom:g||!!r&&!B(r),saveCustom:m})},D=()=>{L&&(L=!1,R="",T=-1,C&&(C.remove(),C=null),document.removeEventListener("mousedown",_,!0),document.removeEventListener("keydown",J,!0),window.removeEventListener("resize",X),Jn===D&&(Jn=null),O())},_=l=>{let u=l.target;u&&(e.contains(u)||C?.contains(u)||D())},J=l=>{L&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),D())},X=()=>{if(!C)return;let l=e.querySelector(".ms-trigger");if(!l)return;let u=l.getBoundingClientRect(),v=Math.max(u.width,280),A=Math.min(v,window.innerWidth-20),W=Math.max(10,Math.min(u.left,window.innerWidth-A-10)),b=window.innerHeight-u.bottom-12,H=u.top-12,M=b<220&&H>b,Y=Math.max(160,Math.min(340,M?H:b));C.style.width=`${A}px`,C.style.left=`${W}px`,M?(C.style.top="auto",C.style.bottom=`${window.innerHeight-u.top+4}px`):(C.style.bottom="auto",C.style.top=`${u.bottom+4}px`);let te=C.querySelector(".ms-list");te&&(te.style.maxHeight=`${Math.max(120,Y-92)}px`)},k=(l,u=!1)=>{r=l,g=u,u||(m=!1),D(),O(),E(),u&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},F=async()=>{let l=S();if(!(!l||h)){h=!0,O(),L&&q();try{let u=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[u.adapterName||l]:u.models||[]}),t.onModelsRefreshed?.(u.adapterName||l,u.models||[]),x(`已刷新 ${l} 模型列表（${(u.models||[]).length} 个）`)}catch(u){x(`刷新模型失败：${u.message}`)}finally{h=!1,O(),L&&q()}}},I=()=>{let l=R.trim().toLowerCase(),u=[];i&&(!l||o.toLowerCase().includes(l)||"默认".includes(l)||"留空".includes(l))&&u.push({type:"empty"});for(let v of K())(!l||v.displayName.toLowerCase().includes(l)||v.value.toLowerCase().includes(l)||v.description.toLowerCase().includes(l)||v.sourceLabel.toLowerCase().includes(l))&&u.push({type:"entry",entry:v});return u},q=()=>{if(!C)return;let l=C.querySelector(".ms-list");if(!l)return;let u=I();if(u.length===0){l.innerHTML=`<div class="ms-empty">未找到匹配「${s(R)}」的模型${f?"，可在下方手动输入自定义 ID":""}</div>`;return}let v={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},A=[],W=0,b=null;for(let H of u){if(H.type==="empty"){let Z=!g&&r==="",ae=W===T;A.push(`
          <button type="button" class="ms-option${Z?" is-selected":""}${ae?" is-highlighted":""}" data-ms-idx="${W}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(o)}</span>
            </div>
            ${Z?'<span class="ms-check">✓</span>':""}
          </button>
        `),W++;continue}let{entry:M}=H;M.group!==b&&(b=M.group,A.push(`<div class="ms-group-label">${s(v[M.group])}</div>`));let Y=!g&&r.toLowerCase()===M.value.toLowerCase(),te=W===T,N=M.tierKey?`<span class="ms-tier-tag tier-badge-${M.tierKey}">${s(M.tierKey.toUpperCase())}</span>`:"";A.push(`
        <button type="button" class="ms-option${Y?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${W}" data-ms-val="${s(M.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${N}
              <span class="ms-option-name">${s(M.displayName)}</span>
              ${M.subtitle?`<span class="ms-option-id mono">${s(M.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(M.sourceLabel)}</span>
            </div>
            ${M.description?`<div class="ms-option-desc">${s(M.description)}</div>`:""}
          </div>
          ${Y?'<span class="ms-check">✓</span>':""}
        </button>
      `),W++}l.innerHTML=A.join(""),l.querySelectorAll("[data-ms-val]").forEach(H=>{H.onclick=()=>{k(H.dataset.msVal??"",!1)}})},P=()=>{if(L){D();return}Jn&&Jn!==D&&Jn(),Jn=D,L=!0,R="",T=-1;let l=$(),u=!!l?.capabilities?.supportsDynamicModelSync,v=S();C=document.createElement("div"),C.className="ms-dropdown",C.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(l?.displayName||v||"")} 模型名称或 ID..." />
        ${u?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(l?.displayName||v)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${f?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(C),q(),X(),O();let A=C.querySelector(".ms-search-input");A.oninput=()=>{R=A.value,T=0,q()},A.onkeydown=H=>{let M=I();if(H.key==="ArrowDown")H.preventDefault(),M.length>0&&(T=(T+1)%M.length,q(),C?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(H.key==="ArrowUp")H.preventDefault(),M.length>0&&(T=T<=0?M.length-1:T-1,q(),C?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(H.key==="Enter"){H.preventDefault();let Y=M[T>=0?T:0];Y?k(Y.type==="empty"?"":Y.entry.value,!1):f&&R.trim()&&k(R.trim(),!0)}};let W=C.querySelector(".ms-dropdown-refresh");W&&(W.onclick=()=>{F()});let b=C.querySelector(".ms-custom-trigger");b&&(b.onclick=()=>{let H=R.trim()||r;k(H,!0)}),window.setTimeout(()=>A.focus(),0),document.addEventListener("mousedown",_,!0),document.addEventListener("keydown",J,!0),window.addEventListener("resize",X)},O=()=>{let u=!!$()?.capabilities?.supportsDynamicModelSync,v=y(r),A="";g?A=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(r||"手动输入中...")}</span></span>`:r?v?A=`
        <span class="ms-trigger-text">
          ${v.tierKey?`<span class="ms-tier-tag tier-badge-${v.tierKey}">${s(v.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(v.displayName)}</span>
          ${v.subtitle?`<span class="ms-trigger-id mono">${s(v.subtitle)}</span>`:""}
        </span>
      `:A=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(r)}</span><span class="ms-option-source">自定义</span></span>`:A=`<span class="ms-trigger-text ms-trigger-placeholder">${s(i?o:d)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${L?" is-open":""}" aria-expanded="${L?"true":"false"}">
          ${A}
          <span class="ms-chevron">▾</span>
        </button>
        ${u?`<button type="button" class="btn btn-sm ms-refresh-btn${h?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${h?"disabled":""}>${ye("refresh",13)}</button>`:""}
      </div>
      ${f&&g?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(r)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${c?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${m?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let W=e.querySelector(".ms-trigger");W.onclick=()=>P();let b=e.querySelector(".ms-refresh-btn");b&&(b.onclick=()=>{F()});let H=e.querySelector(".ms-custom-input");H&&(H.oninput=()=>{r=H.value.trim(),E()});let M=e.querySelector(".ms-save-custom-cb");M&&(M.onchange=()=>{m=M.checked,E()});let Y=e.querySelector(".ms-back-picker-btn");Y&&(Y.onclick=()=>{g=!1,m=!1,O(),P()})};return O(),{getValue:()=>r.trim(),isCustomValue:()=>g||!!r.trim()&&!B(r.trim()),shouldSaveCustom:()=>g&&m,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(p=l.includeTierOptions),l.allowEmpty!==void 0&&(i=l.allowEmpty),l.value!==void 0&&(r=l.value,g=!1,m=!1),O(),L&&q()},destroy(){D(),e.innerHTML=""}}}function po(e,t,n){let a=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),p=document.getElementById("batchEditForm"),f=document.getElementById("bePriority"),c=document.getElementById("bePriorityHint"),d=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),m=document.getElementById("beWorkflowId"),h=document.getElementById("beWorkflowMeta"),L=document.getElementById("beClearWorkflow"),R=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),C=document.getElementById("beRequireWalkthrough"),S=document.getElementById("bePreset"),$=document.getElementById("beParentTask"),U=document.getElementById("beModelMode"),K=document.getElementById("beTierShortcutHost"),y=document.getElementById("beModelCustomWrap"),B=document.getElementById("beAdapter"),E=document.getElementById("beModelSelectorHost"),D=document.getElementById("beModelHint"),_=document.getElementById("beTagMode"),J=document.getElementById("beTagPickerWrap"),X=document.getElementById("beTagPicker"),k=document.getElementById("bePublishDraftsWrap"),F=document.getElementById("bePublishDrafts"),I=document.getElementById("bePublishDraftsLabel"),q=document.getElementById("beChangeSummary"),P=document.getElementById("submitBatchEditBtn"),O=null,l=[],u="keep",v=null,A=new Set,W=null,b=[],H=[],M=0,Y=()=>{let re=N();return re.length>0&&re.every(ie=>!!ie.workflowRunId)},te=async re=>{try{let ce=N().some(He=>He.executionMode==="Workflow"||!!He.workflowId),pe=d.value==="Workflow"||d.value===""&&ce;g.classList.toggle("hidden",!pe);let Se=Y();if(d.disabled=Se,m.disabled=Se||L.checked,L.disabled=Se||d.value==="Workflow",d.value==="Workflow"&&(L.checked=!1),!pe){h.textContent="",R.classList.add("hidden"),R.innerHTML="";return}let Te=++M,Ee=re!==void 0?re||"":m.value;try{b=await mn(e,O?.activeRepositoryId)}catch{b=[]}if(Te!==M)return;m.innerHTML=pn(b,Ee,"— 保持各工单原样 —"),m.value=Ee;let he=b.find(He=>He.canonicalRef===Ee);if(h.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Ee||L.checked){H=[],R.classList.add("hidden"),R.innerHTML="";return}R.classList.remove("hidden"),R.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{H=await fn(e,Ee)}catch{H=[]}if(Te!==M)return;R.innerHTML=In(H,{},Se,"be"),fe()}catch{}},N=()=>l.filter(re=>re.status!=="Done"&&re.status!=="Cancelled"),Z=(re,ie)=>{let ce=re?.closest(".field");ce&&ce.classList.toggle("is-batch-modified",ie)},ae=()=>{if(U.value=u,y.classList.toggle("hidden",u!=="custom"),Z(U,u!=="keep"),O){let ie=kt(O),ce=O.config?.defaultModel||"pro";u==="keep"?D.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":u==="default"?D.textContent=`将重置为跟随默认配置（当前：${ie} / ${ce}），后续默认模型变更时未开始工单会自动同步。`:u==="tier"&&v?D.textContent=`将绑定至用户级 ${v.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:D.textContent="将统一设为下方指定的具体运行环境与模型。"}Bn(K,O,{adapterName:u==="custom"?B.value:"auto",model:u==="tier"?v||"":u==="custom"&&W?.getValue()||""},{onSelectTier:(ie,ce)=>{u="tier",v=ie,ce.isConfigured||x(`${ie.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ae(),fe()},onOpenTierConfig:n?()=>n():void 0});let re=K.querySelector(".tier-shortcut-bar");if(re){let ie=document.createElement("button");ie.type="button",ie.className=`btn btn-xs${u==="keep"?" btn-primary":""}`,ie.textContent=u==="keep"?"✓ 保持原样":"保持原样",ie.onclick=()=>{u="keep",v=null,ae(),fe()},re.prepend(ie);let ce=document.createElement("button");ce.type="button",ce.className=`btn btn-xs${u==="default"?" btn-primary":""}`,ce.textContent=u==="default"?"✓ 跟随默认":"跟随默认",ce.onclick=()=>{u="default",v=null,ae(),fe()},re.appendChild(ce)}},V=(re,ie)=>{if(!O)return;let ce=O.modelsByAdapter?.[re]||[],pe=ie||ce[0]?.modelId||"";W?W.setState({boardState:O,adapterName:re,value:pe}):W=Ft(E,{transport:e,boardState:O,adapterName:re,value:pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{fe()}})},le=()=>{let re=_.value;if(J.classList.toggle("hidden",!re),Z(_,!!re),!re||!O)return;let ie=an(O.snapshot?.tags||[]);if(ie.length===0){X.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}X.innerHTML=ie.map(({tag:ce,depth:pe})=>{let Se=A.has(ce.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${Se} />
          <span class="color-dot" style="background:${s(ce.color)};"></span>
          <span>${s(ce.name)}</span>
        </label>
      `}).join(""),X.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let pe=Number(ce.value);ce.checked?A.add(pe):A.delete(pe),fe()}})},we=()=>{let ie={taskIds:N().map(Te=>Te.id)},ce=[],pe=f.value.trim();if(pe!==""&&(ie.priority=Number(pe),ce.push(`优先级 → P${pe}`)),Z(f,pe!==""),d.value){ie.executionMode=d.value;let Te=d.value==="PlanOnly"?"仅制定方案":d.value==="Workflow"?"工作流编排":"自动开发";ce.push(`执行模式 → ${Te}`)}if(Z(d,!!d.value),L.checked&&!L.disabled)ie.clearWorkflowId=!0,ie.clearWorkflowInputs=!0,ce.push("清空工作流绑定");else if(m.value&&!g.classList.contains("hidden")&&(ie.workflowId=m.value,ce.push(`工作流 → ${m.value}`),!Y())){let Te=En(jt(R));Te&&(ie.workflowInputs=Te,ce.push(`工作流参数 (${Object.keys(Te).length} 项)`))}if(Z(m,!!(m.value||L.checked)),T.value&&(ie.autoMerge=T.value==="true",ce.push(`交付方式 → ${ie.autoMerge?"验证合入主干":"仅保留分支"}`)),Z(T,!!T.value),C.value&&(ie.requireWalkthrough=C.value==="true",ce.push(`Walkthrough → ${ie.requireWalkthrough?"必须提交":"不强制"}`)),Z(C,!!C.value),u==="default")ie.useDefaultModel=!0,ce.push("模型 → 跟随默认");else if(u==="tier"&&v)ie.adapterName="auto",ie.model=v,ce.push(`模型 → ${v.toUpperCase()} 档位`);else if(u==="custom"){let Te=W?.getValue()?.trim()||"";B.value&&Te&&(ie.adapterName=B.value,ie.model=Te,ce.push(`模型 → ${B.value} / ${Te}`))}S.value&&(ie.verifyPreset=S.value,ce.push(`验证预设 → ${S.value}`)),Z(S,!!S.value),$.value==="__clear__"?(ie.clearParentTaskId=!0,ce.push("所属父工单 → 设为顶层")):$.value&&(ie.parentTaskId=Number($.value),ce.push(`所属父工单 → #${$.value}`)),Z($,!!$.value);let Se=_.value;return Se==="replace"?(ie.tagIds=[...A],ce.push(`标签覆盖 (${A.size} 项)`)):Se==="add"&&A.size>0?(ie.addTagIds=[...A],ce.push(`追加标签 (+${A.size})`)):Se==="remove"&&A.size>0&&(ie.removeTagIds=[...A],ce.push(`移除标签 (-${A.size})`)),F.checked&&!k.classList.contains("hidden")&&(ie.publishDrafts=!0,ce.push("同时发布草稿工单")),{payload:ie,labels:ce}},fe=()=>{let re=N(),{labels:ie}=we();if(re.length===0){q.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",P.disabled=!0;return}if(ie.length===0){q.textContent=`尚未改动任何字段（共 ${re.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,P.disabled=!0;return}q.textContent=`将更新 ${re.length} 条工单的 ${ie.length} 项改动：${ie.join(" · ")}（其余字段维持各工单原样）。`,P.disabled=!1};f.oninput=fe,d.onchange=()=>{te(),fe()},m.onchange=()=>{te(m.value),fe()},L.onchange=()=>{te(),fe()},R.oninput=fe,T.onchange=fe,C.onchange=fe,S.onchange=fe,$.onchange=fe,F.onchange=fe,U.onchange=()=>{let re=U.value;if(u=re,re==="tier"&&!v?v="pro":re!=="tier"&&(v=null),re==="custom"&&O){let ie=B.value||kt(O),ce=O.modelsByAdapter?.[ie]||[];V(ie,W?.getValue()||ce[0]?.modelId||O.config?.defaultModel||"pro")}ae(),fe()},B.onchange=()=>{let re=B.value,ie=W?.getValue()||"",ce=O?.modelsByAdapter?.[re]||[],pe=ce.some(Se=>Se.modelId.toLowerCase()===ie.toLowerCase());V(re,pe?ie:ce[0]?.modelId||ie),fe()},_.onchange=()=>{le(),fe()};let ne=(re,ie)=>{O=re,l=[...ie],u="keep",v=null,A=new Set;let ce=N(),pe=l.length-ce.length,Se=ce.filter(Re=>Re.status==="Draft").length,Te=ce.filter(Re=>!!Re.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${l.length} 条）`;let Ee=l.slice(0,12).map(Re=>`#${Re.id}`).join("、");i.textContent=`${Ee}${l.length>12?` 等共 ${l.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];pe>0&&he.push(`包含 ${pe} 条已终结工单，提交时将自动跳过，仅更新其余 ${ce.length} 条未终结工单。`),Te>0&&he.push(`其中 ${Te} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(o.textContent=`提示：${he.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),p.reset(),f.value="";let He=[...new Set(ce.map(Re=>Re.priority))];He.length===1?c.textContent=`当前一致：P${He[0]}（留空保持原样）`:He.length>1?c.textContent=`当前混合：P${Math.min(...He)} ~ P${Math.max(...He)}（留空保持各自原样）`:c.textContent="留空保持各工单原样",d.value="",m.innerHTML='<option value="">— 保持各工单原样 —</option>',m.value="",L.checked=!1,H=[],T.value="",C.value="",B.innerHTML=(re.adapters||[]).map(Re=>`<option value="${s(Re.name)}">${s(Re.displayName||Re.name)} (${Re.isAvailable?"就绪":"未连"})</option>`).join(""),B.value=kt(re);let Pe=[...new Set(["default",...re.config?.verifyPresets||[],"skip"])];S.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Pe.map(Re=>`<option value="${s(Re)}">${Re==="default"?"默认验证":Re==="skip"?"跳过验证":s(Re)}</option>`)].join(""),S.value="";let Ke=new Set(l.map(Re=>Re.id)),ot=(re.snapshot?.tasks||[]).filter(Re=>!Re.isArchived&&!Ke.has(Re.id)&&Re.status!=="Cancelled");$.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...ot.map(Re=>`<option value="${Re.id}">#${Re.id} [${s(xt[Re.status]||Re.status)}] ${s(Re.title)}</option>`)].join(""),$.value="",_.value="",J.classList.add("hidden"),Se>0?(k.classList.remove("hidden"),F.checked=!1,I.textContent=`同时发布其中 ${Se} 条草稿工单进入调度`):(k.classList.add("hidden"),F.checked=!1),ae(),te(""),fe(),ze("batchEditModal")},ue=()=>{W?.destroy(),W=null,l=[],Fe("batchEditModal")};return Ye({id:"batchEditModal",onClose:ue}),document.getElementById("closeBatchEditModalBtn").onclick=ue,document.getElementById("cancelBatchEditBtn").onclick=ue,p.addEventListener("submit",re=>{re.preventDefault(),(async()=>{try{let{payload:ie,labels:ce}=we();if(ie.taskIds.length===0){x("没有可编辑的未终结工单");return}if(ce.length===0){x("请至少修改一个字段后再保存");return}if(u==="custom"){let Se=!!W?.isCustomValue(),Te=!!W?.shouldSaveCustom();Se&&Te&&ie.adapterName&&ie.model&&await e.saveModel(ie.adapterName,ie.model,ie.model,"批量编辑时保存的自定义模型")}P.disabled=!0,P.textContent="正在应用...";let pe=await e.batchUpdateTasks(ie);if(pe.failedTasks&&pe.failedTasks.length>0){let Se=pe.failedTasks[0];x(`${pe.message}（例如 #${Se.taskId}：${Se.error}）`)}else x(pe.message||`已批量更新 ${pe.updatedCount} 条工单`);ue(),await t(pe.updatedCount>0)}catch(ie){x(`批量修改失败：${ie.message}`)}finally{P.disabled=!1,P.textContent="应用批量修改"}})()}),{open:ne,refresh:re=>{O=re,a.classList.contains("hidden")||(W?.setState({boardState:re}),ae())},close:ue}}function mo(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function fo(e,t){if(e.length<=1)return{nodes:e.map(B=>({task:B,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(B.dependencyIds||[]).filter(E=>E!==B.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(B=>B.id)),a=new Map(e.map(B=>[B.id,B])),r=new Map,i=new Map,o=new Map,p=new Map,f=new Map;for(let B of e)r.set(B.id,[]),i.set(B.id,[]),o.set(B.id,[]),p.set(B.id,0),f.set(B.id,[]);let c=new Map,d=(B,E)=>{let D=c.get(B);if(D)return D;if(E.has(B))return new Set;E.add(B);let _=new Set,J=t?.get(B);if(J)for(let X of J.dependencyIds||[])if(n.has(X))_.add(X);else for(let k of d(X,E))_.add(k);return E.delete(B),c.set(B,_),_},g=!1;for(let B of e){let E=new Set,D=r.get(B.id),_=i.get(B.id),J=o.get(B.id);for(let X of B.dependencyIds||[])if(X!==B.id){if(n.has(X))D.includes(X)||D.push(X),E.add(X);else if(J.includes(X)||J.push(X),t){let k=d(X,new Set);for(let F of k)F!==B.id&&!D.includes(F)&&!_.includes(F)&&(_.push(F),E.add(F))}}for(let X of E)g=!0,f.get(X).push(B.id),p.set(B.id,(p.get(B.id)||0)+1)}let m=new Map,h=[];for(let B of e)m.set(B.id,0),(p.get(B.id)||0)===0&&h.push(B);let L=()=>{h.sort((B,E)=>(m.get(B.id)||0)-(m.get(E.id)||0)||mo(B,E))};L();let R=[];for(;h.length>0;){let B=h.shift();R.push(B.id);let E=m.get(B.id)||0,D=!1;for(let _ of f.get(B.id)||[]){let J=Math.max(m.get(_)||0,E+1);m.set(_,J);let X=(p.get(_)||0)-1;p.set(_,X),X===0&&(h.push(a.get(_)),D=!0)}D&&L()}let T=new Set(R),C=R.reduce((B,E)=>Math.max(B,m.get(E)||0),0),S=e.filter(B=>!T.has(B.id)),$=S.length>0;$&&S.sort((B,E)=>(p.get(B.id)||0)-(p.get(E.id)||0)||mo(B,E));let U=[];for(let B of R)U.push({task:a.get(B),waveIndex:m.get(B)||0,inSiblingDeps:r.get(B)||[],indirectSiblingDeps:i.get(B)||[],externalDeps:o.get(B)||[],inCycle:!1});let K=R.length>0?C+1:0;for(let B of S)U.push({task:B,waveIndex:K,inSiblingDeps:r.get(B.id)||[],indirectSiblingDeps:i.get(B.id)||[],externalDeps:o.get(B.id)||[],inCycle:!0});let y=U.length>0?Math.max(...U.map(B=>B.waveIndex))+1:0;return{nodes:U,waveCount:y,hasInternalDeps:g,hasCycle:$}}function go(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=a.startsWith("/")?a.slice(1).split("/"):[...r,...a.split("/")],o=[];for(let p of i)if(!(!p||p===".")){if(p===".."){if(o.length===0)return null;o.pop();continue}o.push(p)}return o.length>0?o.join("/"):null}function ho(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Dn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(i,o)=>{let p=n.length;return n.push(`<code>${s(o)}</code>`),`\0CODE${p}\0`}),r=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,p,f)=>{let c=r.length,d=go(t,p),g=s(o||""),m=f?` title="${s(f)}"`:"";return d?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(d)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):ho(p)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${s(p)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${g||s(p)}]</span>`),`\0MEDIA${c}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,p,f)=>{let c=r.length,d=s(o),g=f?` title="${s(f)}"`:"",m=go(t,p);return m?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(m)}"${g}>${d}</a>`):ho(p)?r.push(`<a href="${s(p)}" target="_blank" rel="noopener noreferrer"${g}>${d}</a>`):p.startsWith("#")?r.push(`<a href="${s(p)}"${g}>${d}</a>`):r.push(`<span class="md-file-ref"${g}>${d} <span class="text-faint mono">(${s(p)})</span></span>`),`\0MEDIA${c}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),a}function Ba(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function vo(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Ba(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Zn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<a.length;){let o=a[i];if(!o.trim()){i++;continue}let p=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(p){let d=p[1],g=p[2]||"",m=[];for(i++;i<a.length&&!new RegExp(`^\\s*${d[0]}{${d.length},}\\s*$`).test(a[i]);)m.push(a[i]),i++;i<a.length&&i++;let h=g?`<div class="md-code-head"><span>${s(g)}</span></div>`:"";r.push(`<div class="md-code-block">${h}<pre><code>${s(m.join(`
`))}</code></pre></div>`);continue}let f=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(f){let d=f[1].length;r.push(`<h${d}>${Dn(f[2],n)}</h${d}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let d=[];for(;i<a.length&&/^\s*>\s?/.test(a[i]);)d.push(a[i].replace(/^\s*>\s?/,"")),i++;let g=d[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let m=g[1].toUpperCase(),h={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},L=[g[2],...d.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${m.toLowerCase()}"><div class="md-alert-title">${h[m]||m}</div><div class="md-alert-body">${Zn(L,t)}</div></div>`)}else r.push(`<blockquote>${Zn(d.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<a.length&&vo(a[i+1])){let d=Ba(o);i+=2;let g=[];for(;i<a.length&&a[i].trim()&&a[i].includes("|");)g.push(Ba(a[i])),i++;let m=d.map(L=>`<th>${Dn(L,n)}</th>`).join(""),h=g.map(L=>`<tr>${d.map((R,T)=>`<td>${Dn(L[T]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${m}</tr></thead><tbody>${h}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*[-*+]\s+/.test(a[i]);){let g=a[i].replace(/^\s*[-*+]\s+/,""),m=g.match(/^\[( |x|X)\]\s+(.*)$/);if(m){let h=m[1].toLowerCase()==="x";d.push(`<li class="md-task-item"><input type="checkbox" disabled ${h?"checked":""} /> <span>${Dn(m[2],n)}</span></li>`)}else d.push(`<li>${Dn(g,n)}</li>`);i++}r.push(`<ul>${d.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*\d+\.\s+/.test(a[i]);){let g=a[i].replace(/^\s*\d+\.\s+/,"");d.push(`<li>${Dn(g,n)}</li>`),i++}r.push(`<ol>${d.join("")}</ol>`);continue}let c=[];for(;i<a.length&&a[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[i])&&!/^#{1,6}\s+/.test(a[i])&&!/^\s*>\s?/.test(a[i])&&!/^\s*[-*+]\s+/.test(a[i])&&!/^\s*\d+\.\s+/.test(a[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[i])&&!(a[i].includes("|")&&i+1<a.length&&vo(a[i+1]));)c.push(a[i]),i++;r.push(`<p>${c.map(d=>Dn(d,n)).join("<br/>")}</p>`)}return r.join(`
`)}var kr=25*1024*1024;function ws(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function wo(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function yo(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=$r(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${a}${r}`,{type:e.type||"application/octet-stream"})}function $r(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function es(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let r=a.getAsFile();r&&r.size>0&&t.push(yo(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(yo(a))}return t}function Sr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function ks(e,t,n){let a=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){x(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){x(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>kr){x(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let p=await t.uploadAttachment(o,{taskId:n?.taskId});a.push(p),i++}return a}function Pa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(c=>c.isImage),r=e.filter(c=>!c.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",p=a.length>0?`
      <div class="att-image-grid ${o}">
        ${a.map(c=>{let d=t.getCachedAttachmentPreviewUrl(c),g=d?`src="${s(d)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(c.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(c.id)}" title="点击放大预览 ${s(c.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(c.id)}" ${g} alt="${s(c.fileName)}" loading="lazy" />
                ${d?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(c.fileName)} (${ws(c.sizeBytes)})">${s(c.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(c.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(c.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(c.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",f=r.length>0?`
      <div class="att-file-list">
        ${r.map(c=>`
          <div class="att-file-row" data-att-id="${s(c.id)}">
            <span class="att-file-icon">${wo(c)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(c.fileName)}">${s(c.fileName)}</span>
              <span class="att-size">${ws(c.sizeBytes)} · ${s(c.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(c.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(c.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(c.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${p}${f}</div>`}function Gs(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${wo(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ws(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${r}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ws(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Tr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=a.get(i);if(!o||!o.isImage)return;let p=n.getCachedAttachmentPreviewUrl(o);if(p){r.getAttribute("src")!==p&&(r.src=p),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(f=>{r.src=f,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let f=r.parentElement?.querySelector(".att-img-loading");f&&(f.textContent="预览失败")}))})}function ts(e,t,n,a){let r=new Map(t.map(i=>[i.id,i]));Tr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=r.get(i.dataset.attPreview||"");p&&(p.isImage?$s(p,n):n.downloadAttachment(p).catch(f=>x(`下载失败：${f.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=r.get(i.dataset.attCopyPath||"");p&&bt(p.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=r.get(i.dataset.attDownload||"");p&&n.downloadAttachment(p).catch(f=>x(`下载失败：${f.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=r.get(i.dataset.attDelete||"");p&&Promise.resolve(a.onDelete(p)).catch(f=>x(`删除失败：${f.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=r.get(i.dataset.attRemovePending||"");p&&Promise.resolve(a.onRemovePending(p)).catch(f=>x(`移除失败：${f.message}`))}})}var bo=!1;function $s(e,t,n){let a=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),p=document.getElementById("lightboxCopyPathBtn"),f=document.getElementById("lightboxDownloadBtn"),c=document.getElementById("closeLightboxBtn");if(!a||!r||!i||!o)return;i.textContent=`${e.fileName} (${ws(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let d=n||t.getCachedAttachmentPreviewUrl(e);d?r.src=d:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{r.src=m}).catch(m=>{x(`加载图片预览失败：${m.message}`)}));let g=()=>{Fe("imageLightbox")};bo||(bo=!0,Ye({id:"imageLightbox",onClose:g})),c&&(c.onclick=g),p&&(p.onclick=()=>bt(e.storagePath,"已复制图片本地路径")),f&&(f.onclick=()=>{t.downloadAttachment(e).catch(m=>x(`下载失败：${m.message}`))}),ze("imageLightbox")}function Pn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let r=Sr(a.dataTransfer);r.length>0&&t(r)}}function Qs(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,r=0;for(let p of e)p.status==="Done"?t++:p.status==="Cancelled"?n++:p.status==="Failed"?a++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:a,completionPercent:o}}function Ys(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let p=o.join(" · "),f=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",c=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(p)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(c)} (${n}%)</span>
        ${f}
      </span>
    `;if(t==="detail"){let d=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&d.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&d.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&d.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(p)}">
        <div class="subtask-progress-head">
          <span>${d.join(" · ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(p)}">
      <div class="subtask-progress-head">
        <span>子单 ${s(c)} ${f}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function ko(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function $o(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function So(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function To(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/n*100,i=1/n*100,p=t.find(c=>c.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&p>0&&e.currentStepStartedAtUtc){let c=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),d=Math.min(.95,Math.max(.08,c/p));return{pct:Math.min(97,Math.max(5,Math.round(r+i*d))),basePct:r,spanPct:i,currentStepEstMs:p}}let f=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:r,spanPct:i,currentStepEstMs:p}}function Ss(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return mt(Math.max(0,(a-n)/1e3))}function xr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${dt(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${dt(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(r)}${s(i)}</span>`}).join("")}
    </div>
  `}function Js(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(d,g)=>`<span class="merge-stage-seg ${g+1<r?"is-done":g+1===r?"is-active":""}"></span>`).join(""),o=Ss(e.startedAtUtc),p=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${dt(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",c=n&&n.status==="Running"?Ts(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(p)}">${s(o)}${s(p)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${f}
      </div>
      ${c}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${dt(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Ts(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=So(e);if(e.status==="Running"){let i=To(e),o=e.totalStepCount||e.plannedSteps?.length||0,p=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),f=o>0?`${p}/${o}`:"执行中",d=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,g=e.startedAtUtc||"",m=e.estimatedTotalMs||0,h=Ss(g),L=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${dt(e.estimatedRemainingMs)}`:"",R=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${r} ${f}
当前命令：${e.currentStepCommand||d}`)}">
        <div class="test-progress-head">
          <span>${s(r)} · <strong>${s(d)}</strong> (${s(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(g)}"
            data-live-est-ms="${m>0?m:""}">${s(h)}${s(L)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${R}"
            style="width:${i.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?xr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${dt(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${r}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(r)}排队 <strong>${s(i)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",o=Ss(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function xo(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(p,f)=>`<span class="merge-stage-seg ${f+1<a?"is-done":f+1===a?"is-active":""}"></span>`).join(""),i=Ss(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${dt(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${dt(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Mo(e){if(!e)return"";let t=So(e),n=To(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=Ss(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",p=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,c=f?`
      <div class="test-step-list">
        ${f.map(g=>{let m=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",h=g.status==="Succeeded"?"✓":g.status==="Running"?"⟳":g.status==="Failed"?"✕":"○",L="";if(g.actualDurationMs)L=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` · exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let R=g.estimatedDurationMs?` / 预计 ~${dt(g.estimatedDurationMs)}`:"";L=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(R)}">进行中${s(R)}</span>`}else g.estimatedDurationMs?L=`预计 ~${dt(g.estimatedDurationMs)}`:L=g.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${m}" title="${s(g.command)}">
              <span>${h} [${g.index}] <strong>${s(g.shortLabel)}</strong> <span class="text-faint mono">${s(g.command)}</span></span>
              <span class="test-progress-meta">${L}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,m)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"✓":"✕"} [${m+1}] ${s(g.command)}</span>
              <span class="test-progress-meta">exit=${g.exitCode} · ${(g.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",d=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${dt(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${dt(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(o)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${i?` · ${s(i)}`:""}${s(d)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${s(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${s(e.filter)}</code>`:""}${a>0?` · 步骤 ${r}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${p}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(e.logFilePath)}">日志：${s(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${s(e.runId)}">📋 查看测试日志</button>
          </div>
        `:""}
        ${c}
      </div>
    </div>
  `}function Jt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function ns(e){return e==="$escalate"||e==="$fail"}function Xs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Io(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Eo(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Bo(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],r=new Set(a.map(S=>S.id)),i=new Set((e.exits||[]).map(S=>S.trim()).filter(Boolean)),o=new Map,p=new Map;for(let S of t){if(!S.stepId)continue;let $=S.stepId.split("/")[0];S.isWarning?p.set($,(p.get($)||0)+1):o.set($,(o.get($)||0)+1)}let f=[],c=[],d=0,g=(S,$,U,K,y,B,E,D=!1)=>{let _=(U||"").trim();if(!_)return;if(ns(_)){S.escapeBadges.push({label:K==="onMaxIterations"?`超限→${_}`:`${Xs(K,y,E)||K}→${_}`,target:_,kind:_==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(_)&&!r.has(_)){S.escapeBadges.push({label:`出口:${_}`,target:_,kind:"max_iter"});return}if(K==="onMaxIterations"){S.escapeBadges.push({label:`超限→${_}`,target:_,kind:"max_iter"});return}if(!r.has(_))return;let{isHappy:J,isFail:X}=Io(K,B);c.push({id:`e_${d++}_${$}_${_}`,from:$,to:_,kind:K,label:Xs(K,y,E),branchName:y||null,exitName:E||null,isHappy:J,isFail:X,isLoopEdge:!1,maxIterations:S.maxIterations,startsNewRound:D})};for(let S of a){let $=Jt(S.kind),U=(S.mode||"").trim().toLowerCase(),K=$==="parallel"?(S.parallelBranches||[]).map(B=>({id:B.id,compiledId:`${S.id}/${B.id}`,title:B.title||null,model:B.model||e.defaults?.model||null,adapter:B.adapter||e.defaults?.adapter||null,when:B.when||null})):void 0,y={id:S.id,label:S.title?.trim()||S.id,kind:$,isEntry:S.id===e.entry,isTerminal:$==="deliver",model:S.model||e.defaults?.model||null,workspace:S.workspace||e.defaults?.workspace||null,session:S.session||e.defaults?.session||null,skills:(S.skills&&S.skills.length>0?S.skills:e.defaults?.skills)||[],exitCheckCount:Eo(S),verifyMode:$==="verify"?S.verifyMode||U||"test_queue":null,deliverMode:$==="deliver"?S.deliverMode||U||"auto":null,publishMode:$==="publish"?S.publishMode||U||"push_branch":null,targetBranch:S.targetBranch||null,when:S.when||null,uses:S.uses||null,joinMode:$==="parallel"?S.joinMode||"all":null,parallelBranches:K,parallelBranchIds:K?.map(B=>B.compiledId),checkpoint:S.checkpoint&&S.checkpoint.toLowerCase()!=="none"?S.checkpoint:null,includeDiff:S.includeDiff&&S.includeDiff.toLowerCase()!=="none"?S.includeDiff:null,resourceLock:S.resourceLock?.trim()||null,maxIterations:S.maxIterations??null,onMaxIterations:S.onMaxIterations||null,escapeBadges:[],danglingEdges:n[S.id]||[],errorCount:o.get(S.id)||0,warningCount:p.get(S.id)||0};if(S.onMaxIterations&&g(y,S.id,S.onMaxIterations,"onMaxIterations"),$==="agent"||$==="parallel")g(y,S.id,S.next,"next");else if($==="approval")g(y,S.id,S.onApprove,"onApprove"),g(y,S.id,S.onReject,"onReject");else if($==="verify"||$==="publish")g(y,S.id,S.onPass,"onPass"),g(y,S.id,S.onFail,"onFail");else if($==="decision")for(let B of S.branches||[])g(y,S.id,B.target,"decisionBranch",B.name,B.role,null,!!B.startsNewRound);else if($==="deliver")g(y,S.id,S.onMergeFail,"onMergeFail");else if($==="subflow"){for(let[B,E]of Object.entries(S.exits||{}))g(y,S.id,E,"subflowExit",null,B==="fail"?"fail":"pass",B);S.next&&Object.keys(S.exits||{}).length===0&&g(y,S.id,S.next,"next")}f.push(y)}let m=new Map;for(let S of c){let $=m.get(S.from)||[];$.push(S),m.set(S.from,$)}for(let S of m.values())S.sort(($,U)=>$.isHappy===U.isHappy?0:$.isHappy?-1:1);let h=new Set,L=new Set,R=[],T=new Map,C=S=>{h.add(S),L.add(S),R.push(S);for(let $ of m.get(S)||[])if(L.has($.to)){$.isLoopEdge=!0,$.isBoundedLoopEdge=!!$.maxIterations;let U=R.indexOf($.to);if(U>=0){let K=new Set(R.slice(U));for(let y of K){let B=T.get(y)||new Set;for(let E of K)B.add(E);T.set(y,B)}}}else h.has($.to)||C($.to);R.pop(),L.delete(S)};e.entry&&r.has(e.entry)&&C(e.entry);for(let S of f)h.has(S.id)||C(S.id);return{entryId:e.entry||f[0]?.id||"",nodes:f,edges:c,subflowDomains:[],loopCycleMap:T}}function Wn(e,t,n=[]){let a=new Map;for(let m of t?.steps||[])a.set(m.id,m);let r=new Map;for(let m of e.subflowDomains||[])r.set(m.domainId,m);let i=new Map,o=new Map;for(let m of n)m.stepId&&(m.isWarning?o.set(m.stepId,(o.get(m.stepId)||0)+1):i.set(m.stepId,(i.get(m.stepId)||0)+1));let p=new Map,f=[];for(let m of e.nodes||[]){let h=a.get(m.id)||(m.localStepId?a.get(m.localStepId):void 0),L=Jt(m.kind),R=m.subflowDomainId?r.get(m.subflowDomainId):void 0,T=new Map((h?.parallelBranches||[]).map(U=>[U.id,U])),C=m.parallelBranchIds&&m.parallelBranchIds.length>0?m.parallelBranchIds:(h?.parallelBranches||[]).map(U=>`${m.id}/${U.id}`),S=L==="parallel"?C.map(U=>{let K=U.includes("/")?U.slice(U.lastIndexOf("/")+1):U,y=T.get(K);return{id:K,compiledId:U,title:y?.title||null,model:y?.model||t?.defaults?.model||null,adapter:y?.adapter||t?.defaults?.adapter||null,when:y?.when||null}}):void 0,$={id:m.id,label:m.title||m.label||m.localStepId||m.id,kind:L,isEntry:m.isEntry||m.id===e.entryStepId,isTerminal:m.isTerminal||L==="deliver",model:h?.model||t?.defaults?.model||null,workspace:m.workspace||h?.workspace||null,session:m.session||h?.session||null,skills:h?.skills||[],exitCheckCount:Eo(h),verifyMode:m.verifyMode||null,deliverMode:m.deliverMode||null,publishMode:m.publishMode||null,targetBranch:h?.targetBranch||null,when:m.when||h?.when||null,joinMode:L==="parallel"?m.joinMode||h?.joinMode||"all":null,parallelBranches:S,parallelBranchIds:L==="parallel"?C:void 0,checkpoint:m.checkpoint||(h?.checkpoint&&h.checkpoint.toLowerCase()!=="none"?h.checkpoint:null),includeDiff:m.includeDiff||(h?.includeDiff&&h.includeDiff.toLowerCase()!=="none"?h.includeDiff:null),resourceLock:m.resourceLock||h?.resourceLock||null,maxIterations:m.maxIterations??null,onMaxIterations:m.onMaxIterations||null,subflowDomainId:m.subflowDomainId||null,subflowRef:R?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(m.id)||0,warningCount:o.get(m.id)||0};f.push($),p.set($.id,$)}let c=[],d=0;for(let m of e.edges||[]){let h=p.get(m.fromStepId);if(!h)continue;let L=(m.kind||"").toLowerCase();if(L==="onmaxiterations"||L==="onbudgetexceeded"||ns(m.toStepId)){let C=m.toStepId,S=L==="onmaxiterations"?`超限→${C}`:L==="onbudgetexceeded"?`超预算→${C}`:`${Xs(m.kind,m.branchName,m.sourceSubflowExit)||m.kind}→${C}`;h.escapeBadges.some($=>$.label===S)||h.escapeBadges.push({label:S,target:C,kind:C==="$escalate"?"escalate":C==="$fail"?"fail":"max_iter"});continue}if(!p.has(m.toStepId))continue;let{isHappy:R,isFail:T}=Io(m.kind,m.decisionRole);c.push({id:`pe_${d++}_${m.fromStepId}_${m.toStepId}`,from:m.fromStepId,to:m.toStepId,kind:m.kind,label:Xs(m.kind,m.branchName,m.sourceSubflowExit),branchName:m.branchName||null,exitName:m.sourceSubflowExit||null,isHappy:R,isFail:T,isLoopEdge:!!m.isLoopEdge,isBoundedLoopEdge:!!m.isBoundedLoopEdge,maxIterations:m.maxIterations??h.maxIterations,startsNewRound:!!m.startsNewRound})}let g=new Map;for(let m of e.loopBoundaries||[]){let h=new Set(m.cycleStepIds||[m.stepId]);for(let L of h){let R=g.get(L)||new Set;for(let T of h)R.add(T);g.set(L,R)}}return{entryId:e.entryStepId||f[0]?.id||"",nodes:f,edges:c,subflowDomains:e.subflowDomains||[],loopCycleMap:g}}function Mr(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let a=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);a>0&&(t+=a*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Po(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,p=e.nodes;if(p.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let f=e.edges.filter(M=>!M.isLoopEdge&&M.from!==M.to),c=e.edges.filter(M=>M.isLoopEdge||M.from===M.to),d=new Map,g=new Map;for(let M of p)d.set(M.id,[]),g.set(M.id,[]);for(let M of f)d.get(M.from)?.push(M),g.get(M.to)?.push(M);let m=new Map;for(let M of p)m.set(M.id,(g.get(M.id)||[]).length);let h=new Map,L=[];e.entryId&&m.get(e.entryId)===0&&(L.push(e.entryId),h.set(e.entryId,0));for(let M of p)M.id!==e.entryId&&(m.get(M.id)||0)===0&&(L.push(M.id),h.set(M.id,0));if(L.length===0){let M=e.entryId||p[0].id;L.push(M),h.set(M,0)}let R=new Set,T=0;for(;T<L.length;){let M=L[T++];if(R.has(M))continue;R.add(M);let Y=h.get(M)??0;for(let te of d.get(M)||[]){let N=h.get(te.to)??-1;Y+1>N&&h.set(te.to,Y+1);let Z=(m.get(te.to)||1)-1;m.set(te.to,Z),Z<=0&&!R.has(te.to)&&L.push(te.to)}}for(let M of p)if(!h.has(M.id)){let Y=(g.get(M.id)||[]).map(te=>h.get(te.from)).filter(te=>te!==void 0);h.set(M.id,Y.length>0?Math.max(...Y)+1:0)}let C=new Set,S=e.entryId||p[0].id;for(;S&&!C.has(S);){C.add(S);let M=d.get(S)||[];S=(M.find(te=>te.isHappy)||M[0])?.to}let $=Math.max(0,...h.values()),U=Array.from({length:$+1},()=>[]);for(let M of p)U[h.get(M.id)??0].push(M);let K=new Map;for(let M=0;M<=$;M++){let Y=U[M];Y.sort((te,N)=>{let Z=C.has(te.id)?0:1,ae=C.has(N.id)?0:1;if(Z!==ae)return Z-ae;let V=we=>{let fe=(g.get(we)||[]).map(ne=>K.get(ne.from)).filter(ne=>ne!==void 0);return fe.length?fe.reduce((ne,ue)=>ne+ue,0)/fe.length:99},le=V(te.id)-V(N.id);return Math.abs(le)>.01?le:te.id.localeCompare(N.id)}),Y.forEach((te,N)=>K.set(te.id,N))}let y=new Map;for(let M of p)y.set(M.id,Mr(M));let B=U.map(M=>M.reduce((Y,te)=>Math.max(Y,t==="TD"?y.get(te.id)||88:n),88)),E=[],D=t==="TD"?o:i;for(let M=0;M<=$;M++)E.push(D),D+=B[M]+a;let _=Math.max(1,...U.map(M=>M.length)),J=Array.from({length:_},()=>t==="TD"?n:96);if(t==="LR")for(let M of p){let Y=K.get(M.id)||0;J[Y]=Math.max(J[Y],y.get(M.id)||92)}let X=[],k=t==="TD"?i:o;for(let M=0;M<_;M++)X.push(k),k+=J[M]+r;let F=[],I=new Map;for(let M of p){let Y=h.get(M.id)??0,te=K.get(M.id)??0,N=y.get(M.id)||88,Z=t==="TD"?X[te]:E[Y],ae=t==="TD"?E[Y]:X[te],V={...M,x:Z,y:ae,w:n,h:N,layer:Y,lane:te};F.push(V),I.set(V.id,V)}let q=[];for(let M of e.subflowDomains){let Y=M.stepIds.map(V=>I.get(V)).filter(V=>!!V);if(Y.length===0)continue;let te=Math.min(...Y.map(V=>V.x))-14,N=Math.min(...Y.map(V=>V.y))-26,Z=Math.max(...Y.map(V=>V.x+V.w))+14,ae=Math.max(...Y.map(V=>V.y+V.h))+14;q.push({domainId:M.domainId,subflowRef:M.subflowRef,x:te,y:N,w:Z-te,h:ae-N})}let P=[],O=new Map;for(let M of f){let Y=O.get(M.from)||[];Y.push(M),O.set(M.from,Y)}for(let M of f){let Y=I.get(M.from),te=I.get(M.to);if(!Y||!te)continue;let N=O.get(M.from)||[M],Z=N.indexOf(M),ae=N.length>1?(Z-(N.length-1)/2)*20:0;if(t==="TD"){let V=Y.x+Y.w/2+ae,le=Y.y+Y.h,we=te.x+te.w/2,fe=te.y,ne=Math.max(28,Math.abs(fe-le)*.48),ue=`M ${V} ${le} C ${V} ${le+ne}, ${we} ${fe-ne}, ${we} ${fe}`;P.push({...M,path:ue,labelX:(V+we)/2+(Math.abs(V-we)<12?0:we>V?8:-8),labelY:(le+fe)/2})}else{let V=Y.x+Y.w,le=Y.y+Y.h/2+ae*.7,we=te.x,fe=te.y+te.h/2,ne=Math.max(28,Math.abs(we-V)*.48),ue=`M ${V} ${le} C ${V+ne} ${le}, ${we-ne} ${fe}, ${we} ${fe}`;P.push({...M,path:ue,labelX:(V+we)/2,labelY:(le+fe)/2-8})}}let l=Math.max(...F.map(M=>M.x+M.w)),u=Math.max(...F.map(M=>M.y+M.h)),v=[],A=[...c].sort((M,Y)=>{let te=I.get(M.from),N=I.get(M.to),Z=I.get(Y.from),ae=I.get(Y.to),V=te&&N?Math.abs(te.layer-N.layer):0,le=Z&&ae?Math.abs(Z.layer-ae.layer):0;return V-le}),W=t==="TD"?l:u;for(let M of A){let Y=I.get(M.from),te=I.get(M.to);if(!Y||!te)continue;let N=Math.min(Y.layer,te.layer),Z=Math.max(Y.layer,te.layer),ae=0;for(;ae<v.length&&v[ae].some(([le,we])=>!(Z<le||N>we));)ae++;if(v[ae]||(v[ae]=[]),v[ae].push([N,Z]),t==="TD"){let V=l+36+ae*34;W=Math.max(W,V+34);let le=Y.x+Y.w,we=Y.y+Y.h*.62,fe=te.x+te.w,ne=te.y+te.h*.36,ue=ne<we?-1:1,z=Math.min(12,Math.abs(ne-we)/2),re=we===ne?`M ${le} ${we} C ${V} ${we-28}, ${V} ${ne+28}, ${fe} ${ne}`:`M ${le} ${we} L ${V-z} ${we} Q ${V} ${we} ${V} ${we+ue*z} L ${V} ${ne-ue*z} Q ${V} ${ne} ${V-z} ${ne} L ${fe} ${ne}`;P.push({...M,path:re,labelX:V,labelY:(we+ne)/2,loopTrack:ae})}else{let V=u+34+ae*30;W=Math.max(W,V+26);let le=Y.x+Y.w*.62,we=Y.y+Y.h,fe=te.x+te.w*.36,ne=te.y+te.h,ue=fe<le?-1:1,z=Math.min(12,Math.abs(fe-le)/2),re=le===fe?`M ${le} ${we} C ${le-28} ${V}, ${fe+28} ${V}, ${fe} ${ne}`:`M ${le} ${we} L ${le} ${V-z} Q ${le} ${V} ${le+ue*z} ${V} L ${fe-ue*z} ${V} Q ${fe} ${V} ${fe} ${V-z} L ${fe} ${ne}`;P.push({...M,path:re,labelX:(le+fe)/2,labelY:V-4,loopTrack:ae})}}let b=Math.max(360,(t==="TD"?W:l)+i+20),H=Math.max(240,(t==="TD"?u:W)+o+20);return{direction:t,width:b,height:H,nodes:F,edges:P,subflowBoxes:q,nodeMap:I,loopCycleMap:e.loopCycleMap}}var Zs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Ir(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Er(e){if(!e)return"";let t=Hn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Co(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Br(e,t){let n=t.executions.filter($=>$.stepId===e.id),a=e.kind==="parallel"?t.executions.filter($=>$.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),p=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?p="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(p="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(p="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(p="Running");let f="rt-pending",c="○",d="待执行";p==="Completed"||p==="Done"?(f="rt-done",c="✓",d="已完成"):p==="Running"?(f="rt-running",c="●",d="执行中"):p==="WaitingVerify"?(f="rt-running",c="🧪",d="验证中"):p==="WaitingMerge"?(f="rt-running",c="🔀",d="合入中"):p==="WaitingApproval"?(f="rt-approval",c="⏳",d="待审批"):p==="Skipped"?(f="rt-skipped",c="↷",d="已跳过"):p==="Failed"||p==="Escalated"?(f="rt-failed",c="✕",d=p==="Escalated"?"已升级":"失败"):p==="Cancelled"&&(f="rt-cancelled",c="⊘",d="已中止");let g,m;if(e.kind==="parallel"){let $=new Map((i?.activeParallelBranches||[]).map(y=>[y.compiledBranchId,y])),U=new Map;for(let y of a)U.set(y.stepId,y);let K=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...a.map(y=>y.stepId),...(i?.activeParallelBranches||[]).filter(y=>y.compiledBranchId.startsWith(`${e.id}/`)).map(y=>y.compiledBranchId)])].map(y=>({id:y.includes("/")?y.slice(y.lastIndexOf("/")+1):y,compiledId:y,title:null,model:null,adapter:null}));if(K.length>0){m=K.map(E=>{let D=$.get(E.compiledId),_=U.get(E.compiledId),J=D?.status||_?.status||"Pending",X=on(J);return{branchId:E.id,compiledId:E.compiledId,title:E.title,status:J,icon:X.icon,cls:X.cls,model:D?.model||_?.model||E.model||null,adapter:D?.adapterName||_?.adapterName||E.adapter||null,sessionId:D?.sessionId||null,verdict:D?.verdict||_?.verdict||null}});let y=m.filter(E=>E.status==="Completed"||E.status==="Done"||E.status==="Skipped").length,B=m.filter(E=>E.status==="Running").length;g=B>0?`⑂ ${y}/${m.length} (运行:${B})`:`⑂ ${y}/${m.length}`}}let h=0;if(i?.loopDomainIterations)for(let[$,U]of Object.entries(i.loopDomainIterations))($===e.id||$.endsWith(`::${e.id}`))&&(h=Math.max(h,U));let L=i?.stepGlobalAttempts?.[e.id]||n.length,R="";e.maxIterations&&(h>0||L>1)?R=`↺ ${Math.max(h,L)}/${e.maxIterations}`:L>1&&(R=`↺ ×${L}`);let T=[];if(r?.startedAtUtc){let $=new Date(r.startedAtUtc).getTime(),U=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),K=Math.max(0,(U-$)/1e3);Number.isFinite(K)&&T.push(mt(K))}let S=[...n,...a].reduce(($,U)=>$+(U.inputTokens||0)+(U.outputTokens||0),0);return S>0&&T.push(`${Co(S)} tok`),{statusCls:f,statusIcon:c,statusLabel:d,loopText:R,telemetryText:T.join(" · "),isCurrent:o,parallelSummary:g,parallelBranches:m}}function ss(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,p=new Set,f=null,c=null,d=!!t.initialViewport,g=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let m=e.querySelector(".wf-dag-stage"),h=e.querySelector(".wf-canvas-world"),L=e.querySelector(".wf-svg-layer"),R=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),C=e.querySelector(".wf-edge-floating-bar"),S=e.querySelector(".wf-runtime-step-detail"),$=null,U={x:0,y:0},K={tx:0,ty:0},y=null,B=null,E=!1,D=()=>{h.style.transform=`translate3d(${g.tx.toFixed(1)}px, ${g.ty.toFixed(1)}px, 0) scale(${g.scale.toFixed(3)})`,t.onViewportChange?.({...g})},_=(b,H)=>{let M=m.getBoundingClientRect();return{x:(b-M.left-g.tx)/g.scale,y:(H-M.top-g.ty)/g.scale}},J=()=>{if(!o||o.nodes.length===0)return;let b=m.getBoundingClientRect(),H=Math.max(240,b.width||m.clientWidth||640),M=Math.max(180,b.height||m.clientHeight||360),Y=24,te=(H-Y*2)/Math.max(1,o.width),N=(M-Y*2)/Math.max(1,o.height),Z=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(te,N)));g={scale:Z,tx:Math.max(Y,(H-o.width*Z)/2),ty:Math.max(Y,(M-o.height*Z)/2)},d=!0,D()},X=(b,H)=>{let M=m.getBoundingClientRect(),Y=H?H.x-M.left:M.width/2,te=H?H.y-M.top:M.height/2,N=g.scale,Z=Math.max(.25,Math.min(2.2,N*b)),ae=Z/N;g={scale:Z,tx:Y-(Y-g.tx)*ae,ty:te-(te-g.ty)*ae},D()},k=b=>{if(!o||b.length===0)return;let H=b.map(le=>o.nodeMap.get(le)).filter(le=>!!le);if(H.length===0)return;let M=Math.min(...H.map(le=>le.x)),Y=Math.min(...H.map(le=>le.y)),te=Math.max(...H.map(le=>le.x+le.w)),N=Math.max(...H.map(le=>le.y+le.h)),Z=(M+te)/2,ae=(Y+N)/2,V=m.getBoundingClientRect();g.tx=V.width/2-Z*g.scale,g.ty=V.height/2-ae*g.scale,D()},F=()=>{let b=f&&o&&o.edges.find(H=>H.id===f)||null;I(b),t.onSelectionChange?.([...p],b),t.mode==="runtime"&&O()},I=b=>{if(!b||t.mode!=="studio"||r||!t.onDeleteEdge){C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(b.from)} → ${s(b.to)} (${s(b.label||b.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,C.querySelector(`#${n}_delEdge`)?.addEventListener("click",H=>{H.stopPropagation(),t.onDeleteEdge?.(b)})},q=()=>{if(!o)return;let b=R.querySelectorAll(".wf-node-card"),H=L.querySelectorAll("g[data-edge-id]");if(!B){b.forEach(N=>{N.classList.remove("is-related","is-dimmed","is-loop-member")}),H.forEach(N=>{N.classList.remove("is-related","is-dimmed")});return}let M=new Set([B]),Y=o.loopCycleMap.get(B)||new Set;for(let N of Y)M.add(N);let te=new Set;for(let N of o.edges)(N.from===B||N.to===B||Y.has(N.from)&&Y.has(N.to))&&(te.add(N.id),M.add(N.from),M.add(N.to));b.forEach(N=>{let Z=N.dataset.stepId||"";N.classList.toggle("is-related",M.has(Z)),N.classList.toggle("is-loop-member",Y.has(Z)&&Z!==B),N.classList.toggle("is-dimmed",!M.has(Z))}),H.forEach(N=>{let Z=N.dataset.edgeId||"";N.classList.toggle("is-related",te.has(Z)),N.classList.toggle("is-dimmed",!te.has(Z))})},P=()=>{R.querySelectorAll(".wf-node-card").forEach(b=>{b.classList.toggle("is-selected",p.has(b.dataset.stepId||""))}),L.querySelectorAll("g[data-edge-id]").forEach(b=>{b.classList.toggle("is-selected",b.dataset.edgeId===f)})},O=()=>{if(!S||t.mode!=="runtime")return;let b=[...p][0];if(!b||!o||!c){S.classList.add("hidden"),S.innerHTML="";return}let H=o.nodeMap.get(b);if(!H){S.classList.add("hidden");return}let M=c.executions.filter(V=>V.stepId===b||H.kind==="parallel"&&V.stepId.startsWith(`${b}/`)).slice().reverse(),Y=new Map((c.run?.activeParallelBranches||[]).map(V=>[V.executionId,V])),te=c.currentPrompt?.stepId===b&&!c.run?.isTerminal,N=Zs[H.kind]||Zs.agent,Z=M.length>0?M.map(V=>{let le=V.startedAtUtc?mt(Math.max(0,((V.endedAtUtc?new Date(V.endedAtUtc).getTime():Date.now())-new Date(V.startedAtUtc).getTime())/1e3)):"-",we=(V.inputTokens||0)+(V.outputTokens||0),ne=V.stepId!==b&&V.stepId.startsWith(`${b}/`)?V.stepId.slice(b.length+1):V.parallelBranchId||"",ue=Y.get(V.executionId),z=on(V.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ne?`<span class="tag tag-wf mono">⑂ ${s(ne)}</span>`:""}
                <span class="tag">#${V.globalAttempt}${V.loopIteration>0?` / 环#${V.loopIteration}`:""}</span>
                <span class="tag ${z.cls}">${z.icon} ${s(z.label)}</span>
                ${V.adapterName?`<span class="tag">${s(V.adapterName)}</span>`:""}
                ${V.model?`<span class="tag mono">${s(V.model)}</span>`:""}
                ${ue?.sessionId?`<span class="tag mono" title="会话 ID: ${s(ue.sessionId)}">sess:${s(ue.sessionId.slice(0,8))}</span>`:""}
                ${V.verdict?`<span class="tag tag-plan">结论: ${s(V.verdict)}</span>`:""}
                ${V.nextStepId?`<span class="tag">→ ${s(V.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(le)}${we>0?` · ${Co(we)} tok`:""} · ${s(tt(V.startedAtUtc))}</span>
              </div>
              ${V.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${s(V.artifactPath)}">${s(V.artifactPath)}</button>
                </div>
              `:""}
              ${V.summary?`<div class="wf-rt-note">${s(V.summary)}</div>`:""}
              ${V.error?`<div class="wf-rt-note is-err">${s(V.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',ae=te&&(c.currentPrompt?.fullPrompt||c.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(c.currentPrompt.fullPrompt||c.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";S.classList.remove("hidden"),S.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${N.icon}</span>
          <strong>${s(H.label)}</strong>
          <code class="text-muted">${s(H.id)}</code>
          <span class="tag">${s(N.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${Z}</div>
      ${ae}
    `,S.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{p.clear(),P(),S.classList.add("hidden")}),S.querySelectorAll("[data-open-artifact]").forEach(V=>{V.onclick=()=>{let le=V.dataset.openArtifact||"";le&&(c?.onOpenArtifact?c.onOpenArtifact(le):bt(le,"已复制产物路径"))}})},l=b=>{o=Po(b,a),L.setAttribute("width",String(o.width)),L.setAttribute("height",String(o.height)),L.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),h.style.width=`${o.width}px`,h.style.height=`${o.height}px`;let H=c?.run&&!c.run.isTerminal?c.run.currentStepId:null,M=c?.executions[c.executions.length-1],Y=o.subflowBoxes.map(N=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${N.x+10}" y="${N.y+16}">⧉ ${s(N.domainId)} (${s(N.subflowRef)})</text>
      </g>
    `).join(""),te=o.edges.map(N=>{let Z=N.id===f,ae=!!(H&&(N.to===H&&M?.stepId===N.from||N.from===H)),V=N.isLoopEdge?`${n}_arr_loop`:N.isFail?`${n}_arr_fail`:N.isHappy?`${n}_arr_happy`:`${n}_arr_def`,le=["wf-edge-group",N.isLoopEdge?"is-loop":"",N.isFail?"is-fail":"",N.isHappy?"is-happy":"",Z?"is-selected":"",ae?"is-runtime-active":""].filter(Boolean).join(" "),we=N.isLoopEdge&&N.maxIterations?`${N.label||"回环"} ≤${N.maxIterations}`:N.label,fe=N.startsNewRound?`${we?`${we} · `:""}↻新轮`:we,ne=fe?Math.max(32,fe.length*10+14):0,ue=fe?`<g class="wf-edge-label-g" transform="translate(${N.labelX.toFixed(1)}, ${N.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-ne/2).toFixed(1)}" y="-9" width="${ne}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(fe)}</text>
           </g>`:"";return`
        <g class="${le}" data-edge-id="${s(N.id)}">
          <path class="wf-edge-path" d="${N.path}" marker-end="url(#${V})"></path>
          <path class="wf-edge-hit" d="${N.path}"></path>
          ${ue}
        </g>
      `}).join("");L.innerHTML=`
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
      ${Y}
      ${te}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,R.innerHTML=o.nodes.map(N=>{let Z=Zs[N.kind]||Zs.agent,ae=p.has(N.id),V=c?Br(N,c):null,le=[];if(N.kind==="agent"&&N.model&&le.push(Er(N.model)),N.skills&&N.skills.length>0){let z=N.skills.slice(0,2).map(re=>re.replace(/^(repo|global|user|builtin):/i,""));for(let re of z)le.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(re)}">${s(re)}</span>`);N.skills.length>2&&le.push(`<span class="wf-chip wf-chip-skill">+${N.skills.length-2}</span>`)}N.exitCheckCount&&N.exitCheckCount>0&&le.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${N.exitCheckCount}</span>`),N.verifyMode&&le.push(`<span class="wf-chip">${s(N.verifyMode)}</span>`),N.publishMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(N.publishMode)}</span>`),N.deliverMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(N.deliverMode)}</span>`),N.kind==="parallel"&&N.joinMode&&le.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${s(N.joinMode)}</span>`),V?.parallelSummary&&le.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${s(V.parallelSummary)}</span>`),N.checkpoint&&le.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${s(N.checkpoint)}">📌 ${s(N.checkpoint)}</span>`),N.includeDiff&&le.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${s(N.includeDiff)}">Δ ${s(N.includeDiff)}</span>`),N.resourceLock&&le.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${s(N.resourceLock)}">🔒 ${s(N.resourceLock)}</span>`),N.targetBranch&&le.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(N.targetBranch)}</span>`),N.uses&&le.push(`<span class="wf-chip wf-chip-subflow" title="${s(N.uses)}">uses:${s(N.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),N.when&&le.push(`<span class="wf-chip" title="when: ${s(N.when)}">when</span>`),N.maxIterations&&!V?.loopText&&le.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${N.maxIterations}</span>`),V?.loopText&&le.push(`<span class="wf-chip wf-chip-loop">${s(V.loopText)}</span>`),V?.telemetryText&&le.push(`<span class="wf-chip wf-chip-tel">${s(V.telemetryText)}</span>`);let we="";N.kind==="parallel"&&(V?.parallelBranches&&V.parallelBranches.length>0?we=`<div class="wf-parallel-branches">${V.parallelBranches.map(z=>`
            <div class="wf-parallel-branch-row ${z.cls}" title="${s(`${z.compiledId}${z.sessionId?` · 会话 ${z.sessionId}`:""}${z.verdict?` · 结论 ${z.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${z.icon}</span>
              <span class="wf-parallel-branch-name mono">${s(z.branchId)}</span>
              ${z.verdict?`<span class="wf-parallel-branch-meta">${s(z.verdict)}</span>`:z.model?`<span class="wf-parallel-branch-meta">${s(z.model.length>10?`${z.model.slice(0,9)}…`:z.model)}</span>`:""}
            </div>
          `).join("")}</div>`:N.parallelBranches&&N.parallelBranches.length>0&&(we=`<div class="wf-parallel-branches">${N.parallelBranches.map(z=>`
            <div class="wf-parallel-branch-row" title="${s(`${z.id}${z.title?` (${z.title})`:""}${z.model?` · ${z.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${s(z.id)}</span>
              ${z.model?`<span class="wf-parallel-branch-meta">${s(z.model.length>10?`${z.model.slice(0,9)}…`:z.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let fe=[];for(let z of N.escapeBadges)fe.push(`<span class="wf-esc-badge is-${z.kind}" title="${s(z.label)}">⚡ ${s(z.label)}</span>`);for(let z of N.danglingEdges)fe.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(z.originalTarget)})</span>`);let ne=t.mode==="studio"&&!r?`<div class="wf-node-ports">
             ${Ir(N.kind).map(z=>`<button type="button" class="wf-port ${z.cls}" data-port-from="${s(N.id)}" data-port-kind="${s(z.portKind)}" title="拖拽连线：${s(z.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",Z.cls,ae?"is-selected":"",N.isEntry?"is-entry":"",N.errorCount>0?"has-error":"",V?V.statusCls:"",V?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(N.id)}" style="left:${N.x}px;top:${N.y}px;width:${N.w}px;min-height:${N.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${V?V.statusIcon:Z.icon}</span>
            <span class="wf-node-title" title="${s(N.label)}">${s(N.label)}</span>
            ${N.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${N.errorCount>0?`<span class="wf-node-err-dot" title="${N.errorCount} 个校验错误">!${N.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(N.id)} <span class="wf-node-kind-lbl">· ${s(Z.label)}</span></div>
          ${le.length>0?`<div class="wf-node-chips">${le.join("")}</div>`:""}
          ${we}
          ${fe.length>0?`<div class="wf-node-alerts">${fe.join("")}</div>`:""}
          ${ne}
        </div>
      `}).join(""),R.querySelectorAll(".wf-node-card").forEach(N=>{let Z=N.dataset.stepId||"";N.addEventListener("mouseenter",()=>{B=Z,q()}),N.addEventListener("mouseleave",()=>{B===Z&&(B=null,q())}),N.addEventListener("click",ae=>{ae.stopPropagation(),f=null,t.mode==="studio"&&(ae.shiftKey||ae.ctrlKey||ae.metaKey)?p.has(Z)?p.delete(Z):p.add(Z):p=new Set([Z]),P(),F()}),N.addEventListener("dblclick",ae=>{ae.stopPropagation(),t.onNodeDoubleClick?.(Z)})}),R.querySelectorAll(".wf-port").forEach(N=>{N.addEventListener("pointerdown",Z=>{Z.stopPropagation(),Z.preventDefault();let ae=N.dataset.portFrom||"",V=N.dataset.portKind||"next",le=_(Z.clientX,Z.clientY);$="connect",y={stepId:ae,portKind:V,x:le.x,y:le.y},m.classList.add("is-connecting")})}),L.querySelectorAll("g[data-edge-id]").forEach(N=>{N.addEventListener("click",Z=>{Z.stopPropagation();let ae=N.dataset.edgeId||null;p.clear(),f=f===ae?null:ae,P(),F()})}),D(),t.mode==="runtime"&&O()},u=b=>{b.preventDefault();let H=b.deltaY<0?1.12:1/1.12;X(H,{x:b.clientX,y:b.clientY})},v=b=>{if(b.button!==0&&b.button!==1)return;let H=b.target;if(!(H?.closest(".wf-node-card")||H?.closest(".wf-runtime-mini-controls")||H?.closest(".wf-edge-floating-bar")))if(U={x:b.clientX,y:b.clientY},t.mode==="studio"&&(b.shiftKey||i==="select")&&b.button===0){$="marquee",T.classList.remove("hidden");let M=m.getBoundingClientRect();T.style.left=`${b.clientX-M.left}px`,T.style.top=`${b.clientY-M.top}px`,T.style.width="0px",T.style.height="0px"}else $="pan",K={tx:g.tx,ty:g.ty},m.classList.add("is-panning")},A=b=>{if(!(!$||E)){if($==="pan")g.tx=K.tx+(b.clientX-U.x),g.ty=K.ty+(b.clientY-U.y),D();else if($==="marquee"){let H=m.getBoundingClientRect(),M=Math.min(U.x,b.clientX)-H.left,Y=Math.min(U.y,b.clientY)-H.top,te=Math.abs(b.clientX-U.x),N=Math.abs(b.clientY-U.y);T.style.left=`${M}px`,T.style.top=`${Y}px`,T.style.width=`${te}px`,T.style.height=`${N}px`}else if($==="connect"&&y){let H=_(b.clientX,b.clientY),M=L.querySelector(`#${n}_draftPath`);if(M){M.classList.remove("hidden");let Y=y.x,te=y.y,N=(H.x-Y)*.45,Z=(H.y-te)*.45,ae=a==="TD"?`M ${Y} ${te} C ${Y} ${te+Z}, ${H.x} ${H.y-Z}, ${H.x} ${H.y}`:`M ${Y} ${te} C ${Y+N} ${te}, ${H.x-N} ${H.y}, ${H.x} ${H.y}`;M.setAttribute("d",ae)}}}},W=b=>{if(!$||E)return;let H=$;if($=null,m.classList.remove("is-panning","is-connecting"),H==="pan")Math.hypot(b.clientX-U.x,b.clientY-U.y)<5&&(p.size>0||f)&&(p.clear(),f=null,P(),F());else if(H==="marquee"){if(T.classList.add("hidden"),o){let M=_(Math.min(U.x,b.clientX),Math.min(U.y,b.clientY)),Y=_(Math.max(U.x,b.clientX),Math.max(U.y,b.clientY)),te=b.shiftKey?new Set(p):new Set;for(let N of o.nodes)N.x<Y.x&&N.x+N.w>M.x&&N.y<Y.y&&N.y+N.h>M.y&&te.add(N.id);p=te,f=null,P(),F()}}else if(H==="connect"&&y){let M=L.querySelector(`#${n}_draftPath`);M&&M.classList.add("hidden");let te=document.elementFromPoint(b.clientX,b.clientY)?.closest(".wf-node-card")?.dataset.stepId;te&&te!==y.stepId&&t.onConnectPort?.(y.stepId,y.portKind,te),y=null}};return m.addEventListener("wheel",u,{passive:!1}),m.addEventListener("pointerdown",v),window.addEventListener("pointermove",A),window.addEventListener("pointerup",W),e.querySelectorAll("[data-rt-act]").forEach(b=>{b.onclick=H=>{H.stopPropagation();let M=b.dataset.rtAct;M==="fit"?J():M==="zoomIn"?X(1.18):M==="zoomOut"&&X(1/1.18)}}),{render(b,H={}){H.direction&&(a=H.direction),H.readOnly!==void 0&&(r=H.readOnly),H.selectedStepIds!==void 0&&(p=new Set(H.selectedStepIds)),H.selectedEdgeId!==void 0&&(f=H.selectedEdgeId),H.runtimeOverlay!==void 0&&(c=H.runtimeOverlay),l(b),H.fitIfFirst&&!d&&window.requestAnimationFrame(()=>{E||J()})},setInteractionTool(b){i=b,m.classList.toggle("is-select-tool",b==="select")},fitToView:J,zoomBy(b){X(b)},centerOnNodes:k,getViewport(){return{...g}},setViewport(b){g={...b},d=!0,D()},getLayout(){return o},destroy(){E=!0,m.removeEventListener("wheel",u),m.removeEventListener("pointerdown",v),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",W)}}}function Pr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Cr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function hn(e,t){if(!Pr(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let a=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${a}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Je(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),x("已刷新至最新工单修订状态")),!0}async function Lo(e,t){if(!Cr(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],a=n.slice(0,12),r=a.length>0?`

检测到分叉文件（${n.length} 个）：
${a.map(f=>`• ${f}`).join(`
`)}${n.length>a.length?`
… 以及其余 ${n.length-a.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Je(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}var Qt=null,aa=new Map,Bs=new Set,os=new Map,vn=0,Zt=new Map,Ls=new Map,As=new Map,rs=new Map,Rs=new Map,oa=new Map,bn=new Map,wn=new Map,Xt=new Set,xs=new Map,ia=new Map,Ms=new Map,Is=new Map,Es=new Map,ta=new Map,as=new Set,Fn=new Map,na=new Set,yn=new Map,sa=new Set,is=new Set,Cn="";function Ro(e){is.add(e),yn.delete(e)}var Ps=null,ea="graph";function ra(){Ps&&(Ps.destroy(),Ps=null)}function On(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Cs(e){let t=`${e}:`;for(let a of[...bn.keys()])(a===e||a.startsWith(t))&&bn.delete(a);for(let a of[...wn.keys()])(a===e||a.startsWith(t))&&wn.delete(a);let n=Zt.get(e);n&&n.pendingApproval&&Zt.set(e,{...n,pendingApproval:null})}function Ho(){Qt=null,vn=0,Cn="",ra()}function Do(){aa.clear(),Bs.clear(),os.clear(),Zt.clear(),Ls.clear(),As.clear(),rs.clear(),Rs.clear(),oa.clear(),bn.clear(),wn.clear(),xs.clear(),ia.clear(),Ms.clear(),Is.clear(),Es.clear(),ta.clear(),as.clear(),Fn.clear(),na.clear(),yn.clear(),sa.clear(),is.clear(),Cn=""}function Wo(){if(Qt===null)return!1;if(vn>0)return!0;let e=os.get(Qt);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Fo(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,p=document.getElementById("detailBody"),f=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",c=o.status==="Waiting"&&o.waitKind==="HumanAction",d=o.status==="Waiting"&&o.waitKind==="UserPaused",g=document.getElementById("detailId");g.textContent=`#${o.id}`,g.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||f||c?"task-key-warn":""}`,g.onclick=()=>bt(`#${o.id}`,"已复制工单编号");let m=document.getElementById("detailRevision");if(m){let $=o.revision??1;m.textContent=`r${$}`,m.title=`工单乐观并发修订号 r${$}`}let h=document.getElementById("detailStatus");h.textContent=_s(o.status,o.waitKind),h.className=`status-badge st-${d?"UserPaused":c?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let L=Qt===o.id&&!!p.querySelector("#detailSlotTop");if(!L){ra(),Cn="",Qt=o.id,p.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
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
    `;let $=aa.get(o.id);if($){let U=document.getElementById("commitInspectArea");if(U)try{U.innerHTML=No($)}catch{aa.delete(o.id)}}try{Rr(o.id,t,n)}catch(U){throw Qt=null,U}}let R=p.scrollTop,T=document.getElementById("detailMsgList"),C=T.scrollTop;try{Ca(e,t,n,a,i)}catch($){throw L||(Qt=null),$}p.scrollTop=R,T.scrollTop=C,document.getElementById("detailDrawer").classList.contains("hidden")&&ze("detailDrawer")}function Ca(e,t,n,a,r){let{detail:i,liveSessionState:o,waiterConnected:p,collabWaiterConnected:f,mergeWaiterConnected:c,pendingMergeRetry:d,isStaleSession:g,sessionActivity:m}=e,h=i.task,L=Array.isArray(i.subtasks)?i.subtasks:[],R=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],C=Array.isArray(i.events)?i.events:[],S=Array.isArray(i.messages)?i.messages:[],$=Array.isArray(i.tags)?i.tags:[],U=Array.isArray(i.stageSpans)?i.stageSpans:[],K=Array.isArray(i.attachments)?i.attachments:[],y=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],B=Array.isArray(a.schedules)?a.schedules:[],E=h.executionMode==="Manual",D=h.status==="Waiting"&&h.waitKind==="HumanAction",_=h.executionMode==="Workflow"||!!(h.workflowId||h.workflowRunId),J=h.status==="Waiting"&&h.waitKind==="WorkflowApproval",X=h.status==="Waiting"&&h.waitKind==="UserPaused",k=h.workflowRunId?Zt.get(h.workflowRunId):void 0,F=Array.isArray(k?.executions)?k.executions:[],q=(F.find(oe=>oe.stepId===k?.run?.currentStepId)||F[F.length-1])?.stepKind,P=_&&(k?.run?.status==="WaitingVerify"||m?.kind==="WaitingTest"||q==="Verify"),O=_&&(J||P||k?.run?.status==="WaitingApproval"||q==="Deliver"||q==="Approval"||h.status==="Running"&&!h.sessionId),l=O||X?void 0:o,u=O||X||E?!1:g,v=(O||X||E)&&m&&(m.kind==="SuspectedStale"||m.kind==="SessionNotFound")?void 0:m,A=[];if(["Done","Cancelled"].includes(h.status)||A.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),h.status==="Draft"&&A.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),h.status==="Queued"&&!E){let oe=R.filter(qt=>qt.status!=="Done"&&qt.status!=="Cancelled"),It=oe.length>0,zt=!!a.hibernateActive,Kt=zt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":It?`前置依赖 ${oe.map(qt=>`#${qt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";A.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${It||zt?"disabled":""} title="${s(Kt)}">▶ 立即开始执行</button>`)}h.status==="Waiting"&&!J&&!X&&!D&&A.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!_&&!E&&h.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(h.status)&&A.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!_&&!E&&h.status==="PlanReady"&&A.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!_&&!E&&h.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(h.status)&&A.push(`<button type="button" class="btn btn-sm" id="actMerge">${h.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!_&&!E&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(h.status)&&A.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let W=!O&&!E&&h.executionMode!=="ExternalSession"&&["Running","Planning"].includes(h.status)&&!h.sessionId,b=l==="NotFound";if(!O&&!E&&h.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(h.status)&&(u||W||b)&&A.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),h.status==="Failed"||h.status==="Cancelled")if(_&&h.workflowRunId){let oe=ia.get(h.id)||"ResumeFailedStep";A.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${oe==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${oe==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else A.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');_&&!["Done","Cancelled"].includes(h.status)&&A.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),A.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),A.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let M=L.length>0;h.isArchived?(A.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),M&&A.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${L.length})</button>`)):(A.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),M&&A.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${L.length})</button>`));let Y=[];h.isArchived&&Y.push(`<div class="banner banner-warn">📦 该工单已于 ${tt(h.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),d&&Y.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let te=B.filter(oe=>oe.hasOverlapWarning&&oe.lastTaskId===h.id);for(let oe of te)Y.push(`<div class="banner banner-err">⚠ ${s(oe.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${oe.name}」创建新工单。`)}</div>`);W?Y.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):b?Y.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):u&&Y.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!f&&Y.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let N=a.activeMerge&&a.activeMerge.taskId===h.id?a.activeMerge:null,Z=h.status==="MergeQueued"||N?xo(N,a.mergeQueueEntry):"",ae=Mo(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${A.join("")}</div>
    ${Y.join("")}
    ${Z}
    ${ae}
  `,La(e,t,n,a,r),Nn(e,t,n,a,r),la(e,t,n),qn(e,t,n);let V=$.length?$.map(oe=>`<span class="tag tag-custom" style="border-color:${s(oe.color)};color:${s(oe.color)};">${s(oe.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',le=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${s(xt[i.parentTask.status]||i.parentTask.status)}] ${s(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',we=h.status==="Waiting"?X?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(h.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:J?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(h.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:D?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${h.waitingForTaskIds?.length?h.waitingForTaskIds.map(oe=>`#${oe}`).join(", "):"等待信箱消息"}（${s(h.waitMode||"All")}）<br/>
              倒计时：<strong>${s(zs(h.waitTimeoutAtUtc))}</strong>（监听：${f?"在线":"离线"}）
              ${h.waitReason?`<br/>原因：${s(h.waitReason)}`:""}
            </div>
          `:"",fe=h.scheduledTaskId?B.find(oe=>oe.id===h.scheduledTaskId):null,ne=h.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(fe?`${fe.name} (#${fe.id})`:`定时任务 #${h.scheduledTaskId}`)}</span>
        ${h.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(h.scheduledIssueKey)}</span>`:""}
        ${Wr(fe)}
      </div>
    `:"",ue=h.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${c?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",z=Array.from(new Set([...h.sessionIds||[],...h.sessionId?[h.sessionId]:[]].filter(Boolean))),re=z.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${z.length} 个会话（归档时将一并归档）：${z.map(oe=>`<code>${s(oe)}</code>`).join("、")}</div>`:"",ie=Ar(U),ce=i.storageDirPath||"",pe=["Done","Cancelled"].includes(h.status),Se=!pe&&!h.isArchived,Te=h.walkthroughDocPath?y.find(oe=>oe.relativePath.toLowerCase()===h.walkthroughDocPath.toLowerCase()):y.find(oe=>oe.role==="walkthrough"),Ee=h.planDocPath?y.find(oe=>oe.relativePath.toLowerCase()===h.planDocPath.toLowerCase()):y.find(oe=>oe.role==="plan"),he=i.governance,He=L.some(oe=>oe.status!=="Cancelled"),Pe=he?.parentAuditRoundCount??0,Ke=he?.latestParentAuditVerdict==="Passed"&&!he?.parentAuditStale,ot=he?.latestParentAuditReportPath||null,Nt=He&&!!(he?.requireParentAuditRound||Pe>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ke?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ke?`✅ 父单独立审计已达成共识（第 ${Pe} 轮）`:Pe>0?he?.parentAuditStale?`⚠️ 第 ${Pe} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Pe} 轮独立审计未达成共识（${s(he?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${he?.latestParentAuditorId?`最新审查：${s(he.latestParentAuditorId)}${ot?` · ${s(ot)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${ot?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!pe&&!h.isArchived&&!Ke?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",We=h.requireWalkthrough||Te?`
      <div class="section">
        <div class="wt-banner-card ${Te?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Te?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Te?`${s(Te.relativePath)} · ${(Te.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(tt(Te.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${Te?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${Se?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Te?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Ue=y.filter(oe=>!oe.isImage),je=Ue.length>0?`
      <div class="ws-file-list">
        ${Ue.map(oe=>{let It=oe.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':oe.role==="plan"?'<span class="tag tag-warn">方案</span>':oe.isMarkdown?'<span class="tag">MD</span>':oe.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',zt=oe.sizeBytes<1024?`${oe.sizeBytes} B`:`${(oe.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(oe.relativePath)}" data-ws-istext="${oe.isText?"1":"0"}" title="${s(oe.storagePath)}">
                ${It}
                <span class="ws-file-path">${s(oe.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${zt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${oe.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(oe.relativePath)}">📖 阅读</button>`:""}
                ${oe.isText&&Se?`<button type="button" class="btn btn-xs" data-ws-edit="${s(oe.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(oe.relativePath)}" title="下载">⬇</button>
                ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(oe.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",at=K.filter(oe=>oe.isImage),Xe=y.filter(oe=>oe.isImage&&!at.some(It=>It.id===oe.attachmentId)),ft=K.filter(oe=>!oe.isImage&&!y.some(It=>It.attachmentId===oe.id)),rt=[...at,...ft],Ge=rt.length>0?Pa(rt,t,{canDelete:Se}):"",$t=Xe.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Xe.map(oe=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(oe.relativePath)}" title="${s(oe.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(oe.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(oe.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(oe.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(oe.relativePath)}">⬇</button>
              ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(oe.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",en=Math.max(y.length,K.length),ut=en===0?`<div class="text-muted" style="font-size:12px;">${Se?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",vt=h.contextRefs||[],ke=h.excludedScopes||[],me=h.changedFiles||[],xe=i.parentContext,G=!!xe?.sharedContextDocRelativePath||vt.length>0||ke.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${xe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${xe.parentTaskId}/${s(xe.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${xe?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${xe.parentTaskId} / ${s(xe.sharedContextDocRelativePath)}${xe.sharedContextTotalBytes?` <span class="text-muted">（${(xe.sharedContextTotalBytes/1024).toFixed(1)} KB${xe.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${vt.length>0?`<div class="kv-k">代码锚点（${vt.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${vt.map(oe=>s(oe)).join(`
`)}</div>`:""}
          ${ke.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${ke.map(oe=>`<span class="tag">${s(oe)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",se=me.length>0?`<div class="kv-k">实际改动文件（${me.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${me.map(oe=>s(oe)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${We}
    ${Nt}
    ${E?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${s(h.description||"（无详细描述）")}</div>
      </div>
    `}
    ${G}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${en}）</h3>
        <div class="action-bar">
          ${Ee?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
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
      ${$t}
      ${ut}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${V}</div>
        <div class="kv-k">所属父单</div><div>${le}</div>
        ${ne}
        <div class="kv-k">模式 / 交付</div><div>${h.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${h.executionMode==="PlanOnly"?"仅制定方案":h.executionMode==="ExternalSession"?"绑定现有会话":h.executionMode==="Workflow"?`工作流编排（${s(un(h.workflowId)||h.workflowId||"默认")}）`:"自动开发"} · ${h.autoMerge?"验证合入主干":"仅分支交付"}`} · P${h.priority}${E?"":` · ${h.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${E?"协助环境":"环境 / 模型"}</div><div>${E?h.sessionId?`${s(h.adapterName)} / <strong>${s(h.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${s(h.adapterName)} / <strong>${s(h.model)}</strong>${Lr(h.modelSource)} · 验证：${s(h.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${h.dispatchMode==="WakeBoundSession"?`唤醒原会话（${p?"在线":"离线"}）`:"新开会话"}</div>
        ${ue}
        ${we}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(h.sessionTitle||"-")}${l?` [${s(l)}]`:""}${Dr(v)}<br/>
          ${v?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(tt(v.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${s(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${re}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${s(h.branchName||"-")}<br/>${s(h.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${h.mergedCommitHash?`主干：${s(h.mergedCommitHash)}`:h.deliveredBranchHash?`分支：${s(h.deliveredBranchHash)}`:"-"}
        </div>
        ${h.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${s(h.planSummary)}${h.planDocPath?`
${s(h.planDocPath)}`:""}</div>`:""}
        ${h.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(h.walkthroughDocPath)}</div>`:""}
        ${h.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${s(h.completionSummary)}</div>`:""}
        ${se}
        ${h.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(h.lastError)}</div>`:""}
      </div>
    </div>
    ${ie}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${S.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=S.some(oe=>!oe.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let ee=document.getElementById("detailMsgList"),Q=[];ee.innerHTML=S.length>0?S.map(oe=>{let It=oe.senderRole==="User"?"用户":oe.fromTaskId?`工单 #${oe.fromTaskId}`:oe.senderRole,zt=oe.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':oe.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',Kt=oe.attachments||[];Kt.length>0&&Q.push(...Kt);let qt=Kt.length>0?`<div class="msg-attachments">${Pa(Kt,t,{canDelete:!1,compact:!0})}</div>`:"",Ot=oe.content?`<div class="msg-body">${s(oe.content)}</div>`:Kt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${oe.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(It)}</strong> · <span class="tag">${s(ro[oe.kind]||oe.kind)}</span> ${zt}</span>
              <span class="text-muted">${tt(oe.createdAtUtc)}</span>
            </div>
            ${Ot}
            ${qt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Q.length>0&&ts(ee,Q,t);let ve=new Map(a.allTasksById);for(let oe of L)ve.set(oe.id,oe);let Ce=L.filter(oe=>!oe.isArchived),Be=L.filter(oe=>oe.isArchived),qe=i.subtaskProgress||Qs(L),Qe=Ys(qe,"detail"),$e=oe=>{if(oe.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let It=fo(oe,ve),zt=It.hasInternalDeps&&It.waveCount>1,Kt=new Map;for(let Ut of It.nodes)Kt.set(Ut.waveIndex,(Kt.get(Ut.waveIndex)||0)+1);let qt=-1,Ot=[];It.hasCycle&&Ot.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Ut of It.nodes){if(zt&&Ut.waveIndex!==qt){qt=Ut.waveIndex;let xn=Kt.get(Ut.waveIndex)||1,ps=Ut.inCycle?"依赖环兜底":`第 ${Ut.waveIndex+1} 批${xn>1?` · 可并行 ×${xn}`:""}`;Ot.push(`<div class="wave-group-head"><span class="wave-pill">${s(ps)}</span></div>`)}let _t=Ut.task,ln=[...Ut.inSiblingDeps.map(xn=>Ao(xn,ve,!1)),...Ut.externalDeps.map(xn=>Ao(xn,ve,!0))].join("");Ot.push(`
        <div class="subtask-row" data-jump-task="${_t.id}">
          <span class="task-key task-key-sm">#${_t.id}</span>
          <span class="status-badge st-${s(_t.status)}">${s(xt[_t.status]||_t.status)}</span>
          <span style="flex:1;min-width:120px;">${s(_t.title)}</span>
          ${ln}
          ${_t.mergedCommitHash?`<span class="tag tag-hash">${s(cn(_t.mergedCommitHash))}</span>`:""}
          ${!_t.mergedCommitHash&&_t.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(cn(_t.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Ot.join("")},_e=Bs.has(h.id),pt=Be.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Be.length})</span>
        <span>${_e?"▾":"▸"}</span>
      </button>
      ${_e?`<div class="stack-sm">${$e(Be)}</div>`:""}
    `:"",gt=R.length?R.map(oe=>`
        <div class="subtask-row" data-jump-task="${oe.taskId}">
          <span class="task-key task-key-sm">#${oe.taskId}</span>
          <span class="status-badge st-${s(oe.status)}">${s(xt[oe.status]||oe.status)}</span>
          <span>${s(oe.title)}</span>
          ${oe.mergedCommitHash?`<span class="tag tag-hash">${s(cn(oe.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',it=T.length?T.map(oe=>`<button type="button" class="link-chip" data-jump-task="${oe.id}">#${oe.id} ${s(oe.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Ce.length}${Be.length>0?` · 已归档 ${Be.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${Qe}
      <div class="stack-sm">${$e(Ce)}</div>
      ${pt}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${gt}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${it}</div>
    </div>
  `;let St=h.status!=="Done"&&h.status!=="Cancelled",Vt=document.getElementById("detailSlotCancel");St&&!Vt.querySelector("#actCancel")?Vt.innerHTML=`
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
    `:St||(Vt.innerHTML="");let Tn=C.slice().reverse().map(oe=>`
    <div class="event-item">
      <div class="event-time">${tt(oe.createdAtUtc)} · ${s(oe.kind)}</div>
      <div>${s(oe.message)}</div>
      ${oe.detail?`<pre class="event-detail">${s(oe.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${C.length} 条）</h3>
      <div>${Tn}</div>
    </div>
  `,Hr(h,r,t,n,e,a),Or(e,t,n,a,r)}function Lr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function Ao(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${xt[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function Ar(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let p=new Date(o.startedAtUtc).getTime(),f=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(f-p)/1e3)}}),a=n.reduce((o,p)=>o+p.sec,0)||1,r=n.map(({span:o,sec:p})=>{let f=p/a*100,c=Qn[o.status]||"#64748b",d=`${xt[o.status]||o.status}（第${o.attempt}次）：${mt(p)}`;return`<div style="width:${f.toFixed(2)}%;background:${c};height:100%;" title="${s(d)}"></div>`}).join(""),i=n.map(({span:o,sec:p})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Qn[o.status]||"#64748b"};margin-right:5px;"></i>${s(xt[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${tt(o.startedAtUtc)} → ${o.endedAtUtc?tt(o.endedAtUtc):"进行中"}</span>
      <strong class="mono">${mt(p)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${mt(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function No(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',r=n.length>0?n.map(i=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(i.shortHash)}</span>
          <span>${s(i.subject)}</span>
          <span class="text-muted">${s(i.author)} · ${tt(i.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${r}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Rr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let R=document.getElementById("commitInspectArea");R.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),C=No(T);aa.set(e,T),R.innerHTML=C}catch(T){R.innerHTML=`<div class="banner banner-err">${s(T.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),p=document.getElementById("msgContent"),f=document.getElementById("msgAddImgBtn"),c=document.getElementById("msgAddFileBtn"),d=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),m=()=>os.get(e)||[],h=()=>{if(!o)return;let R=m();o.classList.toggle("hidden",R.length===0&&vn===0);let T=vn>0?`<span class="tag tag-wait">⏳ 正在上传 ${vn} 个附件...</span>`:"";o.innerHTML=Gs(R,t)+T,ts(o,R,t,{onRemovePending:async C=>{let S=m().filter($=>$.id!==C.id);os.set(e,S),h(),await t.deleteAttachment(C.id).catch(()=>{})}})},L=async R=>{if(R.length!==0){vn+=R.length,h();try{let T=m(),C=await ks(R,t,{maxCount:10,currentCount:T.length});C.length>0&&(os.set(e,[...T,...C]),x(`已附加 ${C.length} 个文件，点击发送即可发出`))}catch(T){x(`附件上传失败：${T.message}`)}finally{vn=Math.max(0,vn-R.length),h()}}};h(),f&&d&&(f.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let R=d.files?Array.from(d.files):[];R.length>0&&L(R)}),c&&g&&(c.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let R=g.files?Array.from(g.files):[];R.length>0&&L(R)}),i&&Pn(i,R=>{L(R)}),p&&p.addEventListener("paste",R=>{let T=es(R.clipboardData);T.length>0&&(R.preventDefault(),L(T))}),r&&(r.onsubmit=R=>{R.preventDefault(),(async()=>{try{if(vn>0){x("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,C=document.getElementById("msgContent"),S=C.value.trim(),$=m();if(!S&&$.length===0){x("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,S,T,$.map(U=>U.id)),C.value="",os.delete(e),h(),x($.length>0?`已发送消息（含 ${$.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){x(`发送失败：${T.message}`)}})()})}function Hr(e,t,n,a,r,i){let o=(q,P)=>{let O=document.getElementById(q);O&&(O.onclick=()=>{P().catch(l=>x(l.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>a.onEditTask(e,r.detail.attachments||[]));let f=document.getElementById("detailTaskAttSection"),c=document.getElementById("detailTaskAttGallery"),d=r.detail.attachments||[];c&&d.length>0&&ts(c,d,n,{onDelete:async q=>{await n.deleteAttachment(q.id),x(`已移除附件：${q.fileName}`),await a.onRefresh()}});let m=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,h=r.detail.workspaceFiles||[],L=e.walkthroughDocPath?h.find(q=>q.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):h.find(q=>q.role==="walkthrough"),R=e.planDocPath?h.find(q=>q.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):h.find(q=>q.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(q=>{q.onclick=()=>{let P=q.dataset.openTestLog;P&&a.onOpenTestLogFile(P)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>a.onOpenTaskLogs(e.id));let C=async()=>{let q=await n.openTaskStorageFolder(e.id);x(q.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",C),o("detailOpenStorageDirBtn",C);let S=document.getElementById("detailCopyStorageDirBtn");S&&r.detail.storageDirPath&&(S.onclick=()=>bt(r.detail.storageDirPath,"已复制工单存储空间目录"));let $=document.getElementById("detailReadWalkthroughBtn");$&&L&&($.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let U=document.getElementById("detailEditWalkthroughBtn");U&&(U.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let K=r.detail.governance?.latestParentAuditReportPath||null,y=document.getElementById("detailReadParentAuditBtn");y&&K&&(y.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:K,mode:"preview",readOnly:!0}));let B=document.getElementById("detailApproveParentAuditBtn");B&&(B.onclick=()=>{(async()=>{if(await Je(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){B.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),x(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(P){x(`记录父单审计失败：${P.message}`),B.disabled=!1}}})()});let E=document.getElementById("detailReadPlanBtn");E&&R&&(E.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let D=document.getElementById("detailReadParentContextBtn"),_=r.detail.parentContext;D&&_?.sharedContextDocRelativePath&&(D.onclick=()=>a.onOpenDocument({taskId:_.parentTaskId,taskTitle:_.parentTitle,relativePath:_.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let J=document.getElementById("detailNewDocBtn");if(J&&(J.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),f&&(f.querySelectorAll("[data-ws-open]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsOpen||"",O=q.dataset.wsIstext==="1";P&&(O?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"preview",readOnly:!m,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,P).catch(l=>x(`下载失败：${l.message}`)))}}),f.querySelectorAll("[data-ws-preview]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsPreview||"";P&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"preview",readOnly:!m,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-edit]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsEdit||"";P&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-open-img]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsOpenImg||"",O=h.find(l=>l.relativePath===P);!P||!O||n.getTaskFileUrl(e.id,P,O.mimeType).then(l=>{let u={id:O.attachmentId||`file:${e.id}:${P}`,taskId:e.id,ownerKind:"Task",fileName:O.fileName,mimeType:O.mimeType,sizeBytes:O.sizeBytes,isImage:!0,storagePath:O.storagePath,relativePath:O.relativePath,createdAtUtc:O.updatedAtUtc,downloadUrl:l};$s(u,n,l)}).catch(l=>x(`预览图片失败：${l.message}`))}}),f.querySelectorAll("[data-ws-download]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsDownload||"";P&&n.downloadTaskFile(e.id,P).catch(O=>x(`下载失败：${O.message}`))}}),f.querySelectorAll("[data-ws-delete]").forEach(q=>{q.onclick=()=>{let P=q.dataset.wsDelete||"";P&&n.deleteTaskFile(e.id,P).then(()=>(x(`已删除文件：${P}`),a.onRefresh())).catch(O=>x(`删除失败：${O.message}`))}})),m&&f){let q=async v=>{if(v.length!==0)try{let A=await ks(v,n,{taskId:e.id,maxCount:50,currentCount:d.length});A.length>0&&(x(`已为工单 #${e.id} 添加 ${A.length} 个附件`),await a.onRefresh())}catch(A){x(`上传附件失败：${A.message}`)}};Pn(f,v=>{q(v)});let P=document.getElementById("detailAddImgBtn"),O=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),u=document.getElementById("detailAttFileInput");P&&l&&(P.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let v=l.files?Array.from(l.files):[];v.length>0&&q(v)}),O&&u&&(O.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let v=u.files?Array.from(u.files):[];v.length>0&&q(v)})}let X=document.getElementById("actCreateSub");X&&(X.onclick=()=>a.onCreateSubtask(e.id));let k=document.getElementById("copySessionBtn");k&&(k.onclick=()=>bt(t,"已复制会话标识"));let F=document.getElementById("toggleArchivedSubsBtn");F&&(F.onclick=()=>{Bs.has(e.id)?Bs.delete(e.id):Bs.add(e.id),Ca(r,n,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(q=>{q.onclick=()=>a.onSelectTask(Number(q.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(q=>{q.onclick=P=>{P.stopPropagation(),a.onSelectTask(Number(q.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),x(`工单 #${e.id} 已发布`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),x(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),x(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),x(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),x(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}catch(q){if(!await hn(q,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>a.onRefresh()}))throw q}}),o("actMerge",async()=>{let q=await n.submitForMerge(e.id,"人工手动触发交付",!0);q?.blockedByMissingTestVerification||q?.blockedByUnreadMessages?x(String(q.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):x(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),x(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let I=document.getElementById("wfRetryMode");I&&(I.onchange=()=>{ia.set(e.id,I.value)}),o("actRetry",async()=>{let q=I?.value||ia.get(e.id);await n.retryTask(e.id,q),x(`工单 #${e.id} 已重新激活${q?` (${q})`:""}`),await a.onRefresh()}),o("actWorkflowAbort",async()=>{await Je(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),x(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),x(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),o("actArchive",async()=>{let q=await n.archiveTask(e.id,!0,!1);x(q.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let q=await n.archiveTask(e.id,!0,!0);x(q.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let q=await n.archiveTask(e.id,!1,!1);x(q.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let q=await n.archiveTask(e.id,!1,!0);x(q.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),o("actCancel",async()=>{let q=document.getElementById("cancelPolicy").value,P=document.getElementById("cancelCleanWt").checked,O=await n.cancelTask(e.id,q,P),l=Array.isArray(O?.cancelled)?O.cancelled.length:Array.isArray(O?.cancelledIds)?O.cancelledIds.length:1;x(l>1?`工单 #${e.id} 及关联的 ${l-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),x("已全部标为已确认"),await a.onRefresh()})}function Dr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Wr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=vs(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` · ${tt(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Fr(e,t,n){let a=n?.preview,r=Array.isArray(t?.executions)?t.executions:[],i=new Map;for(let d of r)i.set(d.stepId,d);let o=[];if(a?.nodes?.length)for(let d of a.nodes)o.push({id:d.id,label:d.label||d.id,kind:d.kind||"step",parallelBranchIds:d.parallelBranchIds});else{let d=new Set;for(let g of r)g.stepId.includes("/")&&d.has(g.stepId.split("/")[0])||d.has(g.stepId)||(d.add(g.stepId),o.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run?.currentStepId&&!d.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let p=t?.run?.currentStepId||"",f=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((d,g)=>{let m=i.get(d.id),h=p===d.id,L=m?.status||"Pending";h&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?L="WaitingApproval":h&&f==="WaitingVerify"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingVerify")&&(L="WaitingVerify"):h&&f==="WaitingMerge"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingMerge")&&(L="WaitingMerge"):h&&(f==="Running"||e.status==="Running")&&(!m||m.status==="Pending"||m.status==="Running")&&(L="Running");let R=on(L),T=m&&(m.globalAttempt>1||m.loopIteration>0)?`<span class="wf-step-iter">#${m.globalAttempt}${m.loopIteration>0?`/L${m.loopIteration}`:""}</span>`:"",C="";if(d.kind.toLowerCase()==="parallel"){let S=d.parallelBranchIds?.length?d.parallelBranchIds:[...new Set(r.filter($=>$.stepId.startsWith(`${d.id}/`)).map($=>$.stepId))];S.length>0&&(C=`<span class="wf-step-iter">⑂${S.filter(U=>{let K=i.get(U);return K&&(K.status==="Completed"||K.status==="Done"||K.status==="Skipped")}).length}/${S.length}</span>`)}return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${R.cls}${h?" is-current":""}" title="${s(`${d.id} (${d.kind}) · ${R.label}`)}">
        <span class="wf-step-icon">${R.icon}</span>
        <span class="wf-step-name">${s(d.label)}</span>
        <span class="wf-step-kind">${s(d.kind)}</span>
        ${C}
        ${T}
      </div>
    `}).join("")}</div>`}function Nr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",a=Array.isArray(e.executions)?e.executions:[],r=n?a.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&r.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let p=on(o.status);return`<span class="tag ${p.cls}" title="${s(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${p.icon} ⑂ ${s(o.branchId)}${o.model?` (${s(o.model)})`:""}${o.sessionId?` · ${s(o.sessionId.slice(0,6))}`:""}</span>`}):r.map(o=>{let p=on(o.status),f=o.stepId.slice(n.length+1);return`<span class="tag ${p.cls}" title="${s(`${o.stepId} · ${p.label}`)}">${p.icon} ⑂ ${s(f)}${o.model?` (${s(o.model)})`:""}${o.verdict?` · ${s(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function qr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],i=n.map(([p,f])=>{let c=a.find(g=>g.loopKey===p||g.subflowDomainId===p||g.stepId===p),d=c?` / ${c.maxIterations} (超限→${c.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(p)}">🔁 ${s(p)}: ${f}${s(d)}</span>`});if(i.length===0&&r.length===0)return"";let o=r.slice(-12).reverse().map(p=>{let f=on(p.status),c=p.transitionEdgeKind?`边:${p.transitionEdgeKind}`:"",d=p.verdict?`结论:${p.verdict}`:"",g=p.nextStepId?`→ ${p.nextStepId}`:"",m=p.loopIteration>0?`循环#${p.loopIteration}`:`第${p.globalAttempt}次`,h=p.error||p.summary||"",L=p.endedAtUtc?mt(Math.max(0,(new Date(p.endedAtUtc).getTime()-new Date(p.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${f.cls}">${f.icon} ${s(p.stepId)}</span>
        <span class="tag">${s(p.stepKind)}</span>
        <span class="tag">${s(m)}</span>
        ${c?`<span class="tag tag-plan">${s(c)}</span>`:""}
        ${d?`<span class="tag">${s(d)}</span>`:""}
        ${g?`<span class="tag">${s(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(L)}</span>
        ${h?`<div class="wf-exec-note">${s(h)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${o?`<div class="wf-exec-list">${o}</div>`:""}
    </div>
  `}function La(e,t,n,a,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",Cn="";return}let p=i.querySelector("#humanCompleteSummary");p&&Ms.set(o.id,p.value);let f=i.querySelector("#humanCompleteCommit");f&&Is.set(o.id,f.value);let c=i.querySelector("#humanAssistInstruction");c&&Es.set(o.id,c.value);let d=i.querySelector("#humanAssistAdapter");d&&ta.set(o.id,d.value);let m=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(v=>v.status!=="Done"&&v.status!=="Cancelled"),h=o.status==="Done"||o.status==="Cancelled",L=o.status==="Waiting"&&o.waitKind==="HumanAction",R=!h&&(L||o.status==="Failed"),T=as.has(o.id),C=a.adapters||[],S=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:m.map(v=>v.taskId),assistExpanded:T,adapters:C.map(v=>`${v.name}:${v.isAvailable?1:0}`)});if(S===Cn&&i.children.length>0)return;Cn=S;let $=o.description?.trim()?Zn(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',U=Ms.get(o.id)??"",K=Is.get(o.id)??"",y=Es.get(o.id)??"",B=ta.get(o.id)??"",E=[`<option value=""${B?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...C.map(v=>{let A=v.displayName||v.name;return`<option value="${s(v.name)}"${B===v.name?" selected":""}>${s(A)}（${v.isAvailable?"就绪":"未连"}）</option>`})].join(""),D=L?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${m.map(v=>`#${v.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",_=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${s(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${s(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",J=h?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${s(D)}</div>
            <div class="text-muted" style="font-size:11.5px;margin-top:2px;">
              本工单为【人工参与】关卡，不自动调度 AI，且禁止 AI 通过 CLI/MCP 自动完单。
            </div>
          </div>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="humanAssistToggleBtn" title="拉起一个 AI 会话协助调整上下游工单、修改计划或排查前置成果问题">
              🤖 ${T?"收起 AI 协助面板":"拉起 AI 会话进行调整"}
            </button>
          </div>
        </div>
        ${_}
        ${R?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${s(U)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${s(K)}" placeholder="留空表示无代码提交" />
              </label>
              <button type="button" class="btn btn-success" id="humanCompleteBtn" style="height:34px;flex-shrink:0;">✓ 确认完成并解锁下游</button>
            </div>
          </div>
        `:""}
        ${T?`
          <div class="human-assist-box" id="humanAssistBox">
            <div class="human-assist-box-head">
              <span>🤖 拉起 AI 协助会话（不改变本单待人工状态，不创建 Worktree）</span>
            </div>
            <label class="field">
              <span>补充指示（可选：告诉 AI 需要修改哪些下游工单、调整计划或核查什么问题）</span>
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${s(y)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${E}</select>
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${$}</div>
    </div>
    ${J}
  `;let X=i.querySelector("#humanGuideMarkdownBody");X&&X.querySelectorAll("a.md-rel-link").forEach(v=>{v.onclick=A=>{A.preventDefault();let W=v.dataset.mdRelLink;W&&n.onOpenDocument({taskId:o.id,relativePath:W,readOnly:h||!!o.isArchived})}});let k=i.querySelector("#humanCompleteSummary");k&&(k.oninput=()=>Ms.set(o.id,k.value));let F=i.querySelector("#humanCompleteCommit");F&&(F.oninput=()=>Is.set(o.id,F.value));let I=i.querySelector("#humanAssistInstruction");I&&(I.oninput=()=>Es.set(o.id,I.value));let q=i.querySelector("#humanAssistAdapter");q&&(q.onchange=()=>ta.set(o.id,q.value));let P=i.querySelector("#humanCopyAssistSessionBtn");P&&r&&(P.onclick=()=>bt(r,"已复制协助会话标识"));let O=i.querySelector("#humanAssistToggleBtn");O&&(O.onclick=()=>{as.has(o.id)?as.delete(o.id):as.add(o.id),La(e,t,n,a,r)});let l=i.querySelector("#humanCompleteBtn");l&&(l.onclick=()=>{(async()=>{let v=(k?.value||"").trim()||"人工确认完成",A=(F?.value||"").trim()||void 0;l.disabled=!0,l.textContent="提交中...";try{await t.completeTask(o.id,v,A),Ms.delete(o.id),Is.delete(o.id),as.delete(o.id),Cn="",x(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(W){x(`确认完成失败：${W.message}`),l.disabled=!1,l.textContent="✓ 确认完成并解锁下游"}})()});let u=i.querySelector("#humanAssistLaunchBtn");u&&(u.onclick=()=>{(async()=>{let v=(I?.value||"").trim()||void 0,A=(q?.value||"").trim()||void 0;u.disabled=!0,u.textContent="正在拉起会话...";try{let W=await t.launchAssistSession(o.id,{instruction:v,adapterName:A});Es.delete(o.id),Cn="",x(`已拉起 AI 协助会话：${W.sessionTitle||W.sessionId}（${W.adapterName}）`),await n.onRefresh()}catch(W){x(`拉起 AI 协助会话失败：${W.message}`),u.disabled=!1,u.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Nn(e,t,n,a,r){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId))){ra(),i.innerHTML="",delete i.dataset.wfSig;return}let f=o.workflowRunId||"",c=f?Zt.get(f):void 0,d=f?As.get(f):void 0,g=f?rs.get(f):void 0,m=Array.isArray(c?.executions)?c.executions:[],h=o.workflowId?oa.get(o.workflowId):void 0,L=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",R=f?On(f,c):"",C=(R?bn.get(R):void 0)||c?.pendingApproval||null,S=R?wn.get(R):void 0,$=c?.maxTotalSteps||h?.preview?.maxTotalSteps||50,U=JSON.stringify({taskId:o.id,status:o.status,waitKind:o.waitKind,waitReason:o.waitReason,workflowId:o.workflowId,runId:f,runStatus:c?.run?.status,currentStepId:c?.run?.currentStepId,currentExecutionId:c?.run?.currentExecutionId,currentRound:c?.run?.currentRound,budgetExceeded:c?.run?.budgetExceededTriggered,activeBranches:c?.run?.activeParallelBranches?.map(k=>`${k.branchId}:${k.status}:${k.sessionId||""}`),totalSteps:c?.run?.totalStepsExecuted,maxSteps:$,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!h?.preview?.nodes?.length,approvalStep:C?.stepId,approvalNonce:C?.approvalNonce||"",requireNoteOnReject:!!C?.requireNoteOnReject,approvalErr:S,analyticsRounds:d?.rounds?.length??-1,analyticsTokens:d?`${d.totalInputTokens}:${d.totalOutputTokens}:${d.totalCachedTokens}:${d.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:ea});if(i.dataset.wfSig===U)return;let K=document.getElementById("wfApprovalNote");K&&f&&xs.set(f,K.value),ra(),i.dataset.wfSig=U;let y="";if(L&&f){let k=C?.approvalNonce||"",F=C?.prompt||o.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",I=xs.get(f)||"";y=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(C?.stepId||c?.run?.currentStepId||"approval")}</span>
            ${C?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(F)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${C?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(I)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${k?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":S?`获取审批凭证失败：${s(S)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${k?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${k?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${k?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let B=c?.run?.totalStepsExecuted??0,E=c?.run?.status||(o.workflowRunId?"加载中…":"待启动"),D=c?.run?.currentRound??(d?.rounds?.length||0),_=!!h?.preview?.nodes?.length,J=_&&ea==="graph",X=f?Ks(d,{loading:!d&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:c?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${y}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(o.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(E)}</strong>
            · 步数 ${B}/${$}
            ${D>0?` · 轮次 <strong>R${D}</strong>`:""}
            ${c?.run?.currentStepId?` · 当前 <code>${s(c.run.currentStepId)}</code>`:""}
          </span>
          ${_?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${J?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${J?'<div id="detailWfGraphHost"></div>':Fr(o,c,h)}
      ${Nr(c)}
      ${qr(c,h)}
      ${X}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{ea=ea==="graph"?"strip":"graph",delete i.dataset.wfSig,Nn(e,t,n,a,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{f&&(Rs.delete(f),rs.delete(f),t.getWorkflowAnalytics({runId:f,includeRounds:!0}).then(k=>{As.set(f,k),Rs.set(f,Date.now()),Qt===o.id&&(delete i.dataset.wfSig,Nn(e,t,n,a,r))}).catch(k=>{rs.set(f,k.message),Qt===o.id&&(delete i.dataset.wfSig,Nn(e,t,n,a,r))}))}),J&&h?.preview){let k=document.getElementById("detailWfGraphHost");k&&(Ps=ss(k,{mode:"runtime",direction:"LR",readOnly:!0}),Ps.render(Wn(h.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:c?.run,executions:m,currentPrompt:c?.currentPrompt,isApprovalWait:L,onOpenArtifact:F=>{n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:F,mode:"preview"})}}}))}if(L&&f){let k=document.getElementById("wfApprovalNote");k&&(k.oninput=()=>{xs.set(f,k.value)});let F=()=>{Cs(f);let l=On(f,Zt.get(f));t.getWorkflowApproval(f).then(u=>{bn.set(l,u),wn.delete(l);try{Nn(e,t,n,a,r)}catch(v){x(`刷新工作流视图失败：${v.message}`)}}).catch(u=>{wn.set(l,u.message);try{Nn(e,t,n,a,r)}catch{}})},I=document.getElementById("actWfRefreshApproval");I&&(I.onclick=F);let q=async l=>{let u=document.getElementById("actWfApprove"),v=document.getElementById("actWfReject");try{let A=Zt.get(f),W=On(f,A),b=bn.get(W)||A?.pendingApproval,H=b?.approvalNonce;if(!H){x("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let M=document.getElementById("wfApprovalNote"),Y=M?.value.trim()||void 0;if(!l&&b?.requireNoteOnReject&&!Y){x("该审批步骤要求驳回时必须填写原因说明"),M?.focus();return}u&&(u.disabled=!0),v&&(v.disabled=!0),await t.resolveWorkflowApproval(f,{approved:l,approvalNonce:H,note:Y,expectedTaskRevision:o.revision}),xs.delete(f),Cs(f),Ls.delete(f),x(l?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(A){await hn(A,{actionLabel:`工作流审批（工单 #${o.id}）`,onRefresh:()=>n.onRefresh()})||x(`工作流审批操作失败：${A.message}`),Cs(f),Ls.delete(f),F(),u&&(u.disabled=!1),v&&(v.disabled=!1)}},P=document.getElementById("actWfApprove");P&&(P.onclick=()=>{q(!0)});let O=document.getElementById("actWfReject");O&&(O.onclick=()=>{q(!1)})}}async function Or(e,t,n,a,r){let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId)))return;let p=[];if(i.workflowId&&!oa.has(i.workflowId)){let c=`preview:${i.workflowId}`;Xt.has(c)||(Xt.add(c),p.push(t.validateWorkflow(i.workflowId).then(d=>(oa.set(i.workflowId,d),!0)).catch(()=>!1).finally(()=>{Xt.delete(c)})))}let f=!1;if(i.workflowRunId){let c=i.workflowRunId,d=Zt.get(c),g=Ls.get(c)||0,m=["Done","Cancelled"].includes(i.status);if(!d||!m&&Date.now()-g>3e3){let S=`run:${c}`;Xt.has(S)||(Xt.add(S),Ls.set(c,Date.now()),p.push(t.getWorkflowRun(c).then($=>{if(!$?.run)return!1;if(Zt.set(c,$),$.run.status!=="WaitingApproval"&&!$.run.waitingApproval)Cs(c);else if($.pendingApproval?.approvalNonce){let U=On(c,$);bn.set(U,$.pendingApproval),wn.delete(U)}return f=!0,!0}).catch(()=>!1).finally(()=>{Xt.delete(S)})))}let L=As.get(c),R=Rs.get(c)||0;if(!L||!m&&Date.now()-R>5e3){let S=`analytics:${c}`;Xt.has(S)||(Xt.add(S),Rs.set(c,Date.now()),p.push(t.getWorkflowAnalytics({runId:c,includeRounds:!0}).then($=>(As.set(c,$),rs.delete(c),!0)).catch($=>(rs.set(c,$.message),!0)).finally(()=>{Xt.delete(S)})))}if(i.status==="Waiting"&&i.waitKind==="WorkflowApproval"){let S=Zt.get(c),$=On(c,S),U=!!(S?.pendingApproval?.approvalNonce||bn.get($)?.approvalNonce),K=`approval:${$}`;!U&&!Xt.has(K)&&(Xt.add(K),p.push(t.getWorkflowApproval(c).then(y=>{let B=On(c,Zt.get(c));return bn.set(B,y),wn.delete(B),!0}).catch(y=>{let B=On(c,Zt.get(c));return wn.set(B,y.message),!0}).finally(()=>{Xt.delete(K)})))}else Cs(c)}if(p.length!==0)try{let c=await Promise.all(p);if(Qt!==i.id)return;c.some(Boolean)&&(f?Ca(e,t,n,a,r):(La(e,t,n,a,r),Nn(e,t,n,a,r),la(e,t,n),qn(e,t,n)))}catch(c){x(`同步工作流详情失败：${c.message}`)}}function la(e,t,n){let a=document.getElementById("detailSlotGovernance");if(!a)return;let r=e.detail.task,o=e.detail.governance?.pendingExpandCount??0;if(o<=0){Fn.delete(r.id),a.innerHTML="";return}let p=Fn.get(r.id);!p&&!na.has(r.id)&&(na.add(r.id),t.getTaskGovernance(r.id).then(c=>{Fn.set(r.id,c),Qt===r.id&&la(e,t,n)}).catch(()=>{}).finally(()=>{na.delete(r.id)}));let f=p?p.pendingScopeRevisions&&p.pendingScopeRevisions.length>0?p.pendingScopeRevisions:(p.scopeRevisions||[]).filter(c=>c.status==="Pending"):[];a.innerHTML=`
    <div class="section" style="border-color:color-mix(in srgb, var(--warn) 60%, var(--border));">
      <div class="section-head">
        <h3>⚠ 待审批扩范围申请（${o} · r${r.revision??1}）</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${f.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':f.map(c=>`
            <div class="checkpoint-row" style="margin-top:4px;">
              <div style="min-width:0;flex:1;">
                <div><strong>申请 #${c.id}</strong> · <span class="mono">${s((c.addedPaths||[]).join(", "))}</span></div>
                ${c.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${s(c.reason)}</div>`:""}
              </div>
              <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${c.id}">✓ 批准扩范围</button>
            </div>
          `).join("")}
    </div>
  `,a.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{Fn.delete(r.id),la(e,t,n)}),a.querySelectorAll("[data-approve-scope-id]").forEach(c=>{c.addEventListener("click",()=>{let d=Number(c.dataset.approveScopeId);c.disabled=!0,(async()=>{try{await t.approveExpandScope(r.id,{pendingRevisionId:d,expectedRevision:r.revision}),Fn.delete(r.id),x(`工单 #${r.id} 扩范围申请 #${d} 已批准`),await n.onRefresh()}catch(g){await hn(g,{actionLabel:`批准工单 #${r.id} 扩范围申请 #${d}`,onRefresh:async()=>{Fn.delete(r.id),await n.onRefresh()}})||x(`批准扩范围失败：${g.message}`),c.disabled=!1}})()})})}function qn(e,t,n){let a=document.getElementById("detailSlotCheckpoints");if(!a)return;let r=e.detail.task,i=is.has(r.id),o=yn.get(r.id);i&&!o&&!sa.has(r.id)&&(sa.add(r.id),t.listCheckpoints(r.id).then(c=>{yn.set(r.id,Array.isArray(c?.checkpoints)?c.checkpoints:[]),Qt===r.id&&qn(e,t,n)}).catch(()=>{yn.set(r.id,[]),Qt===r.id&&qn(e,t,n)}).finally(()=>{sa.delete(r.id)}));let p=o||[],f=r.executionMode==="PlanOnly";a.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${o?` · ${p.length}`:""}）</h3>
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
        ${o?p.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${p.map(c=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${s(c.checkpointId)}</strong>
                      ${c.label?` · ${s(c.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${c.changedFileCount} 文件 · ${s(tt(c.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${s(c.checkpointId)}" ${f?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,a.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{is.has(r.id)?is.delete(r.id):is.add(r.id),qn(e,t,n)}),a.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{yn.delete(r.id),qn(e,t,n)}),a.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let d=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,d),yn.delete(r.id),x(`工单 #${r.id} 已保存检查点`),qn(e,t,n)}catch(g){x(`保存检查点失败：${g.message}`)}})()}),a.querySelectorAll("[data-rollback-cp]").forEach(c=>{c.addEventListener("click",()=>{let d=c.dataset.rollbackCp||"";d&&(c.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,d,!1),yn.delete(r.id),x(`工单 #${r.id} 已回滚至检查点 ${d}`),await n.onRefresh()}catch(g){await Lo(g,{checkpointId:d,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,d,!0),yn.delete(r.id),x(`工单 #${r.id} 已强制回滚至检查点 ${d}`),await n.onRefresh()}})||await hn(g,{actionLabel:`回滚工单 #${r.id} 检查点 ${d}`,onRefresh:()=>n.onRefresh()})||x(`回滚检查点失败：${g.message}`),c.disabled=!1}})())})})}var da=`# 改动总结（Walkthrough）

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
`,qo=`# 实现方案（Plan）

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
`;function Oo(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),p=document.getElementById("docModeEditBtn"),f=document.getElementById("docInsertWtTplBtn"),c=document.getElementById("docInsertImgBtn"),d=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),h=document.getElementById("docRoleFlagsWrap"),L=document.getElementById("docPreviewPane"),R=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),C=document.getElementById("docSaveBtn"),S=document.getElementById("docCopyPathBtn"),$=document.getElementById("docDownloadBtn"),U=document.getElementById("closeDocViewerBtn"),K=0,y="",B=null,E="preview",D=!1,_=!1,J="",X="",k,F=()=>t.classList.contains("hidden")||D||E!=="edit"?!1:T.value!==X||r.value.trim()!==J,I=async(b,H)=>{if(i)try{let Y=((await e.listTaskFiles(b)).files||[]).filter(te=>te.isText||te.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',...Y.map(te=>`<option value="${s(te.relativePath)}">${s(te.relativePath)}</option>`)].join(""),H&&Y.some(te=>te.relativePath.toLowerCase()===H.toLowerCase())){let te=Y.find(N=>N.relativePath.toLowerCase()===H.toLowerCase());i.value=te?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},q=(b,H)=>{b.querySelectorAll("img[data-md-rel-img]").forEach(M=>{let Y=M.dataset.mdRelImg||"";Y&&e.getTaskFileUrl(H,Y).then(te=>{M.src=te,M.style.cursor="zoom-in",M.onclick=()=>{let N={id:`file:${H}:${Y}`,ownerKind:"Task",fileName:Y.split("/").pop()||Y,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:Y,createdAtUtc:"",downloadUrl:te};$s(N,e,te)}}).catch(()=>{M.alt=`[图片未找到: ${Y}]`})}),b.querySelectorAll("a[data-md-rel-link]").forEach(M=>{M.onclick=Y=>{Y.preventDefault();let te=M.dataset.mdRelLink||"";if(!te)return;let N=te.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(N)?A({taskId:H,taskTitle:y,relativePath:te,mode:"preview",readOnly:D,onSaved:k}):e.downloadTaskFile(H,te).catch(ae=>x(`下载失败：${ae.message}`))}})},P=()=>{let b=(r.value||B?.relativePath||"").trim(),H=T.value;!b||/\.(md|markdown)$/i.test(b)?(L.innerHTML=H.trim()?`<article class="md-body">${Zn(H,{currentRelativePath:b})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',q(L,K)):L.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(b)}</span></div><pre><code>${s(H)}</code></pre></div>`},O=()=>{let b=!D;p.classList.toggle("hidden",!b),C.classList.toggle("hidden",!b||E!=="edit"),f.classList.toggle("hidden",!b||E!=="edit"),c.classList.toggle("hidden",!b||E!=="edit"),h.classList.toggle("hidden",!b||E!=="edit"),o.classList.toggle("active",E==="preview"),p.classList.toggle("active",E==="edit"),r.readOnly=!b||!_&&E==="preview",E==="preview"?(L.classList.remove("hidden"),R.classList.add("hidden"),P()):(L.classList.add("hidden"),R.classList.remove("hidden"),T.focus())},l=b=>{let H=T.selectionStart??T.value.length,M=T.selectionEnd??T.value.length,Y=T.value.slice(0,H),te=T.value.slice(M);T.value=`${Y}${b}${te}`;let N=H+b.length;T.selectionStart=N,T.selectionEnd=N,T.focus()},u=async b=>{if(!K||D||b.length===0)return;let H=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let M of b)try{let Y=(M.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),te=H?`${H}/assets/${Y}`:`assets/${Y}`,N=await e.uploadAttachment(M,{taskId:K,relativePath:te,overwrite:!0}),Z=N.relativePath||te,ae=H&&Z.startsWith(`${H}/`)?`./${Z.slice(H.length+1)}`:`./${Z}`,V=N.isImage?`
![${N.fileName}](${ae})
`:`
[${N.fileName}](${ae})
`;l(V),x(`已写入工单空间并插入相对路径：${Z}`)}catch(Y){x(`上传资源失败：${Y.message}`)}},v=async()=>{let b=r.value.trim();if(!b){x("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}C.disabled=!0;try{let H=await e.writeTaskTextFile(K,b,{content:T.value,markAsPlan:g.checked,markAsWalkthrough:m.checked});B=H.file,_=!1,r.value=H.file.relativePath,J=H.file.relativePath,X=T.value,a.textContent=H.file.storagePath,x(`已保存 ${H.file.relativePath}`),I(K,H.file.relativePath),k&&await k(),E="preview",O()}catch(H){x(`保存文档失败：${H.message}`)}finally{C.disabled=!1}},A=async b=>{try{if(K=b.taskId,y=b.taskTitle,D=!!b.readOnly,k=b.onSaved,B=null,n.textContent=`工单 #${b.taskId} 文档工作台 · ${b.taskTitle}`,g.checked=!!b.defaultMarkAsPlan,m.checked=!!b.defaultMarkAsWalkthrough,I(b.taskId,b.relativePath),b.relativePath){r.value=b.relativePath,a.textContent="加载中...",L.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',ze("docViewerModal");try{let H=await e.readTaskTextFile(b.taskId,b.relativePath);if(!H?.file)throw new Error("文档元数据缺失");B=H.file,_=!1,r.value=H.file.relativePath,a.textContent=H.file.storagePath,T.value=H.content??"",J=H.file.relativePath,X=H.content??"",g.checked=b.defaultMarkAsPlan||H.file.role==="plan",m.checked=b.defaultMarkAsWalkthrough||H.file.role==="walkthrough",E=D?"preview":b.mode||"preview"}catch(H){!D&&b.mode==="edit"?(_=!0,T.value=b.initialTemplate==="walkthrough"?da:b.initialTemplate==="plan"?qo:"",J=r.value.trim(),X=T.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",E="edit"):(L.innerHTML=`<div class="banner banner-err">读取文档失败：${s(H.message)}</div>`,E="preview")}}else _=!0,r.value=b.initialTemplate==="walkthrough"?"walkthrough.md":b.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=b.initialTemplate==="walkthrough"?da:b.initialTemplate==="plan"?qo:`# 文档标题

`,J=r.value.trim(),X=T.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",E=D?"preview":"edit",ze("docViewerModal");O()}catch(H){x(`打开文档失败：${H.message}`)}},W=()=>{Fe("docViewerModal")};return Ye({id:"docViewerModal",onClose:W,hasUnsavedChanges:F,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let b=i.value;if(!(!b||!K)){if(F()){x("当前文档有未保存修改，请先保存后再切换文件"),i.value=B?.relativePath||"";return}A({taskId:K,taskTitle:y,relativePath:b,mode:"preview",readOnly:D,onSaved:k})}}),o.onclick=()=>{E="preview",O()},p.onclick=()=>{D||(E="edit",O())},f.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?l(`

${da}`):T.value.trim()||(T.value=da),m.checked=!0,r.value.trim()||(r.value="walkthrough.md")},c.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let b=d.files?Array.from(d.files):[];b.length>0&&u(b)},Pn(T,b=>{u(b)}),T.addEventListener("paste",b=>{let H=es(b.clipboardData);H.length>0&&(b.preventDefault(),u(H))}),T.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),!D&&E==="edit"&&v())}),C.onclick=()=>{v()},S.onclick=()=>{let b=B?.storagePath||r.value.trim();b&&bt(b,"已复制文档路径")},$.onclick=()=>{let b=B?.relativePath||r.value.trim();!b||!K||e.downloadTaskFile(K,b).catch(H=>x(`下载失败：${H.message}`))},U.onclick=W,{openDocument:A,close:W}}var Vo="agentboard.followAgent.enabled",Ur=2400,_r=9e3,jr=12,Vr=new Set(["agent","cli","workflow"]),zr=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function Kr(){try{return window.localStorage.getItem(Vo)==="1"}catch{return!1}}function Uo(e){try{window.localStorage.setItem(Vo,e?"1":"0")}catch{}}function Aa(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function _o(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function Gr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function jo(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function zo(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),a=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=Kr(),p=!1,f="",c="Connecting",d="",g=0,m=0,h=null,L=[],R,T,C=null,S=()=>c==="Connecting"?"Connecting":c==="Reconnecting"?"Reconnecting":c==="Disconnected"?"Disconnected":o?p?"Paused":h?"Following":"Waiting":"Connected",$=()=>{if(!t||!n||!a)return;let I=S(),{label:q,dotClass:P}=jo(I);t.dataset.followState=I,t.classList.toggle("is-follow-active",I==="Following"||I==="Waiting"),t.classList.toggle("is-follow-paused",I==="Paused"),n.className=`live-dot follow-dot ${P}`,a.textContent=q,t.title=`跟随智能体 (${I}) · 仓库修订 r${g} · SSE #${m}`},U=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},K=()=>{U(),C=null,i&&(i.classList.add("hidden"),i.innerHTML="")},y=(I,q=!1)=>{if(!i)return;C=I,U();let P=I.taskId?`#${I.taskId}`:"看板",O=I.revision?` · r${I.revision}`:"",l=_o(I.actorKind),u=Gr(I.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${s(l)} · ${s(u)}</span>
          <strong class="mono">${s(P)}${s(O)}</strong>
          <span class="text-faint">${s(js(I.atUtc))}</span>
          ${q?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${s(I.summary||I.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${q?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${I.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${ye("eye",12)}<span>定位</span></button>`:""}
        ${I.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${I.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),_()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",v=>{v.stopPropagation(),I.taskId&&(e.onLocateTask(I.taskId,I.targetType),B(I.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",v=>{v.stopPropagation(),I.taskId&&e.onOpenTaskDetail(I.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",v=>{v.stopPropagation(),I.taskId&&e.onRollbackCheckpoint(I.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",v=>{v.stopPropagation(),K()}),T=window.setTimeout(()=>{K()},_r)},B=I=>{R!==void 0&&(window.clearTimeout(R),R=void 0),document.querySelectorAll("[data-agent-flash]").forEach(P=>{delete P.dataset.agentFlash});let q=()=>{let P=document.querySelector(`.task-row-card[data-task-id="${I}"]`);P&&(P.dataset.agentFlash="true");let O=document.getElementById("detailId"),l=document.getElementById("detailDrawer");if(l&&!l.classList.contains("hidden")&&O?.textContent===`#${I}`){let u=l.querySelector(".modal-detail-card");u&&(u.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{q(),window.setTimeout(q,160)}),R=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(P=>{delete P.dataset.agentFlash}),R=void 0},Ur)},E=()=>{if(!r)return;let I=S(),{label:q,dotClass:P}=jo(I),O=h?js(h.atUtc):"暂无",l=h?`${h.taskId?`#${h.taskId} `:""}${h.summary||h.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",u=L.length>0?L.slice(0,6).map(v=>`
          <button type="button" class="follow-event-row" data-follow-jump="${v.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${s(_o(v.actorKind))}</span>
              <span class="mono">${v.taskId?`#${v.taskId}`:"全局"}${v.revision?` · r${v.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${s(js(v.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${s(v.summary||v.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${P}"></i>
          <strong>Follow Agent · ${s(q)}</strong>
          <span class="tag mono">${s(I)}</span>
        </div>
        <button type="button" class="btn btn-xs ${o?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${o?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${p&&o?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${f?`（${s(f)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${s(d||"-")} · 修订合计 r${g}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${m}</div>
        <div class="kv-k">最近提交</div><div>${s(O)} · <span class="text-muted">${s(l)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${ye("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${u}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",v=>{v.stopPropagation(),J(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),_()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",v=>{v.stopPropagation(),e.onReconnect(),x("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(v=>{v.addEventListener("click",A=>{A.stopPropagation();let W=Number(v.dataset.followJump);Number.isFinite(W)&&W>0&&(e.onLocateTask(W),B(W),e.onOpenTaskDetail(W))})})},D=(I="")=>{!o||p||(p=!0,f=I,$(),r&&!r.classList.contains("hidden")&&E(),C&&i&&!i.classList.contains("hidden")&&y(C,!0))},_=()=>{o=!0,p=!1,f="",Uo(!0),$(),r&&!r.classList.contains("hidden")&&E(),h?.taskId?(e.onLocateTask(h.taskId,h.targetType),B(h.taskId),y(h,!1)):x("已恢复 Follow Agent 实时跟随")},J=I=>{o=I,p=!1,f="",Uo(o),o||K(),$(),r&&!r.classList.contains("hidden")&&E(),x(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},X=I=>{!o||p||Aa(I.target)||D("指针交互")},k=I=>{!o||p||Aa(I.target)||D("滚轮浏览")},F=I=>{!o||p||zr.has(I.key)||Aa(I.target)||D("键盘输入")};return window.addEventListener("pointerdown",X,{capture:!0,passive:!0}),window.addEventListener("wheel",k,{capture:!0,passive:!0}),window.addEventListener("keydown",F,{capture:!0,passive:!0}),$(),{getState:S,isEnabled:()=>o,setEnabled:J,resume:_,pause:D,setConnectionState(I){c=I,$(),r&&!r.classList.contains("hidden")&&E()},setRepoMeta(I){I.repoName!==void 0&&(d=I.repoName),typeof I.boardRevision=="number"&&(g=I.boardRevision),typeof I.latestSeq=="number"&&I.latestSeq>m&&(m=I.latestSeq),$(),r&&!r.classList.contains("hidden")&&E()},handleActivity(I){typeof I.seq=="number"&&I.seq>m&&(m=I.seq),L=[I,...L.filter(P=>P.seq!==I.seq)].slice(0,jr);let q=Vr.has((I.actorKind||"").toLowerCase());q&&(h=I),$(),r&&!r.classList.contains("hidden")&&E(),!(!o||!q)&&(p||(I.taskId&&(e.onLocateTask(I.taskId,I.targetType),B(I.taskId)),y(I,!1)))},handleResyncRequired(I){typeof I.latestSeq=="number"&&I.latestSeq>m&&(m=I.latestSeq),$(),r&&!r.classList.contains("hidden")&&E()},renderPopover:E,destroy(){window.removeEventListener("pointerdown",X,{capture:!0}),window.removeEventListener("wheel",k,{capture:!0}),window.removeEventListener("keydown",F,{capture:!0}),U(),R!==void 0&&window.clearTimeout(R)}}}var Ko=null;function Go(){Ko===null&&(Ko=window.setInterval(Un,1e3))}function Un(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",p=Number(t.dataset.liveEstMs||0);if(p>0){let f=p/1e3,c=Math.max(0,f-r);r>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${mt(r)} · 高于平时(~${mt(f)})${o}`):c>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${mt(r)} · 约剩 ${mt(c)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${mt(r)} · 即将完成${o}`)}else t.textContent=`${i}${mt(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let p=Math.min(.95,Math.max(.08,(e-o)/a)),f=Math.min(97,Math.max(4,Math.round(r+i*p)));t.style.width=`${f}%`})}function Qo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),p=document.getElementById("logTaskIdInput"),f=document.getElementById("logSearchInput"),c=document.getElementById("logAutoRefreshCb"),d=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),m=document.getElementById("logLiveList"),h=document.getElementById("logFileKindSelect"),L=document.getElementById("logFileSelect"),R=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),C=document.getElementById("logCopyPathBtn"),S=document.getElementById("logFileMeta"),$=document.getElementById("logFileContent"),U=document.getElementById("closeLogViewerBtn"),K="live",y=null,B=[],E="",D=()=>{y!==null&&(window.clearInterval(y),y=null)},_=()=>{D(),!t.classList.contains("hidden")&&K==="live"&&c.checked&&(y=window.setInterval(()=>{k()},3e3))},J=l=>{K=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),r.classList.toggle("hidden",l!=="live"),i.classList.toggle("hidden",l!=="files"),_()},X=l=>{if(l.length===0){m.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let u=[...l].reverse();m.innerHTML=u.map(v=>{let A=(v.level||"Information").toLowerCase(),W=A==="error"||A==="critical"?"log-lvl-err":A==="warning"?"log-lvl-warn":A==="debug"||A==="trace"?"log-lvl-dbg":"log-lvl-inf",b=(v.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${W}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(tt(v.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(v.level)}</span>
            <span class="mono text-muted" title="${s(v.category)}">${s(b)}</span>
            ${v.taskId?`<span class="tag tag-parent">#${v.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(v.message)}</div>
          ${v.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(v.exception)}</pre></details>`:""}
        </div>
      `}).join("")},k=async()=>{try{let l=p.value.trim().replace(/^#/,""),u=l&&/^\d+$/.test(l)?Number(l):void 0,v=await e.queryLogs({level:o.value||void 0,search:f.value.trim()||void 0,taskId:u,limit:300});g.textContent=`共 ${v.count} 条 · 服务端日志目录：${v.logsDirectory}`,X(v.entries||[])}catch(l){g.textContent=`读取日志失败：${l.message}`}},F=async(l,u)=>{try{let v=h.value||"all",A=await e.listLogFiles(v);if(B=A.files||[],B.length===0){L.innerHTML='<option value="">（暂无日志文件）</option>',S.textContent=`服务端目录：${A.logsDirectory} · 测试日志目录：${A.testLogsDirectory}`,$.textContent="暂无可查看的日志文件。";return}if(L.innerHTML=B.map(W=>{let b=(W.sizeBytes/1024).toFixed(1),H=W.kind==="test"?"[测试]":"[服务]",M=`${W.kind}::${W.fileName}`;return`<option value="${s(M)}">${s(H)} ${s(W.fileName)} (${b} KB)</option>`}).join(""),l&&u){let W=`${l}::${u}`,b=B.find(H=>`${H.kind}::${H.fileName}`.toLowerCase()===W.toLowerCase());b&&(L.value=`${b.kind}::${b.fileName}`)}await I()}catch(v){S.textContent=`加载日志文件列表失败：${v.message}`}},I=async()=>{let l=L.value;if(!l||!l.includes("::"))return;let[u,v]=l.split("::"),A=Number(R.value)||400;$.textContent="正在读取日志...";try{let W=await e.readLogFileTail(u==="test"?"test":"server",v,A);E=W.file.fullPath,S.textContent=`${W.file.fullPath} · 共 ${W.totalLines} 行${W.truncated?`（仅展示最后 ${A} 行）`:""}`,$.textContent=W.content||"（日志文件为空）",$.scrollTop=$.scrollHeight}catch(W){$.textContent=`读取日志文件失败：${W.message}`}},q=async l=>{p.value=l?String(l):"",ze("logViewerModal"),J("live"),await k()},P=async(l,u)=>{h.value=l,ze("logViewerModal"),J("files"),await F(l,u)},O=()=>{D(),Fe("logViewerModal")};return Ye({id:"logViewerModal",onClose:O}),n.onclick=()=>{J("live"),k()},a.onclick=()=>{J("files"),F()},o.onchange=()=>{k()},d.onclick=()=>{k()},c.onchange=_,f.addEventListener("keydown",l=>{l.key==="Enter"&&k()}),p.addEventListener("keydown",l=>{l.key==="Enter"&&k()}),h.onchange=()=>{F()},L.onchange=()=>{I()},R.onchange=()=>{I()},T.onclick=()=>{I()},C.onclick=()=>{E?bt(E,"已复制日志路径"):x("当前没有选中的日志文件")},U.onclick=O,{openLiveLogs:q,openLogFile:P,close:O}}function Yo(e,t,n){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),p=document.getElementById("maintModelList"),f=document.getElementById("maintModelForm"),c=document.getElementById("maintModelId"),d=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),m=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),L=document.getElementById("cleanAllWorktreesBtn"),R=document.getElementById("cleanDeleteBranches"),T=null,C=[],S=()=>{if(!T)return;let K=r.value||kt(T),y=T.adapters?.find(E=>E.name===K);if(i){let E=!!y?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!E)}let B=T.modelsByAdapter?.[K]||[];p.innerHTML=B.length>0?B.map(E=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(E.displayName)}</strong>
              <span class="tag mono">${s(E.modelId)}</span>
              <span class="tag">${s(E.source)}</span>
              ${E.description?`<span class="task-id">${s(E.description)}</span>`:""}
            </div>
            ${E.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(E.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',p.querySelectorAll("[data-del-model]").forEach(E=>{E.onclick=()=>{let D=E.dataset.delModel;(async()=>{try{await e.deleteModel(K,D),x(`已移除自定义模型 ${D}`),await t()}catch(_){x(`删除失败：${_.message}`)}})()}})},$=()=>{if(C.length===0){m.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}m.innerHTML=C.map((K,y)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(K.worktreePath)}</div>
          <div class="task-id">${s(K.branchName||"(无分支)")} · ${s(K.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${y}">清理</button>
      </div>
    `).join(""),m.querySelectorAll("[data-clean-idx]").forEach(K=>{K.onclick=()=>{let y=C[Number(K.dataset.cleanIdx)];y&&(async()=>{try{let B=await e.cleanupOrphanWorktrees([y.worktreePath],R.checked);x(`已清理 ${B.cleaned} 个工作树`),await U()}catch(B){x(`清理失败：${B.message}`)}})()}})},U=async()=>{m.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let K=await e.listOrphanWorktrees();C=Array.isArray(K)?K:[],$()}catch(K){m.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(K.message)}</div>`}};return Ye({id:"maintModal",onClose:()=>Fe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Fe("maintModal"),r.onchange=S,i&&(i.onclick=()=>{let K=r.value||kt(T);K&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let y=await e.refreshAdapterModels(K);x(`已刷新 ${K} 模型列表（${(y.models||[]).length} 个）`),await t()}catch(y){x(`刷新模型失败：${y.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{Fe("maintModal"),n()}),h.onclick=()=>{U()},L.onclick=()=>{(async()=>{try{let K=await e.cleanupOrphanWorktrees([],R.checked);x(`共清理 ${K.cleaned} 个残留工作树`),await U()}catch(K){x(`批量清理失败：${K.message}`)}})()},f.addEventListener("submit",K=>{K.preventDefault(),(async()=>{try{let y=r.value||kt(T);await e.saveModel(y,c.value.trim(),d.value.trim(),g.value.trim()),f.reset(),x("模型选项已保存"),await t()}catch(y){x(`保存失败：${y.message}`)}})()}),{open(K){T=K;let y=kt(K);r.innerHTML=(K.adapters||[]).map(B=>`<option value="${s(B.name)}" ${B.name===y?"selected":""}>${s(B.displayName||B.name)}</option>`).join(""),S(),ze("maintModal"),U()},refresh(K){T=K,a.classList.contains("hidden")||S()}}}var Qr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],kn=null,ls=!1,$n=null,ds=!1;function Yr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,p)=>o-p),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function Jr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ht(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],p=Array.isArray(e?.rules)?e.rules:[],f=Array.isArray(e?.recentEvents)?e.recentEvents:[],c=kn&&o.find(k=>k.id===kn)||null,d=$n&&p.find(k=>k.id===$n)||null,g=o.length>0?o.map(k=>{let F=e.activePresetId===k.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${F?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(k.name)}</strong>
                ${F?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${k.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(k.description)}</div>`:""}
              <div class="card-meta">${Jr(k)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(k.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(k.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(k.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',m=new Map(o.map(k=>[k.id,k])),h=p.length>0?p.map(k=>{let F=m.get(k.presetId),I=k.timeOfDay==="00:00"?"00:00 (午夜/24:00)":k.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${k.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(I)}</span>
                <span class="tag">${s(Yr(k.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(F?F.name:k.presetId)}</strong>
                ${k.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(k.name||"")}${k.lastTriggeredAtUtc?` · 上次触发：${tt(k.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(k.id)}" data-next-enabled="${k.enabled?"0":"1"}">${k.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(k.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(k.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',L=f.length>0?f.slice(0,10).map(k=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${k.triggerSource==="schedule"?"tag-branch":""}">${k.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(k.presetName)}</strong>
            <span class="text-muted"> · ${s(k.summary)}</span>
            ${k.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(k.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${tt(k.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',R=c?.dispatchPaused===!0?"pause":c?.dispatchPaused===!1?"resume":"keep",T=c?.suspendActiveSessions===!0?"suspend":c?.suspendActiveSessions===!1?"resume":"keep",C=ls?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${c?`编辑预设：${s(c.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${s(c?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${R==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${R==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${R==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
          </select>
        </label>
        <label class="field">
          <span>运行中会话联动</span>
          <select id="perfPresetSessions">
            <option value="keep" ${T==="keep"?"selected":""}>保持不变（不操作现有会话）</option>
            <option value="suspend" ${T==="suspend"?"selected":""}>💤 连带休眠全部运行中会话</option>
            <option value="resume" ${T==="resume"?"selected":""}>▶ 自动恢复休眠中的会话</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>最大 CPU 性能 %（5~100，留空=不变）</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${c?.maxCpuPerformancePercent??""}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${c?.testMaxCpuCores??""}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${c?.maxConcurrency??""}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${c?.maxConcurrentTestRuns??""}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${s(c?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",S=d?.daysOfWeek||[1,2,3,4,5],$=ds?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${d?`编辑规则：${s(d.name||d.timeOfDay)}`:"新增定时规则"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${s(d?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${o.map(k=>`<option value="${s(k.id)}" ${d?.presetId===k.id?"selected":""}>${s(k.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${s(d?.name||"")}" placeholder="如：工作日晚上停止派发" />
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
          ${Qr.map(k=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${k.value}" ${S.includes(k.value)?"checked":""} />
              <span>${k.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${d?.notifyOnTrigger??!0?"checked":""} />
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
      ${g}
      ${C}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${h}
      ${$}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${L}
    </div>
  `;let U=n.querySelector("#perfPlanGlobalEnabled");U&&(U.onchange=()=>{t.onSetEnabled(U.checked).then(k=>{t.onShowToast(k.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Ht(k,t)}).catch(k=>t.onShowToast(`切换失败：${k.message}`))});let K=n.querySelector("#perfApplyTemplateBtn");K&&(K.onclick=async()=>{try{let k=o.length>0||p.length>0,F=!1;if(k){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;F=!1}let I=await t.onApplyTemplate(F);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Ht(I,t)}catch(k){t.onShowToast(`载入模板失败：${k.message}`)}});let y=n.querySelector("#perfAddPresetBtn");y&&(y.onclick=()=>{kn=null,ls=!0,Ht(e,t)});let B=n.querySelector("#perfCancelPresetFormBtn");B&&(B.onclick=()=>{kn=null,ls=!1,Ht(e,t)});let E=n.querySelector("#perfPresetForm");E&&(E.onsubmit=async k=>{k.preventDefault();let F=(n.querySelector("#perfPresetName")?.value||"").trim(),I=(n.querySelector("#perfPresetDesc")?.value||"").trim(),q=n.querySelector("#perfPresetDispatch")?.value||"keep",P=n.querySelector("#perfPresetSessions")?.value||"keep",O=(n.querySelector("#perfPresetCpu")?.value||"").trim(),l=(n.querySelector("#perfPresetCores")?.value||"").trim(),u=(n.querySelector("#perfPresetConc")?.value||"").trim(),v=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),A={id:kn||"",name:F,description:I,dispatchPaused:q==="pause"?!0:q==="resume"?!1:null,suspendActiveSessions:P==="suspend"?!0:P==="resume"?!1:null,maxCpuPerformancePercent:O!==""?Number(O):null,testMaxCpuCores:l!==""?Number(l):null,maxConcurrency:u!==""?Number(u):null,maxConcurrentTestRuns:v!==""?Number(v):null};try{let W=await t.onSavePreset(A);kn=null,ls=!1,t.onShowToast(`已保存性能预设「${F}」`),Ht(W,t)}catch(W){t.onShowToast(`保存预设失败：${W.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(k=>{k.onclick=async()=>{let F=k.dataset.presetId||"";k.disabled=!0;try{let I=await t.onApplyPreset(F,!1);t.onShowToast(I.record.succeeded?`已应用预设「${I.record.presetName}」：${I.record.summary}`:`预设「${I.record.presetName}」部分失败：${I.record.errorMessage||I.record.summary}`),Ht(I.snapshot,t)}catch(I){t.onShowToast(`应用预设失败：${I.message}`)}finally{k.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(k=>{k.onclick=()=>{kn=k.dataset.presetId||null,ls=!0,Ht(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(k=>{k.onclick=async()=>{try{let F=k.dataset.presetId||"",I=o.find(O=>O.id===F);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${I?.name||F}」吗？`,"删除",!0))return;let P=await t.onDeletePreset(F);kn===F&&(kn=null,ls=!1),t.onShowToast("已删除性能预设"),Ht(P,t)}catch(F){t.onShowToast(`删除失败：${F.message}`)}}});let D=n.querySelector("#perfAddRuleBtn");D&&(D.onclick=()=>{$n=null,ds=!0,Ht(e,t)});let _=n.querySelector("#perfCancelRuleFormBtn");_&&(_.onclick=()=>{$n=null,ds=!1,Ht(e,t)});let J=k=>{n.querySelectorAll(".perf-rule-day-cb").forEach(F=>{F.checked=k.includes(Number(F.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>J([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>J([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>J([0,6]));let X=n.querySelector("#perfRuleForm");X&&(X.onsubmit=async k=>{k.preventDefault();let F=(n.querySelector("#perfRuleTime")?.value||"").trim(),I=n.querySelector("#perfRulePreset")?.value||"",q=(n.querySelector("#perfRuleName")?.value||"").trim(),P=n.querySelector("#perfRuleNotify")?.checked??!0,O=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(l=>l.checked).map(l=>Number(l.value));try{let l=await t.onSaveRule({id:$n||"",name:q,enabled:d?.enabled??!0,presetId:I,daysOfWeek:O,timeOfDay:F,notifyOnTrigger:P});$n=null,ds=!1,t.onShowToast("已保存定时计划规则"),Ht(l,t)}catch(l){t.onShowToast(`保存规则失败：${l.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(k=>{k.onclick=async()=>{let F=k.dataset.ruleId||"",I=k.dataset.nextEnabled==="1";try{let q=await t.onToggleRule(F,I);t.onShowToast(I?"已启用定时规则":"已停用定时规则"),Ht(q,t)}catch(q){t.onShowToast(`操作失败：${q.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(k=>{k.onclick=()=>{$n=k.dataset.ruleId||null,ds=!0,Ht(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(k=>{k.onclick=async()=>{let F=k.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let q=await t.onDeleteRule(F);$n===F&&($n=null,ds=!1),t.onShowToast("已删除定时规则"),Ht(q,t)}catch(q){t.onShowToast(`删除失败：${q.message}`)}}})}function Jo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let p=i.name===t?1:0,f=o.name===t?1:0;if(p!==f)return f-p;let c=i.isAvailable?1:0,d=o.isAvailable?1:0;return c!==d?d-c:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,p=!!(t&&i.name===t),f=!!i.capabilities?.supportsLiveProbe,c=!!i.capabilities?.supportsDynamicModelSync,d=!!i.capabilities?.supportsConnectionConfig,g=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(i.transportKind)}</span>`:"",m=p?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",h=f||c||d?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${f?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(i.name)}" title="探活检查 ${s(o)} 连接状态">探活</button>`:""}
           ${c?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(i.name)}" title="刷新并同步 ${s(o)} 可用模型列表">刷新模型</button>`:""}
           ${d?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(o)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${s(i.statusSummary)}">
              ${s(o)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${m}
            ${g}
          </div>
          ${h}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Xo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Xr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Zr(e){return`pwsh -File "${e}"`}function el(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Zo(e,t,n="auto"){let a=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let p=e.offsetWidth||320,f=e.offsetHeight||0,d=n==="left"||n==="auto"&&a.left+a.width/2<r/2?a.left:a.right-p,g=Math.max(o,r-p-o),m=Math.max(o,Math.min(d,g));e.style.left=`${Math.round(m)}px`,e.style.right="auto";let h=a.bottom+6,L=h;if(f>0&&h+f>i-o&&a.top-f-6>=o)L=a.top-f-6;else{let R=f>0?Math.min(f,i-o*2):Math.min(200,i-o*2),T=Math.max(o,i-R-o);L=Math.max(o,Math.min(h,T))}e.style.top=`${Math.round(L)}px`}function Ra(e,t,n){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],p=r?.running||[],f=r?.queued||[],c=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,d=!!(t.snapshot?.queuesPaused||a?.queuesPaused||r?.queuesPaused),g=!!t.snapshot?.hibernateActive,m=i?p.find(E=>E.taskId===i.taskId&&E.kind==="MergeVerify"):void 0,h=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${s(i.taskTitle)}</strong></span>
         </div>
         ${Js(i,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',L=o.length>0?o.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${E.queuePosition}</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${s(E.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${E.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${E.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${E.estimatedWaitMs?`<span class="text-muted">预计等 ~${dt(E.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${E.priority}</span>
          </div>
        </div>
      `).join(""):"",R=p.length>0?p.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${E.taskId}</span> <strong>${s(E.taskTitle)}</strong></span>
          </div>
          ${Ts(E,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',T=f.length>0?f.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${E.queuePosition} 位</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${s(E.taskTitle)}</span>
            <span class="test-progress-meta">${E.estimatedRemainingMs?`约等 ~${dt(E.estimatedRemainingMs)}`:s(E.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",C=d&&!g?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",S=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",$=(r?.diagnostics||[]).filter(E=>E.severity==="Warning"||E.severity==="Error"),U=$.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${$.length} 项测试效能告警：${s($[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${p.length}/${c}</span>
        <button type="button" class="btn btn-xs ${d?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${g?"disabled":""}>${d?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${C}
    ${S}
    ${U}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${h}
        ${L?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${L}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${p.length}/${c} · 队 ${f.length}</span>
        </div>
        ${R}
        ${T?`<div class="text-muted" style="margin-top:4px;">排队名单（${f.length}）</div>${T}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(E=>{E.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(E.dataset.popTask))}});let K=e.querySelector("#popToggleQueuesPausedBtn");K&&!g&&(K.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!d)});let y=e.querySelector("#popResumeQueuesBtn");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let B=e.querySelector("#popUnlockMergeBtn");if(B&&a?.mergeLockTaskId){let E=a.mergeLockTaskId;B.onclick=()=>{(async()=>await Je(`确定手动解除工单 #${E} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let E of["popOpenProfilerBtn","popBannerProfilerBtn"]){let D=e.querySelector(`#${E}`);D&&n.onOpenTestProfilerModal&&(D.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ca(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,p=t.hasActiveRepository!==!1&&!!r,f=r?.maxConcurrency??8,c=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,d=Math.max(1,r?.totalLogicalProcessors??16),g=r?.testMaxCpuCores??0,m=g>0&&g<d?`${g}/${d}`:`不限(${d})`,h=(i||[]).find(P=>P.name==="antigravity"),L=e.dataset.antigravityConnectOpen==="1",R=Xr(t),T=Zr(R),C=el(R),S=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",$=Jo(i,S,L),U=p&&r?`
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
          <span class="stepper-val">${c}</span>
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
      <span class="text-muted">${p&&r?`${s(r.repositoryName)} (${s(r.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${U}
    ${tl(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${S?`<span class="text-muted" style="font-size:11px;">默认：${s(S)}</span>`:""}
      </div>
      ${$}
      ${h?`
      <div id="resAntigravityForm" class="${L?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(C)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(T)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${s(R)}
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
  `;let K=e.querySelector("#resDecConc");K&&(K.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,f-1))});let y=e.querySelector("#resIncConc");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,f+1))});let B=e.querySelector("#resDecTest");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,c-1))});let E=e.querySelector("#resIncTest");E&&(E.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,c+1))});let D=e.querySelector("#resDecCores");D&&(D.onclick=()=>{if(d<=1)return;let P=g<=0||g>=d?d-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,P)});let _=e.querySelector("#resIncCores");_&&(_.onclick=()=>{if(g<=0||g>=d)return;let P=g+1>=d?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,P)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(P=>{P.onclick=()=>{let O=P.dataset.presetId||"";!O||!n.onApplyPerformancePreset||(P.disabled=!0,n.onApplyPerformancePreset(O).finally(()=>{P.disabled=!1}))}});let J=e.querySelector("#resProbeAntigravityBtn");J&&(J.onclick=()=>{n.onProbeAntigravity&&(J.disabled=!0,J.textContent="检测中...",n.onProbeAntigravity().finally(()=>{J.disabled=!1,J.textContent="重连检测"}))});let X=e.querySelector("#resToggleConnectBtn"),k=e.querySelector("#resAntigravityForm");X&&k&&(X.onclick=()=>{let P=k.classList.contains("hidden");e.dataset.antigravityConnectOpen=P?"1":"0",k.classList.toggle("hidden",!P),X.textContent=P?"收起配置":"连接配置"});let F=e.querySelector("#resCopyChatPromptBtn");F&&(F.onclick=()=>{navigator.clipboard?.writeText(C).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${C}`)})});let I=e.querySelector("#resCopySyncCmdBtn");I&&(I.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let q=e.querySelector("#resAgSubmitBtn");q&&(q.onclick=()=>{if(!n.onConnectAntigravity)return;let P=e.querySelector("#resAgAddress")?.value.trim()??"",O=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!P||!O){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}q.disabled=!0,q.textContent="连接中...",n.onConnectAntigravity({lsAddress:P,csrfToken:O,projectId:l||void 0}).then(u=>{u?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{q.disabled=!1,q.textContent="连接"})}),Xo(e,n)}function tl(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(i.id)}" title="${s(i.description||i.name)}">${s(i.name)}</button>`).join("");return`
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
  `}var ei=!1,De=null;function Hs(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function ua(e){if(!De)return;let t=De.resolve;De=null,Fe("pathPickerModal"),t(e)}async function rn(e){if(!De)return;let t=Hs();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await De.transport.browseFileSystem({path:e,mode:De.mode,includeHidden:De.includeHidden});if(!De)return;De.lastResult=n,De.currentPath=n.currentPath||"",De.mode==="directory"&&(De.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Da()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function Da(){if(!De||!De.lastResult)return;let e=Hs(),t=De.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!De.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(i.fullPath)}" title="${s(i.fullPath)}">${ye(o,12)}<span>${s(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{rn(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,p)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===p.length-1?"is-active":""}" data-pp-crumb="${s(i.fullPath)}" title="${s(i.fullPath)}">${s(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";rn(o==="__roots__"?"__roots__":o)}});let a=De.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!a||i.name.toLowerCase().includes(a));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(De?.selectedPath&&De.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),p=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",f=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",c=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",d=i.isDirectory||De?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${s(i.fullPath)}">选中</button>`:"",g=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${s(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${ye(p,15)}</span>
              <span class="path-entry-name" title="${s(i.fullPath)}">${s(i.name)}</span>
              ${f}
            </div>
            <div class="path-entry-actions">
              ${c}
              ${g}
              ${d}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",p=i.dataset.ppDir==="1";i.onclick=()=>{De&&(p?rn(o):(De.selectedPath=o,Ha(),Da()))},i.ondblclick=()=>{De&&(!p||De.mode==="directory")&&ua(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),De&&(De.selectedPath=i.dataset.ppSelect||"",Ha(),e.listEl.querySelectorAll("[data-pp-row]").forEach(p=>{let f=(p.dataset.ppRow||"").toLowerCase()===De?.selectedPath.toLowerCase();p.classList.toggle("is-selected",f)}))}})),Ha()}function Ha(){if(!De)return;let e=Hs(),t=De.selectedPath||De.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function nl(){if(ei)return;ei=!0;let e=Hs();Ye({id:"pathPickerModal",onClose:()=>{if(De){let n=De.resolve;De=null,n(null)}}}),e.closeBtn.onclick=()=>ua(null),e.cancelBtn.onclick=()=>ua(null),e.confirmBtn.onclick=()=>{let n=De?.selectedPath||De?.currentPath||"";n&&ua(n)},e.goBtn.onclick=()=>{rn(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),rn(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{De?.lastResult&&rn(De.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{rn("__roots__")},e.refreshBtn.onclick=()=>{De&&rn(De.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{De&&(De.includeHidden=e.hiddenCb.checked,rn(De.currentPath||"__roots__"))},e.filterInput.oninput=()=>{De&&(De.filterText=e.filterInput.value,Da())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!De||!De.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){x("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await De.transport.createDirectory(De.currentPath,n);e.newFolderWrap.classList.add("hidden"),x(`已创建目录：${a.name}`),await rn(a.fullPath)}catch(a){x(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function sl(e,t={}){nl(),De&&(De.resolve(null),De=null);let n=Hs();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{De={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},ze("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),rn(t.initialPath?.trim()||void 0)})}function Ds(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(a,e),a.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,i.onclick=()=>{sl(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(i)}function al(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ti(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function ni(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function pa(e,t,n){let a=t.repositories||[],r=t.activeRepositoryId||null,i=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(o=>{let p=!!(r&&o.id===r),f=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${p?"is-active":""}" data-switch-repo="${s(o.id)}" title="${s(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${p?"✓ ":""}${s(o.name)} <span class="text-muted" style="font-weight:400;">· ${s(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ti(o.vcsKind)}
              ${ni(o)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let p=o.dataset.switchRepo||"";if(!p||p===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(p).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function si(e,t,n,a){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",p=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",f=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${p?`（当前：${s(p)}）`:""}</option>`,...r.map(T=>{let C=T.displayName||T.name,S=T.isAvailable?"就绪":"未连";return`<option value="${s(T.name)}"${o===T.name?" selected":""}>${s(C)} (${S})</option>`})].join(""),c=r.map(T=>`
    <span class="tag ${T.isAvailable?"tag-hash":""}" title="${s(T.statusSummary)}">
      ${s(T.displayName||T.name)}: ${T.isAvailable?"就绪":"未连"}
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
          <div class="card-meta">${c||'<span class="text-muted">暂无适配器</span>'}</div>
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
  `,Ds(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Ds(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let d=e.querySelector("#emptyAddRepoForm");d.onsubmit=T=>{T.preventDefault();let C=e.querySelector("#emptyAddRepoBtn"),S=e.querySelector("#emptyAddRepoPath").value.trim(),$=e.querySelector("#emptyAddRepoName").value.trim(),U=e.querySelector("#emptyAddRepoBranch").value.trim(),K=e.querySelector("#emptyAddInitGit").checked;S&&(C.disabled=!0,C.textContent="添加中...",n.addOrCreateRepository({path:S,name:$||void 0,baseBranch:U||void 0,createDirectory:!1,initializeGit:K,createInitialCommit:!0,activate:!0}).then(async y=>{x(`已添加仓库：${y.repository.name}`),await a.onRepositoryChanged()}).catch(y=>{x(`添加仓库失败：${y.message}`)}).finally(()=>{C.disabled=!1,C.textContent="添加并进入看板"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=T=>{T.preventDefault();let C=e.querySelector("#emptyCreateRepoBtn"),S=e.querySelector("#emptyCreateRepoPath").value.trim(),$=e.querySelector("#emptyCreateRepoName").value.trim(),U=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",K=e.querySelector("#emptyCreateInitCommit").checked;S&&(C.disabled=!0,C.textContent="创建中...",n.addOrCreateRepository({path:S,name:$||void 0,baseBranch:U,createDirectory:!0,initializeGit:!0,createInitialCommit:K,activate:!0}).then(async y=>{x(`已新建并切换到仓库：${y.repository.name}`),await a.onRepositoryChanged()}).catch(y=>{x(`新建仓库失败：${y.message}`)}).finally(()=>{C.disabled=!1,C.textContent="新建并进入看板"}))};let m=e.querySelector("#emptyUserPrefForm"),h=e.querySelector("#emptyPrefAdapter"),L=e.querySelector("#emptyPrefModelHost"),R=Ft(L,{transport:n,boardState:t,adapterName:h.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});h.onchange=()=>{R.setState({adapterName:h.value})},m.onsubmit=T=>{T.preventDefault();let C=h.value,S=R.getValue();n.updateUserConfig({defaultAdapter:C,defaultModel:S}).then(async()=>{x("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch($=>{x(`保存失败：${$.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ai(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),r=document.getElementById("repoMgrTabReposBtn"),i=document.getElementById("repoMgrTabUserBtn"),o="repos",p=null,f=[],c=null,d=null,g=[],m=()=>{for(let S of g)S.destroy();g=[]},h=()=>{m(),Fe("repoManagerModal")};Ye({id:"repoManagerModal",onClose:h}),document.getElementById("closeRepoManagerBtn").onclick=h,r.onclick=()=>{o="repos";try{R()}catch(S){x(`渲染仓库配置面板失败：${S.message}`)}},i.onclick=()=>{o="user";try{R()}catch(S){x(`渲染仓库配置面板失败：${S.message}`)}};async function L(S){p=S;try{let $=await e.listRepositories();f=$.repositories||[],c=$.activeRepositoryId||null,d=$.userConfig||S?.userConfig||null}catch{f=S?.repositories||[],c=S?.activeRepositoryId||null,d=S?.userConfig||null}try{R()}catch($){x(`渲染仓库配置面板失败：${$.message}`)}}function R(){r.classList.toggle("active",o==="repos"),i.classList.toggle("active",o==="user"),o==="repos"?T():C()}function T(){m();let S=p?.adapters||[],$=f.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':f.map(y=>{let B=!!(c&&y.id===c),E=y.configuredDefaultAdapter||"",D=[`<option value=""${E?"":" selected"}>跟随用户默认${d?.effectiveDefaultAdapter?`（${s(d.effectiveDefaultAdapter)}）`:""}</option>`,...S.map(k=>{let F=k.displayName||k.name;return`<option value="${s(k.name)}"${E.toLowerCase()===k.name.toLowerCase()?" selected":""}>${s(F)}（${k.isAvailable?"就绪":"未连"}）</option>`})].join(""),_=!!(y.configuredDefaultAdapter||y.configuredDefaultModel),J=y.effectiveDefaultAdapter||d?.effectiveDefaultAdapter||"-",X=y.effectiveDefaultModel||d?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${B?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(y.name)}</strong>
                <span class="tag">${s(y.baseBranch||"main")}</span>
                ${ti(y.vcsKind)}
                ${ni(y)}
                ${_?`<span class="tag tag-plan" title="仓库级模型覆写：${s(J)} / ${s(X)}">仓级模型</span>`:""}
                ${B?'<span class="tag tag-hash">当前活跃</span>':""}
                ${y.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${y.loadError?`<span class="tag tag-warn" title="${s(y.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${y.activeTaskCount} · 运行 ${y.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(y.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(y.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(y.id)}">${D}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(y.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(y.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${_?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(y.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(J)}</code> / <code>${s(X)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(y.id)}" ${y.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(y.id)}" ${y.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(y.id)}">
                    <option value="Agent"${(y.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${y.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${y.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(y.id)}">
                    <option value="EnforceWhenDeclared"${(y.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${y.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${y.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${y.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(y.id)}">
                    <option value="Auto"${(y.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${y.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${y.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(y.id)}" ${y.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(y.id)}" value="${s((y.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(y.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${B?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(y.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(y.id)}" data-mgr-name="${s(y.name)}">移除</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${f.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${$}</div>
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
    `;for(let y of f){let B=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(y.id)}"]`),E=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(y.id)}"]`),D=a.querySelector(`[data-mgr-save-model="${CSS.escape(y.id)}"]`),_=a.querySelector(`[data-mgr-reset-model="${CSS.escape(y.id)}"]`);if(!B||!E||!D)continue;let J=Ft(E,{transport:e,boardState:p,adapterName:B.value||"auto",value:y.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});g.push(J),B.onchange=()=>{J.setState({adapterName:B.value||"auto"})},D.onclick=()=>{D.disabled=!0,D.textContent="保存中...",e.updateRepositorySettings(y.id,{defaultAdapter:B.value,defaultModel:J.getValue()}).then(async X=>{f=X.repositories||f;let k=X.syncedTaskCount??0,F=k>0?`（已同步更新 ${k} 个未开始工单）`:"";x(`已保存「${X.repository.name}」默认模型配置${F}`),await t.onUserConfigUpdated(),T()}).catch(X=>{x(`保存仓库模型配置失败：${X.message}`)}).finally(()=>{D.disabled=!1,D.textContent="保存模型"})},_&&(_.onclick=()=>{_.disabled=!0,e.updateRepositorySettings(y.id,{defaultAdapter:"",defaultModel:""}).then(async X=>{f=X.repositories||f;let k=X.syncedTaskCount??0,F=k>0?`（已同步更新 ${k} 个未开始工单）`:"";x(`已恢复「${X.repository.name}」跟随用户默认模型${F}`),await t.onUserConfigUpdated(),T()}).catch(X=>{x(`恢复默认失败：${X.message}`)}).finally(()=>{_.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(y=>{y.onchange=()=>{let B=y.dataset.mgrWtToggle||"";if(!B)return;let E=y.checked;y.disabled=!0,e.updateRepositorySettings(B,{requireWalkthrough:E}).then(async D=>{f=D.repositories||f,x(`已为仓库「${D.repository.name}」${E?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(D=>{y.checked=!E,x(`更新仓库 Walkthrough 开关失败：${D.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(y=>{y.onchange=()=>{let B=y.dataset.mgrAuditToggle||"";if(!B)return;let E=y.checked;y.disabled=!0,e.updateRepositorySettings(B,{requireParentAuditRound:E}).then(async D=>{f=D.repositories||f,x(`已为仓库「${D.repository.name}」${E?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(D=>{y.checked=!E,x(`更新父单独立审计开关失败：${D.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(y=>{let B=y.dataset.mgrReviewPolicy||"",E=y.value;y.dataset.prev=E,y.onchange=()=>{if(!B)return;let D=y.value,_=y.dataset.prev||"Agent";y.disabled=!0,e.updateRepositorySettings(B,{reviewPolicy:D}).then(async J=>{f=J.repositories||f,y.dataset.prev=D,x(`已将「${J.repository.name}」最低审阅策略设为 ${D}`),await t.onUserConfigUpdated()}).catch(J=>{y.value=_,x(`更新审阅策略失败：${J.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(y=>{let B=y.dataset.mgrScopeMode||"",E=y.value;y.dataset.prev=E,y.onchange=()=>{if(!B)return;let D=y.value,_=y.dataset.prev||"EnforceWhenDeclared";y.disabled=!0,e.updateRepositorySettings(B,{scopeEnforcement:D}).then(async J=>{f=J.repositories||f,y.dataset.prev=D,x(`已将「${J.repository.name}」范围校验模式设为 ${D}`),await t.onUserConfigUpdated()}).catch(J=>{y.value=_,x(`更新范围校验模式失败：${J.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(y=>{let B=y.dataset.mgrIsolationMode||"",E=y.value;y.dataset.prev=E,y.onchange=()=>{if(!B)return;let D=y.value,_=y.dataset.prev||"Auto";y.disabled=!0,e.updateRepositorySettings(B,{workspaceIsolationMode:D}).then(async J=>{f=J.repositories||f,y.dataset.prev=D,x(`已将「${J.repository.name}」隔离策略设为 ${D}`),await t.onUserConfigUpdated(),await L(p)}).catch(J=>{y.value=_,x(`更新隔离策略失败：${J.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(y=>{y.onchange=()=>{let B=y.dataset.mgrSelfExpand||"";if(!B)return;let E=y.checked;y.disabled=!0,e.updateRepositorySettings(B,{allowAgentSelfExpandScope:E}).then(async D=>{f=D.repositories||f,x(`已为「${D.repository.name}」${E?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(D=>{y.checked=!E,x(`更新自批扩范围开关失败：${D.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(y=>{let B=y.dataset.mgrSaveScopes||"",E=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(B)}"]`),D=()=>{if(!B||!E)return;let _=al(E.value);y.disabled=!0,y.textContent="保存中...",e.updateRepositorySettings(B,{defaultAllowedScopes:_}).then(async J=>{f=J.repositories||f;let X=J.repository.defaultAllowedScopes||[];E.value=X.join(", "),x(X.length>0?`已保存「${J.repository.name}」默认允许范围（${X.length} 条）`:`已清空「${J.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(J=>{x(`保存默认范围失败：${J.message}`)}).finally(()=>{y.disabled=!1,y.textContent="保存范围"})};y.onclick=D,E&&(E.onkeydown=_=>{_.key==="Enter"&&(_.preventDefault(),D())})}),a.querySelectorAll("[data-mgr-switch]").forEach(y=>{y.onclick=()=>{let B=y.dataset.mgrSwitch||"";B&&(y.disabled=!0,e.switchRepository(B).then(async E=>{x(`已切换仓库：${E.repository.name}`),h(),await t.onRepositoryChanged()}).catch(E=>{x(`切换失败：${E.message}`),y.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(y=>{y.onclick=()=>{let B=y.dataset.mgrRemove||"",E=y.dataset.mgrName||B;B&&(async()=>{if(await Je(`确定将仓库「${E}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(B,!1),x(`已移除仓库登记：${E}`),await t.onRepositoryChanged(),await L(p)}catch(_){let J=_.message;if(J.includes("force=true"))try{if(!await Je(`${J}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(B,!0),x(`已强制移除仓库登记：${E}`),await t.onRepositoryChanged(),await L(p)}catch(X){x(`强制移除失败：${X.message}`)}else x(`移除失败：${J}`)}})()}});let U=a.querySelector("#mgrRepoPath");Ds(U,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let K=a.querySelector("#mgrAddRepoForm");K.onsubmit=y=>{y.preventDefault();let B=a.querySelector("#mgrAddRepoSubmitBtn"),E=a.querySelector("#mgrRepoPath").value.trim(),D=a.querySelector("#mgrRepoName").value.trim(),_=a.querySelector("#mgrRepoBranch").value.trim(),J=a.querySelector("#mgrVcsKind")?.value||"Auto",X=a.querySelector("#mgrIsolationMode")?.value||"Auto",k=a.querySelector("#mgrCreateDir").checked,F=a.querySelector("#mgrInitGit").checked||k&&(J==="Auto"||J==="Git"),I=a.querySelector("#mgrInitCommit").checked;E&&(B.disabled=!0,B.textContent="处理中...",e.addOrCreateRepository({path:E,name:D||void 0,baseBranch:_||void 0,vcsKind:J,workspaceIsolationMode:X,createDirectory:k,initializeGit:F,createInitialCommit:I,activate:!0}).then(async q=>{x(`已登记并切换到仓库：${q.repository.name}`),h(),await t.onRepositoryChanged()}).catch(q=>{x(`登记仓库失败：${q.message}`)}).finally(()=>{B.disabled=!1,B.textContent="+ 登记并切换"}))}}function C(){m();let S=d,$=p?.adapters||[],U=S?.defaultAdapter||"auto",K=S?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"",y=[`<option value="auto"${U==="auto"?" selected":""}>自动选择可用运行环境${K?`（当前生效：${s(K)}）`:""}</option>`,...$.map(F=>{let I=F.displayName||F.name;return`<option value="${s(F.name)}"${U===F.name?" selected":""}>${s(I)}（${F.isAvailable?"就绪":"未连"}）</option>`})].join(""),B=F=>[`<option value=""${!F||F==="auto"?" selected":""}>跟随默认执行环境${K?`（${s(K)}）`:""}</option>`,...$.map(I=>{let q=I.displayName||I.name;return`<option value="${s(I.name)}"${F.toLowerCase()===I.name.toLowerCase()?" selected":""}>${s(q)}（${I.isAvailable?"就绪":"未连"}）</option>`})].join(""),E=Xn.map(F=>{let q=S?.modelTiers?.[F.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${F.badgeClass}">${s(F.label.toUpperCase())}</span>
              <strong>${s(F.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(F.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${F.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${F.key}">${B(q)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${F.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");a.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${s(S?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${s(S?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ye("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${E}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${y}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(S?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${s(S?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${S?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(S?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${s(S?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${S?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let D=a.querySelector("#ucDefaultAdapter"),_=Ft(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:p,adapterName:D.value,value:S?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.push(_);let J={};for(let F of Xn){let I=a.querySelector(`#ucTierAdapter_${F.key}`),q=a.querySelector(`#ucTierModelHost_${F.key}`),P=S?.modelTiers?.[F.key],O=I.value||D.value||"auto",l=Ft(q,{transport:e,boardState:p,adapterName:O,value:P?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${F.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});g.push(l),J[F.key]={adapterSelect:I,modelSelector:l},I.onchange=()=>{let v=I.value||D.value||"auto",A=v==="auto"?S?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"":v,W=p?.modelsByAdapter?.[A]||[],b=l.getValue(),H=!b||W.some(M=>M.modelId.toLowerCase()===b.toLowerCase());l.setState({adapterName:v,value:H?b:W[0]?.modelId||""})};let u=a.querySelector(`[data-clear-tier="${F.key}"]`);u&&(u.onclick=()=>{I.value="",l.setState({adapterName:D.value||"auto",value:""})})}D.onchange=()=>{_.setState({adapterName:D.value});for(let F of Xn){let I=J[F.key];I.adapterSelect.value||I.modelSelector.setState({adapterName:D.value||"auto"})}};let X=a.querySelector("#ucDefaultWorktreeRoot");Ds(X,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let k=a.querySelector("#userConfigForm");k.onsubmit=F=>{F.preventDefault();let I=a.querySelector("#ucSaveBtn"),q=D.value,P=_.getValue(),O=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),l=a.querySelector("#ucServerHost").value.trim(),u=Number(a.querySelector("#ucServerPort").value)||18490,v=a.querySelector("#ucUpdateFeedUrl").value,A=a.querySelector("#ucNotifyHumanAction").checked,W={pro:{adapterName:J.pro.adapterSelect.value,model:J.pro.modelSelector.getValue()},flash:{adapterName:J.flash.adapterSelect.value,model:J.flash.modelSelector.getValue()},lite:{adapterName:J.lite.adapterSelect.value,model:J.lite.modelSelector.getValue()}};I.disabled=!0,e.updateUserConfig({defaultAdapter:q,defaultModel:P,modelTiers:W,defaultWorktreeRoot:O,serverHost:l,serverPort:u,updateFeedUrl:v.trim(),notifyOnHumanActionReady:A}).then(async b=>{d=b,p&&(p.userConfig=b);let H=b.syncedTaskCount??0,M=H>0?`（已同步更新 ${H} 个未开始工单）`:"";x(`逐用户配置与模型档位已保存${M}`),await t.onUserConfigUpdated(),C()}).catch(b=>{x(`保存失败：${b.message}`)}).finally(()=>{I.disabled=!1})}}return{open(S,$="repos"){o=$,ze("repoManagerModal"),L(S)},close:h}}function oi(e,t,n,a){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),p=document.getElementById("scheduleFormTitle"),f=document.getElementById("schName"),c=document.getElementById("schKind"),d=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),h=document.getElementById("schCronExpr"),L=document.getElementById("schCronPreset"),R=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),C=document.getElementById("schTitleTemplate"),S=document.getElementById("schDesc"),$=document.getElementById("schPriority"),U=document.getElementById("schMode"),K=document.getElementById("schWorkflowWrap"),y=document.getElementById("schWorkflowId"),B=document.getElementById("schWorkflowMeta"),E=document.getElementById("schWorkflowInputsHost"),D=document.getElementById("schAutoMerge"),_=document.getElementById("schTierShortcutHost"),J=document.getElementById("schAdapter"),X=document.getElementById("schModelSelectorHost"),k=document.getElementById("schPreset"),F=document.getElementById("schTagPicker"),I=document.getElementById("schEnabled"),q=document.getElementById("schPublish"),P=null,O=null,l=new Set,u=null,v=[],A=[],W={},b=0,H=()=>{let ne=c.value==="Cron";d.classList.toggle("hidden",ne),g.classList.toggle("hidden",!ne)},M=async(ne,ue=!0)=>{try{let z=U.value==="Workflow";if(K.classList.toggle("hidden",!z),!z){B.textContent="",E.classList.add("hidden"),E.innerHTML="";return}let re=++b;W=ue?{...W,...jt(E)}:{};let ie=ne!==void 0?ne||"":y.value;ie&&!Array.from(y.options).some(pe=>pe.value===ie)&&(y.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(ie)}">${s(ie)}</option>`,y.value=ie);try{v=await mn(e,P?.activeRepositoryId)}catch{v=[]}if(re!==b)return;y.innerHTML=pn(v,ie),y.value=ie;let ce=v.find(pe=>pe.canonicalRef===ie);if(B.textContent=ce?[ce.description,ce.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ie){A=[],E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{A=await fn(e,ie)}catch{A=[]}if(re!==b)return;E.innerHTML=In(A,W,!1,"sch")}catch{}},Y=()=>{Bn(_,P,{adapterName:J.value,model:u?.getValue()||""},{onSelectTier:(ne,ue)=>{if(J.value==="auto")te("auto",ne);else if(ue.isConfigured){let z=(P?.adapters||[]).find(re=>re.name.toLowerCase()===ue.adapterName.toLowerCase());z&&(J.value=z.name),te(J.value,ue.model)}else te(J.value,ne),x(`${ne.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);Y()},onOpenTierConfig:a})},te=(ne,ue)=>{if(!P)return;let z=ne==="auto",re=z?kt(P):ne,ie=P.modelsByAdapter?.[re]||[],ce=ue??(z?"flash":P.config.defaultModel||ie[0]?.modelId||"pro");u?u.setState({boardState:P,adapterName:ne,value:ce,includeTierOptions:z}):u=Ft(X,{transport:e,boardState:P,adapterName:ne,value:ce,allowEmpty:!1,includeTierOptions:z,allowCustom:!0,onChange:()=>Y()}),Y()},N=(ne,ue,z)=>{if(!P)return;let re=kt(P),ie=P.adapters||[],ce=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(re)}）</option>`,...ie.map(Ee=>`<option value="${s(Ee.name)}">${s(Ee.displayName||Ee.name)} (${Ee.isAvailable?"就绪":"未连"})</option>`)];ne&&ne!=="auto"&&!ie.some(Ee=>Ee.name===ne)&&ce.push(`<option value="${s(ne)}">${s(ne)}</option>`),J.innerHTML=ce.join("");let pe=ne||re;J.value=pe,te(pe,ue);let Se=[...new Set(["default",...P.config?.verifyPresets||[],"skip"])];k.innerHTML=Se.map(Ee=>`<option value="${s(Ee)}">${Ee==="default"?"默认验证":Ee==="skip"?"跳过验证":s(Ee)}</option>`).join(""),k.value=z||"default";let Te=an(P.snapshot?.tags||[]);if(Te.length===0){F.innerHTML='<div class="empty-col">暂无标签</div>';return}F.innerHTML=Te.map(({tag:Ee,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${Ee.id}" ${l.has(Ee.id)?"checked":""} />
        <span class="color-dot" style="background:${s(Ee.color)};"></span>
        <span class="picker-text">${s(Ee.name)}</span>
      </label>
    `).join(""),F.querySelectorAll("[data-sch-tag]").forEach(Ee=>{Ee.onchange=()=>{let he=Number(Ee.dataset.schTag);Ee.checked?l.add(he):l.delete(he)}})},Z=()=>{O=null,l=new Set,p.textContent="新建定时任务",o.reset(),c.value="Interval",m.value="60",h.value="0 9 * * *",L.value="",R.value="",T.value="0",$.value="50",U.value="AutoImplement",y.innerHTML='<option value="">— 请选择工作流模板 —</option>',y.value="",A=[],W={},D.value=P?.config.autoMergeByDefault===!1?"false":"true",I.checked=!0,q.checked=!0,H(),M("",!1),N()},ae=ne=>{if(O=ne.id,l=new Set(ne.tagIds||[]),p.textContent=`编辑定时任务 #${ne.id}：${ne.name}`,f.value=ne.name,c.value=ne.scheduleKind,m.value=String(ne.intervalMinutes||60),h.value=ne.cronExpression||"0 9 * * *",L.value="",R.value=ne.precheckCommand||"",T.value=String(typeof ne.precheckTimeoutSeconds=="number"&&ne.precheckTimeoutSeconds>=0?ne.precheckTimeoutSeconds:0),C.value=ne.taskTitleTemplate,S.value=ne.taskDescription||"",$.value=String(ne.priority),!Array.from(U.options).some(z=>z.value===ne.executionMode)&&ne.executionMode){let z=document.createElement("option");z.value=ne.executionMode,z.textContent=ne.executionMode,z.hidden=!0,U.appendChild(z)}U.value=ne.executionMode||"AutoImplement";let ue=ne.workflowId||"";y.innerHTML=ue?`<option value="">— 请选择工作流模板 —</option><option value="${s(ue)}">${s(ue)}</option>`:'<option value="">— 请选择工作流模板 —</option>',y.value=ue,D.value=ne.autoMerge?"true":"false",I.checked=ne.enabled,q.checked=ne.publishImmediately,W=ne.workflowInputs?{...ne.workflowInputs}:{},H(),M(ue,!0),N(ne.adapterName,ne.model,ne.verifyPreset)},V=ne=>{if(ne.scheduleKind==="Cron")return`Cron: ${ne.cronExpression||"-"}`;let ue=ne.intervalMinutes;return ue%1440===0?`每 ${ue/1440} 天`:ue%60===0?`每 ${ue/60} 小时`:`每 ${ue} 分钟`},le=ne=>{let ue=!!(ne.precheckCommand&&ne.precheckCommand.trim()),z=ne.lastPrecheckOutcome&&ne.lastPrecheckOutcome!=="None";if(!ue&&!z&&(ne.healthySkipCount||0)<=0)return"";let re=vs(ne.lastPrecheckOutcome),ie=ne.precheckTimeoutSeconds>0?`${ne.precheckTimeoutSeconds}s`:"不限时",ce=ne.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(tt(ne.lastPrecheckAtUtc))}</span>`:"",pe=ue?`<div class="schedule-precheck-cmd" title="${s(ne.precheckCommand)}">命令 (${ie})：${s(ne.precheckCommand)}</div>`:"",Se=ne.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(ne.lastPrecheckSummary)}">${s(ne.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${re.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${re.tagClass}">${s(re.label)}</span>
            <span class="tag">健康跳过 ${ne.healthySkipCount||0} 次</span>
          </span>
          ${ce}
        </div>
        ${pe}
        ${Se}
      </div>
    `},we=()=>{if(!P)return;let ne=P.snapshot?.scheduledTasks||[];if(ne.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=ne.map(z=>{let re=z.lastTaskStatus?xt[z.lastTaskStatus]||z.lastTaskStatus:"已移除",ie=!!(z.lastTaskId&&z.lastTaskStatus&&!["Done","Cancelled"].includes(z.lastTaskStatus)),ce=!!(z.precheckCommand&&z.precheckCommand.trim()),pe=vs(z.lastPrecheckOutcome),Se=z.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${z.lastTaskId}">上次工单 #${z.lastTaskId} [${s(re)}]</button>`:'<span class="task-id">尚未触发建单</span>',Te=le(z),Ee=z.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(z.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${z.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${z.lastTaskId}">查看阻塞工单 #${z.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${z.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ce||z.lastPrecheckOutcome&&z.lastPrecheckOutcome!=="None"?`<span class="tag ${pe.tagClass}">${s(pe.label)}</span>`:"",He=ce||(z.healthySkipCount||0)>0?` · 健康跳过 ${z.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${z.hasOverlapWarning||z.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(z.name)}</strong>
              <span class="tag ${z.enabled?"tag-hash":""}">${z.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(V(z))}</span>
              ${z.executionMode==="Workflow"||z.workflowId?`<span class="tag tag-wf">WF:${s(un(z.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ce&&ie?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${z.id} · 建单 ${z.triggerCount} 次${He}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(z.taskTitleTemplate)} · ${s(z.model)} · P${z.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${z.enabled?s(tt(z.nextRunAtUtc)):"已停用"}</strong>
            ${z.lastTriggeredAtUtc?` · 上次建单：${s(tt(z.lastTriggeredAtUtc))}`:""}
          </div>
          ${Te}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${Se}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${z.id}" data-next-enabled="${z.enabled?"false":"true"}">${z.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${z.id}">${ce?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${z.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${z.id}">删除</button>
            </div>
          </div>
          ${Ee}
        </div>
      `}).join("");let ue=new Map(ne.map(z=>[z.id,z]));i.querySelectorAll("[data-jump-sch-task]").forEach(z=>{z.onclick=()=>{Fe("scheduleModal"),n(Number(z.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(z=>{z.onclick=()=>{let re=Number(z.dataset.toggleSch),ie=z.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(re,ie),x(ie?"定时任务已启用":"定时任务已停用"),await t()}catch(ce){x(`切换失败：${ce.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(z=>{z.onclick=()=>{let re=Number(z.dataset.triggerSch),ie=z.textContent||"立即触发";z.disabled=!0,z.textContent="执行中…",(async()=>{try{let ce=await e.triggerScheduleNow(re);x(ce.message||(ce.created?"已触发创建工单":"检查完成")),await t()}catch(ce){x(`触发失败：${ce.message}`)}finally{z.disabled=!1,z.textContent=ie}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(z=>{z.onclick=()=>{let re=Number(z.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(re),x("警告标识已消除"),await t()}catch(ie){x(`消除失败：${ie.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(z=>{z.onclick=()=>{let re=ue.get(Number(z.dataset.editSch));re&&ae(re)}}),i.querySelectorAll("[data-del-sch]").forEach(z=>{z.onclick=()=>{let re=Number(z.dataset.delSch);(async()=>{try{await e.deleteSchedule(re),x("定时任务已删除"),O===re&&Z(),await t()}catch(ie){x(`删除失败：${ie.message}`)}})()}})};c.onchange=H,U.onchange=()=>{M(void 0,!0)},y.onchange=()=>{W={},M(y.value,!1)},J.onchange=()=>{let ne=J.value,ue=u?.getValue()||"",z=ne==="auto"?kt(P):ne,re=P?.modelsByAdapter?.[z]||[],ie=ne==="auto"||re.some(ce=>ce.modelId.toLowerCase()===ue.toLowerCase());te(ne,ie?ue:re[0]?.modelId||ue)},L.onchange=()=>{L.value&&(h.value=L.value)};let fe=()=>{u?.destroy(),u=null,Fe("scheduleModal")};return Ye({id:"scheduleModal",onClose:fe}),document.getElementById("closeScheduleModalBtn").onclick=fe,document.getElementById("resetScheduleFormBtn").onclick=()=>Z(),o.addEventListener("submit",ne=>{ne.preventDefault(),(async()=>{try{if(U.value==="Workflow"&&!y.value){x("选择工作流编排模式时请选择工作流模板");return}let ue;if(U.value==="Workflow"&&y.value){let pe={...W,...jt(E)};for(let Se of A)if(Se.required&&!(pe[Se.name]??"").trim()){x(`请填写工作流必填参数：${Se.name}`);return}ue=En(pe)}let z=R.value.trim(),re=Number(T.value),ie=Number.isFinite(re)&&T.value.trim()!==""?Math.max(0,Math.round(re)):0,ce={name:f.value.trim(),enabled:I.checked,scheduleKind:c.value,intervalMinutes:Number(m.value)||60,cronExpression:c.value==="Cron"?h.value.trim():null,taskTitleTemplate:C.value.trim(),taskDescription:S.value.trim(),priority:Number($.value)||50,executionMode:U.value,workflowId:U.value==="Workflow"?y.value:null,clearWorkflowId:O!==null&&U.value!=="Workflow",...U.value==="Workflow"&&ue?{workflowInputs:ue}:{},clearWorkflowInputs:O!==null&&(U.value!=="Workflow"||!ue),autoMerge:D.value==="true",adapterName:J.value,model:u?.getValue()||"pro",verifyPreset:k.value,tagIds:[...l],publishImmediately:q.checked,precheckCommand:z||null,clearPrecheckCommand:O!==null&&!z,precheckTimeoutSeconds:ie};O!==null?(await e.updateSchedule(O,ce),x("定时任务已更新")):(await e.createSchedule(ce),x("定时任务已创建")),Z(),await t()}catch(ue){x(`保存定时任务失败：${ue.message}`)}})()}),{open(ne){P=ne,Z(),we(),ze("scheduleModal",{focusSelector:"#schName"})},refresh(ne){P=ne,r.classList.contains("hidden")||(u?.setState({boardState:ne}),Y(),we())}}}function ol(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${r} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function ii(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),p=document.getElementById("wfLocalLaunchWrap"),f=document.getElementById("wfLocalLaunchForm"),c=document.getElementById("wfLocalLaunchWfId"),d=document.getElementById("wfLocalLaunchMeta"),g=document.getElementById("wfLocalLaunchInputsHost"),m=document.getElementById("wfLocalLaunchSubmitBtn"),h=document.getElementById("wfLocalRunList"),L=document.getElementById("wfLocalDetailHost"),R=[],T=null,C=null,S=new Map,$=new Map,U=new Map,K=new Map,y=new Map,B=new Map,E=[],D=[],_=0,J=null,X="graph",k=()=>{J&&(J.destroy(),J=null)},F=(W,b)=>`${W}:${b?.run?.currentExecutionId||b?.run?.currentStepId||""}`,I=W=>{let b=`${W}:`;for(let H of[...S.keys()])(H===W||H.startsWith(b))&&S.delete(H);for(let H of[...$.keys()])(H===W||H.startsWith(b))&&$.delete(H)},q=W=>{let b=W.filter(M=>!M.isTerminal).length,H=W.filter(M=>M.waitingApproval||M.status==="WaitingApproval").length;t.onCountsChanged?.(b,H)},P=async W=>{let b=++_,H=W!==void 0?W:c.value;try{E=await mn(e,null)}catch{E=[]}if(b!==_)return;let M=E.filter(te=>(!te.kind||te.kind==="Workflow")&&!te.hasCommandVerify);c.innerHTML=pn(M,H,"— 选择可轻量运行的工作流 —"),c.value=H;let Y=M.find(te=>te.canonicalRef===H);if(d.textContent=Y?.description||"",!H){D=[],g.innerHTML="",g.classList.add("hidden");return}g.classList.remove("hidden"),g.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{D=await fn(e,H)}catch{D=[]}b===_&&(g.innerHTML=ol(D))},O=()=>{let W=i.checked?R.filter(b=>!b.isTerminal):R;if(W.length===0){h.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}h.innerHTML=W.map(b=>{let H=Ea(b.status),M=T===b.runId,Y=b.waitingApproval||b.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${M?"is-selected":""}${Y?" is-approval-item":""}" data-local-run="${s(b.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(b.workflowName||un(b.workflowId))}</strong>
            <span class="tag ${H.cls}">${s(H.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(b.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${b.totalStepsExecuted}</span>
            ${b.currentStepId?`<span class="tag tag-plan">当前: ${s(b.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(tt(b.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),h.querySelectorAll("[data-local-run]").forEach(b=>{b.onclick=()=>{let H=b.dataset.localRun;H&&u(H)}})},l=()=>{let W=document.getElementById("wfLocalApprovalNote");if(W&&T&&U.set(T,W.value),!C?.run){L.dataset.wfLocalSig!=="__empty__"&&(k(),L.dataset.wfLocalSig="__empty__",L.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:b,currentPrompt:H}=C,M=Array.isArray(C.executions)?C.executions:[],Y=b.waitingApproval||b.status==="WaitingApproval",te=F(b.runId,C),N=C.pendingApproval||S.get(te)||null,Z=$.get(te),ae=K.get(b.runId),V=y.get(b.runId),le=B.get(b.workflowId),we=Ea(b.status),fe=C.maxTotalSteps||le?.preview?.maxTotalSteps||50,ne=JSON.stringify({runId:b.runId,status:b.status,isTerminal:b.isTerminal,waitingApproval:Y,currentStepId:b.currentStepId,currentExecutionId:b.currentExecutionId,totalStepsExecuted:b.totalStepsExecuted,maxSteps:fe,lastError:b.lastError,outcomeSummary:b.outcomeSummary,execLen:M.length,lastExecStatus:M[M.length-1]?.status,lastExecEnded:M[M.length-1]?.endedAtUtc,loopDomains:b.loopDomainIterations,hasPreview:!!le?.preview?.nodes?.length,approvalStep:N?.stepId,approvalNonce:N?.approvalNonce||"",requireNoteOnReject:!!N?.requireNoteOnReject,approvalErr:Z,analyticsRounds:ae?.rounds?.length??-1,analyticsTokens:ae?`${ae.totalInputTokens}:${ae.totalOutputTokens}:${ae.totalCachedTokens}:${ae.totalEstimatedCostUsd}`:"",analyticsErr:V||"",promptStep:H?.stepId,promptText:H?.fullPrompt||H?.prompt||"",viewMode:X});if(L.dataset.wfLocalSig===ne)return;k(),L.dataset.wfLocalSig=ne;let ue="";if(Y){let he=N?.approvalNonce||"",He=N?.prompt||H?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Pe=U.get(b.runId)||"";ue=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(N?.stepId||b.currentStepId||"approval")})</span>
            ${N?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(He)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${N?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(Pe)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${he?"审批凭证 (approvalNonce) 已就绪":Z?`获取审批凭证失败：${s(Z)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${he?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${he?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${he?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let z=new Map(M.map(he=>[he.stepId,he])),re=le?.preview?.nodes?.length?le.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):M.reduce((he,He)=>(He.stepId.includes("/")&&he.some(Pe=>Pe.id===He.stepId.split("/")[0])||he.some(Pe=>Pe.id===He.stepId)||he.push({id:He.stepId,label:He.stepId,kind:He.stepKind}),he),[]),ie=re.length>0?`<div class="wf-progress-strip">${re.map((he,He)=>{let Pe=z.get(he.id),Ke=b.currentStepId===he.id,ot=Pe?.status||"Pending";Ke&&Y?ot="WaitingApproval":Ke&&b.status==="WaitingVerify"&&(!Pe||Pe.status==="Pending"||Pe.status==="Running")?ot="WaitingVerify":Ke&&b.status==="WaitingMerge"&&(!Pe||Pe.status==="Pending"||Pe.status==="Running")?ot="WaitingMerge":Ke&&b.status==="Running"&&(!Pe||Pe.status==="Pending")&&(ot="Running");let Re=on(ot),Nt=Pe&&(Pe.globalAttempt>1||Pe.loopIteration>0)?`<span class="wf-step-iter">#${Pe.globalAttempt}${Pe.loopIteration>0?`/L${Pe.loopIteration}`:""}</span>`:"",We="";if(he.kind.toLowerCase()==="parallel"){let Ue=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(M.filter(je=>je.stepId.startsWith(`${he.id}/`)).map(je=>je.stepId))];Ue.length>0&&(We=`<span class="wf-step-iter">⑂${Ue.filter(at=>{let Xe=z.get(at);return Xe&&(Xe.status==="Completed"||Xe.status==="Done"||Xe.status==="Skipped")}).length}/${Ue.length}</span>`)}return`
            ${He>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Re.cls}${Ke?" is-current":""}">
              <span>${Re.icon}</span>
              <span class="wf-step-name">${s(he.label)}</span>
              <span class="wf-step-kind">${s(he.kind)}</span>
              ${We}
              ${Nt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',pe=Object.entries(b.loopDomainIterations||{}).map(([he,He])=>`<span class="tag tag-wf">🔁 ${s(he)}: ${He}</span>`).join(" "),Se=M.slice(-15).reverse().map(he=>{let He=on(he.status),Pe=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${He.cls}">${He.icon} ${s(he.stepId)}</span>
          <span class="tag">${s(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${s(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${s(he.nextStepId)}</span>`:""}
          ${Pe?`<div class="wf-exec-note">${s(Pe)}</div>`:""}
        </div>
      `}).join(""),Te=!!le?.preview?.nodes?.length,Ee=Te&&X==="graph";if(L.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(b.workflowName||b.workflowId)}</strong>
            <span class="tag ${we.cls}">${s(we.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(b.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(b.workflowId)}</code> · 步数 ${b.totalStepsExecuted}/${fe}
            ${b.storageDirPath?` · 存储: <code class="mono">${s(b.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${b.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${b.lastError?`<div class="banner banner-err">${s(b.lastError)}</div>`:""}
      ${b.outcomeSummary?`<div class="banner banner-info">${s(b.outcomeSummary)}</div>`:""}
      ${ue}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${pe||'<span class="text-faint">无循环迭代</span>'}</div>
            ${Te?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Ee?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Ee?'<div id="wfLocalGraphHost"></div>':ie}
      </div>

      ${H&&!b.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${s(H.stepId||"")})</h3>
            ${H.effectiveSessionMode?`<span class="tag">${s(H.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(H.fullPrompt||H.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${M.length})</h3>
        </div>
        <div class="wf-exec-list">${Se||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Ks(ae,{loading:!ae&&!V,error:V,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:b.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{X=X==="graph"?"strip":"graph",delete L.dataset.wfLocalSig,l()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:b.runId,includeRounds:!0}).then(he=>{K.set(b.runId,he),y.delete(b.runId),T===b.runId&&(delete L.dataset.wfLocalSig,l())}).catch(he=>{y.set(b.runId,he.message),T===b.runId&&(delete L.dataset.wfLocalSig,l())})}),Ee&&le?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(J=ss(he,{mode:"runtime",direction:"LR",readOnly:!0}),J.render(Wn(le.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:b,executions:M,currentPrompt:H,isApprovalWait:Y}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{bt(b.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{A(),t.onOpenLibrary?.(b.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Je(`确定取消轻量流程 ${b.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(b.runId,"用户在轻量流程面板取消运行"),x(`已取消 ${b.runId}`),await v(b.runId)}catch(He){x(`取消失败：${He.message}`)}})()}),Y){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>U.set(b.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{I(b.runId),delete L.dataset.wfLocalSig,u(b.runId)});let He=async Pe=>{try{let Ke=C?.pendingApproval||S.get(F(b.runId,C)),ot=Ke?.approvalNonce;if(!ot){x("尚未获取到审批凭证 (approvalNonce)");return}let Re=document.getElementById("wfLocalApprovalNote"),Nt=Re?.value.trim()||void 0;if(!Pe&&Ke?.requireNoteOnReject&&!Nt){x("该审批步骤要求驳回时必须填写原因说明"),Re?.focus();return}await e.resolveWorkflowApproval(b.runId,{approved:Pe,approvalNonce:ot,note:Nt}),U.delete(b.runId),I(b.runId),delete L.dataset.wfLocalSig,x(Pe?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await v(b.runId)}catch(Ke){x(`审批失败：${Ke.message}`),I(b.runId),delete L.dataset.wfLocalSig,await u(b.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{He(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{He(!1)})}},u=async W=>{try{T=W,O();let b=await e.getWorkflowRun(W);if(T!==W)return;if(!b?.run)throw new Error("工作流运行详情数据不完整");C=b;let H=b.run.waitingApproval||b.run.status==="WaitingApproval",M=F(W,b);if(!H)I(W);else if(b.pendingApproval?.approvalNonce)S.set(M,b.pendingApproval),$.delete(M);else if(!S.get(M)?.approvalNonce)try{let Y=await e.getWorkflowApproval(W);T===W&&(S.set(M,Y),$.delete(M))}catch(Y){$.set(M,Y.message)}if(b.run.workflowId&&!B.has(b.run.workflowId))try{let Y=await e.validateWorkflow(b.run.workflowId);B.set(b.run.workflowId,Y)}catch{}try{let Y=await e.getWorkflowAnalytics({runId:W,includeRounds:!0});T===W&&(K.set(W,Y),y.delete(W))}catch(Y){T===W&&y.set(W,Y.message)}T===W&&l()}catch(b){k(),delete L.dataset.wfLocalSig,L.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(b.message)}</div>`}},v=async W=>{try{R=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],q(R),O();let H=W||(T&&R.some(M=>M.runId===T)?T:null)||R.find(M=>!M.isTerminal)?.runId||R[0]?.runId||null;H?await u(H):(T=null,C=null,l())}catch(b){h.innerHTML=`<div class="banner banner-err">${s(b.message)}</div>`}},A=()=>{k(),Fe("sessionLocalModal")};return Ye({id:"sessionLocalModal",onClose:A}),a.onclick=A,r.onclick=()=>{v()},i.onchange=O,o.onclick=()=>{let W=p.classList.contains("hidden");p.classList.toggle("hidden",!W),W&&P()},c.onchange=()=>{P(c.value)},f.addEventListener("submit",W=>{W.preventDefault(),(async()=>{let b=c.value;if(!b){x("请选择要启动的工作流模板");return}let H=jt(g);for(let M of D)if(M.required&&!(H[M.name]??"").trim()){x(`请填写必填参数：${M.name}`);return}m.disabled=!0,m.textContent="启动中…";try{let Y=(await e.startSessionLocalWorkflow({workflowId:b,inputs:Object.keys(H).length>0?H:void 0})).run?.runId;p.classList.add("hidden"),x(Y?`已启动轻量流程 ${Y}`:"已启动轻量流程"),await v(Y)}catch(M){x(`启动失败：${M.message}`)}finally{m.disabled=!1,m.textContent="启动 wfl_* 运行"}})()}),{async open(W){ze("sessionLocalModal");try{W?(p.classList.remove("hidden"),await P(W)):p.classList.add("hidden"),await v()}catch(b){x(`打开轻量流程面板失败：${b.message}`)}},async refreshBadge(){try{let W=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});q(Array.isArray(W?.runs)?W.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await v()}catch{}},resetCaches(){k(),B.clear(),S.clear(),$.clear(),U.clear(),K.clear(),y.clear(),T=null,C=null,R=[],delete L.dataset.wfLocalSig},close:A}}var il=600,rl=18e4,_n=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),ll=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Mt(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function ma(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function dl(e){return e==null||!Number.isFinite(e)||e<=0?"":`${ma(e)}/s`}function cl(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=ma(e.downloadedBytes),r=e.totalBytes?` / ${ma(e.totalBytes)}`:"",i=dl(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function ri(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,p=!1,f=!1,c=!1,d=null,g=!1,m=null,h=null,L=!1,R=null,T=null,C,S=!1,$=!1,U=(l,u)=>{if(!l)return!1;if(u!==null&&l.finishedAtUtc){let v=Date.parse(l.finishedAtUtc);if(Number.isFinite(v)&&v<u-5e3)return!1}return!0},K=()=>{Fe("updateModal")};Ye({id:"updateModal",onClose:K}),a.onclick=K;let y=(l,u)=>{L===l&&!u||(L=l,l&&R===null?R=Date.now():l||(R=null),t.onReconnectingChange(l,u))},B=()=>{C!==void 0&&(window.clearTimeout(C),C=void 0)},E=()=>{B(),C=window.setTimeout(()=>{J()},il)},D=l=>{r=l,d=null,t.onStatusLoaded?.(l)},_=l=>{let u=h,v=U(l.lastResult,u)?l.lastResult:null,A=v?l:{...l,lastResult:null};if(B(),g=!1,m=null,h=null,T=null,y(!1),D(A),O(),v&&(v.rolledBack||!v.succeeded)){let b=v.message||(v.rolledBack?`更新失败并已自动回滚至 ${Mt(v.fromVersion)}`:`更新未成功（${Mt(v.fromVersion)} → ${Mt(v.toVersion)}）`);x(b,{isError:!0,durationMs:12e3});return}let W=Mt(v?.toVersion||A.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),x(`已热更新至 ${W}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(A),x(`已更新至 ${W}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function J(){if(!S){S=!0;try{let l=await e.getUpdateStatus();if(g&&m&&l.bootId&&l.bootId!==m){_(l);return}if(D(l),l.state==="Switching"){g=!0,m||(m=l.bootId),h===null&&(h=Date.now()),y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),O(),E();return}if(_n.has(l.state)){O(),E();return}B();let u=g;g=!1,m=null,h=null,y(!1),O(),u&&l.state==="Failed"&&l.errorMessage&&x(`更新失败：${l.errorMessage}`,{isError:!0})}catch{if(g||L||r?.state==="Switching"){if(L||y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(R?Date.now()-R:0)>=rl){B(),g=!1,y(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",O(),x(T,{isError:!0});return}O(),E()}else B()}finally{S=!1}}}function X(){B(),E()}async function k(){i=!0,d=null,sn("updateModal")&&O();try{let l=await e.getUpdateStatus();return D(l),_n.has(l.state)&&(l.state!=="Checking"&&(g=!0,m||(m=l.bootId),h===null&&(h=Date.now())),l.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),l}catch(l){return d=l.message||"读取更新状态失败",null}finally{i=!1,sn("updateModal")&&O()}}async function F(){if(!(o||g||L)){o=!0,T=null,d=null,O();try{let l=await e.checkForUpdates();D(l),l.state==="Failed"&&l.errorMessage?x(`检查更新失败：${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?x(`发现新版本 ${Mt(l.lastCheck.latestVersion)}`):x("当前已是最新版本"))}catch(l){let u=l.message||"检查更新失败";d=u,x(`检查更新失败：${u}`,{isError:!0})}finally{o=!1,O()}}}async function I(){if(!r||!r.lastCheck?.canApply||g||L)return;let l=r.activeMergeCount>0||r.activeTestCount>0;if(!(c&&l&&!await Je(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){m=r.bootId,g=!0,h=Date.now(),T=null,d=null,O();try{let u=await e.applyUpdate(c);if(D(u),u.bootId&&m&&u.bootId!==m){_(u);return}u.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),_n.has(u.state)?(O(),X()):(g=!1,m=null,h=null,O(),u.state==="Failed"&&u.errorMessage&&x(`启动热更新失败：${u.errorMessage}`,{isError:!0}))}catch(u){let v=u.message||"触发更新失败";g=!1,m=null,h=null,d=v,O(),x(`触发更新失败：${v}`,{isError:!0})}}}async function q(){if(!p){p=!0,O();try{let l=await e.cancelUpdate();D(l),_n.has(l.state)||(B(),g=!1,m=null,h=null,y(!1)),x("已请求取消更新")}catch(l){x(`取消更新失败：${l.message}`,{isError:!0})}finally{p=!1,O()}}}async function P(){if(!f){f=!0,O();try{let l=await e.dismissUpdateResult();D(l)}catch(l){x(`关闭更新结果提示失败：${l.message}`,{isError:!0})}finally{f=!1,O()}}}function O(){if(!sn("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${s(d||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let pe=n.querySelector("#updateRetryLoadBtn");pe&&(pe.onclick=()=>{k()});return}let l=r,u=l.installMode==="ReleaseBundle",v=u?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',A=cn(l.currentCommit),W=o||L||_n.has(l.state),b=L||_n.has(l.state),H=!L&&ll.has(l.state),M=u?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${W?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(l.gitBranch||"未知分支")}${l.gitUpstream?` → ${s(l.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,Y="";if(l.lastResult){let pe=l.lastResult,Te=pe.rolledBack||!pe.succeeded?"banner-err":"banner-ok",Ee=pe.rolledBack?`上次更新失败，已自动回滚至 ${Mt(pe.fromVersion)}`:pe.succeeded?`已成功更新：${Mt(pe.fromVersion)} → ${Mt(pe.toVersion)}`:`上次更新未成功（${Mt(pe.fromVersion)} → ${Mt(pe.toVersion)}）`;Y=`
        <div class="banner ${Te} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Ee)}</strong></div>
            ${pe.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(pe.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(tt(pe.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${f?"disabled":""}>知道了</button>
        </div>
      `}let te=T||d||(l.state==="Failed"?l.errorMessage:null),N=te?`<div class="banner banner-err">${s(te)}</div>`:"",Z="";if(b){let pe=cl(l,L),Se=pe.percent!==null?`${Math.max(2,Math.min(100,pe.percent))}%`:"100%",Te=L||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Ee=L||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=L||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${l.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";Z=`
        <div class="${Ee}">
          <div class="test-progress-head">
            <span><strong>${s(pe.title)}</strong></span>
            <span class="test-progress-meta">${s(pe.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Te}" style="width:${Se};"></span>
          </div>
          ${he}
          ${H?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${p?"disabled":""}>${p?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ae="",V=l.lastCheck;if(V&&!L&&l.state!=="Switching")if(!V.hasUpdate)ae=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(Mt(V.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(tt(V.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let pe=[];V.assetSizeBytes&&pe.push(`<span class="tag">包体积 ${s(ma(V.assetSizeBytes))}</span>`),V.latestCommit&&pe.push(`<span class="tag mono">${s(cn(V.latestCommit))}</span>`),!u&&V.behindCount>0&&pe.push(`<span class="tag tag-hash">落后 ${V.behindCount} 提交</span>`),!u&&V.aheadCount>0&&pe.push(`<span class="tag tag-warn">领先 ${V.aheadCount} 提交</span>`),!u&&V.dirtyFileCount>0&&pe.push(`<span class="tag tag-warn">未提交改动 ${V.dirtyFileCount} 项</span>`),V.publishedAtUtc&&pe.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(tt(V.publishedAtUtc))}</span>`);let Se=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${l.activeMergeCount}</strong> 个在途合并、<strong>${l.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",Te=V.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(V.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Ee=V.canApply&&!b?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${c?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ae=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(tt(V.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Mt(V.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(Mt(V.latestVersion))}</strong>
              ${pe.join("")}
            </div>
            ${V.releaseNotes?`<pre class="update-notes-pre">${s(V.releaseNotes)}</pre>`:""}
            ${Se}
            ${Te}
            ${Ee}
          </div>
        `}else!V&&!b&&(ae=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let le=!!(V?.hasUpdate&&V?.canApply&&!W),we=!!V?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Mt(l.currentVersion))}</span>
            ${A?`<span class="tag mono" title="${s(l.currentCommit)}">${s(A)}</span>`:""}
            ${v}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(tt(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(l.installDirectory)}</div>`:""}
        ${M}
      </div>

      ${Y}
      ${N}
      ${Z}
      ${ae}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${W?"disabled":""}>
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
    `;let fe=n.querySelector("#updateEditFeedBtn");fe&&(fe.onclick=()=>{K(),t.onOpenUpdateFeedSettings()});let ne=n.querySelector("#updateDismissResultBtn");ne&&(ne.onclick=()=>{P()});let ue=n.querySelector("#updateCancelBtn");ue&&(ue.onclick=()=>{q()});let z=n.querySelector("#updateForceDuringMergeCb");z&&(z.onchange=()=>{c=z.checked});let re=n.querySelector("#updateCheckBtn");re&&(re.onclick=()=>{F()});let ie=n.querySelector("#updateApplyBtn");ie&&(ie.onclick=()=>{I()});let ce=n.querySelector("#updateCloseFootBtn");ce&&(ce.onclick=K)}return{open(){ze("updateModal"),O(),k()},close:K,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(D(l),_n.has(l.state)&&(l.state!=="Checking"&&(g=!0,m=l.bootId,h===null&&(h=Date.now())),l.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),!$&&l.lastResult){$=!0;let u=l.lastResult;u.rolledBack?x(`上次更新失败，已自动回滚至 ${Mt(u.fromVersion)}${u.message?`：${u.message}`:""}`,{isError:!0,durationMs:12e3}):u.succeeded?x(`已成功热更新至 ${Mt(u.toVersion)}`,{durationMs:6e3}):x(`上次更新未完成：${u.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var ul=600,li=6e4;function pl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let r=Math.floor(a/60),i=a%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),p=r%24;return p>0?`${o} 天 ${p} 小时`:`${o} 天`}function di(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,p=null,f="normal",c=null,d=null,g=null,m,h=!1,L=()=>{Fe("systemModal")};Ye({id:"systemModal",onClose:L}),a.onclick=L;let R=()=>{m!==void 0&&(window.clearTimeout(m),m=void 0)},T=(D,_)=>{f=D,t.onLifecycleModeChange(D,_)},C=()=>{R(),m=window.setTimeout(()=>{S()},ul)};async function S(){if(!(h||f!=="restarting")){h=!0;try{let D=await e.getSystemStatus();if(c&&D.bootId&&D.bootId!==c){R(),r=D,o=null,g=null,c=null,d=null,p=null,T("normal"),e.resumeAutoSync(),sn("systemModal")&&E(),x(`AgentBoard 已重启完成（PID ${D.pid}）`),await t.onRestartCompleted();return}if((d?Date.now()-d:0)>=li){R(),g="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),sn("systemModal")&&E(),x(g,{isError:!0});return}C()}catch{if((d?Date.now()-d:0)>=li){R(),g="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),sn("systemModal")&&E(),x(g,{isError:!0});return}C()}finally{h=!1}}}async function $(){if(f!=="restarting"){i=!0,o=null,sn("systemModal")&&E();try{r=await e.getSystemStatus(),o=null,g=null,f==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(D){o=D.message||"无法连接到 AgentBoard 服务"}finally{i=!1,sn("systemModal")&&E()}}}function U(D){if(!D)return"";let _=[];return D.runningTaskCount>0&&_.push(`${D.runningTaskCount} 个进行中工单`),D.activeMergeCount>0&&_.push(`${D.activeMergeCount} 个在途合并`),D.activeTestCount>0&&_.push(`${D.activeTestCount} 个在途测试`),_.join("、")}async function K(){if(p||f==="restarting")return;let D=U(r),_=D?`当前仍有 ${D}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Je(_,"重启 AgentBoard","确认重启",!1)){p="restart",o=null,g=null,c=r?.bootId||null,E();try{let X=await e.restartSystem();!c&&X.bootId&&(c=X.bootId),p=null,d=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),E(),C()}catch(X){p=null;let k=X.message||"发起重启失败";o=k,E(),x(`重启失败：${k}`,{isError:!0})}}}async function y(){if(p||f==="restarting")return;let D=U(r),_=D?`当前仍有 ${D}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Je(_,"关闭 AgentBoard","确认关闭",!0)){p="shutdown",o=null,g=null,E();try{await e.shutdownSystem(),p=null,R(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),E(),x("已发送关闭指令，AgentBoard 服务正在停止")}catch(X){p=null;let k=X.message||"发起关闭失败";o=k,E(),x(`关闭失败：${k}`,{isError:!0})}}}async function B(){if(!i){i=!0,o=null,E();try{let D=await e.getSystemStatus();r=D,T("normal"),e.resumeAutoSync(),x(`已重新连接到 AgentBoard（PID ${D.pid}）`),await t.onRestartCompleted()}catch(D){o=D.message||"服务尚未启动，暂时无法连接",x("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,sn("systemModal")&&E()}}}function E(){let D=r,_=f==="restarting",J=f==="stopped",X=!!D?.isUpdating,k=_||J||X||p!==null,F=D?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Mt(D.version))}</span>
              <span class="tag">${D.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${D.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${D.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(D.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(tt(D.startedAtUtc))}">${s(pl(D.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${D.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${D.runningTaskCount} 工单 · ${D.activeMergeCount} 合并 · ${D.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",I="";if(_)I=`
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
      `;else if(J)I=`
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
      `;else if(X)I=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let A=U(D);A&&(I=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(A)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let q=g||o,P=q?`<div class="banner banner-err">${s(q)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${F}
        ${I}
        ${P}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>
              ${ye("refresh",13)}<span>${p==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${k?"disabled":""}>
              ${ye("power",13)}<span>${p==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${J?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||_?"disabled":""}>
              ${ye("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let O=n.querySelector("#systemRestartBtn");O&&(O.onclick=()=>{K()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{y()});let u=n.querySelector("#systemRefreshBtn");u&&(u.onclick=()=>{$()});let v=n.querySelector("#systemReconnectBtn");v&&(v.onclick=()=>{B()})}return{open(){ze("systemModal"),E(),f!=="restarting"&&f!=="stopped"&&$()},reconnect(){return B()},getMode(){return f}}}var jn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ci(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],r=n[2],i=n[3];return`#${a}${a}${r}${r}${i}${i}`.toLowerCase()}return t}function ui(e,t={}){let n=ci(t.initialColor||jn[0]);e.innerHTML=`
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
        ${jn.map(f=>`
          <button type="button" class="color-preset-dot ${f.toLowerCase()===n?"is-active":""}" data-preset-color="${f}" style="background:${f};" title="${f}" aria-label="选择颜色 ${f}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),p=(f,c)=>{n=ci(f,n),a.value=n,i.value=n,r.style.background=n;for(let d of o)d.classList.toggle("is-active",(d.dataset.presetColor||"").toLowerCase()===n);c&&t.onChange?.(n)};a.addEventListener("input",()=>{p(a.value,!0)}),i.addEventListener("input",()=>{let f=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(f)&&p(f,!0)}),i.addEventListener("blur",()=>{p(i.value,!0)});for(let f of o)f.onclick=()=>{p(f.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:f=>p(f,!1)}}function pi(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),p=document.getElementById("tagParent"),f=document.getElementById("tagColorPickerHost"),c=document.getElementById("tagDesc"),d=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),m=document.getElementById("tagDefaultWalkthrough"),h=document.getElementById("tagDefaultWorkflowId"),L=document.getElementById("tagWorkflowMeta"),R=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),C=document.getElementById("tagSortOrder"),S=document.getElementById("tagDeletePolicy"),$=ui(f,{initialColor:jn[0]}),U=null,K=null,y=null,B=[],E=[],D={},_=0,J=async(P=!0,O)=>{try{let l=++_;D=P?{...D,...jt(R)}:{};let u=O!==void 0?O||"":h.value;u&&!Array.from(h.options).some(A=>A.value===u)&&(h.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(u)}">${s(u)}</option>`,h.value=u);try{B=await mn(e,U?.activeRepositoryId)}catch{B=[]}if(l!==_)return;h.innerHTML=pn(B,u,"（不指定 / 继承父级或默认）"),h.value=u;let v=B.find(A=>A.canonicalRef===u);if(L.textContent=v?[v.description,v.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!u){E=[],R.classList.add("hidden"),R.innerHTML="";return}R.classList.remove("hidden"),R.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{E=await fn(e,u)}catch{E=[]}if(l!==_)return;R.innerHTML=In(E,D,!1,"tag")}catch{}},X=(P,O="")=>{if(!U)return;let l=an(U.snapshot?.tags||[]);p.innerHTML=['<option value="">（根级标签）</option>',...l.filter(A=>A.tag.id!==P).map(A=>`<option value="${A.tag.id}">${"　".repeat(A.depth)}${s(A.tag.name)}</option>`)].join("");let u=kt(U);y?y.setState({boardState:U,adapterName:u,value:O,includeTierOptions:!0}):y=Ft(d,{transport:e,boardState:U,adapterName:u,value:O,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let v=[...new Set(["default",...U.config?.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...v.map(A=>`<option value="${s(A)}">${A==="default"?"默认验证":A==="skip"?"跳过验证":s(A)}</option>`)].join("")},k=(P=null)=>{K=null,i.textContent=P?`新建子标签（父标签 #${P}）`:"新建标签",r.reset(),$.setValue(jn[0]),C.value="0",m.value="",D={},h.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',h.value="",X(null,""),p.value=P?String(P):"",J(!1,"")},F=P=>{K=P.id,i.textContent=`编辑标签 #${P.id}：${P.name}`,X(P.id,P.defaultModel||""),o.value=P.name,p.value=P.parentId?String(P.parentId):"",$.setValue(P.color||jn[0]),c.value=P.description||"",g.value=P.defaultVerifyPreset||"",m.value=P.defaultRequireWalkthrough===!0?"true":P.defaultRequireWalkthrough===!1?"false":"",D=P.defaultWorkflowInputs?{...P.defaultWorkflowInputs}:{},T.value=P.promptHint||"",C.value=String(P.sortOrder||0),J(!0,P.defaultWorkflowId||"")},I=()=>{if(!U)return;let P=U.snapshot?.tags||[],O=an(P);if(O.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=O.map(({tag:u,depth:v})=>`
      <div class="tag-tree-row" style="padding-left:${v*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(u.color)};"></span>
          <strong>${s(u.name)}</strong>
          ${u.defaultModel?`<span class="tag">${s(u.defaultModel)}</span>`:""}
          ${u.defaultVerifyPreset?`<span class="tag">${s(u.defaultVerifyPreset)}</span>`:""}
          ${u.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(un(u.defaultWorkflowId))}</span>`:""}
          ${u.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':u.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${u.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${u.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${u.id}">删</button>
        </div>
      </div>
    `).join("");let l=new Map((U.snapshot?.tags||[]).map(u=>[u.id,u]));a.querySelectorAll("[data-add-child]").forEach(u=>{u.onclick=()=>k(Number(u.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(u=>{u.onclick=()=>{let v=l.get(Number(u.dataset.editTag));v&&F(v)}}),a.querySelectorAll("[data-del-tag]").forEach(u=>{u.onclick=()=>{let v=Number(u.dataset.delTag);(async()=>{try{await e.deleteTag(v,S.value),x("标签已移除"),K===v&&k(),await t()}catch(A){x(`删除失败：${A.message}`)}})()}})},q=()=>{y?.destroy(),y=null,Fe("tagModal")};return Ye({id:"tagModal",onClose:q}),document.getElementById("closeTagModalBtn").onclick=q,document.getElementById("resetTagFormBtn").onclick=()=>k(),h.onchange=()=>{D={},J(!1,h.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let P=await e.seedDefaultTags();x(P.createdCount>0?`已补充导入 ${P.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(P){x(`导入默认标签失败：${P.message}`)}})()},r.addEventListener("submit",P=>{P.preventDefault(),(async()=>{try{let O=p.value?Number(p.value):null,l={name:o.value.trim(),color:$.getValue()||jn[0],description:c.value.trim(),sortOrder:Number(C.value)||0},u=y?.getValue()||"",v=h.value?En({...D,...jt(R)}):void 0;K!==null?(O!==null?l.parentId=O:l.clearParentId=!0,u?l.defaultModel=u:l.clearDefaultModel=!0,g.value?l.defaultVerifyPreset=g.value:l.clearDefaultVerifyPreset=!0,m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,h.value?(l.defaultWorkflowId=h.value,v?l.defaultWorkflowInputs=v:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),T.value.trim()?l.promptHint=T.value.trim():l.clearPromptHint=!0,await e.updateTag(K,l),x("标签已更新")):(O!==null&&(l.parentId=O),u&&(l.defaultModel=u),g.value&&(l.defaultVerifyPreset=g.value),m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"&&(l.defaultRequireWalkthrough=!1),h.value&&(l.defaultWorkflowId=h.value,v&&(l.defaultWorkflowInputs=v)),T.value.trim()&&(l.promptHint=T.value.trim()),await e.createTag(l),x("标签已创建")),k(),await t()}catch(O){x(`保存标签失败：${O.message}`)}})()}),{open(P){U=P,k(),I(),ze("tagModal",{focusSelector:"#tagName"})},refresh(P){U=P,n.classList.contains("hidden")||(y?.setState({boardState:P}),I())}}}function mi(e,t,n){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),p=document.getElementById("inDesc"),f=document.getElementById("inPriority"),c=document.getElementById("inMode"),d=document.getElementById("taskAutoMergeWrap"),g=document.getElementById("taskManualNotice"),m=document.getElementById("taskAiConfigWrap"),h=document.getElementById("taskWalkthroughWrap"),L=document.getElementById("taskWorkflowLockNotice"),R=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),C=document.getElementById("inWorkflowMeta"),S=document.getElementById("inWorkflowInputsHost"),$=document.getElementById("inAutoMerge"),U=document.getElementById("inParentTask"),K=document.getElementById("taskTierShortcutHost"),y=document.getElementById("inAdapter"),B=document.getElementById("inModelSelectorHost"),E=document.getElementById("inPreset"),D=document.getElementById("inRequireWalkthrough"),_=document.getElementById("publishFieldWrap"),J=document.getElementById("inPublish"),X=document.getElementById("tagPicker"),k=document.getElementById("depSearchInput"),F=document.getElementById("depShowDone"),I=document.getElementById("depSelectedChips"),q=document.getElementById("depPicker"),P=document.getElementById("submitTaskBtn"),O=document.getElementById("taskAddImgBtn"),l=document.getElementById("taskAddFileBtn"),u=document.getElementById("taskAttImageInput"),v=document.getElementById("taskAttFileInput"),A=document.getElementById("taskAttDropZone"),W=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),H=null,M=null,Y=new Set,te=new Set,N=[],Z=new Set,ae=0,V=!1,le=!1,we=!1,fe=!1,ne=!1,ue=null,z=!0,re="",ie=null,ce=[],pe=[],Se={},Te=0;D.onchange=()=>{we=!0};let Ee=()=>!!M?.workflowRunId,he=()=>!!(M&&(M.workflowRunId||!["Draft","Blocked","Queued"].includes(M.status))),He=p.placeholder||"",Pe=()=>{let ke=c.value==="Manual";g.classList.toggle("hidden",!ke),d.classList.toggle("hidden",ke),m.classList.toggle("hidden",ke),h.classList.toggle("hidden",ke),p.placeholder=ke?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:He},Ke=async(ke=!0,me)=>{try{let xe=c.value==="Workflow",Ne=Ee();if(L.classList.toggle("hidden",!Ne),c.disabled=he(),T.disabled=Ne,Pe(),R.classList.toggle("hidden",!xe),!xe){C.textContent="",S.classList.add("hidden"),S.innerHTML="";return}let G=++Te;Se=ke?{...Se,...jt(S)}:{};let ee=me!==void 0?me||"":T.value||M?.workflowId||"";ee&&!Array.from(T.options).some(ve=>ve.value===ee)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(ee)}">${s(ee)}</option>`,T.value=ee);try{ce=await mn(e,H?.activeRepositoryId)}catch{ce=[]}if(G!==Te)return;T.innerHTML=pn(ce,ee),T.value=ee;let Q=ce.find(ve=>ve.canonicalRef===ee);if(C.textContent=Q?[Q.description,Q.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):ee?"":"请选择要执行的工作流模板",!ee){pe=[],S.classList.add("hidden"),S.innerHTML="";return}S.classList.remove("hidden"),S.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{pe=await fn(e,ee)}catch{pe=[]}if(G!==Te)return;S.innerHTML=In(pe,Se,Ne,"task")}catch{}},ot=()=>{Bn(K,H,{adapterName:y.value,model:ue||ie?.getValue()||""},{onSelectTier:(me,xe)=>{if(V=!0,z=!1,ue=me,xe.isConfigured){if(H?.adapters?.some(Ne=>Ne.name.toLowerCase()===xe.adapterName.toLowerCase())){let Ne=H.adapters.find(G=>G.name.toLowerCase()===xe.adapterName.toLowerCase()).name;y.value=Ne}je(y.value,xe.model)}else je(y.value,me),x(`${me.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);ot()},onOpenTierConfig:n?()=>{n()}:void 0});let ke=K.querySelector(".tier-shortcut-bar");if(ke&&H){let me=kt(H),xe=H.config?.defaultModel||"pro",Ne=document.createElement("button");Ne.type="button",Ne.className=`btn btn-xs${z?" btn-primary":""}`,Ne.title=`跟随当前默认配置（${me} / ${xe}），默认配置变更时未开始工单会自动同步`,Ne.textContent=z?"✓ 跟随默认":"跟随默认",Ne.onclick=()=>{V=!0,z=!0,ue=null,y.value=me,je(me,xe)},ke.appendChild(Ne)}},Re=()=>JSON.stringify({title:o.value,desc:p.value,priority:f.value,mode:c.value,workflowId:T.value,workflowInputs:c.value==="Workflow"?{...Se,...jt(S)}:{},autoMerge:$.value,parent:U.value,adapter:y.value,model:ie?.getValue()||"",preset:E.value,walkthrough:D.checked,publish:J.checked,deps:[...Y].sort((ke,me)=>ke-me),tags:[...te].sort((ke,me)=>ke-me),attIds:N.map(ke=>ke.id)}),Nt=()=>a.classList.contains("hidden")?!1:ae>0||Z.size>0?!0:Re()!==re,We=()=>{W.classList.toggle("hidden",N.length>0||ae>0);let ke=ae>0?`<span class="tag tag-wait">⏳ 正在上传 ${ae} 个附件...</span>`:"";b.innerHTML=Gs(N,e)+ke,ts(b,N,e,{onRemovePending:async me=>{N=N.filter(xe=>xe.id!==me.id),We(),Z.has(me.id)&&(Z.delete(me.id),await e.deleteAttachment(me.id).catch(()=>{}))}})},Ue=async ke=>{if(ke.length!==0){ae+=ke.length,We();try{let me=await ks(ke,e,{maxCount:50,currentCount:N.length});for(let xe of me)N.push(xe),Z.add(xe.id);me.length>0&&x(`已添加 ${me.length} 个附件`)}catch(me){x(`上传附件失败：${me.message}`)}finally{ae=Math.max(0,ae-ke.length),We()}}};O.onclick=()=>{u.value="",u.click()},l.onclick=()=>{v.value="",v.click()},u.onchange=()=>{let ke=u.files?Array.from(u.files):[];ke.length>0&&Ue(ke)},v.onchange=()=>{let ke=v.files?Array.from(v.files):[];ke.length>0&&Ue(ke)},Pn(A,ke=>{Ue(ke)}),Pn(p,ke=>{Ue(ke)}),p.addEventListener("paste",ke=>{let me=es(ke.clipboardData);me.length>0&&(ke.preventDefault(),Ue(me))});let je=(ke,me)=>{if(!H)return;let xe=H.modelsByAdapter?.[ke]||[],Ne=me||xe[0]?.modelId||"";ie?ie.setState({boardState:H,adapterName:ke,value:Ne}):ie=Ft(B,{transport:e,boardState:H,adapterName:ke,value:Ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{V=!0,z=!1,ue=null,ot()}}),ot()},at=()=>{if(!H)return;let ke=an(H.snapshot.tags||[]);if(ke.length===0){X.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}X.innerHTML=ke.map(({tag:me,depth:xe})=>{let Ne=te.has(me.id)?"checked":"",G=[me.defaultModel?`模型:${me.defaultModel}`:"",me.defaultVerifyPreset?`验证:${me.defaultVerifyPreset}`:"",me.defaultWorkflowId?`工作流:${me.defaultWorkflowId}`:"",me.defaultRequireWalkthrough===!0?"需WT":me.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${xe*14+4}px;">
          <input type="checkbox" value="${me.id}" ${Ne} />
          <span class="color-dot" style="background:${s(me.color)};"></span>
          <span>${s(me.name)}</span>
          ${G?`<span class="task-id">(${s(G)})</span>`:""}
        </label>
      `}).join(""),X.querySelectorAll('input[type="checkbox"]').forEach(me=>{me.onchange=()=>{let xe=Number(me.value);me.checked?te.add(xe):te.delete(xe),!M&&H&&Xe(H.snapshot?.tags||[])}})},Xe=ke=>{let me=new Map(ke.map(Q=>[Q.id,Q])),xe=null,Ne=null,G=null,se=null,ee=null;for(let Q of te){let ve=Q,Ce=new Set;for(;ve&&!Ce.has(ve);){Ce.add(ve);let Be=me.get(ve);if(!Be)break;!xe&&Be.defaultModel&&(xe=Be.defaultModel),!Ne&&Be.defaultVerifyPreset&&(Ne=Be.defaultVerifyPreset),!se&&Be.defaultWorkflowId?(se=Be.defaultWorkflowId,Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(ee={...Be.defaultWorkflowInputs})):!ee&&Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(ee={...Be.defaultWorkflowInputs}),G===null&&typeof Be.defaultRequireWalkthrough=="boolean"&&(G=Be.defaultRequireWalkthrough),ve=Be.parentId}}if(!V&&xe){let Q=Hn(xe);if(Q&&H){z=!1,ue=Q;let ve=bs(H,Q);if(ve.isConfigured){let Ce=(H.adapters||[]).find(Be=>Be.name.toLowerCase()===ve.adapterName.toLowerCase());Ce&&(y.value=Ce.name),je(y.value,ve.model)}else je(y.value,xe)}else z=!1,ue=null,je(y.value,xe)}else if(!V&&!xe&&H){z=!0,ue=null;let Q=kt(H);y.value=Q,je(Q,H.config?.defaultModel||"pro")}if(!le&&Ne&&(E.value=Ne),!we){let Q=!!U.value;D.checked=Q?!1:G!==null?G:!!H?.config?.requireWalkthroughByDefault}!fe&&!ne&&(se?(c.value="Workflow",Se=ee?{...ee}:{},Ke(!0,se)):c.value==="Workflow"&&(c.value="AutoImplement",T.value="",Se={},Ke(!1,"")))},ft=()=>{if(!H)return;let ke=H.snapshot?.tasks||[],me=new Map((H.snapshot?.tags||[]).map(Q=>[Q.id,Q])),xe=new Map(ke.map(Q=>[Q.id,Q])),Ne=k.value.trim().toLowerCase(),G=F.checked,se=M?.id??-1;Y.size===0?I.innerHTML='<span class="task-id">未选择前置工单</span>':(I.innerHTML=[...Y].map(Q=>{let ve=xe.get(Q),Ce=ve?`#${ve.id} ${ve.title}`:`#${Q}`;return`<span class="chip">#${Q} ${s(ve?ve.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Q}" title="${s(Ce)}">×</button></span>`}).join(""),I.querySelectorAll("[data-remove-dep]").forEach(Q=>{Q.onclick=()=>{Y.delete(Number(Q.dataset.removeDep)),ft()}}));let ee=ke.filter(Q=>!Q.isArchived&&Q.id!==se&&Q.status!=="Cancelled").filter(Q=>G||Q.status!=="Done"||Y.has(Q.id)).filter(Q=>{if(!Ne)return!0;let ve=Ne.startsWith("#")?Ne.slice(1):Ne,Ce=(Q.tagIds||[]).map(Be=>me.get(Be)?.name||"").join(" ").toLowerCase();return String(Q.id).includes(ve)||Q.title.toLowerCase().includes(Ne)||(xt[Q.status]||Q.status).toLowerCase().includes(Ne)||Ce.includes(Ne)}).sort((Q,ve)=>{let Ce=Q.status==="Done"?1:0,Be=ve.status==="Done"?1:0;return Ce!==Be?Ce-Be:ve.id-Q.id});q.innerHTML=ee.length>0?ee.slice(0,80).map(Q=>{let ve=Y.has(Q.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Q.id}" ${ve} />
              <span class="status-badge st-${s(Q.status)}">${s(xt[Q.status]||Q.status)}</span>
              <span class="task-key task-key-sm">#${Q.id}</span>
              <span class="picker-text">${s(Q.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',q.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let ve=Number(Q.value);Q.checked?Y.add(ve):Y.delete(ve),ft()}})};y.onchange=()=>{V=!0,z=!1,ue=null;let ke=y.value,me=ie?.getValue()||"",xe=H?.modelsByAdapter?.[ke]||[],Ne=xe.some(G=>G.modelId.toLowerCase()===me.toLowerCase());je(ke,Ne?me:xe[0]?.modelId||me)},E.onchange=()=>{le=!0},c.onchange=()=>{fe=!0,Ke(!0)},T.onchange=()=>{ne=!0,Se={},Ke(!1,T.value)},U.onchange=()=>{!M&&H&&Xe(H.snapshot?.tags||[])},k.oninput=ft,F.onchange=ft;let rt=(ke,me,xe,Ne,G,se)=>{H=ke,y.innerHTML=(ke.adapters||[]).map(ve=>`<option value="${s(ve.name)}">${s(ve.displayName||ve.name)} (${ve.isAvailable?"就绪":"未连"})</option>`).join(""),y.value=Ne;let ee=[...new Set(["default",...ke.config?.verifyPresets||[],"skip"])];E.innerHTML=ee.map(ve=>`<option value="${s(ve)}">${ve==="default"?"默认验证":ve==="skip"?"跳过验证":s(ve)}</option>`).join(""),E.value=ee.includes(se)?se:"default";let Q=(ke.snapshot?.tasks||[]).filter(ve=>!ve.isArchived&&ve.id!==me&&ve.status!=="Cancelled");U.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...Q.map(ve=>`<option value="${ve.id}">#${ve.id} [${s(xt[ve.status]||ve.status)}] ${s(ve.title)}</option>`)].join(""),U.value=xe?String(xe):"",je(Ne,G),k.value="",F.checked=!1,at(),ft()},Ge=(ke,me=null,xe)=>{M=null,V=!1,le=!1,we=!1,fe=!1,ne=!1,z=!0,ue=null,Y=new Set,te=new Set,N=[],Z=new Set,ae=0,pe=[],Se={},r.textContent=me?`派发子工单（父工单 #${me}）`:"新建工单",P.textContent="创建工单",_.classList.remove("hidden"),i.reset(),f.value="50",c.value="AutoImplement",c.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",$.value=ke.config.autoMergeByDefault?"true":"false",D.checked=me?!1:!!ke.config.requireWalkthroughByDefault,J.checked=!0,rt(ke,null,me,kt(ke),ke.config.defaultModel||"pro","default"),Ke(!1,""),We(),xe?.title&&(o.value=xe.title),xe?.description&&(p.value=xe.description),re=Re(),ze("taskModal",{focusSelector:"#inTitle"})},$t=(ke,me,xe)=>{if(M=me,V=!1,le=!0,we=!0,fe=!0,ne=!!me.workflowId,pe=[],Se=me.workflowInputs?{...me.workflowInputs}:{},z=me.modelSource==="default",ue=me.modelSource?.startsWith("tier:")?Hn(me.modelSource.slice(5)):null,Y=new Set(me.dependencyIds||[]),te=new Set(me.tagIds||[]),N=xe?[...xe]:[],Z=new Set,ae=0,r.textContent=`编辑工单 #${me.id} · r${me.revision??1}`,P.textContent="保存修改",_.classList.add("hidden"),o.value=me.title,p.value=me.description,f.value=String(me.priority),!Array.from(c.options).some(se=>se.value===me.executionMode)&&me.executionMode){let se=document.createElement("option");se.value=me.executionMode,se.textContent=me.executionMode,se.hidden=!0,c.appendChild(se)}c.value=me.executionMode||"AutoImplement";let G=me.workflowId||"";if(T.innerHTML=G?`<option value="">— 请选择工作流模板 —</option><option value="${s(G)}">${s(G)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=G,$.value=me.autoMerge?"true":"false",D.checked=!!me.requireWalkthrough,rt(ke,me.id,me.parentTaskId??null,me.adapterName,me.model,me.verifyPreset),Ke(!0,G),We(),re=Re(),ze("taskModal",{focusSelector:"#inTitle"}),!xe){let se=me.id;e.getTask(se).then(ee=>{if(M?.id===se&&ee?.detail?.attachments){let Q=N.filter(ve=>Z.has(ve.id));N=[...ee.detail.attachments,...Q],We(),re=Re()}}).catch(()=>{})}},en=()=>{let ke=[...Z];Z.clear();for(let me of ke)e.deleteAttachment(me).catch(()=>{})},ut=()=>{en(),ie?.destroy(),ie=null,Fe("taskModal"),M=null,N=[]};return Ye({id:"taskModal",onClose:ut,hasUnsavedChanges:Nt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=ut,document.getElementById("cancelTaskModalBtn").onclick=ut,i.addEventListener("submit",ke=>{ke.preventDefault(),(async()=>{try{let me=y.value,xe=ie?.getValue()||"",Ne=c.value==="Manual",G=!!ie?.isCustomValue(),se=!!ie?.shouldSaveCustom();if(!Ne&&!xe){x("请选择或输入有效的模型 ID");return}if(!Ne&&G&&se&&await e.saveModel(me,xe,xe,"开单时保存的自定义模型"),ae>0){x("请等待附件上传完成后再提交");return}let ee=U.value,Q=ee?Number(ee):void 0,ve=N.map(Qe=>Qe.id),Ce=Ee();if(c.value==="Workflow"&&!T.value&&!Ce){x("选择工作流编排模式时必须指定工作流模板");return}let Be;if(!Ce&&c.value==="Workflow"&&T.value){let Qe={...Se,...jt(S)};for(let $e of pe)if($e.required&&!(Qe[$e.name]??"").trim()){x(`请填写工作流必填参数：${$e.name}`);return}Be=En(Qe)}let qe={title:o.value.trim(),description:p.value.trim(),priority:Number(f.value),executionMode:c.value,autoMerge:$.value==="true",requireWalkthrough:D.checked,verifyPreset:E.value,dependencyIds:[...Y],tagIds:[...te],attachmentIds:ve};if(M)Ce||he()?delete qe.executionMode:c.value==="Workflow"&&T.value?(qe.workflowId=T.value,Be?qe.workflowInputs=Be:M.workflowInputs&&Object.keys(M.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)):(M.workflowId&&(qe.clearWorkflowId=!0),M.workflowInputs&&Object.keys(M.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)),V&&(z?qe.useDefaultModel=!0:ue?(qe.adapterName="auto",qe.model=ue):(qe.adapterName=me,qe.model=xe)),Q?qe.parentTaskId=Q:qe.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(M.status)||M.executionMode==="Manual"&&M.status==="Waiting"&&M.waitKind==="HumanAction"||delete qe.dependencyIds,typeof M.revision=="number"&&M.revision>0&&(qe.expectedRevision=M.revision),await e.updateTask(M.id,qe),Z.clear(),x(`工单 #${M.id} 已保存修改`);else{z||(ue?(qe.adapterName="auto",qe.model=ue):V&&(qe.adapterName=me,qe.model=xe)),Q&&(qe.parentTaskId=Q),c.value==="Workflow"&&T.value&&(qe.workflowId=T.value,Be&&(qe.workflowInputs=Be)),qe.publishImmediately=J.checked;let Qe=await e.createTask(qe);Z.clear(),x(`已创建工单 #${Qe.id}`)}ut(),await t()}catch(me){await hn(me,{actionLabel:M?`保存工单 #${M.id}`:"保存工单",onRefresh:async()=>{ut(),await t()}})||x(`操作失败：${me.message}`)}})()}),{openCreate:Ge,openEdit:$t,refresh:ke=>{H=ke,a.classList.contains("hidden")||(ie?.setState({boardState:ke}),ot())},close:ut}}function fi(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),p=document.getElementById("closeTestProfilerBtn"),f="radar",c=null,d=null,g=null,m="",h="",L=!1,R="Tools/Testing/SmartTest.json",T=!1,C=()=>{a.classList.toggle("active",f==="radar"),r.classList.toggle("active",f==="slow"),i.classList.toggle("active",f==="smart")},S=()=>{if(C(),T&&!c&&f!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}f==="radar"?$():f==="slow"?U():K()},$=()=>{if(!c){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let _=c.latestProfile,J=c.activeDiagnostics||[],X=c.recentRuns||[],k=(c.flakyTests||[]).filter(W=>W.flakyTransitions>0).length,F=_?`${Number(_.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(_.parallelismEfficiencyRatio??0)*100)}%)`:"-",I=_?dt(_.wallDurationMs):"-",q=_?`${_.totalCases} 项（${_.failedCases} 失败）`:"暂无明细",P=J.length>0?J.map(W=>`
            <div class="prof-diag-card ${W.severity==="Error"?"prof-diag-err":W.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(W.code)}</span>
                <strong>${s(W.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(W.message)}</div>
              ${W.suggestion?`<div class="prof-diag-sug">💡 ${s(W.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',O=Array.isArray(_?.stepProfiles)?_.stepProfiles:[],l=_&&O.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${_.taskId} · ${s(_.runId)}）</span></div>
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
              ${O.map(W=>`
                <tr class="${W.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(W.stepCommand)}">${W.isSerialBottleneck?"⚠ ":""}${s(W.shortLabel)}</td>
                  <td>${s(dt(W.wallDurationMs))}</td>
                  <td>${W.cumulativeCaseDurationMs>0?s(dt(W.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${W.allocatedCores} 核</td>
                  <td>${(W.effectiveParallelism??0)>0?`${Number(W.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${W.totalCases>0?`${W.totalCases}${W.failedCases>0?` (${W.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",u=Math.max(1,...X.map(W=>W.wallDurationMs)),v=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${X.length} 次）</span></div>
        <div class="prof-trend-list">
          ${X.slice().reverse().map(W=>{let b=Math.max(4,Math.round(W.wallDurationMs/u*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${W.taskId} · ${s(W.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${W.failedCases>0?"is-fail":""}" style="width:${b}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(dt(W.wallDurationMs))} · ${Number(W.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(I)}</div>
          <div class="prof-kpi-sub">${s(q)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(F)}</div>
          <div class="prof-kpi-sub">${_?`配额 ${_.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${J.length}</div>
          <div class="prof-kpi-sub">${c.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${k}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${P}</div>
      ${l}
      ${v}
    `;let A=document.getElementById("profCreateOptTaskBtn");A&&(A.onclick=()=>{let W=[];if(J.length>0){W.push("## 检测到的测试瓶颈告警");for(let b of J)W.push(`- [${b.code}] ${b.title}: ${b.message}${b.suggestion?`（建议：${b.suggestion}）`:""}`);W.push("")}if((c?.slowestSuites||[]).length>0){W.push("## Top 慢测试套件/类");for(let b of(c?.slowestSuites||[]).slice(0,8))W.push(`- ${b.suiteKey}: 中位 ${(b.medianDurationMs/1e3).toFixed(1)}s（占比 ${b.sharePercent}% / ${b.caseCount} 用例）`)}D(),t("优化高耗时测试套件与并行分片效率",W.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},U=()=>{let _=c?.slowestSuites||[],J=c?.latestProfile?.topSlowCases||[],X=c?.flakyTests||[],k=_.length>0?`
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
              ${_.map(q=>{let P=q.deltaVsBaselineMs?`${q.deltaVsBaselineMs>0?"+":""}${dt(q.deltaVsBaselineMs)}`:"-",O=(q.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(q.suiteKey)}</td>
                    <td>${s(dt(q.medianDurationMs))}</td>
                    <td>${s(dt(q.latestDurationMs))}</td>
                    <td ${O}>${s(P)}</td>
                    <td>${q.caseCount}</td>
                    <td>${Number(q.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',F=J.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${J.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${J.map(q=>`
                <tr>
                  <td class="mono">${s(q.suiteKey)}</td>
                  <td class="mono">${s(q.caseName)}</td>
                  <td>${s(dt(q.durationMs))}</td>
                  <td>${s(q.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",I=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${X.map(q=>`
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
      ${k}
      ${F}
      ${I}
    `},K=()=>{let _=d?.configHealth||c?.configHealth,J=_?`${_.status}${_.hotReloaded?" · 已热重载":""}`:"未检测",X=d?.previewSteps||[],k=(g?.projectGraph?.length?g.projectGraph:d?.projectGraph)||[],F=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(J)}</strong>
          ${_?.preset?`<span class="tag">preset: ${s(_.preset)}</span>`:""}
          ${_?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(_?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(_?.externalSmartTestPath||"未独立外置")}
        </div>
        ${_?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${_.warnings.map(s).join("；")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(h)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${L?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${X.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${X.length} 步${d?.detectedPreset?` · 识别生态 ${s(d.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${X.map(v=>`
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

      ${k.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${k.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${k.slice(0,20).map(v=>{let A=Array.isArray(v.coveredTestIds)?v.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(v.name)}</strong></td>
                    <td>${v.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(v.directoryPrefix||v.relativePath)}</td>
                    <td class="mono">${A.length>0?s(A.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${g?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${s(g.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(R)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(g.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(g.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(F)}</pre>
      `:""}
    `;let I=document.getElementById("profPresetSelect");I.value=m,I.onchange=()=>{m=I.value};let q=document.getElementById("profChangedPathsInput");q.onchange=()=>{h=q.value};let P=document.getElementById("profForceFullCb");P.onchange=()=>{L=P.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{B()},document.getElementById("profGenerateDraftBtn").onclick=()=>{E(!1)};let O=document.getElementById("profWritePathInput");O&&(O.onchange=()=>{R=O.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&F&&(l.onclick=()=>{bt(F,"已复制推荐 SmartTest JSON")});let u=document.getElementById("profWriteDraftBtn");u&&(u.onclick=()=>{(async()=>{let v=(O?.value||R).trim()||"Tools/Testing/SmartTest.json";await Je(`确定将自动生成的推荐分片配置写入仓库文件 ${v} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await E(!0,v)})()})},y=async()=>{T=!0;try{S(),c=await e.getTestProfiler(15,15)}catch(_){x(`加载测试性能画像失败：${_.message}`)}finally{T=!1;try{S()}catch(_){x(`渲染测试性能画像失败：${_.message}`)}}},B=async()=>{try{let _=h.split(/[,;\n]/).map(J=>J.trim()).filter(Boolean);d=await e.previewSmartTest({preset:m||void 0,changedPaths:_.length>0?_:void 0,forceFull:L}),S()}catch(_){x(`预览智能分片失败：${_.message}`)}},E=async(_,J)=>{try{g=await e.generateSmartTest({preset:m||void 0,writeFile:_,outputPath:J||R}),_?(x(g.writtenFilePath?`已写入 ${g.writtenFilePath}`:"已写入推荐配置文件"),await B()):S()}catch(X){x(`生成推荐分片配置失败：${X.message}`)}},D=()=>{Fe("testProfilerModal")};return Ye({id:"testProfilerModal",onClose:D}),p.onclick=D,o.onclick=()=>{f==="smart"?B():y()},a.onclick=()=>{f="radar",S()},r.onclick=()=>{f="slow",S()},i.onclick=()=>{f="smart",S(),d||B()},{open:async()=>{f="radar",ze("testProfilerModal"),await y()},reset:()=>{c=null,d=null,g=null},close:D}}var vi="agentboard.theme",Wa=new Set,Ln=ml(),gi=null,hi=!1;function ml(){try{let e=window.localStorage.getItem(vi);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function fl(e){try{window.localStorage.setItem(vi,e)}catch{}}function yi(){return Ln}function Na(){return Ln==="light"||Ln==="dark"?Ln:gi||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Fa(){let e=Na(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Ln,t.style.colorScheme=e;for(let n of Wa)n(e,Ln);return e}function bi(){if(!hi&&(hi=!0,Fa(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Ln==="system"&&Fa()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function wi(e){return Ln=e,fl(e),Fa()}function ki(e){return Wa.add(e),()=>Wa.delete(e)}function qa(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var gl=new Set(["Draft","Blocked","Queued"]),hl=new Set(["Planning","Running","Waiting","MergeQueued"]),vl=new Set(["Done","Cancelled"]),$i=8,At=null;function cs(e){At&&At.container===e&&(e.removeEventListener("scroll",At.onScroll),e.removeEventListener("click",At.onClick),e.removeEventListener("keydown",At.onKeyDown),At.resizeObserver&&At.resizeObserver.disconnect(),At.scrollRafId!==null&&window.cancelAnimationFrame(At.scrollRafId),At.measureRafId!==null&&window.cancelAnimationFrame(At.measureRafId),At=null),delete e.dataset.vboardMounted}function Ii(e,t){let n=At;if(!n||n.container!==e)return;let a=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(a<0)return;let r=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Ua(e,t){let n=At;if(!n||n.container!==e)return!1;let a=n.items.findIndex(p=>p.kind==="task-row"&&p.task.id===t);if(a<0)return!1;let r=n.offsets[a]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),Ws(n,!1),!0}function Ei(e,t,n,a){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],p=Array.isArray(r?.tags)?r.tags:[],f=new Map(p.map(u=>[u.id,u])),c=new Map;for(let u of r?.scheduledTasks||[])if(u.hasOverlapWarning&&u.lastTaskId){let v=c.get(u.lastTaskId)||[];v.push(u),c.set(u.lastTaskId,v)}let d=new Set(r?.staleSessionTaskIds||[]),g=r?.sessionActivities||{},m=r?.unreadMessageCounts||{},h=Ml(o,r?.subtaskProgressByTaskId),L=ko(t.testQueue),R=$o(i),T=i?.active??null,C=new Map(o.map(u=>[u.id,u])),S=r?.statusEnteredAtUtcByTaskId||{},$={boardState:t,taskById:C,tagById:f,blockingSchedulesByTaskId:c,staleSet:d,sessionActivities:g,unreadCounts:m,subtaskProgressMap:h,testRunByTaskMap:L,mergeEntryByTaskMap:R,activeMerge:T,statusEnteredAtByTask:S,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},U=u=>!u.isArchived&&(u.status==="Failed"||u.status==="PlanReady"||u.status==="Waiting"&&(u.waitKind==="WorkflowApproval"||u.waitKind==="HumanAction")),K=o.filter(U).sort((u,v)=>{let A=Ti(u,S),W=Ti(v,S);return A-W||u.id-v.id}),y=o.filter(u=>!u.isArchived&&!U(u)),B=xi(y),E=Mi(B),D=y.filter(u=>gl.has(u.status)).length,_=y.filter(u=>hl.has(u.status)).length,J=y.filter(u=>vl.has(u.status)).length,X=y.filter(u=>u.status==="Done").map(u=>u.id),k=o.filter(u=>!!u.isArchived),F=n.archivedSectionExpanded?k.length:r.archivedTaskCount??k.length,I=n.archivedSectionExpanded?xi(k,"desc"):[],q=Mi(I),P=yl(e,$,a),O=e.clientWidth||window.innerWidth||1024;P.lastContainerWidth>0&&Math.abs(O-P.lastContainerWidth)>12&&P.measuredHeights.clear(),P.lastContainerWidth=O,P.ctx=$,P.callbacks=a,P.mainParentIds=E,P.archivedParentIds=q,P.doneIds=X,P.sectionTaskIds={attention:K.map(u=>u.id),main:y.map(u=>u.id),archived:n.archivedSectionExpanded?k.map(u=>u.id):[]};let l=bl({attentionTasks:K,mainTasksCount:y.length,mainForest:B,mainParentIds:E,notStartedCount:D,inProgressCount:_,completedCount:J,doneIds:X,archivedCountDisplay:F,archivedForest:I,archivedParentIds:q,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:P.sectionTaskIds,containerWidth:O});P.orderedVisibleTaskIds=l.filter(u=>u.kind==="task-row").map(u=>u.task.id),P.items=l,_a(P),Ws(P,!0)}function yl(e,t,n){if(At&&At.container===e&&e.dataset.vboardMounted==="1")return At;cs(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:a,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,Ws(i,!1)}))},onClick:o=>Sl(o,i),onKeyDown:o=>Tl(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),_a(i),Ws(i,!0)):Ws(i,!1)}),i.resizeObserver.observe(e)),At=i,i}function bl(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:p,completedCount:f,doneIds:c,archivedCountDisplay:d,archivedForest:g,archivedParentIds:m,archivedExpanded:h,collapsedTaskIds:L,selectedTaskIds:R,sectionTaskIds:T,containerWidth:C}=e,S=y=>{let B=T[y]||[];if(B.length===0)return"";let E=B.filter(J=>R.has(J)).length,D=E>0&&E===B.length,_=E>0&&E<B.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${y}" title="${D?"取消全选本分区工单":`全选本分区全部 ${B.length} 条工单`}">
        <input type="checkbox" class="section-select-check${_?" is-partial":""}" data-section-select="${y}" ${D?"checked":""} />
      </label>
    `},$=n.filter(y=>y.status==="Failed").length,U=n.filter(y=>y.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${S("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${$>0?`<span class="tag tag-err">需介入 ${$}</span>`:""}
          ${U>0?`<span class="tag tag-warn">待审核 ${U}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((y,B)=>{t.push({kind:"task-row",key:`task:att:${y.id}`,section:"attention",task:y,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:B===n.length-1,estimatedHeight:Oa(y,C)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${S("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${o}</span>
            <span class="tag tag-plan">进行中 ${p}</span>
            <span class="tag tag-ok">已完成 ${f}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${i.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${c.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ye("archive",13)}<span>归档已完成 (${c.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let K=Si(r,L);if(K.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):K.forEach((y,B)=>{t.push({kind:"task-row",key:`task:main:${y.node.task.id}`,section:"main",task:y.node.task,depth:y.depth,hasChildren:y.hasChildren,isExpanded:y.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:y.node.parentInSameSection,isLastInSection:B===K.length-1,estimatedHeight:Oa(y.node.task,C)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:h?48:44,isSolo:!h,hasItems:h&&g.length>0,isCollapsed:!h,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${h?"true":"false"}">
        <div class="board-section-title-group">
          ${h?S("archived"):""}
          <span class="section-collapse-caret">${ye(h?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${d}</span>
          <span class="text-faint">${h?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${h&&m.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),h){let y=Si(g,L);y.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):y.forEach((B,E)=>{t.push({kind:"task-row",key:`task:arch:${B.node.task.id}`,section:"archived",task:B.node.task,depth:B.depth,hasChildren:B.hasChildren,isExpanded:B.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:B.node.parentInSameSection,isLastInSection:E===y.length-1,estimatedHeight:Oa(B.node.task,C)})})}return t}function Oa(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function _a(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],r=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function wl(e,t,n){if(n<=0)return 0;let a=0,r=n-1;for(;a<r;){let i=a+r+1>>1;e[i]<=t?a=i:r=i-1}return a}function Ws(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=a+r,o=wl(e.offsets,a,n),p=o;for(;p<n-1&&e.offsets[p+1]<i;)p++;let f=Math.max(0,o-$i),c=Math.min(n-1,p+$i);if(!t&&f===e.lastRenderStart&&c===e.lastRenderEnd)return;e.lastRenderStart=f,e.lastRenderEnd=c;let d=[];for(let m=f;m<=c;m++)d.push($l(e.items[m],e.ctx));let g=e.offsets[f]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=d.join(""),Un(),kl(e,f)}function kl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,r=!1;for(let p=0;p<n.length;p++){let f=n[p],c=f.dataset.vkey;if(!c)continue;let d=f.offsetHeight;if(d>0){let g=e.measuredHeights.get(c);(g===void 0||Math.abs(g-d)>=1)&&(e.measuredHeights.set(c,d),r=!0)}}if(!r)return;_a(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-a;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function $l(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let p=`vsec-${e.section}`,f=e.isSolo?"is-last-in-section":"",c=e.hasItems?"is-has-items":"is-empty",d=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${p} ${c} ${d} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let p=`vsec-${e.section}`,f=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${p} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let p=0;p<n;p++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let r=xl(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Sl(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let T=a.dataset.sectionSelect,C=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(C,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let p=n.closest(".card-open-folder-btn");if(p){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(p.dataset.taskId));return}let f=n.closest("[data-toggle-tree]");if(f){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(f.dataset.toggleTree));return}let c=n.closest(".card-force-wake");if(c){e.stopPropagation(),t.callbacks.onForceWake(Number(c.dataset.taskId));return}let d=n.closest(".card-archive-btn");if(d){e.stopPropagation(),t.callbacks.onArchiveTask(Number(d.dataset.taskId),d.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let m=n.closest(".card-complete-manual-btn");if(m){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(m.dataset.taskId));return}let h=n.closest(".card-retry-btn");if(h){e.stopPropagation(),t.callbacks.onRetryTask(Number(h.dataset.taskId));return}let L=n.closest(".card-start-now-btn");if(L){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(L.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await Je(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let R=n.closest(".task-row-card");if(R&&R.dataset.taskId){let T=Number(R.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function Tl(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Si(e,t){let n=[],a=(r,i)=>{for(let o of r){let p=o.children.length>0,f=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:p,isExpanded:f}),p&&f&&a(o.children,i+1)}};return a(e,0),n}function Ti(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function xi(e,t="asc"){let n=new Map(e.map(d=>[d.id,d])),a=new Map,r=[];for(let d of e)if(d.parentTaskId&&n.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=a.get(d.parentTaskId)||[];g.push(d),a.set(d.parentTaskId,g)}else r.push(d);let i=t==="desc"?(d,g)=>g.id-d.id:(d,g)=>d.id-g.id;r.sort(i);for(let d of a.values())d.sort((g,m)=>g.id-m.id);let o=new Set,p=(d,g)=>{o.add(d.id);let m=a.get(d.id)||[],h=[];for(let L of m)o.has(L.id)||h.push(p(L,!0));return{task:d,children:h,parentInSameSection:g}},f=r.map(d=>p(d,!1)),c=e.filter(d=>!o.has(d.id)).sort(i);for(let d of c)o.has(d.id)||f.push(p(d,!1));return f}function Mi(e){let t=[],n=a=>{for(let r of a)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function xl(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),p=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",f=e.status==="Waiting"&&e.waitKind==="UserPaused",c=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],g=o&&(c==="WaitingVerify"||d?.kind==="WaitingTest"),m=o&&(c==="WaitingMerge"||d?.kind==="WaitingMerge"),h=o&&(p||g||m||c==="WaitingApproval"||c==="WaitingVerify"||c==="WaitingMerge"||d?.kind==="WaitingTest"||d?.kind==="WaitingMerge"||d?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),L=h||f||r?!1:t.staleSet.has(e.id),R=(h||f||r)&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,T=t.unreadCounts[String(e.id)]||0,C=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,S=t.boardState.snapshot.mergeLockTaskId===e.id,$=t.testRunByTaskMap.get(e.id),U=f?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,K=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||p||i?"task-key-warn":"",y=a.length>0?"card-schedule-warn":"",B=e.isArchived?"card-is-archived":"",E=t.selectedTaskIds.has(e.id),D=E?"card-is-selected":"",_="";n.isTreeSection&&(n.hasChildren?_=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:_='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let J="";if(e.status==="Failed"&&e.lastError)J=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`;else if(e.status==="PlanReady"&&e.planSummary)J=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`;else if(i&&e.description){let O=e.description.split(/\r?\n/).map(l=>l.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);O&&(J=`<div class="row-excerpt row-excerpt-warn" title="${s(O)}">${s(O)}</div>`)}let X=[];if(n.showEnteredWait){let O=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,l=Math.max(0,(Date.now()-new Date(O).getTime())/1e3);X.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(O)}" data-live-prefix="已等待 ">已等待 ${s(mt(l))}</span>
      </span>
    `)}if(e.status==="Waiting")if(f){let O=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";X.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ye("moon",12)}
          <span>💤 已休眠 · ${s(O)}</span>
        </span>
      `)}else if(p)X.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)X.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${ye("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let O=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(l=>`#${l}`).join(","):"信箱";X.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(O)} · ${s(zs(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let k=Ys(t.subtaskProgressMap.get(e.id),"row");if(k&&X.push(k),e.status==="MergeQueued"){let O=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,l=t.mergeEntryByTaskMap.get(e.id),u=Js(O,l,$);u&&X.push(`<div class="row-progress-slot">${u}</div>`)}else{let O=Ts($,e.status,!0);O&&X.push(`<div class="row-progress-slot">${O}</div>`)}let F=El(R,L);F&&X.push(F);let I=[];e.parentTaskId&&!n.parentInSameSection&&I.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&I.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${T}</span></span>`),C>0&&I.push(`<span class="tag" title="含 ${C} 个附件">${ye("paperclip",11)}<span>${C}</span></span>`),e.requireWalkthrough?I.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&I.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),S&&I.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let O of a)I.push(`<span class="tag tag-err" title="${s(O.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(O.name)}</span></span>`);if(r&&I.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&I.push('<span class="tag tag-plan">仅Plan</span>'),o){let O=un(e.workflowId)||"Workflow";I.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(O)}</span>`),g?I.push('<span class="tag tag-plan">Verify步骤</span>'):m?I.push('<span class="tag tag-plan">Merge步骤</span>'):!p&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&I.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&I.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(O=>`#${O}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?I.push(`<span class="tag tag-hash">${s(cn(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&I.push(`<span class="tag tag-branch">分支@${s(cn(e.deliveredBranchHash))}</span>`);let q=(e.tagIds||[]).map(O=>t.tagById.get(O)).filter(O=>!!O);for(let O of q.slice(0,2))I.push(`<span class="tag tag-custom" style="border-color:${s(O.color)};color:${s(O.color)};">${s(O.name)}</span>`);q.length>2&&I.push(`<span class="tag">+${q.length-2}</span>`);let P=[];return P.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&Il(e,t)&&P.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&P.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&P.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&P.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${ye("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&P.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&P.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&P.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${U} ${y} ${B} ${D}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${E?"checked":""} />
        </label>
        ${_}
        <span class="task-key ${K}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${s(f?"UserPaused":i?"HumanAction":e.status)}">${s(_s(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${J}
        </div>
      </div>
      <div class="row-center">
        ${X.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${I.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${s(e.model)}`}">P${e.priority} · ${r?"人工参与":s(e.model)}</span>
        ${P.length>0?`<div class="row-actions">${P.join("")}</div>`:""}
      </div>
    </article>
  `}function Ml(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=Qs(i);o&&n.set(r,o)}return n}function Il(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let r=t.taskById.get(a);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function El(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var ja=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Va=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],za=80,Vn=new Set,Yt="full",Bi="",Pi=0,Ci=0,wt=0,Rt=0,Ka=0,Fs=null;function Ns(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Bl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${s(r.key)}: ${Ns(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${s(r.key)} (${r.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Ns(e.totalTokens)}</strong> <span class="text-faint">(入 ${Ns(e.totalInputTokens)} / 出 ${Ns(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Ns(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Pl=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Cl(e,t,n){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=a/r,o=Va[Va.length-1];for(let d of Va)if(d>=i){o=d;break}let p=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/o)*o,c=[];for(let d=f;d<=t;d+=o){let g=(d-e)/a*100;g>=0&&g<=100&&c.push({ms:d,pct:g,label:Vs(d,p)})}return(c.length===0||c[0].pct>14)&&c.unshift({ms:e,pct:0,label:Vs(e,p)}),c[c.length-1].pct<86&&c.push({ms:t,pct:100,label:Vs(t,p)}),c}function Li(e,t,n,a){Fs&&(Fs.disconnect(),Fs=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(Z=>[Z.id,Z])),p=new Date(t.windowStartUtc).getTime(),f=Math.max(p+6e4,new Date(t.windowEndUtc).getTime()),c=`${a.rangePreset}|${a.includeArchived}`;Bi!==c||Rt<=wt||wt<p-12e4||Rt>f+3e5?(Bi=c,wt=p,Rt=f):Math.abs(Rt-Ci)<9e4&&Math.abs(wt-Pi)<9e4?(wt=p,Rt=f):(wt=Math.max(p,Math.min(wt,f-6e4)),Rt=Math.min(f,Math.max(wt+6e4,Rt))),Pi=p,Ci=f;let d=t.excludedArchivedTaskCount??0,g=Pl.map(Z=>`
    <button type="button" class="view-btn ${a.rangePreset===Z.key?"active":""}" data-tl-range="${Z.key}">${Z.label}</button>
  `).join(""),m=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${d>0?` (${d})`:""}</button>`,h=ja.map(Z=>`
      <button type="button" class="legend-item legend-toggle ${Vn.has(Z.key)?"is-hidden":""}" data-series-toggle="${Z.key}" title="点击开关该曲线">
        <i class="${Z.swatchClass}" style="border-top-color:${Z.color};"></i>
        <span>${s(Z.label)}</span>
      </button>
    `).join(""),L=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(Z=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Qn[Z]};"></i>
      ${s(xt[Z])}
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
          ${g}
        </div>
        ${m}
      </div>
    </section>

    ${Bl(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${h}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Yt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Yt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Yt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Yt==="mini"?"is-mini":Yt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${L}
    </div>
  `;let R=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),C=e.querySelector("#tlYAxisCol"),S=e.querySelector("#tlChartWrap"),$=e.querySelector("#tlTopAxisTrack"),U=e.querySelector("#tlTopTicks"),K=e.querySelector("#tlBottomTicks"),y=e.querySelector("#tlScroll"),B=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),D=e.querySelector("#tlCrosshairPill"),_=e.querySelector("#tlChartTooltip"),J=Date.now(),X=t.concurrencySeries||[],k=X.map(Z=>new Date(Z.atUtc).getTime()),F=[],I=()=>$.getBoundingClientRect(),q=()=>window.innerWidth<=640?60:44,P=()=>{let Z=Math.max(240,$.clientWidth||640);F=Cl(wt,Rt,Z);let ae=F.map((V,le)=>`<span class="tl-tick-label ${le===0&&V.pct<4?"is-first":le===F.length-1&&V.pct>96?"is-last":""}" style="left:${V.pct.toFixed(3)}%;">${s(V.label)}</span>`).join("");U.innerHTML=ae,K.innerHTML=ae},O=()=>{if(Yt==="collapsed")return;let Z=Math.max(240,Math.floor(S.clientWidth||$.clientWidth||640)),ae=Yt==="mini"?64:154,V=10,we=Math.max(24,ae-V-8),fe=Math.max(1,Rt-wt),ne=ja.filter(We=>!Vn.has(We.key)),ue=X.reduce((We,Ue)=>Math.max(We,Ue.activeExecutionCount,Ue.activeTestCount??0,Ue.queuedTestCount??0,Ue.waitingCount,Ue.mergeQueuedCount,Ue.planReadyCount),0),z=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ue+1,2),re=We=>(We-wt)/fe*Z,ie=We=>V+we-We/z*we;C.innerHTML=`<span>${z}</span>${Yt==="full"?`<span>${Math.round(z/2)}</span>`:""}<span>0</span>`;let ce=we/z,pe=Math.min(3.2,Math.max(1.8,ce*.22)),Se=V+2,Te=V+we-1.5,Ee=new Map;for(let We of ne)Ee.set(We.key,new Array(X.length));for(let We=0;We<X.length;We++){let Ue=X[We],je=new Map;for(let at of ne){let Xe=at.pick(Ue),ft=je.get(Xe)||[];ft.push(at),je.set(Xe,ft)}for(let[at,Xe]of je.entries()){let ft=ie(at),rt=Xe.length;for(let Ge=0;Ge<rt;Ge++){let $t=ft;rt>1?$t=at===0?Te-(rt-1-Ge)*pe:ft+(Ge-(rt-1)/2)*pe:at===0&&($t=Te),Ee.get(Xe[Ge].key)[We]=Math.max(Se,Math.min(Te,$t))}}}let he=We=>{if(X.length===0)return"";let Ue=Ee.get(We.key);if(!Ue||Ue.length===0)return"";let je=`M ${re(k[0]).toFixed(1)} ${Ue[0].toFixed(1)}`;for(let at=1;at<X.length;at++){let Xe=Ue[at-1].toFixed(1),ft=re(k[at]).toFixed(1),rt=Ue[at].toFixed(1);je+=` L ${ft} ${Xe} L ${ft} ${rt}`}return je},He=()=>{if(X.length===0||Vn.has("active"))return"";let We=`M ${re(k[0]).toFixed(1)} ${ie(X[0].activeExecutionCount).toFixed(1)}`;for(let Xe=1;Xe<X.length;Xe++){let ft=ie(X[Xe-1].activeExecutionCount).toFixed(1),rt=re(k[Xe]).toFixed(1),Ge=ie(X[Xe].activeExecutionCount).toFixed(1);We+=` L ${rt} ${ft} L ${rt} ${Ge}`}let Ue=re(k[X.length-1]).toFixed(1),je=re(k[0]).toFixed(1),at=(V+we).toFixed(1);return`${We} L ${Ue} ${at} L ${je} ${at} Z`},Pe=F.map(We=>{let Ue=We.pct/100*Z;return`<line x1="${Ue.toFixed(1)}" y1="${V}" x2="${Ue.toFixed(1)}" y2="${(V+we).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ke=[0,Math.round(z/2),z].filter((We,Ue,je)=>je.indexOf(We)===Ue).map(We=>{let Ue=ie(We);return`<line x1="0" y1="${Ue.toFixed(1)}" x2="${Z}" y2="${Ue.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ot=ie(t.maxConcurrency),Re=He(),Nt=ne.map(We=>{let Ue=he(We);if(!Ue)return"";let je=We.dashArray?` stroke-dasharray="${We.dashArray}"`:"";return`<path d="${Ue}" fill="none" stroke="${We.color}" stroke-width="${We.strokeWidth}"${je} stroke-linejoin="round" stroke-linecap="round" />`}).join("");S.innerHTML=`
      <svg width="${Z}" height="${ae}" viewBox="0 0 ${Z} ${ae}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ke}
        ${Pe}
        <line x1="0" y1="${ot.toFixed(1)}" x2="${Z}" y2="${ot.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Re?`<path d="${Re}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Nt}
      </svg>
    `},l=()=>{let Z=i.length;if(Z===0){B.style.paddingTop="0px",B.style.paddingBottom="0px",B.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ae=q(),V=Math.max(1,Rt-wt),le=Z>za,we=0,fe=Z;if(le){let z=y.clientHeight||480,re=Math.ceil(z/ae);we=Math.max(0,Math.floor(y.scrollTop/ae)-8),fe=Math.min(Z,we+re+16),B.style.paddingTop=`${we*ae}px`,B.style.paddingBottom=`${Math.max(0,Z-fe)*ae}px`}else B.style.paddingTop="0px",B.style.paddingBottom="0px";let ne=F.map(z=>`<span class="gantt-gridline" style="left:${z.pct.toFixed(3)}%;"></span>`).join(""),ue=i.slice(we,fe);B.innerHTML=ue.map(z=>{let re=(z.tagIds||[]).slice(0,1).map(pe=>{let Se=o.get(pe);return Se?`<span class="tag tag-custom" style="border-color:${s(Se.color)};color:${s(Se.color)};">${s(Se.name)}</span>`:""}).join(""),ie=(z.spans||[]).map(pe=>{let Se=new Date(pe.startedAtUtc).getTime(),Te=pe.endedAtUtc?new Date(pe.endedAtUtc).getTime():J;if(Te<=wt||Se>=Rt)return"";let Ee=Math.max(wt,Se),he=Math.min(Rt,Te);if(he<=Ee)return"";let He=(Ee-wt)/V*100,Pe=Math.max(.45,(he-Ee)/V*100),Ke=Qn[pe.status]||"#64748b",ot=Math.max(0,(Te-Se)/1e3),Re=`${xt[pe.status]||pe.status}（第 ${pe.attempt} 次）
${tt(pe.startedAtUtc)} ~ ${pe.endedAtUtc?tt(pe.endedAtUtc):"进行中"}
耗时：${mt(ot)}${pe.note?`
说明：${pe.note}`:""}`;return`<div class="gantt-seg" style="left:${He.toFixed(3)}%;width:${Pe.toFixed(3)}%;background:${Ke};" title="${s(Re)}"></div>`}).join(""),ce=z.currentStatus==="Failed"?"task-key-err":z.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${z.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ce}">#${z.taskId}</span>
              <span class="gantt-title" title="${s(z.title)}">${s(z.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(z.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(xt[z.currentStatus]||z.currentStatus)}</span>
              ${re}
            </div>
          </div>
          <div class="gantt-track">
            ${ne}
            <div class="gantt-bar-wrap">${ie}</div>
          </div>
        </div>
      `}).join("")},u=()=>{P(),O(),l()},v=(Z,ae)=>{let V=I(),le=R.getBoundingClientRect();if(V.width<=0)return;let we=Z-V.left;if(we<0||we>V.width){A();return}let fe=V.left-le.left+we,ne=(Yt==="collapsed"?$:T).getBoundingClientRect().top-le.top,ue=y.getBoundingClientRect().bottom-le.top;E.style.top=`${Math.max(0,Math.round(ne))}px`,E.style.height=`${Math.max(0,Math.round(ue-ne))}px`,E.style.transform=`translateX(${fe.toFixed(1)}px)`,E.classList.remove("hidden");let z=we/V.width,re=wt+z*(Rt-wt);D.textContent=Sa(re);let ie=Math.max(58,Math.min(V.width-58,we));if(D.style.left=`${ie.toFixed(0)}px`,D.classList.remove("hidden"),ae&&X.length>0&&Yt!=="collapsed"){let ce=0;for(let Pe=0;Pe<k.length&&k[Pe]<=re;Pe++)ce=Pe;let pe=X[ce],Se=ja.map(Pe=>`
        <div class="chart-tooltip-row" ${Vn.has(Pe.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Pe.color};"></i>${s(Pe.label)}</span>
          <span class="chart-tooltip-val">${Pe.pick(pe)}</span>
        </div>
      `).join("");_.innerHTML=`
        <div class="chart-tooltip-time">${s(Sa(re))}</div>
        ${Se}
      `,_.classList.remove("hidden");let Te=_.offsetWidth||180,Ee=T.getBoundingClientRect().top-le.top+8,he=fe+12,He=he+Te>le.width-8?Math.max(8,fe-Te-12):he;_.style.top=`${Math.round(Ee)}px`,_.style.left=`${Math.round(He)}px`}else _.classList.add("hidden")},A=()=>{E.classList.add("hidden"),D.classList.add("hidden"),_.classList.add("hidden")},W=(Z,ae=.5)=>{let V=Math.max(6e4,f-p),le=Rt-wt,we=Math.min(V,6e4),fe=Math.max(we,Math.min(V,le*Z)),ue=wt+le*ae-fe*ae,z=ue+fe;ue<p&&(ue=p,z=Math.min(f,ue+fe)),z>f&&(z=f,ue=Math.max(p,z-fe)),wt=ue,Rt=z,u()},b=()=>{wt=p,Rt=f,u()},H=e.querySelector("#tlToggleArchivedBtn");H&&(H.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(Z=>{Z.onclick=()=>{let ae=Z.dataset.tlRange;ae&&ae!==a.rangePreset&&a.onChangeRangePreset(ae)}}),e.querySelectorAll("[data-series-toggle]").forEach(Z=>{Z.onclick=()=>{let ae=Z.dataset.seriesToggle;Vn.has(ae)?(Vn.delete(ae),Z.classList.remove("is-hidden")):(Vn.add(ae),Z.classList.add("is-hidden")),O()}}),e.querySelectorAll("[data-chart-mode]").forEach(Z=>{Z.onclick=()=>{Yt=Z.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ae=>ae.classList.toggle("active",ae===Z)),T.classList.toggle("is-mini",Yt==="mini"),T.classList.toggle("is-collapsed",Yt==="collapsed"),u()}}),e.querySelector("#tlZoomInBtn").onclick=()=>W(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>W(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>b(),$.ondblclick=()=>b();let M=null,Y=0,te=0;$.onmousedown=Z=>{M=Z.clientX,Y=wt,te=Rt;let ae=le=>{if(M===null)return;let we=Math.max(1,$.clientWidth),fe=le.clientX-M,ne=te-Y,ue=-(fe/we)*ne,z=Y+ue,re=te+ue;z<p&&(z=p,re=p+ne),re>f&&(re=f,z=Math.max(p,f-ne)),wt=z,Rt=re,u()},V=()=>{M=null,window.removeEventListener("mousemove",ae),window.removeEventListener("mouseup",V)};window.addEventListener("mousemove",ae),window.addEventListener("mouseup",V)};let N=(Z,ae)=>{if(ae&&!Z.ctrlKey&&!Z.metaKey)return;Z.preventDefault();let V=I(),le=V.width>0?Math.max(0,Math.min(1,(Z.clientX-V.left)/V.width)):.5;W(Z.deltaY>0?1.35:.74,le)};if($.addEventListener("wheel",Z=>N(Z,!1),{passive:!1}),R.addEventListener("wheel",Z=>N(Z,!0),{passive:!1}),S.onmousemove=Z=>v(Z.clientX,!0),y.onmousemove=Z=>v(Z.clientX,!1),R.onmouseleave=()=>A(),B.onclick=Z=>{let ae=Z.target.closest(".gantt-row");ae&&ae.dataset.taskId&&a.onSelectTask(Number(ae.dataset.taskId))},y.onscroll=()=>{Ka=y.scrollTop,i.length>za&&l()},u(),y.scrollTop=Ka,i.length>za&&Ka>0&&l(),typeof ResizeObserver<"u"){let Z=Math.floor($.clientWidth);Fs=new ResizeObserver(()=>{let ae=Math.floor($.clientWidth);ae>0&&Math.abs(ae-Z)>=6&&(Z=ae,u())}),Fs.observe($)}}var Di="agentboard.workflow.nodes.v1",fa="agentboard.workflow.clipboard.v1",Sn=null,Ga=new Set,Ai=!1;function An(e){return JSON.parse(JSON.stringify(e))}function Ll(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Di&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function Qa(){for(let e of Ga)try{e()}catch{}}function Wi(e){if(Ga.add(e),!Ai&&typeof window<"u"){Ai=!0;try{window.addEventListener("storage",t=>{t.key===fa&&(Sn=Fi(),Qa())})}catch{}}return()=>{Ga.delete(e)}}function Fi(){try{let e=window.localStorage.getItem(fa);if(!e)return null;let t=JSON.parse(e);return Ll(t)?t:null}catch{return null}}function ga(){if(Sn)return Sn;let e=Fi();return e&&(Sn=e),Sn}function Ni(){Sn=null;try{window.localStorage.removeItem(fa)}catch{}Qa()}function qi(e){Sn=An(e);try{window.localStorage.setItem(fa,JSON.stringify(Sn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Sn,null,2)).catch(()=>{})}catch{}Qa()}function Al(e){let t=[],n=(a,r,i,o)=>{let p=(r||"").trim();p&&t.push({edgeKind:a,target:p,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,a);return t}function Rl(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=a.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let p=/\binputs\.([a-zA-Z0-9_-]+)/g,f;for(;(f=p.exec(o))!==null;)t.add(f[1])};for(let o of e){i(o.when);for(let p of o.parallelBranches||[])i(p.when)}return t}function Ya(e,t,n){let a=new Set(t),r=(e.steps||[]).filter(C=>a.has(C.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let C of r)i.set(C.id,0),o.set(C.id,[]);let p=[];for(let C of r)for(let S of Al(C))a.has(S.target)?S.target!==C.id&&(o.get(C.id).push(S.target),i.set(S.target,(i.get(S.target)||0)+1)):ns(S.target)||p.push({fromStepId:C.id,edgeKind:S.edgeKind,branchName:S.branchName,exitName:S.exitName,originalTarget:S.target});let f=r.filter(C=>(i.get(C.id)||0)===0).map(C=>C.id),c=[],d=[...f],g=new Set(d),m=new Map(i);for(;d.length>0;){let C=d.shift();c.push(C);for(let S of o.get(C)||[]){let $=(m.get(S)||1)-1;m.set(S,$),$<=0&&!g.has(S)&&(g.add(S),d.push(S))}}for(let C of r)g.has(C.id)||c.push(C.id);let h=new Map(r.map(C=>[C.id,C])),L=c.map(C=>An(h.get(C))),R=Rl(L),T={};for(let C of R)e.inputs&&e.inputs[C]&&(T[C]=An(e.inputs[C]));return{type:Di,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:L,referencedInputs:T,entryStepIds:f.length>0?f:[L[0].id],danglingEdges:p}}function Ri(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Hi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let a=e.slice(0,n);if(t[a])return`${t[a]}${e.slice(n)}`}return e}function Oi(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,p)=>p.length-o.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Ri).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(Ri).join("|")})(\\.|\\/)`,"g"),i=(o,p)=>{if(typeof o=="string"){let f=o.replace(a,(c,d,g,m)=>`${d}${t[g]||g}${m}`);return p==="expression"&&(f=f.replace(r,(c,d,g,m)=>`${d}${t[g]||g}${m}`)),f}if(Array.isArray(o))return p==="stepIds"?o.map(f=>typeof f=="string"?Hi(f,t):i(f)):o.map(f=>i(f));if(o&&typeof o=="object"){let f={};for(let[c,d]of Object.entries(o))c==="againstStepId"&&typeof d=="string"?f[c]=Hi(d,t):f[c]=i(d,c);return f}return o};return i(e)}function Hl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),r=2;for(;t.has(`${a}_${r}`);)r++;let i=`${a}_${r}`;return t.add(i),i}function Ui(e,t,n={}){let a=An(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let r=new Set(a.steps.map(S=>S.id)),i=new Set(r),o=new Set(t.steps.map(S=>S.id)),p={};for(let S of t.steps)p[S.id]=Hl(S.id,i);let f={},c=(S,$,U,K,y)=>{let B=f[S]||[];B.push({fromStepId:S,edgeKind:$,branchName:K,exitName:y,originalTarget:U,suggestedTarget:r.has(U)?U:void 0}),f[S]=B},d=(S,$,U,K,y)=>{let B=(U||"").trim();if(B){if(ns(B))return B;if(o.has(B))return p[B];c(S,$,B,K,y)}},g=[];for(let S of t.steps){let $=Oi(An(S),p),U=p[S.id];if($.id=U,$.next&&($.next=d(U,"next",$.next)),$.onApprove&&($.onApprove=d(U,"onApprove",$.onApprove)),$.onReject&&($.onReject=d(U,"onReject",$.onReject)),$.onPass&&($.onPass=d(U,"onPass",$.onPass)),$.onFail&&($.onFail=d(U,"onFail",$.onFail)),$.onMergeFail&&($.onMergeFail=d(U,"onMergeFail",$.onMergeFail)),$.onMaxIterations&&($.onMaxIterations=d(U,"onMaxIterations",$.onMaxIterations)),Array.isArray($.branches)&&($.branches=$.branches.map(K=>({...K,target:d(U,"decisionBranch",K.target,K.name)||""}))),$.exits&&typeof $.exits=="object"){let K={};for(let[y,B]of Object.entries($.exits)){let E=d(U,"subflowExit",B,void 0,y);E&&(K[y]=E)}$.exits=K}g.push($)}let m=null,h=t.entryStepIds[0]?p[t.entryStepIds[0]]:g[0]?.id;if(n.anchorStepId&&h){let S=a.steps.find($=>$.id===n.anchorStepId);if(S){let $=Jt(S.kind);$==="agent"||$==="parallel"?(S.next=h,m=S.id):$==="approval"?(S.onApprove=h,m=S.id):($==="verify"||$==="publish")&&(S.onPass=h,m=S.id)}}a.steps.push(...g),!a.entry&&h&&(a.entry=h);let L=[];for(let[S,$]of Object.entries(t.referencedInputs||{}))a.inputs[S]||(a.inputs[S]=An($),L.push(S));let R=Object.entries(p).filter(([S,$])=>S!==$).length,T=Object.values(f).reduce((S,$)=>S+$.length,0),C=[`已粘贴 ${g.length} 个节点`];return R>0&&C.push(`重命名 ${R} 个冲突 ID`),L.length>0&&C.push(`自动导入 ${L.length} 个 inputs`),m&&C.push(`已接在 ${m} 后`),T>0&&C.push(`${T} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:g.map(S=>S.id),renamedMap:p,importedInputNames:L,danglingByStep:f,anchoredFrom:m,summary:C.join(" · ")}}function _i(e,t,n,a){let r=Ya(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(c=>c.id)),o=[],p=c=>{let d=c.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(d)||o.push(d),d},f=An(r.steps).map(c=>{let d=(g,m,h)=>{let L=(m||"").trim();return L?i.has(L)||ns(L)?L:p(h||(g==="onFail"||g==="onReject"?"fail":"done")):void 0};if(c.next&&(c.next=d("next",c.next)),c.onApprove&&(c.onApprove=d("onApprove",c.onApprove)),c.onReject&&(c.onReject=d("onReject",c.onReject)),c.onPass&&(c.onPass=d("onPass",c.onPass)),c.onFail&&(c.onFail=d("onFail",c.onFail)),c.onMergeFail&&(c.onMergeFail=d("onMergeFail",c.onMergeFail)),c.onMaxIterations&&(c.onMaxIterations=d("onMaxIterations",c.onMaxIterations)),c.exits&&typeof c.exits=="object"){let g={};for(let[m,h]of Object.entries(c.exits)){let L=d("subflowExit",h,m);L&&(g[m]=L)}c.exits=g}return Array.isArray(c.branches)&&(c.branches=c.branches.map(g=>{let m={...g,target:d("decisionBranch",g.target,g.name)||p(g.name||"done")};return delete m.startsNewRound,m})),c});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||f[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:f}}function ji(e,t,n){let a=n.trim();if(!a||a===t)return e;let r={[t]:a},i=Oi(An(e),r);i.entry===t&&(i.entry=a),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:a});for(let o of i.steps||[]){if(o.id===t&&(o.id=a),o.next===t&&(o.next=a),o.onApprove===t&&(o.onApprove=a),o.onReject===t&&(o.onReject=a),o.onPass===t&&(o.onPass=a),o.onFail===t&&(o.onFail=a),o.onMergeFail===t&&(o.onMergeFail=a),o.onMaxIterations===t&&(o.onMaxIterations=a),Array.isArray(o.branches))for(let p of o.branches)p.target===t&&(p.target=a);if(o.exits)for(let p of Object.keys(o.exits))o.exits[p]===t&&(o.exits[p]=a)}return i}var Dl=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function Bt(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var nt=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),ct=(e,t,n,a,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${s(String(n))}"${r.ph?` placeholder="${s(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${a?" disabled":""}/></label>`,st=(e,t,n,a,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${a?" disabled":""}>${n}</select></label>`;function gn(e,t,n){let a=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!i.has(a)&&r.push([a,`${a} (未定义)`]),nt(r,a)}function Vi(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function zi(e,t,n,a){let r=e||[],i=r.map(f=>`<span class="wf-skill-tag"><span>${s(f)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(f)}" data-skill-prefix="${a}">×</button>`}</span>`).join(""),o=t.filter(f=>!r.includes(f.canonicalRef)&&!r.includes(f.bareId)),p=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(f=>`<option value="${s(f.canonicalRef)}">[${s(f.layer)}] ${s(f.name||f.bareId)} (${(f.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${a}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${a}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${p}</div>`}function Ki(e,t,n){let a=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${a.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(a.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+st("模式 (mode)",`${n}KnowMode`,nt([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],Bt(a.mode)),t)+st("范围 (scope)",`${n}KnowScope`,nt([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],Bt(a.scope)),t)+'</div><div class="wf-insp-row">'+st("来源 (sourceKind)",`${n}KnowSource`,nt(["all","lesson","task","audit","workflow"].map(i=>[i,i]),a.sourceKind||"all"),t)+ct("分类 (category)",`${n}KnowCategory`,a.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+ct("条数",`${n}KnowMaxItems`,a.maxItems??5,t,{type:"number",min:1,max:20})+ct("字节",`${n}KnowMaxBytes`,a.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+ct("查询词 (query)",`${n}KnowQuery`,a.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function Ja(e,t,n){let a=t?" disabled":"",r=e.map((i,o)=>{let p=Bt(i.kind||"artifact_exists")||"artifact_exists",f="";if(p==="artifact_exists")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${a}>${nt([["","scope: storage"],["workspace","workspace"],["auto","auto"]],Bt(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${a}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${s(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${a}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${s(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${a}/></div>`;else if(p==="verdict")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${s((i.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${s((i.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`;else if(p==="reviewer_independent"){let c=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";f=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${s(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${a}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${s((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${a}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${a}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${a}>${nt([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],c)}</select></div>`}else p==="test_passed"?f=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${s(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:p==="expression"&&(f=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${s(i.expression||"")}" placeholder="安全布尔表达式"${a}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${a}>${nt(Dl,p)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${f}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function Gi(e){let t=[],n=()=>{for(let c of t)try{c.destroy()}catch{}t=[]},a=(c,d,g,m,h)=>{let L=c.querySelector(`[data-ck-container="${d}"]`);L&&(L.querySelector(`[data-ck-add="${d}"]`)?.addEventListener("click",()=>{h.onMutate(R=>m(R,[...g(R),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),L.querySelectorAll(`[data-ck-rm][data-ck-group="${d}"]`).forEach(R=>{R.onclick=()=>{let T=Number(R.dataset.ckRm);h.onMutate(C=>m(C,g(C).filter((S,$)=>$!==T)))}}),L.querySelectorAll("[data-ck-field]").forEach(R=>{R.onchange=()=>{let T=Number(R.dataset.ckIdx),C=R.dataset.ckField;h.onMutate(S=>{let $=[...g(S)];if(C==="kind"){let U=R.value.trim()||"artifact_exists";$[T]=U==="artifact_exists"?{kind:U,artifactPath:"",nonEmpty:!0}:{kind:U}}else{let U={...$[T]||{kind:"artifact_exists"}};if(C==="nonEmpty")U.nonEmpty=R.checked;else if(C==="requireDistinctReviewers")U.requireDistinctReviewers=R.checked;else if(C==="minBytes"||C==="maxBytes"){let K=R.value.trim(),y=K===""?void 0:Number(K);U[C]=y!==void 0&&Number.isFinite(y)&&y>=0?Math.floor(y):void 0}else if(C==="passValues"||C==="failValues"||C==="stepIds"){let K=R.value.split(",").map(y=>y.trim()).filter(Boolean);U[C]=K.length>0?K:void 0}else U[C]=R.value.trim()||void 0;$[T]=U}m(S,$)})}}))},r=(c,d,g,m,h,L)=>{if(h.readOnly){d&&(d.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(m||"继承默认模型")}</div>`);return}c&&Bn(c,h.boardState,{adapterName:g||"auto",model:m||""},{onSelectTier:R=>L(R),onOpenTierConfig:h.onOpenUserTierConfig}),d&&t.push(Ft(d,{transport:h.transport,boardState:h.boardState,adapterName:g||h.boardState?.config?.defaultAdapter||"antigravity",value:m||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:R=>L(R||void 0)}))},i=(c,d,g,m)=>{e.querySelector(`#${c}KnowEnabled`)?.addEventListener("change",L=>{let R=L.target.checked;m.onMutate(T=>{g(T,R?{...d(T)||{},enabled:!0}:void 0)})});let h=(L,R)=>{let T=e.querySelector(`#${c}${L}`);T&&(T.onchange=()=>m.onMutate(C=>{let S={...d(C)||{},enabled:!0};R(S,T.value),g(C,S)}))};h("KnowMode",(L,R)=>{L.mode=R||void 0}),h("KnowScope",(L,R)=>{L.scope=R||void 0}),h("KnowSource",(L,R)=>{L.sourceKind=R||void 0}),h("KnowCategory",(L,R)=>{L.category=R.trim()||void 0}),h("KnowMaxItems",(L,R)=>{let T=Number(R);L.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),h("KnowMaxBytes",(L,R)=>{let T=Number(R);L.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),h("KnowQuery",(L,R)=>{L.query=R.trim()||void 0})},o=c=>{let{def:d,readOnly:g,skills:m,schema:h}=c,L=g?" disabled":"",R=d.defaults||{},T=R.knowledge||{},C=d.contextPrefix||{},S=d.budgets||{},$=(d.kind||"").toLowerCase()==="subflow",U=Object.entries(d.inputs||{}),K=d.exits||[],y=h?.availableAdapters?.length?h.availableAdapters:(c.boardState?.adapters||[]).map(k=>k.name),B=h?.verifyPresets?.length?h.verifyPresets:c.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],E=(d.steps||[]).some(k=>Jt(k.kind)==="verify"&&(k.verifyMode==="Command"||(k.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${d.steps?.length||0} 步骤</span></div><div class="action-bar">${g?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(g?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(E?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+ct("名称","wfMetaName",d.name||"",g)+`<div class="wf-insp-row">${ct("流程 ID","wfMetaId",d.id||"",g,{cls:"mono"})}${st("类型","wfMetaKind",nt([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(d.kind||"workflow").toLowerCase()),g)}</div><div class="wf-insp-row">${st("入口步骤","wfMetaEntry",nt((d.steps||[]).map(k=>[k.id,k.id]),d.entry||""),g)}${ct("最大步数","wfMetaMaxSteps",d.maxTotalSteps??50,g,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${L}>${s(d.description||"")}</textarea></label></div>`+($?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${ct("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",S.maxTotalTokens??"",g,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${ct("最大估算成本 USD","wfBudgetCost",S.maxEstimatedCostUsd??"",g,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+st("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",gn(d,S.onBudgetExceeded),g)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${L}>${s((C.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${ct("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",C.maxBytes??"",g,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${C.includeMissingHint?" checked":""}${L}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${st("默认 Adapter","wfDefAdapter",nt([["","自动"],...y.map(k=>[k,k])],R.adapter||""),g)}${st("VerifyPreset","wfDefVerifyPreset",nt([["","默认"],...B.map(k=>[k,k])],R.verifyPreset||""),g)}</div><div class="wf-insp-row">${st("Workspace","wfDefWorkspace",nt([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Bt(R.workspace)),g)}${st("Session","wfDefSession",nt([["","未指定"],["reuse","reuse"],["fresh","fresh"]],Bt(R.session)),g)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${zi(R.skills||[],m,g,"defaults")}</div>`+Ki(T,g,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(U.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':U.map(([k,F])=>`<div class="wf-kv-card" data-input-name="${s(k)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(k)}" value="${s(k)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${L}/><select data-in-field="type"${L}>${nt([["string","string"],["boolean","boolean"],["number","number"]],F.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${F.required?" checked":""}${L}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(k)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(F.default??"")}" placeholder="默认值"${L}/><input type="text" data-in-field="description" value="${s(F.description||"")}" placeholder="说明"${L}/></div></div>`).join(""))+"</div></div>"+($?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${K.map(k=>`<span class="wf-skill-tag mono">${s(k)}${g?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(k)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>c.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),R.adapter||"",R.model||"",c,k=>{c.onMutate(F=>{F.defaults={...F.defaults||{},model:k}})}),g)return;let D=(k,F)=>{let I=e.querySelector(`#${k}`);I&&(I.onchange=()=>c.onMutate(q=>F(q,I.value)))},_=k=>{k.budgets&&k.budgets.maxTotalTokens==null&&k.budgets.maxEstimatedCostUsd==null&&!k.budgets.onBudgetExceeded&&(k.budgets=void 0)},J=k=>{k.contextPrefix&&(!k.contextPrefix.files||k.contextPrefix.files.length===0)&&k.contextPrefix.maxBytes==null&&!k.contextPrefix.includeMissingHint&&(k.contextPrefix=void 0)};D("wfMetaName",(k,F)=>{k.name=F.trim()}),D("wfMetaId",(k,F)=>{F.trim()&&(k.id=F.trim())}),D("wfMetaKind",(k,F)=>{k.kind=F,F==="subflow"&&((!k.exits||k.exits.length===0)&&(k.exits=["done"]),k.budgets=void 0)}),D("wfMetaEntry",(k,F)=>{k.entry=F}),D("wfMetaMaxSteps",(k,F)=>{let I=Number(F);k.maxTotalSteps=Number.isFinite(I)&&I>0?I:50}),D("wfMetaDesc",(k,F)=>{k.description=F.trim()}),D("wfBudgetTokens",(k,F)=>{k.budgets={...k.budgets||{},maxTotalTokens:Vi(F)??null},_(k)}),D("wfBudgetCost",(k,F)=>{k.budgets={...k.budgets||{},maxEstimatedCostUsd:Vi(F)??null},_(k)}),D("wfBudgetExceeded",(k,F)=>{k.budgets={...k.budgets||{},onBudgetExceeded:F.trim()||void 0},_(k)}),D("wfCtxPrefixFiles",(k,F)=>{let I=F.split(/[\n,]/).map(q=>q.trim()).filter(Boolean).slice(0,5);k.contextPrefix={...k.contextPrefix||{},files:I},J(k)}),D("wfCtxPrefixMaxBytes",(k,F)=>{let I=F.trim()===""?void 0:Number(F);k.contextPrefix={...k.contextPrefix||{},maxBytes:I!==void 0&&Number.isFinite(I)?Math.floor(I):void 0},J(k)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",k=>{let F=k.target.checked;c.onMutate(I=>{I.contextPrefix={...I.contextPrefix||{},includeMissingHint:F||void 0},J(I)})}),D("wfDefAdapter",(k,F)=>{k.defaults={...k.defaults||{},adapter:F||void 0}}),D("wfDefVerifyPreset",(k,F)=>{k.defaults={...k.defaults||{},verifyPreset:F||void 0}}),D("wfDefWorkspace",(k,F)=>{k.defaults={...k.defaults||{},workspace:F||void 0}}),D("wfDefSession",(k,F)=>{k.defaults={...k.defaults||{},session:F||void 0}}),i("wfDef",k=>k.defaults?.knowledge,(k,F)=>{k.defaults={...k.defaults||{},knowledge:F}},c);let X=k=>{let F=k.trim();F&&c.onMutate(I=>{let q=[...I.defaults?.skills||[]];!q.includes(F)&&q.length<8&&q.push(F),I.defaults={...I.defaults||{},skills:q}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",k=>{X(k.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let k=e.querySelector('[data-add-custom-skill-input="defaults"]');k?.value.trim()&&X(k.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(k=>{k.onclick=()=>c.onMutate(F=>{F.defaults={...F.defaults||{},skills:(F.defaults?.skills||[]).filter(I=>I!==k.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{c.onMutate(k=>{k.inputs=k.inputs||{};let F=Object.keys(k.inputs).length+1;for(;k.inputs[`param_${F}`];)F++;k.inputs[`param_${F}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(k=>{k.onclick=()=>c.onMutate(F=>{F.inputs&&delete F.inputs[k.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(k=>{let F=k.dataset.inputName,I=k.querySelector("[data-in-rename]");I&&(I.onchange=()=>{let q=I.value.trim();if(!q||q===F){I.value=F;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(q)){x("输入参数名仅支持字母、数字、下划线和短横线"),I.value=F;return}if(d.inputs&&d.inputs[q]!==void 0){x(`输入参数 '${q}' 已存在`),I.value=F;return}c.onMutate(P=>{if(!P.inputs||P.inputs[F]===void 0)return;let O={};for(let[l,u]of Object.entries(P.inputs))O[l===F?q:l]=u;P.inputs=O})}),k.querySelectorAll("[data-in-field]").forEach(q=>{q.onchange=()=>c.onMutate(P=>{P.inputs=P.inputs||{};let O={...P.inputs[F]||{type:"string"}},l=q.dataset.inField;l==="required"?O.required=q.checked:l==="default"?O.default=q.value===""?void 0:q.value:l==="type"?O.type=q.value:l==="description"&&(O.description=q.value.trim()||void 0),P.inputs[F]=O})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{c.onMutate(k=>{k.exits=[...k.exits||[]];let F=k.exits.length+1;for(;k.exits.includes(`exit_${F}`);)F++;k.exits.push(`exit_${F}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(k=>{k.onclick=()=>c.onMutate(F=>{F.exits=(F.exits||[]).filter(I=>I!==k.dataset.rmExit)})})},p=(c,d)=>{let{def:g,readOnly:m,skills:h,schema:L,subflows:R}=c,T=m?" disabled":"",C=Jt(d.kind),S=c.danglingByStep[d.id]||[],$=L?.availableAdapters?.length?L.availableAdapters:(c.boardState?.adapters||[]).map(l=>l.name),U=L?.verifyPresets?.length?L.verifyPresets:c.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=L?.checkPresets||[],y=Bt(d.verifyMode||d.mode||"test_queue")||"test_queue",B=Bt(d.deliverMode||d.mode||"auto")||"auto",E=Bt(d.publishMode||d.mode||"push_branch")||"push_branch",D=[...Object.keys(g.inputs||{}).map(l=>`{{inputs.${l}}}`),...(g.steps||[]).filter(l=>l.id!==d.id).slice(0,4).map(l=>`{{steps.${l.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],_=S.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${S.length} 条悬空出边</div>${S.map((l,u)=>`<div class="wf-dangling-row"><span><code>${s(l.edgeKind)}</code> 原→<code>${s(l.originalTarget)}</code></span><div class="action-bar">${!m&&l.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${u}">一键连向 ${s(l.suggestedTarget)}</button>`:""}${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${u}">忽略</button>`}</div></div>`).join("")}</div>`:"",J=C==="agent"||C==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${st("自动注入 Diff (includeDiff)","wfStepIncludeDiff",nt([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],Bt(d.includeDiff)),m)}${ct("Diff 上限字节","wfStepDiffMaxBytes",d.diffMaxBytes??"",m,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",X="";if(C==="agent"){let l=d.outputs||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${st("Adapter","wfStepAdapter",nt([["","继承"],...$.map(u=>[u,u])],d.adapter||""),m)}${st("Workspace","wfStepWorkspace",nt([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Bt(d.workspace)),m)}${st("Session","wfStepSession",nt([["","继承"],["reuse","reuse"],["fresh","fresh"]],Bt(d.session)),m)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${zi(d.skills||[],h,m,"step")}</div>`+Ki(d.knowledge,m,"wfStep")+J+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(m?"":`<div class="wf-var-chips">${D.map(u=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(u)}">${s(u)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${s(d.prompt||"")}</textarea><div class="wf-insp-row">${st("证据类型","wfStepEvidence",nt(["","none","plan","review","code","walkthrough","artifact"].map(u=>[u,u||"默认"]),Bt(d.evidenceKind)),m)}${st("治理桥接","wfStepBridge",nt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(u=>[u,u||"无"]),Bt(d.governanceBridge)),m)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(l.map((u,v)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${v}" value="${s(u.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${v}"${u.required!==!1?" checked":""}${T}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${v}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${st("匹配模式","wfExitMatch",nt([["all","all (全部满足)"],["any","any (任一满足)"]],(d.exitConditions?.match||"all").toLowerCase()),m)}${ct("最大拒退","wfExitMaxRej",d.exitConditions?.maxRejections??3,m,{type:"number",min:1,max:10})}</div>${Ja(d.exitConditions?.checks||[],m,"exit")}</div>`}else if(C==="parallel"){let l=d.parallelBranches||[],u=Bt(d.joinMode||"all")||"all";X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${l.length}/6)</span>${!m&&l.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${s(d.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+st("汇合策略 (joinMode)","wfParallelJoinMode",nt([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],u),m)+'<div class="wf-kv-list" style="margin-top:4px;">'+(l.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':l.map((v,A)=>`
              <details class="wf-parallel-branch-editor" ${A===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${s(v.id||`branch_${A+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(v.title||"")}</span>
                  ${v.model?`<span class="tag">${s(v.model)}</span>`:""}
                  ${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${A}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${A}" value="${s(v.id)}"${T}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${A}" value="${s(v.title||"")}" placeholder="独立评审 A"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${A}" value="${s(v.adapter||"")}" placeholder="继承或 {{inputs.*}}"${T}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${A}" value="${s(v.model||"")}" placeholder="pro / flash / {{inputs.*}}"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${A}" value="${s(v.when||"")}" placeholder="可选 inputs.* 表达式"${T}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${A}"${T}>${nt([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],Bt(v.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${A}" value="${s(v.diffMaxBytes!=null?String(v.diffMaxBytes):"")}" placeholder="16384"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${A}"${T}>${nt(["","none","plan","review","code","walkthrough","artifact"].map(W=>[W,W||"默认"]),Bt(v.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${A}"${T}>${nt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(W=>[W,W||"无"]),Bt(v.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${A}" value="${s((v.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${A}" value="${s((v.outputs||[]).map(W=>W.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${A}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${s(v.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${Ja(v.exitConditions?.checks||[],m,`pb_exit_${A}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(C==="approval")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${s(d.prompt||"")}</textarea></label>${ct("关联产物路径（逗号分隔）","wfStepArtifacts",(d.artifactPaths||[]).join(", "),m,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${d.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(C==="verify"){let l=d.checks?.length?d.checks:d.check?.checks||[],u=[["","— 选择预设 —"],...K.map(v=>[v.name,v.description?`${v.name} · ${v.description}`:v.name])];d.checkPreset&&!K.some(v=>v.name===d.checkPreset)&&u.push([d.checkPreset,d.checkPreset]),X='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+st("验证模式 (mode)","wfVerifyMode",nt([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],y),m)+(y==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(y==="test_queue"?`<div class="wf-insp-row">${st("VerifyPreset","wfStepVerifyPreset",nt([["","默认"],...U.map(v=>[v,v])],d.verifyPreset||""),m)}${ct("Filter","wfStepFilter",d.filter||"",m,{cls:"mono"})}</div>`:"")+(y==="check_preset"?st("CheckPreset","wfStepCheckPreset",nt(u,d.checkPreset||""),m):"")+(y==="check"?`${st("匹配模式","wfVerifyMatch",nt([["all","all"],["any","any"]],(d.match||d.check?.match||"all").toLowerCase()),m)}${Ja(l,m,"verify")}`:"")+(y==="command"?`${ct("命令 (command)","wfStepCommand",d.command||"",m,{cls:"mono"})}<div class="wf-insp-row">${ct("工作目录","wfStepWorkDir",d.workingDirectory||"",m,{cls:"mono"})}${ct("超时(秒)","wfStepTimeout",d.timeoutSeconds??300,m,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(C==="decision"){let l=d.branches||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${s(d.prompt||"")}</textarea></label>`+J+'<div class="wf-kv-list">'+(l.map((u,v)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${v}" value="${s(u.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${v}"${T}>${nt([["pass","pass"],["fail","fail"],["escalate","escalate"]],(u.role||"pass").toLowerCase())}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${v}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${v}"${T}>${gn(g,u.target,d.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${v}"${u.countsTowardLoop??u.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${v}"${u.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(C==="publish")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${st("发布模式","wfPublishMode",nt([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],E),m)}<div class="wf-insp-row">${ct("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${ct("远端分支","wfStepRemoteBranch",d.remoteBranch||"",m,{cls:"mono"})}</div></div>`;else if(C==="deliver")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${st("交付模式","wfDeliverMode",nt([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],B),m)}<div class="wf-insp-row">${ct("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"默认主干"})}${ct("Walkthrough","wfStepWalkthrough",d.walkthroughPath||"",m,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${d.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${s(d.summaryTemplate||"")}</textarea></label></div>`;else if(C==="subflow"){let l=[["","— 选择子流程 —"],...R.map(v=>[v.canonicalRef,`${v.name||v.bareId} (${v.canonicalRef})`])];d.uses&&!R.some(v=>v.canonicalRef===d.uses||v.bareId===d.uses)&&l.push([d.uses,d.uses]);let u=Object.entries(d.exits||{});X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${st("引用子流程 (uses)","wfStepUses",nt(l,d.uses||""),m)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${u.map(([v,A])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(v)}" value="${s(v)}" style="max-width:96px;"${T}/><select data-sf-exit="${s(v)}"${T}>${gn(g,A,d.id)}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(v)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let k=C!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${st("检查点 (checkpoint)","wfStepCheckpoint",nt([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],Bt(d.checkpoint)),m)}${ct("检查点标签","wfStepCheckpointLabel",d.checkpointLabel||"",m,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+ct("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",d.resourceLock||"",m,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",F="";if(C==="agent"||C==="parallel"?F=st("下一步 (next)","",gn(g,d.next,d.id),m,'data-edge-field="next"'):C==="approval"?F=`<div class="wf-insp-row">${st("批准 (onApprove)","",gn(g,d.onApprove,d.id),m,'data-edge-field="onApprove"')}${st("驳回 (onReject)","",gn(g,d.onReject,d.id),m,'data-edge-field="onReject"')}</div>`:C==="verify"||C==="publish"?F=`<div class="wf-insp-row">${st("通过 (onPass)","",gn(g,d.onPass,d.id),m,'data-edge-field="onPass"')}${st("失败 (onFail)","",gn(g,d.onFail,d.id),m,'data-edge-field="onFail"')}</div>`:C==="deliver"&&(F=st("合入失败 (onMergeFail)","",gn(g,d.onMergeFail,d.id),m,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(d.title||d.id)}</strong><span class="tag">${s(C)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${m?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${_}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${ct("步骤 ID（级联重命名）","wfStepId",d.id,m,{cls:"mono"})}${st("类型","wfStepKind",nt(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(l=>[l,l]),C),m)}</div><div class="wf-insp-row">${ct("显示标题","wfStepTitle",d.title||"",m,{ph:"步骤标题"})}${ct("条件跳过 (when)","wfStepWhen",d.when||"",m,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+X+k+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${F}<div class="wf-insp-row" style="margin-top:4px;">${ct("最大循环","wfStepMaxIter",d.maxIterations??"",m,{type:"number",min:1,max:50,ph:"无限制"})}${st("超限逃逸","",gn(g,d.onMaxIterations,d.id),m,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>c.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>c.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(l=>{l.onclick=()=>{let u=S[Number(l.dataset.danglingConnect)];u?.suggestedTarget&&c.onResolveDangling(d.id,u,u.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(l=>{l.onclick=()=>c.onDismissDangling(d.id,Number(l.dataset.danglingDismiss))}),C==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),d.adapter||g.defaults?.adapter||"",d.model||"",c,l=>{c.onMutate(u=>{let v=u.steps.find(A=>A.id===d.id);v&&(v.model=l)})}),m)return;let I=l=>{c.onMutate(u=>{let v=u.steps.find(A=>A.id===d.id);v&&l(v)})},q=e.querySelector("#wfStepId");q&&(q.onchange=()=>{let l=q.value.trim();if(!(!l||l===d.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(l)){x("步骤 ID 仅支持字母、数字、下划线和短横线"),q.value=d.id;return}if(g.steps.some(u=>u.id===l)){x(`步骤 ID '${l}' 已存在`),q.value=d.id;return}c.onMutate(u=>{let v=ji(u,d.id,l);u.entry=v.entry,u.budgets=v.budgets,u.steps=v.steps}),c.onSelectSteps([l])}});let P=(l,u)=>{let v=e.querySelector(`#${l}`);v&&(v.onchange=()=>I(A=>u(A,v.value)))};P("wfStepKind",(l,u)=>{l.kind=u,l.mode=void 0,l.verifyMode=void 0,l.deliverMode=void 0,l.publishMode=void 0,u==="verify"?l.mode="test_queue":u==="deliver"?l.mode="auto":u==="publish"?l.mode="push_branch":u==="parallel"&&(l.joinMode=l.joinMode||"all",(!l.parallelBranches||l.parallelBranches.length===0)&&(l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),P("wfStepTitle",(l,u)=>{l.title=u.trim()||void 0}),P("wfStepWhen",(l,u)=>{l.when=u.trim()||void 0}),P("wfStepAdapter",(l,u)=>{l.adapter=u||void 0}),P("wfStepWorkspace",(l,u)=>{l.workspace=u||void 0}),P("wfStepSession",(l,u)=>{l.session=u||void 0}),P("wfStepPrompt",(l,u)=>{l.prompt=u||void 0}),P("wfStepEvidence",(l,u)=>{l.evidenceKind=u||void 0}),P("wfStepBridge",(l,u)=>{l.governanceBridge=u||void 0}),P("wfStepCheckpoint",(l,u)=>{l.checkpoint=u||void 0}),P("wfStepCheckpointLabel",(l,u)=>{l.checkpointLabel=u.trim()||void 0}),P("wfStepIncludeDiff",(l,u)=>{l.includeDiff=u||void 0}),P("wfStepDiffMaxBytes",(l,u)=>{let v=u.trim()===""?void 0:Number(u);l.diffMaxBytes=v!==void 0&&Number.isFinite(v)&&v>=1024?Math.floor(v):void 0}),P("wfStepResourceLock",(l,u)=>{l.resourceLock=u.trim()||void 0}),P("wfParallelJoinMode",(l,u)=>{l.joinMode=u||"all"}),P("wfStepArtifacts",(l,u)=>{l.artifactPaths=u.split(",").map(v=>v.trim()).filter(Boolean)}),P("wfVerifyMode",(l,u)=>{l.mode=u,l.verifyMode=void 0}),P("wfStepVerifyPreset",(l,u)=>{l.verifyPreset=u||void 0}),P("wfStepFilter",(l,u)=>{l.filter=u.trim()||void 0}),P("wfStepCheckPreset",(l,u)=>{l.checkPreset=u||void 0}),P("wfVerifyMatch",(l,u)=>{l.match=u}),P("wfStepCommand",(l,u)=>{l.command=u.trim()||void 0}),P("wfStepWorkDir",(l,u)=>{l.workingDirectory=u.trim()||void 0}),P("wfStepTimeout",(l,u)=>{l.timeoutSeconds=Number(u)||void 0}),P("wfPublishMode",(l,u)=>{l.mode=u,l.publishMode=void 0}),P("wfDeliverMode",(l,u)=>{l.mode=u,l.deliverMode=void 0}),P("wfStepTargetBranch",(l,u)=>{l.targetBranch=u.trim()||void 0}),P("wfStepRemoteBranch",(l,u)=>{l.remoteBranch=u.trim()||void 0}),P("wfStepWalkthrough",(l,u)=>{l.walkthroughPath=u.trim()||void 0}),P("wfStepSummaryTpl",(l,u)=>{l.summaryTemplate=u||void 0}),P("wfStepUses",(l,u)=>{l.uses=u||void 0}),P("wfStepMaxIter",(l,u)=>{let v=Number(u);l.maxIterations=Number.isFinite(v)&&v>=1?v:void 0}),P("wfExitMatch",(l,u)=>{l.exitConditions={...l.exitConditions||{},match:u}}),P("wfExitMaxRej",(l,u)=>{l.exitConditions={...l.exitConditions||{},maxRejections:Number(u)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",l=>I(u=>{u.requireNoteOnReject=l.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",l=>I(u=>{u.pushBranch=l.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(l=>{l.onclick=()=>{let u=e.querySelector("#wfStepPrompt"),v=l.dataset.insertVar||"";if(!u||!v)return;let A=u.selectionStart??u.value.length,W=u.selectionEnd??u.value.length;u.value=u.value.slice(0,A)+v+u.value.slice(W),u.focus(),u.setSelectionRange(A+v.length,A+v.length),I(b=>{b.prompt=u.value})}});let O=l=>{let u=l.trim();u&&I(v=>{let A=[...v.skills||[]];!A.includes(u)&&A.length<8&&A.push(u),v.skills=A})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",l=>{O(l.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let l=e.querySelector('[data-add-custom-skill-input="step"]');l?.value.trim()&&O(l.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(l=>{l.onclick=()=>I(u=>{u.skills=(u.skills||[]).filter(v=>v!==l.dataset.rmSkill)})}),C==="agent"&&i("wfStep",l=>l.steps.find(u=>u.id===d.id)?.knowledge,(l,u)=>{let v=l.steps.find(A=>A.id===d.id);v&&(v.knowledge=u)},c),C==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>I(l=>{let u=[...l.parallelBranches||[]];if(u.length>=6)return;let v=u.length+1;for(;u.some(A=>A.id===`branch_${v}`);)v++;u.push({id:`branch_${v}`,title:`并行分支 ${v}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),l.parallelBranches=u})),e.querySelectorAll("[data-pb-rm]").forEach(l=>{l.onclick=u=>{u.preventDefault(),u.stopPropagation();let v=Number(l.dataset.pbRm);I(A=>{A.parallelBranches=(A.parallelBranches||[]).filter((W,b)=>b!==v)})}}),e.querySelectorAll("[data-pb-field]").forEach(l=>{l.onchange=()=>{let u=Number(l.dataset.pbIdx),v=l.dataset.pbField,A=l.value;I(W=>{let b=[...W.parallelBranches||[]],H=b[u];if(H){if(v==="id"){let M=A.trim();if(!M||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(M)){x("分支 ID 仅支持字母、数字、下划线和短横线"),l.value=H.id;return}if(b.some((Y,te)=>te!==u&&Y.id===M)){x(`并行分支 ID '${M}' 已存在`),l.value=H.id;return}H.id=M}else if(v==="diffMaxBytes"){let M=A.trim()===""?void 0:Number(A);H.diffMaxBytes=M!==void 0&&Number.isFinite(M)&&M>=1024?Math.floor(M):void 0}else v==="skills"?H.skills=A.split(",").map(M=>M.trim()).filter(Boolean).slice(0,8):v==="outputs"?H.outputs=A.split(",").map(M=>M.trim()).filter(Boolean).map(M=>({path:M,required:!0})):v==="prompt"?H.prompt=A||void 0:H[v]=A.trim()||void 0;W.parallelBranches=b}})}}),(d.parallelBranches||[]).forEach((l,u)=>{a(e,`pb_exit_${u}`,v=>v.steps.find(A=>A.id===d.id)?.parallelBranches?.[u]?.exitConditions?.checks||[],(v,A)=>{let W=v.steps.find(b=>b.id===d.id)?.parallelBranches?.[u];W&&(W.exitConditions=A.length>0?{...W.exitConditions||{},checks:A}:void 0)},c)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>I(l=>{l.outputs=[...l.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(l=>{l.onchange=()=>I(u=>{u.outputs?.[Number(l.dataset.outPath)]&&(u.outputs[Number(l.dataset.outPath)].path=l.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(l=>{l.onchange=()=>I(u=>{u.outputs?.[Number(l.dataset.outReq)]&&(u.outputs[Number(l.dataset.outReq)].required=l.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(l=>{l.onclick=()=>I(u=>{u.outputs=(u.outputs||[]).filter((v,A)=>A!==Number(l.dataset.outRm))})}),a(e,"exit",l=>l.steps.find(u=>u.id===d.id)?.exitConditions?.checks||[],(l,u)=>{let v=l.steps.find(A=>A.id===d.id);v&&(v.exitConditions=u.length>0?{...v.exitConditions||{},checks:u}:void 0)},c),a(e,"verify",l=>{let u=l.steps.find(v=>v.id===d.id);return u?.checks?.length?u.checks:u?.check?.checks||[]},(l,u)=>{let v=l.steps.find(A=>A.id===d.id);v&&(v.checks=u,v.check=void 0)},c),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>I(l=>{l.branches=[...l.branches||[],{name:`branch_${(l.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(l=>{l.onclick=()=>I(u=>{u.branches=(u.branches||[]).filter((v,A)=>A!==Number(l.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(l=>{l.onchange=()=>I(u=>{let v=u.branches?.[Number(l.dataset.brIdx)];if(!v)return;let A=l.dataset.brField;A==="countsTowardLoop"?v.countsTowardLoop=l.checked:A==="startsNewRound"?v.startsNewRound=l.checked||void 0:A==="name"?v.name=l.value.trim():A==="role"?v.role=l.value:A==="target"&&(v.target=l.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>I(l=>{l.exits={...l.exits||{}};let u=Object.keys(l.exits).length+1,v=u===1?"done":`exit_${u}`;for(;l.exits[v]!==void 0;)u++,v=`exit_${u}`;l.exits[v]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(l=>{l.onchange=()=>{let u=l.dataset.sfExitRename,v=l.value.trim();if(!v||v===u){l.value=u;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(v)){x("出口名仅支持字母、数字、下划线和短横线"),l.value=u;return}if(d.exits&&d.exits[v]!==void 0){x(`出口 '${v}' 已存在`),l.value=u;return}I(A=>{if(!A.exits||A.exits[u]===void 0)return;let W={};for(let[b,H]of Object.entries(A.exits))W[b===u?v:b]=H;A.exits=W})}}),e.querySelectorAll("[data-sf-exit]").forEach(l=>{l.onchange=()=>I(u=>{u.exits={...u.exits||{},[l.dataset.sfExit]:l.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(l=>{l.onclick=()=>I(u=>{u.exits&&delete u.exits[l.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(l=>{l.onchange=()=>I(u=>{u[l.dataset.edgeField]=l.value||void 0})})},f=c=>{let{def:d,selectedStepIds:g,readOnly:m,skills:h}=c,L=new Set(g),R=(d.steps||[]).filter(C=>L.has(C.id)),T=R.filter(C=>Jt(C.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${R.length} 个节点</strong>${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${R.map(C=>`<span class="tag mono">${s(C.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${R.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${m?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!m&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${h.map(C=>`<option value="${s(C.canonicalRef)}">[${s(C.layer)}] ${s(C.name||C.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>c.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>c.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>c.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(C=>{C.onclick=()=>{let S=C.dataset.batchTier||void 0;c.onMutate($=>{for(let U of $.steps)L.has(U.id)&&Jt(U.kind)==="agent"&&(U.model=S)}),x(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",C=>{let S=C.target.value;S&&(c.onMutate($=>{for(let U of $.steps)if(L.has(U.id)&&Jt(U.kind)==="agent"){let K=[...U.skills||[]];!K.includes(S)&&K.length<8&&K.push(S),U.skills=K}}),x(`已向 ${T} 个节点追加 Skill`))})};return{render(c){if(n(),c.selectedStepIds.length>1)f(c);else if(c.selectedStepIds.length===1){let d=(c.def.steps||[]).find(g=>g.id===c.selectedStepIds[0]);d?p(c,d):o(c)}else o(c)},destroy(){n()}}}var Wl=50;function us(e){return JSON.parse(JSON.stringify(e))}function Fl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Qi(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Yi(e,t={}){let n=null,a=null,r=[],i=!1,o=[],p=null,f=!1,c="",d="",g="",m=!0,h=null,L="Global",R=!1,T="",C=null,S=null,$=null,U="",K="global",y=!1,B=!1,E=!1,D=!1,_=!1,J=!1,X="",k=null,F=[],I=!1,q=!1,P="canvas",O="author",l="TD",u="pan",v=null,A=[],W=null,b={},H=[],M=[],Y=!1,te=!1,N=null,Z=null,ae,V=0,le=null,we=null,fe=()=>!!(n&&n.querySelector(".wf-studio")),ne=()=>{window.clearTimeout(ae),ae=void 0,V++},ue=G=>G?JSON.stringify({repoId:G.activeRepositoryId||"",defaultAdapter:G.config?.defaultAdapter||"",defaultModel:G.config?.defaultModel||"",verifyPresets:G.config?.verifyPresets||[],tiers:G.userConfig?.modelTiers||null,adapters:(G.adapters||[]).map(se=>`${se.name}:${se.isAvailable}:${se.statusSummary||""}`)}):"",z=()=>{$&&(H.push({def:us($),selectedStepIds:[...A],danglingByStep:us(b)}),H.length>Wl&&H.shift(),M=[])},re=async(G=!1)=>{if(!$)return!1;window.clearTimeout(ae),ae=void 0;let se=async()=>{if(!$)return!1;let ee=++V;try{let Q=await e.serializeWorkflow({definition:$,workflowId:$.id||"custom-flow",scope:K});return ee!==V?!1:(U=Q.yamlContent||U,D=!1,k=Q.preview||null,F=Q.diagnostics||[],I=!!Q.hasCommandVerify,q=!!Q.sessionLocalCompatible,Ge(),en(),!0)}catch(Q){return ee!==V||(F=[{code:"SERIALIZE_ERROR",message:Q.message}],ft()),!1}};return G?await se():(ae=window.setTimeout(()=>{se()},220),!0)},ie=async()=>{let G=++V;try{let se=await e.parseWorkflow({yamlContent:U,workflowId:$?.id||void 0,scope:K});return G!==V?!1:(se.definition&&($=se.definition),y=!!se.hasComments,k=se.preview||null,F=se.diagnostics||[],I=!!se.hasCommandVerify,q=!!se.sessionLocalCompatible,Ge(),ut(),se.valid)}catch(se){return F=[{code:"PARSE_ERROR",message:se.message}],ft(),!1}},ce=async(G,se,ee={})=>{if(!$)return!1;if(R)return x("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(y&&!B&&!ee.skipCommentPrompt){if(!await Je(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;B=!0}return z(),G($),ee.nextSelection&&(A=ee.nextSelection),ee.nextDangling&&(b=ee.nextDangling),E=!0,D=!0,rt(),ut(),re(!1),!0},pe=G=>{if(!$||R)return;let se=G==="undo"?H:M,ee=G==="undo"?M:H,Q=se.pop();Q&&(ee.push({def:us($),selectedStepIds:[...A],danglingByStep:us(b)}),$=Q.def,A=Q.selectedStepIds,b=Q.danglingByStep,W=null,E=!0,D=!0,rt(),ut(),re(!1))},Se=async()=>{if(!f){f=!0;try{let[G,se]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);G?.skills&&(o=G.skills),se&&(p=se),fe()&&$t()}catch{}}},Te=async G=>{try{let se=await e.listWorkflows({includeShadowed:!0});if(r=se.workflows||[],i=!!se.hasRepoLibrary,!i&&K==="repo"&&(K="global"),h&&!_){let Q=r.find(ve=>ve.canonicalRef===h);Q&&T&&Q.sourceSha256&&Q.sourceSha256!==T&&Q.sourceSha256!==S&&(C=Q.sourceSha256)}fe()&&(je(),Xe());let ee=G||($?null:h||r[0]?.canonicalRef||null);ee&&ee!==h?await Ee(ee,!0):ee&&!$&&await Ee(ee,!0)}catch(se){if(fe()){let ee=n.querySelector("#wfStudioList");ee&&(ee.innerHTML=`<div class="banner banner-err">${s(se.message)}</div>`)}}},Ee=async(G,se=!1)=>{if(!(!se&&E&&!await Je("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){ne();try{let ee=await e.getWorkflow(G);h=ee.canonicalRef,L=ee.layer,R=!!ee.isReadOnly,T=ee.sourceSha256||"",C=null,S=null,U=ee.yamlContent||"",$=ee.definition?us(ee.definition):null,y=!!ee.hasComments,B=!1,K=ee.layer==="Repo"&&i?"repo":"global",E=!1,D=!1,_=!1,J=!1,k=ee.preview||null,F=ee.diagnostics||[],I=!!ee.hasCommandVerify,q=typeof ee.sessionLocalCompatible=="boolean"?ee.sessionLocalCompatible:!!(ee.valid&&!ee.hasCommandVerify),A=[],W=null,b={},H=[],M=[],v=null,Y=!1,te=!1,$||(P="yaml"),t.onSelectedRefChange?.(h),fe()&&ke(!0)}catch(ee){x(`加载工作流失败：${ee.message}`)}}},he=async G=>{if(E&&!await Je("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;ne();let se=Fl(G);h=null,L=i?"Repo":"Global",R=!1,T="",C=null,S=null,$=se,K=i?"repo":"global",y=!1,B=!1,E=!0,D=!0,_=!0,J=!1,A=[],W=null,b={},H=[],M=[],v=null,P="canvas",O="author",Y=!1,t.onSelectedRefChange?.(null),fe()&&ke(!0),await re(!0)},He=async()=>{if(!$)return!1;ne();let G=($.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),se=G.endsWith("-custom")?`${G}-2`:`${G}-custom`;return $=us($),$.id=se,$.name=`${$.name||G} (自定义副本)`,h=null,R=!1,T="",C=null,K=i?"repo":"global",L=K==="repo"?"Repo":"Global",E=!0,D=!0,_=!0,O="author",H=[],M=[],t.onSelectedRefChange?.(null),fe()&&ke(!1),await re(!0),x(`已派生自定义副本 ${se}，可自由编辑并保存`),!0},Pe=()=>{if(!$||A.length===0){x("请先在画布中选中至少 1 个节点");return}let G=Ya($,A,h||$.id||"draft");G&&(qi(G),x(`已复制 ${G.steps.length} 个节点（可跨工作流粘贴）`),at())},Ke=async(G=!1)=>{let se=ga();if(!se){x("剪贴板为空，请先在任意工作流中复制节点");return}if($||await he("workflow"),!$)return;if(R){if(!await Je(`当前打开的是只读内置模板 (${h||$.id})。
是否一键派生自定义副本并将剪贴板中的 ${se.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await He()}let ee=G&&A.length===1?A[0]:null,Q=Ui($,se,{anchorStepId:ee}),ve={...b};for(let[Be,qe]of Object.entries(Q.danglingByStep))ve[Be]=[...ve[Be]||[],...qe];await ce(Be=>{Be.entry=Q.nextDef.entry,Be.inputs=Q.nextDef.inputs,Be.steps=Q.nextDef.steps},"智能粘贴节点",{nextSelection:Q.pastedStepIds,nextDangling:ve})&&(P="canvas",O="author",ke(!1),window.requestAnimationFrame(()=>N?.centerOnNodes(Q.pastedStepIds)),x(Q.summary))},ot=async()=>{if(!$||R)return;if(W){let se=W;await ce(ee=>{let Q=ee.steps.find(ve=>ve.id===se.from);Q&&(se.kind==="next"&&Q.next===se.to?Q.next=void 0:se.kind==="onApprove"&&Q.onApprove===se.to?Q.onApprove=void 0:se.kind==="onReject"&&Q.onReject===se.to?Q.onReject=void 0:se.kind==="onPass"&&Q.onPass===se.to?Q.onPass=void 0:se.kind==="onFail"&&Q.onFail===se.to?Q.onFail=void 0:se.kind==="onMergeFail"&&Q.onMergeFail===se.to?Q.onMergeFail=void 0:se.kind==="decisionBranch"&&Q.branches?Q.branches=Q.branches.filter(ve=>!(ve.target===se.to&&(!se.branchName||ve.name===se.branchName))):se.kind==="subflowExit"&&Q.exits&&se.exitName&&delete Q.exits[se.exitName])},"删除连线"),W=null;return}if(A.length===0)return;let G=new Set(A);await ce(se=>{se.steps=se.steps.filter(ee=>!G.has(ee.id));for(let ee of se.steps)if(ee.next&&G.has(ee.next)&&(ee.next=void 0),ee.onApprove&&G.has(ee.onApprove)&&(ee.onApprove=void 0),ee.onReject&&G.has(ee.onReject)&&(ee.onReject=void 0),ee.onPass&&G.has(ee.onPass)&&(ee.onPass=void 0),ee.onFail&&G.has(ee.onFail)&&(ee.onFail=void 0),ee.onMergeFail&&G.has(ee.onMergeFail)&&(ee.onMergeFail=void 0),ee.onMaxIterations&&G.has(ee.onMaxIterations)&&(ee.onMaxIterations=void 0),ee.branches&&(ee.branches=ee.branches.map(Q=>G.has(Q.target)?{...Q,target:""}:Q)),ee.exits)for(let Q of Object.keys(ee.exits))G.has(ee.exits[Q])&&delete ee.exits[Q];G.has(se.entry)&&(se.entry=se.steps[0]?.id||""),se.budgets?.onBudgetExceeded&&G.has(se.budgets.onBudgetExceeded)&&(se.budgets={...se.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let se of G)delete b[se]},Re=async G=>{if($||await he("workflow"),!$)return;if(R){if(!await Je("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await He()}let se=new Set($.steps.map(Qe=>Qe.id)),ee=1,Q=`${G}_${ee}`;for(;se.has(Q);)ee++,Q=`${G}_${ee}`;let Ce={id:Q,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[G]||G,kind:G};G==="agent"?(Ce.workspace="isolated",Ce.session="fresh",Ce.prompt="请完成本步骤任务并汇报结果。"):G==="parallel"?(Ce.joinMode="all",Ce.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):G==="verify"?(Ce.mode="test_queue",Ce.verifyPreset="default"):G==="publish"?Ce.mode="push_branch":G==="deliver"?Ce.mode="auto":G==="decision"?Ce.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:G==="subflow"&&(Ce.uses=r.find(Qe=>Qe.kind==="Subflow")?.canonicalRef||"",Ce.exits={done:""});let Be=A.length===1?A[0]:null;await ce(Qe=>{if(Qe.steps.push(Ce),Qe.entry||(Qe.entry=Q),Be){let $e=Qe.steps.find(_e=>_e.id===Be);if($e){let _e=Jt($e.kind);(_e==="agent"||_e==="parallel")&&!$e.next?$e.next=Q:_e==="approval"&&!$e.onApprove?$e.onApprove=Q:(_e==="verify"||_e==="publish")&&!$e.onPass&&($e.onPass=Q)}}},`添加节点 ${Q}`,{nextSelection:[Q]})&&(P="canvas",O="author",ke(!1),window.requestAnimationFrame(()=>N?.centerOnNodes([Q])))},Nt=async()=>{if(!$||A.length===0)return;let G=`${($.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,se=_i($,A,G,`${$.name||"子流程"} · 提取`);se&&(E&&!await Je("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(h=null,R=!1,T="",C=null,$=se,K=i?"repo":"global",L=K==="repo"?"Repo":"Global",ne(),E=!0,D=!0,_=!0,A=[],b={},H=[],M=[],P="canvas",O="author",t.onSelectedRefChange?.(null),ke(!0),await re(!0),x(`已从选中节点提取子流程 ${se.id}，请确认 exits 后保存`)))},We=async(G=!1)=>{if(P==="yaml")await ie();else if($){let Q=n?.querySelector("#wfStudioInspector"),ve=document.activeElement;if(Q&&ve&&Q.contains(ve)&&(ve.blur(),await Promise.resolve()),(D||!U.trim())&&!await re(!0)){x("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let se=($?.id||"").trim();if(!se){x("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(K==="repo"&&!i){x("当前无活跃仓库，请保存至全局库 (Global)"),K="global";return}if(I&&e.mode==="mcp"){x("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(I&&!J){x("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let ee=!G&&!_&&h===`${K}:${se}`&&T?T:void 0;try{let Q=await e.saveWorkflow({workflowId:se,yamlContent:U,scope:K,trustCommandVerify:e.mode==="web"&&I&&J,expectedSourceSha256:ee});Yn(),T=Q.sourceSha256||"",h=Q.canonicalRef,L=Q.layer,R=!1,E=!1,D=!1,_=!1,C=null,S=null,x(`已保存工作流：${Q.canonicalRef}`),t.onSelectedRefChange?.(h),await Te(Q.canonicalRef),await t.onLibraryChanged?.(),rt(),Xe()}catch(Q){let ve=Q;ve.status===409||ve.code==="WORKFLOW_CONFLICT"||ve.message.includes("WORKFLOW_CONFLICT")?(C=ve.actualSourceSha256||"updated",Xe(),x("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):x(`保存失败：${ve.message}`)}},Ue=async()=>{if(!h||R||_)return;let G=L==="Repo"?"repo":"global";if(await Je(`确定删除工作流 ${h} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){ne();try{await e.deleteWorkflow(h,G),Yn(),x(`已删除工作流：${h}`),h=null,$=null,E=!1,D=!1,await Te(),await t.onLibraryChanged?.()}catch(ee){x(`删除失败：${ee.message}`)}}},je=()=>{if(!n)return;let G=n.querySelector("#wfStudioList");if(!G)return;let se=c.trim().toLowerCase(),ee=r.filter(Q=>!m&&Q.shadowedBy||d&&Q.layer!==d||g&&Q.kind!==g?!1:se?`${Q.canonicalRef} ${Q.bareId} ${Q.name} ${Q.description}`.toLowerCase().includes(se):!0);if(ee.length===0){G.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}G.innerHTML=ee.map(Q=>`
        <button type="button" class="wf-lib-item ${h===Q.canonicalRef&&!_?"is-selected":""}" data-studio-ref="${s(Q.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(Q.name||Q.bareId)}</strong>
            ${Qi(Q.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(Q.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${Q.kind==="Subflow"?"子流程":"主流程"}</span>
            ${Q.isReadOnly?'<span class="tag">只读</span>':""}
            ${Q.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${Q.shadowedBy?`<span class="tag tag-warn">被 ${s(Q.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),G.querySelectorAll("[data-studio-ref]").forEach(Q=>{Q.onclick=()=>{let ve=Q.dataset.studioRef;ve&&Ee(ve)}})},at=()=>{if(!n)return;let G=n.querySelector("#wfClipboardTray");if(!G)return;let se=ga();if(!se){G.classList.add("hidden"),G.innerHTML="";return}let ee=A.length===1;G.classList.remove("hidden"),G.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${se.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(se.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${ee?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(A[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,G.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{Ke(!1)}),G.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{Ke(!0)}),G.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Ni()})},Xe=()=>{if(!n)return;let G=n.querySelector("#wfDiskConflictBanner");if(G){if(!C){G.classList.add("hidden"),G.innerHTML="";return}G.classList.remove("hidden"),G.innerHTML=`
      <span>⚠ 磁盘版本已更新${E?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${E?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,G.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{h&&Ee(h,!0)}),G.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{We(!0)}),G.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{S=C,C=null,Xe()})}},ft=()=>{if(!n)return;let G=n.querySelector("#wfStudioDiagBar");if(!G)return;if(F.length===0){G.classList.add("hidden"),G.innerHTML="";return}let se=F.filter(ee=>!ee.isWarning).length;G.classList.remove("hidden"),G.innerHTML=`
      <div class="wf-diag-chips">
        ${F.slice(0,6).map(ee=>`
          <button type="button" class="wf-diag-chip ${ee.isWarning?"is-warn":"is-err"}" data-diag-step="${s(ee.stepId||"")}" title="${s(ee.message)}">
            ${ee.isWarning?"⚠":"✕"} [${s(ee.code)}] ${ee.stepId?`${s(ee.stepId)}: `:""}${s(ee.message)}
          </button>
        `).join("")}
        ${F.length>6?`<span class="text-muted" style="font-size:11px;">+${F.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${se>0?`${se} 错误`:"仅警告"}</span>
    `,G.querySelectorAll("[data-diag-step]").forEach(ee=>{ee.onclick=()=>{let Q=ee.dataset.diagStep?.split("/")[0];!Q||!$||$.steps.some(ve=>ve.id===Q)&&(A=[Q],P="canvas",ke(!1),N?.centerOnNodes([Q]))}})},rt=()=>{if(!n)return;let G=n.querySelector("#wfStudioTitle"),se=n.querySelector("#wfStudioMeta");G&&(G.innerHTML=`
        <span>${s($?.name||$?.id||"未选择工作流")}</span>
        ${E?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Qi(L)}
        ${R?'<span class="tag">只读</span>':""}
      `),se&&(se.textContent=h||($?`${K}:${$.id} (草稿)`:""));let ee=n.querySelector("#wfUndoBtn"),Q=n.querySelector("#wfRedoBtn");ee&&(ee.disabled=R||H.length===0),Q&&(Q.disabled=R||M.length===0);let ve=n.querySelector("#wfSaveBtn"),Ce=n.querySelector("#wfForkBtn"),Be=n.querySelector("#wfDeleteBtn"),qe=n.querySelector("#wfRunLocalBtn"),Qe=n.querySelector("#wfSaveScopeSel");if(ve&&(ve.classList.toggle("hidden",R),ve.disabled=I&&e.mode==="mcp"),Ce&&Ce.classList.toggle("hidden",!R),Be&&Be.classList.toggle("hidden",R||_||!h),qe){let gt=!!(h&&!E&&q&&($?.kind||"workflow").toLowerCase()!=="subflow");qe.classList.toggle("hidden",!gt)}if(Qe){Qe.classList.toggle("hidden",R);let gt=Qe.querySelector('option[value="repo"]');gt&&(gt.disabled=!i),Qe.value=K}let $e=n.querySelector("#wfTrustBar");if($e){$e.classList.toggle("hidden",!I||R);let gt=$e.querySelector("#wfStudioTrustCommandVerify"),it=$e.querySelector("#wfStudioTrustHint");gt&&(gt.disabled=e.mode==="mcp",gt.checked=J),it&&(it.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(gt=>{gt.classList.toggle("active",gt.dataset.studioPane===P)}),n.querySelectorAll("[data-graph-mode]").forEach(gt=>{gt.classList.toggle("active",gt.dataset.graphMode===O)});let _e=n.querySelector("#wfDirToggleBtn");_e&&(_e.textContent=l==="TD"?"方向: 纵向":"方向: 横向");let pt=n.querySelector("#wfToolToggleBtn");pt&&(pt.textContent=u==="pan"?"抓手":"框选"),at()},Ge=()=>{if(!n)return;let G=n.querySelector("#wfStudioYamlEditor");G&&(G.readOnly=R,document.activeElement!==G&&(G.value=U));let se=n.querySelector("#wfStudioMermaidPre");se&&(se.textContent=k?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),ft(),rt()},$t=()=>{if(!Z||!$)return;let G=r.filter(se=>se.kind==="Subflow");Z.render({transport:e,boardState:a,def:$,selectedStepIds:A,readOnly:R,skills:o,schema:p,subflows:G,danglingByStep:b,onMutate:(se,ee)=>{ce(se,ee)},onSelectSteps:se=>{A=se,ut()},onResolveDangling:(se,ee,Q)=>{ce(ve=>{let Ce=ve.steps.find(Be=>Be.id===se);if(Ce)if(ee.edgeKind==="next")Ce.next=Q;else if(ee.edgeKind==="onApprove")Ce.onApprove=Q;else if(ee.edgeKind==="onReject")Ce.onReject=Q;else if(ee.edgeKind==="onPass")Ce.onPass=Q;else if(ee.edgeKind==="onFail")Ce.onFail=Q;else if(ee.edgeKind==="onMergeFail")Ce.onMergeFail=Q;else if(ee.edgeKind==="onMaxIterations")Ce.onMaxIterations=Q;else if(ee.edgeKind==="decisionBranch"&&Ce.branches){let Be=Ce.branches.find(qe=>qe.name===ee.branchName);Be&&(Be.target=Q)}else ee.edgeKind==="subflowExit"&&ee.exitName&&(Ce.exits={...Ce.exits||{},[ee.exitName]:Q})},"重连悬空边"),b[se]=(b[se]||[]).filter(ve=>ve!==ee),b[se].length===0&&delete b[se]},onDismissDangling:(se,ee)=>{b[se]=(b[se]||[]).filter((Q,ve)=>ve!==ee),b[se].length===0&&delete b[se],ut()},onCopySelection:Pe,onDeleteSelection:()=>{ot()},onSaveAsSubflow:()=>{Nt()},onForkWorkflow:()=>{He()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{te=!1,vt()}})},en=(G=!1)=>{if(n){if(N&&($||k)){let se=O==="flattened"&&k?Wn(k,$,F):$?Bo($,F,b):Wn(k,null,F);N.render(se,{direction:l,readOnly:R||O==="flattened",selectedStepIds:A,selectedEdgeId:W?.id||null,fitIfFirst:G})}at()}},ut=(G=!1)=>{n&&(en(G),$t())},vt=()=>{if(!n)return;let G=n.querySelector(".wf-studio");G&&(G.classList.toggle("is-lib-open",Y),G.classList.toggle("is-sheet-open",te))},ke=(G=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",P!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",P!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",P!=="mermaid"),je(),rt(),Xe(),Ge(),ut(G),vt())},me=()=>`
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
          <input id="wfStudioSearch" type="text" value="${s(c)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${d==="Repo"?"selected":""}>仓库 (Repo)</option>
              <option value="Global" ${d==="Global"?"selected":""}>全局 (Global)</option>
              <option value="Builtin" ${d==="Builtin"?"selected":""}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${g==="Workflow"?"selected":""}>主流程</option>
              <option value="Subflow" ${g==="Subflow"?"selected":""}>子流程</option>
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
  `,xe=G=>{let se=G.querySelector("#wfPaneCanvas"),ee=G.querySelector("#wfStudioInspector");N=ss(se,{mode:"studio",direction:l,readOnly:R,initialViewport:v,onSelectionChange:($e,_e)=>{A=$e,W=_e,$e.length>0&&G.clientWidth<720&&(te=!0,vt()),$t(),at()},onConnectPort:($e,_e,pt)=>{!$||R||O==="flattened"||(ce(gt=>{let it=gt.steps.find(St=>St.id===$e);if(it){if(_e==="next")it.next=pt;else if(_e==="onApprove")it.onApprove=pt;else if(_e==="onReject")it.onReject=pt;else if(_e==="onPass")it.onPass=pt;else if(_e==="onFail")it.onFail=pt;else if(_e==="onMergeFail")it.onMergeFail=pt;else if(_e==="decisionBranch"){it.branches=[...it.branches||[]];let St=it.branches.find(Vt=>!Vt.target);St?St.target=pt:it.branches.push({name:`to_${pt}`,target:pt,role:"pass"})}else if(_e==="subflowExit"){let St={...it.exits||{}},Vt=Object.entries(St).find(([,oe])=>!oe||!String(oe).trim()),Tn=Vt?Vt[0]:"done";St[Tn]=pt,it.exits=St}}},`连接 ${$e} → ${pt}`),b[$e]&&(b[$e]=b[$e].filter(gt=>gt.edgeKind!==_e),b[$e].length===0&&delete b[$e]))},onDeleteEdge:$e=>{W=$e,ot()},onNodeDoubleClick:$e=>{A=[$e],te=!0,vt(),$t()},onViewportChange:$e=>{v=$e}}),N.setInteractionTool(u),Z=Gi(ee);let Q=G.querySelector("#wfStudioSearch");Q.oninput=()=>{c=Q.value,je()};let ve=G.querySelector("#wfStudioLayerFilter");ve.onchange=()=>{d=ve.value,je()};let Ce=G.querySelector("#wfStudioKindFilter");Ce.onchange=()=>{g=Ce.value,je()};let Be=G.querySelector("#wfStudioIncludeShadowed");Be.onchange=()=>{m=Be.checked,je()},G.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{he("workflow")}),G.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{he("subflow")}),G.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Yn(),Te()}),G.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{Y=!Y,vt()}),G.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{Y=!1,vt()}),G.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{Y=!1,vt()}),G.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{te=!te,vt()}),G.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{We(!1)}),G.querySelector("#wfForkBtn")?.addEventListener("click",()=>{He()}),G.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ue()}),G.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{h&&t.onStartSessionLocal?.(h)}),G.querySelector("#wfSaveScopeSel")?.addEventListener("change",$e=>{K=$e.target.value==="repo"&&i?"repo":"global"}),G.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",$e=>{J=$e.target.checked}),G.querySelectorAll("[data-studio-pane]").forEach($e=>{$e.onclick=()=>{let _e=$e.dataset.studioPane;if(_e===P)return;let pt=P==="yaml";P=_e,ke(!1),pt&&E&&ie()}}),G.querySelectorAll("[data-graph-mode]").forEach($e=>{$e.onclick=()=>{let _e=$e.dataset.graphMode;_e!==O&&(O=_e,_e==="flattened"&&!k&&$?re(!0):(rt(),ut(!1)))}}),G.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{l=l==="TD"?"LR":"TD",rt(),ut(!1),window.requestAnimationFrame(()=>N?.fitToView())}),G.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{u=u==="pan"?"select":"pan",N?.setInteractionTool(u),rt()}),G.querySelector("#wfFitBtn")?.addEventListener("click",()=>N?.fitToView()),G.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>N?.zoomBy(1.18)),G.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>N?.zoomBy(1/1.18)),G.querySelector("#wfUndoBtn")?.addEventListener("click",()=>pe("undo")),G.querySelector("#wfRedoBtn")?.addEventListener("click",()=>pe("redo"));let qe=G.querySelector("#wfAddStepSel");qe.onchange=()=>{let $e=qe.value;qe.value="",$e&&Re($e)};let Qe=G.querySelector("#wfStudioYamlEditor");Qe.oninput=()=>{ne(),U=Qe.value,R||(E=!0,D=!1,rt())},G.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{ie().then($e=>{x($e?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),G.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{bt(U,"已复制工作流 YAML")}),G.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{k?.mermaid&&bt(k.mermaid,"已复制 Mermaid 源码")}),le=Wi(()=>{fe()&&at()}),we=$e=>{if(!fe()||gs()!==null)return;let _e=$e.target,pt=_e?.tagName;if(pt==="INPUT"||pt==="TEXTAREA"||pt==="SELECT"||!!_e?.isContentEditable){($e.ctrlKey||$e.metaKey)&&$e.key.toLowerCase()==="s"&&($e.preventDefault(),We(!1));return}let it=$e.ctrlKey||$e.metaKey,St=$e.key.toLowerCase();it&&St==="z"&&!$e.shiftKey?($e.preventDefault(),pe("undo")):it&&St==="z"&&$e.shiftKey||it&&St==="y"?($e.preventDefault(),pe("redo")):it&&St==="c"&&A.length>0?($e.preventDefault(),Pe()):it&&St==="v"&&ga()?($e.preventDefault(),Ke(!1)):it&&St==="s"?($e.preventDefault(),We(!1)):it&&St==="a"&&P==="canvas"&&$?($e.preventDefault(),A=($.steps||[]).map(Vt=>Vt.id),ut(!1)):($e.key==="Delete"||$e.key==="Backspace")&&P==="canvas"&&!R&&(A.length>0||W)?($e.preventDefault(),ot()):!it&&$e.key==="0"&&P==="canvas"?($e.preventDefault(),N?.fitToView()):$e.key==="Escape"&&(te?(te=!1,vt()):Y?(Y=!1,vt()):(A.length>0||W)&&(A=[],W=null,ut(!1)))},window.addEventListener("keydown",we)},Ne=()=>{ne(),N&&(v=N.getViewport(),N.destroy(),N=null),Z&&(Z.destroy(),Z=null),le&&(le(),le=null),we&&(window.removeEventListener("keydown",we),we=null),n=null};return{async mount(G,se,ee){Ne(),a=se,X=ue(se),n=G,G.className="wf-studio-host",G.innerHTML=me(),xe(G),Se(),$&&(!ee||ee===h)?(ke(!1),Te()):await Te(ee||h)},unmount:Ne,updateBoardState(G){if(a=G,!fe())return;let se=ue(G);if(se===X)return;X=se;let ee=n?.querySelector("#wfStudioInspector");ee&&document.activeElement&&ee.contains(document.activeElement)||$t()},async openRef(G){G&&G!==h&&await Ee(G)},async refreshCatalogOnly(){fe()&&await Te()},resetForRepositoryChange(){ne(),f=!1,o=[],p=null,X="",L==="Repo"&&(h=null,$=null,U="",E=!1,D=!1,_=!1,T="",C=null,S=null,A=[],W=null,b={}),fe()&&(Se(),Te())},getSelectedRef(){return h},hasUnsavedDraft(){return E}}}function Ji(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function qs(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Xi(e){bi();let t=null,n=null,a=null,r=null,i=Ji(),o=i.view||"board",p=i.ref||null,f=!1,c=!1,d=new Set,g=new Set,m=null,h=!0,L="24h",R=new Map,T=0,C=!1,S=!1,$=!0,U=!1,K,y="",B="",E="",D=null,_=!1,J=!1,X="",k="normal",F="",I=null,q=null,P=null,O=!1,l={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},u=document.getElementById("mainContent"),v=document.getElementById("systemAlertBar"),A=document.getElementById("hibernateBanner"),W=document.getElementById("batchActionBar"),b=document.getElementById("hibernateBtn"),H=document.getElementById("pauseDispatchBtn"),M=document.getElementById("hibernateReportBody"),Y=document.getElementById("closeHibernateReportBtn"),te=document.getElementById("repoPopover"),N=document.getElementById("followAgentPopover"),Z=document.getElementById("queuePopover"),ae=document.getElementById("resourcePopover"),V=document.getElementById("toolsMenuPopover"),le=document.getElementById("filterPopover"),we=document.getElementById("repoBadge"),fe=document.getElementById("followAgentBtn"),ne=document.querySelector(".view-switch"),ue=document.getElementById("queuePillBtn"),z=document.getElementById("resourcePillBtn"),re=document.getElementById("toolsMenuBtn"),ie=document.getElementById("moreFilterBtn"),ce=document.getElementById("refreshBtn"),pe=document.getElementById("createBtn"),Se=document.querySelector(".filterbar"),Te=document.getElementById("filterTimePreset"),Ee=document.getElementById("customTimeWrap"),he=document.getElementById("filterCustomFrom"),He=document.getElementById("filterCustomTo"),Pe=document.getElementById("filterTerminalOnly"),Ke=document.getElementById("filterTagSelect"),ot=document.getElementById("filterIncludeChildTags"),Re=document.getElementById("filterSearch"),Nt=document.getElementById("filterCountBadge"),We=document.getElementById("clearFilterBtn"),Ue=document.getElementById("activeFilterCount"),je=document.getElementById("archiveBoxBtn"),at=document.getElementById("sessionLocalBtn"),Xe=document.getElementById("sessionLocalBadge"),ft=()=>{ce.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,pe.innerHTML=`${ye("plus",13)}<span>新建</span>`,V.querySelectorAll("[data-menu-icon]").forEach(j=>{let de=j.dataset.menuIcon;if(de){let be=j.textContent||"";j.innerHTML=`${ye(de,14)}<span>${s(be)}</span>`}});let w={system:"monitor",light:"sun",dark:"moon"};V.querySelectorAll("[data-theme-pref]").forEach(j=>{let de=j.dataset.themePref,be=j.textContent||"";j.innerHTML=`${ye(w[de],12)}<span>${s(be)}</span>`})},rt=()=>{let w=yi(),j=Na();V.querySelectorAll("[data-theme-pref]").forEach(de=>{de.classList.toggle("active",de.dataset.themePref===w)}),re.title=`外观主题（${qa(w,j)}）、调度管理、仓库与维护`};ft(),rt(),ki(()=>{rt(),o==="timeline"&&t&&n&&oe(t)&&Wt()}),V.querySelectorAll("[data-theme-pref]").forEach(w=>{w.onclick=()=>{let j=w.dataset.themePref,de=wi(j);x(`已切换主题：${qa(j,de)}`)}}),Go();let Ge=w=>{for(let j of[te,N,Z,ae,V,le])j!==w&&j.classList.add("hidden")},$t=zo({onLocateTask:w=>{o!=="board"&&(o="board",qs("board"),Wt()),Ua(u,w)||Ie(!0,!0).then(()=>{Ua(u,w)})},onOpenTaskDetail:w=>{dn(w,!1)},onRollbackCheckpoint:w=>{Ro(w),dn(w,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),Ie(!0,!1)}});e.setLiveEventCallbacks?.({onConnectionState:w=>{$t.setConnectionState(w)},onConnectedMeta:w=>{typeof w.latestSeq=="number"&&$t.setRepoMeta({latestSeq:w.latestSeq})},onActivity:w=>{$t.handleActivity(w)},onResyncRequired:w=>{$t.handleResyncRequired(w),Ie(!0,!0)}});let en=()=>{vt(),Do(),Yn(),Q.reset(),qe.resetCaches(),c=!1,d.clear(),g.clear(),m=null,R.clear(),l.selectedTagId=null,l.search="",Ke.value="",Re.value="",n=null,a=null,y="",B="",E="",Qe.resetForRepositoryChange()},ut=ai(e,{onRepositoryChanged:async()=>{en(),await Ie(!1,!0)},onUserConfigUpdated:async()=>{await Ie(!1,!0)}}),vt=()=>{r=null,Ho(),Fe("detailDrawer")};Ye({id:"detailDrawer",onClose:vt,hasUnsavedChanges:Wo,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Ye({id:"attachModal",onClose:()=>Fe("attachModal"),hasUnsavedChanges:()=>{let w=document.getElementById("attachModal");if(!w||w.classList.contains("hidden"))return!1;let j=document.getElementById("inAttachSessionId").value.trim(),de=document.getElementById("inAttachTitle").value.trim(),be=document.getElementById("inAttachDesc").value.trim();return!!(j||de||be)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Ye({id:"perfPlanModal",onClose:()=>Fe("perfPlanModal")}),Ye({id:"fastForwardModal",onClose:()=>Fe("fastForwardModal")});let ke=()=>{ut.open(t,"user")},me=mi(e,async()=>{await Ie(!1,!0)},ke),xe=po(e,async w=>{w&&(g.clear(),m=null),await Ie(!1,!0)},ke),Ne=pi(e,async()=>{await Ie(!1,!0)}),G=Yo(e,async()=>{await Ie(!1,!0)},ke),se=Oo(e),ee=Qo(e),Q=fi(e,(w,j)=>{oe(t)&&me.openCreate(t,null,{title:w,description:j})}),ve=ri(e,{onOpenUpdateFeedSettings:()=>{ut.open(t,"user")},onReconnectingChange:(w,j)=>{J=w,X=j||"新版服务正在重启，预计 2~10 秒自动重连...";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);zt(de)},onStatusLoaded:w=>{let j=document.getElementById("menuUpdateMeta");if(j){let de=Mt(w.currentVersion);j.textContent=w.lastCheck?.hasUpdate?`${de} · 有新版`:de}},onUpdateCompleted:async()=>{await Ie(!1,!0)}}),Ce=di(e,{onLifecycleModeChange:(w,j)=>{k=w,F=j||"";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);zt(de)},onRestartCompleted:async()=>{await Ie(!1,!0)}}),Be=oi(e,async()=>{await Ie(!1,!0)},w=>{dn(w,!1)},ke),qe=ii(e,{onCountsChanged:(w,j)=>{let de=document.getElementById("menuSessionLocalMeta");de&&(de.textContent=j>0?`⚠ ${j} 待审`:w>0?`${w} 运行`:""),j>0?(Xe.textContent=String(j),Xe.classList.remove("hidden"),at.classList.add("btn-warn")):w>0?(Xe.textContent=String(w),Xe.classList.remove("hidden"),at.classList.remove("btn-warn")):(Xe.classList.add("hidden"),at.classList.remove("btn-warn"))},onOpenLibrary:w=>{$e(w)}}),Qe=Yi(e,{onLibraryChanged:async()=>{await Ie(!1,!0)},onStartSessionLocal:w=>{qe.open(w)},onSelectedRefChange:w=>{o==="workflows"&&qs("workflows",w)},onOpenUserTierConfig:ke});function $e(w){w&&(p=w),o!=="workflows"?(o="workflows",qs("workflows",w||Qe.getSelectedRef()),Wt()):w&&(qs("workflows",w),Qe.openRef(w))}let _e={onSelectTask:w=>{dn(w,!1)},onUpdateRuntime:async(w,j,de,be,Le,Ve)=>{try{await e.updateRuntime(w,j,de,be,Le,Ve),Le&&x("已手动解除合并独占锁"),Ve!==void 0&&x(Ve?"已暂停合并与测试队列":"已恢复合并与测试队列"),await Ie(!1,!0)}catch(lt){x(`更新运行配置失败：${lt.message}`)}},onProbeAntigravity:async()=>{try{let w=await e.probeAntigravity();return x(w.message||(w.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ie(!1,!0),w}catch(w){return x(`检测 Antigravity 连接失败：${w.message}`),null}},onConnectAntigravity:async w=>{try{let j=await e.connectAntigravity(w);return x(j.message||(j.connected?"Antigravity 已连接":"Antigravity 连接失败")),j.connected&&await Ie(!1,!0),j}catch(j){return x(`连接 Antigravity 失败：${j.message}`),null}},onProbeAdapter:async w=>{try{let j=await e.probeAdapter(w),de=j.connected?`${w} 连接正常`:`${w} 未连接`,be=typeof j.syncedModelCount=="number"&&j.syncedModelCount>0?`（已同步 ${j.syncedModelCount} 个模型）`:"";return x(`${j.message||de}${be}`),await Ie(!1,!0),j}catch(j){return x(`检测 ${w} 连接失败：${j.message}`),null}},onRefreshAdapterModels:async w=>{try{let j=await e.refreshAdapterModels(w),de=j.models?.length??0;return x(`已刷新 ${j.adapterName||w} 模型列表（共 ${de} 个模型）`),await Ie(!1,!0),j}catch(j){return x(`刷新 ${w} 模型失败：${j.message}`),null}},onApplyPerformancePreset:async w=>{try{let j=await e.applyPerformancePreset(w,!1);x(j.record.succeeded?`已应用性能预设「${j.record.presetName}」：${j.record.summary}`:`预设「${j.record.presetName}」部分失败：${j.record.errorMessage||j.record.summary}`),await Ie(!1,!0),ln(!0)}catch(j){x(`应用性能预设失败：${j.message}`)}},onOpenPerformancePlanModal:()=>{Ge(),gt()},onOpenTestProfilerModal:()=>{Ge(),oe(t)&&Q.open(t)},onShowToast:w=>{x(w)}},pt={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async w=>{let j=await e.setPerformancePlanEnabled(w);return await Ie(!0,!0),j},onSavePreset:async w=>{let j=await e.savePerformancePreset(w);return await Ie(!0,!0),j.snapshot},onDeletePreset:async w=>{let j=await e.deletePerformancePreset(w);return await Ie(!0,!0),j},onApplyPreset:async(w,j)=>{let de=await e.applyPerformancePreset(w,j);return await Ie(!0,!0),ln(!0),de},onSaveRule:async w=>{let j=await e.savePerformanceRule(w);return await Ie(!0,!0),j.snapshot},onDeleteRule:async w=>{let j=await e.deletePerformanceRule(w);return await Ie(!0,!0),j},onToggleRule:async(w,j)=>{let de=await e.togglePerformanceRule(w,j);return await Ie(!0,!0),de.snapshot},onApplyTemplate:async w=>{let j=await e.applyPerformanceTemplate(w);return await Ie(!0,!0),j},onConfirm:(w,j,de="确定",be=!1)=>Je(j,w,de,be),onShowToast:w=>x(w)};async function gt(){ze("perfPlanModal");try{t?.performancePlan&&Ht(t.performancePlan,pt);let w=await e.getPerformancePlans();Ht(w,pt)}catch(w){x(`加载性能计划失败：${w.message}`)}}function it(){if(!t||!t.snapshot){x("请先添加或选择一个 Git 仓库");return}let w=document.getElementById("fastForwardTargetHint");w&&(w.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,ze("fastForwardModal")}async function St(){try{if(!oe(t)){x("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),c?Wt():(c=!0,await Ie(!1,!0)),window.requestAnimationFrame(()=>{Ii(u,"archived")})}catch(w){x(`跳转归档区失败：${w.message}`)}}function Vt(w){let j=w.snapshot?(()=>{let{generatedAtUtc:de,...be}=w.snapshot;return be})():null;return JSON.stringify({hasActiveRepository:w.hasActiveRepository!==!1&&!!w.snapshot,activeRepositoryId:w.activeRepositoryId??null,repositories:w.repositories??[],userConfig:w.userConfig??null,snapshot:j,adapters:w.adapters,modelsByAdapter:w.modelsByAdapter,connectedWaiterTaskIds:w.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:w.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:w.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:w.pendingMergeRetryTaskIds,testQueue:w.testQueue,mergeQueue:w.mergeQueue,performancePlan:w.performancePlan})}function Tn(w,j){if(t){x(`${w}：${j}`);return}cs(u),u.className="tree-page",u.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(w)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(j)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let de=document.getElementById("retryBootBtn");de&&(de.onclick=()=>{Ie(!1,!0)})}function oe(w){return!!(w&&w.hasActiveRepository!==!1&&w.snapshot)}function It(){if(!t)return;let w=t.repositories||[],j=document.getElementById("menuRepoMgrMeta");j&&(j.textContent=w.length>0?`${w.length} 仓库`:"未添加");let de=document.getElementById("menuPerfPlanMeta");if(de){let et=t.performancePlan;et?et.enabled?et.nextTrigger?de.textContent=`下次 ${et.nextTrigger.displayText}`:de.textContent=(et.presets||[]).length>0?`${et.presets.length} 预设`:"":de.textContent="已停用":de.textContent=""}if(!oe(t)){we.textContent=w.length>0?`选择仓库 (${w.length}) ▾`:"+ 添加 / 新建仓库 ▾",ne.classList.remove("hidden"),Se.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),J||k!=="normal"?zt([]):v.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let et=(t.adapters||[]).filter(ka=>ka.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${et}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",ue.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),je.textContent="已归档 (0)",je.classList.add("hidden"),Ot(),ae.classList.contains("hidden")||ca(ae,t,_e),te.classList.contains("hidden")||pa(te,t,ya);return}ne.classList.remove("hidden"),Se.classList.toggle("hidden",o==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:be,testQueue:Le,mergeQueue:Ve}=t;we.textContent=`${be.repositoryName} · ${be.baseBranch} ▾`;let lt=Math.max(1,be.totalLogicalProcessors??16),Oe=be.testMaxCpuCores??0,Ze=Oe>0&&Oe<lt?`${Oe}核`:"满核",ht=document.getElementById("slotLiveDot");ht.className=be.dispatchPaused?"live-dot is-warn":be.activeSlotCount>0?"live-dot is-run":"live-dot";let Et=t.performancePlan?.currentMaxCpuPerformancePercent,Pt=Et!=null&&Et<100?` · CPU ${Et}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${be.activeSlotCount}/${be.maxConcurrency} · ${Ze}${Pt}`;let Tt=t.performancePlan?.recentEvents?.[0];_?Tt&&Tt.eventId!==D&&(D=Tt.eventId,Tt.triggerSource==="schedule"&&x(`性能计划已自动触发「${Tt.presetName}」：${Tt.summary}`)):(_=!0,D=Tt?.eventId||null);let Ct=Ve?.active,Me=Ve?.queued?.length??0,tn=Le?.running||[],Gt=Le?.queued?.length??0,Ae=document.getElementById("queueLiveDot"),yt=document.getElementById("queuePillText");ue.classList.remove("is-active","is-test-running","is-warn");let nn=!!(be.queuesPaused||Ve?.queuesPaused||Le?.queuesPaused);if(Ct){ue.classList.add("is-active"),Ae.className="live-dot is-merge";let et=Me+Gt;yt.textContent=`合入 #${Ct.taskId} ${Ct.stageLabel}${et>0?` (+${et})`:""}`}else if(tn.length>0){ue.classList.add("is-test-running"),Ae.className="live-dot is-test";let et=tn[0],ka=(et.totalStepCount||0)>0?` ${Math.min(et.currentStepIndex||(et.completedStepCount||0)+1,et.totalStepCount)}/${et.totalStepCount}`:"",ir=et.estimatedRemainingMs?` ~${dt(et.estimatedRemainingMs)}`:"",to=Math.max(0,tn.length-1)+Gt+Me;yt.textContent=`测试 #${et.taskId}${ka}${ir}${to>0?` (+${to})`:""}`}else if(nn&&!be.hibernateActive){ue.classList.add("is-warn"),Ae.className="live-dot is-warn";let et=Me+Gt;yt.textContent=et>0?`队列已暂停 (${et})`:"队列已暂停"}else Me>0||Gt>0?(ue.classList.add("is-warn"),Ae.className="live-dot is-warn",yt.textContent=`队列等待 ${Me+Gt}`):(Ae.className="live-dot",yt.textContent="验证空闲");Ot();let Kn=be.scheduledTasks||[],ms=Kn.filter(et=>et.hasOverlapWarning),Xa=Kn.filter(et=>et.enabled).length;document.getElementById("menuScheduleMeta").textContent=ms.length>0?`⚠ ${ms.length} 告警`:Xa>0?`${Xa} 启用`:"";let ba=document.getElementById("toolsAlertBadge");ms.length>0?(ba.textContent=String(ms.length),ba.classList.remove("hidden")):ba.classList.add("hidden");let nr=be.archivedTaskCount??0;je.textContent=`已归档 (${nr})`,je.classList.toggle("hidden",o!=="board");let sr=an(be.tags||[]),ar=l.selectedTagId!==null?String(l.selectedTagId):"";Ke.innerHTML=['<option value="">全部标签</option>',...sr.map(et=>`<option value="${et.tag.id}">${"　".repeat(et.depth)}${s(et.tag.name)}</option>`)].join(""),Ke.value=ar;let Gn=0;l.timePreset!=="all"&&Gn++,l.filterTerminalOnly||Gn++,l.includeChildTags||Gn++,Ue.textContent=String(Gn),Ue.classList.toggle("hidden",Gn===0);let or=Gn>0||!!l.search.trim()||l.selectedTagId!==null;We.classList.toggle("hidden",!or);let Za=Array.isArray(be.tasks)?be.tasks:[],wa=be.activeTotalTaskCount??Za.filter(et=>!et.isArchived).length,eo=Za.filter(et=>!et.isArchived).length;Nt.textContent=eo===wa?`活跃 ${wa} 条`:`显示 ${eo} / ${wa} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),zt(ms),Zi(),Z.classList.contains("hidden")||Ra(Z,t,_e),ae.classList.contains("hidden")||ca(ae,t,_e),te.classList.contains("hidden")||pa(te,t,ya)}function zt(w){if(J){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(X||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Oe=v.querySelector("#alertOpenUpdateModalBtn");Oe&&(Oe.onclick=()=>ve.open());return}if(k==="restarting"){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(F||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Oe=v.querySelector("#alertOpenSystemModalBtn");Oe&&(Oe.onclick=()=>Ce.open());return}if(k==="stopped"){v.classList.remove("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(F||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Oe=v.querySelector("#alertOpenSystemModalBtn");Oe&&(Oe.onclick=()=>Ce.open());let Ze=v.querySelector("#alertReconnectSystemBtn");Ze&&(Ze.onclick=()=>{Ce.reconnect()});return}if(v.classList.remove("is-reconnecting"),!t||!oe(t)){v.classList.add("hidden"),v.innerHTML="";return}let{snapshot:j}=t,de=[];!!(j.queuesPaused||t.mergeQueue?.queuesPaused||t.testQueue?.queuesPaused)&&!j.hibernateActive&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${ye("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),j.mergeLockTaskId&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${j.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${j.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Oe of w)de.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Oe.lastTaskId||0}" title="${s(Oe.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(Oe.name)}」阻塞（跳 ${Oe.skippedCount} 次）</span>
        </button>
      `);let Le=j.staleSessionTaskIds||[];if(Le.length>0&&de.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Le[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${Le.length} 个会话空闲疑卡住（#${Le.slice(0,3).join(", #")}${Le.length>3?"…":""}）</span>
        </button>
      `),de.length===0){v.classList.add("hidden"),v.innerHTML="";return}v.classList.remove("hidden"),v.innerHTML=`
      <div class="alert-strip-items">${de.join("")}</div>
      ${w.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let Ve=v.querySelector("#alertResumeQueuesBtn");Ve&&(Ve.onclick=()=>{_e.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),v.querySelectorAll("[data-alert-unlock-lock]").forEach(Oe=>{Oe.onclick=()=>{let Ze=Number(Oe.dataset.alertUnlockLock);(async()=>await Je(`确定手动解除工单 #${Ze} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&_e.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),v.querySelectorAll("[data-alert-schedule-task]").forEach(Oe=>{Oe.onclick=()=>{let Ze=Number(Oe.dataset.alertScheduleTask);Ze>0?dn(Ze,!1):t&&Be.open(t)}}),v.querySelectorAll("[data-alert-jump-task]").forEach(Oe=>{Oe.onclick=()=>{dn(Number(Oe.dataset.alertJumpTask),!1)}});let lt=v.querySelector("#alertOpenScheduleBtn");lt&&(lt.onclick=()=>{t&&Be.open(t)})}function Kt(){return q||I?.lastSuspendReport||null}function qt(){let w=oe(t)?t.snapshot:null,j=!!w?.hibernateActive,de=w?.userPausedTaskCount??0,be=!!I?.hibernateActive,Le=I?.userPausedTaskCount??0,Ve=j||be,lt=Math.max(de,Le),Oe=Ve?Kt():null,Ze=Ve?I?.manualStopRequired!==void 0?I.manualStopRequired:Oe?.manualStopRequired||[]:[],ht=Ve?I?.pendingMerges!==void 0?I.pendingMerges:Oe?.pendingMerges||[]:[],Et=Ve&&Oe?Oe.errors||[]:[],Pt=I?I.activeMergeCount:w?.activeMergeTaskId?1:0,Tt=I?I.activeTestCount:t?.testQueue?.running?.length??0,Ct=I?I.runningTaskCount:(w?.tasks||[]).filter(Gt=>!Gt.isArchived&&Gt.executionMode!=="ExternalSession"&&(Gt.status==="Running"||Gt.status==="Planning")).length,Me=[];Ze.length>0&&Me.push(`${Ze.length} 个会话需人工停止`),(ht.length>0||Pt>0)&&Me.push(`${Math.max(ht.length,Pt)} 个原子合并进行中`),Tt>0&&Me.push(`${Tt} 个测试仍在运行`),Ve&&Ct>0&&Me.push(`${Ct} 个运行中工单未挂起`);let tn=Ve&&Me.length===0&&(I?I.safeToShutdown:!0);return{activeRepo:w,isHibernated:Ve,userPausedCount:lt,report:Oe,manualStops:Ze,pendingMerges:ht,errors:Et,activeMerges:Pt,activeTests:Tt,runningTasks:Ct,unsafeReasons:Me,safeToShutdown:tn,hibernatedRepoCount:I?.hibernatedRepoCount??(j?1:0),totalRepoCount:I?.totalRepoCount??(t?.repositories?.length||(w?1:0))}}function Ot(){let w=qt(),de=w.totalRepoCount>0||!!w.activeRepo||w.isHibernated||w.userPausedCount>0;if(b.classList.toggle("hidden",!de),b.disabled=P!==null,P==="suspend"?(b.innerHTML=`${ye("moon",12)}<span>休眠中…</span>`,b.className="btn btn-hibernate-active btn-sm"):P==="resume"?(b.innerHTML=`${ye("play",12)}<span>恢复中…</span>`,b.className="btn btn-hibernate-active btn-sm"):w.isHibernated||w.userPausedCount>0?(b.innerHTML=`${ye("play",12)}<span>恢复全部</span>`,b.className="btn btn-hibernate-active btn-sm",b.title=`一键恢复全部已休眠仓库与 ${w.userPausedCount} 个已挂起会话`):(b.innerHTML=`${ye("moon",12)}<span>休眠</span>`,b.className="btn btn-sm",b.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!w.activeRepo||w.activeRepo.hibernateActive?H.classList.add("hidden"):(H.classList.remove("hidden"),H.disabled=P!==null,H.innerHTML=w.activeRepo.dispatchPaused?`${ye("play",12)}<span>恢复派发</span>`:`${ye("pause",12)}<span>仅停派发</span>`,H.className=w.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",H.title=w.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(w.isHibernated||w.userPausedCount>0||w.manualStops.length>0||w.pendingMerges.length>0)){A.classList.add("hidden"),A.innerHTML="";return}let Le=w.manualStops.length+w.pendingMerges.length+w.errors.length;A.classList.remove("hidden"),A.classList.toggle("is-unsafe",w.isHibernated&&!w.safeToShutdown);let Ve=w.totalRepoCount>1?`（${w.hibernatedRepoCount}/${w.totalRepoCount} 仓库已冻结）`:"",lt=w.isHibernated?w.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(w.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',Oe=w.isHibernated?`💤 全局休眠中${Ve}`:"💤 存在待续跑的休眠会话";A.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(Oe)}</span>
        <span>已挂起 <strong>${w.userPausedCount}</strong> 个会话</span>
        ${lt}
      </div>
      <div class="hibernate-banner-actions">
        ${Le>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Le})</button>`:w.report||I?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${P!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let Ze=A.querySelector("#hibernateBannerDetailBtn");Ze&&(Ze.onclick=()=>_t());let ht=A.querySelector("#hibernateBannerRefreshBtn");ht&&(ht.onclick=()=>{ln(!1)});let Et=A.querySelector("#hibernateBannerResumeBtn");Et&&(Et.onclick=()=>{ps()})}function Ut(){let w=qt(),j=w.report,de=I,be=document.getElementById("hibernateReportSub");be&&(be.textContent=w.isHibernated?w.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Le=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${de?`${de.hibernatedRepoCount}/${de.totalRepoCount}`:j?.pausedRepoCount??w.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${w.userPausedCount}</span>
          ${j?`<span class="tag">已中止测试：${j.cancelledTestRunCount}</span>`:""}
          ${j?`<span class="tag">已排空合并：${j.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${w.safeToShutdown?"is-safe":"is-unsafe"}">
          ${w.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,Ve=w.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${w.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${w.manualStops.map(Me=>`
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
      `:"",lt=w.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${w.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${w.pendingMerges.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${Me.taskId} ${s(Me.title||"合并中工单")}</strong> <span class="tag">${s(Me.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",Oe=w.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${w.errors.length}）</div>
          ${w.errors.map(Me=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(Me)}</div>`).join("")}
        </div>
      `:"",Ze=j?.suspendedTasks||[],ht=Ze.length>0?`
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
      `:"",Et=!Ve&&!lt&&!Oe&&!ht?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";M.innerHTML=`
      ${Le}
      ${Ve}
      ${lt}
      ${Oe}
      ${ht}
      ${Et}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${w.isHibernated||w.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${P!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,M.querySelectorAll(".hib-copy-sid-btn").forEach(Me=>{Me.onclick=()=>{let tn=Me.dataset.sid||"";tn&&bt(tn,"已复制会话 ID")}});let Pt=M.querySelector("#hibModalRefreshBtn");Pt&&(Pt.onclick=()=>{ln(!1).then(()=>Ut())});let Tt=M.querySelector("#hibModalResumeBtn");Tt&&(Tt.onclick=()=>{Fe("hibernateReportModal"),ps()});let Ct=M.querySelector("#hibModalCloseBtn");Ct&&(Ct.onclick=()=>Fe("hibernateReportModal"))}function _t(){Ut(),ze("hibernateReportModal")}Ye({id:"hibernateReportModal",onClose:()=>Fe("hibernateReportModal")}),Y.onclick=()=>Fe("hibernateReportModal");async function ln(w=!0){if(O)return I;O=!0;try{let j=await e.getHibernateStatus({scope:"all"});if(I=j,q=j.hibernateActive?j.lastSuspendReport??null:null,Ot(),!w){let de=qt();x(j.hibernateActive?de.safeToShutdown?`休眠状态已刷新：已挂起 ${j.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${de.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return j}catch(j){return w||x(`查询休眠状态失败：${j.message}`,{isError:!0}),null}finally{O=!1}}async function xn(){if(!(P||!await Je("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){P="suspend",Ot();try{let j=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(q=j,await Promise.all([ln(!0),Ie(!1,!0)]),(j.manualStopRequired?.length??0)>0||(j.pendingMerges?.length??0)>0||(j.errors?.length??0)>0||!j.safeToShutdown)x(`已休眠 ${j.suspendedTaskCount} 个会话，存在 ${(j.manualStopRequired?.length??0)+(j.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),_t();else{let be=j.cancelledTestRunCount>0?`、中止 ${j.cancelledTestRunCount} 个测试`:"",Le=j.drainedMergeCount>0?`、排空 ${j.drainedMergeCount} 个合并`:"";x(`💤 已全局休眠：挂起 ${j.suspendedTaskCount} 个会话${be}${Le}，当前可安全关机`,{durationMs:5e3})}}catch(j){x(`全局休眠失败：${j.message}`,{isError:!0})}finally{P=null,Ot()}}}async function ps(){if(!P){P="resume",Ot();try{let w=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});q=null,await Promise.all([ln(!0),Ie(!1,!0)]);let j=[];w.resumedInPlaceCount>0&&j.push(`原地续跑 ${w.resumedInPlaceCount}`),w.resumedFreshSessionCount>0&&j.push(`新会话续跑 ${w.resumedFreshSessionCount}`),w.deferredByConcurrencyCount>0&&j.push(`并发延后 ${w.deferredByConcurrencyCount}`);let de=j.length>0?`（${j.join("、")}）`:"";w.errors?.length>0?x(`已恢复 ${w.resumedRepoCount} 个仓库${de}，但有 ${w.errors.length} 项错误：${w.errors[0]}`,{isError:!0,durationMs:6e3}):x(`▶ 已恢复 ${w.resumedRepoCount} 个仓库${de}`,{durationMs:4500})}catch(w){x(`恢复休眠失败：${w.message}`,{isError:!0})}finally{P=null,Ot()}}}function Zi(){if(!t||!oe(t)||o!=="board"){W.classList.add("hidden"),W.innerHTML="";return}let w=t.snapshot.tasks||[],j=new Map(w.map(Ae=>[Ae.id,Ae]));for(let Ae of[...g])j.has(Ae)||g.delete(Ae);if(g.size===0){W.classList.add("hidden"),W.innerHTML="";return}let de=[...g].map(Ae=>j.get(Ae)).filter(Ae=>!!Ae),be=de.filter(Ae=>Ae.status!=="Done"&&Ae.status!=="Cancelled"),Le=de.filter(Ae=>!Ae.isArchived&&Ae.status==="Draft"),Ve=de.filter(Ae=>!Ae.isArchived&&(Ae.status==="Failed"||Ae.status==="Cancelled")),lt=de.filter(Ae=>!Ae.isArchived),Oe=de.filter(Ae=>!!Ae.isArchived),Ze=de.filter(Ae=>!Ae.isArchived&&Ae.status!=="Done"&&Ae.status!=="Cancelled"),ht=w.filter(Ae=>!Ae.isArchived&&["Draft","Blocked","Queued"].includes(Ae.status));W.classList.remove("hidden"),W.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${de.length}</strong> 条工单</span>
        ${ht.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${ht.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${w.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${be.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${be.length>0?` (${be.length})`:""}</span></button>
        ${Le.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Le.length})</span></button>`:""}
        ${Ve.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${Ve.length})</span></button>`:""}
        ${lt.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${lt.length})</span></button>`:""}
        ${Oe.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${Oe.length})</span></button>`:""}
        ${Ze.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${Ze.length})</span></button>`:""}
      </div>
    `;let Et=W.querySelector("#batchSelectNotStartedBtn");Et&&(Et.onclick=()=>{g.clear();for(let Ae of ht)g.add(Ae.id);Wt()}),W.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Ae of w)g.add(Ae.id);Wt()},W.querySelector("#batchClearSelectionBtn").onclick=()=>{g.clear(),m=null,Wt()};let Pt=W.querySelector("#batchOpenEditBtn");Pt&&(Pt.onclick=()=>{t&&de.length>0&&xe.open(t,de)});let Tt=W.querySelector("#batchPublishBtn");Tt&&(Tt.onclick=()=>{(async()=>{try{let Ae=await e.batchUpdateTasks({taskIds:Le.map(yt=>yt.id),publishDrafts:!0});x(Ae.message||`已批量发布 ${Ae.updatedCount} 条草稿工单`),g.clear(),await Ie(!1,!0)}catch(Ae){x(`批量发布失败：${Ae.message}`)}})()});let Ct=W.querySelector("#batchRetryBtn");Ct&&(Ct.onclick=()=>{(async()=>{let Ae=0,yt=0;for(let nn of Ve)try{await e.retryTask(nn.id),Ae++}catch{yt++}x(yt===0?`已批量重新激活 ${Ae} 条工单`:`已重新激活 ${Ae} 条工单，${yt} 条失败`),g.clear(),await Ie(!1,!0)})()});let Me=W.querySelector("#batchArchiveBtn");Me&&(Me.onclick=()=>{(async()=>{if(await Je(`确定批量归档已选的 ${lt.length} 条工单吗？`,"批量归档工单","确认归档"))try{let yt=lt.map(Kn=>Kn.id),nn=await e.archiveTasksBatch(yt,!0);r!==null&&yt.includes(r)&&vt(),x(nn.message||`已批量归档 ${yt.length} 条工单`),g.clear(),await Ie(!1,!0)}catch(yt){x(`批量归档失败：${yt.message}`)}})()});let tn=W.querySelector("#batchUnarchiveBtn");tn&&(tn.onclick=()=>{(async()=>{try{let Ae=Oe.map(nn=>nn.id),yt=await e.archiveTasksBatch(Ae,!1);x(yt.message||`已批量恢复 ${Ae.length} 条工单`),g.clear(),await Ie(!1,!0)}catch(Ae){x(`批量恢复失败：${Ae.message}`)}})()});let Gt=W.querySelector("#batchCancelBtn");Gt&&(Gt.onclick=()=>{(async()=>{if(!await Je(`确定批量撤销已选的 ${Ze.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let yt=0,nn=0;for(let Kn of Ze)try{await e.cancelTask(Kn.id,"KeepDependentsBlocked",!1),yt++}catch{nn++}x(nn===0?`已批量撤销 ${yt} 条工单`:`已撤销 ${yt} 条工单，${nn} 条失败`),g.clear(),await Ie(!1,!0)})()})}function Wt(){if(t){if(It(),o==="workflows"){W.classList.add("hidden"),cs(u);let w=p;p=null,f?(Qe.updateBoardState(t),w&&Qe.openRef(w)):(f=!0,Qe.mount(u,t,w)),Un();return}if(f&&(Qe.unmount(),f=!1),!oe(t)){W.classList.add("hidden"),cs(u),si(u,t,e,{onRepositoryChanged:async()=>{en(),await Ie(!1,!0)},onUserConfigUpdated:async()=>{await Ie(!1,!0)},onOpenWorkflowLibrary:()=>{$e()},onOpenSessionLocal:()=>{qe.open()}});return}o==="board"?Ei(u,t,{archivedSectionExpanded:c,collapsedTaskIds:d,selectedTaskIds:g},{onSelectTask:w=>{dn(w,!1)},onToggleTaskSelection:(w,j,de,be)=>{if(de&&m!==null&&be.length>0){let Le=be.indexOf(m),Ve=be.indexOf(w);if(Le>=0&&Ve>=0){let lt=Math.min(Le,Ve),Oe=Math.max(Le,Ve);for(let Ze=lt;Ze<=Oe;Ze++)j?g.add(be[Ze]):g.delete(be[Ze])}else j?g.add(w):g.delete(w)}else j?g.add(w):g.delete(w);m=w,Wt()},onToggleSectionSelection:(w,j)=>{for(let de of w)j?g.add(de):g.delete(de);Wt()},onOpenTaskFolder:w=>{(async()=>{try{let j=await e.openTaskStorageFolder(w);x(j.message||`已打开工单 #${w} 文件空间`)}catch(j){x(`打开文件空间失败：${j.message}`)}})()},onForceWake:w=>{(async()=>{try{await e.forceWake(w,"用户从看板卡片点击强制唤醒"),x(`工单 #${w} 已强制唤醒`),await Ie(!1,!0)}catch(j){x(`强制唤醒失败：${j.message}`)}})()},onApprovePlan:w=>{(async()=>{let j=t?.snapshot?.tasks?.find(de=>de.id===w);try{await e.approvePlan(w,!0,{expectedRevision:j?.revision,expectedPlanSha256:j?.currentPlanSha256??void 0}),x(`工单 #${w} 已批准并开工`),await Ie(!1,!0)}catch(de){await hn(de,{actionLabel:`批准工单 #${w} 方案`,onRefresh:()=>Ie(!1,!0)})||x(`批准失败：${de.message}`)}})()},onCompleteManualTask:w=>{(async()=>{let j=t?.snapshot?.tasks?.find(be=>be.id===w);if(await Je(`确认人工参与工单 #${w}${j?`《${j.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(w,"人工确认完成"),x(`人工参与工单 #${w} 已确认完成`),await Ie(!1,!0)}catch(be){x(`标记完成失败：${be.message}`)}})()},onRetryTask:w=>{(async()=>{try{await e.retryTask(w),x(`工单 #${w} 已重新激活`),await Ie(!1,!0)}catch(j){x(`重新激活失败：${j.message}`)}})()},onStartTaskNow:w=>{(async()=>{try{await e.startTaskNow(w),x(`工单 #${w} 已手动开始执行`),await Ie(!1,!0)}catch(j){x(`手动开始执行失败：${j.message}`)}})()},onArchiveTask:(w,j)=>{(async()=>{try{let de=await e.archiveTask(w,j);x(de.message||(j?`工单 #${w} 已归档`:`工单 #${w} 已取消归档`)),j&&r===w&&vt(),await Ie(!1,!0)}catch(de){x(`归档操作失败：${de.message}`)}})()},onBulkArchiveDone:w=>{w.length&&(async()=>{x(`正在归档 ${w.length} 条已完成工单...`);try{let j=await e.archiveTasksBatch(w,!0);r!==null&&w.includes(r)&&vt(),x(j.message||`已归档 ${j.archivedTaskCount??w.length} 条已完成工单`),await Ie(!1,!0)}catch(j){x(`批量归档失败：${j.message}`)}})()},onToggleTreeNode:w=>{d.has(w)?d.delete(w):d.add(w),Wt()},onSetTreeCollapsedAll:(w,j)=>{for(let de of w)j?d.add(de):d.delete(de);Wt()},onToggleArchivedSection:()=>{c=!c,Ie(!1,!0)}}):(cs(u),n?Li(u,n,t.snapshot.tags||[],{onSelectTask:w=>{dn(w,!1)},includeArchived:h,onToggleIncludeArchived:()=>{h=!h,Ie(!1,!0)},rangePreset:l.timePreset!=="all"?l.timePreset==="custom"?"custom":l.timePreset:L,onChangeRangePreset:w=>{L=w,l.timePreset!=="all"&&(l.timePreset="all",Te.value="all",Ee.classList.add("hidden")),Ie(!1,!0)},ledgerReport:a}):(u.className="tree-page",u.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Un(),me.refresh(t),xe.refresh(t),Ne.refresh(t),G.refresh(t),Be.refresh(t)}}function er(w,j){if(R.delete(w),R.set(w,j),R.size>40){let de=R.keys().next().value;de!==void 0&&R.delete(de)}}function tr(w){let j=t?.snapshot;if(!j)return null;let de=j.tasks||[],be=de.find(Me=>Me.id===w);if(!be)return null;let Le=new Map(de.map(Me=>[Me.id,Me])),Ve=new Map((j.tags||[]).map(Me=>[Me.id,Me])),lt=be.parentTaskId?Le.get(be.parentTaskId)??null:null,Oe=de.filter(Me=>Me.parentTaskId===w),Ze=de.filter(Me=>(Me.dependencyIds||[]).includes(w)),ht=(be.dependencyIds||[]).map(Me=>Le.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),Et=(be.tagIds||[]).map(Me=>Ve.get(Me)).filter(Me=>!!Me),Pt=t?.testQueue,Ct=[...Pt?.running||[],...Pt?.queued||[],...Pt?.recentCompleted||[]].find(Me=>Me.taskId===w)??null;return{detail:{task:be,parentTask:lt,subtasks:Oe,subtaskProgress:j.subtaskProgressByTaskId?.[String(w)]??null,tags:Et,prerequisites:ht,dependents:Ze,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:j.unreadMessageCounts?.[String(w)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(w),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(w),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(w),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(w),isStaleSession:(j.staleSessionTaskIds||[]).includes(w),sessionActivity:j.sessionActivities?.[String(w)]??null,latestTestRun:Ct}}function va(w){if(!w?.detail?.task)throw new Error("工单详情数据不完整");let j=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),de=t?.mergeQueue?.active??null,be=t?.mergeQueue?.queued?.find(Le=>Le.taskId===w.detail.task.id);Fo(w,e,{onRefresh:()=>Ie(!0,!0),onSelectTask:Le=>{dn(Le,!1)},onEditTask:(Le,Ve)=>{t&&me.openEdit(t,Le,Ve)},onCreateSubtask:Le=>{t&&me.openCreate(t,Le)},onOpenDocument:Le=>{se.openDocument(Le)},onOpenTaskLogs:Le=>{ee.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let Ve=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;ee.openLogFile("test",Ve)},onCloseDrawer:vt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:j,activeMerge:de,mergeQueueEntry:be,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),Un()}async function dn(w,j){if(j){let be=document.getElementById("detailDrawer");if(!be||be.classList.contains("hidden"))return}let de=++T;if(r=w,!j){let be=R.get(w),Le=!1;if(be)try{va(be),Le=!0}catch{R.delete(w)}if(!Le)try{let Ve=tr(w);if(Ve){va(Ve);let lt=document.getElementById("detailSlotEvents");lt&&(lt.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let be=await e.getTask(w);if(de!==T||r!==w)return;if(!be?.detail?.task)throw new Error("服务端返回的工单详情格式异常");va(be),er(w,be)}catch(be){if(J||k!=="normal")return;!j&&de===T&&r===w&&x(`读取详情失败：${be.message}`)}}async function Ie(w=!1,j=!1){if(!(w&&k==="stopped")){if(C){S=!0,U=U||j,$=$&&w;return}C=!0;try{let de=Ta(l,c),be=await e.getSnapshot(de),Le=Vt(be),Ve=j||!t||Le!==y;t=be,y=Le,$t.setRepoMeta({repoName:be.snapshot?.repositoryName||"",boardRevision:typeof be.boardRevision=="number"?be.boardRevision:(be.snapshot?.tasks||[]).reduce((Ze,ht)=>Ze+(ht.revision??1),0),latestSeq:be.latestActivitySeq});let lt=!1;if(o==="timeline"&&oe(t)){let Ze=l.timePreset==="all"?{...l,timePreset:L}:l,ht=Ta(Ze,h),[Et,Pt]=await Promise.all([e.getTimeline(ht),e.getLedgerAnalytics({fromUtc:ht.fromUtc,toUtc:ht.toUtc}).catch(()=>null)]),Tt=JSON.stringify(Et),Ct=JSON.stringify(Pt);lt=j||!n||Tt!==B||Ct!==E,n=Et,a=Pt,B=Tt,E=Ct}Ve||lt?Wt():It(),(oe(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||I?.hibernateActive||(I?.userPausedTaskCount??0)>0)&&ln(!0),r!==null&&oe(t)&&await dn(r,!0),o==="workflows"&&f&&Qe.refreshCatalogOnly(),qe.refreshIfOpen()}catch(de){if(J||k!=="normal")return;let be=de.message||String(de);t?w||x(`刷新失败：${be}`):Tn("暂时无法读取 AgentBoard 数据（将自动重试）",be)}finally{if(C=!1,S){let de=$,be=U;S=!1,$=!0,U=!1,de&&k==="stopped"||Ie(de,be)}}}}let zn=(w,j,de,be="auto")=>{let Le=w.classList.contains("hidden");if(Ge(w),!Le){w.classList.add("hidden");return}de&&de(),w.classList.remove("hidden"),Zo(w,j,be)},ya={onSwitchRepo:async w=>{try{let j=await e.switchRepository(w);x(`已切换仓库：${j.repository.name}`),en(),await Ie(!1,!0)}catch(j){x(`切换仓库失败：${j.message}`)}},onOpenManager:w=>{ut.open(t,w)}};we.onclick=w=>{w.stopPropagation(),zn(te,we,()=>{t&&pa(te,t,ya)},"left")},fe.onclick=w=>{w.stopPropagation(),zn(N,fe,()=>{$t.renderPopover()},"right")},ue.onclick=w=>{if(w.stopPropagation(),!oe(t)){ut.open(t,"repos");return}zn(Z,ue,()=>{t&&Ra(Z,t,_e)},"right")},z.onclick=w=>{w.stopPropagation(),zn(ae,z,()=>{t&&ca(ae,t,_e)},"right")},re.onclick=w=>{w.stopPropagation(),zn(V,re,void 0,"right")},ie.onclick=w=>{w.stopPropagation(),zn(le,ie,void 0,"left")},window.addEventListener("resize",()=>Ge()),document.addEventListener("click",w=>{let j=w.target;!te.contains(j)&&!N.contains(j)&&!Z.contains(j)&&!ae.contains(j)&&!V.contains(j)&&!le.contains(j)&&Ge()}),ce.onclick=()=>{Ie(!1,!0)},pe.onclick=()=>{Ge(),oe(t)&&me.openCreate(t,null)},at.onclick=()=>{Ge(),qe.open()},je.onclick=()=>{Ge(),St()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Ge(),$e()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Ge(),qe.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Ge(),ut.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Ge(),gt()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Ge(),oe(t)?Q.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Ge(),it()},document.getElementById("menuScheduleBtn").onclick=()=>{Ge(),oe(t)?Be.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Ge(),oe(t)?Ne.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Ge(),oe(t)?G.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Ge(),ee.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Ge(),ve.open()},document.getElementById("menuSystemBtn").onclick=()=>{Ge(),Ce.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Ge(),!oe(t)){x("请先添加或选择一个 Git 仓库");return}ze("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Fe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let w=document.getElementById("confirmFastForwardBtn"),j=document.getElementById("fastForwardCleanUntracked").checked;w.disabled=!0,w.textContent="正在快进...",e.fastForwardMain(j).then(de=>(Fe("fastForwardModal"),x(de.message||"本地 main 已快进至远端"),Ie(!1,!0))).catch(de=>{x(`快进本地 main 失败：${de.message}`)}).finally(()=>{w.disabled=!1,w.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Us("detailDrawer","button")};let Rn=w=>{o!==w&&(o=w,qs(w,w==="workflows"?Qe.getSelectedRef():null),Wt(),w==="timeline"&&Ie(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Rn("board"),document.getElementById("viewTimelineBtn").onclick=()=>Rn("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Rn("workflows"),window.addEventListener("hashchange",()=>{let w=Ji();w.view&&(w.view==="workflows"?$e(w.ref):Rn(w.view))}),b.onclick=()=>{let w=qt();w.isHibernated||w.userPausedCount>0?ps():xn()},H.onclick=()=>{if(!oe(t))return;let w=!t.snapshot.dispatchPaused;_e.onUpdateRuntime(w).then(()=>{x(w?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(j=>{x(`更新派发状态失败：${j.message}`)})},Te.onchange=()=>{l.timePreset=Te.value,Ee.classList.toggle("hidden",l.timePreset!=="custom"),Ie(!1,!0)},he.onchange=()=>{l.customFrom=he.value,Ie(!1,!0)},He.onchange=()=>{l.customTo=He.value,Ie(!1,!0)},Pe.onchange=()=>{l.filterTerminalOnly=Pe.checked,Ie(!1,!0)},Ke.onchange=()=>{l.selectedTagId=Ke.value?Number(Ke.value):null,Ie(!1,!0)},ot.onchange=()=>{l.includeChildTags=ot.checked,Ie(!1,!0)},Re.oninput=()=>{l.search=Re.value,window.clearTimeout(K),K=window.setTimeout(()=>{Ie(!0,!0)},250)},We.onclick=()=>{l.timePreset="all",l.customFrom="",l.customTo="",l.filterTerminalOnly=!0,l.search="",l.selectedTagId=null,l.includeChildTags=!0,Te.value="all",Ee.classList.add("hidden"),he.value="",He.value="",Pe.checked=!0,Ke.value="",ot.checked=!0,Re.value="",Ie(!1,!0)},document.getElementById("attachForm").addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let j=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Fe("attachModal"),x(`已绑定现有会话为工单 #${j.id}`),await Ie(!1,!0)}catch(j){x(`绑定失败：${j.message}`)}})()}),window.addEventListener("keydown",w=>{if(w.key==="Escape"){Ge(),gs()===null&&g.size>0&&(g.clear(),m=null,Wt());return}if(gs()!==null)return;let j=w.target?.tagName;j==="INPUT"||j==="TEXTAREA"||j==="SELECT"||w.ctrlKey||w.metaKey||w.altKey||(w.key==="/"?o!=="workflows"&&(w.preventDefault(),Re.focus(),Re.select()):w.key==="1"?Rn("board"):w.key==="2"?Rn("timeline"):w.key==="3"&&Rn("workflows"))}),window.addEventListener("error",w=>{Tn("看板脚本运行异常",w.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",w=>{if(J||k!=="normal")return;let j=w.reason instanceof Error?w.reason.message:String(w.reason??"未知异步错误");Tn("看板异步请求异常",j)}),(async()=>{try{await e.connect(w=>{!w||typeof w!="object"||!("snapshot"in w)&&!("hasActiveRepository"in w)||(t=w,y=Vt(w),$t.setRepoMeta({repoName:w.snapshot?.repositoryName||"",boardRevision:typeof w.boardRevision=="number"?w.boardRevision:(w.snapshot?.tasks||[]).reduce((j,de)=>j+(de.revision??1),0),latestSeq:w.latestActivitySeq}),Wt())},()=>{Ie(!0,!1)},w=>{let j=document.getElementById("bootSubText");j&&!t&&(j.textContent=w)}),t||await Ie(!1,!0),ve.loadInitialStatus(),ln(!0)}catch(w){Tn("连接 AgentBoard 失败",w.message||String(w))}})()}function Dt(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let n=t.toString();return n?`?${n}`:""}async function ge(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),r={};if(a)try{r=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let i=r.details&&typeof r.details=="object"?r.details:void 0,o=new Error(typeof r.error=="string"&&r.error||`请求失败（HTTP ${n.status}）`);o.status=n.status,typeof r.code=="string"&&(o.code=r.code),typeof r.actualSourceSha256=="string"&&(o.actualSourceSha256=r.actualSourceSha256),typeof r.taskId=="number"?o.taskId=r.taskId:typeof i?.taskId=="number"&&(o.taskId=i.taskId),typeof r.expectedRevision=="number"?o.expectedRevision=r.expectedRevision:typeof i?.expectedRevision=="number"&&(o.expectedRevision=i.expectedRevision),typeof r.currentRevision=="number"?o.currentRevision=r.currentRevision:typeof i?.currentRevision=="number"&&(o.currentRevision=i.currentRevision),typeof r.lastReason=="string"&&(o.lastReason=r.lastReason),typeof r.retryable=="boolean"?o.retryable=r.retryable:typeof i?.retryable=="boolean"&&(o.retryable=i.retryable),typeof r.checkpointId=="string"?o.checkpointId=r.checkpointId:typeof i?.checkpointId=="string"&&(o.checkpointId=i.checkpointId),typeof r.expectedFingerprint=="string"?o.expectedFingerprint=r.expectedFingerprint:typeof i?.expectedFingerprint=="string"&&(o.expectedFingerprint=i.expectedFingerprint),typeof r.currentFingerprint=="string"?o.currentFingerprint=r.currentFingerprint:typeof i?.currentFingerprint=="string"&&(o.currentFingerprint=i.currentFingerprint);let p=Array.isArray(r.divergedFiles)?r.divergedFiles:Array.isArray(i?.divergedFiles)?i.divergedFiles:void 0;throw p&&(o.divergedFiles=p.map(String)),i&&(o.details=i),o}return r}var ha=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",a=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",a=>{if(!this.autoSyncStopped)try{let r=a,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",a=>{if(!this.autoSyncStopped){try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ge(`/api/board${Dt(t)}`)}listArchivedTasks(t){return ge(`/api/tasks/archived${Dt(t)}`)}getTask(t){return ge(`/api/tasks/${t}`)}createTask(t){return ge("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ge(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ge("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ge("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ge(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ge(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,a){let r={launchNewSession:n};return a?.expectedRevision!==void 0&&(r.expectedRevision=a.expectedRevision),a?.expectedPlanSha256&&(r.expectedPlanSha256=a.expectedPlanSha256),ge(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ge(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ge(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ge(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ge(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,a=!1){return ge(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...a?{force:!0}:{}})})}submitForMerge(t,n,a=!1,r){return ge(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,a){return ge(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:a?.trim()||void 0})})}launchAssistSession(t,n){return ge(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ge(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ge(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ge(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ge(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ge(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ge("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,r){return ge(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...r?{reason:r}:{}})})}listWorkflows(t={}){return ge(`/api/workflows${Dt(t)}`)}getWorkflow(t){return ge(`/api/workflows/item${Dt({ref:t})}`)}parseWorkflow(t){return ge("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ge("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ge("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ge("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ge("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ge(`/api/workflows/item${Dt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ge(`/api/skills${Dt(t)}`)}getWorkflowSchema(){return ge("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ge(`/api/workflows/analytics${Dt({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return ge(`/api/workflows/runs${Dt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ge("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ge(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ge(`/api/analytics/timeline${Dt(t)}`)}getLedgerAnalytics(t={}){return ge(`/api/analytics/ledger${Dt(t)}`)}inspectCommits(t){return ge(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,r){return ge(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ge(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:a}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ge(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ge(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ge(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ge(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ge(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ge(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=a||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ge(`/api/logs${Dt(t)}`)}listLogFiles(t="all"){return ge(`/api/logs/files${Dt({kind:t})}`)}readLogFileTail(t,n,a=400){return ge(`/api/logs/files/content${Dt({kind:t,file:n,tailLines:a})}`)}createTag(t){return ge("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ge(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ge(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ge("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,r){return ge("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:r})})}deleteModel(t,n){return ge(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,r,i,o){return ge("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ge("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ge("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ge("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ge("/api/performance-plans")}setPerformancePlanEnabled(t){return ge("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ge("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ge("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ge("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ge("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ge(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ge(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ge(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ge(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ge(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ge("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ge("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ge(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ge(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ge("/api/repos")}addOrCreateRepository(t){return ge("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ge(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ge(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ge(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ge("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ge(`/api/fs/browse${Dt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ge("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ge("/api/update/status")}checkForUpdates(){return ge("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ge("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ge("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ge("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ge("/api/system/status")}restartSystem(){return ge("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ge("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ge(`/api/system/hibernate-status${Dt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ge("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ge("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ge(`/api/tests/profiler${Dt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ge(`/api/tests/smart-config/preview${Dt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ge("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Xi(new ha);})();
